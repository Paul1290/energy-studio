var em = Object.defineProperty;
var tm = (o, h, x) => h in o ? em(o, h, { enumerable: !0, configurable: !0, writable: !0, value: x }) : o[h] = x;
var Cn = (o, h, x) => tm(o, typeof h != "symbol" ? h + "" : h, x);
function lm(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var lc = { exports: {} }, Bi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Rp;
function am() {
  if (Rp) return Bi;
  Rp = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function x(c, f, g) {
    var y = null;
    if (g !== void 0 && (y = "" + g), f.key !== void 0 && (y = "" + f.key), "key" in f) {
      g = {};
      for (var b in f)
        b !== "key" && (g[b] = f[b]);
    } else g = f;
    return f = g.ref, {
      $$typeof: o,
      type: c,
      key: y,
      ref: f !== void 0 ? f : null,
      props: g
    };
  }
  return Bi.Fragment = h, Bi.jsx = x, Bi.jsxs = x, Bi;
}
var ac = { exports: {} }, re = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bp;
function nm() {
  if (Bp) return re;
  Bp = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), x = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), y = Symbol.for("react.context"), b = Symbol.for("react.forward_ref"), E = Symbol.for("react.suspense"), R = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), L = Symbol.for("react.view_transition"), K = Symbol.iterator;
  function pe(S) {
    return S === null || typeof S != "object" ? null : (S = K && S[K] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var me = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, F = Object.assign, ce = {};
  function be(S, B, P) {
    this.props = S, this.context = B, this.refs = ce, this.updater = P || me;
  }
  be.prototype.isReactComponent = {}, be.prototype.setState = function(S, B) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, B, "setState");
  }, be.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function Oe() {
  }
  Oe.prototype = be.prototype;
  function Ge(S, B, P) {
    this.props = S, this.context = B, this.refs = ce, this.updater = P || me;
  }
  var Xe = Ge.prototype = new Oe();
  Xe.constructor = Ge, F(Xe, be.prototype), Xe.isPureReactComponent = !0;
  var Te = Array.isArray;
  function ue() {
  }
  var oe = { H: null, A: null, T: null, S: null }, Ke = Object.prototype.hasOwnProperty;
  function ne(S, B, P) {
    var ee = P.ref;
    return {
      $$typeof: o,
      type: S,
      key: B,
      ref: ee !== void 0 ? ee : null,
      props: P
    };
  }
  function we(S, B) {
    return ne(S.type, B, S.props);
  }
  function Je(S) {
    return typeof S == "object" && S !== null && S.$$typeof === o;
  }
  function Ye(S) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(P) {
      return B[P];
    });
  }
  var $e = /\/+/g;
  function qe(S, B) {
    return typeof S == "object" && S !== null && S.key != null ? Ye("" + S.key) : B.toString(36);
  }
  function Q(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(ue, ue) : (S.status = "pending", S.then(
          function(B) {
            S.status === "pending" && (S.status = "fulfilled", S.value = B);
          },
          function(B) {
            S.status === "pending" && (S.status = "rejected", S.reason = B);
          }
        )), S.status) {
          case "fulfilled":
            return S.value;
          case "rejected":
            throw S.reason;
        }
    }
    throw S;
  }
  function ae(S, B, P, ee, xe) {
    var H = typeof S;
    (H === "undefined" || H === "boolean") && (S = null);
    var ie = !1;
    if (S === null) ie = !0;
    else
      switch (H) {
        case "bigint":
        case "string":
        case "number":
          ie = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case o:
            case h:
              ie = !0;
              break;
            case C:
              return ie = S._init, ae(
                ie(S._payload),
                B,
                P,
                ee,
                xe
              );
          }
      }
    if (ie)
      return xe = xe(S), ie = ee === "" ? "." + qe(S, 0) : ee, Te(xe) ? (P = "", ie != null && (P = ie.replace($e, "$&/") + "/"), ae(xe, B, P, "", function(z) {
        return z;
      })) : xe != null && (Je(xe) && (xe = we(
        xe,
        P + (xe.key == null || S && S.key === xe.key ? "" : ("" + xe.key).replace(
          $e,
          "$&/"
        ) + "/") + ie
      )), B.push(xe)), 1;
    ie = 0;
    var X = ee === "" ? "." : ee + ":";
    if (Te(S))
      for (var j = 0; j < S.length; j++)
        ee = S[j], H = X + qe(ee, j), ie += ae(
          ee,
          B,
          P,
          H,
          xe
        );
    else if (j = pe(S), typeof j == "function")
      for (S = j.call(S), j = 0; !(ee = S.next()).done; )
        ee = ee.value, H = X + qe(ee, j++), ie += ae(
          ee,
          B,
          P,
          H,
          xe
        );
    else if (H === "object") {
      if (typeof S.then == "function")
        return ae(
          Q(S),
          B,
          P,
          ee,
          xe
        );
      throw B = String(S), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ie;
  }
  function J(S, B, P) {
    if (S == null) return S;
    var ee = [], xe = 0;
    return ae(S, ee, "", "", function(H) {
      return B.call(P, H, xe++);
    }), ee;
  }
  function Ne(S) {
    if (S._status === -1) {
      var B = S._result, P = B();
      P.then(
        function(ee) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = ee, P.status === void 0 && (P.status = "fulfilled", P.value = ee));
        },
        function(ee) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = ee, P.status === void 0 && (P.status = "rejected", P.reason = ee));
        }
      ), S._status === -1 && (S._status = 0, S._result = P);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var Ee = typeof reportError == "function" ? reportError : function(S) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof S == "object" && S !== null && typeof S.message == "string" ? String(S.message) : String(S),
        error: S
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", S);
      return;
    }
    console.error(S);
  };
  function We(S) {
    var B = oe.T, P = {};
    P.types = B !== null ? B.types : null, oe.T = P;
    try {
      var ee = S(), xe = oe.S;
      xe !== null && xe(P, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(ue, Ee);
    } catch (H) {
      Ee(H);
    } finally {
      B !== null && P.types !== null && (B.types = P.types), oe.T = B;
    }
  }
  function Pe(S) {
    var B = oe.T;
    if (B !== null) {
      var P = B.types;
      P === null ? B.types = [S] : P.indexOf(S) === -1 && P.push(S);
    } else We(Pe.bind(null, S));
  }
  var Kt = {
    map: J,
    forEach: function(S, B, P) {
      J(
        S,
        function() {
          B.apply(this, arguments);
        },
        P
      );
    },
    count: function(S) {
      var B = 0;
      return J(S, function() {
        B++;
      }), B;
    },
    toArray: function(S) {
      return J(S, function(B) {
        return B;
      }) || [];
    },
    only: function(S) {
      if (!Je(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return re.Activity = w, re.Children = Kt, re.Component = be, re.Fragment = x, re.Profiler = f, re.PureComponent = Ge, re.StrictMode = c, re.Suspense = E, re.ViewTransition = L, re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = oe, re.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return oe.H.useMemoCache(S);
    }
  }, re.addTransitionType = Pe, re.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, re.cacheSignal = function() {
    return null;
  }, re.cloneElement = function(S, B, P) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var ee = F({}, S.props), xe = S.key;
    if (B != null)
      for (H in B.key !== void 0 && (xe = "" + B.key), B)
        !Ke.call(B, H) || H === "key" || H === "__self" || H === "__source" || H === "ref" && B.ref === void 0 || (ee[H] = B[H]);
    var H = arguments.length - 2;
    if (H === 1) ee.children = P;
    else if (1 < H) {
      for (var ie = Array(H), X = 0; X < H; X++)
        ie[X] = arguments[X + 2];
      ee.children = ie;
    }
    return ne(S.type, xe, ee);
  }, re.createContext = function(S) {
    return S = {
      $$typeof: y,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: g,
      _context: S
    }, S;
  }, re.createElement = function(S, B, P) {
    var ee, xe = {}, H = null;
    if (B != null)
      for (ee in B.key !== void 0 && (H = "" + B.key), B)
        Ke.call(B, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (xe[ee] = B[ee]);
    var ie = arguments.length - 2;
    if (ie === 1) xe.children = P;
    else if (1 < ie) {
      for (var X = Array(ie), j = 0; j < ie; j++)
        X[j] = arguments[j + 2];
      xe.children = X;
    }
    if (S && S.defaultProps)
      for (ee in ie = S.defaultProps, ie)
        xe[ee] === void 0 && (xe[ee] = ie[ee]);
    return ne(S, H, xe);
  }, re.createRef = function() {
    return { current: null };
  }, re.forwardRef = function(S) {
    return { $$typeof: b, render: S };
  }, re.isValidElement = Je, re.lazy = function(S) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: S },
      _init: Ne
    };
  }, re.memo = function(S, B) {
    return {
      $$typeof: R,
      type: S,
      compare: B === void 0 ? null : B
    };
  }, re.startTransition = We, re.unstable_useCacheRefresh = function() {
    return oe.H.useCacheRefresh();
  }, re.use = function(S) {
    return oe.H.use(S);
  }, re.useActionState = function(S, B, P) {
    return oe.H.useActionState(S, B, P);
  }, re.useCallback = function(S, B) {
    return oe.H.useCallback(S, B);
  }, re.useContext = function(S) {
    return oe.H.useContext(S);
  }, re.useDebugValue = function() {
  }, re.useDeferredValue = function(S, B) {
    return oe.H.useDeferredValue(S, B);
  }, re.useEffect = function(S, B) {
    return oe.H.useEffect(S, B);
  }, re.useEffectEvent = function(S) {
    return oe.H.useEffectEvent(S);
  }, re.useId = function() {
    return oe.H.useId();
  }, re.useImperativeHandle = function(S, B, P) {
    return oe.H.useImperativeHandle(S, B, P);
  }, re.useInsertionEffect = function(S, B) {
    return oe.H.useInsertionEffect(S, B);
  }, re.useLayoutEffect = function(S, B) {
    return oe.H.useLayoutEffect(S, B);
  }, re.useMemo = function(S, B) {
    return oe.H.useMemo(S, B);
  }, re.useOptimistic = function(S, B) {
    return oe.H.useOptimistic(S, B);
  }, re.useReducer = function(S, B, P) {
    return oe.H.useReducer(S, B, P);
  }, re.useRef = function(S) {
    return oe.H.useRef(S);
  }, re.useState = function(S) {
    return oe.H.useState(S);
  }, re.useSyncExternalStore = function(S, B, P) {
    return oe.H.useSyncExternalStore(
      S,
      B,
      P
    );
  }, re.useTransition = function() {
    return oe.H.useTransition();
  }, re.version = "19.3.1", re;
}
var Gp;
function pc() {
  return Gp || (Gp = 1, ac.exports = nm()), ac.exports;
}
var Yp;
function im() {
  return Yp || (Yp = 1, lc.exports = am()), lc.exports;
}
var u = im(), ke = pc();
const Le = /* @__PURE__ */ lm(ke);
var nc = { exports: {} }, Gi = {}, ic = { exports: {} }, uc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qp;
function um() {
  return qp || (qp = 1, (function(o) {
    function h(Q, ae) {
      var J = Q.length;
      Q.push(ae);
      e: for (; 0 < J; ) {
        var Ne = J - 1 >>> 1, Ee = Q[Ne];
        if (0 < f(Ee, ae))
          Q[Ne] = ae, Q[J] = Ee, J = Ne;
        else break e;
      }
    }
    function x(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function c(Q) {
      if (Q.length === 0) return null;
      var ae = Q[0], J = Q.pop();
      if (J !== ae) {
        Q[0] = J;
        e: for (var Ne = 0, Ee = Q.length, We = Ee >>> 1; Ne < We; ) {
          var Pe = 2 * (Ne + 1) - 1, Kt = Q[Pe], S = Pe + 1, B = Q[S];
          if (0 > f(Kt, J))
            S < Ee && 0 > f(B, Kt) ? (Q[Ne] = B, Q[S] = J, Ne = S) : (Q[Ne] = Kt, Q[Pe] = J, Ne = Pe);
          else if (S < Ee && 0 > f(B, J))
            Q[Ne] = B, Q[S] = J, Ne = S;
          else break e;
        }
      }
      return ae;
    }
    function f(Q, ae) {
      var J = Q.sortIndex - ae.sortIndex;
      return J !== 0 ? J : Q.id - ae.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      o.unstable_now = function() {
        return g.now();
      };
    } else {
      var y = Date, b = y.now();
      o.unstable_now = function() {
        return y.now() - b;
      };
    }
    var E = [], R = [], C = 1, w = null, L = 3, K = !1, pe = !1, me = !1, F = !1, ce = typeof setTimeout == "function" ? setTimeout : null, be = typeof clearTimeout == "function" ? clearTimeout : null, Oe = typeof setImmediate < "u" ? setImmediate : null;
    function Ge(Q) {
      for (var ae = x(R); ae !== null; ) {
        if (ae.callback === null) c(R);
        else if (ae.startTime <= Q)
          c(R), ae.sortIndex = ae.expirationTime, h(E, ae);
        else break;
        ae = x(R);
      }
    }
    function Xe(Q) {
      if (me = !1, Ge(Q), !pe)
        if (x(E) !== null)
          pe = !0, Te || (Te = !0, Je());
        else {
          var ae = x(R);
          ae !== null && qe(Xe, ae.startTime - Q);
        }
    }
    var Te = !1, ue = -1, oe = 5, Ke = -1;
    function ne() {
      return F ? !0 : !(o.unstable_now() - Ke < oe);
    }
    function we() {
      if (F = !1, Te) {
        var Q = o.unstable_now();
        Ke = Q;
        var ae = !0;
        try {
          e: {
            pe = !1, me && (me = !1, be(ue), ue = -1), K = !0;
            var J = L;
            try {
              t: {
                for (Ge(Q), w = x(E); w !== null && !(w.expirationTime > Q && ne()); ) {
                  var Ne = w.callback;
                  if (typeof Ne == "function") {
                    w.callback = null, L = w.priorityLevel;
                    var Ee = Ne(
                      w.expirationTime <= Q
                    );
                    if (Q = o.unstable_now(), typeof Ee == "function") {
                      w.callback = Ee, Ge(Q), ae = !0;
                      break t;
                    }
                    w === x(E) && c(E), Ge(Q);
                  } else c(E);
                  w = x(E);
                }
                if (w !== null) ae = !0;
                else {
                  var We = x(R);
                  We !== null && qe(
                    Xe,
                    We.startTime - Q
                  ), ae = !1;
                }
              }
              break e;
            } finally {
              w = null, L = J, K = !1;
            }
            ae = void 0;
          }
        } finally {
          ae ? Je() : Te = !1;
        }
      }
    }
    var Je;
    if (typeof Oe == "function")
      Je = function() {
        Oe(we);
      };
    else if (typeof MessageChannel < "u") {
      var Ye = new MessageChannel(), $e = Ye.port2;
      Ye.port1.onmessage = we, Je = function() {
        $e.postMessage(null);
      };
    } else
      Je = function() {
        ce(we, 0);
      };
    function qe(Q, ae) {
      ue = ce(function() {
        Q(o.unstable_now());
      }, ae);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, o.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : oe = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return L;
    }, o.unstable_next = function(Q) {
      switch (L) {
        case 1:
        case 2:
        case 3:
          var ae = 3;
          break;
        default:
          ae = L;
      }
      var J = L;
      L = ae;
      try {
        return Q();
      } finally {
        L = J;
      }
    }, o.unstable_requestPaint = function() {
      F = !0;
    }, o.unstable_runWithPriority = function(Q, ae) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Q = 3;
      }
      var J = L;
      L = Q;
      try {
        return ae();
      } finally {
        L = J;
      }
    }, o.unstable_scheduleCallback = function(Q, ae, J) {
      var Ne = o.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? Ne + J : Ne) : J = Ne, Q) {
        case 1:
          var Ee = -1;
          break;
        case 2:
          Ee = 250;
          break;
        case 5:
          Ee = 1073741823;
          break;
        case 4:
          Ee = 1e4;
          break;
        default:
          Ee = 5e3;
      }
      return Ee = J + Ee, Q = {
        id: C++,
        callback: ae,
        priorityLevel: Q,
        startTime: J,
        expirationTime: Ee,
        sortIndex: -1
      }, J > Ne ? (Q.sortIndex = J, h(R, Q), x(E) === null && Q === x(R) && (me ? (be(ue), ue = -1) : me = !0, qe(Xe, J - Ne))) : (Q.sortIndex = Ee, h(E, Q), pe || K || (pe = !0, Te || (Te = !0, Je()))), Q;
    }, o.unstable_shouldYield = ne, o.unstable_wrapCallback = function(Q) {
      var ae = L;
      return function() {
        var J = L;
        L = ae;
        try {
          return Q.apply(this, arguments);
        } finally {
          L = J;
        }
      };
    };
  })(uc)), uc;
}
var Vp;
function sm() {
  return Vp || (Vp = 1, ic.exports = um()), ic.exports;
}
var sc = { exports: {} }, wt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zp;
function om() {
  if (Zp) return wt;
  Zp = 1;
  var o = pc();
  function h(C) {
    var w = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      w += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var L = 2; L < arguments.length; L++)
        w += "&args[]=" + encodeURIComponent(arguments[L]);
    }
    return "Minified React error #" + C + "; visit " + w + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function x() {
  }
  var c = {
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
  }, f = Symbol.for("react.portal"), g = Symbol.for("react.recoverable"), y = Symbol.for("react.optimistic_key");
  function b(C, w, L) {
    var K = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: K == null ? null : K === y ? y : "" + K,
      children: C,
      containerInfo: w,
      implementation: L
    };
  }
  var E = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function R(C, w) {
    if (C === "font") return "";
    if (typeof w == "string")
      return w === "use-credentials" ? w : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, wt.browser = function(C) {
    return { $$typeof: g, _reason: C };
  }, wt.createPortal = function(C, w) {
    var L = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!w || w.nodeType !== 1 && w.nodeType !== 9 && w.nodeType !== 11)
      throw Error(h(299));
    return b(C, w, null, L);
  }, wt.flushSync = function(C) {
    var w = E.T, L = c.p;
    try {
      if (E.T = null, c.p = 2, C) return C();
    } finally {
      E.T = w, c.p = L, c.d.f();
    }
  }, wt.preconnect = function(C, w) {
    typeof C == "string" && (w ? (w = w.crossOrigin, w = typeof w == "string" ? w === "use-credentials" ? w : "" : void 0) : w = null, c.d.C(C, w));
  }, wt.prefetchDNS = function(C) {
    typeof C == "string" && c.d.D(C);
  }, wt.preinit = function(C, w) {
    if (typeof C == "string" && w && typeof w.as == "string") {
      var L = w.as, K = R(L, w.crossOrigin), pe = typeof w.integrity == "string" ? w.integrity : void 0, me = typeof w.fetchPriority == "string" ? w.fetchPriority : void 0;
      L === "style" ? c.d.S(
        C,
        typeof w.precedence == "string" ? w.precedence : void 0,
        {
          crossOrigin: K,
          integrity: pe,
          fetchPriority: me
        }
      ) : L === "script" && c.d.X(C, {
        crossOrigin: K,
        integrity: pe,
        fetchPriority: me,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0
      });
    }
  }, wt.preinitModule = function(C, w) {
    if (typeof C == "string")
      if (typeof w == "object" && w !== null) {
        if (w.as == null || w.as === "script") {
          var L = R(
            w.as,
            w.crossOrigin
          );
          c.d.M(C, {
            crossOrigin: L,
            integrity: typeof w.integrity == "string" ? w.integrity : void 0,
            nonce: typeof w.nonce == "string" ? w.nonce : void 0,
            fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
          });
        }
      } else w == null && c.d.M(C);
  }, wt.preload = function(C, w) {
    if (typeof C == "string" && typeof w == "object" && w !== null && typeof w.as == "string") {
      var L = w.as, K = R(L, w.crossOrigin);
      c.d.L(C, L, {
        crossOrigin: K,
        integrity: typeof w.integrity == "string" ? w.integrity : void 0,
        nonce: typeof w.nonce == "string" ? w.nonce : void 0,
        type: typeof w.type == "string" ? w.type : void 0,
        fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0,
        referrerPolicy: typeof w.referrerPolicy == "string" ? w.referrerPolicy : void 0,
        imageSrcSet: typeof w.imageSrcSet == "string" ? w.imageSrcSet : void 0,
        imageSizes: typeof w.imageSizes == "string" ? w.imageSizes : void 0,
        media: typeof w.media == "string" ? w.media : void 0
      });
    }
  }, wt.preloadModule = function(C, w) {
    if (typeof C == "string")
      if (w) {
        var L = R(w.as, w.crossOrigin);
        c.d.m(C, {
          as: typeof w.as == "string" && w.as !== "script" ? w.as : void 0,
          crossOrigin: L,
          integrity: typeof w.integrity == "string" ? w.integrity : void 0,
          nonce: typeof w.nonce == "string" ? w.nonce : void 0,
          fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
        });
      } else c.d.m(C);
  }, wt.requestFormReset = function(C) {
    c.d.r(C);
  }, wt.unstable_batchedUpdates = function(C, w) {
    return C(w);
  }, wt.useFormState = function(C, w, L) {
    return E.H.useFormState(C, w, L);
  }, wt.useFormStatus = function() {
    return E.H.useHostTransitionStatus();
  }, wt.version = "19.3.1", wt;
}
var Qp;
function rm() {
  if (Qp) return sc.exports;
  Qp = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (h) {
        console.error(h);
      }
  }
  return o(), sc.exports = om(), sc.exports;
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
var Xp;
function cm() {
  if (Xp) return Gi;
  Xp = 1;
  var o = sm(), h = pc(), x = rm();
  function c(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function g(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function y(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function b(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function E(e) {
    if (g(e) !== e)
      throw Error(c(188));
  }
  function R(e) {
    var t = e.alternate;
    if (!t) {
      if (t = g(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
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
          if (i === l) return E(n), e;
          if (i === a) return E(n), t;
          i = i.sibling;
        }
        throw Error(c(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var s = !1, r = n.child; r; ) {
          if (r === l) {
            s = !0, l = n, a = i;
            break;
          }
          if (r === a) {
            s = !0, a = n, l = i;
            break;
          }
          r = r.sibling;
        }
        if (!s) {
          for (r = i.child; r; ) {
            if (r === l) {
              s = !0, l = i, a = n;
              break;
            }
            if (r === a) {
              s = !0, a = i, l = n;
              break;
            }
            r = r.sibling;
          }
          if (!s) throw Error(c(189));
        }
      }
      if (l.alternate !== a) throw Error(c(190));
    }
    if (l.tag !== 3) throw Error(c(188));
    return l.stateNode.current === l ? e : t;
  }
  function C(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = C(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function w(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && w(
        e.child,
        t,
        l,
        a,
        n,
        i
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function L(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function K(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function pe(e) {
    var t = [null, null], l = L(e);
    return l === null || me(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function me(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && me(
        e,
        t,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function F(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(c(559));
    }
  }
  var ce = null, be = null;
  function Oe(e, t, l) {
    return e === l ? !0 : e === t ? (ce = e, !0) : !1;
  }
  function Ge(e, t, l) {
    return e === l ? (be = e, !1) : e === t ? (be !== null && (ce = e), !0) : !1;
  }
  function Xe(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Te(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var i = t; i; i = l(i)) n++;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var ue = Object.assign, oe = Symbol.for("react.element"), Ke = Symbol.for("react.transitional.element"), ne = Symbol.for("react.portal"), we = Symbol.for("react.fragment"), Je = Symbol.for("react.strict_mode"), Ye = Symbol.for("react.profiler"), $e = Symbol.for("react.consumer"), qe = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), ae = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), Ne = Symbol.for("react.memo"), Ee = Symbol.for("react.lazy"), We = Symbol.for("react.activity"), Pe = Symbol.for("react.legacy_hidden"), Kt = Symbol.for("react.memo_cache_sentinel"), S = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), P = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = P && e[P] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = Symbol.for("react.client.reference");
  function H(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case we:
        return "Fragment";
      case Ye:
        return "Profiler";
      case Je:
        return "StrictMode";
      case ae:
        return "Suspense";
      case J:
        return "SuspenseList";
      case We:
        return "Activity";
      case S:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ne:
          return "Portal";
        case qe:
          return e.displayName || "Context";
        case $e:
          return (e._context.displayName || "Context") + ".Consumer";
        case Q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Ne:
          return t = e.displayName || null, t !== null ? t : H(e.type) || "Memo";
        case Ee:
          t = e._payload, e = e._init;
          try {
            return H(e(t));
          } catch {
          }
      }
    return null;
  }
  var ie = Array.isArray, X = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = x.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, z = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, G = [], W = -1;
  function V(e) {
    return { current: e };
  }
  function Y(e) {
    0 > W || (e.current = G[W], G[W] = null, W--);
  }
  function te(e, t) {
    W++, G[W] = e.current, e.current = t;
  }
  var ye = V(null), st = V(null), ct = V(null), ot = V(null);
  function Jt(e, t) {
    switch (te(ct, t), te(st, e), te(ye, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Kh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Kh(t), e = Jh(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Y(ye), te(ye, e);
  }
  function dl() {
    Y(ye), Y(st), Y(ct);
  }
  function Hn(e) {
    var t = e.memoizedState;
    t !== null && (_n._currentValue = t.memoizedState, te(ot, e)), t = ye.current;
    var l = Jh(t, e.type);
    t !== l && (te(st, e), te(ye, l));
  }
  function qa(e) {
    st.current === e && (Y(ye), Y(st)), ot.current === e && (Y(ot), _n._currentValue = z);
  }
  var Yl, Vi;
  function fl(e) {
    if (Yl === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Yl = t && t[1] || "", Vi = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Yl + e + Vi;
  }
  var Rn = !1;
  function Bn(e, t) {
    if (!e || Rn) return "";
    Rn = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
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
                } catch (Z) {
                  var M = Z;
                }
                Reflect.construct(e, [], U);
              } else {
                try {
                  U.call();
                } catch (Z) {
                  M = Z;
                }
                U = !1;
                try {
                  var k = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), U = !0, new e();
                } finally {
                  U && (k !== void 0 ? Object.defineProperty(e.prototype, "props", k) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Z) {
                M = Z;
              }
              (U = e()) && typeof U.catch == "function" && U.catch(function() {
              });
            }
          } catch (Z) {
            if (Z && M && typeof Z.stack == "string")
              return [Z.stack, M.stack];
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
      var i = a.DetermineComponentFrameRoot(), s = i[0], r = i[1];
      if (s && r) {
        var p = s.split(`
`), N = r.split(`
`);
        for (n = a = 0; a < p.length && !p[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < N.length && !N[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === p.length || n === N.length)
          for (a = p.length - 1, n = N.length - 1; 1 <= a && 0 <= n && p[a] !== N[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (p[a] !== N[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || p[a] !== N[n]) {
                  var O = `
` + p[a].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Rn = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? fl(l) : "";
  }
  function Ts(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return fl(e.type);
      case 16:
        return fl("Lazy");
      case 13:
        return e.child !== t && t !== null ? fl("Suspense Fallback") : fl("Suspense");
      case 19:
        return fl("SuspenseList");
      case 0:
      case 15:
        return Bn(e.type, !1);
      case 11:
        return Bn(e.type.render, !1);
      case 1:
        return Bn(e.type, !0);
      case 31:
        return fl("Activity");
      case 30:
        return fl("ViewTransition");
      default:
        return "";
    }
  }
  function Gn(e) {
    try {
      var t = "", l = null;
      do
        t += Ts(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Yn = Object.prototype.hasOwnProperty, qn = o.unstable_scheduleCallback, Vn = o.unstable_cancelCallback, Zi = o.unstable_shouldYield, Qi = o.unstable_requestPaint, Mt = o.unstable_now, Xi = o.unstable_getCurrentPriorityLevel, Zn = o.unstable_ImmediatePriority, Qn = o.unstable_UserBlockingPriority, xa = o.unstable_NormalPriority, Ki = o.unstable_LowPriority, Xn = o.unstable_IdlePriority, Ji = o.log, Wi = o.unstable_setDisableYieldValue, d = null, m = null;
  function A(e) {
    if (typeof Ji == "function" && Wi(e), m && typeof m.setStrictMode == "function")
      try {
        m.setStrictMode(d, e);
      } catch {
      }
  }
  var q = Math.clz32 ? Math.clz32 : dt, de = Math.log, Ae = Math.LN2;
  function dt(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (de(e) / Ae | 0) | 0;
  }
  var xt = 256, Ii = 262144, $i = 4194304;
  function ba(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function Fi(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var r = a & 134217727;
    return r !== 0 ? (a = r & ~i, a !== 0 ? n = ba(a) : (s &= r, s !== 0 ? n = ba(s) : l || (l = r & ~e, l !== 0 && (n = ba(l))))) : (r = a & ~i, r !== 0 ? n = ba(r) : s !== 0 ? n = ba(s) : l || (l = a & ~e, l !== 0 && (n = ba(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function Kn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function bc(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - q(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function p1(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function yc() {
    var e = $i;
    return $i <<= 1, ($i & 62914560) === 0 && ($i = 4194304), e;
  }
  function Ns(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Jn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function g1(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var r = e.entanglements, p = e.expirationTimes, N = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var O = 31 - q(l), U = 1 << O;
      r[O] = 0, p[O] = -1;
      var M = N[O];
      if (M !== null)
        for (N[O] = null, O = 0; O < M.length; O++) {
          var k = M[O];
          k !== null && (k.lane &= -536870913);
        }
      l &= ~U;
    }
    a !== 0 && vc(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function vc(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - q(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function jc(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - q(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function Sc(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : As(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function As(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function _s(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function zc() {
    var e = j.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : kp(e.type));
  }
  function wc(e, t) {
    var l = j.p;
    try {
      return j.p = e, t();
    } finally {
      j.p = l;
    }
  }
  var Ml = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Ml, Ct = "__reactProps$" + Ml, Va = "__reactContainer$" + Ml, Ec = "__reactEvents$" + Ml, m1 = "__reactListeners$" + Ml, x1 = "__reactHandles$" + Ml, Mc = "__reactResources$" + Ml, Wn = "__reactMarker$" + Ml, Pi = "__reactLoad$" + Ml;
  function eu(e) {
    delete e[bt], delete e[Ct], delete e[m1], delete e[x1];
  }
  function ya(e) {
    var t;
    if (t = e[bt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Va] || l[bt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = dp(e); e !== null; ) {
            if (l = e[bt]) return l;
            e = dp(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Za(e) {
    if (e = e[bt] || e[Va]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function In(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function Qa(e) {
    var t = e[Mc];
    return t || (t = e[Mc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ft(e) {
    e[Wn] = !0;
  }
  function Tc(e) {
    e[Pi] = void 0;
  }
  var Nc = /* @__PURE__ */ new Set(), Ac = {};
  function va(e, t) {
    Xa(e, t), Xa(e + "Capture", t);
  }
  function Xa(e, t) {
    for (Ac[e] = t, e = 0; e < t.length; e++)
      Nc.add(t[e]);
  }
  var b1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), _c = {}, kc = {};
  function y1(e) {
    return Yn.call(kc, e) ? !0 : Yn.call(_c, e) ? !1 : b1.test(e) ? kc[e] = !0 : (_c[e] = !0, !1);
  }
  var _e = !1;
  function Oc() {
    var e = _e;
    return _e = !1, e;
  }
  function tu(e, t, l) {
    if (y1(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function lu(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function Tl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function Bt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Cc(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function v1(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(s) {
          l = "" + s, i.call(this, s);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(s) {
          l = "" + s;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function ks(e) {
    if (!e._valueTracker) {
      var t = Cc(e) ? "checked" : "value";
      e._valueTracker = v1(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Lc(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = Cc(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var j1 = /[\n"\\]/g;
  function Wt(e) {
    return e.replace(
      j1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Os(e, t, l, a, n, i, s, r) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Bt(t)) : e.value !== "" + Bt(t) && (e.value = "" + Bt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Cs(e, Bt(e.value)) : Cs(e, Bt(t)) : l != null ? Cs(e, Bt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + Bt(r) : e.removeAttribute("name");
  }
  function Dc(e, t, l, a, n, i, s, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        ks(e);
        return;
      }
      l = l != null ? "" + Bt(l) : "", t = t != null ? "" + Bt(t) : l, r || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = r ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), ks(e);
  }
  function Cs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ka(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Bt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Uc(e, t, l) {
    if (t != null && (t = "" + Bt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Bt(l) : "";
  }
  function Hc(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(c(92));
        if (ie(a)) {
          if (1 < a.length) throw Error(c(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Bt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), ks(e);
  }
  function Ja(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var S1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Rc(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || S1.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Bc(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", _e = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (Rc(e, n, a), _e = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && Rc(e, i, t[i]);
  }
  function Ls(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var z1 = /* @__PURE__ */ new Map([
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
  ]), w1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function au(e) {
    return w1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function hl() {
  }
  var Ds = null;
  function Us(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Wa = null, Ia = null;
  function Gc(e) {
    var t = Za(e);
    if (t && (e = t.stateNode)) {
      var l = e[Ct] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Os(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Wt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[Ct] || null;
                if (!n) throw Error(c(90));
                Os(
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
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && Lc(a);
          }
          break e;
        case "textarea":
          Uc(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Ka(e, !!l.multiple, t, !1);
      }
    }
  }
  var Hs = !1;
  function Yc(e, t, l) {
    if (Hs) return e(t, l);
    Hs = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Hs = !1, (Wa !== null || Ia !== null) && (as(), Wa && (t = Wa, e = Ia, Ia = Wa = null, Gc(t), e)))
        for (t = 0; t < e.length; t++) Gc(e[t]);
    }
  }
  function $n(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[Ct] || null;
    if (a === null) return null;
    l = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        c(231, t, typeof l)
      );
    return l;
  }
  var Nl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Rs = !1;
  if (Nl)
    try {
      var Fn = {};
      Object.defineProperty(Fn, "passive", {
        get: function() {
          Rs = !0;
        }
      }), window.addEventListener("test", Fn, Fn), window.removeEventListener("test", Fn, Fn);
    } catch {
      Rs = !1;
    }
  var ql = null, Bs = null, nu = null;
  function qc() {
    if (nu) return nu;
    var e, t = Bs, l = t.length, a, n = "value" in ql ? ql.value : ql.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === n[i - a]; a++) ;
    return nu = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function iu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function uu() {
    return !0;
  }
  function Vc() {
    return !1;
  }
  function At(e) {
    function t(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (l = e[r], this[r] = l ? l(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? uu : Vc, this.isPropagationStopped = Vc, this;
    }
    return ue(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = uu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = uu);
      },
      persist: function() {
      },
      isPersistent: uu
    }), t;
  }
  var Vl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, su = At(Vl), Pn = ue({}, Vl, { view: 0, detail: 0 }), E1 = At(Pn), Gs, Ys, ei, ou = ue({}, Pn, {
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
    getModifierState: Vs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ei && (ei && e.type === "mousemove" ? (Gs = e.screenX - ei.screenX, Ys = e.screenY - ei.screenY) : Ys = Gs = 0, ei = e), Gs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ys;
    }
  }), Zc = At(ou), M1 = ue({}, ou, { dataTransfer: 0 }), T1 = At(M1), N1 = ue({}, Pn, { relatedTarget: 0 }), qs = At(N1), A1 = ue({}, Vl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _1 = At(A1), k1 = ue({}, Vl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), O1 = At(k1), C1 = ue({}, Vl, { data: 0 }), Qc = At(C1), L1 = {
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
  function H1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = U1[e]) ? !!t[e] : !1;
  }
  function Vs() {
    return H1;
  }
  var R1 = ue({}, Pn, {
    key: function(e) {
      if (e.key) {
        var t = L1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = iu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? D1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Vs,
    charCode: function(e) {
      return e.type === "keypress" ? iu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? iu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), B1 = At(R1), G1 = ue({}, ou, {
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
  }), Xc = At(G1), Y1 = ue({}, Vl, { submitter: 0 }), q1 = At(Y1), V1 = ue({}, Pn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Vs
  }), Z1 = At(V1), Q1 = ue({}, Vl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), X1 = At(Q1), K1 = ue({}, ou, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), J1 = At(K1), W1 = ue({}, Vl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), I1 = At(W1), $1 = [9, 13, 27, 32], Zs = Nl && "CompositionEvent" in window, ti = null;
  Nl && "documentMode" in document && (ti = document.documentMode);
  var F1 = Nl && "TextEvent" in window && !ti, Kc = Nl && (!Zs || ti && 8 < ti && 11 >= ti), Jc = " ", Wc = !1;
  function Ic(e, t) {
    switch (e) {
      case "keyup":
        return $1.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function $c(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var $a = !1;
  function P1(e, t) {
    switch (e) {
      case "compositionend":
        return $c(t);
      case "keypress":
        return t.which !== 32 ? null : (Wc = !0, Jc);
      case "textInput":
        return e = t.data, e === Jc && Wc ? null : e;
      default:
        return null;
    }
  }
  function eg(e, t) {
    if ($a)
      return e === "compositionend" || !Zs && Ic(e, t) ? (e = qc(), nu = Bs = ql = null, $a = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Kc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var tg = {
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
  function Fc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!tg[e.type] : t === "textarea";
  }
  function Pc(e, t, l, a) {
    Wa ? Ia ? Ia.push(a) : Ia = [a] : Wa = a, t = rs(t, "onChange"), 0 < t.length && (l = new su(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var li = null, ai = null;
  function lg(e) {
    Yh(e, 0);
  }
  function ru(e) {
    var t = In(e);
    if (Lc(t)) return e;
  }
  function ed(e, t) {
    if (e === "change") return t;
  }
  var td = !1;
  if (Nl) {
    var Qs;
    if (Nl) {
      var Xs = "oninput" in document;
      if (!Xs) {
        var ld = document.createElement("div");
        ld.setAttribute("oninput", "return;"), Xs = typeof ld.oninput == "function";
      }
      Qs = Xs;
    } else Qs = !1;
    td = Qs && (!document.documentMode || 9 < document.documentMode);
  }
  function ad() {
    li && (li.detachEvent("onpropertychange", nd), ai = li = null);
  }
  function nd(e) {
    if (e.propertyName === "value" && ru(ai)) {
      var t = [];
      Pc(
        t,
        ai,
        e,
        Us(e)
      ), Yc(lg, t);
    }
  }
  function ag(e, t, l) {
    e === "focusin" ? (ad(), li = t, ai = l, li.attachEvent("onpropertychange", nd)) : e === "focusout" && ad();
  }
  function ng(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ru(ai);
  }
  function ig(e, t) {
    if (e === "click") return ru(t);
  }
  function ug(e, t) {
    if (e === "input" || e === "change")
      return ru(t);
  }
  function sg(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Gt = typeof Object.is == "function" ? Object.is : sg;
  function ni(e, t) {
    if (Gt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Yn.call(t, n) || !Gt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Ks(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function id(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ud(e, t) {
    var l = id(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = id(l);
    }
  }
  function sd(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? sd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function od(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Ks(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Ks(e.document);
    }
    return t;
  }
  function Js(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var og = Nl && "documentMode" in document && 11 >= document.documentMode, Fa = null, Ws = null, ii = null, Is = !1;
  function rd(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Is || Fa == null || Fa !== Ks(a) || (a = Fa, "selectionStart" in a && Js(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ii && ni(ii, a) || (ii = a, a = rs(Ws, "onSelect"), 0 < a.length && (t = new su(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Fa)));
  }
  function ja(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Pa = {
    animationend: ja("Animation", "AnimationEnd"),
    animationiteration: ja("Animation", "AnimationIteration"),
    animationstart: ja("Animation", "AnimationStart"),
    transitionrun: ja("Transition", "TransitionRun"),
    transitionstart: ja("Transition", "TransitionStart"),
    transitioncancel: ja("Transition", "TransitionCancel"),
    transitionend: ja("Transition", "TransitionEnd")
  }, $s = {}, cd = {};
  Nl && (cd = document.createElement("div").style, "AnimationEvent" in window || (delete Pa.animationend.animation, delete Pa.animationiteration.animation, delete Pa.animationstart.animation), "TransitionEvent" in window || delete Pa.transitionend.transition);
  function Sa(e) {
    if ($s[e]) return $s[e];
    if (!Pa[e]) return e;
    var t = Pa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in cd)
        return $s[e] = t[l];
    return e;
  }
  var dd = Sa("animationend"), fd = Sa("animationiteration"), hd = Sa("animationstart"), rg = Sa("transitionrun"), cg = Sa("transitionstart"), dg = Sa("transitioncancel"), pd = Sa("transitionend"), gd = /* @__PURE__ */ new Map(), Fs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Fs.push("scrollEnd");
  function nl(e, t) {
    gd.set(e, t), va(t, [e]);
  }
  var fg = 0;
  function Al(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = ol.identifierPrefix;
    var l = fg++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function md(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = vn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function _l(e, t) {
    return e = md(e), t = md(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var cu = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, It = [], en = 0, Ps = 0;
  function du() {
    for (var e = en, t = Ps = en = 0; t < e; ) {
      var l = It[t];
      It[t++] = null;
      var a = It[t];
      It[t++] = null;
      var n = It[t];
      It[t++] = null;
      var i = It[t];
      if (It[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && xd(l, n, i);
    }
  }
  function fu(e, t, l, a) {
    It[en++] = e, It[en++] = t, It[en++] = l, It[en++] = a, Ps |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function eo(e, t, l, a) {
    return fu(e, t, l, a), hu(e);
  }
  function za(e, t) {
    return fu(e, null, null, t), hu(e);
  }
  function xd(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - q(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function hu(e) {
    if (50 < Ti)
      throw Ti = 0, ls = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var tn = {};
  function hg(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Lt(e, t, l, a) {
    return new hg(e, t, l, a);
  }
  function to(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function kl(e, t) {
    var l = e.alternate;
    return l === null ? (l = Lt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function bd(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function pu(e, t, l, a, n, i) {
    var s = 0;
    if (a = e, typeof a == "function") to(a) && (s = 1);
    else if (typeof a == "string")
      s = Y0(
        e,
        l,
        ye.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case We:
          return e = Lt(31, l, t, n), e.elementType = We, e.lanes = i, e;
        case we:
          return wa(l.children, n, i, t);
        case Je:
          s = 8, n |= 24;
          break;
        case Ye:
          return e = Lt(12, l, t, n | 2), e.elementType = Ye, e.lanes = i, e;
        case ae:
          return e = Lt(13, l, t, n), e.elementType = ae, e.lanes = i, e;
        case J:
          return e = Lt(19, l, t, n), e.elementType = J, e.lanes = i, e;
        case Pe:
        case S:
          return e = n | 32, e = Lt(30, l, t, e), e.elementType = S, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case qe:
                s = 10;
                break e;
              case $e:
                s = 9;
                break e;
              case Q:
                s = 11;
                break e;
              case Ne:
                s = 14;
                break e;
              case Ee:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Lt(s, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function wa(e, t, l, a) {
    return e = Lt(7, e, a, t), e.lanes = l, e;
  }
  function lo(e, t, l) {
    return e = Lt(6, e, null, t), e.lanes = l, e;
  }
  function yd(e) {
    var t = Lt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ao(e, t, l) {
    return t = Lt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var vd = /* @__PURE__ */ new WeakMap();
  function $t(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = vd.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Gn(t)
      }, vd.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Gn(t)
    };
  }
  var ln = [], an = 0, gu = null, ui = 0, Ft = [], Pt = 0, Zl = null, pl = 1, gl = "";
  function Ol(e, t) {
    ln[an++] = ui, ln[an++] = gu, gu = e, ui = t;
  }
  function jd(e, t, l) {
    Ft[Pt++] = pl, Ft[Pt++] = gl, Ft[Pt++] = Zl, Zl = e;
    var a = pl;
    e = gl;
    var n = 32 - q(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - q(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, pl = 1 << 32 - q(t) + n | l << n | a, gl = i + e;
    } else
      pl = 1 << i | l << n | a, gl = e;
  }
  function mu(e) {
    e.return !== null && (Ol(e, 1), jd(e, 1, 0));
  }
  function no(e) {
    for (; e === gu; )
      gu = ln[--an], ln[an] = null, ui = ln[--an], ln[an] = null;
    for (; e === Zl; )
      Zl = Ft[--Pt], Ft[Pt] = null, gl = Ft[--Pt], Ft[Pt] = null, pl = Ft[--Pt], Ft[Pt] = null;
  }
  function Sd(e, t) {
    Ft[Pt++] = pl, Ft[Pt++] = gl, Ft[Pt++] = Zl, pl = t.id, gl = t.overflow, Zl = e;
  }
  var ht = null, Ze = null, ge = !1, Ql = null, el = !1, io = Error(c(519));
  function Xl(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw si($t(t, e)), io;
  }
  function zd(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[bt] = e, t[Ct] = a, l) {
      case "dialog":
        je("cancel", t), je("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        je("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ai.length; l++)
          je(Ai[l], t);
        break;
      case "source":
        je("error", t);
        break;
      case "img":
      case "image":
      case "link":
        je("error", t), je("load", t);
        break;
      case "details":
        je("toggle", t);
        break;
      case "input":
        je("invalid", t), Dc(
          t,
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
        je("invalid", t);
        break;
      case "textarea":
        je("invalid", t), Hc(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Qh(t.textContent, l) ? (a.popover != null && (je("beforetoggle", t), je("toggle", t)), a.onScroll != null && je("scroll", t), a.onScrollEnd != null && je("scrollend", t), a.onClick != null && (t.onclick = hl), t = !0) : t = !1, t || Xl(e, !0);
  }
  function xu(e) {
    for (ht = e.return; ht; )
      switch (ht.tag) {
        case 5:
        case 31:
        case 13:
          el = !1;
          return;
        case 27:
        case 3:
          el = !0;
          return;
        default:
          ht = ht.return;
      }
  }
  function nn(e) {
    if (e !== ht) return !1;
    if (!ge) return xu(e), ge = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Ur(e.type, e.memoizedProps)), l = !l), l && Ze && Xl(e), xu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ze = cp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ze = cp(e);
    } else
      t === 27 ? (t = Ze, oa(e.type) ? (e = Qr, Qr = null, Ze = e) : Ze = t) : Ze = ht ? ll(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ea() {
    Ze = ht = null, ge = !1;
  }
  function uo() {
    var e = Ql;
    return e !== null && (Ht === null ? Ht = e : Ht.push.apply(
      Ht,
      e
    ), Ql = null), e;
  }
  function si(e) {
    Ql === null ? Ql = [e] : Ql.push(e);
  }
  var so = V(null), Ma = null, Cl = null;
  function Kl(e, t, l) {
    te(so, t._currentValue), t._currentValue = l;
  }
  function Ll(e) {
    e._currentValue = so.current, Y(so);
  }
  function bu(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function oo(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var r = i;
          i = n;
          for (var p = 0; p < t.length; p++)
            if (r.context === t[p]) {
              i.lanes |= l, r = i.alternate, r !== null && (r.lanes |= l), bu(
                i.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          i = r.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(c(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), bu(s, l, e), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), bu(
          n.return,
          l,
          e
        ), s = n.child, s = s !== null ? s.sibling : null) : s = n.child;
      if (s !== null) s.return = n;
      else
        for (s = n; s !== null; ) {
          if (s === e) {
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
  function Ta(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var s = n.alternate;
        if (s === null) throw Error(c(387));
        if (s = s.memoizedProps, s !== null) {
          var r = n.type;
          Gt(n.pendingProps.value, s.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (n === ot.current) {
        if (s = n.alternate, s === null) throw Error(c(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(_n) : e = [_n]);
      }
      n = n.return;
    }
    return e !== null && oo(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function yu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Gt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Na(e) {
    Ma = e, Cl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return wd(Ma, e);
  }
  function vu(e, t) {
    return Ma === null && Na(e), wd(e, t);
  }
  function wd(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Cl === null) {
      if (e === null) throw Error(c(308));
      Cl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Cl = Cl.next = t;
    return l;
  }
  var pg = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, gg = o.unstable_scheduleCallback, mg = o.unstable_NormalPriority, at = {
    $$typeof: qe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ro() {
    return {
      controller: new pg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function oi(e) {
    e.refCount--, e.refCount === 0 && gg(mg, function() {
      e.controller.abort();
    });
  }
  function Ed(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var ri = null;
  function xg(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var ci = null, co = 0, Aa = 0, un = null;
  function bg(e, t) {
    if (ci === null) {
      var l = ci = [];
      co = 0, Aa = Tr(), un = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return co++, t.then(Md, Md), t;
  }
  function Md() {
    if (--co === 0 && (ri = null, ci !== null)) {
      un !== null && (un.status = "fulfilled");
      var e = ci;
      ci = null, Aa = 0, un = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function yg(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var Td = X.S;
  X.S = function(e, t) {
    if (vh = Mt(), typeof t == "object" && t !== null && typeof t.then == "function" && bg(e, t), ri !== null)
      for (var l = wn; l !== null; )
        Ed(l, ri), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = wn; a !== null; )
        Ed(a, l), a = a.next;
      if (Aa !== 0) {
        a = ri, a === null && (a = ri = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    Td !== null && Td(e, t);
  };
  var _a = V(null);
  function fo() {
    var e = _a.current;
    return e !== null ? e : Ve.pooledCache;
  }
  function ju(e, t) {
    t === null ? te(_a, _a.current) : te(_a, t.pool);
  }
  function Nd() {
    var e = fo();
    return e === null ? null : { parent: at._currentValue, pool: e };
  }
  var sn = Error(c(460)), ho = Error(c(474)), Su = Error(c(542)), zu = { then: function() {
  } };
  function Ad(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function _d(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(hl, hl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Od(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
      default:
        if (typeof t.status == "string") t.then(hl, hl);
        else {
          if (e = Ve, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Od(e), e;
        }
        throw Oa = t, sn;
    }
  }
  function ka(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Oa = l, sn) : l;
    }
  }
  var Oa = null;
  function kd() {
    if (Oa === null) throw Error(c(459));
    var e = Oa;
    return Oa = null, e;
  }
  function Od(e) {
    if (e === sn || e === Su)
      throw Error(c(483));
  }
  var on = null, di = 0;
  function wu(e) {
    var t = di;
    return di += 1, on === null && (on = []), _d(on, e, t);
  }
  function Jl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Eu(e, t) {
    throw t.$$typeof === oe ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(
      c(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Cd(e) {
    function t(T, v) {
      if (e) {
        var _ = T.deletions;
        _ === null ? (T.deletions = [v], T.flags |= 16) : _.push(v);
      }
    }
    function l(T, v) {
      if (!e) return null;
      for (; v !== null; )
        t(T, v), v = v.sibling;
      return null;
    }
    function a(T) {
      for (var v = /* @__PURE__ */ new Map(); T !== null; )
        T.key === null ? v.set(T.index, T) : v.set(T.key, T), T = T.sibling;
      return v;
    }
    function n(T, v) {
      return T = kl(T, v), T.index = 0, T.sibling = null, T;
    }
    function i(T, v, _) {
      return T.index = _, e ? (_ = T.alternate, _ !== null ? (_ = _.index, _ < v ? (T.flags |= 2, v) : _) : (T.flags |= 134217730, v)) : (T.flags |= 1048576, v);
    }
    function s(T) {
      return e && T.alternate === null && (T.flags |= 134217730), T;
    }
    function r(T, v, _, D) {
      return v === null || v.tag !== 6 ? (v = lo(_, T.mode, D), v.return = T, v) : (v = n(v, _), v.return = T, v);
    }
    function p(T, v, _, D) {
      var I = _.type;
      return I === we ? (T = O(
        T,
        v,
        _.props.children,
        D,
        _.key
      ), Jl(T, _), T) : v !== null && (v.elementType === I || typeof I == "object" && I !== null && I.$$typeof === Ee && ka(I) === v.type) ? (v = n(v, _.props), Jl(v, _), v.return = T, v) : (v = pu(
        _.type,
        _.key,
        _.props,
        null,
        T.mode,
        D
      ), Jl(v, _), v.return = T, v);
    }
    function N(T, v, _, D) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== _.containerInfo || v.stateNode.implementation !== _.implementation ? (v = ao(_, T.mode, D), v.return = T, v) : (v = n(v, _.children || []), v.return = T, v);
    }
    function O(T, v, _, D, I) {
      return v === null || v.tag !== 7 ? (v = wa(
        _,
        T.mode,
        D,
        I
      ), v.return = T, v) : (v = n(v, _), v.return = T, v);
    }
    function U(T, v, _) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = lo(
          "" + v,
          T.mode,
          _
        ), v.return = T, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Ke:
            return _ = pu(
              v.type,
              v.key,
              v.props,
              null,
              T.mode,
              _
            ), Jl(_, v), _.return = T, _;
          case ne:
            return v = ao(
              v,
              T.mode,
              _
            ), v.return = T, v;
          case Ee:
            return v = ka(v), U(T, v, _);
        }
        if (ie(v) || ee(v))
          return v = wa(
            v,
            T.mode,
            _,
            null
          ), v.return = T, v;
        if (typeof v.then == "function")
          return U(T, wu(v), _);
        if (v.$$typeof === qe)
          return U(
            T,
            vu(T, v),
            _
          );
        Eu(T, v);
      }
      return null;
    }
    function M(T, v, _, D) {
      var I = v !== null ? v.key : null;
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return I !== null ? null : r(T, v, "" + _, D);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Ke:
            return _.key === I ? p(T, v, _, D) : null;
          case ne:
            return _.key === I ? N(T, v, _, D) : null;
          case Ee:
            return _ = ka(_), M(T, v, _, D);
        }
        if (ie(_) || ee(_))
          return I !== null ? null : O(T, v, _, D, null);
        if (typeof _.then == "function")
          return M(
            T,
            v,
            wu(_),
            D
          );
        if (_.$$typeof === qe)
          return M(
            T,
            v,
            vu(T, _),
            D
          );
        Eu(T, _);
      }
      return null;
    }
    function k(T, v, _, D, I) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return T = T.get(_) || null, r(v, T, "" + D, I);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Ke:
            return T = T.get(
              D.key === null ? _ : D.key
            ) || null, p(v, T, D, I);
          case ne:
            return T = T.get(
              D.key === null ? _ : D.key
            ) || null, N(v, T, D, I);
          case Ee:
            return D = ka(D), k(
              T,
              v,
              _,
              D,
              I
            );
        }
        if (ie(D) || ee(D))
          return T = T.get(_) || null, O(v, T, D, I, null);
        if (typeof D.then == "function")
          return k(
            T,
            v,
            _,
            wu(D),
            I
          );
        if (D.$$typeof === qe)
          return k(
            T,
            v,
            _,
            vu(v, D),
            I
          );
        Eu(v, D);
      }
      return null;
    }
    function Z(T, v, _, D) {
      for (var I = null, ze = null, le = v, se = v = 0, ut = null; le !== null && se < _.length; se++) {
        le.index > se ? (ut = le, le = null) : ut = le.sibling;
        var Me = M(
          T,
          le,
          _[se],
          D
        );
        if (Me === null) {
          le === null && (le = ut);
          break;
        }
        e && le && Me.alternate === null && t(T, le), v = i(Me, v, se), ze === null ? I = Me : ze.sibling = Me, ze = Me, le = ut;
      }
      if (se === _.length)
        return l(T, le), ge && Ol(T, se), I;
      if (le === null) {
        for (; se < _.length; se++)
          le = U(T, _[se], D), le !== null && (v = i(
            le,
            v,
            se
          ), ze === null ? I = le : ze.sibling = le, ze = le);
        return ge && Ol(T, se), I;
      }
      for (le = a(le); se < _.length; se++)
        ut = k(
          le,
          T,
          se,
          _[se],
          D
        ), ut !== null && (e && (Me = ut.alternate, Me !== null && le.delete(Me.key === null ? se : Me.key)), v = i(
          ut,
          v,
          se
        ), ze === null ? I = ut : ze.sibling = ut, ze = ut);
      return e && le.forEach(function(ha) {
        return t(T, ha);
      }), ge && Ol(T, se), I;
    }
    function $(T, v, _, D) {
      if (_ == null) throw Error(c(151));
      for (var I = null, ze = null, le = v, se = v = 0, ut = null, Me = _.next(); le !== null && !Me.done; se++, Me = _.next()) {
        le.index > se ? (ut = le, le = null) : ut = le.sibling;
        var ha = M(T, le, Me.value, D);
        if (ha === null) {
          le === null && (le = ut);
          break;
        }
        e && le && ha.alternate === null && t(T, le), v = i(ha, v, se), ze === null ? I = ha : ze.sibling = ha, ze = ha, le = ut;
      }
      if (Me.done)
        return l(T, le), ge && Ol(T, se), I;
      if (le === null) {
        for (; !Me.done; se++, Me = _.next())
          Me = U(T, Me.value, D), Me !== null && (v = i(Me, v, se), ze === null ? I = Me : ze.sibling = Me, ze = Me);
        return ge && Ol(T, se), I;
      }
      for (le = a(le); !Me.done; se++, Me = _.next())
        Me = k(le, T, se, Me.value, D), Me !== null && (e && (ut = Me.alternate, ut !== null && le.delete(
          ut.key === null ? se : ut.key
        )), v = i(Me, v, se), ze === null ? I = Me : ze.sibling = Me, ze = Me);
      return e && le.forEach(function(P0) {
        return t(T, P0);
      }), ge && Ol(T, se), I;
    }
    function he(T, v, _, D) {
      if (typeof _ == "object" && _ !== null && _.type === we && _.key === null && _.props.ref === void 0 && (_ = _.props.children), typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Ke:
            e: {
              for (var I = _.key; v !== null; ) {
                if (v.key === I) {
                  if (I = _.type, I === we) {
                    if (v.tag === 7) {
                      l(
                        T,
                        v.sibling
                      ), D = n(
                        v,
                        _.props.children
                      ), Jl(D, _), D.return = T, T = D;
                      break e;
                    }
                  } else if (v.elementType === I || typeof I == "object" && I !== null && I.$$typeof === Ee && ka(I) === v.type) {
                    l(
                      T,
                      v.sibling
                    ), D = n(v, _.props), Jl(D, _), D.return = T, T = D;
                    break e;
                  }
                  l(T, v);
                  break;
                } else t(T, v);
                v = v.sibling;
              }
              _.type === we ? (D = wa(
                _.props.children,
                T.mode,
                D,
                _.key
              ), Jl(D, _), D.return = T, T = D) : (D = pu(
                _.type,
                _.key,
                _.props,
                null,
                T.mode,
                D
              ), Jl(D, _), D.return = T, T = D);
            }
            return s(T);
          case ne:
            e: {
              for (I = _.key; v !== null; ) {
                if (v.key === I)
                  if (v.tag === 4 && v.stateNode.containerInfo === _.containerInfo && v.stateNode.implementation === _.implementation) {
                    l(
                      T,
                      v.sibling
                    ), D = n(v, _.children || []), D.return = T, T = D;
                    break e;
                  } else {
                    l(T, v);
                    break;
                  }
                else t(T, v);
                v = v.sibling;
              }
              D = ao(_, T.mode, D), D.return = T, T = D;
            }
            return s(T);
          case Ee:
            return _ = ka(_), he(
              T,
              v,
              _,
              D
            );
        }
        if (ie(_))
          return Z(
            T,
            v,
            _,
            D
          );
        if (ee(_)) {
          if (I = ee(_), typeof I != "function") throw Error(c(150));
          return _ = I.call(_), $(
            T,
            v,
            _,
            D
          );
        }
        if (typeof _.then == "function")
          return he(
            T,
            v,
            wu(_),
            D
          );
        if (_.$$typeof === qe)
          return he(
            T,
            v,
            vu(T, _),
            D
          );
        Eu(T, _);
      }
      return typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint" ? (_ = "" + _, v !== null && v.tag === 6 ? (l(T, v.sibling), D = n(v, _), D.return = T, T = D) : (l(T, v), D = lo(_, T.mode, D), D.return = T, T = D), s(T)) : l(T, v);
    }
    return function(T, v, _, D) {
      try {
        di = 0;
        var I = he(
          T,
          v,
          _,
          D
        );
        return on = null, I;
      } catch (le) {
        if (le === sn || le === Su) throw le;
        var ze = Lt(29, le, null, T.mode);
        return ze.lanes = D, ze.return = T, ze;
      } finally {
      }
    };
  }
  var Ca = Cd(!0), Ld = Cd(!1), Wl = !1;
  function po(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function go(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Il(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function $l(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ce & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = hu(e), xd(e, null, l), t;
    }
    return fu(e, a, t, l), hu(e);
  }
  function fi(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, jc(e, l);
    }
  }
  function mo(e, t) {
    var l = e.updateQueue, a = e.alternate;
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
        i === null ? n = i = t : i = i.next = t;
      } else n = i = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var xo = !1;
  function hi() {
    if (xo) {
      var e = un;
      if (e !== null) throw e;
    }
  }
  function pi(e, t, l, a) {
    xo = !1;
    var n = e.updateQueue;
    Wl = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var p = r, N = p.next;
      p.next = null, s === null ? i = N : s.next = N, s = p;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, r = O.lastBaseUpdate, r !== s && (r === null ? O.firstBaseUpdate = N : r.next = N, O.lastBaseUpdate = p));
    }
    if (i !== null) {
      var U = n.baseState;
      s = 0, O = N = p = null, r = i;
      do {
        var M = r.lane & -536870913, k = M !== r.lane;
        if (k ? (Se & M) === M : (a & M) === M) {
          M !== 0 && M === Aa && (xo = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          e: {
            var Z = e, $ = r;
            M = t;
            var he = l;
            switch ($.tag) {
              case 1:
                if (Z = $.payload, typeof Z == "function") {
                  U = Z.call(he, U, M);
                  break e;
                }
                U = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = $.payload, M = typeof Z == "function" ? Z.call(he, U, M) : Z, M == null) break e;
                U = ue({}, U, M);
                break e;
              case 2:
                Wl = !0;
            }
          }
          M = r.callback, M !== null && (e.flags |= 64, k && (e.flags |= 8192), k = n.callbacks, k === null ? n.callbacks = [M] : k.push(M));
        } else
          k = {
            lane: M,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, O === null ? (N = O = k, p = U) : O = O.next = k, s |= M;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          k = r, r = k.next, k.next = null, n.lastBaseUpdate = k, n.shared.pending = null;
        }
      } while (!0);
      O === null && (p = U), n.baseState = p, n.firstBaseUpdate = N, n.lastBaseUpdate = O, i === null && (n.shared.lanes = 0), na |= s, e.lanes = s, e.memoizedState = U;
    }
  }
  function Dd(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function Ud(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Dd(l[e], t);
  }
  var Fl = V(null), Mu = V(0);
  function Hd(e, t) {
    e = Bl, te(Mu, e), te(Fl, t), Bl = e | t.baseLanes;
  }
  function bo() {
    te(Mu, Bl), te(Fl, Fl.current);
  }
  function yo() {
    Bl = Mu.current, Y(Fl), Y(Mu);
  }
  var vt = V(null), Tt = null;
  function Pl(e) {
    var t = e.alternate;
    te(jt, jt.current & 1), te(vt, e), Tt === null && (t === null || Fl.current !== null || t.memoizedState !== null) && (Tt = e);
  }
  function vo(e) {
    te(jt, jt.current), te(vt, e), Tt === null && (Tt = e);
  }
  function Rd(e) {
    e.tag === 22 ? (te(jt, jt.current), te(vt, e), Tt === null && (Tt = e)) : ea();
  }
  function ea() {
    te(jt, jt.current), te(vt, vt.current);
  }
  function Yt(e) {
    Y(vt), Tt === e && (Tt = null), Y(jt);
  }
  var jt = V(0);
  function gi(e, t) {
    te(vt, vt.current), te(jt, t);
  }
  function jo(e) {
    Y(jt), Y(vt), Tt === e && (Tt = null);
  }
  function Tu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Vr(l) || Zr(l)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Dl = 0, fe = null, Be = null, nt = null, Nu = !1, rn = !1, La = !1, Au = 0, mi = 0, cn = null, vg = 0;
  function et() {
    throw Error(c(321));
  }
  function So(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Gt(e[l], t[l])) return !1;
    return !0;
  }
  function zo(e, t, l, a, n, i) {
    return Dl = i, fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, X.H = e === null || e.memoizedState === null ? Sf : zf, La = !1, i = l(a, n), La = !1, rn && (i = Gd(
      t,
      l,
      a,
      n
    )), Bd(e), i;
  }
  function Bd(e) {
    X.H = Uu;
    var t = Be !== null && Be.next !== null;
    if (Dl = 0, nt = Be = fe = null, Nu = !1, mi = 0, cn = null, t) throw Error(c(300));
    e === null || it || (e = e.dependencies, e !== null && yu(e) && (it = !0));
  }
  function Gd(e, t, l, a) {
    fe = e;
    var n = 0;
    do {
      if (rn && (cn = null), mi = 0, rn = !1, 25 <= n) throw Error(c(301));
      if (n += 1, nt = Be = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      X.H = Ng, i = t(l, a);
    } while (rn);
    return i;
  }
  function jg() {
    var e = X.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? xi(t) : t, e = e.useState()[0], (Be !== null ? Be.memoizedState : null) !== e && (fe.flags |= 1024), t;
  }
  function wo() {
    var e = Au !== 0;
    return Au = 0, e;
  }
  function Eo(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Mo(e) {
    if (Nu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Nu = !1;
    }
    Dl = 0, nt = Be = fe = null, rn = !1, mi = Au = 0, cn = null;
  }
  function _t() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return nt === null ? fe.memoizedState = nt = e : nt = nt.next = e, nt;
  }
  function lt() {
    if (Be === null) {
      var e = fe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Be.next;
    var t = nt === null ? fe.memoizedState : nt.next;
    if (t !== null)
      nt = t, Be = e;
    else {
      if (e === null)
        throw fe.alternate === null ? Error(c(467)) : Error(c(310));
      Be = e, e = {
        memoizedState: Be.memoizedState,
        baseState: Be.baseState,
        baseQueue: Be.baseQueue,
        queue: Be.queue,
        next: null
      }, nt === null ? fe.memoizedState = nt = e : nt = nt.next = e;
    }
    return nt;
  }
  function _u() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xi(e) {
    var t = mi;
    return mi += 1, cn === null && (cn = []), e = _d(cn, e, t), t = fe, (nt === null ? t.memoizedState : nt.next) === null && (t = t.alternate, X.H = t === null || t.memoizedState === null ? Sf : zf), e;
  }
  function ku(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return xi(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === qe) return yt(e);
    }
    throw Error(c(438, String(e)));
  }
  function To(e) {
    var t = null, l = fe.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = fe.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = _u(), fe.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Kt;
    return t.index++, l;
  }
  function Ul(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ou(e) {
    var t = lt();
    return No(t, Be, e);
  }
  function No(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var s = n.next;
        n.next = i.next, i.next = s;
      }
      t.baseQueue = n = i, a.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var r = s = null, p = null, N = t, O = !1;
      do {
        var U = N.lane & -536870913;
        if (U !== N.lane ? (Se & U) === U : (Dl & U) === U) {
          var M = N.revertLane;
          if (M === 0)
            p !== null && (p = p.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), U === Aa && (O = !0);
          else if ((Dl & M) === M) {
            N = N.next, M === Aa && (O = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, p === null ? (r = p = U, s = i) : p = p.next = U, fe.lanes |= M, na |= M;
          U = N.action, La && l(i, U), i = N.hasEagerState ? N.eagerState : l(i, U);
        } else
          M = {
            lane: U,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, p === null ? (r = p = M, s = i) : p = p.next = M, fe.lanes |= U, na |= U;
        N = N.next;
      } while (N !== null && N !== t);
      if (p === null ? s = i : p.next = r, !Gt(i, e.memoizedState) && (it = !0, O && (l = un, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = s, e.baseQueue = p, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Ao(e) {
    var t = lt(), l = t.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      Gt(i, t.memoizedState) || (it = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Yd(e, t, l) {
    var a = fe, n = lt(), i = ge;
    if (i) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = t();
    var s = !Gt(
      (Be || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, it = !0), n = n.queue, Oo(Zd.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || nt !== null && (nt.memoizedState.tag & 1) !== 0, dn(
      e ? 9 : 8,
      { destroy: void 0 },
      Vd.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, Ve === null) throw Error(c(349));
      i || (Dl & 127) !== 0 || qd(a, t, l);
    }
    return l;
  }
  function qd(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = fe.updateQueue, t === null ? (t = _u(), fe.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Vd(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Qd(t) && Xd(e);
  }
  function Zd(e, t, l) {
    return l(function() {
      Qd(t) && Xd(e);
    });
  }
  function Qd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Gt(e, l);
    } catch {
      return !0;
    }
  }
  function Xd(e) {
    var t = za(e, 2);
    t !== null && Rt(t, e, 2);
  }
  function _o(e) {
    var t = _t();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), La) {
        A(!0);
        try {
          l();
        } finally {
          A(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ul,
      lastRenderedState: e
    }, t;
  }
  function Kd(e, t, l, a) {
    return e.baseState = l, No(
      e,
      Be,
      typeof a == "function" ? a : Ul
    );
  }
  function Sg(e, t, l, a, n) {
    if (Du(e)) throw Error(c(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: n,
        action: e,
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
      X.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Jd(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Jd(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = X.T, s = {};
      s.types = i !== null ? i.types : null, X.T = s;
      try {
        var r = l(n, a), p = X.S;
        p !== null && p(s, r), Wd(e, t, r);
      } catch (N) {
        ko(e, t, N);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), X.T = i;
      }
    } else
      try {
        i = l(n, a), Wd(e, t, i);
      } catch (N) {
        ko(e, t, N);
      }
  }
  function Wd(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Id(e, t, a);
      },
      function(a) {
        return ko(e, t, a);
      }
    ) : Id(e, t, l);
  }
  function Id(e, t, l) {
    t.status = "fulfilled", t.value = l, $d(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Jd(e, l)));
  }
  function ko(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, $d(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function $d(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Fd(e, t) {
    return t;
  }
  function Pd(e, t) {
    if (ge) {
      var l = Ve.formState;
      if (l !== null) {
        e: {
          var a = fe;
          if (ge) {
            if (Ze) {
              t: {
                for (var n = Ze, i = el; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = ll(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Ze = ll(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            Xl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = _t(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Fd,
      lastRenderedState: t
    }, l.queue = a, l = yf.bind(
      null,
      fe,
      a
    ), a.dispatch = l, a = _o(!1), i = Ho.bind(
      null,
      fe,
      !1,
      a.queue
    ), a = _t(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = Sg.bind(
      null,
      fe,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function ef(e) {
    var t = lt();
    return tf(t, Be, e);
  }
  function tf(e, t, l) {
    if (t = No(
      e,
      t,
      Fd
    )[0], e = Ou(Ul)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = xi(t);
      } catch (s) {
        throw s === sn ? Su : s;
      }
    else a = t;
    t = lt();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (fe.flags |= 2048, dn(
      9,
      { destroy: void 0 },
      zg.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function zg(e, t) {
    e.action = t;
  }
  function lf(e) {
    var t = lt(), l = Be;
    if (l !== null)
      return tf(t, l, e);
    lt(), t = t.memoizedState, l = lt();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function dn(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = fe.updateQueue, t === null && (t = _u(), fe.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function af() {
    return lt().memoizedState;
  }
  function Cu(e, t, l, a) {
    var n = _t();
    fe.flags |= e, n.memoizedState = dn(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Lu(e, t, l, a) {
    var n = lt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Be !== null && a !== null && So(a, Be.memoizedState.deps) ? n.memoizedState = dn(t, i, l, a) : (fe.flags |= e, n.memoizedState = dn(
      1 | t,
      i,
      l,
      a
    ));
  }
  function nf(e, t) {
    Cu(8390656, 8, e, t);
  }
  function Oo(e, t) {
    Lu(2048, 8, e, t);
  }
  function wg(e) {
    fe.flags |= 4;
    var t = fe.updateQueue;
    if (t === null)
      t = _u(), fe.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function uf(e) {
    var t = lt().memoizedState;
    return wg({ ref: t, nextImpl: e }), function() {
      if ((Ce & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function sf(e, t) {
    return Lu(4, 2, e, t);
  }
  function of(e, t) {
    return Lu(4, 4, e, t);
  }
  function rf(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function cf(e, t, l) {
    l = l != null ? l.concat([e]) : null, Lu(4, 4, rf.bind(null, t, e), l);
  }
  function Co() {
  }
  function df(e, t) {
    var l = lt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && So(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function ff(e, t) {
    var l = lt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && So(t, a[1]))
      return a[0];
    if (a = e(), La) {
      A(!0);
      try {
        e();
      } finally {
        A(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Lo(e, t, l) {
    return l === void 0 || (Dl & 1073741824) !== 0 && (Se & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Sh(), fe.lanes |= e, na |= e, l);
  }
  function hf(e, t, l, a) {
    return Gt(l, t) ? l : Fl.current !== null ? (e = Lo(e, l, a), Gt(e, t) || (it = !0), e) : (Dl & 106) === 0 || (Dl & 1073741824) !== 0 && (Se & 261930) === 0 ? (it = !0, e.memoizedState = l) : (e = Sh(), fe.lanes |= e, na |= e, t);
  }
  function pf(e, t, l, a, n) {
    var i = j.p;
    j.p = i !== 0 && 8 > i ? i : 8;
    var s = X.T, r = {};
    r.types = s !== null ? s.types : null, X.T = r, Ho(e, !1, t, l);
    try {
      var p = n(), N = X.S;
      if (N !== null && N(r, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var O = yg(
          p,
          a
        );
        bi(
          e,
          t,
          O,
          Qt(e)
        );
      } else
        bi(
          e,
          t,
          a,
          Qt(e)
        );
    } catch (U) {
      bi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: U },
        Qt()
      );
    } finally {
      j.p = i, s !== null && r.types !== null && (s.types = r.types), X.T = s;
    }
  }
  function Eg() {
  }
  function Do(e, t, l, a) {
    if (e.tag !== 5) throw Error(c(476));
    var n = gf(e).queue;
    pf(
      e,
      n,
      t,
      z,
      l === null ? Eg : function() {
        return mf(e), l(a);
      }
    );
  }
  function gf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: z,
      baseState: z,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ul,
        lastRenderedState: z
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ul,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function mf(e) {
    var t = gf(e);
    t.next === null && (t = e.alternate.memoizedState), bi(
      e,
      t.next.queue,
      {},
      Qt()
    );
  }
  function Uo() {
    return yt(_n);
  }
  function xf() {
    return lt().memoizedState;
  }
  function bf() {
    return lt().memoizedState;
  }
  function Mg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Qt();
          e = Il(l);
          var a = $l(t, e, l);
          a !== null && (Rt(a, t, l), fi(a, t, l)), t = { cache: ro() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Tg(e, t, l) {
    var a = Qt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Du(e) ? vf(t, l) : (l = eo(e, t, l, a), l !== null && (Rt(l, e, a), jf(l, t, a)));
  }
  function yf(e, t, l) {
    var a = Qt();
    bi(e, t, l, a);
  }
  function bi(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Du(e)) vf(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var s = t.lastRenderedState, r = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = r, Gt(r, s))
            return fu(e, t, n, 0), Ve === null && du(), !1;
        } catch {
        } finally {
        }
      if (l = eo(e, t, n, a), l !== null)
        return Rt(l, e, a), jf(l, t, a), !0;
    }
    return !1;
  }
  function Ho(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: Tr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Du(e)) {
      if (t) throw Error(c(479));
    } else
      t = eo(
        e,
        l,
        a,
        2
      ), t !== null && Rt(t, e, 2);
  }
  function Du(e) {
    var t = e.alternate;
    return e === fe || t !== null && t === fe;
  }
  function vf(e, t) {
    rn = Nu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function jf(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, jc(e, l);
    }
  }
  var Uu = {
    readContext: yt,
    use: ku,
    useCallback: et,
    useContext: et,
    useEffect: et,
    useImperativeHandle: et,
    useLayoutEffect: et,
    useInsertionEffect: et,
    useMemo: et,
    useReducer: et,
    useRef: et,
    useState: et,
    useDebugValue: et,
    useDeferredValue: et,
    useTransition: et,
    useSyncExternalStore: et,
    useId: et,
    useHostTransitionStatus: et,
    useFormState: et,
    useActionState: et,
    useOptimistic: et,
    useMemoCache: et,
    useCacheRefresh: et,
    useEffectEvent: et
  }, Sf = {
    readContext: yt,
    use: ku,
    useCallback: function(e, t) {
      return _t().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: nf,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Cu(
        4194308,
        4,
        rf.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Cu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Cu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = _t();
      t = t === void 0 ? null : t;
      var a = e();
      if (La) {
        A(!0);
        try {
          e();
        } finally {
          A(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = _t();
      if (l !== void 0) {
        var n = l(t);
        if (La) {
          A(!0);
          try {
            l(t);
          } finally {
            A(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = Tg.bind(
        null,
        fe,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = _t();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = _o(e);
      var t = e.queue, l = yf.bind(null, fe, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Co,
    useDeferredValue: function(e, t) {
      var l = _t();
      return Lo(l, e, t);
    },
    useTransition: function() {
      var e = _o(!1);
      return e = pf.bind(
        null,
        fe,
        e.queue,
        !0,
        !1
      ), _t().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = fe, n = _t();
      if (ge) {
        if (l === void 0)
          throw Error(c(407));
        l = l();
      } else {
        if (l = t(), Ve === null)
          throw Error(c(349));
        (Se & 127) !== 0 || qd(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, nf(Zd.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, dn(
        9,
        { destroy: void 0 },
        Vd.bind(
          null,
          a,
          i,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = _t(), t = Ve.identifierPrefix;
      if (ge) {
        var l = gl, a = pl;
        l = (a & ~(1 << 32 - q(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Au++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = vg++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Uo,
    useFormState: Pd,
    useActionState: Pd,
    useOptimistic: function(e) {
      var t = _t();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Ho.bind(
        null,
        fe,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: To,
    useCacheRefresh: function() {
      return _t().memoizedState = Mg.bind(
        null,
        fe
      );
    },
    useEffectEvent: function(e) {
      var t = _t(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ce & 2) !== 0)
          throw Error(c(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, zf = {
    readContext: yt,
    use: ku,
    useCallback: df,
    useContext: yt,
    useEffect: Oo,
    useImperativeHandle: cf,
    useInsertionEffect: sf,
    useLayoutEffect: of,
    useMemo: ff,
    useReducer: Ou,
    useRef: af,
    useState: function() {
      return Ou(Ul);
    },
    useDebugValue: Co,
    useDeferredValue: function(e, t) {
      var l = lt();
      return hf(
        l,
        Be.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ou(Ul)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : xi(e),
        t
      ];
    },
    useSyncExternalStore: Yd,
    useId: xf,
    useHostTransitionStatus: Uo,
    useFormState: ef,
    useActionState: ef,
    useOptimistic: function(e, t) {
      var l = lt();
      return Kd(l, Be, e, t);
    },
    useMemoCache: To,
    useCacheRefresh: bf,
    useEffectEvent: uf
  }, Ng = {
    readContext: yt,
    use: ku,
    useCallback: df,
    useContext: yt,
    useEffect: Oo,
    useImperativeHandle: cf,
    useInsertionEffect: sf,
    useLayoutEffect: of,
    useMemo: ff,
    useReducer: Ao,
    useRef: af,
    useState: function() {
      return Ao(Ul);
    },
    useDebugValue: Co,
    useDeferredValue: function(e, t) {
      var l = lt();
      return Be === null ? Lo(l, e, t) : hf(
        l,
        Be.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ao(Ul)[0], t = lt().memoizedState;
      return [
        typeof e == "boolean" ? e : xi(e),
        t
      ];
    },
    useSyncExternalStore: Yd,
    useId: xf,
    useHostTransitionStatus: Uo,
    useFormState: lf,
    useActionState: lf,
    useOptimistic: function(e, t) {
      var l = lt();
      return Be !== null ? Kd(l, Be, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: To,
    useCacheRefresh: bf,
    useEffectEvent: uf
  };
  function Ro(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : ue({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Bo = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Qt(), n = Il(a);
      n.payload = t, l != null && (n.callback = l), t = $l(e, n, a), t !== null && (Rt(t, e, a), fi(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Qt(), n = Il(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = $l(e, n, a), t !== null && (Rt(t, e, a), fi(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Qt(), a = Il(l);
      a.tag = 2, t != null && (a.callback = t), t = $l(e, a, l), t !== null && (Rt(t, e, l), fi(t, e, l));
    }
  };
  function wf(e, t, l, a, n, i, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, s) : t.prototype && t.prototype.isPureReactComponent ? !ni(l, a) || !ni(n, i) : !0;
  }
  function Ef(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Bo.enqueueReplaceState(t, t.state, null);
  }
  function Da(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = ue({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Mf(e) {
    cu(e);
  }
  function Tf(e) {
    console.error(e);
  }
  function Nf(e) {
    cu(e);
  }
  function Hu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Af(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Go(e, t, l) {
    return l = Il(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Hu(e, t);
    }, l;
  }
  function _f(e) {
    return e = Il(e), e.tag = 3, e;
  }
  function kf(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        Af(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      Af(t, l, a), typeof n != "function" && (ia === null ? ia = /* @__PURE__ */ new Set([this]) : ia.add(this));
      var r = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function Ag(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && Ta(
        t,
        l,
        n,
        !0
      ), l = vt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Tt === null ? ns() : l.alternate === null && tt === 0 && (tt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === zu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), wr(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === zu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), wr(e, a, n)), !1;
        }
        throw Error(c(435, l.tag));
      }
      return wr(e, a, n), ns(), !1;
    }
    if (ge)
      return t = vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== io && (e = Error(c(422), { cause: a }), si($t(e, l)))) : (a !== io && (t = Error(c(423), {
        cause: a
      }), si(
        $t(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = $t(a, l), n = Go(
        e.stateNode,
        a,
        n
      ), mo(e, n), tt !== 4 && (tt = 2)), !1;
    var i = Error(c(520), { cause: a });
    if (i = $t(i, l), Mi === null ? Mi = [i] : Mi.push(i), tt !== 4 && (tt = 2), t === null) return !0;
    a = $t(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Go(l.stateNode, a, e), mo(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (ia === null || !ia.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = _f(n), kf(
              n,
              e,
              l,
              a
            ), mo(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Yo = Error(c(461)), it = !1;
  function rt(e, t, l, a) {
    t.child = e === null ? Ld(t, null, l, a) : Ca(
      t,
      e.child,
      l,
      a
    );
  }
  function Of(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var r in a)
        r !== "ref" && (s[r] = a[r]);
    } else s = a;
    return Na(t), a = zo(
      e,
      t,
      l,
      s,
      i,
      n
    ), r = wo(), e !== null && !it ? (Eo(e, t, n), Hl(e, t, n)) : (ge && r && mu(t), t.flags |= 1, rt(e, t, a, n), t.child);
  }
  function Cf(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !to(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, Lf(
        e,
        t,
        i,
        a,
        n
      )) : (e = pu(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !Wo(e, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ni, l(s, a) && e.ref === t.ref)
        return Hl(e, t, n);
    }
    return t.flags |= 1, e = kl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Lf(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (ni(i, a) && e.ref === t.ref)
        if (it = !1, t.pendingProps = a = i, Wo(e, n))
          (e.flags & 131072) !== 0 && (it = !0);
        else
          return t.lanes = e.lanes, Hl(e, t, n);
    }
    return qo(
      e,
      t,
      l,
      a,
      n
    );
  }
  function Df(e, t, l, a) {
    var n = a.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, t.child = null;
        return Uf(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ju(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? Hd(t, i) : bo(), Rd(t);
      else
        return a = t.lanes = 536870912, Uf(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (ju(t, i.cachePool), Hd(t, i), ea(), t.memoizedState = null) : (e !== null && ju(t, null), bo(), ea());
    return rt(e, t, n, l), t.child;
  }
  function yi(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Uf(e, t, l, a, n) {
    var i = fo();
    return i = i === null ? null : { parent: at._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && ju(t, null), bo(), Rd(t), e !== null && Ta(e, t, a, !0), t.childLanes = n, null;
  }
  function Ru(e, t) {
    return t = Bu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Hf(e, t, l) {
    return Ca(t, e.child, null, l), e = Ru(t, t.pendingProps), e.flags |= 2, Yt(t), t.memoizedState = null, e;
  }
  function _g(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ge) {
        if (a.mode === "hidden")
          return e = Ru(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, yi(null, e);
        if (vo(t), (e = Ze) ? (e = rp(
          e,
          el
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Zl !== null ? { id: pl, overflow: gl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = yd(e), l.return = t, t.child = l, ht = t, Ze = null)) : e = null, e === null) throw Xl(t);
        return t.lanes = 536870912, null;
      }
      return Ru(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (vo(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Hf(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (it || Ta(e, t, l, !1), n = (l & e.childLanes) !== 0, it || n) {
        if (Fl.current === null) {
          if (a = Ve, a !== null && (s = Sc(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, za(e, s), Rt(a, e, s), Yo;
          ns();
        }
        t = Hf(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Ze = ll(s.nextSibling), ht = t, ge = !0, Ql = null, el = !1, e !== null && Sd(t, e), t = Ru(t, a), t.flags |= 134221824;
      return t;
    }
    return e = kl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function fn(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(c(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function qo(e, t, l, a, n) {
    return Na(t), l = zo(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = wo(), e !== null && !it ? (Eo(e, t, n), Hl(e, t, n)) : (ge && a && mu(t), t.flags |= 1, rt(e, t, l, n), t.child);
  }
  function Rf(e, t, l, a, n, i) {
    return Na(t), t.updateQueue = null, l = Gd(
      t,
      a,
      l,
      n
    ), Bd(e), a = wo(), e !== null && !it ? (Eo(e, t, i), Hl(e, t, i)) : (ge && a && mu(t), t.flags |= 1, rt(e, t, l, i), t.child);
  }
  function Bf(e, t, l, a, n) {
    if (Na(t), t.stateNode === null) {
      var i = tn, s = l.contextType;
      typeof s == "object" && s !== null && (i = yt(s)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Bo, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, po(t), s = l.contextType, i.context = typeof s == "object" && s !== null ? yt(s) : tn, i.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Ro(
        t,
        l,
        s,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Bo.enqueueReplaceState(i, i.state, null), pi(t, a, i, n), hi(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var r = t.memoizedProps, p = Da(l, r);
      i.props = p;
      var N = i.context, O = l.contextType;
      s = tn, typeof O == "object" && O !== null && (s = yt(O));
      var U = l.getDerivedStateFromProps;
      O = typeof U == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = t.pendingProps !== r, O || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || N !== s) && Ef(
        t,
        i,
        a,
        s
      ), Wl = !1;
      var M = t.memoizedState;
      i.state = M, pi(t, a, i, n), hi(), N = t.memoizedState, r || M !== N || Wl ? (typeof U == "function" && (Ro(
        t,
        l,
        U,
        a
      ), N = t.memoizedState), (p = Wl || wf(
        t,
        l,
        p,
        a,
        M,
        N,
        s
      )) ? (O || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = N), i.props = a, i.state = N, i.context = s, a = p) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, go(e, t), s = t.memoizedProps, O = Da(l, s), i.props = O, U = t.pendingProps, M = i.context, N = l.contextType, p = tn, typeof N == "object" && N !== null && (p = yt(N)), r = l.getDerivedStateFromProps, (N = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== U || M !== p) && Ef(
        t,
        i,
        a,
        p
      ), Wl = !1, M = t.memoizedState, i.state = M, pi(t, a, i, n), hi();
      var k = t.memoizedState;
      s !== U || M !== k || Wl || e !== null && e.dependencies !== null && yu(e.dependencies) ? (typeof r == "function" && (Ro(
        t,
        l,
        r,
        a
      ), k = t.memoizedState), (O = Wl || wf(
        t,
        l,
        O,
        a,
        M,
        k,
        p
      ) || e !== null && e.dependencies !== null && yu(e.dependencies)) ? (N || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, k, p), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        k,
        p
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = k), i.props = a, i.state = k, i.context = p, a = O) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, fn(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = Ca(
      t,
      e.child,
      null,
      n
    ), t.child = Ca(
      t,
      null,
      l,
      n
    )) : rt(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = Hl(
      e,
      t,
      n
    ), e;
  }
  function Gf(e, t, l, a) {
    return Ea(), t.flags |= 256, rt(e, t, l, a), t.child;
  }
  var Vo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Zo(e) {
    return { baseLanes: e, cachePool: Nd() };
  }
  function Qo(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Zt), e;
  }
  function Yf(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (jt.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ge) {
        if (n ? Pl(t) : ea(), (e = Ze) ? (e = rp(
          e,
          el
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Zl !== null ? { id: pl, overflow: gl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = yd(e), l.return = t, t.child = l, ht = t, Ze = null)) : e = null, e === null) throw Xl(t);
        return Zr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (ea(), n = t.mode, i = Bu(
        { mode: "hidden", children: i },
        n
      ), a = wa(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = Zo(l), a.childLanes = Qo(
        e,
        s,
        l
      ), t.memoizedState = Vo, yi(null, a)) : (Pl(t), Xo(t, i));
    }
    var r = e.memoizedState;
    if (r !== null) {
      var p = r.dehydrated;
      if (p !== null)
        return kg(
          e,
          t,
          i,
          s,
          a,
          p,
          r,
          l
        );
    }
    return n ? (ea(), n = a.fallback, i = t.mode, r = e.child, p = r.sibling, a = kl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, p !== null ? n = kl(p, n) : (n = wa(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, yi(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = Zo(l) : (i = n.cachePool, i !== null ? (r = at._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = Nd(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Qo(
      e,
      s,
      l
    ), t.memoizedState = Vo, yi(e.child, a)) : (Pl(t), l = e.child, e = l.sibling, l = kl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Xo(e, t) {
    return t = Bu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Bu(e, t) {
    return e = Lt(22, e, null, t), e.lanes = 0, e;
  }
  function Gu(e, t, l) {
    return Ca(t, e.child, null, l), e = Xo(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function kg(e, t, l, a, n, i, s, r) {
    if (l)
      return t.flags & 256 ? (Pl(t), t.flags &= -257, Gu(
        e,
        t,
        r
      )) : t.memoizedState !== null ? (ea(), t.child = e.child, t.flags |= 128, null) : (ea(), i = n.fallback, s = t.mode, n = Bu(
        { mode: "visible", children: n.children },
        s
      ), i = wa(
        i,
        s,
        r,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, Ca(t, e.child, null, r), n = t.child, n.memoizedState = Zo(r), n.childLanes = Qo(
        e,
        a,
        r
      ), t.memoizedState = Vo, yi(null, n));
    if (Pl(t), Zr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var p = a.dgst;
      return a = p, a !== "" && (n = Error(c(419)), n.stack = "", n.digest = a, si({ value: n, source: null, stack: null })), Gu(
        e,
        t,
        r
      );
    }
    if (it || Ta(e, t, r, !1), a = (r & e.childLanes) !== 0, it || a) {
      if (Fl.current !== null)
        return Gu(
          e,
          t,
          r
        );
      if (a = Ve, a !== null && (n = Sc(
        a,
        r
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, za(e, n), Rt(a, e, n), Yo;
      return Vr(i) || ns(), Gu(
        e,
        t,
        r
      );
    }
    return Vr(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Ze = ll(i.nextSibling), ht = t, ge = !0, Ql = null, el = !1, e !== null && Sd(t, e), t = Xo(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function qf(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), bu(e.return, t, l);
  }
  function Vf(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Tu(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Yu(e, t, l, a, n, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = a, s.tail = l, s.tailMode = n, s.treeForkCount = i);
  }
  function Ko(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Jo(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = jt.current;
    if (t.flags & 128)
      return gi(t, s), null;
    var r = (s & 2) !== 0;
    if (r ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, gi(t, s), n === "backwards" && e !== null ? (Ko(e), rt(e, t, a, l), Ko(e)) : rt(e, t, a, l), a = ge ? ui : 0, !r && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && qf(e, l, t);
        else if (e.tag === 19)
          qf(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "backwards":
        l = Vf(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Ko(t)), Yu(
          t,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && Tu(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Yu(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        Yu(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = Vf(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Yu(
          t,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return t.child;
  }
  function Zf(e, t, l) {
    var a = t.pendingProps;
    return Kl(t, t.type, a.value), rt(e, t, a.children, l), t.child;
  }
  function Hl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), na |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Ta(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(c(153));
    if (t.child !== null) {
      for (e = t.child, l = kl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = kl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Wo(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && yu(e)));
  }
  function Og(e, t, l) {
    switch (t.tag) {
      case 3:
        Jt(t, t.stateNode.containerInfo), Kl(t, at, e.memoizedState.cache), Ea();
        break;
      case 27:
      case 5:
        Hn(t);
        break;
      case 4:
        Jt(t, t.stateNode.containerInfo);
        break;
      case 10:
        Kl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, vo(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Pl(t), t.flags |= 128, null;
          a = Ta(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? Yf(e, t, l) : (Pl(t), e = Hl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Pl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Jo(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (Ta(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return Jo(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), gi(t, jt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Df(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Kl(t, at, e.memoizedState.cache);
    }
    return Hl(e, t, l);
  }
  function Qf(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        it = !0;
      else {
        if (!Wo(e, l) && (t.flags & 128) === 0)
          return it = !1, Og(
            e,
            t,
            l
          );
        it = (e.flags & 131072) !== 0;
      }
    else
      it = !1, ge && (t.flags & 1048576) !== 0 && jd(t, ui, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ka(t.elementType), t.type = e, typeof e == "function")
            to(e) ? (a = Da(e, a), t.tag = 1, t = Bf(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = qo(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === Q) {
                t.tag = 11, t = Of(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === Ne) {
                t.tag = 14, t = Cf(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === qe) {
                t.tag = 10, t.type = e, t = Zf(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = H(e) || e, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return qo(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = Da(
          a,
          t.pendingProps
        ), Bf(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (Jt(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, go(e, t), pi(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, Kl(t, at, a), a !== i.cache && oo(
            t,
            [at],
            l,
            !0
          ), hi(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Gf(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = $t(
                Error(c(424)),
                t
              ), si(n), t = Gf(
                e,
                t,
                a,
                l
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Ze = ll(e.firstChild), ht = t, ge = !0, Ql = null, el = !0, l = Ld(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Ea(), a === n) {
              t = Hl(
                e,
                t,
                l
              );
              break e;
            }
            rt(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return fn(e, t), e === null ? (l = mp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : ge || (t.stateNode = Wh(
          t.type,
          t.pendingProps,
          ct.current,
          t
        )) : t.memoizedState = mp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Hn(t), e === null && ge && (a = t.stateNode = fp(
          t.type,
          t.pendingProps,
          ct.current
        ), ht = t, el = !0, n = Ze, oa(t.type) ? (Qr = n, Ze = ll(a.firstChild)) : Ze = n), rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), fn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ge && ((n = a = Ze) && (a = M0(
          a,
          t.type,
          t.pendingProps,
          el
        ), a !== null ? (t.stateNode = a, ht = t, Ze = ll(a.firstChild), el = !1, n = !0) : n = !1), n || Xl(t)), Hn(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = i.children, Ur(n, i) ? a = null : s !== null && Ur(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = zo(
          e,
          t,
          jg,
          null,
          null,
          l
        ), _n._currentValue = n), fn(e, t), rt(e, t, a, l), t.child;
      case 6:
        return e === null && ge && ((e = l = Ze) && (l = T0(
          l,
          t.pendingProps,
          el
        ), l !== null ? (t.stateNode = l, ht = t, Ze = null, e = !0) : e = !1), e || Xl(t)), null;
      case 13:
        return Yf(e, t, l);
      case 4:
        return Jt(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ca(
          t,
          null,
          a,
          l
        ) : rt(e, t, a, l), t.child;
      case 11:
        return Of(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, fn(e, t), rt(e, t, a, l), t.child;
      case 8:
        return rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Zf(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, Na(t), n = yt(n), a = a(n), t.flags |= 1, rt(e, t, a, l), t.child;
      case 14:
        return Cf(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Lf(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Jo(e, t, l);
      case 31:
        return _g(e, t, l);
      case 22:
        return Df(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Na(t), a = yt(at), e === null ? (n = fo(), n === null && (n = Ve, i = ro(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, po(t), Kl(t, at, n)) : ((e.lanes & l) !== 0 && (go(e, t), pi(t, null, null, l), hi()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Kl(t, at, a)) : (a = i.cache, Kl(t, at, a), a !== n.cache && oo(
          t,
          [at],
          l,
          !0
        ))), rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ge && mu(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : fn(e, t), rt(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Rl(e) {
    e.flags |= 4;
  }
  function Io(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? vp(t, a) : vp(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Mh()) e.flags |= 8192;
        else
          throw Oa = zu, ho;
    } else e.flags &= -16777217;
  }
  function Xf(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !jp(t))
      if (Mh()) e.flags |= 8192;
      else
        throw Oa = zu, ho;
  }
  function qu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? yc() : 536870912, e.lanes |= t, xn |= t);
  }
  function vi(e, t) {
    if (!ge)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function Cg(e, t, l) {
    var a = t.pendingProps;
    switch (no(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Ll(at), dl(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (nn(t) ? Rl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, uo())), Qe(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (Rl(t), i !== null ? (Qe(t), Xf(t, i)) : (Qe(t), Io(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (Rl(t), Qe(t), Xf(t, i)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Rl(t), Qe(t), Io(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (qa(t), l = ct.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Rl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = ye.current, nn(t) ? zd(t) : (e = fp(n, a, l), t.stateNode = e, Rl(t));
        }
        return Qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (qa(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Rl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = ye.current, nn(t))
            zd(t);
          else {
            var s = ki(
              ct.current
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
            i[bt] = t, i[Ct] = a;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                s.child.return = s, s = s.child;
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t)
                  break e;
                s = s.return;
              }
              s.sibling.return = s.return, s = s.sibling;
            }
            t.stateNode = i;
            e: switch (zt(i, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Rl(t);
          }
        }
        return Qe(t), t.subtreeFlags &= -33554433, Io(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Rl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(c(166));
          if (e = ct.current, nn(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = ht, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[bt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Qh(e.nodeValue, l)), e || Xl(t, !0);
          } else
            e = ki(e).createTextNode(
              a
            ), e[bt] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = nn(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(557));
              e[bt] = t;
            } else
              Ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), e = !1;
          } else
            l = uo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Yt(t), t) : (Yt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Qe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = nn(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(c(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(c(317));
              n[bt] = t;
            } else
              Ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), n = !1;
          } else
            n = uo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Yt(t), t) : (Yt(t), null);
        }
        return Yt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), qu(t, t.updateQueue), Qe(t), null);
      case 4:
        return dl(), e === null && kr(t.stateNode.containerInfo), t.flags |= 67108864, Qe(t), null;
      case 10:
        return Ll(t.type), Qe(t), null;
      case 19:
        if (jo(t), a = t.memoizedState, a === null) return Qe(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) vi(a, !1);
          else {
            if (tt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = Tu(e), i !== null) {
                  for (t.flags |= 128, vi(a, !1), e = i.updateQueue, t.updateQueue = e, qu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    bd(l, e), l = l.sibling;
                  return gi(
                    t,
                    jt.current & 1 | 2
                  ), ge && Ol(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Mt() > es && (t.flags |= 128, n = !0, vi(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Tu(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, qu(t, e), vi(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !ge)
                return Qe(t), null;
            } else
              2 * Mt() - a.renderingStartTime > es && l !== 536870912 && (t.flags |= 128, n = !0, vi(a, !1), t.lanes = 4194304);
          a.isBackwards ? (i.sibling = t.child, t.child = i) : (e = a.last, e !== null ? e.sibling = i : t.child = i, a.last = i);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Mt(), e.sibling = null, i = jt.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || ge ? gi(t, i) : (l = i, te(vt, t), te(jt, l), Tt === null && (Tt = t)), ge && Ol(t, a.treeForkCount), e;
        }
        return Qe(t), null;
      case 22:
      case 23:
        return Yt(t), yo(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), l = t.updateQueue, l !== null && qu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && Y(_a), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Ll(at), Qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Qe(t), null;
    }
    throw Error(c(156, t.tag));
  }
  function Lg(e, t) {
    switch (no(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ll(at), dl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return qa(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Yt(t), t.alternate === null)
            throw Error(c(340));
          Ea();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Yt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          Ea();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return jo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return dl(), null;
      case 10:
        return Ll(t.type), null;
      case 22:
      case 23:
        return Yt(t), yo(), e !== null && Y(_a), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ll(at), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Kf(e, t) {
    switch (no(t), t.tag) {
      case 3:
        Ll(at), dl();
        break;
      case 26:
      case 27:
      case 5:
        qa(t);
        break;
      case 4:
        dl();
        break;
      case 31:
        t.memoizedState !== null && Yt(t);
        break;
      case 13:
        Yt(t);
        break;
      case 19:
        jo(t);
        break;
      case 10:
        Ll(t.type);
        break;
      case 22:
      case 23:
        Yt(t), yo(), e !== null && Y(_a);
        break;
      case 24:
        Ll(at);
    }
  }
  function ji(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create, s = l.inst;
            a = i(), s.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (r) {
      He(t, t.return, r);
    }
  }
  function ta(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, r = s.destroy;
            if (r !== void 0) {
              s.destroy = void 0, n = t;
              var p = l, N = r;
              try {
                N();
              } catch (O) {
                He(
                  n,
                  p,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (O) {
      He(t, t.return, O);
    }
  }
  function Jf(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Ud(t, l);
      } catch (a) {
        He(e, e.return, a);
      }
    }
  }
  function Wf(e, t, l) {
    l.props = Da(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      He(e, t, a);
    }
  }
  function ml(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, i = Al(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = lp(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Xt(e);
              w(
                e.child,
                !1,
                w0,
                s,
                void 0,
                void 0
              ), e.stateNode = s;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (r) {
      He(e, t, r);
    }
  }
  function St(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          He(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          He(e, t, n);
        }
      else l.current = null;
  }
  function Vu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        op(
          e.stateNode,
          t[l]
        );
  }
  function If(e) {
    for (var t = e.return; t !== null && (Fo(t) && op(e.stateNode, t.stateNode), !$o(t)); )
      t = t.return;
  }
  function Si(e) {
    for (var t = e.return; t !== null && (Fo(t) && E0(e.stateNode, t.stateNode), !$o(t)); )
      t = t.return;
  }
  function $o(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Fo(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Po(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      He(e, e.return, n);
    }
  }
  function er(e, t, l) {
    try {
      var a = e.stateNode;
      u0(a, e.type, l, t), a[Ct] = t;
    } catch (n) {
      He(e, e.return, n);
    }
  }
  function $f(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && oa(e.type) || e.tag === 4;
  }
  function tr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || $f(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && oa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function lr(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = hl)), Vu(e, a), _e = !0;
    else if (n !== 4 && (n === 27 && (Vu(e, a), a = null, oa(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (lr(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        lr(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Zu(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), Vu(e, a), _e = !0;
    else if (n !== 4 && (n === 27 && (Vu(e, a), a = null, oa(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Zu(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Zu(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Ff(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      zt(t, a, l), t[bt] = e, t[Ct] = l;
    } catch (i) {
      He(e, e.return, i);
    }
  }
  var Qu = !1, qt = null;
  function Pf(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Qu = !0);
  }
  var xl = null;
  function eh() {
    var e = xl;
    return xl = null, e;
  }
  var Dt = 0;
  function hn(e, t, l, a, n) {
    return Dt = 0, th(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function th(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var r = Br(s);
          a.push(r), r.view && (i = !0);
        } else
          i || Br(s).view && (i = !0);
        Qu = !0, ep(
          s,
          Dt === 0 ? t : t + "_" + Dt,
          l
        ), Dt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || th(
        e.child,
        t,
        l,
        a,
        n
      ) && (i = !0));
      e = e.sibling;
    }
    return i;
  }
  function bl(e, t) {
    for (; e !== null; )
      e.tag === 5 ? tp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || bl(
        e.child,
        t
      )), e = e.sibling;
  }
  function Xu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Xu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(c(544));
          var l = t.name;
          t = _l(t.default, t.share), t !== "none" && (hn(
            e,
            l,
            t,
            null,
            !1
          ) || bl(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function ar(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = Al(a, l), i = _l(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? hn(e, n, i, null, !1) ? (Xu(e), l.paired || t || jn(e, a.onEnter)) : bl(e.child, !1) : Xu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ar(e, t), e = e.sibling;
    else Xu(e);
  }
  function nr(e) {
    if (qt !== null && qt.size !== 0) {
      var t = qt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = _l(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (hn(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, jn(e, l.onShare)) : bl(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            nr(e);
          }
          e = e.sibling;
        }
    }
  }
  function ir(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = Al(t, e.stateNode), a = qt !== null ? qt.get(l) : void 0, n = _l(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (hn(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, qt.delete(l), jn(e, t.onShare)) : jn(e, t.onExit) : bl(e.child, !1)), qt !== null && nr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ir(e), e = e.sibling;
    else
      qt !== null && nr(e);
  }
  function lh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = Al(t, e.stateNode);
        t = _l(t.default, t.update), e.flags &= -5, t !== "none" && hn(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && lh(e);
      e = e.sibling;
    }
  }
  function ur(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, bl(e.child, !1));
          }
          ur(e);
        }
        e = e.sibling;
      }
  }
  function Ku(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, bl(e.child, !1), ur(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ku(e), e = e.sibling;
    else ur(e);
  }
  function ah(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? bl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && ah(e), e = e.sibling;
  }
  function sr(e, t, l, a, n, i, s) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var p = t.stateNode;
        if (i !== null && Dt < i.length) {
          var N = i[Dt], O = Br(p);
          (N.view || O.view) && (r = !0);
          var U;
          if (U = (e.flags & 4) === 0)
            if (O.clip) U = !0;
            else {
              U = N.rect;
              var M = O.rect;
              U = U.y !== M.y || U.x !== M.x || U.height !== M.height || U.width !== M.width;
            }
          U && (e.flags |= 4), O.abs ? O = !N.abs : (N = N.rect, O = O.rect, O = N.height !== O.height || N.width !== O.width), O && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && ep(
          p,
          Dt === 0 ? l : l + "_" + Dt,
          n
        ), r && (e.flags & 4) !== 0 || (xl === null && (xl = []), xl.push(
          p,
          Dt === 0 ? a : a + "_" + Dt,
          t.memoizedProps
        )), Dt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : sr(
        e,
        t.child,
        l,
        a,
        n,
        i,
        s
      ) && (r = !0));
      t = t.sibling;
    }
    return r;
  }
  function nh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = Al(l, a), i = _l(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var r = e.child;
        Dt = 0, n = sr(
          a,
          r,
          n,
          n,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && jn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && nh(e);
      e = e.sibling;
    }
  }
  var pt = !1, De = !1, yl = !1, or = !1, ih = typeof WeakSet == "function" ? WeakSet : Set, gt = null, vl = !1, zi = !1, Ju = !1, rr = !1;
  function Dg(e, t, l) {
    if (e = e.containerInfo, Lr = kn, e = od(e), Js(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset, s = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var r = 0, p = -1, N = -1, O = 0, U = 0, M = e, k = null;
            t: for (; ; ) {
              for (var Z; M !== a || i !== 0 && M.nodeType !== 3 || (p = r + i), M !== s || n !== 0 && M.nodeType !== 3 || (N = r + n), M.nodeType === 3 && (r += M.nodeValue.length), (Z = M.firstChild) !== null; )
                k = M, M = Z;
              for (; ; ) {
                if (M === e) break t;
                if (k === a && ++O === i && (p = r), k === s && ++U === n && (N = r), (Z = M.nextSibling) !== null) break;
                M = k, k = M.parentNode;
              }
              M = Z;
            }
            a = p === -1 || N === -1 ? null : { start: p, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Dr = { focusedElem: e, selectionRange: a }, kn = !1, l = (l & 335544064) === l, gt = t, t = l ? 9270 : 1024; gt !== null; ) {
      if (e = gt, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && ir(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Pf(e), Wu(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && ir(a), Wu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Pf(e), Wu(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, gt = a) : (l && lh(e), Wu(l));
      }
    }
    qt = null;
  }
  function Wu(e) {
    for (; gt !== null; ) {
      var t = gt, l = e, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var i = t.stateNode;
            try {
              var s = Da(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                s,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (r) {
              He(t, t.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              qr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  qr(a);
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
          l && a !== null && (l = Al(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = _l(n.default, n.update), n !== "none" && hn(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(c(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, gt = a;
        break;
      }
      gt = t.return;
    }
  }
  function uh(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        jl(e, l), a & 4 && ji(5, l);
        break;
      case 1:
        if (jl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              He(l, l.return, s);
            }
          else {
            var n = Da(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (s) {
              He(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Jf(l), a & 512 && ml(l, l.return);
        break;
      case 3:
        if (jl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Ud(e, t);
          } catch (s) {
            He(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Ff(l);
      case 26:
      case 5:
        jl(e, l), t === null && a & 4 && Po(l), a & 512 && ml(l, l.return);
        break;
      case 12:
        jl(e, l);
        break;
      case 31:
        jl(e, l), a & 4 && ch(e, l);
        break;
      case 13:
        jl(e, l), a & 4 && dh(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = Kg.bind(
          null,
          l
        ), N0(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || pt, !a) {
          var i = t !== null && t.memoizedState !== null || De;
          t = pt, n = De, pt = a, (De = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), sl(
            e,
            l,
            a
          )) : jl(e, l), pt = t, De = n;
        }
        break;
      case 30:
        jl(e, l), a & 512 && ml(l, l.return);
        break;
      case 7:
        a & 512 && ml(l, l.return);
      default:
        jl(e, l);
    }
  }
  function cr(e, t) {
    for (e = e.child; e !== null; )
      sh(e, t), e = e.sibling;
  }
  function sh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = e.stateNode, i = e.memoizedProps.style, s = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (p) {
          He(e, e.return, p);
        }
        dr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, _e = !0;
        } catch (p) {
          He(e, e.return, p);
        }
        break;
      case 18:
        try {
          var r = e.stateNode;
          t ? Ph(r, !0) : Ph(e.stateNode, !1);
        } catch (p) {
          He(e, e.return, p);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && cr(e, t);
        break;
      default:
        cr(e, t);
    }
  }
  function dr(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              sh(l, a);
              break e;
            case 22:
              l.memoizedState === null && dr(l, a);
              break e;
            default:
              dr(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function oh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, oh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && eu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ie = null, Ut = !1;
  function il(e, t, l) {
    for (l = l.child; l !== null; )
      rh(e, t, l), l = l.sibling;
  }
  function rh(e, t, l) {
    if (m && typeof m.onCommitFiberUnmount == "function")
      try {
        m.onCommitFiberUnmount(d, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        De || St(l, t), il(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !De && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        De || St(l, t), Si(l);
        var a = Ie, n = Ut;
        oa(l.type) && (Ie = l.stateNode, Ut = !1), il(
          e,
          t,
          l
        ), hp(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ie = a, Ut = n;
        break;
      case 5:
        De || St(l, t), Si(l);
      case 6:
        if (l.tag === 6 && Si(l), a = Ie, n = Ut, Ie = null, il(
          e,
          t,
          l
        ), Ie = a, Ut = n, Ie !== null)
          if (Ut)
            try {
              (Ie.nodeType === 9 ? Ie.body : Ie.nodeName === "HTML" ? Ie.ownerDocument.body : Ie).removeChild(l.stateNode), _e = !0;
            } catch (i) {
              He(
                l,
                t,
                i
              );
            }
          else
            try {
              Ie.removeChild(l.stateNode), _e = !0;
            } catch (i) {
              He(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        Ie !== null && (Ut ? (e = Ie, Fh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), On(e)) : Fh(Ie, l.stateNode));
        break;
      case 4:
        a = Ie, n = Ut, Ie = l.stateNode.containerInfo, Ut = !0, il(
          e,
          t,
          l
        ), Ie = a, Ut = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ta(2, l, t), De || ta(4, l, t), il(
          e,
          t,
          l
        );
        break;
      case 1:
        De || (St(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Wf(
          l,
          t,
          a
        )), il(
          e,
          t,
          l
        );
        break;
      case 21:
        il(
          e,
          t,
          l
        );
        break;
      case 22:
        De = (a = De) || l.memoizedState !== null, il(
          e,
          t,
          l
        ), De = a;
        break;
      case 30:
        St(l, t), il(
          e,
          t,
          l
        );
        break;
      case 7:
        De || St(l, t), il(
          e,
          t,
          l
        );
        break;
      default:
        il(
          e,
          t,
          l
        );
    }
  }
  function ch(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        On(e);
      } catch (l) {
        He(t, t.return, l);
      }
    }
  }
  function dh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        On(e);
      } catch (l) {
        He(t, t.return, l);
      }
  }
  function Ug(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new ih()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ih()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function Iu(e, t) {
    var l = Ug(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Jg.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function kt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, r = t, p = r;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (oa(p.type)) {
                Ie = p.stateNode, Ut = !1;
                break e;
              }
              break;
            case 5:
              Ie = p.stateNode, Ut = !1;
              break e;
            case 3:
            case 4:
              Ie = p.stateNode.containerInfo, Ut = !0;
              break e;
          }
          p = p.return;
        }
        if (Ie === null) throw Error(c(160));
        rh(s, r, i), Ie = null, Ut = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        fh(t, e, l), t = t.sibling;
  }
  var ul = null;
  function fh(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var s = a[i];
            s.ref.impl = s.nextImpl;
          }
        kt(t, e, l), Ot(e), n & 4 && (ta(3, e, e.return), ji(3, e), ta(5, e, e.return));
        break;
      case 1:
        kt(t, e, l), Ot(e), n & 512 && (De || a === null || St(a, a.return)), n & 64 && pt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = ul, kt(t, e, l), Ot(e), n & 512 && (De || a === null || St(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (pt)
                  e.stateNode = Wh(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = i.ownerDocument || i;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[Wn] || a[bt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), zt(a, t, l), a[bt] = e, ft(a), t = a;
                        break e;
                      case "link":
                        if (i = yp(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), zt(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = yp(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (s = 0; s < i.length; s++)
                            if (a = i[s], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(s, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), zt(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    a[bt] = e, ft(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                pt || Wr(i, e.type, e.stateNode);
            else
              e.stateNode = bp(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || De || t.parentNode.removeChild(t)) : n.count--, l === null ? pt || Wr(i, e.type, e.stateNode) : bp(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && er(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        kt(t, e, l), Ot(e), n & 512 && (De || a === null || St(a, a.return)), a !== null && n & 4 && er(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = yl, yl = !1, kt(t, e, l), yl = i, Ot(e), n & 512 && (De || a === null || St(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ja(t, ""), _e = !0;
          } catch (O) {
            He(e, e.return, O);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, er(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (or = !0);
        break;
      case 6:
        if (kt(t, e, l), Ot(e), n & 4) {
          if (e.stateNode === null)
            throw Error(c(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, _e = !0;
          } catch (O) {
            He(e, e.return, O);
          }
        }
        break;
      case 3:
        if (_e = !1, ds = null, i = ul, ul = Oi(t.containerInfo), kt(t, e, l), ul = i, Ot(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            On(t.containerInfo);
          } catch (O) {
            He(e, e.return, O);
          }
        or && (or = !1, hh(e)), _e = !1;
        break;
      case 4:
        n = yl, yl = pt, a = Oc(), i = ul, ul = Oi(
          e.stateNode.containerInfo
        ), kt(t, e, l), Ot(e), ul = i, _e && zi && (Ju = !0), _e = a, yl = n;
        break;
      case 12:
        kt(t, e, l), Ot(e);
        break;
      case 31:
        kt(t, e, l), Ot(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Iu(e, t)));
        break;
      case 13:
        kt(t, e, l), Ot(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Pu = Mt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Iu(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var r = pt, p = De, N = yl;
        pt = r || i, yl = N || i, De = p || s, kt(t, e, l), De = p, yl = N, pt = r, Ot(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || s || pt || De || (t = s || De, l = pt, a = De, pt = i || pt, De = t, la(e, 2), pt = l, De = a), !i && yl || cr(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Iu(e, l))));
        break;
      case 19:
        kt(t, e, l), Ot(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Iu(e, t)));
        break;
      case 30:
        n & 512 && (De || a === null || St(a, a.return)), n = Oc(), i = zi, s = (l & 335544064) === l, r = e.memoizedProps, zi = s && _l(
          r.default,
          r.update
        ) !== "none", kt(t, e, l), Ot(e), s && a !== null && _e && (e.flags |= 4), zi = i, _e = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (De || a === null || St(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        kt(t, e, l), Ot(e);
    }
  }
  function Ot(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if ($f(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (Fo(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if ($o(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(c(160));
        switch (l.tag) {
          case 27:
            var r = l.stateNode, p = tr(e);
            Zu(
              e,
              p,
              r,
              s
            );
            break;
          case 5:
            var N = l.stateNode;
            l.flags & 32 && (Ja(N, ""), l.flags &= -33);
            var O = tr(e);
            Zu(
              e,
              O,
              N,
              s
            );
            break;
          case 3:
          case 4:
            var U = l.stateNode.containerInfo, M = tr(e);
            lr(
              e,
              M,
              U,
              s
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (k) {
        He(e, e.return, k);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function hh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        hh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, kn = !0, t.reset(), kn = !1), e = e.sibling;
      }
  }
  function pn(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        ph(t, e), t = t.sibling;
    else nh(t);
  }
  function ph(e, t) {
    var l = e.alternate;
    if (l === null) ar(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (rr = vl = !1, eh(), pn(t, e), !vl && !Ju) {
            if (e = xl, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                tp(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), rr = !0;
          }
          xl = null;
          break;
        case 5:
          pn(t, e);
          break;
        case 4:
          a = vl, vl = !1, pn(t, e), vl && (Ju = !0), vl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? ar(e, !1) : pn(t, e));
          break;
        case 30:
          a = vl, n = eh(), vl = !1, pn(t, e), vl && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = Al(i, s), s = Al(l.memoizedProps, s);
          var r = _l(i.default, i.update);
          r === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, Dt = 0, t = sr(
            e,
            l,
            t,
            s,
            r,
            i,
            !0
          ), Dt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (jn(
            e,
            e.memoizedProps.onUpdate
          ), xl = n) : n !== null && (n.push.apply(n, xl), xl = n), vl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          pn(t, e);
      }
  }
  function jl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        uh(e, t.alternate, t), t = t.sibling;
  }
  function la(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ta(4, l, l.return), la(
            l,
            a
          );
          break;
        case 1:
          St(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Wf(
            l,
            l.return,
            n
          ), la(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && hp(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          St(l, l.return), l.tag !== 5 && l.tag !== 27 || Si(l), la(
            l,
            a
          );
          break;
        case 6:
          Si(l);
          break;
        case 26:
          St(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || De || n.parentNode.removeChild(n), la(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && la(
            l,
            a
          );
          break;
        case 30:
          St(l, l.return), la(
            l,
            a
          );
          break;
        case 7:
          St(l, l.return);
        default:
          la(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function sl(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, s = i.flags, r = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          sl(
            n,
            i,
            l
          ), ji(4, i);
          break;
        case 1:
          if (sl(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (O) {
              He(a, a.return, O);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var p = a.stateNode;
            try {
              var N = n.shared.hiddenCallbacks;
              if (N !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < N.length; n++)
                  Dd(N[n], p);
            } catch (O) {
              He(a, a.return, O);
            }
          }
          r && s & 64 && Jf(i), ml(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Ff(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || If(i), sl(
            n,
            i,
            l
          ), r && a === null && s & 4 && Po(i), ml(i, i.return);
          break;
        case 6:
          If(i);
          break;
        case 26:
          p = i.stateNode, i.memoizedState !== null || p === null || pt || Wr(
            Oi(p.ownerDocument),
            i.type,
            p
          ), sl(
            n,
            i,
            l
          ), r && a === null && s & 4 && Po(i), ml(i, i.return);
          break;
        case 12:
          sl(
            n,
            i,
            l
          );
          break;
        case 31:
          sl(
            n,
            i,
            l
          ), r && s & 4 && ch(n, i);
          break;
        case 13:
          sl(
            n,
            i,
            l
          ), r && s & 4 && dh(n, i);
          break;
        case 22:
          i.memoizedState === null && sl(
            n,
            i,
            l
          ), ml(i, i.return);
          break;
        case 30:
          sl(
            n,
            i,
            l
          ), ml(i, i.return);
          break;
        case 7:
          ml(i, i.return);
        default:
          sl(
            n,
            i,
            l
          );
      }
      t = t.sibling;
    }
  }
  function fr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && oi(l));
  }
  function hr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && oi(e));
  }
  function tl(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        gh(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && ah(t);
  }
  function gh(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Ku(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        tl(
          e,
          t,
          l,
          a
        ), i & 2048 && ji(9, t);
        break;
      case 1:
        tl(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        tl(
          e,
          t,
          l,
          a
        ), n && rr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && oi(i)));
        break;
      case 12:
        if (i & 2048) {
          tl(
            e,
            t,
            l,
            a
          ), i = t.stateNode;
          try {
            var s = t.memoizedProps, r = s.id, p = s.onPostCommit;
            typeof p == "function" && p(
              r,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (N) {
            He(t, t.return, N);
          }
        } else
          tl(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        tl(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        tl(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        s = t.stateNode, r = t.alternate, t.memoizedState !== null ? (n && r !== null && r.memoizedState === null && Ku(r), s._visibility & 2 ? tl(
          e,
          t,
          l,
          a
        ) : wi(
          e,
          t
        )) : (n && r !== null && r.memoizedState !== null && Ku(t), s._visibility & 2 ? tl(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, gn(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && fr(r, t);
        break;
      case 24:
        tl(
          e,
          t,
          l,
          a
        ), i & 2048 && hr(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (bl(i.child, !0), bl(t.child, !0))), tl(
          e,
          t,
          l,
          a
        );
        break;
      default:
        tl(
          e,
          t,
          l,
          a
        );
    }
  }
  function gn(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, r = l, p = a, N = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          gn(
            i,
            s,
            r,
            p,
            n
          ), ji(8, s);
          break;
        case 23:
          break;
        case 22:
          var O = s.stateNode;
          s.memoizedState !== null ? O._visibility & 2 ? gn(
            i,
            s,
            r,
            p,
            n
          ) : wi(
            i,
            s
          ) : (O._visibility |= 2, gn(
            i,
            s,
            r,
            p,
            n
          )), n && N & 2048 && fr(
            s.alternate,
            s
          );
          break;
        case 24:
          gn(
            i,
            s,
            r,
            p,
            n
          ), n && N & 2048 && hr(s.alternate, s);
          break;
        default:
          gn(
            i,
            s,
            r,
            p,
            n
          );
      }
      t = t.sibling;
    }
  }
  function wi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            wi(l, a), n & 2048 && fr(
              a.alternate,
              a
            );
            break;
          case 24:
            wi(l, a), n & 2048 && hr(a.alternate, a);
            break;
          default:
            wi(l, a);
        }
        t = t.sibling;
      }
  }
  var Ua = 8192;
  function Ha(e, t, l) {
    if (e.subtreeFlags & Ua)
      for (e = e.child; e !== null; )
        mh(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function mh(e, t, l) {
    switch (e.tag) {
      case 26:
        Ha(
          e,
          t,
          l
        ), e.flags & Ua && (e.memoizedState !== null ? q0(
          l,
          ul,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && zp(l, e)));
        break;
      case 5:
        Ha(
          e,
          t,
          l
        ), e.flags & Ua && (e = e.stateNode, (t & 335544128) === t && zp(l, e));
        break;
      case 3:
      case 4:
        var a = ul;
        ul = Oi(e.stateNode.containerInfo), Ha(
          e,
          t,
          l
        ), ul = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Ua, Ua = 16777216, Ha(
          e,
          t,
          l
        ), Ua = a) : Ha(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Ua) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, qt === null && (qt = /* @__PURE__ */ new Map()), qt.set(a, n);
        }
        Ha(
          e,
          t,
          l
        );
        break;
      default:
        Ha(
          e,
          t,
          l
        );
    }
  }
  function xh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ei(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          gt = a, yh(
            a,
            e
          );
        }
      xh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        bh(e), e = e.sibling;
  }
  function bh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ei(e), e.flags & 2048 && ta(9, e, e.return);
        break;
      case 3:
        Ei(e);
        break;
      case 12:
        Ei(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, $u(e)) : Ei(e);
        break;
      default:
        Ei(e);
    }
  }
  function $u(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          gt = a, yh(
            a,
            e
          );
        }
      xh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ta(8, t, t.return), $u(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, $u(t));
          break;
        default:
          $u(t);
      }
      e = e.sibling;
    }
  }
  function yh(e, t) {
    for (; gt !== null; ) {
      var l = gt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          ta(8, l, t);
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
      if (a = l.child, a !== null) a.return = l, gt = a;
      else
        e: for (l = e; gt !== null; ) {
          a = gt;
          var n = a.sibling, i = a.return;
          if (oh(a), a === l) {
            gt = null;
            break e;
          }
          if (n !== null) {
            n.return = i, gt = n;
            break e;
          }
          gt = i;
        }
    }
  }
  var Hg = {
    getCacheForType: function(e) {
      var t = yt(at), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(at).controller.signal;
    }
  }, Rg = typeof WeakMap == "function" ? WeakMap : Map, Ce = 0, Ve = null, ve = null, Se = 0, Ue = 0, Vt = null, aa = !1, mn = !1, pr = !1, Bl = 0, tt = 0, na = 0, Ra = 0, Fu = 0, Zt = 0, xn = 0, Mi = null, Ht = null, gr = !1, Pu = 0, vh = 0, es = 1 / 0, ts = null, ia = null, Fe = 0, ol = null, Ba = null, Sl = 0, mr = 0, xr = null, jh = null, bn = null, yn = null, vn = null, Ti = 0, ls = null;
  function Qt() {
    return (Ce & 2) !== 0 && Se !== 0 ? Se & -Se : X.T !== null ? Tr() : zc();
  }
  function Sh() {
    if (Zt === 0)
      if ((Se & 536870912) === 0 || ge) {
        var e = Ii;
        Ii <<= 1, (Ii & 3932160) === 0 && (Ii = 262144), Zt = e;
      } else Zt = 536870912;
    return e = vt.current, e !== null && (e.flags |= 32), Zt;
  }
  function jn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = lp(
        Al(e.memoizedProps, l)
      )), yn === null && (yn = []), yn.push(t.bind(null, a));
    }
  }
  function Rt(e, t, l) {
    (e === Ve && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (Sn(e, 0), ua(
      e,
      Se,
      Zt,
      !1
    )), Jn(e, l), ((Ce & 2) === 0 || e !== Ve) && (e === Ve && ((Ce & 2) === 0 && (Ra |= l), tt === 4 && ua(
      e,
      Se,
      Zt,
      !1
    )), zl(e));
  }
  function zh(e, t, l) {
    if ((Ce & 6) !== 0) throw Error(c(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Kn(e, t), n = a ? Yg(e, t) : yr(e, t, !0), i = a;
    do {
      if (n === 0) {
        mn && !a && ua(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !Bg(l)) {
          n = yr(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var r = e;
              n = Mi;
              var p = r.current.memoizedState.isDehydrated;
              if (p && (Sn(r, s).flags |= 256), s = yr(
                r,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (pr && !p) {
                  r.errorRecoveryDisabledLanes |= i, Ra |= i, n = 4;
                  break e;
                }
                i = Ht, Ht = n, i !== null && (Ht === null ? Ht = i : Ht.push.apply(
                  Ht,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Sn(e, 0), ua(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ua(
                a,
                t,
                Zt,
                !aa
              );
              break e;
            case 2:
              Ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (n = Pu + 300 - Mt(), 10 < n)) {
            if (ua(
              a,
              t,
              Zt,
              !aa
            ), Fi(a, 0, !0) !== 0) break e;
            Sl = t, a.timeoutHandle = Rr(
              wh.bind(
                null,
                a,
                l,
                Ht,
                ts,
                gr,
                t,
                Zt,
                Ra,
                xn,
                aa,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          wh(
            a,
            l,
            Ht,
            ts,
            gr,
            t,
            Zt,
            Ra,
            xn,
            aa,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    zl(e);
  }
  function wh(e, t, l, a, n, i, s, r, p, N, O, U, M, k) {
    e.timeoutHandle = -1;
    var Z = t.subtreeFlags, $ = (i & 335544064) === i;
    if (U = null, ($ || Z & 8192 || (Z & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: hl
    }, qt = null, mh(
      t,
      i,
      U
    ), $ && (Z = U, $ = e.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (Z.count++, Z.waitingForViewTransition = !0, Z = Di.bind(Z), $.finished.then(Z, Z))), Z = (i & 62914560) === i ? Pu - Mt() : (i & 4194048) === i ? vh - Mt() : 0, Z = V0(
      U,
      Z
    ), Z !== null)) {
      Sl = i, e.cancelPendingCommit = Z(
        Oh.bind(
          null,
          e,
          t,
          i,
          l,
          a,
          n,
          s,
          r,
          p,
          N,
          O,
          U,
          null,
          M,
          k
        )
      ), ua(e, i, s, !N);
      return;
    }
    Oh(
      e,
      t,
      i,
      l,
      a,
      n,
      s,
      r,
      p,
      N,
      O,
      U
    );
  }
  function Bg(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Gt(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function ua(e, t, l, a) {
    t = bc(e, t), t &= ~Fu, t &= ~Ra, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - q(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && vc(e, l, t);
  }
  function as() {
    return (Ce & 6) === 0 ? (Ni(0), !1) : !0;
  }
  function br() {
    if (ve !== null) {
      if (Ue === 0)
        var e = ve.return;
      else
        e = ve, Cl = Ma = null, Mo(e), on = null, di = 0, e = ve;
      for (; e !== null; )
        Kf(e.alternate, e), e = e.return;
      ve = null;
    }
  }
  function Sn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, r0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Sl = 0, br(), Ve = e, ve = l = kl(e.current, null), Se = t, Ue = 0, Vt = null, aa = !1, mn = Kn(e, t), pr = !1, xn = Zt = Fu = Ra = na = tt = 0, Ht = Mi = null, gr = !1, Bl = bc(e, t), du(), l;
  }
  function Eh(e, t) {
    fe = null, X.H = Uu, t === sn || t === Su ? (t = kd(), Ue = 3) : t === ho ? (t = kd(), Ue = 4) : Ue = t === Yo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Vt = t, ve === null && (tt = 1, Hu(
      e,
      $t(t, e.current)
    ));
  }
  function Mh() {
    var e = vt.current;
    return e === null ? !0 : (Se & 4194048) === Se ? Tt === null : (Se & 62914560) === Se || (Se & 536870912) !== 0 ? e === Tt : !1;
  }
  function Th() {
    var e = X.H;
    return X.H = Uu, e === null ? Uu : e;
  }
  function Nh() {
    var e = X.A;
    return X.A = Hg, e;
  }
  function ns() {
    tt = 4, aa || (Se & 4194048) !== Se && vt.current !== null || (mn = !0), (na & 134217727) === 0 && (Ra & 134217727) === 0 || Ve === null || ua(
      Ve,
      Se,
      Zt,
      !1
    );
  }
  function yr(e, t, l) {
    var a = Ce;
    Ce |= 2;
    var n = Th(), i = Nh();
    (Ve !== e || Se !== t) && (ts = null, Sn(e, t)), t = !1;
    var s = tt;
    e: do
      try {
        if (Ue !== 0 && ve !== null) {
          var r = ve, p = Vt;
          switch (Ue) {
            case 8:
              br(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              vt.current === null && (t = !0);
              var N = Ue;
              if (Ue = 0, Vt = null, zn(e, r, p, N), l && mn) {
                s = 0;
                break e;
              }
              break;
            default:
              N = Ue, Ue = 0, Vt = null, zn(e, r, p, N);
          }
        }
        Gg(), s = tt;
        break;
      } catch (O) {
        Eh(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Cl = Ma = null, Ce = a, X.H = n, X.A = i, ve === null && (Ve = null, Se = 0, du()), s;
  }
  function Gg() {
    for (; ve !== null; ) Ah(ve);
  }
  function Yg(e, t) {
    var l = Ce;
    Ce |= 2;
    var a = Th(), n = Nh();
    Ve !== e || Se !== t ? (ts = null, es = Mt() + 500, Sn(e, t)) : mn = Kn(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && ve !== null) {
          t = ve;
          var i = Vt;
          t: switch (Ue) {
            case 1:
              Ue = 0, Vt = null, zn(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (Ad(i)) {
                Ue = 0, Vt = null, _h(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || Ve !== e || (Ue = 7), zl(e);
              }, i.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              Ad(i) ? (Ue = 0, Vt = null, _h(t)) : (Ue = 0, Vt = null, zn(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (ve.tag) {
                case 26:
                  s = ve.memoizedState;
                case 5:
                case 27:
                  var r = ve;
                  if (s ? jp(s) : r.stateNode.complete) {
                    Ue = 0, Vt = null;
                    var p = r.sibling;
                    if (p !== null) ve = p;
                    else {
                      var N = r.return;
                      N !== null ? (ve = N, is(N)) : ve = null;
                    }
                    break t;
                  }
              }
              Ue = 0, Vt = null, zn(e, t, i, 5);
              break;
            case 6:
              Ue = 0, Vt = null, zn(e, t, i, 6);
              break;
            case 8:
              br(), tt = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        qg();
        break;
      } catch (O) {
        Eh(e, O);
      }
    while (!0);
    return Cl = Ma = null, X.H = a, X.A = n, Ce = l, ve !== null ? 0 : (Ve = null, Se = 0, du(), tt);
  }
  function qg() {
    for (; ve !== null && !Zi(); )
      Ah(ve);
  }
  function Ah(e) {
    var t = Qf(e.alternate, e, Bl);
    e.memoizedProps = e.pendingProps, t === null ? is(e) : ve = t;
  }
  function _h(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Rf(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Se
        );
        break;
      case 11:
        t = Rf(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Se
        );
        break;
      case 5:
        Mo(t);
        var a = t;
        a === ht && (ge ? (xu(a), a.tag === 5 && a.stateNode != null && (Ze = a.stateNode)) : (xu(a), ge = !0));
      default:
        Kf(l, t), t = ve = bd(t, Bl), t = Qf(l, t, Bl);
    }
    e.memoizedProps = e.pendingProps, t === null ? is(e) : ve = t;
  }
  function zn(e, t, l, a) {
    Cl = Ma = null, Mo(t), on = null, di = 0;
    var n = t.return;
    try {
      if (Ag(
        e,
        n,
        t,
        l,
        Se
      )) {
        tt = 1, Hu(
          e,
          $t(l, e.current)
        ), ve = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw ve = n, i;
      tt = 1, Hu(
        e,
        $t(l, e.current)
      ), ve = null;
      return;
    }
    t.flags & 32768 ? (ge || a === 1 ? e = !0 : mn || (Se & 536870912) !== 0 ? e = !1 : (aa = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = vt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), kh(t, e)) : is(t);
  }
  function is(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        kh(
          t,
          aa
        );
        return;
      }
      e = t.return;
      var l = Cg(
        t.alternate,
        t,
        Bl
      );
      if (l !== null) {
        ve = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        ve = t;
        return;
      }
      ve = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function kh(e, t) {
    do {
      var l = Lg(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, ve = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        ve = e;
        return;
      }
      ve = e = l;
    } while (e !== null);
    tt = 6, ve = null;
  }
  function Oh(e, t, l, a, n, i, s, r, p, N, O, U) {
    e.cancelPendingCommit = null;
    do
      us();
    while (Fe !== 0);
    if ((Ce & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === Ve && (ve = Ve = null, Se = 0), Ba = t, ol = e, Sl = l, xr = n, jh = a, Vg(
        e,
        t,
        l,
        s,
        r,
        p,
        U
      );
    }
  }
  function Vg(e, t, l, a, n, i, s) {
    var r = t.lanes | t.childLanes;
    if (mr = r, r |= Ps, g1(
      e,
      l,
      r,
      a,
      n,
      i
    ), yn = null, (l & 335544064) === l ? (vn = xg(e), a = 10262) : (vn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Wg(xa, function() {
      return zr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Qu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = X.T, X.T = null, n = j.p, j.p = 2, i = Ce, Ce |= 4;
      try {
        Dg(e, t, l);
      } finally {
        Ce = i, j.p = n, X.T = a;
      }
    }
    Fe = 1, Qu ? bn = g0(
      s,
      e.containerInfo,
      vn,
      vr,
      jr,
      Qg,
      Sr,
      zr,
      Zg
    ) : (vr(), jr(), Sr());
  }
  function Zg(e) {
    if (Fe !== 0) {
      var t = ol.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Qg() {
    Fe === 3 && (Fe = 0, ph(Ba, ol), Fe = 4);
  }
  function vr() {
    if (Fe === 1) {
      Fe = 0;
      var e = ol, t = Ba, l = Sl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = X.T, X.T = null;
        var n = j.p;
        j.p = 2;
        var i = Ce;
        Ce |= 4;
        try {
          zi = Ju = !1, fh(t, e, l), l = Dr;
          var s = od(e.containerInfo), r = l.focusedElem, p = l.selectionRange;
          if (s !== r && r && r.ownerDocument && sd(
            r.ownerDocument.documentElement,
            r
          )) {
            if (p !== null && Js(r)) {
              var N = p.start, O = p.end;
              if (O === void 0 && (O = N), "selectionStart" in r)
                r.selectionStart = N, r.selectionEnd = Math.min(
                  O,
                  r.value.length
                );
              else {
                var U = r.ownerDocument || document, M = U && U.defaultView || window;
                if (M.getSelection) {
                  var k = M.getSelection(), Z = r.textContent.length, $ = Math.min(p.start, Z), he = p.end === void 0 ? $ : Math.min(p.end, Z);
                  !k.extend && $ > he && (s = he, he = $, $ = s);
                  var T = ud(
                    r,
                    $
                  ), v = ud(
                    r,
                    he
                  );
                  if (T && v && (k.rangeCount !== 1 || k.anchorNode !== T.node || k.anchorOffset !== T.offset || k.focusNode !== v.node || k.focusOffset !== v.offset)) {
                    var _ = U.createRange();
                    _.setStart(T.node, T.offset), k.removeAllRanges(), $ > he ? (k.addRange(_), k.extend(v.node, v.offset)) : (_.setEnd(v.node, v.offset), k.addRange(_));
                  }
                }
              }
            }
            for (U = [], k = r; k = k.parentNode; )
              k.nodeType === 1 && U.push({
                element: k,
                left: k.scrollLeft,
                top: k.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < U.length; r++) {
              var D = U[r];
              D.element.scrollLeft = D.left, D.element.scrollTop = D.top;
            }
          }
          kn = !!Lr, Dr = Lr = null;
        } finally {
          Ce = i, j.p = n, X.T = a;
        }
      }
      e.current = t, Fe = 2;
    }
  }
  function jr() {
    if (Fe === 2) {
      Fe = 0;
      var e = ol, t = Ba, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = X.T, X.T = null;
        var a = j.p;
        j.p = 2;
        var n = Ce;
        Ce |= 4;
        try {
          uh(e, t.alternate, t);
        } finally {
          Ce = n, j.p = a, X.T = l;
        }
      }
      Fe = 3;
    }
  }
  function Sr() {
    if (Fe === 4 || Fe === 3) {
      Fe = 0;
      var e = bn;
      bn = null, Qi();
      var t = ol, l = Ba, a = Sl, n = jh, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Fe = 5 : (Fe = 0, Ba = ol = null, Ch(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (ia = null), _s(a), l = l.stateNode, m && typeof m.onCommitFiberRoot == "function")
        try {
          m.onCommitFiberRoot(
            d,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = X.T, i = j.p, j.p = 2, X.T = null;
        try {
          for (var s = t.onRecoverableError, r = 0; r < n.length; r++) {
            var p = n[r];
            s(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          X.T = l, j.p = i;
        }
      }
      if (n = yn, s = vn, vn = null, n !== null && (yn = null, s === null && (s = []), e !== null))
        for (p = 0; p < n.length; p++)
          l = (0, n[p])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (Sl & 3) !== 0 && us(), zl(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === ls ? Ti++ : (Ti = 0, ls = t) : (Ti = 0, ls = null), Ni(0);
    }
  }
  function Ch(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, oi(t)));
  }
  function us() {
    return bn !== null && (bn.skipTransition(), bn = null), vr(), jr(), Sr(), zr();
  }
  function zr() {
    if (Fe !== 5) return !1;
    var e = ol, t = mr;
    mr = 0;
    var l = _s(Sl), a = X.T, n = j.p;
    try {
      j.p = 32 > l ? 32 : l, X.T = null, l = xr, xr = null;
      var i = ol, s = Sl;
      if (Fe = 0, Ba = ol = null, Sl = 0, (Ce & 6) !== 0) throw Error(c(331));
      var r = Ce;
      if (Ce |= 4, bh(i.current), gh(
        i,
        i.current,
        s,
        l
      ), Ce = r, Ni(0, !1), m && typeof m.onPostCommitFiberRoot == "function")
        try {
          m.onPostCommitFiberRoot(d, i);
        } catch {
        }
      return !0;
    } finally {
      j.p = n, X.T = a, Ch(e, t);
    }
  }
  function Lh(e, t, l) {
    t = $t(l, t), t = Go(e.stateNode, t, 2), e = $l(e, t, 2), e !== null && (Jn(e, 2), zl(e));
  }
  function He(e, t, l) {
    if (e.tag === 3)
      Lh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Lh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ia === null || !ia.has(a))) {
            e = $t(l, e), l = _f(2), a = $l(t, l, 2), a !== null && (kf(
              l,
              a,
              t,
              e
            ), Jn(a, 2), zl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function wr(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Rg();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (pr = !0, n.add(l), e = Xg.bind(null, e, t, l), t.then(e, e));
  }
  function Xg(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ve === e && (Se & l) === l && ((tt === 4 || tt === 3 && (Se & 62914560) === Se && 300 > Mt() - Pu) && (Ce & 2) === 0 ? Sn(e, 0) : Fu |= l, xn === Se && (xn = 0)), zl(e);
  }
  function Dh(e, t) {
    t === 0 && (t = yc()), e = za(e, t), e !== null && (Jn(e, t), zl(e));
  }
  function Kg(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Dh(e, l);
  }
  function Jg(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    a !== null && a.delete(t), Dh(e, l);
  }
  function Wg(e, t) {
    return qn(e, t);
  }
  var wn = null, En = null, Er = !1, ss = !1, Mr = !1, sa = 0;
  function zl(e) {
    e !== En && e.next === null && (En === null ? wn = En = e : En = En.next = e), ss = !0, Er || (Er = !0, $g());
  }
  function Ni(e, t) {
    if (!Mr && ss) {
      Mr = !0;
      do
        for (var l = !1, a = wn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, r = a.pingedLanes;
              i = (1 << 31 - q(42 | e) + 1) - 1, i &= n & ~(s & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Bh(a, i));
          } else
            i = Se, i = Fi(
              a,
              a === Ve ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || Kn(a, i) || (l = !0, Bh(a, i));
          a = a.next;
        }
      while (l);
      Mr = !1;
    }
  }
  function Ig() {
    Uh();
  }
  function Uh() {
    ss = Er = !1;
    var e = 0;
    sa !== 0 && o0() && (e = sa);
    for (var t = Mt(), l = null, a = wn; a !== null; ) {
      var n = a.next, i = Hh(a, t);
      i === 0 ? (a.next = null, l === null ? wn = n : l.next = n, n === null && (En = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (ss = !0)), a = n;
    }
    Fe !== 0 && Fe !== 5 || Ni(e), sa !== 0 && (sa = 0);
  }
  function Hh(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - q(i), r = 1 << s, p = n[s];
      p === -1 ? ((r & l) === 0 || (r & a) !== 0) && (n[s] = p1(r, t)) : p <= t && (e.expiredLanes |= r), i &= ~r;
    }
    if (t = Ve, l = Se, l = Fi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Vn(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Kn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && Vn(a), _s(l)) {
        case 2:
        case 8:
          l = Qn;
          break;
        case 32:
          l = xa;
          break;
        case 268435456:
          l = Xn;
          break;
        default:
          l = xa;
      }
      return a = Rh.bind(null, e), l = qn(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && Vn(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Rh(e, t) {
    if (Fe !== 0 && Fe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (us() && e.callbackNode !== l)
      return null;
    var a = Se;
    return a = Fi(
      e,
      e === Ve ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (zh(e, a, t), Hh(e, Mt()), e.callbackNode != null && e.callbackNode === l ? Rh.bind(null, e) : null);
  }
  function Bh(e, t) {
    if (us()) return null;
    zh(e, t, !0);
  }
  function $g() {
    c0(function() {
      (Ce & 6) !== 0 ? qn(
        Zn,
        Ig
      ) : Uh();
    });
  }
  function Tr() {
    if (sa === 0) {
      var e = Aa;
      e === 0 && (e = xt, xt <<= 1, (xt & 261888) === 0 && (xt = 256)), sa = e;
    }
    return sa;
  }
  function Gh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : au(e);
  }
  function Fg(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Gh(
        (n[Ct] || null).action
      ), s = a.submitter;
      s && (t = (t = s[Ct] || null) ? Gh(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
      var r = new su(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (sa !== 0) {
                  var p = new FormData(n, s);
                  Do(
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
                typeof i == "function" && (r.preventDefault(), p = new FormData(n, s), Do(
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
  for (var Nr = 0; Nr < Fs.length; Nr++) {
    var Ar = Fs[Nr], Pg = Ar.toLowerCase(), e0 = Ar[0].toUpperCase() + Ar.slice(1);
    nl(
      Pg,
      "on" + e0
    );
  }
  nl(dd, "onAnimationEnd"), nl(fd, "onAnimationIteration"), nl(hd, "onAnimationStart"), nl("dblclick", "onDoubleClick"), nl("focusin", "onFocus"), nl("focusout", "onBlur"), nl(rg, "onTransitionRun"), nl(cg, "onTransitionStart"), nl(dg, "onTransitionCancel"), nl(pd, "onTransitionEnd"), Xa("onMouseEnter", ["mouseout", "mouseover"]), Xa("onMouseLeave", ["mouseout", "mouseover"]), Xa("onPointerEnter", ["pointerout", "pointerover"]), Xa("onPointerLeave", ["pointerout", "pointerover"]), va(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), va(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), va("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), va(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), va(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), va(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ai = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), t0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ai)
  );
  function Yh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var r = a[s], p = r.instance, N = r.currentTarget;
            if (r = r.listener, p !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = N;
            try {
              i(n);
            } catch (O) {
              cu(O);
            }
            n.currentTarget = null, i = p;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (r = a[s], p = r.instance, N = r.currentTarget, r = r.listener, p !== i && n.isPropagationStopped())
              break e;
            i = r, n.currentTarget = N;
            try {
              i(n);
            } catch (O) {
              cu(O);
            }
            n.currentTarget = null, i = p;
          }
      }
    }
  }
  function je(e, t) {
    var l = t[Ec];
    l === void 0 && (l = t[Ec] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (qh(t, e, 2, !1), l.add(a));
  }
  function _r(e, t, l) {
    var a = 0;
    t && (a |= 4), qh(
      l,
      e,
      a,
      t
    );
  }
  var os = "_reactListening" + Math.random().toString(36).slice(2);
  function kr(e) {
    if (!e[os]) {
      e[os] = !0, Nc.forEach(function(l) {
        l !== "selectionchange" && (t0.has(l) || _r(l, !1, e), _r(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[os] || (t[os] = !0, _r("selectionchange", !1, t));
    }
  }
  function qh(e, t, l, a) {
    switch (kp(t)) {
      case 2:
        var n = K0;
        break;
      case 8:
        n = J0;
        break;
      default:
        n = $r;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !Rs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function Or(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var r = a.stateNode.containerInfo;
          if (r === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var p = s.tag;
              if ((p === 3 || p === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; r !== null; ) {
            if (s = ya(r), s === null) return;
            if (p = s.tag, p === 5 || p === 6 || p === 26 || p === 27) {
              a = i = s;
              continue e;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    Yc(function() {
      var N = i, O = Us(l), U = [];
      e: {
        var M = gd.get(e);
        if (M !== void 0) {
          var k = su, Z = e;
          switch (e) {
            case "keypress":
              if (iu(l) === 0) break e;
            case "keydown":
            case "keyup":
              k = B1;
              break;
            case "focusin":
              Z = "focus", k = qs;
              break;
            case "focusout":
              Z = "blur", k = qs;
              break;
            case "beforeblur":
            case "afterblur":
              k = qs;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              k = Zc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              k = T1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              k = Z1;
              break;
            case dd:
            case fd:
            case hd:
              k = _1;
              break;
            case pd:
              k = X1;
              break;
            case "scroll":
            case "scrollend":
              k = E1;
              break;
            case "wheel":
              k = J1;
              break;
            case "copy":
            case "cut":
            case "paste":
              k = O1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              k = Xc;
              break;
            case "submit":
              k = q1;
              break;
            case "toggle":
            case "beforetoggle":
              k = I1;
          }
          var $ = (t & 4) !== 0, he = !$ && (e === "scroll" || e === "scrollend"), T = $ ? M !== null ? M + "Capture" : null : M;
          $ = [];
          for (var v = N, _; v !== null; ) {
            var D = v;
            if (_ = D.stateNode, D = D.tag, D !== 5 && D !== 26 && D !== 27 || _ === null || T === null || (D = $n(v, T), D != null && $.push(
              _i(v, D, _)
            )), he) break;
            v = v.return;
          }
          0 < $.length && (M = new k(
            M,
            Z,
            null,
            l,
            O
          ), U.push({ event: M, listeners: $ }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (k = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", k && l !== Ds && (Z = l.relatedTarget || l.fromElement) && (ya(Z) || Z[Va]))
            break e;
          (M || k) && (Z = O.window === O ? O : (k = O.ownerDocument) ? k.defaultView || k.parentWindow : window, M ? (k = l.relatedTarget || l.toElement, M = N, k = k ? ya(k) : null, k !== null && (he = g(k), $ = k.tag, k !== he || $ !== 5 && $ !== 27 && $ !== 6) && (k = null)) : (M = null, k = N), M !== k && ($ = Zc, D = "onMouseLeave", T = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && ($ = Xc, D = "onPointerLeave", T = "onPointerEnter", v = "pointer"), he = M == null ? Z : In(M), _ = k == null ? Z : In(k), Z = new $(
            D,
            v + "leave",
            M,
            l,
            O
          ), Z.target = he, Z.relatedTarget = _, D = null, ya(O) === N && ($ = new $(
            T,
            v + "enter",
            k,
            l,
            O
          ), $.target = _, $.relatedTarget = he, D = $), he = D, $ = M && k ? Te(
            M,
            k,
            l0
          ) : null, M !== null && Vh(
            U,
            Z,
            M,
            $,
            !1
          ), k !== null && he !== null && Vh(
            U,
            he,
            k,
            $,
            !0
          )));
        }
        e: {
          if (M = N ? In(N) : window, k = M.nodeName && M.nodeName.toLowerCase(), k === "select" || k === "input" && M.type === "file")
            var I = ed;
          else if (Fc(M))
            if (td)
              I = ug;
            else {
              I = ng;
              var ze = ag;
            }
          else
            k = M.nodeName, !k || k.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? N && Ls(N.elementType) && (I = ed) : I = ig;
          if (I && (I = I(e, N))) {
            Pc(
              U,
              I,
              l,
              O
            );
            break e;
          }
          ze && ze(e, M, N);
        }
        switch (ze = N ? In(N) : window, e) {
          case "focusin":
            (Fc(ze) || ze.contentEditable === "true") && (Fa = ze, Ws = N, ii = null);
            break;
          case "focusout":
            ii = Ws = Fa = null;
            break;
          case "mousedown":
            Is = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Is = !1, rd(U, l, O);
            break;
          case "selectionchange":
            if (og) break;
          case "keydown":
          case "keyup":
            rd(U, l, O);
        }
        var le;
        if (Zs)
          e: {
            switch (e) {
              case "compositionstart":
                var se = "onCompositionStart";
                break e;
              case "compositionend":
                se = "onCompositionEnd";
                break e;
              case "compositionupdate":
                se = "onCompositionUpdate";
                break e;
            }
            se = void 0;
          }
        else
          $a ? Ic(e, l) && (se = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (se = "onCompositionStart");
        se && (Kc && l.locale !== "ko" && ($a || se !== "onCompositionStart" ? se === "onCompositionEnd" && $a && (le = qc()) : (ql = O, Bs = "value" in ql ? ql.value : ql.textContent, $a = !0)), ze = rs(N, se), 0 < ze.length && (se = new Qc(
          se,
          e,
          null,
          l,
          O
        ), U.push({ event: se, listeners: ze }), le ? se.data = le : (le = $c(l), le !== null && (se.data = le)))), (le = F1 ? P1(e, l) : eg(e, l)) && (se = rs(N, "onBeforeInput"), 0 < se.length && (ze = new Qc(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), U.push({
          event: ze,
          listeners: se
        }), ze.data = le)), Fg(
          U,
          e,
          N,
          l,
          O
        );
      }
      Yh(U, t);
    });
  }
  function _i(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function rs(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = $n(e, l), n != null && a.unshift(
        _i(e, n, i)
      ), n = $n(e, t), n != null && a.push(
        _i(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function l0(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Vh(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a; ) {
      var r = l, p = r.alternate, N = r.stateNode;
      if (r = r.tag, p !== null && p === a) break;
      r !== 5 && r !== 26 && r !== 27 || N === null || (p = N, n ? (N = $n(l, i), N != null && s.unshift(
        _i(l, N, p)
      )) : n || (N = $n(l, i), N != null && s.push(
        _i(l, N, p)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var a0 = /\r\n?/g, n0 = /\u0000|\uFFFD/g;
  function Zh(e) {
    return (typeof e == "string" ? e : "" + e).replace(a0, `
`).replace(n0, "");
  }
  function Qh(e, t) {
    return t = Zh(t), Zh(e) === t;
  }
  function Re(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Ja(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Ja(e, "" + a);
        else return;
        break;
      case "className":
        lu(e, "class", a);
        break;
      case "tabIndex":
        lu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        lu(e, l, a);
        break;
      case "style":
        Bc(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          lu(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = au(a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Re(e, t, "name", n.name, n, null), Re(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Re(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Re(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Re(e, t, "encType", n.encType, n, null), Re(e, t, "method", n.method, n, null), Re(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = au(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = hl);
        return;
      case "onScroll":
        a != null && je("scroll", e);
        return;
      case "onScrollEnd":
        a != null && je("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(c(60));
            (i != null ? i.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
          e.removeAttribute("xlink:href");
          break;
        }
        l = au(a), e.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        je("beforetoggle", e), je("toggle", e), tu(e, "popover", a);
        break;
      case "xlinkActuate":
        Tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        tu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = z1.get(l) || l, tu(e, l, a);
        else return;
    }
    _e = !0;
  }
  function Cr(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        Bc(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(c(60));
            (i != null ? i.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ja(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ja(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && je("scroll", e);
        return;
      case "onScrollEnd":
        a != null && je("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = hl);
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
        if (!Ac.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[Ct] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            _e = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : tu(e, l, a);
          }
        return;
    }
    _e = !0;
  }
  function zt(e, t, l) {
    switch (t) {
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
        je("error", e), je("load", e);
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
                  throw Error(c(137, t));
                default:
                  Re(e, t, i, s, l, null);
              }
          }
        n && Re(e, t, "srcSet", l.srcSet, l, null), a && Re(e, t, "src", l.src, l, null);
        return;
      case "input":
        je("invalid", e);
        var r = i = s = n = null, p = null, N = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var O = l[a];
            if (O != null)
              switch (a) {
                case "name":
                  n = O;
                  break;
                case "type":
                  s = O;
                  break;
                case "checked":
                  p = O;
                  break;
                case "defaultChecked":
                  N = O;
                  break;
                case "value":
                  i = O;
                  break;
                case "defaultValue":
                  r = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(c(137, t));
                  break;
                default:
                  Re(e, t, a, O, l, null);
              }
          }
        Dc(
          e,
          i,
          r,
          p,
          N,
          s,
          n,
          !1
        );
        return;
      case "select":
        je("invalid", e), a = s = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (r = l[n], r != null))
            switch (n) {
              case "value":
                i = r;
                break;
              case "defaultValue":
                s = r;
                break;
              case "multiple":
                a = r;
              default:
                Re(e, t, n, r, l, null);
            }
        t = i, l = s, e.multiple = !!a, t != null ? Ka(e, !!a, t, !1) : l != null && Ka(e, !!a, l, !0);
        return;
      case "textarea":
        je("invalid", e), i = n = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (r = l[s], r != null))
            switch (s) {
              case "value":
                a = r;
                break;
              case "defaultValue":
                n = r;
                break;
              case "children":
                i = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(c(91));
                break;
              default:
                Re(e, t, s, r, l, null);
            }
        Hc(e, a, n, i);
        return;
      case "option":
        for (p in l)
          if (l.hasOwnProperty(p) && (a = l[p], a != null))
            switch (p) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Re(e, t, p, a, l, null);
            }
        return;
      case "dialog":
        je("beforetoggle", e), je("toggle", e), je("cancel", e), je("close", e);
        break;
      case "iframe":
      case "object":
        je("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ai.length; a++)
          je(Ai[a], e);
        break;
      case "image":
        je("error", e), je("load", e);
        break;
      case "details":
        je("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        je("error", e), je("load", e);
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
        for (N in l)
          if (l.hasOwnProperty(N) && (a = l[N], a != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Re(e, t, N, a, l, null);
            }
        return;
      default:
        if (Ls(t)) {
          for (O in l)
            l.hasOwnProperty(O) && (a = l[O], a !== void 0 && Cr(
              e,
              t,
              O,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && (a = l[r], a != null && Re(e, t, r, a, l, null));
  }
  var i0 = {};
  function u0(e, t, l, a) {
    switch (t) {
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
        var n = null, i = null, s = null, r = null, p = null, N = null, O = null;
        for (k in l) {
          var U = l[k];
          if (l.hasOwnProperty(k) && U != null)
            switch (k) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = U;
              default:
                a.hasOwnProperty(k) || Re(e, t, k, null, a, U);
            }
        }
        for (var M in a) {
          var k = a[M];
          if (U = l[M], a.hasOwnProperty(M) && (k != null || U != null))
            switch (M) {
              case "type":
                k !== U && (_e = !0), i = k;
                break;
              case "name":
                k !== U && (_e = !0), n = k;
                break;
              case "checked":
                k !== U && (_e = !0), N = k;
                break;
              case "defaultChecked":
                k !== U && (_e = !0), O = k;
                break;
              case "value":
                k !== U && (_e = !0), s = k;
                break;
              case "defaultValue":
                k !== U && (_e = !0), r = k;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (k != null)
                  throw Error(c(137, t));
                break;
              default:
                k !== U && Re(
                  e,
                  t,
                  M,
                  k,
                  a,
                  U
                );
            }
        }
        Os(
          e,
          s,
          r,
          p,
          N,
          O,
          i,
          n
        );
        return;
      case "select":
        k = s = r = M = null;
        for (i in l)
          if (p = l[i], l.hasOwnProperty(i) && p != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                k = p;
              default:
                a.hasOwnProperty(i) || Re(
                  e,
                  t,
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
                i !== p && (_e = !0), M = i;
                break;
              case "defaultValue":
                i !== p && (_e = !0), r = i;
                break;
              case "multiple":
                i !== p && (_e = !0), s = i;
              default:
                i !== p && Re(
                  e,
                  t,
                  n,
                  i,
                  a,
                  p
                );
            }
        t = r, l = s, a = k, M != null ? Ka(e, !!l, M, !1) : !!a != !!l && (t != null ? Ka(e, !!l, t, !0) : Ka(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        k = M = null;
        for (r in l)
          if (n = l[r], l.hasOwnProperty(r) && n != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Re(e, t, r, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (_e = !0), M = n;
                break;
              case "defaultValue":
                n !== i && (_e = !0), k = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(c(91));
                break;
              default:
                n !== i && Re(e, t, s, n, a, i);
            }
        Uc(e, M, k);
        return;
      case "option":
        for (var Z in l)
          if (M = l[Z], l.hasOwnProperty(Z) && M != null && !a.hasOwnProperty(Z))
            switch (Z) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Re(
                  e,
                  t,
                  Z,
                  null,
                  a,
                  M
                );
            }
        for (p in a)
          if (M = a[p], k = l[p], a.hasOwnProperty(p) && M !== k && (M != null || k != null))
            switch (p) {
              case "selected":
                M !== k && (_e = !0), e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Re(
                  e,
                  t,
                  p,
                  M,
                  a,
                  k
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
        for (var $ in l)
          M = l[$], l.hasOwnProperty($) && M != null && !a.hasOwnProperty($) && Re(e, t, $, null, a, M);
        for (N in a)
          if (M = a[N], k = l[N], a.hasOwnProperty(N) && M !== k && (M != null || k != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(c(137, t));
                break;
              default:
                Re(
                  e,
                  t,
                  N,
                  M,
                  a,
                  k
                );
            }
        return;
      default:
        if (Ls(t)) {
          for (var he in l)
            M = l[he], l.hasOwnProperty(he) && M !== void 0 && !a.hasOwnProperty(he) && Cr(
              e,
              t,
              he,
              void 0,
              a,
              M
            );
          for (O in a)
            M = a[O], k = l[O], !a.hasOwnProperty(O) || M === k || M === void 0 && k === void 0 || Cr(
              e,
              t,
              O,
              M,
              a,
              k
            );
          return;
        }
    }
    for (var T in l)
      M = l[T], l.hasOwnProperty(T) && M != null && !a.hasOwnProperty(T) && Re(e, t, T, null, a, M);
    for (U in a)
      M = a[U], k = l[U], !a.hasOwnProperty(U) || M === k || M == null && k == null || Re(e, t, U, M, a, k);
  }
  function Xh(e) {
    switch (e) {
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
  function s0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, r = n.duration;
        if (i && r && Xh(s)) {
          for (s = 0, r = n.responseEnd, a += 1; a < l.length; a++) {
            var p = l[a], N = p.startTime;
            if (N > r) break;
            var O = p.transferSize, U = p.initiatorType;
            O && Xh(U) && (p = p.responseEnd, s += O * (p < r ? 1 : (r - N) / (p - N)));
          }
          if (--a, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Lr = null, Dr = null;
  function ki(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Kh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Jh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Wh(e, t, l, a) {
    return l = ki(
      l
    ).createElement(e), l[bt] = a, l[Ct] = t, zt(l, e, t), ft(l), l;
  }
  function Ur(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Hr = null;
  function o0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Hr ? !1 : (Hr = e, !0) : (Hr = null, !1);
  }
  var Rr = typeof setTimeout == "function" ? setTimeout : void 0, r0 = typeof clearTimeout == "function" ? clearTimeout : void 0, Ih = typeof Promise == "function" ? Promise : void 0, $h = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Rr, c0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ih < "u" ? function(e) {
    return Ih.resolve(null).then(e).catch(d0);
  } : Rr;
  function d0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function oa(e) {
    return e === "head";
  }
  function Fh(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), On(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Xr(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Xr(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, r = i.nodeName;
            i[Wn] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && Xr(e.ownerDocument.body);
      l = n;
    } while (l);
    On(t);
  }
  function Ph(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function ep(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var n = a = 0; n < t.length; n++) {
          var i = t[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function tp(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function f0(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Br(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return f0(t, l, e);
  }
  function h0(e) {
    return e.documentElement.clientHeight;
  }
  function p0(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function g0(e, t, l, a, n, i, s, r, p) {
    var N = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var O = N.startViewTransition({
        update: function() {
          var M = N.defaultView, k = M.navigation && M.navigation.transition, Z = N.fonts.status;
          a();
          var $ = [];
          if (Z === "loaded" && (h0(N), N.fonts.status === "loading" && $.push(N.fonts.ready)), Z = $.length, e !== null)
            for (var he = e.suspenseyImages, T = 0, v = 0; v < he.length; v++) {
              var _ = he[v];
              if (!_.complete) {
                var D = _.getBoundingClientRect();
                if (0 < D.bottom && 0 < D.right && D.top < M.innerHeight && D.left < M.innerWidth) {
                  if (T += Sp(_), T > fs) {
                    $.length = Z;
                    break;
                  }
                  _ = new Promise(
                    p0.bind(_)
                  ), $.push(_);
                }
              }
            }
          if (0 < $.length)
            return M = Promise.race([
              Promise.all($),
              new Promise(function(I) {
                return setTimeout(I, 500);
              })
            ]).then(n, n), (k ? Promise.allSettled([k.finished, M]) : M).then(i, i);
          if (n(), k)
            return k.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      N.__reactViewTransition = O;
      var U = [];
      return O.ready.then(
        function() {
          for (var M = N.documentElement.getAnimations({
            subtree: !0
          }), k = 0; k < M.length; k++) {
            var Z = M[k], $ = Z.effect, he = $.pseudoElement;
            if (he != null && he.startsWith("::view-transition")) {
              U.push(Z), Z = $.getKeyframes();
              for (var T = he = void 0, v = !0, _ = 0; _ < Z.length; _++) {
                var D = Z[_], I = D.width;
                if (he === void 0) he = I;
                else if (he !== I) {
                  v = !1;
                  break;
                }
                if (I = D.height, T === void 0) T = I;
                else if (T !== I) {
                  v = !1;
                  break;
                }
                delete D.width, delete D.height, D.transform === "none" && delete D.transform;
              }
              v && he !== void 0 && T !== void 0 && ($.setKeyframes(Z), v = getComputedStyle(
                $.target,
                $.pseudoElement
              ), v.width !== he || v.height !== T) && (v = Z[0], v.width = he, v.height = T, v = Z[Z.length - 1], v.width = he, v.height = T, $.setKeyframes(Z));
            }
          }
          s();
        },
        function(M) {
          N.__reactViewTransition === O && (N.__reactViewTransition = null);
          try {
            if (typeof M == "object" && M !== null)
              switch (M.name) {
                case "InvalidStateError":
                  (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null);
              }
            M !== null && p(M);
          } finally {
            a(), n(), s();
          }
        }
      ), O.finished.finally(function() {
        for (var M = 0; M < U.length; M++)
          U[M].cancel();
        N.__reactViewTransition === O && (N.__reactViewTransition = null), r();
      }), O;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function Ga(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ga.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : ue({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ga.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, Ga.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function lp(e) {
    return {
      name: e,
      group: new Ga("group", e),
      imagePair: new Ga("image-pair", e),
      old: new Ga("old", e),
      new: new Ga("new", e)
    };
  }
  function Xt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Xt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (np(i, e, t, l) === -1) {
        var s = this, r = t;
        l != null && typeof l != "boolean" && l.once === !0 && (r = function(p) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, p) : t.handleEvent(p);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = Mn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: r,
          cleanup: n
        }), w(
          this._fragmentFiber.child,
          !1,
          m0,
          e,
          r,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function m0(e, t, l, a) {
    return F(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Xt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = np(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = Mn(n.optionsOrUseCapture), w(
        this._fragmentFiber.child,
        !1,
        x0,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function x0(e, t, l, a) {
    return F(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function Mn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function ap(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function np(e, t, l, a) {
    if (e.length === 0) return -1;
    a = ap(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && ap(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Xt.prototype.dispatchEvent = function(e) {
    var t = L(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = F(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            Mn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            Mn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Xt.prototype.focus = function(e) {
    w(
      this._fragmentFiber.child,
      !0,
      ip,
      e,
      void 0,
      void 0
    );
  };
  function ip(e, t) {
    return e.tag === 6 ? !1 : (e = F(e), A0(e, t));
  }
  Xt.prototype.focusLast = function(e) {
    var t = [];
    w(
      this._fragmentFiber.child,
      !0,
      Gr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !ip(t[l], e); l--) ;
  };
  function Gr(e, t) {
    return t.push(e), !1;
  }
  Xt.prototype.blur = function() {
    var e = L(
      this._fragmentFiber
    );
    e !== null && (e = F(e), e = ki(e).activeElement, e !== null && w(
      this._fragmentFiber.child,
      !1,
      b0,
      e,
      void 0,
      void 0
    ));
  };
  function b0(e, t) {
    return e.tag === 6 ? !1 : (e = F(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Xt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), w(
      this._fragmentFiber.child,
      !1,
      y0,
      e,
      void 0,
      void 0
    );
  };
  function y0(e, t) {
    return e.tag === 6 || (e = F(e), t.observe(e)), !1;
  }
  Xt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), w(
        this._fragmentFiber.child,
        !1,
        v0,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < rl.length; l++) {
        var a = rl[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : rl[t++] = a;
      }
      rl.length = t;
    }
  };
  function v0(e, t) {
    return e.tag === 6 || (e = F(e), t.unobserve(e)), !1;
  }
  var rl = [], Yr = !1;
  function j0(e, t, l) {
    rl.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Yr || (Yr = !0, _0(function() {
      Yr = !1;
      var a = rl;
      rl = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Xt.prototype.getClientRects = function() {
    var e = [];
    return w(
      this._fragmentFiber.child,
      !1,
      S0,
      e,
      void 0,
      void 0
    ), e;
  };
  function S0(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = F(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Xt.prototype.getRootNode = function(e) {
    var t = L(
      this._fragmentFiber
    );
    return t === null ? this : F(t).getRootNode(e);
  }, Xt.prototype.compareDocumentPosition = function(e) {
    var t = L(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    w(
      this._fragmentFiber.child,
      !1,
      Gr,
      l,
      void 0,
      void 0
    );
    var a = F(t);
    if (l.length === 0) {
      if (l = a, K(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(e);
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = pe(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = F(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = F(l[0]), n = F(l[l.length - 1]);
    var i = K(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), r = n.compareDocumentPosition(e), p = s & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || p || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || z0(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function z0(e, t, l, a, n) {
    var i = ya(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        e: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              l = !0;
              break e;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      e: {
        for (i = t, t = L(t); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== t && i.alternate !== t)) {
            i = !0;
            break e;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = Te(
      l,
      i,
      Xe
    ), t === null ? t = !1 : (w(
      t,
      !0,
      Oe,
      i,
      l
    ), i = ce, ce = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = Te(
      a,
      i,
      Xe
    ), t === null ? t = !1 : (w(
      t,
      !0,
      Ge,
      i,
      a
    ), i = ce, be = ce = null, t = i !== null)), t) : !1;
  }
  function up(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Xt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(c(566));
    var t = [];
    w(
      this._fragmentFiber.child,
      !1,
      Gr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = pe(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || L(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = F(a), up(e, l);
        return;
      }
      if (a = F(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = F(n), up(n, l)) : F(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function w0(e, t) {
    return e = F(e), sp(e, t), !1;
  }
  function sp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function op(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          Mn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, r = 0; r < rl.length; r++) {
        var p = rl[r];
        (p.fragmentInstance !== t || p.observer !== i || p.instance !== e) && (rl[s++] = p);
      }
      rl.length = s, i.observe(e);
    }), sp(e, t));
  }
  function E0(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          Mn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? j0(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function qr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          qr(l), eu(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function M0(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Wn])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = ll(e.nextSibling), e === null) break;
    }
    return null;
  }
  function T0(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = ll(e.nextSibling), e === null)) return null;
    return e;
  }
  function rp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ll(e.nextSibling), e === null)) return null;
    return e;
  }
  function Vr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Zr(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function N0(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function ll(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Qr = null;
  function cp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return ll(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function dp(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function A0(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function _0(e) {
    $h(function() {
      $h(function(t) {
        return e(t);
      });
    });
  }
  function fp(e, t, l) {
    switch (t = ki(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(c(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(c(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(c(454));
        return e;
      default:
        throw Error(c(451));
    }
  }
  function hp(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Re(e, t, a, null, i0, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === hl && (e.onclick = null), eu(e);
  }
  function Xr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    eu(e);
  }
  var al = /* @__PURE__ */ new Map(), pp = /* @__PURE__ */ new Set();
  function Oi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Gl = j.d;
  j.d = {
    f: k0,
    r: O0,
    D: C0,
    C: L0,
    L: D0,
    m: U0,
    X: R0,
    S: H0,
    M: B0
  };
  function k0() {
    var e = Gl.f(), t = as();
    return e || t;
  }
  function O0(e) {
    var t = Za(e);
    t !== null && t.tag === 5 && t.type === "form" ? mf(t) : Gl.r(e);
  }
  var Tn = typeof document > "u" ? null : document;
  function gp(e, t, l) {
    var a = Tn;
    if (a && typeof t == "string" && t) {
      var n = Wt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), pp.has(n) || (pp.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), zt(t, "link", e), ft(t), a.head.appendChild(t)));
    }
  }
  function C0(e) {
    Gl.D(e), gp("dns-prefetch", e, null);
  }
  function L0(e, t) {
    Gl.C(e, t), gp("preconnect", e, t);
  }
  function D0(e, t, l) {
    Gl.L(e, t, l);
    var a = Tn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Wt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Wt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Wt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Wt(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = Nn(e);
          break;
        case "script":
          i = An(e);
      }
      if (!(al.has(i) || (e = ue(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), al.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(Ci(i)) || t === "script" && a.querySelector(Li(i))))) {
        var s = a.createElement("link");
        zt(s, "link", e), t === "style" && (s[Pi] = !0, s.onload = s.onerror = function() {
          Tc(s);
        }), ft(s), a.head.appendChild(s);
      }
    }
  }
  function U0(e, t) {
    Gl.m(e, t);
    var l = Tn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = An(e);
      }
      if (!al.has(i) && (e = ue({ rel: "modulepreload", href: e }, t), al.set(i, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Li(i)))
              return;
        }
        a = l.createElement("link"), zt(a, "link", e), ft(a), l.head.appendChild(a);
      }
    }
  }
  function H0(e, t, l) {
    Gl.S(e, t, l);
    var a = Tn;
    if (a && e) {
      var n = Qa(a).hoistableStyles, i = Nn(e);
      t = t || "default";
      var s = n.get(i);
      if (!s) {
        var r = { loading: 0, preload: null };
        if (s = a.querySelector(
          Ci(i)
        ))
          r.loading = 5;
        else {
          e = ue(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = al.get(i)) && Kr(e, l);
          var p = s = a.createElement("link");
          ft(p), zt(p, "link", e), p._p = new Promise(function(N, O) {
            p.onload = N, p.onerror = O;
          }), p.addEventListener("load", function() {
            r.loading |= 1;
          }), p.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, cs(s, t, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: r
        }, n.set(i, s);
      }
    }
  }
  function R0(e, t) {
    Gl.X(e, t);
    var l = Tn;
    if (l && e) {
      var a = Qa(l).hoistableScripts, n = An(e), i = a.get(n);
      i || (i = l.querySelector(Li(n)), i || (e = ue({ src: e, async: !0 }, t), (t = al.get(n)) && Jr(e, t), i = l.createElement("script"), ft(i), zt(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function B0(e, t) {
    Gl.M(e, t);
    var l = Tn;
    if (l && e) {
      var a = Qa(l).hoistableScripts, n = An(e), i = a.get(n);
      i || (i = l.querySelector(Li(n)), i || (e = ue({ src: e, async: !0, type: "module" }, t), (t = al.get(n)) && Jr(e, t), i = l.createElement("script"), ft(i), zt(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function mp(e, t, l, a) {
    var n = (n = ct.current) ? Oi(n) : null;
    if (!n) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Nn(l.href), t = Qa(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Nn(l.href);
          var i = Qa(
            n
          ).hoistableStyles, s = i.get(e);
          if (s || (n = n.ownerDocument || n, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, s), (i = n.querySelector(
            Ci(e)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = al.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, al.set(e, i)), G0(
            n,
            e,
            i,
            s.state
          ))), t && a === null)
            throw Error(c(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = An(l), t = Qa(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, e));
    }
  }
  function Nn(e) {
    return 'href="' + Wt(e) + '"';
  }
  function Ci(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function xp(e) {
    return ue({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function G0(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Pi] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Pi] = !0, t.onload = t.onerror = Tc.bind(null, t), zt(t, "link", l), ft(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function An(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function Li(e) {
    return "script[async]" + e;
  }
  function bp(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Wt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, ft(a), a;
          var n = ue({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ft(a), zt(a, "style", n), cs(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = Nn(l.href);
          var i = e.querySelector(
            Ci(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, ft(i), i;
          a = xp(l), (n = al.get(n)) && Kr(a, n), i = (e.ownerDocument || e).createElement("link"), ft(i);
          var s = i;
          return s._p = new Promise(function(r, p) {
            s.onload = r, s.onerror = p;
          }), zt(i, "link", a), t.state.loading |= 4, cs(i, l.precedence, e), t.instance = i;
        case "script":
          return i = An(l.src), (n = e.querySelector(
            Li(i)
          )) ? (t.instance = n, ft(n), n) : (a = l, (n = al.get(i)) && (a = ue({}, l), Jr(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), ft(n), zt(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, cs(a, l.precedence, e));
    return t.instance;
  }
  function cs(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, s = 0; s < a.length; s++) {
      var r = a[s];
      if (r.dataset.precedence === t) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Kr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Jr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var ds = null;
  function yp(e, t, l) {
    if (ds === null) {
      var a = /* @__PURE__ */ new Map(), n = ds = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = ds, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Wn] || i[bt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var r = a.get(s);
        r ? r.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function Wr(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Y0(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function vp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function jp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Sp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function zp(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Sp(t), e.suspenseyImages.push(t)), e = Z0.bind(e), t.decode().then(e, e));
  }
  function q0(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Nn(a.href), i = t.querySelector(
          Ci(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Di.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, ft(i);
          return;
        }
        i = t.ownerDocument || t, a = xp(a), (n = al.get(n)) && Kr(a, n), i = i.createElement("link"), ft(i);
        var s = i;
        s._p = new Promise(function(r, p) {
          s.onload = r, s.onerror = p;
        }), zt(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Di.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var fs = 0;
  function V0(e, t) {
    return e.stylesheets && e.count === 0 && ps(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && ps(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && fs === 0 && (fs = 62500 * s0());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ps(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > fs ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function wp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ps(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Di() {
    this.count--, wp(this);
  }
  function Z0() {
    this.imgCount--, wp(this);
  }
  var hs = null;
  function ps(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, hs = /* @__PURE__ */ new Map(), t.forEach(Q0, e), hs = null, Di.call(e));
  }
  function Q0(e, t) {
    if (!(t.state.loading & 4)) {
      var l = hs.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), hs.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = t.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || a, i === a && l.set(null, n), l.set(s, n), this.count++, a = Di.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var _n = {
    $$typeof: qe,
    Provider: null,
    Consumer: null,
    _currentValue: z,
    _currentValue2: z,
    _threadCount: 0
  };
  function X0(e, t, l, a, n, i, s, r, p) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ns(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ns(0), this.hiddenUpdates = Ns(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ep(e, t, l, a, n, i, s, r, p, N, O, U) {
    return e = new X0(
      e,
      t,
      l,
      s,
      p,
      N,
      O,
      U,
      r
    ), t = 1, i === !0 && (t |= 24), i = Lt(3, null, null, t), e.current = i, i.stateNode = e, t = ro(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, po(i), e;
  }
  function Mp(e) {
    return e ? (e = tn, e) : tn;
  }
  function Tp(e, t, l, a, n, i) {
    n = Mp(n), a.context === null ? a.context = n : a.pendingContext = n, a = Il(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = $l(e, a, t), l !== null && (Rt(l, e, t), fi(l, e, t));
  }
  function Np(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Ir(e, t) {
    Np(e, t), (e = e.alternate) && Np(e, t);
  }
  function Ap(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = za(e, 67108864);
      t !== null && Rt(t, e, 67108864), Ir(e, 67108864);
    }
  }
  function _p(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qt();
      t = As(t);
      var l = za(e, t);
      l !== null && Rt(l, e, t), Ir(e, t);
    }
  }
  var kn = !0;
  function K0(e, t, l, a) {
    var n = X.T;
    X.T = null;
    var i = j.p;
    try {
      j.p = 2, $r(e, t, l, a);
    } finally {
      j.p = i, X.T = n;
    }
  }
  function J0(e, t, l, a) {
    var n = X.T;
    X.T = null;
    var i = j.p;
    try {
      j.p = 8, $r(e, t, l, a);
    } finally {
      j.p = i, X.T = n;
    }
  }
  function $r(e, t, l, a) {
    if (kn) {
      var n = Fr(a);
      if (n === null)
        Or(
          e,
          t,
          a,
          gs,
          l
        ), Op(e, a);
      else if (I0(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Op(e, a), t & 4 && -1 < W0.indexOf(e)) {
        for (; n !== null; ) {
          var i = Za(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = ba(i.pendingLanes);
                  if (s !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; s; ) {
                      var p = 1 << 31 - q(s);
                      r.entanglements[1] |= p, s &= ~p;
                    }
                    zl(i), (Ce & 6) === 0 && (es = Mt() + 500, Ni(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = za(i, 2), r !== null && Rt(r, i, 2), as(), Ir(i, 2);
            }
          if (i = Fr(a), i === null && Or(
            e,
            t,
            a,
            gs,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        Or(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Fr(e) {
    return e = Us(e), Pr(e);
  }
  var gs = null;
  function Pr(e) {
    if (gs = null, e = ya(e), e !== null) {
      var t = g(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = y(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = b(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return gs = e, null;
  }
  function kp(e) {
    switch (e) {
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
        switch (Xi()) {
          case Zn:
            return 2;
          case Qn:
            return 8;
          case xa:
          case Ki:
            return 32;
          case Xn:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ec = !1, ra = null, ca = null, da = null, Ui = /* @__PURE__ */ new Map(), Hi = /* @__PURE__ */ new Map(), fa = [], W0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Op(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ra = null;
        break;
      case "dragenter":
      case "dragleave":
        ca = null;
        break;
      case "mouseover":
      case "mouseout":
        da = null;
        break;
      case "pointerover":
      case "pointerout":
        Ui.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Hi.delete(t.pointerId);
    }
  }
  function Ri(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = Za(t), t !== null && Ap(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function I0(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return ra = Ri(
          ra,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return ca = Ri(
          ca,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return da = Ri(
          da,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return Ui.set(
          i,
          Ri(
            Ui.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, Hi.set(
          i,
          Ri(
            Hi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Cp(e) {
    var t = ya(e.target);
    if (t !== null) {
      var l = g(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = y(l), t !== null) {
            e.blockedOn = t, wc(e.priority, function() {
              _p(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = b(l), t !== null) {
            e.blockedOn = t, wc(e.priority, function() {
              _p(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ms(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Fr(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Ds = a, l.target.dispatchEvent(a), Ds = null;
      } else
        return t = Za(l), t !== null && Ap(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Lp(e, t, l) {
    ms(e) && l.delete(t);
  }
  function $0() {
    ec = !1, ra !== null && ms(ra) && (ra = null), ca !== null && ms(ca) && (ca = null), da !== null && ms(da) && (da = null), Ui.forEach(Lp), Hi.forEach(Lp);
  }
  function xs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ec || (ec = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      $0
    )));
  }
  var bs = null;
  function Dp(e) {
    bs !== e && (bs = e, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        bs === e && (bs = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Pr(a || l) === null)
              continue;
            break;
          }
          var i = Za(l);
          i !== null && (e.splice(t, 3), t -= 3, Do(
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
  function On(e) {
    function t(p) {
      return xs(p, e);
    }
    ra !== null && xs(ra, e), ca !== null && xs(ca, e), da !== null && xs(da, e), Ui.forEach(t), Hi.forEach(t);
    for (var l = 0; l < fa.length; l++) {
      var a = fa[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < fa.length && (l = fa[0], l.blockedOn === null); )
      Cp(l), l.blockedOn === null && fa.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[Ct] || null;
        if (typeof i == "function")
          s || Dp(l);
        else if (s) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[Ct] || null)
              r = s.formAction;
            else if (Pr(n) !== null) continue;
          } else r = s.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), Dp(l);
        }
      }
  }
  function Up() {
    function e(i) {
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
    function t() {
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
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function tc(e) {
    this._internalRoot = e;
  }
  ys.prototype.render = tc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var l = t.current, a = Qt();
    Tp(l, a, e, t, null, null);
  }, ys.prototype.unmount = tc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Tp(e.current, 2, null, e, null, null), as(), t[Va] = null;
    }
  };
  function ys(e) {
    this._internalRoot = e;
  }
  ys.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = zc();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < fa.length && t !== 0 && t < fa[l].priority; l++) ;
      fa.splice(l, 0, e), l === 0 && Cp(e);
    }
  };
  var Hp = h.version;
  if (Hp !== "19.3.1")
    throw Error(
      c(
        527,
        Hp,
        "19.3.1"
      )
    );
  j.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = R(t), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var F0 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: X,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var vs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!vs.isDisabled && vs.supportsFiber)
      try {
        d = vs.inject(
          F0
        ), m = vs;
      } catch {
      }
  }
  return Gi.createRoot = function(e, t) {
    if (!f(e)) throw Error(c(299));
    var l = !1, a = "", n = Mf, i = Tf, s = Nf;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = Ep(
      e,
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
      Up
    ), e[Va] = t.current, kr(e), new tc(t);
  }, Gi.hydrateRoot = function(e, t, l) {
    if (!f(e)) throw Error(c(299));
    var a = !1, n = "", i = Mf, s = Tf, r = Nf, p = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (p = l.formState)), t = Ep(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      p,
      i,
      s,
      r,
      Up
    ), t.context = Mp(null), l = t.current, a = Qt(), a = As(a), n = Il(a), n.callback = null, $l(l, n, a), l = a, t.current.lanes = l, Jn(t, l), zl(t), e[Va] = t.current, kr(e), new ys(t);
  }, Gi.version = "19.3.1", Gi;
}
var Kp;
function dm() {
  if (Kp) return nc.exports;
  Kp = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (h) {
        console.error(h);
      }
  }
  return o(), nc.exports = cm(), nc.exports;
}
var fm = dm();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hm = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), a1 = (...o) => o.filter((h, x, c) => !!h && h.trim() !== "" && c.indexOf(h) === x).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var pm = {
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
const gm = ke.forwardRef(
  ({
    color: o = "currentColor",
    size: h = 24,
    strokeWidth: x = 2,
    absoluteStrokeWidth: c,
    className: f = "",
    children: g,
    iconNode: y,
    ...b
  }, E) => ke.createElement(
    "svg",
    {
      ref: E,
      ...pm,
      width: h,
      height: h,
      stroke: o,
      strokeWidth: c ? Number(x) * 24 / Number(h) : x,
      className: a1("lucide", f),
      ...b
    },
    [
      ...y.map(([R, C]) => ke.createElement(R, C)),
      ...Array.isArray(g) ? g : [g]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nt = (o, h) => {
  const x = ke.forwardRef(
    ({ className: c, ...f }, g) => ke.createElement(gm, {
      ref: g,
      iconNode: h,
      className: a1(`lucide-${hm(o)}`, c),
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
const mm = Nt("Activity", [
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
const xm = Nt("BatteryCharging", [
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
const bm = Nt("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const n1 = Nt("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ym = Nt("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jp = Nt("GitBranch", [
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
const vm = Nt("House", [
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
const jm = Nt("LayoutGrid", [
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
const Sm = Nt("PanelLeft", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zm = Nt("Pencil", [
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
const wm = Nt("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Em = Nt("Sun", [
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
const i1 = Nt("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mm = Nt("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gc = Nt("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mc = Nt("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), zs = (o, h) => {
  var c, f;
  const x = (c = o == null ? void 0 : o.states) == null ? void 0 : c[h];
  return !x || ["unavailable", "unknown"].includes(x.state) ? "–" : x.state + ((f = x.attributes) != null && f.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "");
};
function Tm({ data: o, unit: h }) {
  const x = o.map((C) => ({ t: Date.parse(C.last_changed || C.last_updated || ""), v: Number(C.state) })).filter((C) => Number.isFinite(C.t) && Number.isFinite(C.v));
  if (x.length < 2) return /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let c = Math.min(...x.map((C) => C.v)), f = Math.max(...x.map((C) => C.v));
  c === f && (c -= 1, f += 1);
  const g = x[0].t, y = x[x.length - 1].t, b = (C) => 34 + (C - g) / Math.max(1, y - g) * 462, E = (C) => 162 - (C - c) / (f - c) * 139, R = x.map((C) => `${b(C.t)},${E(C.v)}`).join(" ");
  return /* @__PURE__ */ u.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ u.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((C) => /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("line", { x1: "34", y1: 23 + C * 46.3, x2: "496", y2: 23 + C * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ u.jsx("text", { x: "29", y: 27 + C * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (f - (f - c) * C / 3).toFixed(1) })
    ] }, C)),
    /* @__PURE__ */ u.jsx("polygon", { points: `34,162 ${R} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ u.jsx("polyline", { points: R, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(g).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(y).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: h })
  ] }) });
}
function Nm({ sensor: o, hass: h, onClose: x }) {
  var K, pe, me, F;
  const [c, f] = Le.useState(24), [g, y] = Le.useState([]), [b, E] = Le.useState(!1), [R, C] = Le.useState(""), w = (K = h == null ? void 0 : h.states) == null ? void 0 : K[o.entityId], L = ((pe = w == null ? void 0 : w.attributes) == null ? void 0 : pe.unit_of_measurement) || "";
  return Le.useEffect(() => {
    let ce = !1;
    return (async () => {
      if (y([]), C(""), !o.entityId) {
        C("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(h != null && h.callApi)) {
        C("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      E(!0);
      try {
        const Oe = /* @__PURE__ */ new Date(), Ge = new Date(Oe.getTime() - c * 36e5), Xe = "history/period/" + encodeURIComponent(Ge.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o.entityId) + "&end_time=" + encodeURIComponent(Oe.toISOString()) + "&minimal_response&no_attributes", Te = await h.callApi("GET", Xe);
        ce || y(Array.isArray(Te == null ? void 0 : Te[0]) ? Te[0] : []);
      } catch (Oe) {
        ce || C("Historie konnte nicht geladen werden: " + (Oe instanceof Error ? Oe.message : "HA Recorder prüfen"));
      } finally {
        ce || E(!1);
      }
    })(), () => {
      ce = !0;
    };
  }, [o.entityId, c, h == null ? void 0 : h.callApi]), /* @__PURE__ */ u.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (ce) => {
    ce.target === ce.currentTarget && x();
  }, children: /* @__PURE__ */ u.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + o.label, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ u.jsx("h3", { children: o.label || ((me = w == null ? void 0 : w.attributes) == null ? void 0 : me.friendly_name) || o.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: x, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(gc, { size: 19 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ u.jsx("strong", { children: zs(h, o.entityId) })
      ] }),
      /* @__PURE__ */ u.jsx(ym, { size: 33 })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(mm, { size: 14 }),
        " ",
        ((F = w == null ? void 0 : w.attributes) == null ? void 0 : F.friendly_name) || o.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(n1, { size: 14 }),
        " ",
        w != null && w.last_changed ? new Date(w.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        /* @__PURE__ */ u.jsx(Mm, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ u.jsx("div", { children: [6, 24, 168].map((ce) => /* @__PURE__ */ u.jsx("button", { type: "button", className: c === ce ? "active" : "", onClick: () => f(ce), children: ce === 168 ? "7 Tage" : ce + " h" }, ce)) })
    ] }),
    b ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : R ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: R }) : /* @__PURE__ */ u.jsx(Tm, { data: g, unit: L }),
    /* @__PURE__ */ u.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const pa = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, Ln = (o, h, x) => o + (h - o) * x, js = (o, h) => {
  const x = { x: Ln(pa.tl.x, pa.tr.x, o), y: Ln(pa.tl.y, pa.tr.y, o) }, c = { x: Ln(pa.bl.x, pa.br.x, o), y: Ln(pa.bl.y, pa.br.y, o) };
  return { x: Ln(x.x, c.x, h), y: Ln(x.y, c.y, h) };
}, Wp = (o) => o.map((h) => h.x.toFixed(2) + "," + h.y.toFixed(2)).join(" "), Ip = (o) => Math.max(0, Math.min(1, o));
function cl({ x: o, y: h, w: x = 20, h: c = 28, side: f = !1, lit: g = !0 }) {
  const y = f ? [[o, h], [o + x, h - 8], [o + x, h + c - 8], [o, h + c]] : [[o, h], [o + x, h + 5], [o + x, h + c + 5], [o, h + c]];
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("polygon", { points: y.map((b) => b.join(",")).join(" "), fill: g ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("polygon", { points: y.map((b) => b.join(",")).join(" "), fill: "#f3bd75", opacity: g ? ".15" : "0" }),
    f ? /* @__PURE__ */ u.jsx("path", { d: `M${o + x / 2} ${h - 4}v${c}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ u.jsx("path", { d: `M${o + x / 2} ${h + 2}v${c}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: f ? `M${o + 2} ${h + c - 2}l${x - 4} -7` : `M${o + 2} ${h + c - 2}l${x - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function Am({ a: o }) {
  const h = o.cols || 4, x = o.rows || 2, c = Ip(o.x / 100) * 0.7 + 0.08, f = Ip(o.y / 100) * 0.55 + 0.09, g = Math.min(h * 0.044, 0.96 - c), y = Math.min(x * 0.1, 0.97 - f), b = (R, C, w, L) => [js(R, C), js(R + w, C), js(R + w, C + L), js(R, C + L)], E = b(c, f, g, y);
  return /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("polygon", { points: Wp(E), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: h * x }, (R, C) => {
      const w = C % h, L = Math.floor(C / h), K = b(c + w * g / h, f + L * y / x, g / h, y / x);
      return /* @__PURE__ */ u.jsx("polygon", { points: Wp(K), fill: (L + w) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, C);
    }),
    /* @__PURE__ */ u.jsx("path", { d: `M${E[0].x} ${E[0].y}L${E[1].x} ${E[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function _m({ device: o }) {
  const x = (o.houseAddons || []).filter((L) => L.enabled !== !1).filter((L) => L.kind === "pv"), c = "es-house-" + o.id.replace(/[^\w-]/g, ""), [f, g] = Le.useState(() => (/* @__PURE__ */ new Date()).getHours());
  Le.useEffect(() => {
    const L = window.setInterval(() => g((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(L);
  }, []);
  const y = o.houseImages, b = (y == null ? void 0 : y.mode) || "auto", E = (y == null ? void 0 : y.nightFrom) ?? 19, R = (y == null ? void 0 : y.dayFrom) ?? 7, C = E > R ? f >= E || f < R : f >= E && f < R, w = b === "day" ? (y == null ? void 0 : y.day) || (y == null ? void 0 : y.night) : b === "night" || C ? (y == null ? void 0 : y.night) || (y == null ? void 0 : y.day) : (y == null ? void 0 : y.day) || (y == null ? void 0 : y.night);
  return w ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("filter", { id: c + "-edgeblur", x: "-40", y: "-40", width: "560", height: "360", filterUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "13" }) }),
      /* @__PURE__ */ u.jsx("mask", { id: c + "-mask", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "480", height: "280", children: /* @__PURE__ */ u.jsx("rect", { x: "17", y: "16", width: "446", height: "248", rx: "26", fill: "#ffffff", filter: "url(#" + c + "-edgeblur)" }) })
    ] }),
    /* @__PURE__ */ u.jsx("image", { href: w, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + c + "-mask)" })
  ] }) : /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 370 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsxs("linearGradient", { id: c + "-wall", x1: "0", y1: "0", x2: ".35", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#bb7762" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#8c5148" })
      ] }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: c + "-roof", x1: "0", y1: "0", x2: ".45", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#4a6474" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".62", stopColor: "#344c5c" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#263c4b" })
      ] }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: c + "-ground", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#253d48", stopOpacity: ".88" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#1a303d", stopOpacity: ".2" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("path", { d: "M15 197L236 256L357 220L144 164Z", fill: "url(#" + c + "-ground)", stroke: "#3b5560", strokeWidth: ".8", opacity: ".75" }),
    /* @__PURE__ */ u.jsx("path", { d: "M39 218L239 267L351 226", fill: "none", stroke: "#85a6a4", strokeOpacity: ".12", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 135L245 187L245 250L36 199Z", fill: "url(#" + c + "-wall)", stroke: "#d09b80", strokeWidth: "1.25" }),
    /* @__PURE__ */ u.jsx("path", { d: "M245 187L348 143L348 215L245 250Z", fill: "#9c6054", stroke: "#d09b80", strokeWidth: "1.25" }),
    Array.from({ length: 10 }, (L, K) => /* @__PURE__ */ u.jsx("path", { d: `M36 ${142 + K * 5.7}L245 ${194 + K * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, K)),
    Array.from({ length: 8 }, (L, K) => /* @__PURE__ */ u.jsx("path", { d: `M245 ${191 + K * 7.1}L348 ${147 + K * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, K)),
    /* @__PURE__ */ u.jsx("polygon", { points: "29,137 96,46 299,97 244,188", fill: "url(#" + c + "-roof)", stroke: "#8599a4", strokeWidth: "1.5", strokeLinejoin: "round" }),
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
      /* @__PURE__ */ u.jsx(cl, { x: 98, y: 104, w: 13, h: 20 }),
      /* @__PURE__ */ u.jsx(cl, { x: 112, y: 108, w: 11, h: 19 })
    ] }),
    /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M179 145L179 111L201 96L222 119L222 156Z", fill: "#334a59", stroke: "#8da2aa", strokeWidth: "1.2" }),
      /* @__PURE__ */ u.jsx("path", { d: "M175 114L200 91L226 115L221 121L201 101L180 119Z", fill: "#576f79", stroke: "#a4b9bf", strokeWidth: "1.2" }),
      /* @__PURE__ */ u.jsx(cl, { x: 184, y: 120, w: 16, h: 22 }),
      /* @__PURE__ */ u.jsx(cl, { x: 202, y: 125, w: 14, h: 22 })
    ] }),
    /* @__PURE__ */ u.jsx("polygon", { points: "145,111 157,100 168,103 156,116", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx("polygon", { points: "158,115 170,104 180,107 168,119", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx(cl, { x: 54, y: 156, w: 21, h: 28 }),
    /* @__PURE__ */ u.jsx(cl, { x: 84, y: 164, w: 20, h: 28 }),
    /* @__PURE__ */ u.jsx(cl, { x: 132, y: 176, w: 21, h: 30 }),
    /* @__PURE__ */ u.jsx(cl, { x: 186, y: 189, w: 21, h: 30 }),
    /* @__PURE__ */ u.jsx("path", { d: "M159 182L175 187V232L159 228Z", fill: "#243845", stroke: "#dcab8b", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M160 182Q168 178 175 187", stroke: "#d7a07b", strokeWidth: "1.3", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "171", cy: "209", r: "1.6", fill: "#eacb9b" }),
    /* @__PURE__ */ u.jsx(cl, { x: 260, y: 191, w: 20, h: 29, side: !0 }),
    /* @__PURE__ */ u.jsx(cl, { x: 310, y: 170, w: 18, h: 29, side: !0 }),
    /* @__PURE__ */ u.jsx(cl, { x: 292, y: 123, w: 12, h: 19, side: !0, lit: !1 }),
    /* @__PURE__ */ u.jsx("polygon", { points: "27,174 81,157 115,171 61,190", fill: "#537b85", fillOpacity: ".38", stroke: "#7e9ba2", strokeWidth: "1" }),
    /* @__PURE__ */ u.jsx("path", { d: "M27 174V220M61 190V229M115 171V211", stroke: "#879a9d", strokeWidth: "2", opacity: ".85" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 168L81 183M63 162L99 176", stroke: "#a3bdbe", strokeOpacity: ".35" }),
    x.map((L) => /* @__PURE__ */ u.jsx(Am, { a: L }, L.id)),
    /* @__PURE__ */ u.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function u1({ type: o }) {
  return /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-11) skewY(10)", children: /* @__PURE__ */ u.jsx(km, { type: o }) });
}
function km({ type: o }) {
  const h = "#b58068", x = "#8ba4b5", c = "#5c7484", f = (b) => /* @__PURE__ */ u.jsx("g", { fill: "none", stroke: "#9bb6c3", strokeWidth: "1.1", strokeLinejoin: "round", opacity: ".8", "data-kind": b }), g = /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "70", cy: "104", rx: "49", ry: "10", fill: "#060e1a", opacity: ".26" }),
    /* @__PURE__ */ u.jsx("path", { d: "M22 96L69 76L115 96L68 116Z", fill: "#263e4d", opacity: ".37" })
  ] }), y = (b, E, R = !1) => /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: R ? "M38 31L60 18H107L86 31Z" : "M30 43L53 30H111L88 43Z", fill: "#8ca1ae", stroke: "#b6c8c9", strokeWidth: "1" }),
    /* @__PURE__ */ u.jsx("path", { d: R ? "M86 31L107 18V89L86 102Z" : "M88 43L111 30V93L88 106Z", fill: "#2a4454", stroke: "#6b8495", strokeWidth: "1.2" }),
    /* @__PURE__ */ u.jsx("path", { d: R ? "M38 31H86V102H38Z" : "M30 43H88V106H30Z", fill: b, stroke: x, strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("path", { d: R ? "M42 37H82" : "M35 48H83", stroke: "#d8e2dc", opacity: ".35", strokeWidth: "1.6" }),
    E
  ] });
  if (o === "stromnetz") return /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M64 101L73 11L80 101Z", fill: "#5b7282", stroke: "#9eafba", strokeWidth: "1.7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M70 25L36 42L109 43L80 25Z", fill: "#526b79", stroke: "#a9bac0", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("path", { d: "M70 43L30 58L114 59L80 43Z", fill: "#546d7c", stroke: "#9fbbc5", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M42 44L42 52M102 44L102 52M38 60L38 68M106 60L106 68", stroke: "#ccdad7", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M15 38L42 43M103 43L132 39M9 55L38 59M107 59L137 53", stroke: "#829ba9", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M74 14L64 101M77 26L65 86M66 31L82 81M64 101L80 101", stroke: "#cfdddf", opacity: ".58" })
  ] });
  if (o === "pv_anlage" || o === "solarthermie") return /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M36 94V75M105 85V68M69 94V81", stroke: c, strokeWidth: "4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M22 62L90 32L119 62L51 94Z", fill: "#162a3b", stroke: "#91b4ca", strokeWidth: "2.2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M25 61L90 34L116 62L51 90Z", fill: o === "solarthermie" ? "#386977" : "#24475e" }),
    /* @__PURE__ */ u.jsx("path", { d: "M47 52L74 79M69 43L96 71M91 35L114 61M31 70L100 41M41 83L110 52", stroke: "#a0bed1", strokeWidth: "1", opacity: ".85" }),
    /* @__PURE__ */ u.jsx("path", { d: "M27 61L89 36", stroke: "#c3d5d9", strokeWidth: "1.3" })
  ] });
  if (o === "windkraftanlage") return /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M66 98L71 32H81L85 98Z", fill: "#788e9d", stroke: "#d3dfe2", strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("path", { d: "M76 37L89 37L92 43H77Z", fill: "#bed0d4", stroke: "#6b8795" }),
    /* @__PURE__ */ u.jsxs("g", { transform: "translate(78 39)", fill: "#b9c9cf", stroke: "#728b9a", strokeWidth: "1", children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-3 -5L-9 -34Q-3 -44 3 -32L3 0Z" }),
      /* @__PURE__ */ u.jsx("path", { d: "M4 -2L32 10Q38 22 24 16L0 5Z" }),
      /* @__PURE__ */ u.jsx("path", { d: "M0 5L-26 24Q-40 20 -29 10L0 -3Z" }),
      /* @__PURE__ */ u.jsx("circle", { r: "5", fill: "#dbe5e8" })
    ] })
  ] });
  if (o === "wasserkraftanlage") return /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M16 79L54 61L111 85L72 104Z", fill: "#275b76", stroke: "#6c9aaf" }),
    /* @__PURE__ */ u.jsx("path", { d: "M29 51L53 40L70 48L47 62Z", fill: "#93a7ae" }),
    /* @__PURE__ */ u.jsx("path", { d: "M29 51L47 62V88L29 78Z", fill: "#466479", stroke: "#a3b8c2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M47 62L70 48V74L47 88Z", fill: "#253e52", stroke: "#768c9e" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "87", cy: "69", r: "22", fill: "#3c596a", stroke: "#acbdc4", strokeWidth: "3" }),
    Array.from({ length: 8 }, (b, E) => /* @__PURE__ */ u.jsx("path", { d: "M87 61L93 44L101 50L92 68Z", fill: "#a2c2cb", stroke: "#446679", strokeWidth: ".8", transform: `rotate(${E * 45} 87 69)` }, E)),
    /* @__PURE__ */ u.jsx("circle", { cx: "87", cy: "69", r: "7", fill: "#d2e0e0" }),
    /* @__PURE__ */ u.jsx("path", { d: "M25 92Q68 77 119 95", stroke: "#4ab7d0", strokeWidth: "2", fill: "none", opacity: ".55" })
  ] });
  if (o === "wassertank") return /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M34 34L41 27L103 27L110 34V85Q110 103 72 105Q34 103 34 85Z", fill: "#3b6877", stroke: "#b2c5c6", strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 39Q72 55 107 39V85Q104 99 72 101Q40 99 37 85Z", fill: "#396e81" }),
    /* @__PURE__ */ u.jsx("path", { d: "M38 69Q72 81 107 69", fill: "none", stroke: "#7bd3de", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M38 71Q72 84 107 71V85Q102 98 72 100Q40 97 38 85Z", fill: "#2c88a5", fillOpacity: ".52" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "72", cy: "34", rx: "38", ry: "11", fill: "#708e98", stroke: "#c1d3d2", strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "72", cy: "34", rx: "30", ry: "7", fill: "#364f61", stroke: "#88a9b5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx("path", { d: "M101 68H119V83H129", fill: "none", stroke: "#9ab4bf", strokeWidth: "5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M48 53V88", stroke: "#c4d9d4", opacity: ".38", strokeWidth: "3" }),
    /* @__PURE__ */ u.jsx("rect", { x: "59", y: "46", width: "26", height: "32", rx: "3", fill: "#163448", fillOpacity: ".5", stroke: "#a1bac3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M65 70V55L71 60L75 53L79 59V70Z", fill: "#74d2e6" })
  ] });
  if (o === "waermepumpe") return y("#7d949e", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "36", y: "49", width: "45", height: "49", rx: "3", fill: "#354d5e", stroke: "#a1bbc4", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "72", r: "19", fill: "#172f40", stroke: "#a4bdc4", strokeWidth: "2.5" }),
    Array.from({ length: 5 }, (b, E) => /* @__PURE__ */ u.jsx("path", { d: "M58 67Q66 49 73 60L60 75Z", fill: "#91afbb", transform: `rotate(${E * 72} 58 72)` }, E)),
    /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "72", r: "4", fill: "#d2e1e3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M94 61L103 57M94 67L103 63M94 73L103 69", stroke: "#718e9d" })
  ] }));
  if (o === "batteriespeicher") return y("#536b79", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "39", y: "51", width: "39", height: "43", rx: "4", fill: "#243f4e", stroke: "#8aa7b0", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 79V64H72V79Z", fill: "#68b49f", fillOpacity: ".22", stroke: "#79cbbb" }),
    /* @__PURE__ */ u.jsx("path", { d: "M49 73H65M59 68L65 73L59 78", stroke: "#9ee6bf", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "79", cy: "95", r: "3", fill: "#8cdbc0" })
  ] }), !0);
  if (o === "wechselrichter") return y("#647f89", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "51", width: "42", height: "30", rx: "3", fill: "#1e3949", stroke: "#8da9b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M42 70C49 56 56 80 63 68S75 62 77 66", fill: "none", stroke: "#78d8bf", strokeWidth: "2.6" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "54", cy: "91", r: "3", fill: "#83d3b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M68 90H78", stroke: "#b0c5ca" })
  ] }));
  if (o === "stromzaehler") return y("#6a8191", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "41", y: "48", width: "36", height: "43", rx: "3", fill: "#253c4c", stroke: "#a2b9c3" }),
    /* @__PURE__ */ u.jsx("rect", { x: "45", y: "54", width: "28", height: "16", rx: "2", fill: "#85b5b4", opacity: ".8" }),
    /* @__PURE__ */ u.jsx("text", { x: "59", y: "65", fontSize: "8", textAnchor: "middle", fill: "#142e3a", fontWeight: "700", children: "kWh" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "49", cy: "82", r: "3", fill: "#9ad7c0" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "69", cy: "82", r: "3", fill: "#a2b7c8" })
  ] }));
  if (o === "wallbox") return /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M48 33L61 24L91 24L79 33Z", fill: "#91a8b1" }),
    /* @__PURE__ */ u.jsx("path", { d: "M79 33L91 24V91L79 100Z", fill: "#263f51" }),
    /* @__PURE__ */ u.jsx("rect", { x: "48", y: "33", width: "31", height: "67", rx: "5", fill: "#54707e", stroke: "#9ebbc3", strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("rect", { x: "54", y: "43", width: "19", height: "25", rx: "4", fill: "#263d4c" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "64", cy: "53", r: "7", fill: "#76c4aa", opacity: ".85" }),
    /* @__PURE__ */ u.jsx("path", { d: "M81 63Q103 61 95 92L103 96", stroke: "#25343c", strokeWidth: "4", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M60 81H68", stroke: "#cee1d6", strokeWidth: "2" })
  ] });
  if (o === "verbraucher") return y("#516c7d", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "53", width: "41", height: "31", rx: "3", fill: "#2e4657", stroke: "#9fbdc4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 74L53 62L62 71L71 59", stroke: "#f3c58b", strokeWidth: "2.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 90H75", stroke: "#c3d4d7", opacity: ".6" })
  ] }));
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(o)) {
    const b = o === "pelletheizung" ? "#eac07e" : o === "holzvergaser" ? "#efa46e" : o === "gasheizung" ? "#89cde4" : "#e7b37b";
    return y("#566e7b", /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "36", y: "53", width: "36", height: "43", rx: "3", fill: "#25394b", stroke: "#9eb4bd", strokeWidth: "1.4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M54 91Q36 78 52 62Q49 75 60 72Q73 83 54 91Z", fill: b }),
      /* @__PURE__ */ u.jsx("path", { d: "M74 60H85M74 68H85M74 76H85", stroke: "#8ca4b0", strokeWidth: "2" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "80", cy: "92", r: "3", fill: "#83cfae" }),
      o === "pelletheizung" && /* @__PURE__ */ u.jsx("path", { d: "M92 26V9H102V31", stroke: "#7c909c", strokeWidth: "4", fill: "none" })
    ] }));
  }
  return o === "heizstab" ? /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M42 69L64 56L94 72L72 84Z", fill: "#516879" }),
    /* @__PURE__ */ u.jsx("path", { d: "M48 56V88M61 49V81M74 54V87", stroke: "#b2c9ca", strokeWidth: "6", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 58L57 49L79 60L67 70Z", fill: "#dbb58a", stroke: "#e5cda9" }),
    /* @__PURE__ */ u.jsx("path", { d: "M48 77L71 89", stroke: "#ebbf8a", strokeWidth: "3" })
  ] }) : o === "pumpe" ? /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M24 64H52V79H24M89 64H116V79H89", fill: "#668ba0", stroke: "#a9c1cb", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M46 63L56 52H82L93 63V83L81 96H55L46 83Z", fill: "#3f6977", stroke: "#a5bec7", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "67", cy: "74", r: "23", fill: "#254353", stroke: "#90b5c5", strokeWidth: "3" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "67", cy: "74", r: "16", fill: "#416d7b" }),
    /* @__PURE__ */ u.jsx("path", { d: "M61 64L79 74L61 84Z", fill: "#d3e2e3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M53 54L62 46H81L75 53", fill: "#a2bac5", stroke: "#d5ddde" })
  ] }) : ["mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(o) ? /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M17 72H116", stroke: "#607f90", strokeWidth: "13" }),
    /* @__PURE__ */ u.jsx("path", { d: "M17 69H116", stroke: "#b1c6cd", strokeWidth: "4", opacity: ".8" }),
    o === "t_stueck" ? /* @__PURE__ */ u.jsx("path", { d: "M67 70V39", stroke: "#94afbb", strokeWidth: "13" }) : o === "waermemengenzaehler" ? /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M49 61L63 47H93L79 61V91L49 91Z", fill: "#486577", stroke: "#a2bbc3" }),
      /* @__PURE__ */ u.jsx("rect", { x: "55", y: "63", width: "18", height: "13", rx: "2", fill: "#7cc6bc" }),
      /* @__PURE__ */ u.jsx("text", { x: "64", y: "73", fontSize: "6", textAnchor: "middle", fill: "#173340", children: "m³" })
    ] }) : /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M49 60L67 47L85 60V83L67 97L49 83Z", fill: "#526f7b", stroke: "#a9c2c7", strokeWidth: "2" }),
      /* @__PURE__ */ u.jsx("path", { d: o === "mischventil" ? "M59 62L76 81M76 62L59 81" : "M58 72H77", stroke: "#d7e2e1", strokeWidth: "4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M67 49V31", stroke: "#9bb6c0", strokeWidth: "6" }),
      /* @__PURE__ */ u.jsx("path", { d: "M52 31H82", stroke: "#b3cbd0", strokeWidth: "5", strokeLinecap: "round" })
    ] })
  ] }) : o === "waermetauscher" ? /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M34 56L57 42H107L84 56Z", fill: "#9bb0b8" }),
    /* @__PURE__ */ u.jsx("path", { d: "M84 56L107 42V93L84 105Z", fill: "#29465a" }),
    Array.from({ length: 7 }, (b, E) => /* @__PURE__ */ u.jsx("path", { d: `M${35 + E * 7} 58v45l5 -3V55`, fill: "#537b8c", stroke: "#c4d0d1", strokeWidth: "1.4" }, E)),
    /* @__PURE__ */ u.jsx("path", { d: "M16 71H36M97 86H122", stroke: "#e9a381", strokeWidth: "5" })
  ] }) : o === "heizkreis" ? /* @__PURE__ */ u.jsxs("g", { children: [
    g,
    /* @__PURE__ */ u.jsx("path", { d: "M27 71L72 49L112 70L68 94Z", fill: "#3b596c", stroke: "#8ca7b4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 68L72 53L104 70L68 87Z", fill: "none", stroke: "#e9a17f", strokeWidth: "3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 68L69 80L90 71L60 60L47 64L77 75", stroke: "#f1c098", fill: "none", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "32", cy: "68", r: "4", fill: "#e69a72" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "105", cy: "71", r: "4", fill: "#77bce7" })
  ] }) : o === "temperatursensor" || o === "messwertanzeige" || o === "statusanzeige" || o === "diagramm" || o === "textfeld" ? y("#4c6676", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "51", width: "41", height: "37", rx: "5", fill: "#233d4d", stroke: "#a3bcc3" }),
    o === "diagramm" ? /* @__PURE__ */ u.jsx("path", { d: "M44 76L50 71L57 78L66 59L74 65", stroke: "#7ed8be", strokeWidth: "2.6", fill: "none" }) : o === "textfeld" ? /* @__PURE__ */ u.jsx("path", { d: "M45 60H72M45 67H65M45 74H70", stroke: "#c9d6d8", strokeWidth: "2.4" }) : o === "statusanzeige" ? /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "68", r: "8", fill: "#7acdab" }) : o === "temperatursensor" ? /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M57 58V75", stroke: "#dbad8c", strokeWidth: "6", strokeLinecap: "round" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "57", cy: "77", r: "6", fill: "#eca276" })
    ] }) : /* @__PURE__ */ u.jsx("text", { x: "58", y: "76", fontSize: "13", textAnchor: "middle", fill: "#9be5ca", fontWeight: "700", children: "42" })
  ] })) : o === "solarthermie" ? f("solarthermie") : y("#556d7b", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("circle", { cx: "59", cy: "73", r: "17", fill: "#2f5468", stroke: "#a4c4ca" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "59", cy: "73", r: "6", fill: h })
  ] }));
}
function ws({ device: o }) {
  const { width: h, height: x, type: c } = o;
  return c === "wohnhaus" ? /* @__PURE__ */ u.jsx(_m, { device: o }) : c === "gebaude" ? /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: h - 4, height: x - 4, rx: "13", fill: "#294158", fillOpacity: ".08", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
    /* @__PURE__ */ u.jsx("text", { x: "24", y: "38", fontSize: "16", fontWeight: "700", fill: "#dce8f2", children: o.name }),
    /* @__PURE__ */ u.jsx("text", { x: "24", y: "58", fontSize: "11", fill: "#a2b9c9", children: "Gruppe · Container" })
  ] }) : c === "schichtspeicher" || c === "warmwasserspeicher" ? null : /* @__PURE__ */ u.jsx(u1, { type: c });
}
function s1({ width: o, height: h, style: x = "free" }) {
  if (x === "free") return null;
  if (x === "frame") return /* @__PURE__ */ u.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ u.jsx("rect", { x: "1", y: "1", width: o - 2, height: h - 2, rx: "15", fill: "#192839", fillOpacity: ".87", stroke: "#718a9f", strokeOpacity: ".6", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("rect", { x: "6", y: "6", width: o - 12, height: h - 12, rx: "11", fill: "none", stroke: "#d7eff3", strokeOpacity: ".065" }),
    /* @__PURE__ */ u.jsx("path", { d: `M18 7H${Math.max(18, o - 19)}`, stroke: "#bce0e7", strokeOpacity: ".2", strokeWidth: "1.2", strokeLinecap: "round" })
  ] });
  const c = Math.max(48, h - 21), f = 10, g = Math.max(35, o - 10), y = o / 2, b = Math.max(11, Math.min(23, o * 0.15));
  return /* @__PURE__ */ u.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: y, cy: c + b * 0.45, rx: o * 0.43, ry: b * 0.72, fill: "#07101b", opacity: ".3" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f} ${c}L${y} ${c - b * 0.66}L${g} ${c}L${y} ${c + b * 0.62}Z`, fill: "#294458", stroke: "#688799", strokeWidth: "1.3" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f} ${c}L${y} ${c + b * 0.62}L${y} ${c + b * 0.94}L${f} ${c + b * 0.31}Z`, fill: "#203443", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${y} ${c + b * 0.62}L${g} ${c}L${g} ${c + b * 0.31}L${y} ${c + b * 0.94}Z`, fill: "#172c3c", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f + 8} ${c - 2}L${y} ${c - b * 0.66 + 7}L${g - 8} ${c - 2}`, stroke: "#87c3c0", strokeOpacity: ".3", strokeWidth: "1.2", fill: "none" })
  ] });
}
function Om({ addon: o }) {
  const h = "#8fa9b3", x = "#253b4c", c = "#637d89", f = "#91adaf";
  return o.kind === "grid" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12", fill: "none", stroke: "#90a5b5", strokeWidth: "2.2", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13", stroke: "#9bb6c0", strokeWidth: "1.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-29", r: "2", fill: "#a2c9c4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-11 19H11", stroke: "#bdd0cd", strokeOpacity: ".45", strokeWidth: "2" })
  ] }) : o.kind === "wallbox" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "12", rx: "14", ry: "4", fill: "#080d18", fillOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-8 -22L7 -22L11 -17V11L-8 9Z", fill: x, stroke: h, strokeWidth: "1.7", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M7 -22L11 -17V11L7 9Z", fill: c }),
    /* @__PURE__ */ u.jsx("rect", { x: "-5", y: "-17", width: "11", height: "13", rx: "3", fill: "#344e59", stroke: "#718a91", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-11", r: "3", fill: "#77d3b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M10 -4Q21 2 14 12", fill: "none", stroke: "#263b46", strokeWidth: "2.3", strokeLinecap: "round" })
  ] }) : o.kind === "klima" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "14", rx: "24", ry: "5", fill: "#080d18", opacity: ".34" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-23 -17L-15 -22L22 -22L14 -17Z", fill: f }),
    /* @__PURE__ */ u.jsx("path", { d: "M14 -17L22 -22V13L14 17Z", fill: "#4d6671" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-23", y: "-17", width: "37", height: "34", rx: "3", fill: c, stroke: "#b1c2c4", strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-4", cy: "0", r: "14", fill: "#263e4d", stroke: "#96a9b0", strokeWidth: "2.7" }),
    Array.from({ length: 5 }, (g, y) => /* @__PURE__ */ u.jsx("path", { d: "M-4 -1Q3 -15 5 -6L-2 2Z", fill: "#8ca7b1", transform: `rotate(${y * 72} -4 0)` }, y)),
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
    Array.from({ length: 3 }, (g, y) => /* @__PURE__ */ u.jsx("path", { d: `M${-6 + y * 8} -18L${1 + y * 8} 7`, stroke: "#7194a6", strokeWidth: ".65" }, y))
  ] });
}
const Cm = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], Lm = ["Schichtspeicher", "Warmwasserspeicher", "Wassertank", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], Dm = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], Um = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], Hm = (o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), ma = [
  ["heat", Cm],
  ["hydraulic", Lm],
  ["electric", Dm],
  ["general", Um]
].flatMap(([o, h]) => h.map((x) => ({
  id: x === "Gruppe" ? "gebaude" : Hm(x),
  label: x,
  kind: o,
  inPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0,
  outPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0
}))), o1 = { version: 1, name: "Meine Energieanlage", devices: [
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
function Rm(o) {
  if (!o || typeof o != "object") throw Error("Ungültiges Objekt");
  const h = o;
  if (h.version !== 1 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.pipes) || h.devices.length > 1e3 || h.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const x = /* @__PURE__ */ new Set();
  for (const c of h.devices) {
    if (!c || typeof c.id != "string" || x.has(c.id) || !ma.some((f) => f.id === c.type) || typeof c.name != "string" || typeof c.x != "number" || typeof c.y != "number" || !Number.isFinite(c.x) || !Number.isFinite(c.y)) throw Error("Ungültiges Gerät");
    x.add(c.id);
  }
  for (const c of h.pipes) if (!c || !x.has(c.source) || !x.has(c.target) || c.source === c.target || !["thermal", "electric"].includes(c.kind) || c.lineType !== void 0 && !["supply", "return", "electric"].includes(c.lineType) || c.bendX !== void 0 && (!Number.isFinite(c.bendX) || typeof c.bendX != "number")) throw Error("Ungültige Leitung");
  return h;
}
const xc = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function Bm(o) {
  if (o === "wohnhaus") return [
    { id: "grid", label: "Hausstrom", medium: "electric", role: "neutral", side: "left", height: 52 },
    { id: "pv", label: "PV / Einspeisung", medium: "electric", role: "neutral", side: "top", height: 58 },
    { id: "wallbox", label: "Wallbox", medium: "electric", role: "neutral", side: "right", height: 73 },
    { id: "heat", label: "Heizkreis", medium: "thermal", role: "neutral", side: "bottom", height: 42 }
  ];
  const h = ma.find((f) => f.id === o);
  if (!h) return [];
  const x = h.kind === "electric", c = h.kind === "heat" || h.kind === "hydraulic";
  return x ? [
    { id: "electric_in", label: "Eingang", medium: "electric", role: "neutral", side: "left", height: 50 },
    { id: "electric_out", label: "Ausgang", medium: "electric", role: "neutral", side: "right", height: 50 }
  ] : c ? o === "wassertank" ? [
    { id: "water_in", label: "Zulauf", medium: "thermal", role: "neutral", side: "top", height: 35 },
    { id: "water_out", label: "Entnahme", medium: "thermal", role: "neutral", side: "right", height: 78 }
  ] : o === "schichtspeicher" || o === "warmwasserspeicher" ? [
    { id: "left_top", label: "Anschluss oben links", medium: "thermal", role: "supply", side: "left", height: 18 },
    { id: "left_bottom", label: "Anschluss unten links", medium: "thermal", role: "return", side: "left", height: 84 },
    { id: "right_top", label: "Anschluss oben rechts", medium: "thermal", role: "supply", side: "right", height: 18 },
    { id: "right_bottom", label: "Anschluss unten rechts", medium: "thermal", role: "return", side: "right", height: 84 }
  ] : [
    { id: "supply", label: "Vorlauf", medium: "thermal", role: "supply", side: "right", height: 25 },
    { id: "return", label: "Rücklauf", medium: "thermal", role: "return", side: "left", height: 76 }
  ] : [];
}
function r1(o, h = 120, x = 100, c) {
  const f = ma.find((R) => R.id === o);
  if (!f) throw Error("Unbekannter Komponententyp");
  const g = o === "schichtspeicher" || o === "warmwasserspeicher", y = o === "wassertank", b = o === "gebaude", E = o === "wohnhaus";
  return {
    id: xc(),
    type: o,
    name: c || f.label,
    x: h,
    y: x,
    width: E ? 440 : b ? 360 : g ? 118 : y ? 144 : o === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 106 : 140,
    height: E ? 315 : b ? 290 : g ? 190 : y ? 152 : o === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 77 : 130,
    ports: Bm(o),
    temperatures: g ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    visualStyle: "free",
    visualOpacity: 1,
    visualShadow: !0,
    houseAddons: E ? [] : void 0,
    houseImages: E ? { mode: "auto", nightFrom: 19, dayFrom: 7 } : void 0,
    volumeLiters: g ? 1e3 : y ? 3e3 : void 0
  };
}
function Es(o, h, x) {
  var c;
  return (c = o.devices.find((f) => f.id === h)) == null ? void 0 : c.ports.find((f) => f.id === x);
}
function Ya(o, h) {
  const x = Math.max(0, Math.min(100, h.height)) / 100;
  return h.side === "top" ? { x: o.x + o.width * x, y: o.y } : h.side === "bottom" ? { x: o.x + o.width * x, y: o.y + o.height } : { x: o.x + (h.side === "left" ? 0 : o.width), y: o.y + o.height * x };
}
function c1(o, h) {
  return o.medium !== h.medium ? !1 : o.medium === "thermal" ? o.role === "neutral" || h.role === "neutral" ? !0 : o.role === h.role : !0;
}
function $p(o, h, x, c, f) {
  if (h === c) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const g = Es(o, h, x), y = Es(o, c, f);
  if (!g || !y || !c1(g, y)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const b = o.devices.find((L) => L.id === h), E = o.devices.find((L) => L.id === c), R = Ya(b, g), C = Ya(E, y), w = (R.x + C.x) / 2;
  return {
    id: xc(),
    fromId: h,
    fromPort: x,
    toId: c,
    toPort: f,
    medium: g.medium,
    role: g.medium === "electric" ? "neutral" : g.role === "neutral" ? y.role : g.role,
    width: 4,
    waypoints: [{ x: w, y: R.y }, { x: w, y: C.y }],
    sensors: []
  };
}
function Gm(o) {
  return { ...o, sensors: [...o.sensors, { id: xc(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function Ym(o) {
  const h = o.devices.map((f) => {
    var y;
    const g = r1(f.type, f.x, f.y, f.name);
    return g.id = f.id, g.entityId = (y = f.bindings) == null ? void 0 : y.primary, f.id === "central" && (g.volumeLiters = 1500), (f.id === "house" || f.id === "eduard") && (g.volumeLiters = 1e3), g;
  }), x = { schema: 2, name: o.name, devices: h, lines: [] }, c = (f) => h.find((g) => g.id === f);
  for (const f of o.pipes) {
    const g = c(f.source), y = c(f.target);
    if (!g || !y) continue;
    const b = f.kind === "electric" ? "electric" : "thermal", E = g.ports.find((w) => w.medium === b && w.role !== "return" && w.side === "right") || g.ports.find((w) => w.medium === b && w.role !== "return") || g.ports[0], R = y.ports.find((w) => w.medium === b && w.role === (E == null ? void 0 : E.role) && w.side === "left") || y.ports.find((w) => w.medium === b && w.role === (E == null ? void 0 : E.role)) || y.ports.find((w) => w.medium === b) || y.ports[0];
    if (!E || !R) continue;
    const C = {
      id: f.id,
      fromId: g.id,
      fromPort: E.id,
      toId: y.id,
      toPort: R.id,
      medium: b,
      role: b === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    x.lines.push(C);
  }
  return x;
}
const fc = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, mt = (o) => typeof o == "number" && Number.isFinite(o);
function qi(o) {
  if (!o || typeof o != "object") throw Error("Ungültige Anlagenkonfiguration");
  const h = o;
  if (h.schema !== 2 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.lines) || h.devices.length > 400 || h.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const x = /* @__PURE__ */ new Set();
  for (const f of h.devices) {
    if (!f || typeof f.id != "string" || x.has(f.id) || !ma.some((b) => b.id === f.type) || typeof f.name != "string" || !mt(f.x) || !mt(f.y) || !mt(f.width) || !mt(f.height) || f.width < 60 || f.height < 60 || f.width > 1e3 || f.height > 1e3 || !Array.isArray(f.ports) || !Array.isArray(f.temperatures) || f.ports.length > 30 || f.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (x.add(f.id), f.parentId !== void 0 && typeof f.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (f.views !== void 0 && (!Array.isArray(f.views) || f.views.some((b) => !["overview", "electric", "heat"].includes(b)))) throw Error("Ungültige Seitenzuordnung");
    if (f.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(f.display)) throw Error("Ungültige Sensor-Darstellung");
    if (f.showStatus !== void 0 && typeof f.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (f.visualStyle !== void 0 && !["free", "platform", "frame"].includes(f.visualStyle)) throw Error("Ungültiger Objektrahmen");
    if (f.visualOpacity !== void 0 && (!mt(f.visualOpacity) || f.visualOpacity < 0.1 || f.visualOpacity > 1)) throw Error("Ungültige Transparenz");
    if (f.visualShadow !== void 0 && typeof f.visualShadow != "boolean") throw Error("Ungültiger Schatten");
    if (f.houseImages !== void 0) {
      const b = f.houseImages;
      if (f.type !== "wohnhaus" || typeof b != "object" || b === null || b.day !== void 0 && (typeof b.day != "string" || !b.day.startsWith("data:image/") || b.day.length > 9e5) || b.night !== void 0 && (typeof b.night != "string" || !b.night.startsWith("data:image/") || b.night.length > 9e5) || b.mode !== void 0 && !["auto", "day", "night"].includes(b.mode) || b.dayFrom !== void 0 && (!Number.isInteger(b.dayFrom) || b.dayFrom < 0 || b.dayFrom > 23) || b.nightFrom !== void 0 && (!Number.isInteger(b.nightFrom) || b.nightFrom < 0 || b.nightFrom > 23))
        throw Error("Ungültige Tag-/Nachtbilder");
    }
    if (f.houseAddons !== void 0) {
      if (f.type !== "wohnhaus" || !Array.isArray(f.houseAddons) || f.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const b = /* @__PURE__ */ new Set();
      for (const E of f.houseAddons) {
        if (!E || typeof E.id != "string" || b.has(E.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(E.kind) || typeof E.label != "string" || !mt(E.x) || !mt(E.y) || E.x < 0 || E.x > 100 || E.y < 0 || E.y > 100 || E.cols !== void 0 && (!Number.isInteger(E.cols) || E.cols < 1 || E.cols > 12) || E.rows !== void 0 && (!Number.isInteger(E.rows) || E.rows < 1 || E.rows > 8) || E.entityId !== void 0 && typeof E.entityId != "string" || E.enabled !== void 0 && typeof E.enabled != "boolean" || E.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(E.display) || E.size !== void 0 && (!mt(E.size) || E.size < 0.5 || E.size > 3))
          throw Error("Ungültiges Gebäudeelement");
        b.add(E.id);
      }
    }
    const g = /* @__PURE__ */ new Set();
    for (const b of f.ports) {
      if (!b || typeof b.id != "string" || g.has(b.id) || !mt(b.height) || b.height < 0 || b.height > 100 || !["left", "right", "top", "bottom"].includes(b.side) || !["thermal", "electric"].includes(b.medium) || !["supply", "return", "neutral"].includes(b.role) || typeof b.label != "string") throw Error("Ungültiger Anschluss");
      g.add(b.id);
    }
    const y = /* @__PURE__ */ new Set();
    for (const b of f.temperatures) {
      if (!b || typeof b.id != "string" || y.has(b.id) || !mt(b.height) || b.height < 0 || b.height > 100 || typeof b.entityId != "string" || typeof b.label != "string" || b.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(b.display)) throw Error("Ungültiger Temperatursensor");
      y.add(b.id);
    }
  }
  if (h.freeLines !== void 0) {
    if (!Array.isArray(h.freeLines) || h.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const f = /* @__PURE__ */ new Set();
    for (const g of h.freeLines) {
      if (!g || typeof g.id != "string" || f.has(g.id) || typeof g.name != "string" || !Array.isArray(g.points) || g.points.length < 2 || g.points.length > 40 || g.points.some((y) => !mt(y == null ? void 0 : y.x) || !mt(y == null ? void 0 : y.y)) || typeof g.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(g.color) || !mt(g.width) || g.width < 1 || g.width > 24 || g.glow !== void 0 && typeof g.glow != "boolean") throw Error("Ungültige freie Leitung");
      f.add(g.id);
    }
  }
  if (h.sidebar !== void 0) {
    const f = h.sidebar;
    if (!f || !mt(f.width) || f.width < 140 || f.width > 450 || !Array.isArray(f.widgets) || f.widgets.length > 40 || f.showAuto !== void 0 && typeof f.showAuto != "boolean") throw Error("Ungültige Sidebar");
    const g = /* @__PURE__ */ new Set();
    for (const y of f.widgets) {
      if (!y || typeof y.id != "string" || g.has(y.id) || !["device", "sensor", "text", "clock"].includes(y.kind) || typeof y.title != "string" || y.title.length > 100 || y.deviceId !== void 0 && typeof y.deviceId != "string" || y.entityId !== void 0 && typeof y.entityId != "string" || y.text !== void 0 && (typeof y.text != "string" || y.text.length > 400) || y.enabled !== void 0 && typeof y.enabled != "boolean") throw Error("Ungültiger Sidebar-Block");
      g.add(y.id);
    }
  }
  for (const f of h.devices)
    if (f.parentId) {
      const g = h.devices.find((y) => y.id === f.parentId);
      if (!g || g.type !== "gebaude" || g.id === f.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const c = /* @__PURE__ */ new Set();
  for (const f of h.lines) {
    const g = Es(h, f == null ? void 0 : f.fromId, f == null ? void 0 : f.fromPort), y = Es(h, f == null ? void 0 : f.toId, f == null ? void 0 : f.toPort);
    if (!f || typeof f.id != "string" || c.has(f.id) || f.fromId === f.toId || !g || !y || !c1(g, y) || !["thermal", "electric"].includes(f.medium) || f.medium !== g.medium || !["supply", "return", "neutral"].includes(f.role) || !mt(f.width) || f.width < 1 || f.width > 24 || !Array.isArray(f.waypoints) || f.waypoints.length > 40 || !Array.isArray(f.sensors) || f.sensors.length > 20) throw Error("Ungültige Leitung");
    c.add(f.id);
    for (const b of f.waypoints) if (!mt(b == null ? void 0 : b.x) || !mt(b == null ? void 0 : b.y)) throw Error("Ungültiger Wegpunkt");
    for (const b of f.sensors) if (!b || typeof b.id != "string" || !mt(b.position) || b.position < 0 || b.position > 1 || typeof b.entityId != "string" || typeof b.label != "string" || b.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(b.display)) throw Error("Ungültiger Leitungssensor");
  }
  return h;
}
function Fp(o, h) {
  const x = o.devices.find((R) => R.id === h.fromId), c = o.devices.find((R) => R.id === h.toId), f = x == null ? void 0 : x.ports.find((R) => R.id === h.fromPort), g = c == null ? void 0 : c.ports.find((R) => R.id === h.toPort);
  if (!x || !c || !f || !g) return [];
  const y = Ya(x, f), b = Ya(c, g);
  if (h.waypoints.length) return [y, ...h.waypoints, b];
  const E = (y.x + b.x) / 2;
  return [y, { x: E, y: y.y }, { x: E, y: b.y }, b];
}
function qm(o, h) {
  if (!o.length) return { x: 0, y: 0 };
  const x = o.slice(1).map((g, y) => Math.hypot(g.x - o[y].x, g.y - o[y].y)), c = x.reduce((g, y) => g + y, 0);
  if (c < 1e-3) return o[0];
  let f = c * Math.max(0, Math.min(1, h));
  for (let g = 0; g < x.length; g++) {
    if (f <= x[g]) {
      const y = x[g] ? f / x[g] : 0;
      return { x: o[g].x + (o[g + 1].x - o[g].x) * y, y: o[g].y + (o[g + 1].y - o[g].y) * y };
    }
    f -= x[g];
  }
  return o[o.length - 1];
}
function Un(o, h) {
  var f;
  const x = h ? (f = o == null ? void 0 : o[h]) == null ? void 0 : f.state : void 0;
  if (!x || x === "unknown" || x === "unavailable") return null;
  const c = Number(x);
  return Number.isFinite(c) ? c : null;
}
function ga(o) {
  return o < 25 ? "#367ac9" : o < 35 ? "#56a2de" : o < 45 ? "#52b7c8" : o < 55 ? "#d6c36b" : o < 65 ? "#e4aa59" : o < 75 ? "#e98652" : "#ce534b";
}
function Yi({ entityId: o, label: h, display: x = "value", hass: c, onOpen: f, insideTank: g = !1 }) {
  var K, pe, me;
  const [y, b] = Le.useState([]);
  if (Le.useEffect(() => {
    const F = c == null ? void 0 : c.callApi;
    if (x !== "chart" || !o || !F) return;
    let ce = !1;
    return (async () => {
      try {
        const Oe = /* @__PURE__ */ new Date(), Ge = new Date(Oe.getTime() - 6 * 36e5), Xe = "history/period/" + encodeURIComponent(Ge.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o) + "&end_time=" + encodeURIComponent(Oe.toISOString()) + "&minimal_response&no_attributes", Te = await F("GET", Xe), ue = ((Te == null ? void 0 : Te[0]) || []).map((oe) => Number(oe.state)).filter(Number.isFinite);
        ce || b(ue.filter((oe, Ke) => Ke % Math.max(1, Math.floor(ue.length / 30)) === 0).slice(-32));
      } catch {
        ce || b([]);
      }
    })(), () => {
      ce = !0;
    };
  }, [x, o, c == null ? void 0 : c.callApi]), x === "hidden") return null;
  const E = (K = c == null ? void 0 : c.states) == null ? void 0 : K[o], R = E && !["unknown", "unavailable"].includes(E.state) ? E.state + (((pe = E.attributes) == null ? void 0 : pe.unit_of_measurement) || "") : "–", C = Un(c == null ? void 0 : c.states, o), w = C === null ? "#9fb5c7" : ga(C), L = h || ((me = E == null ? void 0 : E.attributes) == null ? void 0 : me.friendly_name) || o;
  if (x === "dot") return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("circle", { r: g ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ u.jsx("circle", { r: g ? 3 : 5, fill: w })
  ] });
  if (x === "chart") {
    const F = y.length ? Math.min(...y) : 0, ce = y.length ? Math.max(...y) : 1, be = y.map((Oe, Ge) => `${-39 + (y.length === 1 ? 0 : Ge / (y.length - 1)) * 78},${-1 - (Oe - F) / (ce - F || 1) * 20}`).join(" ");
    return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (Oe) => {
      Oe.stopPropagation(), f == null || f();
    }, role: f ? "button" : void 0, "aria-label": L, children: [
      /* @__PURE__ */ u.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      be && /* @__PURE__ */ u.jsx("polyline", { points: be, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ u.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: R })
    ] });
  }
  return g ? /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: R })
  ] }) : /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: w }),
    /* @__PURE__ */ u.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: R }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: L.length > 14 ? L.slice(0, 13) + "…" : L })
  ] });
}
const wl = 1100, El = 710, Et = (o, h, x) => Math.max(h, Math.min(x, o));
function Vm({ device: o, index: h, states: x, hass: c, onOpenSensor: f }) {
  const g = "es-gradient-" + h, y = o.temperatures.map((R) => ({ height: R.height, value: Un(x, R.entityId), id: R.id, label: R.label })).sort((R, C) => R.height - C.height), b = y.filter((R) => R.value !== null), E = o.height - 35;
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("linearGradient", { id: g, x1: "0", x2: "0", y1: "0", y2: "1", children: b.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : b.length === 1 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: ga(b[0].value) }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: ga(b[0].value) })
      ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        b[0].height > 0 && /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: ga(b[0].value) }),
        b.map((R) => /* @__PURE__ */ u.jsx("stop", { offset: R.height + "%", stopColor: ga(R.value) }, R.id)),
        b[b.length - 1].height < 100 && /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: ga(b[b.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-steel-" + h, children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.27, y: "12", width: o.width * 0.46, height: E, rx: "9", fill: "url(#es-steel-" + h + ")" }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.32, y: "16", width: o.width * 0.36, height: E - 8, rx: "4", fill: "url(#" + g + ")" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: "15", rx: o.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: 12 + E, rx: o.width * 0.23, ry: "7", fill: "#425b73" }),
    y.map((R) => {
      var C, w;
      return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width * 0.5},${16 + R.height / 100 * (E - 8)})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: `M-${o.width * 0.2} 0H${o.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ u.jsx(Yi, { entityId: ((C = o.temperatures.find((L) => L.id === R.id)) == null ? void 0 : C.entityId) || "", label: R.label, display: ((w = o.temperatures.find((L) => L.id === R.id)) == null ? void 0 : w.display) || "value", hass: c, insideTank: !0, onOpen: () => {
          var L;
          return f == null ? void 0 : f({ entityId: ((L = o.temperatures.find((K) => K.id === R.id)) == null ? void 0 : L.entityId) || "", label: o.name + " · " + R.label });
        } }) })
      ] }, R.id);
    })
  ] });
}
function Zm({ device: o, states: h, index: x, hass: c, onOpenSensor: f, editing: g = !1 }) {
  var R, C, w, L, K, pe, me;
  const y = o.type === "schichtspeicher" || o.type === "warmwasserspeicher", b = o.type === "gebaude" || o.type === "wohnhaus", E = Un(h, o.entityId || "");
  if (b && o.type === "gebaude") return /* @__PURE__ */ u.jsx(ws, { device: o });
  if (b && o.type === "wohnhaus") return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: (R = o.houseImages) != null && R.day || (C = o.houseImages) != null && C.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ u.jsx(ws, { device: { ...o, width: 370, height: 280 } }) }),
    g && /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: o.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o.type)) {
    const F = o.entityId ? (w = h == null ? void 0 : h[o.entityId]) == null ? void 0 : w.state : void 0, ce = F && !["unknown", "unavailable"].includes(F) ? F : "–", be = E === null ? ce || "–" : E.toFixed(1) + "°C";
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "12", width: o.width - 4, height: o.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ u.jsx("path", { d: `M18 15 H${o.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: o.height * 0.44, r: "4", fill: E === null ? "#9db4c5" : ga(E) }),
      /* @__PURE__ */ u.jsx("text", { x: o.width * 0.57, y: o.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: be }),
      /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: o.name.length > 18 ? o.name.slice(0, 17) + "…" : o.name })
    ] });
  }
  return /* @__PURE__ */ u.jsxs("g", { children: [
    y ? /* @__PURE__ */ u.jsx(Vm, { device: o, states: h, index: x, hass: c, onOpenSensor: f }) : /* @__PURE__ */ u.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: o.width,
        height: Math.max(1, o.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "none",
        overflow: "hidden",
        children: /* @__PURE__ */ u.jsx(ws, { device: { ...o, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: o.name.length > 21 ? o.name.slice(0, 20) + "…" : o.name }),
    o.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(o.type) && /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width - 13},13)`, children: [
      /* @__PURE__ */ u.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ u.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((K = (L = c == null ? void 0 : c.states) == null ? void 0 : L[o.entityId || ""]) == null ? void 0 : K.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((me = (pe = c == null ? void 0 : c.states) == null ? void 0 : pe[o.entityId || ""]) == null ? void 0 : me.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    o.entityId && /* @__PURE__ */ u.jsx("g", { transform: `translate(${o.width / 2},${o.height - 9})`, children: /* @__PURE__ */ u.jsx(Yi, { entityId: o.entityId, label: o.name, display: o.display, hass: c, onOpen: () => f == null ? void 0 : f({ entityId: o.entityId || "", label: o.name }) }) })
  ] });
}
function d1({
  plant: o,
  states: h,
  hass: x,
  onOpenSensor: c,
  onOpenDevice: f,
  editing: g = !1,
  selectedDevice: y,
  selectedLine: b,
  onPickDevice: E,
  onPickPort: R,
  onConnectPorts: C,
  portEditing: w = !1,
  onMovePort: L,
  onPickLine: K,
  onPickLineSensor: pe,
  onMoveDevice: me,
  onAssignParent: F,
  onResizeDevice: ce,
  onMoveWaypoint: be,
  onAddWaypoint: Oe,
  onMoveHouseAddon: Ge,
  onPickHouseAddon: Xe,
  onPickFreeLine: Te,
  selectedFreeLine: ue,
  onMoveFreePoint: oe,
  drawing: Ke = !1,
  drawingPoints: ne = [],
  onDrawPoint: we,
  onDrawStroke: Je
}) {
  const Ye = ke.useRef(null), $e = ke.useRef(null), qe = ke.useRef(null), [Q, ae] = ke.useState([]), [J, Ne] = ke.useState(null), Ee = Le.useMemo(() => {
    if (g || !o.devices.length) return `0 0 ${wl} ${El}`;
    const j = [], z = [];
    for (const ot of o.devices)
      j.push(ot.x, ot.x + ot.width), z.push(ot.y, ot.y + ot.height);
    for (const ot of o.lines)
      for (const Jt of Fp(o, ot))
        j.push(Jt.x), z.push(Jt.y);
    for (const ot of o.freeLines || [])
      for (const Jt of ot.points)
        j.push(Jt.x), z.push(Jt.y);
    if (!j.length) return `0 0 ${wl} ${El}`;
    const G = Math.min(...j), W = Math.max(...j), V = Math.min(...z), Y = Math.max(...z), te = Math.max(300, W - G), ye = Math.max(240, Y - V), st = Math.max(45, te * 0.11), ct = Math.max(44, ye * 0.14);
    return `${G - st} ${V - ct} ${te + st * 2} ${ye + ct * 2}`;
  }, [g, o]);
  function We(j) {
    var V;
    const z = (V = Ye.current) == null ? void 0 : V.getScreenCTM();
    if (!z || !Ye.current) return null;
    const G = Ye.current.createSVGPoint();
    G.x = j.clientX, G.y = j.clientY;
    const W = G.matrixTransform(z.inverse());
    return { x: W.x, y: W.y };
  }
  function Pe(j) {
    if (!Ke || j.button !== 0) return;
    const z = We(j);
    if (!z) return;
    j.stopPropagation();
    const G = { x: Math.round(Et(z.x, 0, wl)), y: Math.round(Et(z.y, 0, El)) };
    qe.current = { start: G, points: [G], moved: !1 }, ae([G]), j.currentTarget.setPointerCapture(j.pointerId);
  }
  function Kt(j) {
    const z = qe.current;
    if (!Ke || !z) return;
    const G = We(j);
    if (!G) return;
    const W = { x: Math.round(Et(G.x, 0, wl)), y: Math.round(Et(G.y, 0, El)) };
    Math.hypot(W.x - z.start.x, W.y - z.start.y) > 8 && (z.moved = !0);
    const V = z.points[z.points.length - 1];
    Math.hypot(W.x - V.x, W.y - V.y) >= 12 && z.points.length < 40 && (z.points.push(W), ae([...z.points]));
  }
  function S(j) {
    const z = qe.current;
    if (!z) return;
    j.stopPropagation(), j.currentTarget.hasPointerCapture(j.pointerId) && j.currentTarget.releasePointerCapture(j.pointerId), qe.current = null, ae([]);
    const G = We(j), W = G ? { x: Math.round(Et(G.x, 0, wl)), y: Math.round(Et(G.y, 0, El)) } : z.start;
    if (z.moved) {
      const V = z.points[z.points.length - 1];
      Math.hypot(W.x - V.x, W.y - V.y) >= 3 && z.points.length < 40 && z.points.push(W), z.points.length >= 2 && (Je == null || Je(z.points));
    } else
      we == null || we(z.start);
  }
  function B(j, z, G, W) {
    var ye;
    if (!g) return;
    j.stopPropagation();
    const V = We(j);
    if (!V) return;
    const Y = o.devices.find((st) => st.id === z), te = o.lines.find((st) => st.id === z);
    G === "device" && (E == null || E(z)), $e.current = {
      type: G,
      id: z,
      index: W,
      start: V,
      origin: G === "waypoint" ? (te == null ? void 0 : te.waypoints[W || 0]) || V : { x: (Y == null ? void 0 : Y.x) || 0, y: (Y == null ? void 0 : Y.y) || 0 },
      width: Y == null ? void 0 : Y.width,
      height: Y == null ? void 0 : Y.height
    }, (ye = Ye.current) == null || ye.setPointerCapture(j.pointerId);
  }
  function P(j, z, G) {
    var Y, te;
    if (!g) return;
    const W = (Y = z.houseAddons) == null ? void 0 : Y.find((ye) => ye.id === G);
    if (!W) return;
    j.stopPropagation();
    const V = We(j);
    V && (E == null || E(z.id), Xe == null || Xe(z.id, G), $e.current = { type: "addon", id: z.id, addonId: G, start: V, origin: { x: W.x, y: W.y } }, (te = Ye.current) == null || te.setPointerCapture(j.pointerId));
  }
  function ee(j, z, G) {
    var Y, te;
    if (!g) return;
    j.stopPropagation();
    const W = We(j), V = (Y = o.freeLines) == null ? void 0 : Y.find((ye) => ye.id === z);
    !W || !V || (Te == null || Te(z), $e.current = { type: "free-point", id: z, index: G, start: W, origin: V.points[G] }, (te = Ye.current) == null || te.setPointerCapture(j.pointerId));
  }
  function xe(j, z, G) {
    var Y;
    if (!g) return;
    j.stopPropagation();
    const W = We(j);
    if (!W) return;
    const V = w && y === z.id;
    $e.current = { type: V ? "port-adjust" : "port", id: z.id, portId: G.id, start: W, origin: W }, V || Ne({ from: Ya(z, G), to: W }), (Y = Ye.current) == null || Y.setPointerCapture(j.pointerId);
  }
  function H(j, z) {
    const G = We(j);
    let W = !1;
    if (G && z.portId)
      for (const V of o.devices) {
        for (const Y of V.ports) {
          const te = Ya(V, Y);
          if (V.id !== z.id && Math.hypot(G.x - te.x, G.y - te.y) < 19) {
            C == null || C(z.id, z.portId, V.id, Y.id), W = !0;
            break;
          }
        }
        if (W) break;
      }
    !W && z.portId && Math.hypot(((G == null ? void 0 : G.x) || 0) - z.start.x, ((G == null ? void 0 : G.y) || 0) - z.start.y) < 14 && (R == null || R(z.id, z.portId)), Ne(null);
  }
  function ie(j) {
    const z = $e.current, G = We(j);
    if (!z || !G) return;
    if (z.type === "port") {
      Ne((Y) => Y ? { ...Y, to: G } : null);
      return;
    }
    if (z.type === "port-adjust" && z.portId) {
      const Y = o.devices.find((ct) => ct.id === z.id);
      if (!Y) return;
      const te = [
        { side: "left", v: Math.abs(G.x - Y.x) },
        { side: "right", v: Math.abs(G.x - (Y.x + Y.width)) },
        { side: "top", v: Math.abs(G.y - Y.y) },
        { side: "bottom", v: Math.abs(G.y - (Y.y + Y.height)) }
      ];
      te.sort((ct, ot) => ct.v - ot.v);
      const ye = te[0].side, st = ye === "left" || ye === "right" ? (G.y - Y.y) / Y.height : (G.x - Y.x) / Y.width;
      L == null || L(Y.id, z.portId, ye, Math.round(Et(st * 100, 0, 100)));
      return;
    }
    const W = G.x - z.start.x, V = G.y - z.start.y;
    if (z.type === "addon" && z.addonId) {
      const Y = o.devices.find((te) => te.id === z.id);
      Y && (Ge == null || Ge(
        Y.id,
        z.addonId,
        Math.round(Et(z.origin.x + W / Y.width * 100, 0, 100)),
        Math.round(Et(z.origin.y + V / Math.max(1, Y.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (z.type === "free-point" && z.index !== void 0) {
      oe == null || oe(z.id, z.index, { x: Math.round(Et(z.origin.x + W, 0, wl)), y: Math.round(Et(z.origin.y + V, 0, El)) });
      return;
    }
    z.type === "device" && (me == null || me(z.id, Et(z.origin.x + W, 0, wl - 60), Et(z.origin.y + V, 0, El - 60))), z.type === "resize" && (ce == null || ce(z.id, Et((z.width || 120) + W, 65, 850), Et((z.height || 130) + V, 70, 650))), z.type === "waypoint" && z.index !== void 0 && (be == null || be(z.id, z.index, { x: Et(z.origin.x + W, 0, wl), y: Et(z.origin.y + V, 0, El) }));
  }
  function X(j) {
    var z, G;
    if (((z = $e.current) == null ? void 0 : z.type) === "port" && H(j, $e.current), ((G = $e.current) == null ? void 0 : G.type) === "device") {
      const W = o.devices.find((V) => {
        var Y;
        return V.id === ((Y = $e.current) == null ? void 0 : Y.id);
      });
      if (W && W.type !== "gebaude") {
        const V = W.x + W.width / 2, Y = W.y + W.height / 2, te = [...o.devices].reverse().find((ye) => ye.type === "gebaude" && V > ye.x + 12 && V < ye.x + ye.width - 12 && Y > ye.y + 30 && Y < ye.y + ye.height - 12);
        F == null || F(W.id, te == null ? void 0 : te.id);
      }
    }
    $e.current = null, j.currentTarget.hasPointerCapture(j.pointerId) && j.currentTarget.releasePointerCapture(j.pointerId);
  }
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      ref: Ye,
      viewBox: Ee,
      preserveAspectRatio: "xMidYMid meet",
      className: "es-studio-svg" + (g ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: ie,
      onPointerUp: X,
      onPointerCancel: X,
      children: [
        /* @__PURE__ */ u.jsxs("defs", { children: [
          /* @__PURE__ */ u.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-flow-glow", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "3" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-object-shadow", x: "-35%", y: "-35%", width: "170%", height: "180%", children: /* @__PURE__ */ u.jsx("feDropShadow", { dx: "0", dy: "4", stdDeviation: "4.5", floodColor: "#040b16", floodOpacity: ".42" }) })
        ] }),
        g && /* @__PURE__ */ u.jsx("rect", { width: wl, height: El, fill: "url(#es-studio-grid)" }),
        J && /* @__PURE__ */ u.jsx("path", { d: `M${J.from.x} ${J.from.y} L${J.to.x} ${J.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...o.devices].sort((j, z) => (j.type === "gebaude" ? -1 : 0) - (z.type === "gebaude" ? -1 : 0)).map((j, z) => /* @__PURE__ */ u.jsxs("g", { transform: `translate(${j.x},${j.y})`, className: g ? "es-studio-object-edit" : "es-studio-object-view", opacity: j.visualOpacity ?? 1, onClick: (G) => {
          g || (G.stopPropagation(), f == null || f(j.id));
        }, children: [
          /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: j.width + 6, height: j.height + 6, rx: "14", fill: "none", stroke: y === j.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          j.type !== "gebaude" && /* @__PURE__ */ u.jsx(s1, { width: j.width, height: j.height, style: j.visualStyle || "free" }),
          /* @__PURE__ */ u.jsx("g", { filter: j.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ u.jsx(Zm, { device: j, states: h, index: z, hass: x, editing: g, onOpenSensor: g ? void 0 : c }) }),
          g && /* @__PURE__ */ u.jsx("rect", { x: "0", y: "0", width: j.width, height: j.type === "gebaude" ? 87 : (j.type === "wohnhaus", j.height), rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (G) => B(G, j.id, "device") }),
          g && j.ports.map((G) => {
            const W = Ya(j, G);
            return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${W.x - j.x},${W.y - j.y})`, className: "es-studio-port", style: { cursor: w && y === j.id ? "move" : "crosshair" }, onPointerDown: (V) => xe(V, j, G), children: [
              /* @__PURE__ */ u.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ u.jsx("circle", { r: "6", fill: G.medium === "electric" ? "#e1ba72" : G.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, G.id);
          }),
          g && y === j.id && /* @__PURE__ */ u.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (G) => B(G, j.id, "resize"), children: [
            /* @__PURE__ */ u.jsx("rect", { x: j.width - 14, y: j.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ u.jsx("path", { d: `M${j.width - 9} ${j.height + 2}l11 -11 M${j.width - 2} ${j.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, j.id)),
        o.lines.map((j) => {
          const z = Fp(o, j);
          if (z.length < 2) return null;
          const G = z.map((V) => `${V.x},${V.y}`).join(" "), W = j.medium === "electric" ? "#69d6fc" : j.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ u.jsxs("g", { className: g ? "es-studio-line-edit" : "", children: [
            g && /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, j.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (V) => {
              V.stopPropagation(), K == null || K(j.id);
            }, onDoubleClick: (V) => {
              if (!Oe) return;
              const Y = We(V);
              Y && Oe(j.id, Y);
            } }),
            /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: W, strokeWidth: j.width * 2.7, strokeOpacity: ".40", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: W, strokeWidth: j.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            j.sensors.map((V) => {
              const Y = qm(z, V.position);
              return Un(h, V.entityId), /* @__PURE__ */ u.jsx("g", { transform: `translate(${Y.x},${Y.y})`, onPointerDown: (te) => {
                g && (te.stopPropagation(), K == null || K(j.id), pe == null || pe(j.id, V.id));
              }, className: g ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ u.jsx(Yi, { entityId: V.entityId, label: V.label, display: V.display, hass: x, onOpen: () => c == null ? void 0 : c({ entityId: V.entityId, label: V.label, display: V.display }) }) }, V.id);
            }),
            g && b === j.id && j.waypoints.map((V, Y) => /* @__PURE__ */ u.jsx("rect", { x: V.x - 7, y: V.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (te) => B(te, j.id, "waypoint", Y) }, Y))
          ] }, j.id);
        }),
        (o.freeLines || []).map((j) => /* @__PURE__ */ u.jsxs("g", { children: [
          /* @__PURE__ */ u.jsx("polyline", { points: j.points.map((z) => z.x + "," + z.y).join(" "), stroke: j.color, strokeWidth: j.width * 3, strokeOpacity: j.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx("polyline", { points: j.points.map((z) => z.x + "," + z.y).join(" "), stroke: j.color, strokeWidth: j.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          g && /* @__PURE__ */ u.jsx("polyline", { points: j.points.map((z) => z.x + "," + z.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (z) => {
            z.stopPropagation(), Te == null || Te(j.id);
          } }),
          g && j.points.map((z, G) => /* @__PURE__ */ u.jsx("g", { onPointerDown: (W) => ee(W, j.id, G), className: "es-studio-sensor-edit", children: /* @__PURE__ */ u.jsx("circle", { cx: z.x, cy: z.y, r: ue === j.id ? 9 : 6, fill: j.color, stroke: "#152336", strokeWidth: "2" }) }, G))
        ] }, j.id)),
        o.devices.filter((j) => j.type === "wohnhaus").flatMap((j) => (j.houseAddons || []).filter((z) => z.enabled !== !1 && z.kind !== "pv").map((z) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            transform: `translate(${j.x + j.width * z.x / 100},${j.y + (j.height - 29) * z.y / 100})`,
            onPointerDown: (G) => P(G, j, z.id),
            onClick: (G) => {
              g || (G.stopPropagation(), z.entityId ? c == null || c({ entityId: z.entityId, label: z.label, display: z.display }) : f == null || f(j.id));
            },
            style: { cursor: g ? "move" : "pointer" },
            children: [
              z.kind === "sensor" ? /* @__PURE__ */ u.jsx(Yi, { entityId: z.entityId || "", label: z.label, display: z.display || "value", hass: x, onOpen: () => c == null ? void 0 : c({ entityId: z.entityId || "", label: z.label, display: z.display }) }) : /* @__PURE__ */ u.jsx("g", { transform: `scale(${z.size || 1})`, children: /* @__PURE__ */ u.jsx(Om, { addon: z }) }),
              z.kind !== "sensor" && z.entityId && !g && /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ u.jsx(Yi, { entityId: z.entityId, label: z.label, display: z.display || "dot", hass: x, onOpen: () => c == null ? void 0 : c({ entityId: z.entityId || "", label: z.label }) }) }),
              g && /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          j.id + "-" + z.id
        ))),
        g && Ke && /* @__PURE__ */ u.jsxs("g", { children: [
          ne.length > 0 && /* @__PURE__ */ u.jsx("polyline", { points: ne.map((j) => j.x + "," + j.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: "7 5", pointerEvents: "none" }),
          ne.map((j, z) => /* @__PURE__ */ u.jsx("circle", { cx: j.x, cy: j.y, r: "5", fill: "#77e2ff", stroke: "#0a1c2a", strokeWidth: "2", pointerEvents: "none" }, z)),
          Q.length > 1 && /* @__PURE__ */ u.jsx("polyline", { points: Q.map((j) => j.x + "," + j.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx(
            "rect",
            {
              x: "0",
              y: "0",
              width: wl,
              height: El,
              fill: "transparent",
              style: { cursor: "crosshair", touchAction: "none" },
              onPointerDown: Pe,
              onPointerMove: Kt,
              onPointerUp: S,
              onPointerCancel: () => {
                qe.current = null, ae([]);
              }
            }
          )
        ] })
      ]
    }
  );
}
function Qm({ plant: o, device: h, hass: x, onClose: c, onSensor: f }) {
  const g = ["schichtspeicher", "warmwasserspeicher"].includes(h.type), y = o.lines.filter((E) => E.fromId === h.id || E.toId === h.id), b = [...h.temperatures].filter((E) => Un(x == null ? void 0 : x.states, E.entityId) !== null).sort((E, R) => E.height - R.height);
  return /* @__PURE__ */ u.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ u.jsx("h2", { children: h.name }),
        /* @__PURE__ */ u.jsx("span", { children: h.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: c, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(gc, { size: 20 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-object-preview", children: g ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: b.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : b.map((E) => /* @__PURE__ */ u.jsx("stop", { offset: E.height + "%", stopColor: ga(Un(x == null ? void 0 : x.states, E.entityId)) }, E.id)) }) }),
        /* @__PURE__ */ u.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ u.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": h.name, children: /* @__PURE__ */ u.jsx(ws, { device: { ...h, width: 140, height: 130 } }) }) }),
      h.type === "wohnhaus" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(Jp, { size: 16 }),
          " Gebäudeausstattung (",
          (h.houseAddons || []).length,
          ")"
        ] }),
        (h.houseAddons || []).filter((E) => E.enabled !== !1).length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (h.houseAddons || []).filter((E) => E.enabled !== !1).map((E) => E.entityId ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: E.entityId, label: h.name + " · " + E.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: E.label }),
          /* @__PURE__ */ u.jsx("strong", { children: zs(x, E.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, E.id) : /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: E.label }),
          /* @__PURE__ */ u.jsx("strong", { children: E.kind === "pv" ? (E.cols || 4) * (E.rows || 2) + " Module" : "–" })
        ] }, E.id))
      ] }),
      (g || h.type === "wassertank") && h.volumeLiters !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ u.jsx("span", { children: h.type === "wassertank" ? "Tankvolumen" : "Speichervolumen" }),
        /* @__PURE__ */ u.jsxs("strong", { children: [
          h.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      h.entityId && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: h.entityId, label: h.name }), children: [
        /* @__PURE__ */ u.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ u.jsx("strong", { children: zs(x, h.entityId) }),
        /* @__PURE__ */ u.jsx("span", { children: "›" })
      ] }),
      h.temperatures.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(i1, { size: 16 }),
          " Temperaturen"
        ] }),
        h.temperatures.map((E) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: E.entityId, label: h.name + " · " + E.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: E.label }),
          /* @__PURE__ */ u.jsx("strong", { children: zs(x, E.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, E.id))
      ] }),
      /* @__PURE__ */ u.jsxs("h3", { children: [
        /* @__PURE__ */ u.jsx(Jp, { size: 16 }),
        " Verbindungen (",
        y.length,
        ")"
      ] }),
      y.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      y.map((E) => {
        const R = o.devices.find((C) => C.id === (E.fromId === h.id ? E.toId : E.fromId));
        return /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: E.medium === "electric" ? "Strom" : E.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ u.jsx("strong", { children: (R == null ? void 0 : R.name) || "Verbindung" })
        ] }, E.id);
      }),
      /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Ms = (o, h) => {
  var c;
  const x = o == null ? void 0 : o[h];
  return x && !["unknown", "unavailable"].includes(x.state) ? x.state + ((c = x.attributes) != null && c.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "") : "—";
}, Xm = (o) => o === "wohnhaus" ? vm : ["pv_anlage", "wechselrichter"].includes(o) ? Em : o === "batteriespeicher" ? xm : ["schichtspeicher", "warmwasserspeicher"].includes(o) ? i1 : mc, Km = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function f1({ d: o, title: h, states: x, onSelect: c }) {
  const f = Xm(o.type), g = o.temperatures.find((y) => y.entityId);
  return /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => c(o.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(f, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      h || o.name,
      /* @__PURE__ */ u.jsx("small", { children: o.type === "wohnhaus" ? "Gebäude" : o.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: o.entityId ? Ms(x, o.entityId) : g ? Ms(x, g.entityId) : "›" })
  ] });
}
function Jm({ w: o, plant: h, states: x, onSelect: c, onSensor: f, time: g }) {
  if (o.enabled === !1) return null;
  const y = h.devices.find((b) => b.id === o.deviceId);
  return o.kind === "device" && y ? /* @__PURE__ */ u.jsx(f1, { d: y, title: o.title || y.name, states: x, onSelect: c }) : o.kind === "clock" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ u.jsx(n1, { size: 15 }),
    /* @__PURE__ */ u.jsx("span", { children: o.title || "Uhrzeit" }),
    /* @__PURE__ */ u.jsx("strong", { children: g })
  ] }) : o.kind === "text" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-text", children: [
    /* @__PURE__ */ u.jsx("strong", { children: o.title }),
    /* @__PURE__ */ u.jsx("p", { children: o.text || "Notiz" })
  ] }) : o.kind === "sensor" ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-item", onClick: () => o.entityId && f({ entityId: o.entityId, label: o.title }), children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(mc, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      o.title || o.entityId || "Sensor",
      /* @__PURE__ */ u.jsx("small", { children: o.entityId || "Keine Entität" })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: Ms(x, o.entityId || "") })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-empty", children: [
    o.title,
    ": Bitte Objekt auswählen."
  ] });
}
function Wm({ plant: o, states: h, onSelect: x, onSensor: c, onClose: f }) {
  var w;
  const [g, y] = Le.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  Le.useEffect(() => {
    const L = window.setInterval(() => y((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(L);
  }, []);
  const b = o.sidebar, E = o.devices.filter((L) => Km.includes(L.type)), R = o.devices.filter((L) => L.type === "wohnhaus"), C = (b == null ? void 0 : b.showAuto) !== !1;
  return /* @__PURE__ */ u.jsxs("aside", { className: "es-flow-sidebar", style: { width: (b == null ? void 0 : b.width) || 205 }, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(jm, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: f, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ u.jsx(bm, { size: 17 }) })
    ] }),
    /* @__PURE__ */ u.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    C && E.length === 0 && !((w = b == null ? void 0 : b.widgets) != null && w.length) && /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-list", children: [
      C && E.map((L) => /* @__PURE__ */ u.jsx(f1, { d: L, states: h, onSelect: x }, L.id)),
      ((b == null ? void 0 : b.widgets) || []).map((L) => /* @__PURE__ */ u.jsx(Jm, { w: L, plant: o, states: h, onSelect: x, onSensor: c, time: g }, L.id))
    ] }),
    C && R.some((L) => (L.houseAddons || []).some((K) => K.enabled !== !1 && K.kind !== "pv")) && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ u.jsx("h4", { children: "Gebäude" }),
      R.flatMap((L) => (L.houseAddons || []).filter((K) => K.enabled !== !1 && K.kind !== "pv").map((K) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => K.entityId ? c({ entityId: K.entityId, label: K.label }) : x(L.id), children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          K.kind === "wallbox" ? "ϟ" : K.kind === "klima" ? "❄" : K.kind === "grid" ? "⌁" : "◉",
          " ",
          K.label
        ] }),
        /* @__PURE__ */ u.jsx("b", { children: K.entityId ? Ms(h, K.entityId) : "›" })
      ] }, K.id)))
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const Im = [
  { name: "Wasser & Wärmespeicher", ids: ["wassertank", "schichtspeicher", "warmwasserspeicher"] },
  { name: "Wärmeerzeugung", ids: ["pelletheizung", "holzvergaser", "gasheizung", "oelheizung", "waermepumpe", "solarthermie", "heizstab"] },
  { name: "Pumpen, Ventile & Heizkreis", ids: ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermetauscher", "heizkreis", "waermemengenzaehler"] },
  { name: "Strom & Erzeugung", ids: ["stromnetz", "pv_anlage", "wechselrichter", "batteriespeicher", "stromzaehler", "wallbox", "verbraucher", "windkraftanlage", "wasserkraftanlage"] },
  { name: "Sensorik & Anzeige", ids: ["temperatursensor", "messwertanzeige", "statusanzeige", "diagramm", "textfeld"] }
], $m = (o) => /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 140 115", "aria-label": o, children: [
  /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsxs("linearGradient", { id: "gallery-tank-" + o, x1: "0", x2: "1", children: [
    /* @__PURE__ */ u.jsx("stop", { stopColor: "#385065" }),
    /* @__PURE__ */ u.jsx("stop", { offset: ".46", stopColor: o === "warmwasserspeicher" ? "#c18a65" : "#7793a4" }),
    /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#31485b" })
  ] }) }),
  /* @__PURE__ */ u.jsx("ellipse", { cx: "70", cy: "104", rx: "38", ry: "7", fill: "#060e18", opacity: ".27" }),
  /* @__PURE__ */ u.jsx("rect", { x: "47", y: "26", width: "46", height: "73", rx: "13", fill: "url(#gallery-tank-" + o + ")", stroke: "#b3c9ce", strokeWidth: "1.7" }),
  /* @__PURE__ */ u.jsx("ellipse", { cx: "70", cy: "27", rx: "23", ry: "8", fill: "#92a9b5", stroke: "#cad5d6", strokeWidth: "1.4" }),
  /* @__PURE__ */ u.jsx("ellipse", { cx: "70", cy: "99", rx: "23", ry: "7", fill: "#3c596a" }),
  /* @__PURE__ */ u.jsx("path", { d: "M47 48H93M47 73H93", stroke: "#e1ab83", strokeOpacity: ".46" }),
  /* @__PURE__ */ u.jsx("path", { d: "M47 52H34V63M93 85H106V92", stroke: "#90b3bd", strokeWidth: "5", fill: "none" })
] });
function Fm({ template: o, onAdd: h, style: x, opacity: c }) {
  const f = ["schichtspeicher", "warmwasserspeicher"].includes(o.id);
  return /* @__PURE__ */ u.jsxs("div", { className: "studio-graphic-card", children: [
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphic-art", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 140 115", role: "img", "aria-label": o.label, children: [
      /* @__PURE__ */ u.jsx(s1, { width: 140, height: 115, style: x }),
      /* @__PURE__ */ u.jsx("g", { opacity: c, children: f ? $m(o.id) : /* @__PURE__ */ u.jsx(u1, { type: o.id }) })
    ] }) }),
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphic-name", children: o.label }),
    /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => h(o.id), title: o.label + " zur Anlage hinzufügen", children: [
      /* @__PURE__ */ u.jsx(wm, { size: 14 }),
      " Einfügen"
    ] })
  ] });
}
function Pm({ onClose: o, onAdd: h }) {
  const [x, c] = Le.useState("free"), [f, g] = Le.useState(1);
  return /* @__PURE__ */ u.jsxs("section", { className: "studio-graphics-gallery", role: "region", "aria-label": "Alle Energy Studio Komponentengrafiken", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "studio-graphics-head", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "ENERGY STUDIO · KOMPONENTEN" }),
        /* @__PURE__ */ u.jsx("h2", { children: "Grafikübersicht" }),
        /* @__PURE__ */ u.jsx("p", { children: "Skalierbare 2,5D-Vektorgrafiken. Alle Bauteile kannst du direkt einfügen und später positionieren." })
      ] }),
      /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: o, children: [
        /* @__PURE__ */ u.jsx(gc, { size: 18 }),
        " Zurück zum Editor"
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "studio-gallery-appearance", children: [
      /* @__PURE__ */ u.jsx("span", { children: "Vorschau aller Grafiken:" }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-gallery-choices", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([y, b]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: x === y ? "active" : "", onClick: () => c(y), children: b }, y)) }),
      /* @__PURE__ */ u.jsxs("label", { children: [
        "Deckkraft ",
        /* @__PURE__ */ u.jsxs("strong", { children: [
          Math.round(f * 100),
          " %"
        ] }),
        /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round(f * 100), onChange: (y) => g(Number(y.target.value) / 100) })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphics-scroll", children: Im.map((y) => /* @__PURE__ */ u.jsxs("section", { className: "studio-graphics-section", children: [
      /* @__PURE__ */ u.jsx("h3", { children: y.name }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-graphics-grid", children: y.ids.map((b) => {
        const E = ma.find((R) => R.id === b);
        return E ? /* @__PURE__ */ u.jsx(Fm, { template: E, onAdd: h, style: x, opacity: f }, b) : null;
      }) })
    ] }, y.name)) })
  ] });
}
const Dn = () => {
  var o;
  return ((o = crypto.randomUUID) == null ? void 0 : o.call(crypto)) || Math.random().toString(36).slice(2);
}, oc = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, rc = (o, h) => ["wohnhaus", "gebaude"].includes(o) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(o) ? "display" : h, cc = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, dc = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, Ss = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, Pp = (o) => o === "schichtspeicher" || o === "warmwasserspeicher";
function e1({ value: o, min: h, max: x, onCommit: c }) {
  const [f, g] = Le.useState(String(Math.round(o)));
  Le.useEffect(() => g(String(Math.round(o))), [o]);
  const y = () => {
    const b = Number(f);
    Number.isFinite(b) ? c(Math.max(h, Math.min(x, b))) : g(String(Math.round(o)));
  };
  return /* @__PURE__ */ u.jsx(
    "input",
    {
      type: "number",
      min: h,
      max: x,
      value: f,
      onChange: (b) => g(b.target.value),
      onBlur: y,
      onKeyDown: (b) => {
        b.key === "Enter" && b.currentTarget.blur();
      }
    }
  );
}
function ex({ plant: o, states: h, onSave: x, onClose: c, forceSave: f = !1 }) {
  var Zi, Qi, Mt, Xi, Zn, Qn, xa, Ki, Xn, Ji, Wi;
  const [g, y] = ke.useState(() => structuredClone(o)), [b, E] = ke.useState(null), [R, C] = ke.useState(null), [w, L] = ke.useState(null), [K, pe] = ke.useState(!1), [me, F] = ke.useState([]), [ce, be] = ke.useState(!1), [Oe, Ge] = ke.useState(!1), [Xe, Te] = ke.useState(null), [ue, oe] = ke.useState(null), [Ke, ne] = ke.useState("all"), [we, Je] = ke.useState(""), [Ye, $e] = ke.useState(!1), [qe, Q] = ke.useState(!1), [ae, J] = ke.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [Ne, Ee] = ke.useState(!0), [We, Pe] = ke.useState(!0), [Kt, S] = ke.useState(!1), [B, P] = ke.useState(!1), ee = ke.useMemo(() => Object.entries(h || {}).filter(([d]) => d.startsWith("sensor.") || d.startsWith("binary_sensor.") || d.startsWith("switch.") || d.startsWith("number.")).slice(0, 2e3), [h]), xe = ke.useMemo(() => ma.filter((d) => (Ke === "all" || rc(d.id, d.kind) === Ke) && d.label.toLowerCase().includes(we.toLowerCase())), [Ke, we]), H = g.devices.find((d) => d.id === b), ie = g.lines.find((d) => d.id === R), X = (g.freeLines || []).find((d) => d.id === w), j = (d) => {
    y((m) => d(m)), $e(!0);
  }, z = (d) => {
    b && j((m) => ({ ...m, devices: m.devices.map((A) => A.id === b ? { ...A, ...d } : A) }));
  }, G = (d) => {
    R && j((m) => ({ ...m, lines: m.lines.map((A) => A.id === R ? { ...A, ...d } : A) }));
  }, W = (d) => {
    w && j((m) => ({ ...m, freeLines: (m.freeLines || []).map((A) => A.id === w ? { ...A, ...d } : A) }));
  }, V = (d) => j((m) => {
    var A, q, de;
    return { ...m, sidebar: { width: ((A = m.sidebar) == null ? void 0 : A.width) || 205, widgets: ((q = m.sidebar) == null ? void 0 : q.widgets) || [], showAuto: ((de = m.sidebar) == null ? void 0 : de.showAuto) ?? !0, ...d } };
  }), Y = (d, m) => {
    var A;
    return V({ widgets: (((A = g.sidebar) == null ? void 0 : A.widgets) || []).map((q) => q.id === d ? { ...q, ...m } : q) });
  }, te = async (d, m) => {
    if (!(!H || H.type !== "wohnhaus")) {
      if (!m.type.startsWith("image/")) {
        J("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const A = URL.createObjectURL(m), q = new Image();
        try {
          q.src = A, await q.decode();
        } finally {
          URL.revokeObjectURL(A);
        }
        const de = Math.min(1, 1600 / Math.max(q.naturalWidth, q.naturalHeight)), Ae = document.createElement("canvas");
        Ae.width = Math.round(q.naturalWidth * de), Ae.height = Math.round(q.naturalHeight * de);
        const dt = Ae.getContext("2d");
        if (!dt) throw Error("Canvas nicht verfügbar");
        dt.drawImage(q, 0, 0, Ae.width, Ae.height);
        const xt = Ae.toDataURL("image/jpeg", 0.84);
        if (xt.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        z({ houseImages: { ...H.houseImages, [d]: xt } }), J((d === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (A) {
        J("Bild konnte nicht geladen werden: " + (A instanceof Error ? A.message : "Dateifehler"));
      }
    }
  }, ye = (d, m) => {
    if (!H) return;
    const A = H.ports.map((q) => q.id === d ? { ...q, ...m } : q);
    z({ ports: A });
  }, st = (d, m) => {
    H && z({ temperatures: H.temperatures.map((A) => A.id === d ? { ...A, ...m } : A) });
  }, ct = (d) => {
    const m = g.devices.length, A = g.devices.find((Ae) => Ae.id === b && Ae.type === "gebaude"), q = d !== "gebaude" && d !== "wohnhaus" ? A : void 0, de = r1(d, q ? q.x + 70 : 55 + m % 5 * 170, q ? q.y + 95 : 65 + Math.floor(m / 5) % 3 * 160);
    q && (de.parentId = q.id), j((Ae) => ({ ...Ae, devices: [...Ae.devices, de] })), E(de.id), C(null), L(null), be(!1), Pe(!0), J("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, ot = (d, m) => {
    if (!ue) {
      oe({ device: d, port: m }), J("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const A = $p(g, ue.device, ue.port, d, m);
      j((q) => ({ ...q, lines: [...q.lines, A] })), C(A.id), L(null), E(null), be(!1), J("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (A) {
      J(A instanceof Error ? A.message : "Verbindung nicht möglich");
    }
    oe(null);
  }, Jt = async () => {
    Q(!0);
    try {
      await x(qi(g)), $e(!1), c();
    } catch (d) {
      J("Speichern fehlgeschlagen: " + (d instanceof Error ? d.message : "Bitte erneut versuchen"));
    } finally {
      Q(!1);
    }
  }, dl = () => {
    H ? (j((d) => ({ ...d, lines: d.lines.filter((m) => m.fromId !== H.id && m.toId !== H.id), devices: d.devices.filter((m) => m.id !== H.id).map((m) => m.parentId === H.id ? { ...m, parentId: void 0 } : m) })), E(null)) : ie ? (j((d) => ({ ...d, lines: d.lines.filter((m) => m.id !== ie.id) })), C(null)) : X && (j((d) => ({ ...d, freeLines: (d.freeLines || []).filter((m) => m.id !== X.id) })), L(null));
  }, Hn = () => {
    const d = new Blob([JSON.stringify(g, null, 2)], { type: "application/json" }), m = URL.createObjectURL(d), A = document.createElement("a");
    A.href = m, A.download = "energy-studio-anlage.json", A.click(), setTimeout(() => URL.revokeObjectURL(m), 2e3);
  }, qa = async (d) => {
    var A;
    const m = (A = d.currentTarget.files) == null ? void 0 : A[0];
    if (m) {
      try {
        const q = qi(JSON.parse(await m.text()));
        y(q), $e(!0), E(null), C(null), oe(null), J("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (q) {
        J(q instanceof Error ? q.message : "Ungültige JSON-Datei");
      }
      d.currentTarget.value = "";
    }
  }, Yl = (d, m) => {
    ie && G({ sensors: ie.sensors.map((A) => A.id === d ? { ...A, ...m } : A) });
  }, Vi = () => {
    var m;
    if (!H) return;
    const d = ((m = ma.find((A) => A.id === H.type)) == null ? void 0 : m.kind) === "electric" ? "electric" : "thermal";
    z({ ports: [...H.ports, { id: Dn(), label: "Neuer Anschluss", medium: d, role: "neutral", side: "right", height: 50 }] });
  }, fl = (d) => {
    H && (z({ ports: H.ports.filter((m) => m.id !== d) }), j((m) => ({ ...m, lines: m.lines.filter((A) => !(A.fromId === H.id && A.fromPort === d) && !(A.toId === H.id && A.toPort === d)) })));
  }, Rn = (d, m, A, q) => {
    try {
      const de = $p(g, d, m, A, q);
      j((Ae) => ({ ...Ae, lines: [...Ae.lines, de] })), C(de.id), E(null), oe(null), Pe(!0), J("Verbindung erstellt");
    } catch (de) {
      J(de instanceof Error ? de.message : "Verbindung nicht möglich");
    }
  }, Bn = (d) => {
    pe(!1), F([]), C(d), L(null), E(null), be(!1), Pe(!0);
  }, Ts = (d) => {
    pe(!1), F([]), L(d), C(null), E(null), be(!1), Pe(!0);
  }, Gn = (d) => {
    if (d.length < 2) return;
    const m = d.slice(0, 40).map((q) => ({ x: Math.round(q.x), y: Math.round(q.y) })), A = { id: Dn(), name: "Neonleitung", color: "#6ad9ff", width: 3, glow: !0, points: m };
    j((q) => ({ ...q, freeLines: [...q.freeLines || [], A] })), L(A.id), C(null), E(null), pe(!1), F([]), Pe(!0), J("Neonleitung direkt im Hausbild gezeichnet. Farbe und Stärke rechts einstellen. Danach Speichern.");
  }, Yn = () => {
    if (me.length < 2) {
      J("Mindestens zwei Stellen im Bild anklicken oder mit gedrückter Maus eine Linie zeichnen.");
      return;
    }
    Gn(me);
  }, qn = () => {
    pe(!0), F([]), E(null), C(null), L(null), oe(null), be(!1), J("ZEICHNEN: Auf das Hausbild klicken für Eckpunkte oder mit gedrückter Maustaste eine Linie frei ziehen. Anschließend „Fertig“.");
  }, Vn = (d) => {
    pe(!1), F([]), E(d), C(null), L(null), be(!1), Pe(!0);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ u.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ u.jsxs("span", { className: "studio-toolbar-count", children: [
        g.devices.length,
        " Objekte · ",
        g.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Komponenten", onClick: () => Ee((d) => !d), type: "button", children: "＋" }),
      /* @__PURE__ */ u.jsx("button", { type: "button", className: Oe ? "studio-active" : "", onClick: () => Ge((d) => !d), title: "Alle 3D-Komponentengrafiken ansehen", children: "▦ Grafikübersicht" }),
      /* @__PURE__ */ u.jsx("button", { title: "Eigenschaften", onClick: () => Pe((d) => !d), type: "button", children: "⚙" }),
      /* @__PURE__ */ u.jsx("button", { title: "Sidebar bearbeiten", className: ce ? "studio-active" : "", onClick: () => {
        be(!0), E(null), C(null), L(null), Pe(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ u.jsx("button", { title: "Im Hausbild frei zeichnen", className: K ? "studio-active" : "", onClick: K ? () => {
        pe(!1), F([]), J("Zeichnen abgebrochen.");
      } : qn, type: "button", children: K ? "✕ Zeichnen abbrechen" : "✎ Leitung zeichnen" }),
      K && /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-save", onClick: Yn, disabled: me.length < 2, children: "✓ Leitung fertig" }),
      K && me.length > 0 && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => F((d) => d.slice(0, -1)), children: "↶ Letzter Punkt" }),
      /* @__PURE__ */ u.jsx("button", { title: "Anlage als JSON sichern", onClick: Hn, type: "button", children: "↓" }),
      /* @__PURE__ */ u.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ u.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (d) => {
          qa(d);
        } })
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (y({ schema: 2, name: g.name, devices: [], lines: [] }), $e(!0), E(null), C(null), oe(null), J("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-save", type: "button", onClick: Jt, disabled: !Ye && !f || qe, children: qe ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-close", type: "button", onClick: c, children: "Schließen" })
    ] }),
    Oe ? /* @__PURE__ */ u.jsx(Pm, { onClose: () => Ge(!1), onAdd: (d) => {
      ct(d), Ge(!1);
    } }) : /* @__PURE__ */ u.jsxs("div", { className: "studio-panels", children: [
      Ne && /* @__PURE__ */ u.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ u.jsx("span", { className: "studio-palette-count", children: xe.length })
        ] }),
        /* @__PURE__ */ u.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: we, onChange: (d) => Je(d.target.value) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-category-nav", children: Object.entries(oc).map(([d, m]) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: Ke === d ? "active" : "", onClick: () => ne(d), children: [
          d === "all" ? "▦" : cc[d],
          " ",
          /* @__PURE__ */ u.jsx("span", { children: m })
        ] }, d)) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-catalog", children: (Ke === "all" && !we ? Object.keys(oc).filter((d) => d !== "all") : ["results"]).map((d) => /* @__PURE__ */ u.jsxs("section", { className: "studio-catalog-section", children: [
          d !== "results" && /* @__PURE__ */ u.jsxs("h4", { children: [
            cc[d],
            " ",
            oc[d]
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-catalog-items", children: xe.filter((m) => d === "results" || rc(m.id, m.kind) === d).map((m) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => ct(m.id), children: [
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-symbol", children: cc[rc(m.id, m.kind)] }),
            /* @__PURE__ */ u.jsx("span", { children: m.label }),
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, m.id)) })
        ] }, d)) })
      ] }),
      /* @__PURE__ */ u.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ u.jsx("strong", { children: g.name }),
          /* @__PURE__ */ u.jsx("span", { children: K ? "Zeichnen: klicken = Eckpunkt · Maus ziehen = Freihand" : ue ? "● Zielanschluss wählen" : "Objekte · Neonleitungen · Sensoren ziehen" }),
          ue && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            oe(null), J("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ u.jsx(
          d1,
          {
            plant: g,
            states: h,
            editing: !0,
            selectedDevice: b,
            selectedLine: R,
            selectedFreeLine: w,
            drawing: K,
            drawingPoints: me,
            onDrawPoint: (d) => F((m) => m.length < 40 ? [...m, d] : m),
            onDrawStroke: (d) => Gn(d),
            onPickFreeLine: Ts,
            onMoveFreePoint: (d, m, A) => j((q) => ({ ...q, freeLines: (q.freeLines || []).map((de) => de.id === d ? { ...de, points: de.points.map((Ae, dt) => dt === m ? A : Ae) } : de) })),
            onPickHouseAddon: (d, m) => {
              E(d), Te(m), be(!1), Pe(!0);
            },
            onMoveHouseAddon: (d, m, A, q) => j((de) => ({ ...de, devices: de.devices.map((Ae) => Ae.id === d ? { ...Ae, houseAddons: (Ae.houseAddons || []).map((dt) => dt.id === m ? { ...dt, x: A, y: q } : dt) } : Ae) })),
            onPickDevice: Vn,
            onPickLine: Bn,
            onPickPort: ot,
            onConnectPorts: Rn,
            portEditing: B && !!b,
            onMovePort: (d, m, A, q) => j((de) => ({ ...de, devices: de.devices.map((Ae) => Ae.id === d ? { ...Ae, ports: Ae.ports.map((dt) => dt.id === m ? { ...dt, side: A, height: q } : dt) } : Ae) })),
            onPickLineSensor: (d, m) => {
              C(d), Pe(!0);
            },
            onMoveDevice: (d, m, A) => j((q) => {
              const de = q.devices.find((xt) => xt.id === d);
              if (!de) return q;
              const Ae = m - de.x, dt = A - de.y;
              return { ...q, devices: q.devices.map((xt) => xt.id === d ? { ...xt, x: m, y: A } : de.type === "gebaude" && xt.parentId === d ? { ...xt, x: xt.x + Ae, y: xt.y + dt } : xt) };
            }),
            onAssignParent: (d, m) => j((A) => ({ ...A, devices: A.devices.map((q) => q.id === d ? { ...q, parentId: m } : q) })),
            onResizeDevice: (d, m, A) => j((q) => ({ ...q, devices: q.devices.map((de) => de.id === d ? { ...de, width: m, height: A } : de) })),
            onMoveWaypoint: (d, m, A) => j((q) => ({ ...q, lines: q.lines.map((de) => de.id === d ? { ...de, waypoints: de.waypoints.map((Ae, dt) => dt === m ? A : Ae) } : de) })),
            onAddWaypoint: (d, m) => j((A) => ({ ...A, lines: A.lines.map((q) => q.id === d ? { ...q, waypoints: [...q.waypoints, m] } : q) }))
          }
        ) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-message", children: ae })
      ] }),
      We && /* @__PURE__ */ u.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ u.jsx("h3", { children: ce ? "Seitenleiste" : "Eigenschaften" }),
        ce ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form studio-sidebar-editor", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Sidebar · eigene Einstellungen pro Dashboard-Karte" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite: ",
            ((Zi = g.sidebar) == null ? void 0 : Zi.width) || 205,
            " px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((Qi = g.sidebar) == null ? void 0 : Qi.width) || 205, onChange: (d) => V({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: ((Mt = g.sidebar) == null ? void 0 : Mt.showAuto) !== !1, onChange: (d) => V({ showAuto: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const d = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            V({ showAuto: !1, widgets: g.devices.filter((m) => d.includes(m.type)).map((m) => ({ id: Dn(), kind: "device", title: m.name, deviceId: m.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((d) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => {
            var m;
            return V({ widgets: [...((m = g.sidebar) == null ? void 0 : m.widgets) || [], { id: Dn(), kind: d, title: d === "device" ? "Gerät" : d === "sensor" ? "Livewert" : d === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            d === "device" ? "Gerät" : d === "sensor" ? "Sensor" : d === "clock" ? "Uhrzeit" : "Text"
          ] }, d)) }),
          (((Xi = g.sidebar) == null ? void 0 : Xi.widgets) || []).map((d, m) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsxs("strong", { children: [
                m + 1,
                ". ",
                d.title
              ] }),
              /* @__PURE__ */ u.jsx("button", { title: "Entfernen", type: "button", onClick: () => V({ widgets: g.sidebar.widgets.filter((A) => A.id !== d.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (A) => Y(d.id, { enabled: A.target.checked }) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ u.jsx("input", { value: d.title, onChange: (A) => Y(d.id, { title: A.target.value }) })
            ] }),
            d.kind === "device" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ u.jsxs("select", { value: d.deviceId || "", onChange: (A) => Y(d.id, { deviceId: A.target.value }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "Bitte auswählen" }),
                g.devices.map((A) => /* @__PURE__ */ u.jsx("option", { value: A.id, children: A.name }, A.id))
              ] })
            ] }),
            d.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (A) => Y(d.id, { entityId: A.target.value }) })
            ] }),
            d.kind === "text" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ u.jsx("textarea", { rows: 3, value: d.text || "", maxLength: 400, onChange: (A) => Y(d.id, { text: A.target.value }) })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: m === 0, onClick: () => {
                const A = [...g.sidebar.widgets];
                [A[m - 1], A[m]] = [A[m], A[m - 1]], V({ widgets: A });
              }, children: "↑" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: m === g.sidebar.widgets.length - 1, onClick: () => {
                const A = [...g.sidebar.widgets];
                [A[m], A[m + 1]] = [A[m + 1], A[m]], V({ widgets: A });
              }, children: "↓" })
            ] })
          ] }, d.id))
        ] }) : H ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: (Zn = ma.find((d) => d.id === H.type)) == null ? void 0 : Zn.label }),
          H.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ u.jsxs("select", { value: H.parentId || "", onChange: (d) => z({ parentId: d.target.value || void 0 }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "", children: "Ohne Gruppe" }),
              g.devices.filter((d) => d.type === "gebaude").map((d) => /* @__PURE__ */ u.jsx("option", { value: d.id, children: d.name }, d.id))
            ] })
          ] }),
          H.type === "gebaude" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              g.devices.filter((d) => d.parentId === H.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Ee(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          H.type === "wohnhaus" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "⌂ Tag- und Nachtansicht" }),
            /* @__PURE__ */ u.jsx("small", { children: "Deine Hausbilder bleiben privat in der Anlagenkonfiguration und werden nicht im öffentlichen GitHub-Repository gespeichert. Für Synchronisation die HA-Integration verwenden." }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Helles Tagesbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (d) => {
                var A;
                const m = (A = d.currentTarget.files) == null ? void 0 : A[0];
                m && te("day", m), d.currentTarget.value = "";
              } })
            ] }),
            ((Qn = H.houseImages) == null ? void 0 : Qn.day) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ houseImages: { ...H.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (d) => {
                var A;
                const m = (A = d.currentTarget.files) == null ? void 0 : A[0];
                m && te("night", m), d.currentTarget.value = "";
              } })
            ] }),
            ((xa = H.houseImages) == null ? void 0 : xa.night) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ houseImages: { ...H.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ u.jsxs("select", { value: ((Ki = H.houseImages) == null ? void 0 : Ki.mode) || "auto", onChange: (d) => z({ houseImages: { ...H.houseImages, mode: d.target.value } }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ u.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ u.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((Xn = H.houseImages) == null ? void 0 : Xn.mode) || "auto") === "auto" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Ji = H.houseImages) == null ? void 0 : Ji.dayFrom) ?? 7, onChange: (d) => z({ houseImages: { ...H.houseImages, dayFrom: Math.min(23, Math.max(0, Number(d.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Wi = H.houseImages) == null ? void 0 : Wi.nightFrom) ?? 19, onChange: (d) => z({ houseImages: { ...H.houseImages, nightFrom: Math.min(23, Math.max(0, Number(d.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ u.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ u.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: Object.keys(dc).filter((d) => d !== "pv").map((d) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => z({ houseAddons: [...H.houseAddons || [], { id: Dn(), kind: d, label: dc[d] + " " + ((H.houseAddons || []).filter((m) => m.kind === d).length + 1), x: d === "sensor" ? 45 : d === "wallbox" ? 79 : d === "klima" ? 65 : d === "grid" ? 10 : 65, y: d === "sensor" ? 48 : d === "wallbox" ? 70 : d === "klima" ? 74 : d === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              dc[d]
            ] }, d)) }),
            (H.houseAddons || []).map((d) => /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ u.jsxs("summary", { children: [
                Xe === d.id ? "◎ " : d.enabled === !1 ? "○ " : "● ",
                d.label
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, label: m.target.value } : A) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, enabled: m.target.checked } : A) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: d.x, onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, x: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : A) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: d.y, onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, y: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : A) }) })
                ] })
              ] }),
              d.kind !== "sensor" && d.kind !== "pv" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Symbolgröße ",
                d.size || 1,
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: d.size || 1, onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, size: Number(m.target.value) } : A) }) })
              ] }),
              d.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, display: m.target.value } : A) }), children: Object.entries(Ss).map(([m, A]) => /* @__PURE__ */ u.jsx("option", { value: m, children: A }, m)) })
              ] }),
              d.kind === "pv" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "12", value: d.cols || 4, onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, cols: Math.min(12, Math.max(1, Number(m.target.value) || 1)) } : A) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "8", value: d.rows || 2, onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, rows: Math.min(8, Math.max(1, Number(m.target.value) || 1)) } : A) }) })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (m) => z({ houseAddons: H.houseAddons.map((A) => A.id === d.id ? { ...A, entityId: m.target.value } : A) }) })
              ] }),
              /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: () => z({ houseAddons: H.houseAddons.filter((m) => m.id !== d.id) }), children: "Element entfernen" })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Darstellung" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([d, m]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: (H.visualStyle || "free") === d ? "active" : "", onClick: () => z({ visualStyle: d }), children: m }, d)) }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Deckkraft: ",
            Math.round((H.visualOpacity ?? 1) * 100),
            " %",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((H.visualOpacity ?? 1) * 100), onChange: (d) => z({ visualOpacity: Number(d.target.value) / 100 }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Weicher Objektschatten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: H.visualShadow !== !1, onChange: (d) => z({ visualShadow: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("small", { children: "Freigestellt: nur das Objekt. Sockel: 3D-Plattform. Rahmen: dunkle Glas-Kachel. Alle Einstellungen gelten nur für dieses Objekt." }),
          /* @__PURE__ */ u.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: H.name, onChange: (d) => z({ name: d.target.value }) })
          ] }),
          H.entityId && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ u.jsx("select", { value: H.display || "value", onChange: (d) => z({ display: d.target.value }), children: Object.entries(Ss).map(([d, m]) => /* @__PURE__ */ u.jsx("option", { value: d, children: m }, d)) })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ u.jsx(e1, { value: H.width, min: 65, max: 800, onCommit: (d) => z({ width: d }) }, H.id + "-w")
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ u.jsx(e1, { value: H.height, min: 70, max: 650, onCommit: (d) => z({ height: d }) }, H.id + "-h")
            ] })
          ] }),
          (Pp(H.type) || H.type === "wassertank") && /* @__PURE__ */ u.jsxs("label", { children: [
            H.type === "wassertank" ? "Tankvolumen (L)" : "Speichervolumen (L)",
            /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", value: H.volumeLiters || 0, onChange: (d) => z({ volumeLiters: Number(d.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(H.type) && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: H.showStatus !== !1, onChange: (d) => z({ showStatus: d.target.checked }) })
          ] }),
          H.type === "wassertank" && /* @__PURE__ */ u.jsx("small", { children: "Regenwasser-/Brauchwassertank. Der Hauptsensor kann z. B. sensor.regenwasser_fuellstand (%, L oder m³) sein." }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            H.type === "wassertank" ? "Füllstandsensor" : "Hauptsensor",
            " ",
            /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: H.entityId || "", onChange: (d) => z({ entityId: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", className: "studio-section-toggle" + (B ? " active" : ""), onClick: () => P((d) => !d), children: [
            "◎ Anschlüsse (",
            H.ports.length,
            ") ",
            B ? "· Ziehen aktiv" : "⌄"
          ] }),
          B && /* @__PURE__ */ u.jsxs("div", { className: "studio-collapsible", children: [
            H.ports.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => fl(d.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (m) => ye(d.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ u.jsxs("select", { value: d.role, disabled: d.medium === "electric", onChange: (m) => ye(d.id, { role: m.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Seite",
                  /* @__PURE__ */ u.jsxs("select", { value: d.side, onChange: (m) => ye(d.id, { side: m.target.value }), children: [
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
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (m) => ye(d.id, { height: Number(m.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: Vi, children: "＋ Anschluss" })
          ] }),
          Pp(H.type) && /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              H.temperatures.length,
              ")"
            ] }),
            H.temperatures.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ temperatures: H.temperatures.filter((m) => m.id !== d.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (m) => st(d.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: d.entityId, onChange: (m) => st(d.id, { entityId: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (m) => st(d.id, { display: m.target.value }), children: Object.entries(Ss).map(([m, A]) => /* @__PURE__ */ u.jsx("option", { value: m, children: A }, m)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Messhöhe ",
                d.height,
                "% (0% oben)",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (m) => st(d.id, { height: Number(m.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ temperatures: [...H.temperatures, { id: Dn(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: dl, children: "✕ Löschen" })
        ] }) : X ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Freie Neonleitung" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: X.name, onChange: (d) => W({ name: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Farbe",
            /* @__PURE__ */ u.jsx("input", { type: "color", value: X.color, onChange: (d) => W({ color: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite ",
            X.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "20", value: X.width, onChange: (d) => W({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Neon-Leuchten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: X.glow !== !1, onChange: (d) => W({ glow: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("strong", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => W({ points: [...X.points, { x: Math.round(X.points.at(-1).x + 40), y: Math.round(X.points.at(-1).y + 25) }] }), children: "＋ Weiteren Punkt hinzufügen" }),
          X.points.map((d, m) => /* @__PURE__ */ u.jsx("div", { className: "studio-subpanel", children: /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              "Punkt ",
              m + 1,
              " (",
              Math.round(d.x),
              " / ",
              Math.round(d.y),
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", disabled: X.points.length <= 2, onClick: () => W({ points: X.points.filter((A, q) => q !== m) }), children: "×" })
          ] }) }, m)),
          /* @__PURE__ */ u.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: dl, children: "Leitung entfernen" })
        ] }) : ie ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            ie.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          ie.medium === "thermal" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ u.jsxs("select", { value: ie.role, onChange: (d) => G({ role: d.target.value }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Dicke der Leitung: ",
            ie.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: ie.width, onChange: (d) => G({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const d = g.devices.find((A) => A.id === ie.fromId), m = g.devices.find((A) => A.id === ie.toId);
            G({ waypoints: [...ie.waypoints, { x: (((d == null ? void 0 : d.x) || 0) + ((m == null ? void 0 : m.x) || 400)) / 2, y: (((d == null ? void 0 : d.y) || 0) + ((m == null ? void 0 : m.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          ie.waypoints.map((d, m) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              m + 1,
              ": ",
              Math.round(d.x),
              " / ",
              Math.round(d.y)
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ waypoints: ie.waypoints.filter((A, q) => q !== m) }), children: "×" })
          ] }, m)),
          /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "◎ Sensoren (",
              ie.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G(Gm(ie)), children: "＋ Sensor an Leitung" }),
            ie.sensors.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ sensors: ie.sensors.filter((m) => m.id !== d.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (m) => Yl(d.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", value: d.entityId, placeholder: "sensor.vorlauf", onChange: (m) => Yl(d.id, { entityId: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (m) => Yl(d.id, { display: m.target.value }), children: Object.entries(Ss).map(([m, A]) => /* @__PURE__ */ u.jsx("option", { value: m, children: A }, m)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(d.position * 100),
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(d.position * 100), onChange: (m) => Yl(d.id, { position: Number(m.target.value) / 100 }) })
              ] })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: dl, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ u.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ u.jsx("datalist", { id: "studio-entities", children: ee.map(([d, m]) => {
          var A;
          return /* @__PURE__ */ u.jsx("option", { value: d, label: ((A = m.attributes) == null ? void 0 : A.friendly_name) || d }, d);
        }) }),
        Kt && /* @__PURE__ */ u.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ u.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ u.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => S((d) => !d), children: Kt ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const h1 = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}:host{--es-bg:#151827;--es-panel:#1c2633;--es-border:#303f50}ha-card{background:linear-gradient(140deg,#171927,#141725 65%,#131825);border-color:#292f42}.es-flow-layout{border:none;background:transparent;gap:10px;overflow:visible;margin-top:3px}.es-flow-canvas{border:0;border-radius:12px;min-width:0;background:radial-gradient(ellipse at 48% 51%,#1b2133,#171827 58%,#131725)}.es-flow-canvas .es-diagram{background:transparent;border:0;min-height:320px}.es-flow-sidebar{border:1px solid #293749;border-radius:11px;background:linear-gradient(180deg,#1d2636,#151e2c);box-shadow:0 12px 30px #080f1854}.es-flow-sidebar-time,.es-flow-sidebar-text{border:1px solid #2b4154;border-radius:9px;background:#1a2939;padding:12px;margin:2px 0}.es-flow-sidebar-time{display:flex;align-items:center;gap:7px;color:#a6cad3;font-size:11px}.es-flow-sidebar-time strong{margin-left:auto;color:#f5e1ba;font-size:16px}.es-flow-sidebar-text strong{font-size:11px;color:#e3edf6}.es-flow-sidebar-text p{font-size:11px;color:#b1c3d0;white-space:pre-wrap;line-height:1.55;margin:5px 0 0}.es-studio-svg .es-studio-object-view{transition:filter .15s ease}.es-flow-canvas .es-studio-svg{max-height:620px}@container (max-width:620px){.es-flow-layout{overflow:hidden;gap:0}.es-flow-sidebar{width:100%!important;border-radius:9px 9px 0 0;max-height:270px}.es-flow-canvas .es-diagram{min-height:180px}}:host{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.es-head{padding:18px 23px 15px}.es-brand{font-size:17px;letter-spacing:.2px;font-weight:750;gap:11px}.es-status{font-size:12px}.es-page-name{font-size:12px;letter-spacing:.3px;text-transform:none;font-weight:650;color:#b8c6d5;padding:0 23px 16px}.es-storage-state{font-size:12px}.es-open-editor,.es-flow-sidebar-toggle{min-height:39px;font-size:13px;border-radius:11px;padding:9px 13px;background:#26394d;border-color:#3d566d;gap:8px}.es-open-editor:hover,.es-flow-sidebar-toggle:hover{background:#324e60;border-color:#689c9f}.es-flow-layout{gap:13px;margin:2px 14px 16px}.es-flow-sidebar{padding:17px 12px 14px;border-radius:14px;gap:11px;min-width:0}.es-flow-sidebar-head{font-size:15px;letter-spacing:-.1px}.es-flow-sidebar-subtitle,.es-flow-sidebar-empty{font-size:12px}.es-flow-sidebar-list{gap:7px;max-height:430px}.es-flow-sidebar-item{padding:10px;gap:10px;min-height:60px;border-radius:11px;background:#1e3042}.es-flow-sidebar-icon{padding:8px;border-radius:9px}.es-flow-sidebar-item-title{font-size:13px;font-weight:650;line-height:1.35}.es-flow-sidebar-item-title small{font-size:11px;margin-top:3px;color:#9eb4c6}.es-flow-sidebar-item strong{font-size:12px;max-width:95px}.es-flow-sidebar-block h4{font-size:12px}.es-flow-sidebar-addon{font-size:12px;padding:11px 5px}.es-flow-sidebar-addon b{font-size:12px}.es-flow-sidebar-bottom{font-size:10px}.es-flow-sidebar-time,.es-flow-sidebar-text{padding:14px}.es-flow-sidebar-time{font-size:13px}.es-flow-sidebar-time strong{font-size:20px}.es-flow-sidebar-text strong{font-size:13px}.es-flow-sidebar-text p{font-size:12px}.es-object-sheet{font-size:14px;font-family:inherit}.es-object-head{padding:24px}.es-object-head small{font-size:12px;letter-spacing:.8px}.es-object-head h2{font-size:24px;letter-spacing:-.35px}.es-object-head span{font-size:13px}.es-object-scroll{padding:20px 24px 36px}.es-object-scroll h3{font-size:15px;margin-top:24px}.es-object-stat{font-size:14px;padding:14px 9px}.es-object-stat strong{font-size:14px}.es-object-note{font-size:12px;line-height:1.6}.es-sensor-title h3{font-size:22px}.es-sensor-title small{font-size:12px}.es-sensor-primary span{font-size:13px}.es-sensor-primary strong{font-size:30px}.es-sensor-meta span{font-size:13px}.es-sensor-subtitle button,.es-sensor-foot,.es-sensor-note{font-size:12px}.es-mobile-row{font-size:13px}.es-hint{font-size:12px}.es-start-empty strong{font-size:18px}.es-start-empty span,.es-start-empty button{font-size:14px}.es-editor{font-family:inherit;font-size:14px}.es-editor label{font-size:13px}.es-editor input,.es-editor select{font-size:14px;min-height:42px}.es-editor small{font-size:12px}:host button:focus-visible,:host input:focus-visible,:host select:focus-visible{outline:2px solid #80d5bf;outline-offset:2px}@container (max-width:620px){.es-head{padding:15px 14px 12px}.es-brand{font-size:15px}.es-page-name{padding:0 14px 12px;font-size:12px}.es-flow-layout{margin:0 8px 10px}.es-flow-sidebar{padding:12px}.es-flow-sidebar-item{min-height:52px}}.es-flow-layout{align-items:flex-start;gap:14px}.es-flow-sidebar{align-self:flex-start;min-height:0;height:auto;max-height:min(78vh,650px);overflow-y:auto;box-shadow:0 12px 30px #04091432}.es-flow-sidebar-list{max-height:unset;overflow:visible}.es-flow-sidebar-bottom{padding-top:18px;margin-top:8px}.es-flow-canvas{align-self:stretch;min-height:unset;display:block;background:transparent}.es-flow-canvas .es-diagram{min-height:unset;display:block;padding:0 9px}.es-flow-canvas .es-studio-svg{max-height:min(73vh,740px);width:100%;height:auto;overflow:visible}.es-page-name{padding-bottom:10px}.es-hint{margin:0 16px 10px;padding:8px 11px;background:#1a253125;border-top:1px solid #29384722;border-radius:8px}@container (max-width:620px){.es-flow-layout{display:flex;flex-direction:column;align-items:stretch}.es-flow-sidebar{align-self:stretch;max-height:300px;width:100%!important}.es-flow-canvas{align-self:stretch}.es-flow-canvas .es-studio-svg{max-height:60vh}}", tx = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}.studio-editor{background:#121928}.studio-toolbar{background:#192534}.studio-editor button.studio-active{color:#c8f2e7;border-color:#528d82;background:#24453f}.studio-editor input[type=file]{font-size:10px;min-width:0;padding:7px;background:#172b38;cursor:pointer}.studio-editor input[type=color]{height:38px;cursor:pointer;padding:3px;background:#162737}.studio-editor textarea{min-width:0;width:100%;background:#121f2c;color:#e3edf6;border:1px solid #405b72;border-radius:6px;padding:8px;resize:vertical;font:inherit}.studio-image-loaded{display:flex;gap:6px;align-items:center;justify-content:space-between;font-size:10px;color:#9be0c3}.studio-image-loaded button{font-size:10px;padding:6px}.studio-house-settings{background:#172a38;border-color:#34546a}.studio-sidebar-editor .studio-subpanel{background:#1b2f3e;border:1px solid #395366}.studio-sidebar-editor .studio-subhead{justify-content:space-between}.studio-house-settings>strong{font-size:12px}.studio-house-settings>small{font-size:10px;line-height:1.6}.es-studio-svg.editing{background:radial-gradient(ellipse at center,#1d2333,#141826 75%)}.studio-canvas{background:radial-gradient(ellipse at center,#1c2030,#111522)}.studio-editor{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.45;letter-spacing:0;color:#e7edf5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.studio-toolbar{padding:15px 19px;gap:9px;background:linear-gradient(180deg,#1d2939,#172231);border-bottom:1px solid #29394a}.studio-toolbar-title strong{font-size:16px;letter-spacing:.75px;font-weight:750}.studio-toolbar-title span{font-size:12px;letter-spacing:.4px}.studio-toolbar-count{font-size:12px;color:#a6b9c9}.studio-editor button,.studio-editor .studio-import{font-size:13px;font-weight:550;padding:10px 12px;min-height:40px;border-radius:11px;border:1px solid #385063;background:linear-gradient(180deg,#293b4d,#233344);color:#e5edf5;transition:background .15s ease,border-color .15s ease,transform .15s ease}.studio-editor button:hover,.studio-editor .studio-import:hover{background:#345065;border-color:#5e8190}.studio-editor button:focus-visible,.studio-editor input:focus-visible,.studio-editor select:focus-visible,.studio-editor textarea:focus-visible{outline:2px solid #83c8c0;outline-offset:2px}.studio-editor .studio-save,.studio-editor button.studio-save{background:#477a6d;border-color:#6aab91;color:#f5fff9;font-weight:700}.studio-editor button.studio-save:hover{background:#569281}.studio-editor button.studio-close{border-color:#66515d;background:#332b39}.studio-palette{width:274px;padding:18px 14px;background:#172333}.studio-inspector{width:336px;padding:18px 17px;background:#172333}.studio-palette h3,.studio-inspector h3{font-size:17px;font-weight:725;letter-spacing:-.25px;line-height:1.4;margin-bottom:15px}.studio-palette-count{font-size:12px;padding:3px 8px}.studio-palette .studio-search{min-height:44px;font-size:14px;padding:10px 12px;border-radius:12px}.studio-category-nav{gap:7px;margin-bottom:19px}.studio-category-nav button,.studio-editor .studio-category-nav button{font-size:12px;font-weight:580;min-height:43px;padding:10px 9px;border-radius:10px;background:#203044}.studio-category-nav button.active,.studio-editor .studio-category-nav button.active{background:#23453f;border-color:#538778;color:#d9f9e9}.studio-catalog{gap:20px}.studio-catalog-section h4,.studio-inspector h4{font-size:11px;letter-spacing:.7px;font-weight:750;color:#a4b9c8}.studio-catalog-items{gap:7px}.studio-catalog-items button,.studio-editor .studio-catalog-items button{padding:12px 10px;min-height:48px;font-size:13px;font-weight:570;background:#1e3041;border:1px solid #35485a;border-radius:11px}.studio-item-symbol{font-size:20px;width:28px;color:#a5d4cb}.studio-item-add{font-size:18px}.studio-work-header{padding:13px 17px;background:#182638;gap:12px}.studio-work-header strong{font-size:15px;font-weight:700}.studio-work-header span{font-size:12px}.studio-message{padding:12px 16px;font-size:12px;line-height:1.5;min-height:44px}.studio-inspector-form{gap:13px}.studio-inspector-form>label,.studio-subpanel label,.studio-addon>label,.studio-sidebar-editor label{font-size:13px;color:#c1d0dd;gap:7px;line-height:1.4}.studio-inspector-form input,.studio-inspector-form select,.studio-inspector-form textarea,.studio-subpanel input,.studio-subpanel select,.studio-subpanel textarea{font-size:14px;min-height:43px;padding:10px 11px;background:#111e2c;border:1px solid #43576a;border-radius:10px;color:#edf4fb}.studio-inspector-form input[type=range],.studio-subpanel input[type=range]{min-height:24px;padding:0;accent-color:#79c7af}.studio-inspector-form input[type=checkbox],.studio-subpanel input[type=checkbox]{min-height:20px;width:20px;height:20px;accent-color:#79c7af}.studio-inspector-form input[type=file],.studio-subpanel input[type=file]{font-size:12px}.studio-inspector-form h4,.studio-legend h4{font-size:12px;font-weight:740;margin:16px 0 0}.studio-kind{font-size:13px;font-weight:660;background:#24374a;border:1px solid #354c5d;padding:11px 12px;border-radius:10px}.studio-columns{gap:10px}.studio-subpanel{padding:13px;gap:11px;border-radius:12px;background:#1f3042;border-color:#3b4e60}.studio-subhead strong{font-size:13px}.studio-setting-row{padding:12px 13px;border-radius:11px}.studio-accordion{padding:11px;border-radius:12px;gap:10px;background:#1d3043}.studio-accordion>summary{font-size:13px;padding:10px 6px}.studio-editor .studio-addon-actions button{font-size:12px;min-height:48px;padding:9px}.studio-house-settings>strong{font-size:14px}.studio-house-settings>small,.studio-sidebar-editor small,.studio-palette p{font-size:12px;line-height:1.6;color:#adc0cd}.studio-empty{font-size:13px;line-height:1.7}.studio-image-loaded{font-size:12px}.studio-editor .studio-subhead button{font-size:17px;min-height:32px}@media(max-width:1100px){.studio-palette{width:245px}.studio-inspector{width:300px}}@media(max-width:750px){.studio-toolbar{padding:10px}.studio-palette{position:absolute;width:min(290px,86vw);top:0;bottom:0;z-index:5}.studio-inspector{position:absolute;width:min(332px,90vw);top:0;bottom:0;z-index:5}.studio-toolbar-title strong{font-size:14px}}.studio-graphics-gallery{flex:1;min-height:0;display:flex;flex-direction:column;background:#141e2b;color:#e8f0f7}.studio-graphics-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:20px 25px;border-bottom:1px solid #2d4154;background:linear-gradient(180deg,#1d2b3c,#152131)}.studio-graphics-head small{color:#7ac4b2;letter-spacing:1.2px;font-size:11px;font-weight:700}.studio-graphics-head h2{margin:4px 0;font-size:23px;letter-spacing:-.3px}.studio-graphics-head p{margin:0;color:#a6bbc9;font-size:13px;line-height:1.5}.studio-graphics-head button{display:flex;align-items:center;gap:7px;white-space:nowrap}.studio-graphics-scroll{overflow:auto;flex:1;padding:20px 25px 35px}.studio-graphics-section{margin:0 0 25px}.studio-graphics-section h3{margin:0 0 13px;font-size:15px;font-weight:750;color:#c5d5df}.studio-graphics-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:13px}.studio-graphic-card{min-width:0;background:linear-gradient(160deg,#203247,#1b2939);border:1px solid #344d60;border-radius:15px;padding:14px;display:flex;flex-direction:column;align-items:center;gap:10px;transition:border-color .15s,background .15s}.studio-graphic-card:hover{border-color:#6baca2;background:linear-gradient(160deg,#28445a,#1c3442)}.studio-graphic-art{height:130px;width:100%;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#2c4053 2%,transparent 73%)}.studio-graphic-art svg{width:140px;height:115px;max-width:100%;overflow:visible}.studio-graphic-name{font-size:13px;text-align:center;font-weight:650;min-height:22px}.studio-editor .studio-graphic-card button{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;background:#29483f;border:1px solid #417765;color:#c8f6df;font-size:12px}.studio-editor .studio-graphic-card button:hover{background:#356655}@media(max-width:750px){.studio-graphics-head{padding:14px;flex-direction:column}.studio-graphics-scroll{padding:14px}.studio-graphics-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.studio-graphic-art{height:100px}.studio-graphic-art svg{width:115px;height:94px}}.studio-presentation{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.studio-editor .studio-presentation button{font-size:11px;padding:8px 4px;line-height:1.2;min-height:43px;background:#1a2c3c;border-color:#38536a}.studio-editor .studio-presentation button.active{background:#315c54;border-color:#7bccb6;color:#e5fff2}.studio-gallery-appearance{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:13px 25px;background:#1a2938;border-bottom:1px solid #344757}.studio-gallery-appearance>span{font-size:12px;font-weight:650;color:#c2d6e0}.studio-gallery-choices{display:flex;gap:6px;flex-wrap:wrap}.studio-editor .studio-gallery-choices button{font-size:11px;min-height:33px;padding:7px 10px}.studio-editor .studio-gallery-choices button.active{background:#356158;color:#e1fff5;border-color:#76c0b5}.studio-gallery-appearance label{display:flex;align-items:center;gap:7px;margin-left:auto;font-size:12px}.studio-gallery-appearance input[type=range]{width:130px;accent-color:#79d9be}';
function hc(o) {
  return "energy-studio-project-v2:" + (o.project_id || "main");
}
function lx(o) {
  try {
    if (o.plant) {
      const h = Rm(o.plant);
      return h.devices.length === 7 && h.pipes.length === 5 && h.devices.every((c) => {
        var g;
        const f = o1.devices.find((y) => y.id === c.id);
        return f && f.type === c.type && f.name === c.name && f.x === c.x && f.y === c.y && !((g = c.bindings) != null && g.primary);
      }) ? structuredClone(fc) : Ym(h);
    }
  } catch {
  }
  return structuredClone(fc);
}
function t1(o) {
  try {
    const h = localStorage.getItem(hc(o));
    if (h) {
      const x = qi(JSON.parse(h));
      return x.devices.length === 7 && x.lines.length === 5 && x.devices.every((f) => {
        const g = o1.devices.find((y) => y.id === f.id);
        return g && g.name === f.name && g.x === f.x && g.y === f.y && !f.entityId && !f.parentId && f.temperatures.every((y) => !y.entityId);
      }) ? structuredClone(fc) : x;
    }
  } catch (h) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", h);
  }
  return lx(o);
}
function l1(o, h) {
  var c, f;
  if (!h) return "–";
  const x = (c = o == null ? void 0 : o.states) == null ? void 0 : c[h];
  return !x || ["unknown", "unavailable"].includes(x.state) ? "–" : x.state + ((f = x.attributes) != null && f.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "");
}
function ax({ config: o, hass: h }) {
  var Ke;
  const [x, c] = Le.useState(null), [f, g] = Le.useState(null), y = Le.useRef(null), [b, E] = Le.useState(() => t1(o)), [R, C] = Le.useState(!1), [w, L] = Le.useState(!0), [K, pe] = Le.useState(""), [me, F] = Le.useState("loading"), [ce, be] = Le.useState(!1), Oe = Le.useRef(0), Ge = Le.useRef(null), Xe = o.project_id || "main";
  Le.useEffect(() => {
    let ne = !0;
    const we = t1(o);
    E(we), F("loading"), be(!1), Oe.current = 0;
    const Je = h == null ? void 0 : h.callWS;
    if (!Je) {
      F("local");
      return;
    }
    return Je({ type: "energy_studio/get_plant", project_id: Xe }).then((Ye) => {
      ne && (Oe.current = Ye.revision, Ye.plant && E(qi(Ye.plant)), be(!Ye.plant && we.devices.length > 0), F("connected"), !Ye.plant && we.devices.length > 0 ? pe("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : pe(""));
    }).catch(() => {
      ne && (F("local"), pe("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      ne = !1;
    };
  }, [Xe, h == null ? void 0 : h.callWS]), Le.useEffect(() => {
    const ne = Ge.current;
    ne && (R && !ne.open && ne.showModal(), !R && ne.open && ne.close());
  }, [R]), Le.useEffect(() => {
    const ne = y.current;
    ne && (f && !ne.open && ne.showModal(), !f && ne.open && ne.close());
  }, [f]);
  const Te = b, ue = async (ne) => {
    const we = qi(ne), Je = h == null ? void 0 : h.callWS;
    if (Je && me === "connected") {
      const Ye = await Je({
        type: "energy_studio/save_plant",
        project_id: Xe,
        plant: we,
        revision: Oe.current
      });
      Oe.current = Ye.revision, E(we), be(!1);
      try {
        localStorage.setItem(hc(o), JSON.stringify(we));
      } catch {
      }
      pe("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(hc(o), JSON.stringify(we)), E(we), pe("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, oe = ((Ke = h == null ? void 0 : h.user) == null ? void 0 : Ke.is_admin) !== !1;
  return Le.createElement("ha-card", null, /* @__PURE__ */ u.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-head", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "es-brand", children: [
        /* @__PURE__ */ u.jsx(mc, { size: 19 }),
        o.title || "ENERGY STUDIO"
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "es-status", children: [
          /* @__PURE__ */ u.jsx("b", { children: "●" }),
          " ",
          h ? "Home Assistant" : "Vorschau"
        ] }),
        b.devices.length > 0 && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => L((ne) => !ne), title: w ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ u.jsx(Sm, { size: 15 }),
          /* @__PURE__ */ u.jsx("span", { children: "Übersicht" })
        ] }),
        oe && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => C(!0), children: [
          /* @__PURE__ */ u.jsx(zm, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ u.jsx("span", { className: "es-storage-state es-storage-" + me, children: me === "connected" ? "● HA verbunden" : me === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    b.devices.length === 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ u.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ u.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => C(!0), children: "Anlage erstellen" })
    ] }),
    b.devices.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-layout", children: [
      w && /* @__PURE__ */ u.jsx(Wm, { plant: b, states: h == null ? void 0 : h.states, onSelect: g, onSensor: c, onClose: () => L(!1) }),
      /* @__PURE__ */ u.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ u.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ u.jsx(d1, { plant: Te, states: h == null ? void 0 : h.states, hass: h, onOpenSensor: c, onOpenDevice: g }) }) })
    ] }),
    b.devices.length > 0 && /* @__PURE__ */ u.jsx("div", { className: "es-mobile", children: b.devices.map((ne) => /* @__PURE__ */ u.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ u.jsx("span", { children: ne.name }),
      /* @__PURE__ */ u.jsx("small", { children: ne.entityId ? l1(h, ne.entityId) : ne.temperatures.find((we) => we.entityId) ? l1(h, ne.temperatures.find((we) => we.entityId).entityId) : "–" })
    ] }, ne.id)) }),
    K && /* @__PURE__ */ u.jsx("div", { className: "es-hint", children: K }),
    /* @__PURE__ */ u.jsx("dialog", { ref: y, className: "es-object-dialog", onClose: () => g(null), onClick: (ne) => {
      ne.target === ne.currentTarget && g(null);
    }, children: f && b.devices.find((ne) => ne.id === f) && /* @__PURE__ */ u.jsx(
      Qm,
      {
        plant: b,
        device: b.devices.find((ne) => ne.id === f),
        hass: h,
        onClose: () => g(null),
        onSensor: (ne) => {
          g(null), c(ne);
        }
      }
    ) }),
    x && /* @__PURE__ */ u.jsx(Nm, { sensor: x, hass: h, onClose: () => c(null) }),
    /* @__PURE__ */ u.jsx("dialog", { ref: Ge, className: "es-modal-dialog", onClose: () => C(!1), children: R && /* @__PURE__ */ u.jsx(ex, { plant: b, states: h == null ? void 0 : h.states, forceSave: ce, onSave: ue, onClose: () => C(!1) }, Xe) })
  ] }));
}
class nx extends HTMLElement {
  constructor() {
    super();
    Cn(this, "root");
    Cn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    Cn(this, "homeAssistant");
    Cn(this, "container");
    const x = this.attachShadow({ mode: "open" }), c = document.createElement("style");
    c.textContent = h1 + `
` + tx, x.append(c), this.container = document.createElement("div"), x.append(this.container), this.root = fm.createRoot(this.container);
  }
  setConfig(x) {
    if (!x || x.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...x }, this.render();
  }
  set hass(x) {
    this.homeAssistant = x, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ u.jsx(ax, { config: this.config, hass: this.homeAssistant }));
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
class ix extends HTMLElement {
  constructor() {
    super(...arguments);
    Cn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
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
    x.textContent = h1, this.append(x);
    const c = document.createElement("div");
    c.className = "es-editor";
    const f = document.createElement("strong");
    f.textContent = "Energy Studio – Kartenoptionen", c.append(f);
    const g = (b, E, R, C) => {
      const w = document.createElement("label");
      w.textContent = b, c.append(w);
      const L = document.createElement("input");
      L.value = E, L.addEventListener("change", () => C(L.value)), c.append(L);
    };
    g("Titel", this.config.title || "Energy Studio", void 0, (b) => this.update({ title: b })), g("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (b) => this.update({ project_id: b }));
    const y = document.createElement("small");
    y.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", c.append(y), this.append(c);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", nx);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", ix);
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.9");
