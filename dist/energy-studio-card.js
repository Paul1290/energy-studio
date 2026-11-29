var s0 = Object.defineProperty;
var u0 = (u, h, y) => h in u ? s0(u, h, { enumerable: !0, configurable: !0, writable: !0, value: y }) : u[h] = y;
var Wn = (u, h, y) => u0(u, typeof h != "symbol" ? h + "" : h, y);
function o0(u) {
  return u && u.__esModule && Object.prototype.hasOwnProperty.call(u, "default") ? u.default : u;
}
var rc = { exports: {} }, Ja = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gp;
function r0() {
  if (Gp) return Ja;
  Gp = 1;
  var u = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function y(c, f, p) {
    var g = null;
    if (p !== void 0 && (g = "" + p), f.key !== void 0 && (g = "" + f.key), "key" in f) {
      p = {};
      for (var b in f)
        b !== "key" && (p[b] = f[b]);
    } else p = f;
    return f = p.ref, {
      $$typeof: u,
      type: c,
      key: g,
      ref: f !== void 0 ? f : null,
      props: p
    };
  }
  return Ja.Fragment = h, Ja.jsx = y, Ja.jsxs = y, Ja;
}
var cc = { exports: {} }, fe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vp;
function c0() {
  if (Vp) return fe;
  Vp = 1;
  var u = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), p = Symbol.for("react.consumer"), g = Symbol.for("react.context"), b = Symbol.for("react.forward_ref"), j = Symbol.for("react.suspense"), U = Symbol.for("react.memo"), D = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), L = Symbol.for("react.view_transition"), Z = Symbol.iterator;
  function ue(z) {
    return z === null || typeof z != "object" ? null : (z = Z && z[Z] || z["@@iterator"], typeof z == "function" ? z : null);
  }
  var ce = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, J = Object.assign, re = {};
  function xe(z, V, te) {
    this.props = z, this.context = V, this.refs = re, this.updater = te || ce;
  }
  xe.prototype.isReactComponent = {}, xe.prototype.setState = function(z, V) {
    if (typeof z != "object" && typeof z != "function" && z != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, z, V, "setState");
  }, xe.prototype.forceUpdate = function(z) {
    this.updater.enqueueForceUpdate(this, z, "forceUpdate");
  };
  function Se() {
  }
  Se.prototype = xe.prototype;
  function Ue(z, V, te) {
    this.props = z, this.context = V, this.refs = re, this.updater = te || ce;
  }
  var Xe = Ue.prototype = new Se();
  Xe.constructor = Ue, J(Xe, xe.prototype), Xe.isPureReactComponent = !0;
  var Te = Array.isArray;
  function de() {
  }
  var pe = { H: null, A: null, T: null, S: null }, Ie = Object.prototype.hasOwnProperty;
  function le(z, V, te) {
    var ee = te.ref;
    return {
      $$typeof: u,
      type: z,
      key: V,
      ref: ee !== void 0 ? ee : null,
      props: te
    };
  }
  function ze(z, V) {
    return le(z.type, V, z.props);
  }
  function $e(z) {
    return typeof z == "object" && z !== null && z.$$typeof === u;
  }
  function Fe(z) {
    var V = { "=": "=0", ":": "=2" };
    return "$" + z.replace(/[=:]/g, function(te) {
      return V[te];
    });
  }
  var ft = /\/+/g;
  function Le(z, V) {
    return typeof z == "object" && z !== null && z.key != null ? Fe("" + z.key) : V.toString(36);
  }
  function Q(z) {
    switch (z.status) {
      case "fulfilled":
        return z.value;
      case "rejected":
        throw z.reason;
      default:
        switch (typeof z.status == "string" ? z.then(de, de) : (z.status = "pending", z.then(
          function(V) {
            z.status === "pending" && (z.status = "fulfilled", z.value = V);
          },
          function(V) {
            z.status === "pending" && (z.status = "rejected", z.reason = V);
          }
        )), z.status) {
          case "fulfilled":
            return z.value;
          case "rejected":
            throw z.reason;
        }
    }
    throw z;
  }
  function se(z, V, te, ee, ye) {
    var we = typeof z;
    (we === "undefined" || we === "boolean") && (z = null);
    var Ee = !1;
    if (z === null) Ee = !0;
    else
      switch (we) {
        case "bigint":
        case "string":
        case "number":
          Ee = !0;
          break;
        case "object":
          switch (z.$$typeof) {
            case u:
            case h:
              Ee = !0;
              break;
            case D:
              return Ee = z._init, se(
                Ee(z._payload),
                V,
                te,
                ee,
                ye
              );
          }
      }
    if (Ee)
      return ye = ye(z), Ee = ee === "" ? "." + Le(z, 0) : ee, Te(ye) ? (te = "", Ee != null && (te = Ee.replace(ft, "$&/") + "/"), se(ye, V, te, "", function(T) {
        return T;
      })) : ye != null && ($e(ye) && (ye = ze(
        ye,
        te + (ye.key == null || z && z.key === ye.key ? "" : ("" + ye.key).replace(
          ft,
          "$&/"
        ) + "/") + Ee
      )), V.push(ye)), 1;
    Ee = 0;
    var C = ee === "" ? "." : ee + ":";
    if (Te(z))
      for (var I = 0; I < z.length; I++)
        ee = z[I], we = C + Le(ee, I), Ee += se(
          ee,
          V,
          te,
          we,
          ye
        );
    else if (I = ue(z), typeof I == "function")
      for (z = I.call(z), I = 0; !(ee = z.next()).done; )
        ee = ee.value, we = C + Le(ee, I++), Ee += se(
          ee,
          V,
          te,
          we,
          ye
        );
    else if (we === "object") {
      if (typeof z.then == "function")
        return se(
          Q(z),
          V,
          te,
          ee,
          ye
        );
      throw V = String(z), Error(
        "Objects are not valid as a React child (found: " + (V === "[object Object]" ? "object with keys {" + Object.keys(z).join(", ") + "}" : V) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ee;
  }
  function ae(z, V, te) {
    if (z == null) return z;
    var ee = [], ye = 0;
    return se(z, ee, "", "", function(we) {
      return V.call(te, we, ye++);
    }), ee;
  }
  function Ae(z) {
    if (z._status === -1) {
      var V = z._result, te = V();
      te.then(
        function(ee) {
          (z._status === 0 || z._status === -1) && (z._status = 1, z._result = ee, te.status === void 0 && (te.status = "fulfilled", te.value = ee));
        },
        function(ee) {
          (z._status === 0 || z._status === -1) && (z._status = 2, z._result = ee, te.status === void 0 && (te.status = "rejected", te.reason = ee));
        }
      ), z._status === -1 && (z._status = 0, z._result = te);
    }
    if (z._status === 1) return z._result.default;
    throw z._result;
  }
  var ie = typeof reportError == "function" ? reportError : function(z) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var V = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof z == "object" && z !== null && typeof z.message == "string" ? String(z.message) : String(z),
        error: z
      });
      if (!window.dispatchEvent(V)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", z);
      return;
    }
    console.error(z);
  };
  function At(z) {
    var V = pe.T, te = {};
    te.types = V !== null ? V.types : null, pe.T = te;
    try {
      var ee = z(), ye = pe.S;
      ye !== null && ye(te, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(de, ie);
    } catch (we) {
      ie(we);
    } finally {
      V !== null && te.types !== null && (V.types = te.types), pe.T = V;
    }
  }
  function Pe(z) {
    var V = pe.T;
    if (V !== null) {
      var te = V.types;
      te === null ? V.types = [z] : te.indexOf(z) === -1 && te.push(z);
    } else At(Pe.bind(null, z));
  }
  var ul = {
    map: ae,
    forEach: function(z, V, te) {
      ae(
        z,
        function() {
          V.apply(this, arguments);
        },
        te
      );
    },
    count: function(z) {
      var V = 0;
      return ae(z, function() {
        V++;
      }), V;
    },
    toArray: function(z) {
      return ae(z, function(V) {
        return V;
      }) || [];
    },
    only: function(z) {
      if (!$e(z))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return z;
    }
  };
  return fe.Activity = v, fe.Children = ul, fe.Component = xe, fe.Fragment = y, fe.Profiler = f, fe.PureComponent = Ue, fe.StrictMode = c, fe.Suspense = j, fe.ViewTransition = L, fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = pe, fe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(z) {
      return pe.H.useMemoCache(z);
    }
  }, fe.addTransitionType = Pe, fe.cache = function(z) {
    return function() {
      return z.apply(null, arguments);
    };
  }, fe.cacheSignal = function() {
    return null;
  }, fe.cloneElement = function(z, V, te) {
    if (z == null)
      throw Error(
        "The argument must be a React element, but you passed " + z + "."
      );
    var ee = J({}, z.props), ye = z.key;
    if (V != null)
      for (we in V.key !== void 0 && (ye = "" + V.key), V)
        !Ie.call(V, we) || we === "key" || we === "__self" || we === "__source" || we === "ref" && V.ref === void 0 || (ee[we] = V[we]);
    var we = arguments.length - 2;
    if (we === 1) ee.children = te;
    else if (1 < we) {
      for (var Ee = Array(we), C = 0; C < we; C++)
        Ee[C] = arguments[C + 2];
      ee.children = Ee;
    }
    return le(z.type, ye, ee);
  }, fe.createContext = function(z) {
    return z = {
      $$typeof: g,
      _currentValue: z,
      _currentValue2: z,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, z.Provider = z, z.Consumer = {
      $$typeof: p,
      _context: z
    }, z;
  }, fe.createElement = function(z, V, te) {
    var ee, ye = {}, we = null;
    if (V != null)
      for (ee in V.key !== void 0 && (we = "" + V.key), V)
        Ie.call(V, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (ye[ee] = V[ee]);
    var Ee = arguments.length - 2;
    if (Ee === 1) ye.children = te;
    else if (1 < Ee) {
      for (var C = Array(Ee), I = 0; I < Ee; I++)
        C[I] = arguments[I + 2];
      ye.children = C;
    }
    if (z && z.defaultProps)
      for (ee in Ee = z.defaultProps, Ee)
        ye[ee] === void 0 && (ye[ee] = Ee[ee]);
    return le(z, we, ye);
  }, fe.createRef = function() {
    return { current: null };
  }, fe.forwardRef = function(z) {
    return { $$typeof: b, render: z };
  }, fe.isValidElement = $e, fe.lazy = function(z) {
    return {
      $$typeof: D,
      _payload: { _status: -1, _result: z },
      _init: Ae
    };
  }, fe.memo = function(z, V) {
    return {
      $$typeof: U,
      type: z,
      compare: V === void 0 ? null : V
    };
  }, fe.startTransition = At, fe.unstable_useCacheRefresh = function() {
    return pe.H.useCacheRefresh();
  }, fe.use = function(z) {
    return pe.H.use(z);
  }, fe.useActionState = function(z, V, te) {
    return pe.H.useActionState(z, V, te);
  }, fe.useCallback = function(z, V) {
    return pe.H.useCallback(z, V);
  }, fe.useContext = function(z) {
    return pe.H.useContext(z);
  }, fe.useDebugValue = function() {
  }, fe.useDeferredValue = function(z, V) {
    return pe.H.useDeferredValue(z, V);
  }, fe.useEffect = function(z, V) {
    return pe.H.useEffect(z, V);
  }, fe.useEffectEvent = function(z) {
    return pe.H.useEffectEvent(z);
  }, fe.useId = function() {
    return pe.H.useId();
  }, fe.useImperativeHandle = function(z, V, te) {
    return pe.H.useImperativeHandle(z, V, te);
  }, fe.useInsertionEffect = function(z, V) {
    return pe.H.useInsertionEffect(z, V);
  }, fe.useLayoutEffect = function(z, V) {
    return pe.H.useLayoutEffect(z, V);
  }, fe.useMemo = function(z, V) {
    return pe.H.useMemo(z, V);
  }, fe.useOptimistic = function(z, V) {
    return pe.H.useOptimistic(z, V);
  }, fe.useReducer = function(z, V, te) {
    return pe.H.useReducer(z, V, te);
  }, fe.useRef = function(z) {
    return pe.H.useRef(z);
  }, fe.useState = function(z) {
    return pe.H.useState(z);
  }, fe.useSyncExternalStore = function(z, V, te) {
    return pe.H.useSyncExternalStore(
      z,
      V,
      te
    );
  }, fe.useTransition = function() {
    return pe.H.useTransition();
  }, fe.version = "19.3.1", fe;
}
var Yp;
function jc() {
  return Yp || (Yp = 1, cc.exports = c0()), cc.exports;
}
var Zp;
function d0() {
  return Zp || (Zp = 1, rc.exports = r0()), rc.exports;
}
var s = d0(), Ce = jc();
const Ne = /* @__PURE__ */ o0(Ce);
var dc = { exports: {} }, Wa = {}, fc = { exports: {} }, hc = {};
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
function f0() {
  return qp || (qp = 1, (function(u) {
    function h(Q, se) {
      var ae = Q.length;
      Q.push(se);
      e: for (; 0 < ae; ) {
        var Ae = ae - 1 >>> 1, ie = Q[Ae];
        if (0 < f(ie, se))
          Q[Ae] = se, Q[ae] = ie, ae = Ae;
        else break e;
      }
    }
    function y(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function c(Q) {
      if (Q.length === 0) return null;
      var se = Q[0], ae = Q.pop();
      if (ae !== se) {
        Q[0] = ae;
        e: for (var Ae = 0, ie = Q.length, At = ie >>> 1; Ae < At; ) {
          var Pe = 2 * (Ae + 1) - 1, ul = Q[Pe], z = Pe + 1, V = Q[z];
          if (0 > f(ul, ae))
            z < ie && 0 > f(V, ul) ? (Q[Ae] = V, Q[z] = ae, Ae = z) : (Q[Ae] = ul, Q[Pe] = ae, Ae = Pe);
          else if (z < ie && 0 > f(V, ae))
            Q[Ae] = V, Q[z] = ae, Ae = z;
          else break e;
        }
      }
      return se;
    }
    function f(Q, se) {
      var ae = Q.sortIndex - se.sortIndex;
      return ae !== 0 ? ae : Q.id - se.id;
    }
    if (u.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      u.unstable_now = function() {
        return p.now();
      };
    } else {
      var g = Date, b = g.now();
      u.unstable_now = function() {
        return g.now() - b;
      };
    }
    var j = [], U = [], D = 1, v = null, L = 3, Z = !1, ue = !1, ce = !1, J = !1, re = typeof setTimeout == "function" ? setTimeout : null, xe = typeof clearTimeout == "function" ? clearTimeout : null, Se = typeof setImmediate < "u" ? setImmediate : null;
    function Ue(Q) {
      for (var se = y(U); se !== null; ) {
        if (se.callback === null) c(U);
        else if (se.startTime <= Q)
          c(U), se.sortIndex = se.expirationTime, h(j, se);
        else break;
        se = y(U);
      }
    }
    function Xe(Q) {
      if (ce = !1, Ue(Q), !ue)
        if (y(j) !== null)
          ue = !0, Te || (Te = !0, $e());
        else {
          var se = y(U);
          se !== null && Le(Xe, se.startTime - Q);
        }
    }
    var Te = !1, de = -1, pe = 5, Ie = -1;
    function le() {
      return J ? !0 : !(u.unstable_now() - Ie < pe);
    }
    function ze() {
      if (J = !1, Te) {
        var Q = u.unstable_now();
        Ie = Q;
        var se = !0;
        try {
          e: {
            ue = !1, ce && (ce = !1, xe(de), de = -1), Z = !0;
            var ae = L;
            try {
              t: {
                for (Ue(Q), v = y(j); v !== null && !(v.expirationTime > Q && le()); ) {
                  var Ae = v.callback;
                  if (typeof Ae == "function") {
                    v.callback = null, L = v.priorityLevel;
                    var ie = Ae(
                      v.expirationTime <= Q
                    );
                    if (Q = u.unstable_now(), typeof ie == "function") {
                      v.callback = ie, Ue(Q), se = !0;
                      break t;
                    }
                    v === y(j) && c(j), Ue(Q);
                  } else c(j);
                  v = y(j);
                }
                if (v !== null) se = !0;
                else {
                  var At = y(U);
                  At !== null && Le(
                    Xe,
                    At.startTime - Q
                  ), se = !1;
                }
              }
              break e;
            } finally {
              v = null, L = ae, Z = !1;
            }
            se = void 0;
          }
        } finally {
          se ? $e() : Te = !1;
        }
      }
    }
    var $e;
    if (typeof Se == "function")
      $e = function() {
        Se(ze);
      };
    else if (typeof MessageChannel < "u") {
      var Fe = new MessageChannel(), ft = Fe.port2;
      Fe.port1.onmessage = ze, $e = function() {
        ft.postMessage(null);
      };
    } else
      $e = function() {
        re(ze, 0);
      };
    function Le(Q, se) {
      de = re(function() {
        Q(u.unstable_now());
      }, se);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, u.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : pe = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return L;
    }, u.unstable_next = function(Q) {
      switch (L) {
        case 1:
        case 2:
        case 3:
          var se = 3;
          break;
        default:
          se = L;
      }
      var ae = L;
      L = se;
      try {
        return Q();
      } finally {
        L = ae;
      }
    }, u.unstable_requestPaint = function() {
      J = !0;
    }, u.unstable_runWithPriority = function(Q, se) {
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
      var ae = L;
      L = Q;
      try {
        return se();
      } finally {
        L = ae;
      }
    }, u.unstable_scheduleCallback = function(Q, se, ae) {
      var Ae = u.unstable_now();
      switch (typeof ae == "object" && ae !== null ? (ae = ae.delay, ae = typeof ae == "number" && 0 < ae ? Ae + ae : Ae) : ae = Ae, Q) {
        case 1:
          var ie = -1;
          break;
        case 2:
          ie = 250;
          break;
        case 5:
          ie = 1073741823;
          break;
        case 4:
          ie = 1e4;
          break;
        default:
          ie = 5e3;
      }
      return ie = ae + ie, Q = {
        id: D++,
        callback: se,
        priorityLevel: Q,
        startTime: ae,
        expirationTime: ie,
        sortIndex: -1
      }, ae > Ae ? (Q.sortIndex = ae, h(U, Q), y(j) === null && Q === y(U) && (ce ? (xe(de), de = -1) : ce = !0, Le(Xe, ae - Ae))) : (Q.sortIndex = ie, h(j, Q), ue || Z || (ue = !0, Te || (Te = !0, $e()))), Q;
    }, u.unstable_shouldYield = le, u.unstable_wrapCallback = function(Q) {
      var se = L;
      return function() {
        var ae = L;
        L = se;
        try {
          return Q.apply(this, arguments);
        } finally {
          L = ae;
        }
      };
    };
  })(hc)), hc;
}
var Qp;
function h0() {
  return Qp || (Qp = 1, fc.exports = f0()), fc.exports;
}
var pc = { exports: {} }, wt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xp;
function p0() {
  if (Xp) return wt;
  Xp = 1;
  var u = jc();
  function h(D) {
    var v = "https://react.dev/errors/" + D;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var L = 2; L < arguments.length; L++)
        v += "&args[]=" + encodeURIComponent(arguments[L]);
    }
    return "Minified React error #" + D + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y() {
  }
  var c = {
    d: {
      f: y,
      r: function() {
        throw Error(h(522));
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
  }, f = Symbol.for("react.portal"), p = Symbol.for("react.recoverable"), g = Symbol.for("react.optimistic_key");
  function b(D, v, L) {
    var Z = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: Z == null ? null : Z === g ? g : "" + Z,
      children: D,
      containerInfo: v,
      implementation: L
    };
  }
  var j = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function U(D, v) {
    if (D === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, wt.browser = function(D) {
    return { $$typeof: p, _reason: D };
  }, wt.createPortal = function(D, v) {
    var L = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(h(299));
    return b(D, v, null, L);
  }, wt.flushSync = function(D) {
    var v = j.T, L = c.p;
    try {
      if (j.T = null, c.p = 2, D) return D();
    } finally {
      j.T = v, c.p = L, c.d.f();
    }
  }, wt.preconnect = function(D, v) {
    typeof D == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, c.d.C(D, v));
  }, wt.prefetchDNS = function(D) {
    typeof D == "string" && c.d.D(D);
  }, wt.preinit = function(D, v) {
    if (typeof D == "string" && v && typeof v.as == "string") {
      var L = v.as, Z = U(L, v.crossOrigin), ue = typeof v.integrity == "string" ? v.integrity : void 0, ce = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      L === "style" ? c.d.S(
        D,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: Z,
          integrity: ue,
          fetchPriority: ce
        }
      ) : L === "script" && c.d.X(D, {
        crossOrigin: Z,
        integrity: ue,
        fetchPriority: ce,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, wt.preinitModule = function(D, v) {
    if (typeof D == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var L = U(
            v.as,
            v.crossOrigin
          );
          c.d.M(D, {
            crossOrigin: L,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && c.d.M(D);
  }, wt.preload = function(D, v) {
    if (typeof D == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var L = v.as, Z = U(L, v.crossOrigin);
      c.d.L(D, L, {
        crossOrigin: Z,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, wt.preloadModule = function(D, v) {
    if (typeof D == "string")
      if (v) {
        var L = U(v.as, v.crossOrigin);
        c.d.m(D, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: L,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else c.d.m(D);
  }, wt.requestFormReset = function(D) {
    c.d.r(D);
  }, wt.unstable_batchedUpdates = function(D, v) {
    return D(v);
  }, wt.useFormState = function(D, v, L) {
    return j.H.useFormState(D, v, L);
  }, wt.useFormStatus = function() {
    return j.H.useHostTransitionStatus();
  }, wt.version = "19.3.1", wt;
}
var Kp;
function g0() {
  if (Kp) return pc.exports;
  Kp = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (h) {
        console.error(h);
      }
  }
  return u(), pc.exports = p0(), pc.exports;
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
var Jp;
function m0() {
  if (Jp) return Wa;
  Jp = 1;
  var u = h0(), h = jc(), y = g0();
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
  function p(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function g(e) {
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
  function j(e) {
    if (p(e) !== e)
      throw Error(c(188));
  }
  function U(e) {
    var t = e.alternate;
    if (!t) {
      if (t = p(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var l = e, i = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var a = n.alternate;
      if (a === null) {
        if (i = n.return, i !== null) {
          l = i;
          continue;
        }
        break;
      }
      if (n.child === a.child) {
        for (a = n.child; a; ) {
          if (a === l) return j(n), e;
          if (a === i) return j(n), t;
          a = a.sibling;
        }
        throw Error(c(188));
      }
      if (l.return !== i.return) l = n, i = a;
      else {
        for (var o = !1, d = n.child; d; ) {
          if (d === l) {
            o = !0, l = n, i = a;
            break;
          }
          if (d === i) {
            o = !0, i = n, l = a;
            break;
          }
          d = d.sibling;
        }
        if (!o) {
          for (d = a.child; d; ) {
            if (d === l) {
              o = !0, l = a, i = n;
              break;
            }
            if (d === i) {
              o = !0, i = a, l = n;
              break;
            }
            d = d.sibling;
          }
          if (!o) throw Error(c(189));
        }
      }
      if (l.alternate !== i) throw Error(c(190));
    }
    if (l.tag !== 3) throw Error(c(188));
    return l.stateNode.current === l ? e : t;
  }
  function D(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = D(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, l, i, n, a) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, i, n, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        l,
        i,
        n,
        a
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
  function Z(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function ue(e) {
    var t = [null, null], l = L(e);
    return l === null || ce(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function ce(e, t, l, i) {
    for (; l !== null; ) {
      if (l === t) i.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (i.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && ce(
        e,
        t,
        l.child,
        i
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function J(e) {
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
  var re = null, xe = null;
  function Se(e, t, l) {
    return e === l ? !0 : e === t ? (re = e, !0) : !1;
  }
  function Ue(e, t, l) {
    return e === l ? (xe = e, !1) : e === t ? (xe !== null && (re = e), !0) : !1;
  }
  function Xe(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Te(e, t, l) {
    for (var i = 0, n = e; n; n = l(n)) i++;
    n = 0;
    for (var a = t; a; a = l(a)) n++;
    for (; 0 < i - n; ) e = l(e), i--;
    for (; 0 < n - i; ) t = l(t), n--;
    for (; i--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var de = Object.assign, pe = Symbol.for("react.element"), Ie = Symbol.for("react.transitional.element"), le = Symbol.for("react.portal"), ze = Symbol.for("react.fragment"), $e = Symbol.for("react.strict_mode"), Fe = Symbol.for("react.profiler"), ft = Symbol.for("react.consumer"), Le = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), se = Symbol.for("react.suspense"), ae = Symbol.for("react.suspense_list"), Ae = Symbol.for("react.memo"), ie = Symbol.for("react.lazy"), At = Symbol.for("react.activity"), Pe = Symbol.for("react.legacy_hidden"), ul = Symbol.for("react.memo_cache_sentinel"), z = Symbol.for("react.view_transition"), V = Symbol.for("react.recoverable"), te = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = te && e[te] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ye = Symbol.for("react.client.reference");
  function we(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ye ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ze:
        return "Fragment";
      case Fe:
        return "Profiler";
      case $e:
        return "StrictMode";
      case se:
        return "Suspense";
      case ae:
        return "SuspenseList";
      case At:
        return "Activity";
      case z:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case le:
          return "Portal";
        case Le:
          return e.displayName || "Context";
        case ft:
          return (e._context.displayName || "Context") + ".Consumer";
        case Q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Ae:
          return t = e.displayName || null, t !== null ? t : we(e.type) || "Memo";
        case ie:
          t = e._payload, e = e._init;
          try {
            return we(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ee = Array.isArray, C = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, T = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, E = [], H = -1;
  function X(e) {
    return { current: e };
  }
  function q(e) {
    0 > H || (e.current = E[H], E[H] = null, H--);
  }
  function Y(e, t) {
    H++, E[H] = e.current, e.current = t;
  }
  var he = X(null), Re = X(null), Ze = X(null), Jl = X(null);
  function xl(e, t) {
    switch (Y(Ze, t), Y(Re, e), Y(he, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Wh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Wh(t), e = Ih(t, e);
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
    q(he), Y(he, e);
  }
  function $t() {
    q(he), q(Re), q(Ze);
  }
  function Wl(e) {
    var t = e.memoizedState;
    t !== null && (Xn._currentValue = t.memoizedState, Y(Jl, e)), t = he.current;
    var l = Ih(t, e.type);
    t !== l && (Y(Re, e), Y(he, l));
  }
  function Ht(e) {
    Re.current === e && (q(he), q(Re)), Jl.current === e && (q(Jl), Xn._currentValue = T);
  }
  var ol, Et;
  function Mt(e) {
    if (ol === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ol = t && t[1] || "", Et = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ol + e + Et;
  }
  var Fn = !1;
  function Ti(e, t) {
    if (!e || Fn) return "";
    Fn = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var B = function() {
                throw Error();
              };
              if (Object.defineProperty(B.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(B, []);
                } catch (K) {
                  var M = K;
                }
                Reflect.construct(e, [], B);
              } else {
                try {
                  B.call();
                } catch (K) {
                  M = K;
                }
                B = !1;
                try {
                  var _ = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), B = !0, new e();
                } finally {
                  B && (_ !== void 0 ? Object.defineProperty(e.prototype, "props", _) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                M = K;
              }
              (B = e()) && typeof B.catch == "function" && B.catch(function() {
              });
            }
          } catch (K) {
            if (K && M && typeof K.stack == "string")
              return [K.stack, M.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var a = i.DetermineComponentFrameRoot(), o = a[0], d = a[1];
      if (o && d) {
        var x = o.split(`
`), N = d.split(`
`);
        for (n = i = 0; i < x.length && !x[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; n < N.length && !N[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (i === x.length || n === N.length)
          for (i = x.length - 1, n = N.length - 1; 1 <= i && 0 <= n && x[i] !== N[n]; )
            n--;
        for (; 1 <= i && 0 <= n; i--, n--)
          if (x[i] !== N[n]) {
            if (i !== 1 || n !== 1)
              do
                if (i--, n--, 0 > n || x[i] !== N[n]) {
                  var O = `
` + x[i].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= i && 0 <= n);
            break;
          }
      }
    } finally {
      Fn = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Mt(l) : "";
  }
  function Du(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Mt(e.type);
      case 16:
        return Mt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Mt("Suspense Fallback") : Mt("Suspense");
      case 19:
        return Mt("SuspenseList");
      case 0:
      case 15:
        return Ti(e.type, !1);
      case 11:
        return Ti(e.type.render, !1);
      case 1:
        return Ti(e.type, !0);
      case 31:
        return Mt("Activity");
      case 30:
        return Mt("ViewTransition");
      default:
        return "";
    }
  }
  function Fa(e) {
    try {
      var t = "", l = null;
      do
        t += Du(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var Il = Object.prototype.hasOwnProperty, Pn = u.unstable_scheduleCallback, ea = u.unstable_cancelCallback, Hu = u.unstable_shouldYield, Uu = u.unstable_requestPaint, _t = u.unstable_now, Pa = u.unstable_getCurrentPriorityLevel, es = u.unstable_ImmediatePriority, ts = u.unstable_UserBlockingPriority, an = u.unstable_NormalPriority, ls = u.unstable_LowPriority, ta = u.unstable_IdlePriority, is = u.log, ns = u.unstable_setDisableYieldValue, $l = null, kt = null;
  function rl(e) {
    if (typeof is == "function" && ns(e), kt && typeof kt.setStrictMode == "function")
      try {
        kt.setStrictMode($l, e);
      } catch {
      }
  }
  var Nt = Math.clz32 ? Math.clz32 : us, as = Math.log, ss = Math.LN2;
  function us(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (as(e) / ss | 0) | 0;
  }
  var Ai = 256, _i = 262144, Ci = 4194304;
  function bl(e) {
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
  function Oi(e, t, l) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var n = 0, a = e.suspendedLanes, o = e.pingedLanes;
    e = e.warmLanes;
    var d = i & 134217727;
    return d !== 0 ? (i = d & ~a, i !== 0 ? n = bl(i) : (o &= d, o !== 0 ? n = bl(o) : l || (l = d & ~e, l !== 0 && (n = bl(l))))) : (d = i & ~a, d !== 0 ? n = bl(d) : o !== 0 ? n = bl(o) : l || (l = i & ~e, l !== 0 && (n = bl(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & a) === 0 && (a = n & -n, l = t & -t, a >= l || a === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function Fl(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function la(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var i = 31 - Nt(l), n = 1 << i;
        t |= e[i], l &= ~n;
      }
    return t;
  }
  function r(e, t) {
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
  function m() {
    var e = Ci;
    return Ci <<= 1, (Ci & 62914560) === 0 && (Ci = 4194304), e;
  }
  function w(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function G(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function W(e, t, l, i, n, a) {
    var o = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var d = e.entanglements, x = e.expirationTimes, N = e.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var O = 31 - Nt(l), B = 1 << O;
      d[O] = 0, x[O] = -1;
      var M = N[O];
      if (M !== null)
        for (N[O] = null, O = 0; O < M.length; O++) {
          var _ = M[O];
          _ !== null && (_.lane &= -536870913);
        }
      l &= ~B;
    }
    i !== 0 && $(e, i, 0), a !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
  }
  function $(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - Nt(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | l & 261930;
  }
  function qe(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var i = 31 - Nt(l), n = 1 << i;
      n & t | e[i] & t && (e[i] |= t), l &= ~n;
    }
  }
  function ht(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : ia(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function ia(e) {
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
  function Pl(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ec() {
    var e = I.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Op(e.type));
  }
  function Mc(e, t) {
    var l = I.p;
    try {
      return I.p = e, t();
    } finally {
      I.p = l;
    }
  }
  var Cl = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Cl, Ut = "__reactProps$" + Cl, sn = "__reactContainer$" + Cl, kc = "__reactEvents$" + Cl, Sg = "__reactListeners$" + Cl, zg = "__reactHandles$" + Cl, Nc = "__reactResources$" + Cl, na = "__reactMarker$" + Cl, os = "__reactLoad$" + Cl;
  function rs(e) {
    delete e[bt], delete e[Ut], delete e[Sg], delete e[zg];
  }
  function Li(e) {
    var t;
    if (t = e[bt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[sn] || l[bt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = hp(e); e !== null; ) {
            if (l = e[bt]) return l;
            e = hp(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function un(e) {
    if (e = e[bt] || e[sn]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function aa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function on(e) {
    var t = e[Nc];
    return t || (t = e[Nc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function pt(e) {
    e[na] = !0;
  }
  function Tc(e) {
    e[os] = void 0;
  }
  var Ac = /* @__PURE__ */ new Set(), _c = {};
  function Di(e, t) {
    rn(e, t), rn(e + "Capture", t);
  }
  function rn(e, t) {
    for (_c[e] = t, e = 0; e < t.length; e++)
      Ac.add(t[e]);
  }
  var wg = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Cc = {}, Oc = {};
  function Eg(e) {
    return Il.call(Oc, e) ? !0 : Il.call(Cc, e) ? !1 : wg.test(e) ? Oc[e] = !0 : (Cc[e] = !0, !1);
  }
  var Oe = !1;
  function Lc() {
    var e = Oe;
    return Oe = !1, e;
  }
  function cs(e, t, l) {
    if (Eg(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var i = t.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function ds(e, t, l) {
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
  function Ol(e, t, l, i) {
    if (i === null) e.removeAttribute(l);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, i);
    }
  }
  function Zt(e) {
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
  function Dc(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Mg(e, t, l) {
    var i = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var n = i.get, a = i.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(o) {
          l = "" + o, a.call(this, o);
        }
      }), Object.defineProperty(e, t, {
        enumerable: i.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(o) {
          l = "" + o;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Ru(e) {
    if (!e._valueTracker) {
      var t = Dc(e) ? "checked" : "value";
      e._valueTracker = Mg(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Hc(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), i = "";
    return e && (i = Dc(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== l ? (t.setValue(e), !0) : !1;
  }
  var kg = /[\n"\\]/g;
  function Ft(e) {
    return e.replace(
      kg,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Bu(e, t, l, i, n, a, o, d) {
    e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t != null ? o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Zt(t)) : e.value !== "" + Zt(t) && (e.value = "" + Zt(t)) : o !== "submit" && o !== "reset" || e.removeAttribute("value"), t != null ? o === "number" && e.value == t ? Gu(e, Zt(e.value)) : Gu(e, Zt(t)) : l != null ? Gu(e, Zt(l)) : i != null && e.removeAttribute("value"), n == null && a != null && (e.defaultChecked = !!a), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.name = "" + Zt(d) : e.removeAttribute("name");
  }
  function Uc(e, t, l, i, n, a, o, d) {
    if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || l != null) {
      if (!(a !== "submit" && a !== "reset" || t != null)) {
        Ru(e);
        return;
      }
      l = l != null ? "" + Zt(l) : "", t = t != null ? "" + Zt(t) : l, d || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? n, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = d ? e.checked : !!i, e.defaultChecked = !!i, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Ru(e);
  }
  function Gu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function cn(e, t, l, i) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && i && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Zt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, i && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Rc(e, t, l) {
    if (t != null && (t = "" + Zt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Zt(l) : "";
  }
  function Bc(e, t, l, i) {
    if (t == null) {
      if (i != null) {
        if (l != null) throw Error(c(92));
        if (Ee(i)) {
          if (1 < i.length) throw Error(c(93));
          i = i[0];
        }
        l = i;
      }
      l == null && (l = ""), t = l;
    }
    l = Zt(t), e.defaultValue = l, i = e.textContent, i === l && i !== "" && i !== null && (e.value = i), Ru(e);
  }
  function dn(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Ng = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Gc(e, t, l) {
    var i = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Ng.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Vc(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, l != null) {
      for (var i in l)
        !l.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "", Oe = !0);
      for (var n in t)
        i = t[n], t.hasOwnProperty(n) && l[n] !== i && (Gc(e, n, i), Oe = !0);
    } else
      for (var a in t)
        t.hasOwnProperty(a) && Gc(e, a, t[a]);
  }
  function Vu(e) {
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
  var Tg = /* @__PURE__ */ new Map([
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
  ]), Ag = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function fs(e) {
    return Ag.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function yl() {
  }
  var Yu = null;
  function Zu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var fn = null, hn = null;
  function Yc(e) {
    var t = un(e);
    if (t && (e = t.stateNode)) {
      var l = e[Ut] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Bu(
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
              'input[name="' + Ft(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var i = l[t];
              if (i !== e && i.form === e.form) {
                var n = i[Ut] || null;
                if (!n) throw Error(c(90));
                Bu(
                  i,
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
              i = l[t], i.form === e.form && Hc(i);
          }
          break e;
        case "textarea":
          Rc(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && cn(e, !!l.multiple, t, !1);
      }
    }
  }
  var qu = !1;
  function Zc(e, t, l) {
    if (qu) return e(t, l);
    qu = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (qu = !1, (fn !== null || hn !== null) && (fu(), fn && (t = fn, e = hn, hn = fn = null, Yc(t), e)))
        for (t = 0; t < e.length; t++) Yc(e[t]);
    }
  }
  function sa(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var i = l[Ut] || null;
    if (i === null) return null;
    l = i[t];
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
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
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
  var Ll = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Qu = !1;
  if (Ll)
    try {
      var ua = {};
      Object.defineProperty(ua, "passive", {
        get: function() {
          Qu = !0;
        }
      }), window.addEventListener("test", ua, ua), window.removeEventListener("test", ua, ua);
    } catch {
      Qu = !1;
    }
  var ei = null, Xu = null, hs = null;
  function qc() {
    if (hs) return hs;
    var e, t = Xu, l = t.length, i, n = "value" in ei ? ei.value : ei.textContent, a = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var o = l - e;
    for (i = 1; i <= o && t[l - i] === n[a - i]; i++) ;
    return hs = n.slice(e, 1 < i ? 1 - i : void 0);
  }
  function ps(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function gs() {
    return !0;
  }
  function Qc() {
    return !1;
  }
  function Ct(e) {
    function t(l, i, n, a, o) {
      this._reactName = l, this._targetInst = n, this.type = i, this.nativeEvent = a, this.target = o, this.currentTarget = null;
      for (var d in e)
        e.hasOwnProperty(d) && (l = e[d], this[d] = l ? l(a) : a[d]);
      return this.isDefaultPrevented = (a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1) ? gs : Qc, this.isPropagationStopped = Qc, this;
    }
    return de(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = gs);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = gs);
      },
      persist: function() {
      },
      isPersistent: gs
    }), t;
  }
  var ti = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ms = Ct(ti), oa = de({}, ti, { view: 0, detail: 0 }), _g = Ct(oa), Ku, Ju, ra, xs = de({}, oa, {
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
    getModifierState: Iu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ra && (ra && e.type === "mousemove" ? (Ku = e.screenX - ra.screenX, Ju = e.screenY - ra.screenY) : Ju = Ku = 0, ra = e), Ku);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ju;
    }
  }), Xc = Ct(xs), Cg = de({}, xs, { dataTransfer: 0 }), Og = Ct(Cg), Lg = de({}, oa, { relatedTarget: 0 }), Wu = Ct(Lg), Dg = de({}, ti, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Hg = Ct(Dg), Ug = de({}, ti, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Rg = Ct(Ug), Bg = de({}, ti, { data: 0 }), Kc = Ct(Bg), Gg = {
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
  }, Vg = {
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
  }, Yg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Zg(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Yg[e]) ? !!t[e] : !1;
  }
  function Iu() {
    return Zg;
  }
  var qg = de({}, oa, {
    key: function(e) {
      if (e.key) {
        var t = Gg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ps(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Vg[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Iu,
    charCode: function(e) {
      return e.type === "keypress" ? ps(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ps(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Qg = Ct(qg), Xg = de({}, xs, {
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
  }), Jc = Ct(Xg), Kg = de({}, ti, { submitter: 0 }), Jg = Ct(Kg), Wg = de({}, oa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Iu
  }), Ig = Ct(Wg), $g = de({}, ti, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fg = Ct($g), Pg = de({}, xs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), e1 = Ct(Pg), t1 = de({}, ti, {
    newState: 0,
    oldState: 0,
    source: 0
  }), l1 = Ct(t1), i1 = [9, 13, 27, 32], $u = Ll && "CompositionEvent" in window, ca = null;
  Ll && "documentMode" in document && (ca = document.documentMode);
  var n1 = Ll && "TextEvent" in window && !ca, Wc = Ll && (!$u || ca && 8 < ca && 11 >= ca), Ic = " ", $c = !1;
  function Fc(e, t) {
    switch (e) {
      case "keyup":
        return i1.indexOf(t.keyCode) !== -1;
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
  function Pc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var pn = !1;
  function a1(e, t) {
    switch (e) {
      case "compositionend":
        return Pc(t);
      case "keypress":
        return t.which !== 32 ? null : ($c = !0, Ic);
      case "textInput":
        return e = t.data, e === Ic && $c ? null : e;
      default:
        return null;
    }
  }
  function s1(e, t) {
    if (pn)
      return e === "compositionend" || !$u && Fc(e, t) ? (e = qc(), hs = Xu = ei = null, pn = !1, e) : null;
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
        return Wc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var u1 = {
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
  function ed(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!u1[e.type] : t === "textarea";
  }
  function td(e, t, l, i) {
    fn ? hn ? hn.push(i) : hn = [i] : fn = i, t = bu(t, "onChange"), 0 < t.length && (l = new ms(
      "onChange",
      "change",
      null,
      l,
      i
    ), e.push({ event: l, listeners: t }));
  }
  var da = null, fa = null;
  function o1(e) {
    Zh(e, 0);
  }
  function bs(e) {
    var t = aa(e);
    if (Hc(t)) return e;
  }
  function ld(e, t) {
    if (e === "change") return t;
  }
  var id = !1;
  if (Ll) {
    var Fu;
    if (Ll) {
      var Pu = "oninput" in document;
      if (!Pu) {
        var nd = document.createElement("div");
        nd.setAttribute("oninput", "return;"), Pu = typeof nd.oninput == "function";
      }
      Fu = Pu;
    } else Fu = !1;
    id = Fu && (!document.documentMode || 9 < document.documentMode);
  }
  function ad() {
    da && (da.detachEvent("onpropertychange", sd), fa = da = null);
  }
  function sd(e) {
    if (e.propertyName === "value" && bs(fa)) {
      var t = [];
      td(
        t,
        fa,
        e,
        Zu(e)
      ), Zc(o1, t);
    }
  }
  function r1(e, t, l) {
    e === "focusin" ? (ad(), da = t, fa = l, da.attachEvent("onpropertychange", sd)) : e === "focusout" && ad();
  }
  function c1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return bs(fa);
  }
  function d1(e, t) {
    if (e === "click") return bs(t);
  }
  function f1(e, t) {
    if (e === "input" || e === "change")
      return bs(t);
  }
  function h1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var qt = typeof Object.is == "function" ? Object.is : h1;
  function ha(e, t) {
    if (qt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), i = Object.keys(t);
    if (l.length !== i.length) return !1;
    for (i = 0; i < l.length; i++) {
      var n = l[i];
      if (!Il.call(t, n) || !qt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function eo(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ud(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function od(e, t) {
    var l = ud(e);
    e = 0;
    for (var i; l; ) {
      if (l.nodeType === 3) {
        if (i = e + l.textContent.length, e <= t && i >= t)
          return { node: l, offset: t - e };
        e = i;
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
      l = ud(l);
    }
  }
  function rd(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? rd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function cd(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = eo(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = eo(e.document);
    }
    return t;
  }
  function to(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var p1 = Ll && "documentMode" in document && 11 >= document.documentMode, gn = null, lo = null, pa = null, io = !1;
  function dd(e, t, l) {
    var i = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    io || gn == null || gn !== eo(i) || (i = gn, "selectionStart" in i && to(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), pa && ha(pa, i) || (pa = i, i = bu(lo, "onSelect"), 0 < i.length && (t = new ms(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: i }), t.target = gn)));
  }
  function Hi(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var mn = {
    animationend: Hi("Animation", "AnimationEnd"),
    animationiteration: Hi("Animation", "AnimationIteration"),
    animationstart: Hi("Animation", "AnimationStart"),
    transitionrun: Hi("Transition", "TransitionRun"),
    transitionstart: Hi("Transition", "TransitionStart"),
    transitioncancel: Hi("Transition", "TransitionCancel"),
    transitionend: Hi("Transition", "TransitionEnd")
  }, no = {}, fd = {};
  Ll && (fd = document.createElement("div").style, "AnimationEvent" in window || (delete mn.animationend.animation, delete mn.animationiteration.animation, delete mn.animationstart.animation), "TransitionEvent" in window || delete mn.transitionend.transition);
  function Ui(e) {
    if (no[e]) return no[e];
    if (!mn[e]) return e;
    var t = mn[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in fd)
        return no[e] = t[l];
    return e;
  }
  var hd = Ui("animationend"), pd = Ui("animationiteration"), gd = Ui("animationstart"), g1 = Ui("transitionrun"), m1 = Ui("transitionstart"), x1 = Ui("transitioncancel"), md = Ui("transitionend"), xd = /* @__PURE__ */ new Map(), ao = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  ao.push("scrollEnd");
  function cl(e, t) {
    xd.set(e, t), Di(t, [e]);
  }
  var b1 = 0;
  function Dl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = pl.identifierPrefix;
    var l = b1++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function bd(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = Hn;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var n = e[l[i]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function Hl(e, t) {
    return e = bd(e), t = bd(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ys = typeof reportError == "function" ? reportError : function(e) {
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
  }, Pt = [], xn = 0, so = 0;
  function vs() {
    for (var e = xn, t = so = xn = 0; t < e; ) {
      var l = Pt[t];
      Pt[t++] = null;
      var i = Pt[t];
      Pt[t++] = null;
      var n = Pt[t];
      Pt[t++] = null;
      var a = Pt[t];
      if (Pt[t++] = null, i !== null && n !== null) {
        var o = i.pending;
        o === null ? n.next = n : (n.next = o.next, o.next = n), i.pending = n;
      }
      a !== 0 && yd(l, n, a);
    }
  }
  function js(e, t, l, i) {
    Pt[xn++] = e, Pt[xn++] = t, Pt[xn++] = l, Pt[xn++] = i, so |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
  }
  function uo(e, t, l, i) {
    return js(e, t, l, i), Ss(e);
  }
  function Ri(e, t) {
    return js(e, null, null, t), Ss(e);
  }
  function yd(e, t, l) {
    e.lanes |= l;
    var i = e.alternate;
    i !== null && (i.lanes |= l);
    for (var n = !1, a = e.return; a !== null; )
      a.childLanes |= l, i = a.alternate, i !== null && (i.childLanes |= l), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (n = !0)), e = a, a = a.return;
    return e.tag === 3 ? (a = e.stateNode, n && t !== null && (n = 31 - Nt(l), e = a.hiddenUpdates, i = e[n], i === null ? e[n] = [t] : i.push(t), t.lane = l | 536870912), a) : null;
  }
  function Ss(e) {
    if (50 < Ha)
      throw Ha = 0, du = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var bn = {};
  function y1(e, t, l, i) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Rt(e, t, l, i) {
    return new y1(e, t, l, i);
  }
  function oo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ul(e, t) {
    var l = e.alternate;
    return l === null ? (l = Rt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function vd(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function zs(e, t, l, i, n, a) {
    var o = 0;
    if (i = e, typeof i == "function") oo(i) && (o = 1);
    else if (typeof i == "string")
      o = Km(
        e,
        l,
        he.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (i) {
        case At:
          return e = Rt(31, l, t, n), e.elementType = At, e.lanes = a, e;
        case ze:
          return Bi(l.children, n, a, t);
        case $e:
          o = 8, n |= 24;
          break;
        case Fe:
          return e = Rt(12, l, t, n | 2), e.elementType = Fe, e.lanes = a, e;
        case se:
          return e = Rt(13, l, t, n), e.elementType = se, e.lanes = a, e;
        case ae:
          return e = Rt(19, l, t, n), e.elementType = ae, e.lanes = a, e;
        case Pe:
        case z:
          return e = n | 32, e = Rt(30, l, t, e), e.elementType = z, e.lanes = a, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case Le:
                o = 10;
                break e;
              case ft:
                o = 9;
                break e;
              case Q:
                o = 11;
                break e;
              case Ae:
                o = 14;
                break e;
              case ie:
                o = 16, i = null;
                break e;
            }
          o = 29, l = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), i = null;
      }
    return t = Rt(o, l, t, n), t.elementType = e, t.type = i, t.lanes = a, t;
  }
  function Bi(e, t, l, i) {
    return e = Rt(7, e, i, t), e.lanes = l, e;
  }
  function ro(e, t, l) {
    return e = Rt(6, e, null, t), e.lanes = l, e;
  }
  function jd(e) {
    var t = Rt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function co(e, t, l) {
    return t = Rt(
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
  var Sd = /* @__PURE__ */ new WeakMap();
  function el(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Sd.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Fa(t)
      }, Sd.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Fa(t)
    };
  }
  var yn = [], vn = 0, ws = null, ga = 0, tl = [], ll = 0, li = null, vl = 1, jl = "";
  function Rl(e, t) {
    yn[vn++] = ga, yn[vn++] = ws, ws = e, ga = t;
  }
  function zd(e, t, l) {
    tl[ll++] = vl, tl[ll++] = jl, tl[ll++] = li, li = e;
    var i = vl;
    e = jl;
    var n = 32 - Nt(i) - 1;
    i &= ~(1 << n), l += 1;
    var a = 32 - Nt(t) + n;
    if (30 < a) {
      var o = n - n % 5;
      a = (i & (1 << o) - 1).toString(32), i >>= o, n -= o, vl = 1 << 32 - Nt(t) + n | l << n | i, jl = a + e;
    } else
      vl = 1 << a | l << n | i, jl = e;
  }
  function Es(e) {
    e.return !== null && (Rl(e, 1), zd(e, 1, 0));
  }
  function fo(e) {
    for (; e === ws; )
      ws = yn[--vn], yn[vn] = null, ga = yn[--vn], yn[vn] = null;
    for (; e === li; )
      li = tl[--ll], tl[ll] = null, jl = tl[--ll], tl[ll] = null, vl = tl[--ll], tl[ll] = null;
  }
  function wd(e, t) {
    tl[ll++] = vl, tl[ll++] = jl, tl[ll++] = li, vl = t.id, jl = t.overflow, li = e;
  }
  var gt = null, Ke = null, be = !1, ii = null, il = !1, ho = Error(c(519));
  function ni(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ma(el(t, e)), ho;
  }
  function Ed(e) {
    var t = e.stateNode, l = e.type, i = e.memoizedProps;
    switch (t[bt] = e, t[Ut] = i, l) {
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
        for (l = 0; l < Ra.length; l++)
          je(Ra[l], t);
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
        je("invalid", t), Uc(
          t,
          i.value,
          i.defaultValue,
          i.checked,
          i.defaultChecked,
          i.type,
          i.name,
          !0
        );
        break;
      case "select":
        je("invalid", t);
        break;
      case "textarea":
        je("invalid", t), Bc(t, i.value, i.defaultValue, i.children);
    }
    l = i.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || i.suppressHydrationWarning === !0 || Kh(t.textContent, l) ? (i.popover != null && (je("beforetoggle", t), je("toggle", t)), i.onScroll != null && je("scroll", t), i.onScrollEnd != null && je("scrollend", t), i.onClick != null && (t.onclick = yl), t = !0) : t = !1, t || ni(e, !0);
  }
  function Ms(e) {
    for (gt = e.return; gt; )
      switch (gt.tag) {
        case 5:
        case 31:
        case 13:
          il = !1;
          return;
        case 27:
        case 3:
          il = !0;
          return;
        default:
          gt = gt.return;
      }
  }
  function jn(e) {
    if (e !== gt) return !1;
    if (!be) return Ms(e), be = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Zr(e.type, e.memoizedProps)), l = !l), l && Ke && ni(e), Ms(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ke = fp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ke = fp(e);
    } else
      t === 27 ? (t = Ke, vi(e.type) ? (e = Fr, Fr = null, Ke = e) : Ke = t) : Ke = gt ? al(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Gi() {
    Ke = gt = null, be = !1;
  }
  function po() {
    var e = ii;
    return e !== null && (Vt === null ? Vt = e : Vt.push.apply(
      Vt,
      e
    ), ii = null), e;
  }
  function ma(e) {
    ii === null ? ii = [e] : ii.push(e);
  }
  var go = X(null), Vi = null, Bl = null;
  function ai(e, t, l) {
    Y(go, t._currentValue), t._currentValue = l;
  }
  function Gl(e) {
    e._currentValue = go.current, q(go);
  }
  function ks(e, t, l) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function mo(e, t, l, i) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var a = n.dependencies;
      if (a !== null) {
        var o = n.child;
        a = a.firstContext;
        e: for (; a !== null; ) {
          var d = a;
          a = n;
          for (var x = 0; x < t.length; x++)
            if (d.context === t[x]) {
              a.lanes |= l, d = a.alternate, d !== null && (d.lanes |= l), ks(
                a.return,
                l,
                e
              ), i || (o = null);
              break e;
            }
          a = d.next;
        }
      } else if (n.tag === 18) {
        if (o = n.return, o === null) throw Error(c(341));
        o.lanes |= l, a = o.alternate, a !== null && (a.lanes |= l), ks(o, l, e), o = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, o = n.alternate, o !== null && (o.lanes |= l), ks(
          n.return,
          l,
          e
        ), o = n.child, o = o !== null ? o.sibling : null) : o = n.child;
      if (o !== null) o.return = n;
      else
        for (o = n; o !== null; ) {
          if (o === e) {
            o = null;
            break;
          }
          if (n = o.sibling, n !== null) {
            n.return = o.return, o = n;
            break;
          }
          o = o.return;
        }
      n = o;
    }
  }
  function Yi(e, t, l, i) {
    e = null;
    for (var n = t, a = !1; n !== null; ) {
      if (!a) {
        if ((n.flags & 524288) !== 0) a = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var o = n.alternate;
        if (o === null) throw Error(c(387));
        if (o = o.memoizedProps, o !== null) {
          var d = n.type;
          qt(n.pendingProps.value, o.value) || (e !== null ? e.push(d) : e = [d]);
        }
      } else if (n === Jl.current) {
        if (o = n.alternate, o === null) throw Error(c(387));
        o.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Xn) : e = [Xn]);
      }
      n = n.return;
    }
    return e !== null && mo(
      t,
      e,
      l,
      i
    ), t.flags |= 262144, e !== null;
  }
  function Ns(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!qt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Zi(e) {
    Vi = e, Bl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return Md(Vi, e);
  }
  function Ts(e, t) {
    return Vi === null && Zi(e), Md(e, t);
  }
  function Md(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Bl === null) {
      if (e === null) throw Error(c(308));
      Bl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Bl = Bl.next = t;
    return l;
  }
  var v1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, i) {
        e.push(i);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, j1 = u.unstable_scheduleCallback, S1 = u.unstable_NormalPriority, at = {
    $$typeof: Le,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function xo() {
    return {
      controller: new v1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function xa(e) {
    e.refCount--, e.refCount === 0 && j1(S1, function() {
      e.controller.abort();
    });
  }
  function kd(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var i = t[e];
        l.indexOf(i) === -1 && l.push(i);
      }
    }
  }
  var ba = null;
  function z1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var ya = null, bo = 0, qi = 0, Sn = null;
  function w1(e, t) {
    if (ya === null) {
      var l = ya = [];
      bo = 0, qi = Lr(), Sn = {
        status: "pending",
        value: void 0,
        then: function(i) {
          l.push(i);
        }
      };
    }
    return bo++, t.then(Nd, Nd), t;
  }
  function Nd() {
    if (--bo === 0 && (ba = null, ya !== null)) {
      Sn !== null && (Sn.status = "fulfilled");
      var e = ya;
      ya = null, qi = 0, Sn = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function E1(e, t) {
    var l = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        i.status = "fulfilled", i.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (i.status = "rejected", i.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), i;
  }
  var Td = C.S;
  C.S = function(e, t) {
    if (Sh = _t(), typeof t == "object" && t !== null && typeof t.then == "function" && w1(e, t), ba !== null)
      for (var l = Gn; l !== null; )
        kd(l, ba), l = l.next;
    if (l = e.types, l !== null) {
      for (var i = Gn; i !== null; )
        kd(i, l), i = i.next;
      if (qi !== 0) {
        i = ba, i === null && (i = ba = []);
        for (var n = 0; n < l.length; n++) {
          var a = l[n];
          i.indexOf(a) === -1 && i.push(a);
        }
      }
    }
    Td !== null && Td(e, t);
  };
  var Qi = X(null);
  function yo() {
    var e = Qi.current;
    return e !== null ? e : Qe.pooledCache;
  }
  function As(e, t) {
    t === null ? Y(Qi, Qi.current) : Y(Qi, t.pool);
  }
  function Ad() {
    var e = yo();
    return e === null ? null : { parent: at._currentValue, pool: e };
  }
  var zn = Error(c(460)), vo = Error(c(474)), _s = Error(c(542)), Cs = { then: function() {
  } };
  function _d(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Cd(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(yl, yl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Ld(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
      default:
        if (typeof t.status == "string") t.then(yl, yl);
        else {
          if (e = Qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
          e = t, e.status = "pending", e.then(
            function(i) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = i;
              }
            },
            function(i) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = i;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Ld(e), e;
        }
        throw Ki = t, zn;
    }
  }
  function Xi(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ki = l, zn) : l;
    }
  }
  var Ki = null;
  function Od() {
    if (Ki === null) throw Error(c(459));
    var e = Ki;
    return Ki = null, e;
  }
  function Ld(e) {
    if (e === zn || e === _s)
      throw Error(c(483));
  }
  var wn = null, va = 0;
  function Os(e) {
    var t = va;
    return va += 1, wn === null && (wn = []), Cd(wn, e, t);
  }
  function si(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ls(e, t) {
    throw t.$$typeof === pe ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(
      c(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Dd(e) {
    function t(k, S) {
      if (e) {
        var A = k.deletions;
        A === null ? (k.deletions = [S], k.flags |= 16) : A.push(S);
      }
    }
    function l(k, S) {
      if (!e) return null;
      for (; S !== null; )
        t(k, S), S = S.sibling;
      return null;
    }
    function i(k) {
      for (var S = /* @__PURE__ */ new Map(); k !== null; )
        k.key === null ? S.set(k.index, k) : S.set(k.key, k), k = k.sibling;
      return S;
    }
    function n(k, S) {
      return k = Ul(k, S), k.index = 0, k.sibling = null, k;
    }
    function a(k, S, A) {
      return k.index = A, e ? (A = k.alternate, A !== null ? (A = A.index, A < S ? (k.flags |= 2, S) : A) : (k.flags |= 134217730, S)) : (k.flags |= 1048576, S);
    }
    function o(k) {
      return e && k.alternate === null && (k.flags |= 134217730), k;
    }
    function d(k, S, A, R) {
      return S === null || S.tag !== 6 ? (S = ro(A, k.mode, R), S.return = k, S) : (S = n(S, A), S.return = k, S);
    }
    function x(k, S, A, R) {
      var F = A.type;
      return F === ze ? (k = O(
        k,
        S,
        A.props.children,
        R,
        A.key
      ), si(k, A), k) : S !== null && (S.elementType === F || typeof F == "object" && F !== null && F.$$typeof === ie && Xi(F) === S.type) ? (S = n(S, A.props), si(S, A), S.return = k, S) : (S = zs(
        A.type,
        A.key,
        A.props,
        null,
        k.mode,
        R
      ), si(S, A), S.return = k, S);
    }
    function N(k, S, A, R) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== A.containerInfo || S.stateNode.implementation !== A.implementation ? (S = co(A, k.mode, R), S.return = k, S) : (S = n(S, A.children || []), S.return = k, S);
    }
    function O(k, S, A, R, F) {
      return S === null || S.tag !== 7 ? (S = Bi(
        A,
        k.mode,
        R,
        F
      ), S.return = k, S) : (S = n(S, A), S.return = k, S);
    }
    function B(k, S, A) {
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return S = ro(
          "" + S,
          k.mode,
          A
        ), S.return = k, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Ie:
            return A = zs(
              S.type,
              S.key,
              S.props,
              null,
              k.mode,
              A
            ), si(A, S), A.return = k, A;
          case le:
            return S = co(
              S,
              k.mode,
              A
            ), S.return = k, S;
          case ie:
            return S = Xi(S), B(k, S, A);
        }
        if (Ee(S) || ee(S))
          return S = Bi(
            S,
            k.mode,
            A,
            null
          ), S.return = k, S;
        if (typeof S.then == "function")
          return B(k, Os(S), A);
        if (S.$$typeof === Le)
          return B(
            k,
            Ts(k, S),
            A
          );
        Ls(k, S);
      }
      return null;
    }
    function M(k, S, A, R) {
      var F = S !== null ? S.key : null;
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return F !== null ? null : d(k, S, "" + A, R);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Ie:
            return A.key === F ? x(k, S, A, R) : null;
          case le:
            return A.key === F ? N(k, S, A, R) : null;
          case ie:
            return A = Xi(A), M(k, S, A, R);
        }
        if (Ee(A) || ee(A))
          return F !== null ? null : O(k, S, A, R, null);
        if (typeof A.then == "function")
          return M(
            k,
            S,
            Os(A),
            R
          );
        if (A.$$typeof === Le)
          return M(
            k,
            S,
            Ts(k, A),
            R
          );
        Ls(k, A);
      }
      return null;
    }
    function _(k, S, A, R, F) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return k = k.get(A) || null, d(S, k, "" + R, F);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case Ie:
            return k = k.get(
              R.key === null ? A : R.key
            ) || null, x(S, k, R, F);
          case le:
            return k = k.get(
              R.key === null ? A : R.key
            ) || null, N(S, k, R, F);
          case ie:
            return R = Xi(R), _(
              k,
              S,
              A,
              R,
              F
            );
        }
        if (Ee(R) || ee(R))
          return k = k.get(A) || null, O(S, k, R, F, null);
        if (typeof R.then == "function")
          return _(
            k,
            S,
            A,
            Os(R),
            F
          );
        if (R.$$typeof === Le)
          return _(
            k,
            S,
            A,
            Ts(S, R),
            F
          );
        Ls(S, R);
      }
      return null;
    }
    function K(k, S, A, R) {
      for (var F = null, ke = null, ne = S, oe = S = 0, ot = null; ne !== null && oe < A.length; oe++) {
        ne.index > oe ? (ot = ne, ne = null) : ot = ne.sibling;
        var _e = M(
          k,
          ne,
          A[oe],
          R
        );
        if (_e === null) {
          ne === null && (ne = ot);
          break;
        }
        e && ne && _e.alternate === null && t(k, ne), S = a(_e, S, oe), ke === null ? F = _e : ke.sibling = _e, ke = _e, ne = ot;
      }
      if (oe === A.length)
        return l(k, ne), be && Rl(k, oe), F;
      if (ne === null) {
        for (; oe < A.length; oe++)
          ne = B(k, A[oe], R), ne !== null && (S = a(
            ne,
            S,
            oe
          ), ke === null ? F = ne : ke.sibling = ne, ke = ne);
        return be && Rl(k, oe), F;
      }
      for (ne = i(ne); oe < A.length; oe++)
        ot = _(
          ne,
          k,
          oe,
          A[oe],
          R
        ), ot !== null && (e && (_e = ot.alternate, _e !== null && ne.delete(_e.key === null ? oe : _e.key)), S = a(
          ot,
          S,
          oe
        ), ke === null ? F = ot : ke.sibling = ot, ke = ot);
      return e && ne.forEach(function(Ei) {
        return t(k, Ei);
      }), be && Rl(k, oe), F;
    }
    function P(k, S, A, R) {
      if (A == null) throw Error(c(151));
      for (var F = null, ke = null, ne = S, oe = S = 0, ot = null, _e = A.next(); ne !== null && !_e.done; oe++, _e = A.next()) {
        ne.index > oe ? (ot = ne, ne = null) : ot = ne.sibling;
        var Ei = M(k, ne, _e.value, R);
        if (Ei === null) {
          ne === null && (ne = ot);
          break;
        }
        e && ne && Ei.alternate === null && t(k, ne), S = a(Ei, S, oe), ke === null ? F = Ei : ke.sibling = Ei, ke = Ei, ne = ot;
      }
      if (_e.done)
        return l(k, ne), be && Rl(k, oe), F;
      if (ne === null) {
        for (; !_e.done; oe++, _e = A.next())
          _e = B(k, _e.value, R), _e !== null && (S = a(_e, S, oe), ke === null ? F = _e : ke.sibling = _e, ke = _e);
        return be && Rl(k, oe), F;
      }
      for (ne = i(ne); !_e.done; oe++, _e = A.next())
        _e = _(ne, k, oe, _e.value, R), _e !== null && (e && (ot = _e.alternate, ot !== null && ne.delete(
          ot.key === null ? oe : ot.key
        )), S = a(_e, S, oe), ke === null ? F = _e : ke.sibling = _e, ke = _e);
      return e && ne.forEach(function(a0) {
        return t(k, a0);
      }), be && Rl(k, oe), F;
    }
    function me(k, S, A, R) {
      if (typeof A == "object" && A !== null && A.type === ze && A.key === null && A.props.ref === void 0 && (A = A.props.children), typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Ie:
            e: {
              for (var F = A.key; S !== null; ) {
                if (S.key === F) {
                  if (F = A.type, F === ze) {
                    if (S.tag === 7) {
                      l(
                        k,
                        S.sibling
                      ), R = n(
                        S,
                        A.props.children
                      ), si(R, A), R.return = k, k = R;
                      break e;
                    }
                  } else if (S.elementType === F || typeof F == "object" && F !== null && F.$$typeof === ie && Xi(F) === S.type) {
                    l(
                      k,
                      S.sibling
                    ), R = n(S, A.props), si(R, A), R.return = k, k = R;
                    break e;
                  }
                  l(k, S);
                  break;
                } else t(k, S);
                S = S.sibling;
              }
              A.type === ze ? (R = Bi(
                A.props.children,
                k.mode,
                R,
                A.key
              ), si(R, A), R.return = k, k = R) : (R = zs(
                A.type,
                A.key,
                A.props,
                null,
                k.mode,
                R
              ), si(R, A), R.return = k, k = R);
            }
            return o(k);
          case le:
            e: {
              for (F = A.key; S !== null; ) {
                if (S.key === F)
                  if (S.tag === 4 && S.stateNode.containerInfo === A.containerInfo && S.stateNode.implementation === A.implementation) {
                    l(
                      k,
                      S.sibling
                    ), R = n(S, A.children || []), R.return = k, k = R;
                    break e;
                  } else {
                    l(k, S);
                    break;
                  }
                else t(k, S);
                S = S.sibling;
              }
              R = co(A, k.mode, R), R.return = k, k = R;
            }
            return o(k);
          case ie:
            return A = Xi(A), me(
              k,
              S,
              A,
              R
            );
        }
        if (Ee(A))
          return K(
            k,
            S,
            A,
            R
          );
        if (ee(A)) {
          if (F = ee(A), typeof F != "function") throw Error(c(150));
          return A = F.call(A), P(
            k,
            S,
            A,
            R
          );
        }
        if (typeof A.then == "function")
          return me(
            k,
            S,
            Os(A),
            R
          );
        if (A.$$typeof === Le)
          return me(
            k,
            S,
            Ts(k, A),
            R
          );
        Ls(k, A);
      }
      return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A, S !== null && S.tag === 6 ? (l(k, S.sibling), R = n(S, A), R.return = k, k = R) : (l(k, S), R = ro(A, k.mode, R), R.return = k, k = R), o(k)) : l(k, S);
    }
    return function(k, S, A, R) {
      try {
        va = 0;
        var F = me(
          k,
          S,
          A,
          R
        );
        return wn = null, F;
      } catch (ne) {
        if (ne === zn || ne === _s) throw ne;
        var ke = Rt(29, ne, null, k.mode);
        return ke.lanes = R, ke.return = k, ke;
      } finally {
      }
    };
  }
  var Ji = Dd(!0), Hd = Dd(!1), ui = !1;
  function jo(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function So(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function oi(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ri(e, t, l) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (De & 2) !== 0) {
      var n = i.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), i.pending = t, t = Ss(e), yd(e, null, l), t;
    }
    return js(e, i, t, l), Ss(e);
  }
  function ja(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, qe(e, l);
    }
  }
  function zo(e, t) {
    var l = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, l === i)) {
      var n = null, a = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          a === null ? n = a = o : a = a.next = o, l = l.next;
        } while (l !== null);
        a === null ? n = a = t : a = a.next = t;
      } else n = a = t;
      l = {
        baseState: i.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: a,
        shared: i.shared,
        callbacks: i.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var wo = !1;
  function Sa() {
    if (wo) {
      var e = Sn;
      if (e !== null) throw e;
    }
  }
  function za(e, t, l, i) {
    wo = !1;
    var n = e.updateQueue;
    ui = !1;
    var a = n.firstBaseUpdate, o = n.lastBaseUpdate, d = n.shared.pending;
    if (d !== null) {
      n.shared.pending = null;
      var x = d, N = x.next;
      x.next = null, o === null ? a = N : o.next = N, o = x;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, d = O.lastBaseUpdate, d !== o && (d === null ? O.firstBaseUpdate = N : d.next = N, O.lastBaseUpdate = x));
    }
    if (a !== null) {
      var B = n.baseState;
      o = 0, O = N = x = null, d = a;
      do {
        var M = d.lane & -536870913, _ = M !== d.lane;
        if (_ ? (Me & M) === M : (i & M) === M) {
          M !== 0 && M === qi && (wo = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: null,
            next: null
          });
          e: {
            var K = e, P = d;
            M = t;
            var me = l;
            switch (P.tag) {
              case 1:
                if (K = P.payload, typeof K == "function") {
                  B = K.call(me, B, M);
                  break e;
                }
                B = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = P.payload, M = typeof K == "function" ? K.call(me, B, M) : K, M == null) break e;
                B = de({}, B, M);
                break e;
              case 2:
                ui = !0;
            }
          }
          M = d.callback, M !== null && (e.flags |= 64, _ && (e.flags |= 8192), _ = n.callbacks, _ === null ? n.callbacks = [M] : _.push(M));
        } else
          _ = {
            lane: M,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          }, O === null ? (N = O = _, x = B) : O = O.next = _, o |= M;
        if (d = d.next, d === null) {
          if (d = n.shared.pending, d === null)
            break;
          _ = d, d = _.next, _.next = null, n.lastBaseUpdate = _, n.shared.pending = null;
        }
      } while (!0);
      O === null && (x = B), n.baseState = x, n.firstBaseUpdate = N, n.lastBaseUpdate = O, a === null && (n.shared.lanes = 0), mi |= o, e.lanes = o, e.memoizedState = B;
    }
  }
  function Ud(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function Rd(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Ud(l[e], t);
  }
  var ci = X(null), Ds = X(0);
  function Bd(e, t) {
    e = Ql, Y(Ds, e), Y(ci, t), Ql = e | t.baseLanes;
  }
  function Eo() {
    Y(Ds, Ql), Y(ci, ci.current);
  }
  function Mo() {
    Ql = Ds.current, q(ci), q(Ds);
  }
  var vt = X(null), Tt = null;
  function di(e) {
    var t = e.alternate;
    Y(jt, jt.current & 1), Y(vt, e), Tt === null && (t === null || ci.current !== null || t.memoizedState !== null) && (Tt = e);
  }
  function ko(e) {
    Y(jt, jt.current), Y(vt, e), Tt === null && (Tt = e);
  }
  function Gd(e) {
    e.tag === 22 ? (Y(jt, jt.current), Y(vt, e), Tt === null && (Tt = e)) : fi();
  }
  function fi() {
    Y(jt, jt.current), Y(vt, vt.current);
  }
  function Qt(e) {
    q(vt), Tt === e && (Tt = null), q(jt);
  }
  var jt = X(0);
  function wa(e, t) {
    Y(vt, vt.current), Y(jt, t);
  }
  function No(e) {
    q(jt), q(vt), Tt === e && (Tt = null);
  }
  function Hs(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Ir(l) || $r(l)))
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
  var Vl = 0, ge = null, Ye = null, st = null, Us = !1, En = !1, Wi = !1, Rs = 0, Ea = 0, Mn = null, M1 = 0;
  function lt() {
    throw Error(c(321));
  }
  function To(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!qt(e[l], t[l])) return !1;
    return !0;
  }
  function Ao(e, t, l, i, n, a) {
    return Vl = a, ge = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = e === null || e.memoizedState === null ? wf : Ef, Wi = !1, a = l(i, n), Wi = !1, En && (a = Yd(
      t,
      l,
      i,
      n
    )), Vd(e), a;
  }
  function Vd(e) {
    C.H = Qs;
    var t = Ye !== null && Ye.next !== null;
    if (Vl = 0, st = Ye = ge = null, Us = !1, Ea = 0, Mn = null, t) throw Error(c(300));
    e === null || ut || (e = e.dependencies, e !== null && Ns(e) && (ut = !0));
  }
  function Yd(e, t, l, i) {
    ge = e;
    var n = 0;
    do {
      if (En && (Mn = null), Ea = 0, En = !1, 25 <= n) throw Error(c(301));
      if (n += 1, st = Ye = null, e.updateQueue != null) {
        var a = e.updateQueue;
        a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
      }
      C.H = L1, a = t(l, i);
    } while (En);
    return a;
  }
  function k1() {
    var e = C.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ma(t) : t, e = e.useState()[0], (Ye !== null ? Ye.memoizedState : null) !== e && (ge.flags |= 1024), t;
  }
  function _o() {
    var e = Rs !== 0;
    return Rs = 0, e;
  }
  function Co(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Oo(e) {
    if (Us) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Us = !1;
    }
    Vl = 0, st = Ye = ge = null, En = !1, Ea = Rs = 0, Mn = null;
  }
  function Ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return st === null ? ge.memoizedState = st = e : st = st.next = e, st;
  }
  function nt() {
    if (Ye === null) {
      var e = ge.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ye.next;
    var t = st === null ? ge.memoizedState : st.next;
    if (t !== null)
      st = t, Ye = e;
    else {
      if (e === null)
        throw ge.alternate === null ? Error(c(467)) : Error(c(310));
      Ye = e, e = {
        memoizedState: Ye.memoizedState,
        baseState: Ye.baseState,
        baseQueue: Ye.baseQueue,
        queue: Ye.queue,
        next: null
      }, st === null ? ge.memoizedState = st = e : st = st.next = e;
    }
    return st;
  }
  function Bs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ma(e) {
    var t = Ea;
    return Ea += 1, Mn === null && (Mn = []), e = Cd(Mn, e, t), t = ge, (st === null ? t.memoizedState : st.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? wf : Ef), e;
  }
  function Gs(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ma(e);
      if (e.$$typeof === V) return;
      if (e.$$typeof === Le) return yt(e);
    }
    throw Error(c(438, String(e)));
  }
  function Lo(e) {
    var t = null, l = ge.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var i = ge.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Bs(), ge.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), i = 0; i < e; i++)
        l[i] = ul;
    return t.index++, l;
  }
  function Yl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Vs(e) {
    var t = nt();
    return Do(t, Ye, e);
  }
  function Do(e, t, l) {
    var i = e.queue;
    if (i === null) throw Error(c(311));
    i.lastRenderedReducer = l;
    var n = e.baseQueue, a = i.pending;
    if (a !== null) {
      if (n !== null) {
        var o = n.next;
        n.next = a.next, a.next = o;
      }
      t.baseQueue = n = a, i.pending = null;
    }
    if (a = e.baseState, n === null) e.memoizedState = a;
    else {
      t = n.next;
      var d = o = null, x = null, N = t, O = !1;
      do {
        var B = N.lane & -536870913;
        if (B !== N.lane ? (Me & B) === B : (Vl & B) === B) {
          var M = N.revertLane;
          if (M === 0)
            x !== null && (x = x.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), B === qi && (O = !0);
          else if ((Vl & M) === M) {
            N = N.next, M === qi && (O = !0);
            continue;
          } else
            B = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, x === null ? (d = x = B, o = a) : x = x.next = B, ge.lanes |= M, mi |= M;
          B = N.action, Wi && l(a, B), a = N.hasEagerState ? N.eagerState : l(a, B);
        } else
          M = {
            lane: B,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, x === null ? (d = x = M, o = a) : x = x.next = M, ge.lanes |= B, mi |= B;
        N = N.next;
      } while (N !== null && N !== t);
      if (x === null ? o = a : x.next = d, !qt(a, e.memoizedState) && (ut = !0, O && (l = Sn, l !== null)))
        throw l;
      e.memoizedState = a, e.baseState = o, e.baseQueue = x, i.lastRenderedState = a;
    }
    return n === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function Ho(e) {
    var t = nt(), l = t.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = e;
    var i = l.dispatch, n = l.pending, a = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var o = n = n.next;
      do
        a = e(a, o.action), o = o.next;
      while (o !== n);
      qt(a, t.memoizedState) || (ut = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), l.lastRenderedState = a;
    }
    return [a, i];
  }
  function Zd(e, t, l) {
    var i = ge, n = nt(), a = be;
    if (a) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = t();
    var o = !qt(
      (Ye || n).memoizedState,
      l
    );
    if (o && (n.memoizedState = l, ut = !0), n = n.queue, Bo(Xd.bind(null, i, n, e), [
      e
    ]), e = n.getSnapshot !== t || o || st !== null && (st.memoizedState.tag & 1) !== 0, kn(
      e ? 9 : 8,
      { destroy: void 0 },
      Qd.bind(null, i, n, l, t),
      null
    ), e) {
      if (i.flags |= 2048, Qe === null) throw Error(c(349));
      a || (Vl & 127) !== 0 || qd(i, t, l);
    }
    return l;
  }
  function qd(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = ge.updateQueue, t === null ? (t = Bs(), ge.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Qd(e, t, l, i) {
    t.value = l, t.getSnapshot = i, Kd(t) && Jd(e);
  }
  function Xd(e, t, l) {
    return l(function() {
      Kd(t) && Jd(e);
    });
  }
  function Kd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !qt(e, l);
    } catch {
      return !0;
    }
  }
  function Jd(e) {
    var t = Ri(e, 2);
    t !== null && Yt(t, e, 2);
  }
  function Uo(e) {
    var t = Ot();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Wi) {
        rl(!0);
        try {
          l();
        } finally {
          rl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Yl,
      lastRenderedState: e
    }, t;
  }
  function Wd(e, t, l, i) {
    return e.baseState = l, Do(
      e,
      Ye,
      typeof i == "function" ? i : Yl
    );
  }
  function N1(e, t, l, i, n) {
    if (qs(e)) throw Error(c(485));
    if (e = t.action, e !== null) {
      var a = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          a.listeners.push(o);
        }
      };
      C.T !== null ? l(!0) : a.isTransition = !1, i(a), l = t.pending, l === null ? (a.next = t.pending = a, Id(t, a)) : (a.next = l.next, t.pending = l.next = a);
    }
  }
  function Id(e, t) {
    var l = t.action, i = t.payload, n = e.state;
    if (t.isTransition) {
      var a = C.T, o = {};
      o.types = a !== null ? a.types : null, C.T = o;
      try {
        var d = l(n, i), x = C.S;
        x !== null && x(o, d), $d(e, t, d);
      } catch (N) {
        Ro(e, t, N);
      } finally {
        a !== null && o.types !== null && (a.types = o.types), C.T = a;
      }
    } else
      try {
        a = l(n, i), $d(e, t, a);
      } catch (N) {
        Ro(e, t, N);
      }
  }
  function $d(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(i) {
        Fd(e, t, i);
      },
      function(i) {
        return Ro(e, t, i);
      }
    ) : Fd(e, t, l);
  }
  function Fd(e, t, l) {
    t.status = "fulfilled", t.value = l, Pd(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Id(e, l)));
  }
  function Ro(e, t, l) {
    var i = e.pending;
    if (e.pending = null, i !== null) {
      i = i.next;
      do
        t.status = "rejected", t.reason = l, Pd(t), t = t.next;
      while (t !== i);
    }
    e.action = null;
  }
  function Pd(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ef(e, t) {
    return t;
  }
  function tf(e, t) {
    if (be) {
      var l = Qe.formState;
      if (l !== null) {
        e: {
          var i = ge;
          if (be) {
            if (Ke) {
              t: {
                for (var n = Ke, a = il; n.nodeType !== 8; ) {
                  if (!a) {
                    n = null;
                    break t;
                  }
                  if (n = al(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                a = n.data, n = a === "F!" || a === "F" ? n : null;
              }
              if (n) {
                Ke = al(
                  n.nextSibling
                ), i = n.data === "F!";
                break e;
              }
            }
            ni(i);
          }
          i = !1;
        }
        i && (t = l[0]);
      }
    }
    return l = Ot(), l.memoizedState = l.baseState = t, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ef,
      lastRenderedState: t
    }, l.queue = i, l = jf.bind(
      null,
      ge,
      i
    ), i.dispatch = l, i = Uo(!1), a = qo.bind(
      null,
      ge,
      !1,
      i.queue
    ), i = Ot(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = n, l = N1.bind(
      null,
      ge,
      n,
      a,
      l
    ), n.dispatch = l, i.memoizedState = e, [t, l, !1];
  }
  function lf(e) {
    var t = nt();
    return nf(t, Ye, e);
  }
  function nf(e, t, l) {
    if (t = Do(
      e,
      t,
      ef
    )[0], e = Vs(Yl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = Ma(t);
      } catch (o) {
        throw o === zn ? _s : o;
      }
    else i = t;
    t = nt();
    var n = t.queue, a = n.dispatch;
    return l !== t.memoizedState && (ge.flags |= 2048, kn(
      9,
      { destroy: void 0 },
      T1.bind(null, n, l),
      null
    )), [i, a, e];
  }
  function T1(e, t) {
    e.action = t;
  }
  function af(e) {
    var t = nt(), l = Ye;
    if (l !== null)
      return nf(t, l, e);
    nt(), t = t.memoizedState, l = nt();
    var i = l.queue.dispatch;
    return l.memoizedState = e, [t, i, !1];
  }
  function kn(e, t, l, i) {
    return e = { tag: e, create: l, deps: i, inst: t, next: null }, t = ge.updateQueue, t === null && (t = Bs(), ge.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (i = l.next, l.next = e, e.next = i, t.lastEffect = e), e;
  }
  function sf() {
    return nt().memoizedState;
  }
  function Ys(e, t, l, i) {
    var n = Ot();
    ge.flags |= e, n.memoizedState = kn(
      1 | t,
      { destroy: void 0 },
      l,
      i === void 0 ? null : i
    );
  }
  function Zs(e, t, l, i) {
    var n = nt();
    i = i === void 0 ? null : i;
    var a = n.memoizedState.inst;
    Ye !== null && i !== null && To(i, Ye.memoizedState.deps) ? n.memoizedState = kn(t, a, l, i) : (ge.flags |= e, n.memoizedState = kn(
      1 | t,
      a,
      l,
      i
    ));
  }
  function uf(e, t) {
    Ys(8390656, 8, e, t);
  }
  function Bo(e, t) {
    Zs(2048, 8, e, t);
  }
  function A1(e) {
    ge.flags |= 4;
    var t = ge.updateQueue;
    if (t === null)
      t = Bs(), ge.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function of(e) {
    var t = nt().memoizedState;
    return A1({ ref: t, nextImpl: e }), function() {
      if ((De & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function rf(e, t) {
    return Zs(4, 2, e, t);
  }
  function cf(e, t) {
    return Zs(4, 4, e, t);
  }
  function df(e, t) {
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
  function ff(e, t, l) {
    l = l != null ? l.concat([e]) : null, Zs(4, 4, df.bind(null, t, e), l);
  }
  function Go() {
  }
  function hf(e, t) {
    var l = nt();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    return t !== null && To(t, i[1]) ? i[0] : (l.memoizedState = [e, t], e);
  }
  function pf(e, t) {
    var l = nt();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    if (t !== null && To(t, i[1]))
      return i[0];
    if (i = e(), Wi) {
      rl(!0);
      try {
        e();
      } finally {
        rl(!1);
      }
    }
    return l.memoizedState = [i, t], i;
  }
  function Vo(e, t, l) {
    return l === void 0 || (Vl & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = wh(), ge.lanes |= e, mi |= e, l);
  }
  function gf(e, t, l, i) {
    return qt(l, t) ? l : ci.current !== null ? (e = Vo(e, l, i), qt(e, t) || (ut = !0), e) : (Vl & 106) === 0 || (Vl & 1073741824) !== 0 && (Me & 261930) === 0 ? (ut = !0, e.memoizedState = l) : (e = wh(), ge.lanes |= e, mi |= e, t);
  }
  function mf(e, t, l, i, n) {
    var a = I.p;
    I.p = a !== 0 && 8 > a ? a : 8;
    var o = C.T, d = {};
    d.types = o !== null ? o.types : null, C.T = d, qo(e, !1, t, l);
    try {
      var x = n(), N = C.S;
      if (N !== null && N(d, x), x !== null && typeof x == "object" && typeof x.then == "function") {
        var O = E1(
          x,
          i
        );
        ka(
          e,
          t,
          O,
          Wt(e)
        );
      } else
        ka(
          e,
          t,
          i,
          Wt(e)
        );
    } catch (B) {
      ka(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: B },
        Wt()
      );
    } finally {
      I.p = a, o !== null && d.types !== null && (o.types = d.types), C.T = o;
    }
  }
  function _1() {
  }
  function Yo(e, t, l, i) {
    if (e.tag !== 5) throw Error(c(476));
    var n = xf(e).queue;
    mf(
      e,
      n,
      t,
      T,
      l === null ? _1 : function() {
        return bf(e), l(i);
      }
    );
  }
  function xf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: T,
      baseState: T,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Yl,
        lastRenderedState: T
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
        lastRenderedReducer: Yl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function bf(e) {
    var t = xf(e);
    t.next === null && (t = e.alternate.memoizedState), ka(
      e,
      t.next.queue,
      {},
      Wt()
    );
  }
  function Zo() {
    return yt(Xn);
  }
  function yf() {
    return nt().memoizedState;
  }
  function vf() {
    return nt().memoizedState;
  }
  function C1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Wt();
          e = oi(l);
          var i = ri(t, e, l);
          i !== null && (Yt(i, t, l), ja(i, t, l)), t = { cache: xo() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function O1(e, t, l) {
    var i = Wt();
    l = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, qs(e) ? Sf(t, l) : (l = uo(e, t, l, i), l !== null && (Yt(l, e, i), zf(l, t, i)));
  }
  function jf(e, t, l) {
    var i = Wt();
    ka(e, t, l, i);
  }
  function ka(e, t, l, i) {
    var n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (qs(e)) Sf(t, n);
    else {
      var a = e.alternate;
      if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null))
        try {
          var o = t.lastRenderedState, d = a(o, l);
          if (n.hasEagerState = !0, n.eagerState = d, qt(d, o))
            return js(e, t, n, 0), Qe === null && vs(), !1;
        } catch {
        } finally {
        }
      if (l = uo(e, t, n, i), l !== null)
        return Yt(l, e, i), zf(l, t, i), !0;
    }
    return !1;
  }
  function qo(e, t, l, i) {
    if (i = {
      lane: 2,
      revertLane: Lr(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, qs(e)) {
      if (t) throw Error(c(479));
    } else
      t = uo(
        e,
        l,
        i,
        2
      ), t !== null && Yt(t, e, 2);
  }
  function qs(e) {
    var t = e.alternate;
    return e === ge || t !== null && t === ge;
  }
  function Sf(e, t) {
    En = Us = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function zf(e, t, l) {
    if ((l & 4194048) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, qe(e, l);
    }
  }
  var Qs = {
    readContext: yt,
    use: Gs,
    useCallback: lt,
    useContext: lt,
    useEffect: lt,
    useImperativeHandle: lt,
    useLayoutEffect: lt,
    useInsertionEffect: lt,
    useMemo: lt,
    useReducer: lt,
    useRef: lt,
    useState: lt,
    useDebugValue: lt,
    useDeferredValue: lt,
    useTransition: lt,
    useSyncExternalStore: lt,
    useId: lt,
    useHostTransitionStatus: lt,
    useFormState: lt,
    useActionState: lt,
    useOptimistic: lt,
    useMemoCache: lt,
    useCacheRefresh: lt,
    useEffectEvent: lt
  }, wf = {
    readContext: yt,
    use: Gs,
    useCallback: function(e, t) {
      return Ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: uf,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Ys(
        4194308,
        4,
        df.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Ys(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ys(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = Ot();
      t = t === void 0 ? null : t;
      var i = e();
      if (Wi) {
        rl(!0);
        try {
          e();
        } finally {
          rl(!1);
        }
      }
      return l.memoizedState = [i, t], i;
    },
    useReducer: function(e, t, l) {
      var i = Ot();
      if (l !== void 0) {
        var n = l(t);
        if (Wi) {
          rl(!0);
          try {
            l(t);
          } finally {
            rl(!1);
          }
        }
      } else n = t;
      return i.memoizedState = i.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, i.queue = e, e = e.dispatch = O1.bind(
        null,
        ge,
        e
      ), [i.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Uo(e);
      var t = e.queue, l = jf.bind(null, ge, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Go,
    useDeferredValue: function(e, t) {
      var l = Ot();
      return Vo(l, e, t);
    },
    useTransition: function() {
      var e = Uo(!1);
      return e = mf.bind(
        null,
        ge,
        e.queue,
        !0,
        !1
      ), Ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var i = ge, n = Ot();
      if (be) {
        if (l === void 0)
          throw Error(c(407));
        l = l();
      } else {
        if (l = t(), Qe === null)
          throw Error(c(349));
        (Me & 127) !== 0 || qd(i, t, l);
      }
      n.memoizedState = l;
      var a = { value: l, getSnapshot: t };
      return n.queue = a, uf(Xd.bind(null, i, a, e), [
        e
      ]), i.flags |= 2048, kn(
        9,
        { destroy: void 0 },
        Qd.bind(
          null,
          i,
          a,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = Ot(), t = Qe.identifierPrefix;
      if (be) {
        var l = jl, i = vl;
        l = (i & ~(1 << 32 - Nt(i) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Rs++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = M1++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Zo,
    useFormState: tf,
    useActionState: tf,
    useOptimistic: function(e) {
      var t = Ot();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = qo.bind(
        null,
        ge,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: Lo,
    useCacheRefresh: function() {
      return Ot().memoizedState = C1.bind(
        null,
        ge
      );
    },
    useEffectEvent: function(e) {
      var t = Ot(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((De & 2) !== 0)
          throw Error(c(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Ef = {
    readContext: yt,
    use: Gs,
    useCallback: hf,
    useContext: yt,
    useEffect: Bo,
    useImperativeHandle: ff,
    useInsertionEffect: rf,
    useLayoutEffect: cf,
    useMemo: pf,
    useReducer: Vs,
    useRef: sf,
    useState: function() {
      return Vs(Yl);
    },
    useDebugValue: Go,
    useDeferredValue: function(e, t) {
      var l = nt();
      return gf(
        l,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Vs(Yl)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ma(e),
        t
      ];
    },
    useSyncExternalStore: Zd,
    useId: yf,
    useHostTransitionStatus: Zo,
    useFormState: lf,
    useActionState: lf,
    useOptimistic: function(e, t) {
      var l = nt();
      return Wd(l, Ye, e, t);
    },
    useMemoCache: Lo,
    useCacheRefresh: vf,
    useEffectEvent: of
  }, L1 = {
    readContext: yt,
    use: Gs,
    useCallback: hf,
    useContext: yt,
    useEffect: Bo,
    useImperativeHandle: ff,
    useInsertionEffect: rf,
    useLayoutEffect: cf,
    useMemo: pf,
    useReducer: Ho,
    useRef: sf,
    useState: function() {
      return Ho(Yl);
    },
    useDebugValue: Go,
    useDeferredValue: function(e, t) {
      var l = nt();
      return Ye === null ? Vo(l, e, t) : gf(
        l,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ho(Yl)[0], t = nt().memoizedState;
      return [
        typeof e == "boolean" ? e : Ma(e),
        t
      ];
    },
    useSyncExternalStore: Zd,
    useId: yf,
    useHostTransitionStatus: Zo,
    useFormState: af,
    useActionState: af,
    useOptimistic: function(e, t) {
      var l = nt();
      return Ye !== null ? Wd(l, Ye, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Lo,
    useCacheRefresh: vf,
    useEffectEvent: of
  };
  function Qo(e, t, l, i) {
    t = e.memoizedState, l = l(i, t), l = l == null ? t : de({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Xo = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var i = Wt(), n = oi(i);
      n.payload = t, l != null && (n.callback = l), t = ri(e, n, i), t !== null && (Yt(t, e, i), ja(t, e, i));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var i = Wt(), n = oi(i);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = ri(e, n, i), t !== null && (Yt(t, e, i), ja(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Wt(), i = oi(l);
      i.tag = 2, t != null && (i.callback = t), t = ri(e, i, l), t !== null && (Yt(t, e, l), ja(t, e, l));
    }
  };
  function Mf(e, t, l, i, n, a, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ha(l, i) || !ha(n, a) : !0;
  }
  function kf(e, t, l, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, i), t.state !== e && Xo.enqueueReplaceState(t, t.state, null);
  }
  function Ii(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var i in t)
        i !== "ref" && (l[i] = t[i]);
    }
    if (e = e.defaultProps) {
      l === t && (l = de({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Nf(e) {
    ys(e);
  }
  function Tf(e) {
    console.error(e);
  }
  function Af(e) {
    ys(e);
  }
  function Xs(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function _f(e, t, l) {
    try {
      var i = e.onCaughtError;
      i(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Ko(e, t, l) {
    return l = oi(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Xs(e, t);
    }, l;
  }
  function Cf(e) {
    return e = oi(e), e.tag = 3, e;
  }
  function Of(e, t, l, i) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var a = i.value;
      e.payload = function() {
        return n(a);
      }, e.callback = function() {
        _f(t, l, i);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
      _f(t, l, i), typeof n != "function" && (xi === null ? xi = /* @__PURE__ */ new Set([this]) : xi.add(this));
      var d = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: d !== null ? d : ""
      });
    });
  }
  function D1(e, t, l, i, n) {
    if (l.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = l.alternate, t !== null && Yi(
        t,
        l,
        n,
        !0
      ), l = vt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Tt === null ? hu() : l.alternate === null && it === 0 && (it = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, i === Cs ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), _r(e, i, n)), !1;
          case 22:
            return l.flags |= 65536, i === Cs ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : l.add(i)), _r(e, i, n)), !1;
        }
        throw Error(c(435, l.tag));
      }
      return _r(e, i, n), hu(), !1;
    }
    if (be)
      return t = vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, i !== ho && (e = Error(c(422), { cause: i }), ma(el(e, l)))) : (i !== ho && (t = Error(c(423), {
        cause: i
      }), ma(
        el(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, i = el(i, l), n = Ko(
        e.stateNode,
        i,
        n
      ), zo(e, n), it !== 4 && (it = 2)), !1;
    var a = Error(c(520), { cause: i });
    if (a = el(a, l), Da === null ? Da = [a] : Da.push(a), it !== 4 && (it = 2), t === null) return !0;
    i = el(i, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Ko(l.stateNode, i, e), zo(l, e), !1;
        case 1:
          if (t = l.type, a = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (xi === null || !xi.has(a))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Cf(n), Of(
              n,
              e,
              l,
              i
            ), zo(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Jo = Error(c(461)), ut = !1;
  function ct(e, t, l, i) {
    t.child = e === null ? Hd(t, null, l, i) : Ji(
      t,
      e.child,
      l,
      i
    );
  }
  function Lf(e, t, l, i, n) {
    l = l.render;
    var a = t.ref;
    if ("ref" in i) {
      var o = {};
      for (var d in i)
        d !== "ref" && (o[d] = i[d]);
    } else o = i;
    return Zi(t), i = Ao(
      e,
      t,
      l,
      o,
      a,
      n
    ), d = _o(), e !== null && !ut ? (Co(e, t, n), Zl(e, t, n)) : (be && d && Es(t), t.flags |= 1, ct(e, t, i, n), t.child);
  }
  function Df(e, t, l, i, n) {
    if (e === null) {
      var a = l.type;
      return typeof a == "function" && !oo(a) && a.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = a, Hf(
        e,
        t,
        a,
        i,
        n
      )) : (e = zs(
        l.type,
        null,
        i,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (a = e.child, !lr(e, n)) {
      var o = a.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ha, l(o, i) && e.ref === t.ref)
        return Zl(e, t, n);
    }
    return t.flags |= 1, e = Ul(a, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Hf(e, t, l, i, n) {
    if (e !== null) {
      var a = e.memoizedProps;
      if (ha(a, i) && e.ref === t.ref)
        if (ut = !1, t.pendingProps = i = a, lr(e, n))
          (e.flags & 131072) !== 0 && (ut = !0);
        else
          return t.lanes = e.lanes, Zl(e, t, n);
    }
    return Wo(
      e,
      t,
      l,
      i,
      n
    );
  }
  function Uf(e, t, l, i) {
    var n = i.children, a = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (a = a !== null ? a.baseLanes | l : l, e !== null) {
          for (i = t.child = e.child, n = 0; i !== null; )
            n = n | i.lanes | i.childLanes, i = i.sibling;
          i = n & ~a;
        } else i = 0, t.child = null;
        return Rf(
          e,
          t,
          a,
          l,
          i
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && As(
          t,
          a !== null ? a.cachePool : null
        ), a !== null ? Bd(t, a) : Eo(), Gd(t);
      else
        return i = t.lanes = 536870912, Rf(
          e,
          t,
          a !== null ? a.baseLanes | l : l,
          l,
          i
        );
    } else
      a !== null ? (As(t, a.cachePool), Bd(t, a), fi(), t.memoizedState = null) : (e !== null && As(t, null), Eo(), fi());
    return ct(e, t, n, l), t.child;
  }
  function Na(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Rf(e, t, l, i, n) {
    var a = yo();
    return a = a === null ? null : { parent: at._currentValue, pool: a }, t.memoizedState = {
      baseLanes: l,
      cachePool: a
    }, e !== null && As(t, null), Eo(), Gd(t), e !== null && Yi(e, t, i, !0), t.childLanes = n, null;
  }
  function Ks(e, t) {
    return t = Js(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Bf(e, t, l) {
    return Ji(t, e.child, null, l), e = Ks(t, t.pendingProps), e.flags |= 2, Qt(t), t.memoizedState = null, e;
  }
  function H1(e, t, l) {
    var i = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (be) {
        if (i.mode === "hidden")
          return e = Ks(t, i), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Na(null, e);
        if (ko(t), (e = Ke) ? (e = dp(
          e,
          il
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: li !== null ? { id: vl, overflow: jl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = jd(e), l.return = t, t.child = l, gt = t, Ke = null)) : e = null, e === null) throw ni(t);
        return t.lanes = 536870912, null;
      }
      return Ks(t, i);
    }
    var a = e.memoizedState;
    if (a !== null) {
      var o = a.dehydrated;
      if (ko(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Bf(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (ut || Yi(e, t, l, !1), n = (l & e.childLanes) !== 0, ut || n) {
        if (ci.current === null) {
          if (i = Qe, i !== null && (o = ht(i, l), o !== 0 && o !== a.retryLane))
            throw a.retryLane = o, Ri(e, o), Yt(i, e, o), Jo;
          hu();
        }
        t = Bf(
          e,
          t,
          l
        );
      } else
        e = a.treeContext, Ke = al(o.nextSibling), gt = t, be = !0, ii = null, il = !1, e !== null && wd(t, e), t = Ks(t, i), t.flags |= 134221824;
      return t;
    }
    return e = Ul(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Nn(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(c(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Wo(e, t, l, i, n) {
    return Zi(t), l = Ao(
      e,
      t,
      l,
      i,
      void 0,
      n
    ), i = _o(), e !== null && !ut ? (Co(e, t, n), Zl(e, t, n)) : (be && i && Es(t), t.flags |= 1, ct(e, t, l, n), t.child);
  }
  function Gf(e, t, l, i, n, a) {
    return Zi(t), t.updateQueue = null, l = Yd(
      t,
      i,
      l,
      n
    ), Vd(e), i = _o(), e !== null && !ut ? (Co(e, t, a), Zl(e, t, a)) : (be && i && Es(t), t.flags |= 1, ct(e, t, l, a), t.child);
  }
  function Vf(e, t, l, i, n) {
    if (Zi(t), t.stateNode === null) {
      var a = bn, o = l.contextType;
      typeof o == "object" && o !== null && (a = yt(o)), a = new l(i, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Xo, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = i, a.state = t.memoizedState, a.refs = {}, jo(t), o = l.contextType, a.context = typeof o == "object" && o !== null ? yt(o) : bn, a.state = t.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (Qo(
        t,
        l,
        o,
        i
      ), a.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Xo.enqueueReplaceState(a, a.state, null), za(t, i, a, n), Sa(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      a = t.stateNode;
      var d = t.memoizedProps, x = Ii(l, d);
      a.props = x;
      var N = a.context, O = l.contextType;
      o = bn, typeof O == "object" && O !== null && (o = yt(O));
      var B = l.getDerivedStateFromProps;
      O = typeof B == "function" || typeof a.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, O || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d || N !== o) && kf(
        t,
        a,
        i,
        o
      ), ui = !1;
      var M = t.memoizedState;
      a.state = M, za(t, i, a, n), Sa(), N = t.memoizedState, d || M !== N || ui ? (typeof B == "function" && (Qo(
        t,
        l,
        B,
        i
      ), N = t.memoizedState), (x = ui || Mf(
        t,
        l,
        x,
        i,
        M,
        N,
        o
      )) ? (O || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = N), a.props = i, a.state = N, a.context = o, i = x) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      a = t.stateNode, So(e, t), o = t.memoizedProps, O = Ii(l, o), a.props = O, B = t.pendingProps, M = a.context, N = l.contextType, x = bn, typeof N == "object" && N !== null && (x = yt(N)), d = l.getDerivedStateFromProps, (N = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== B || M !== x) && kf(
        t,
        a,
        i,
        x
      ), ui = !1, M = t.memoizedState, a.state = M, za(t, i, a, n), Sa();
      var _ = t.memoizedState;
      o !== B || M !== _ || ui || e !== null && e.dependencies !== null && Ns(e.dependencies) ? (typeof d == "function" && (Qo(
        t,
        l,
        d,
        i
      ), _ = t.memoizedState), (O = ui || Mf(
        t,
        l,
        O,
        i,
        M,
        _,
        x
      ) || e !== null && e.dependencies !== null && Ns(e.dependencies)) ? (N || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(i, _, x), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(
        i,
        _,
        x
      )), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = _), a.props = i, a.state = _, a.context = x, i = O) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return a = i, Nn(e, t), i = (t.flags & 128) !== 0, a || i ? (a = t.stateNode, l = i && typeof l.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && i ? (t.child = Ji(
      t,
      e.child,
      null,
      n
    ), t.child = Ji(
      t,
      null,
      l,
      n
    )) : ct(e, t, l, n), t.memoizedState = a.state, e = t.child) : e = Zl(
      e,
      t,
      n
    ), e;
  }
  function Yf(e, t, l, i) {
    return Gi(), t.flags |= 256, ct(e, t, l, i), t.child;
  }
  var Io = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function $o(e) {
    return { baseLanes: e, cachePool: Ad() };
  }
  function Fo(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Jt), e;
  }
  function Zf(e, t, l) {
    var i = t.pendingProps, n = !1, a = (t.flags & 128) !== 0, o;
    if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : (jt.current & 2) !== 0), o && (n = !0, t.flags &= -129), o = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (be) {
        if (n ? di(t) : fi(), (e = Ke) ? (e = dp(
          e,
          il
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: li !== null ? { id: vl, overflow: jl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = jd(e), l.return = t, t.child = l, gt = t, Ke = null)) : e = null, e === null) throw ni(t);
        return $r(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return a = i.children, i = i.fallback, n ? (fi(), n = t.mode, a = Js(
        { mode: "hidden", children: a },
        n
      ), i = Bi(
        i,
        n,
        l,
        null
      ), a.return = t, i.return = t, a.sibling = i, t.child = a, i = t.child, i.memoizedState = $o(l), i.childLanes = Fo(
        e,
        o,
        l
      ), t.memoizedState = Io, Na(null, i)) : (di(t), Po(t, a));
    }
    var d = e.memoizedState;
    if (d !== null) {
      var x = d.dehydrated;
      if (x !== null)
        return U1(
          e,
          t,
          a,
          o,
          i,
          x,
          d,
          l
        );
    }
    return n ? (fi(), n = i.fallback, a = t.mode, d = e.child, x = d.sibling, i = Ul(d, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = d.subtreeFlags & 1206910976, x !== null ? n = Ul(x, n) : (n = Bi(
      n,
      a,
      l,
      null
    ), n.flags |= 2), n.return = t, i.return = t, i.sibling = n, t.child = i, Na(null, i), i = t.child, n = e.child.memoizedState, n === null ? n = $o(l) : (a = n.cachePool, a !== null ? (d = at._currentValue, a = a.parent !== d ? { parent: d, pool: d } : a) : a = Ad(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: a
    }), i.memoizedState = n, i.childLanes = Fo(
      e,
      o,
      l
    ), t.memoizedState = Io, Na(e.child, i)) : (di(t), l = e.child, e = l.sibling, l = Ul(l, {
      mode: "visible",
      children: i.children
    }), l.return = t, l.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Po(e, t) {
    return t = Js(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Js(e, t) {
    return e = Rt(22, e, null, t), e.lanes = 0, e;
  }
  function Ws(e, t, l) {
    return Ji(t, e.child, null, l), e = Po(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function U1(e, t, l, i, n, a, o, d) {
    if (l)
      return t.flags & 256 ? (di(t), t.flags &= -257, Ws(
        e,
        t,
        d
      )) : t.memoizedState !== null ? (fi(), t.child = e.child, t.flags |= 128, null) : (fi(), a = n.fallback, o = t.mode, n = Js(
        { mode: "visible", children: n.children },
        o
      ), a = Bi(
        a,
        o,
        d,
        null
      ), a.flags |= 2, n.return = t, a.return = t, n.sibling = a, t.child = n, Ji(t, e.child, null, d), n = t.child, n.memoizedState = $o(d), n.childLanes = Fo(
        e,
        i,
        d
      ), t.memoizedState = Io, Na(null, n));
    if (di(t), $r(a)) {
      if (i = a.nextSibling && a.nextSibling.dataset, i) var x = i.dgst;
      return i = x, i !== "" && (n = Error(c(419)), n.stack = "", n.digest = i, ma({ value: n, source: null, stack: null })), Ws(
        e,
        t,
        d
      );
    }
    if (ut || Yi(e, t, d, !1), i = (d & e.childLanes) !== 0, ut || i) {
      if (ci.current !== null)
        return Ws(
          e,
          t,
          d
        );
      if (i = Qe, i !== null && (n = ht(
        i,
        d
      ), n !== 0 && n !== o.retryLane))
        throw o.retryLane = n, Ri(e, n), Yt(i, e, n), Jo;
      return Ir(a) || hu(), Ws(
        e,
        t,
        d
      );
    }
    return Ir(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, Ke = al(a.nextSibling), gt = t, be = !0, ii = null, il = !1, e !== null && wd(t, e), t = Po(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function qf(e, t, l) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), ks(e.return, t, l);
  }
  function Qf(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Hs(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Is(e, t, l, i, n, a) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: l,
      tailMode: n,
      treeForkCount: a
    } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = i, o.tail = l, o.tailMode = n, o.treeForkCount = a);
  }
  function er(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function tr(e, t, l) {
    var i = t.pendingProps, n = i.revealOrder, a = i.tail;
    i = i.children;
    var o = jt.current;
    if (t.flags & 128)
      return wa(t, o), null;
    var d = (o & 2) !== 0;
    if (d ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, wa(t, o), n === "backwards" && e !== null ? (er(e), ct(e, t, i, l), er(e)) : ct(e, t, i, l), i = be ? ga : 0, !d && e !== null && (e.flags & 128) !== 0)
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
        l = Qf(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, er(t)), Is(
          t,
          !0,
          n,
          null,
          a,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && Hs(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Is(
          t,
          !0,
          l,
          null,
          a,
          i
        );
        break;
      case "together":
        Is(
          t,
          !1,
          null,
          null,
          void 0,
          i
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = Qf(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Is(
          t,
          !1,
          n,
          l,
          a,
          i
        );
    }
    return t.child;
  }
  function Xf(e, t, l) {
    var i = t.pendingProps;
    return ai(t, t.type, i.value), ct(e, t, i.children, l), t.child;
  }
  function Zl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), mi |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Yi(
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
      for (e = t.child, l = Ul(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Ul(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function lr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ns(e)));
  }
  function R1(e, t, l) {
    switch (t.tag) {
      case 3:
        xl(t, t.stateNode.containerInfo), ai(t, at, e.memoizedState.cache), Gi();
        break;
      case 27:
      case 5:
        Wl(t);
        break;
      case 4:
        xl(t, t.stateNode.containerInfo);
        break;
      case 10:
        ai(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ko(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return di(t), t.flags |= 128, null;
          i = Yi(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return i || (l & n) !== 0 ? Zf(e, t, l) : (di(t), e = Zl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        di(t);
        break;
      case 19:
        if (t.flags & 128)
          return tr(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, i = (l & t.childLanes) !== 0, i || (Yi(
          e,
          t,
          l,
          !1
        ), i = (l & t.childLanes) !== 0), n) {
          if (i)
            return tr(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), wa(t, jt.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, Uf(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        ai(t, at, e.memoizedState.cache);
    }
    return Zl(e, t, l);
  }
  function Kf(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ut = !0;
      else {
        if (!lr(e, l) && (t.flags & 128) === 0)
          return ut = !1, R1(
            e,
            t,
            l
          );
        ut = (e.flags & 131072) !== 0;
      }
    else
      ut = !1, be && (t.flags & 1048576) !== 0 && zd(t, ga, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = Xi(t.elementType), t.type = e, typeof e == "function")
            oo(e) ? (i = Ii(e, i), t.tag = 1, t = Vf(
              null,
              t,
              e,
              i,
              l
            )) : (t.tag = 0, t = Wo(
              null,
              t,
              e,
              i,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === Q) {
                t.tag = 11, t = Lf(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (n === Ae) {
                t.tag = 14, t = Df(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (n === Le) {
                t.tag = 10, t.type = e, t = Xf(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = we(e) || e, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return Wo(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return i = t.type, n = Ii(
          i,
          t.pendingProps
        ), Vf(
          e,
          t,
          i,
          n,
          l
        );
      case 3:
        e: {
          if (xl(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          i = t.pendingProps;
          var a = t.memoizedState;
          n = a.element, So(e, t), za(t, i, null, l);
          var o = t.memoizedState;
          if (i = o.cache, ai(t, at, i), i !== a.cache && mo(
            t,
            [at],
            l,
            !0
          ), Sa(), i = o.element, a.isDehydrated)
            if (a = {
              element: i,
              isDehydrated: !1,
              cache: o.cache
            }, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
              t = Yf(
                e,
                t,
                i,
                l
              );
              break e;
            } else if (i !== n) {
              n = el(
                Error(c(424)),
                t
              ), ma(n), t = Yf(
                e,
                t,
                i,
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
              for (Ke = al(e.firstChild), gt = t, be = !0, ii = null, il = !0, l = Hd(
                t,
                null,
                i,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Gi(), i === n) {
              t = Zl(
                e,
                t,
                l
              );
              break e;
            }
            ct(e, t, i, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Nn(e, t), e === null ? (l = bp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : be || (t.stateNode = $h(
          t.type,
          t.pendingProps,
          Ze.current,
          t
        )) : t.memoizedState = bp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Wl(t), e === null && be && (i = t.stateNode = pp(
          t.type,
          t.pendingProps,
          Ze.current
        ), gt = t, il = !0, n = Ke, vi(t.type) ? (Fr = n, Ke = al(i.firstChild)) : Ke = n), ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), Nn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && be && ((n = i = Ke) && (i = Cm(
          i,
          t.type,
          t.pendingProps,
          il
        ), i !== null ? (t.stateNode = i, gt = t, Ke = al(i.firstChild), il = !1, n = !0) : n = !1), n || ni(t)), Wl(t), n = t.type, a = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = a.children, Zr(n, a) ? i = null : o !== null && Zr(n, o) && (t.flags |= 32), t.memoizedState !== null && (n = Ao(
          e,
          t,
          k1,
          null,
          null,
          l
        ), Xn._currentValue = n), Nn(e, t), ct(e, t, i, l), t.child;
      case 6:
        return e === null && be && ((e = l = Ke) && (l = Om(
          l,
          t.pendingProps,
          il
        ), l !== null ? (t.stateNode = l, gt = t, Ke = null, e = !0) : e = !1), e || ni(t)), null;
      case 13:
        return Zf(e, t, l);
      case 4:
        return xl(
          t,
          t.stateNode.containerInfo
        ), i = t.pendingProps, e === null ? t.child = Ji(
          t,
          null,
          i,
          l
        ) : ct(e, t, i, l), t.child;
      case 11:
        return Lf(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return i = t.pendingProps, Nn(e, t), ct(e, t, i, l), t.child;
      case 8:
        return ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Xf(e, t, l);
      case 9:
        return n = t.type._context, i = t.pendingProps.children, Zi(t), n = yt(n), i = i(n), t.flags |= 1, ct(e, t, i, l), t.child;
      case 14:
        return Df(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Hf(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return tr(e, t, l);
      case 31:
        return H1(e, t, l);
      case 22:
        return Uf(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Zi(t), i = yt(at), e === null ? (n = yo(), n === null && (n = Qe, a = xo(), n.pooledCache = a, a.refCount++, a !== null && (n.pooledCacheLanes |= l), n = a), t.memoizedState = { parent: i, cache: n }, jo(t), ai(t, at, n)) : ((e.lanes & l) !== 0 && (So(e, t), za(t, null, null, l), Sa()), n = e.memoizedState, a = t.memoizedState, n.parent !== i ? (n = { parent: i, cache: i }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), ai(t, at, i)) : (i = a.cache, ai(t, at, i), i !== n.cache && mo(
          t,
          [at],
          l,
          !0
        ))), ct(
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
        }), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : be && Es(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : Nn(e, t), ct(e, t, i.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function ql(e) {
    e.flags |= 4;
  }
  function ir(e, t, l, i, n) {
    var a;
    if ((a = (e.mode & 32) !== 0) && (a = l === null ? Sp(t, i) : Sp(t, i) && (i.src !== l.src || i.srcSet !== l.srcSet)), a) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Nh()) e.flags |= 8192;
        else
          throw Ki = Cs, vo;
    } else e.flags &= -16777217;
  }
  function Jf(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !zp(t))
      if (Nh()) e.flags |= 8192;
      else
        throw Ki = Cs, vo;
  }
  function $s(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? m() : 536870912, e.lanes |= t, On |= t);
  }
  function Ta(e, t) {
    if (!be)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, i = null; l !== null; )
            l.alternate !== null && (i = l), l = l.sibling;
          i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Je(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, i = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, i |= n.subtreeFlags & 1206910976, i |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, i |= n.subtreeFlags, i |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= i, e.childLanes = l, t;
  }
  function B1(e, t, l) {
    var i = t.pendingProps;
    switch (fo(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Je(t), null;
      case 1:
        return Je(t), null;
      case 3:
        return l = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Gl(at), $t(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (jn(t) ? ql(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, po())), Je(t), null;
      case 26:
        var n = t.type, a = t.memoizedState;
        return e === null ? (ql(t), a !== null ? (Je(t), Jf(t, a)) : (Je(t), ir(
          t,
          n,
          null,
          i,
          l
        ))) : a ? a !== e.memoizedState ? (ql(t), Je(t), Jf(t, a)) : (Je(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && ql(t), Je(t), ir(
          t,
          n,
          e,
          i,
          l
        )), null;
      case 27:
        if (Ht(t), l = Ze.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && ql(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Je(t), t.subtreeFlags &= -33554433, null;
          }
          e = he.current, jn(t) ? Ed(t) : (e = pp(n, i, l), t.stateNode = e, ql(t));
        }
        return Je(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ht(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && ql(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Je(t), t.subtreeFlags &= -33554433, null;
          }
          if (a = he.current, jn(t))
            Ed(t);
          else {
            var o = Ga(
              Ze.current
            );
            switch (a) {
              case 1:
                a = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                a = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    a = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    a = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    a = o.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(
                      a.firstChild
                    );
                    break;
                  case "select":
                    a = typeof i.is == "string" ? o.createElement("select", {
                      is: i.is
                    }) : o.createElement("select"), i.multiple ? a.multiple = !0 : i.size && (a.size = i.size);
                    break;
                  default:
                    a = typeof i.is == "string" ? o.createElement(n, { is: i.is }) : o.createElement(n);
                }
            }
            a[bt] = t, a[Ut] = i;
            e: for (o = t.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                a.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === t) break e;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === t)
                  break e;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            t.stateNode = a;
            e: switch (zt(a, n, i), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && ql(t);
          }
        }
        return Je(t), t.subtreeFlags &= -33554433, ir(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== i && ql(t);
        else {
          if (typeof i != "string" && t.stateNode === null)
            throw Error(c(166));
          if (e = Ze.current, jn(t)) {
            if (e = t.stateNode, l = t.memoizedProps, i = null, n = gt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  i = n.memoizedProps;
              }
            e[bt] = t, e = !!(e.nodeValue === l || i !== null && i.suppressHydrationWarning === !0 || Kh(e.nodeValue, l)), e || ni(t, !0);
          } else
            e = Ga(e).createTextNode(
              i
            ), e[bt] = t, t.stateNode = e;
        }
        return Je(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = jn(t), l !== null) {
            if (e === null) {
              if (!i) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(557));
              e[bt] = t;
            } else
              Gi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), e = !1;
          } else
            l = po(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Je(t), null;
      case 13:
        if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = jn(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(c(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(c(317));
              n[bt] = t;
            } else
              Gi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), n = !1;
          } else
            n = po(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
        }
        return Qt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = i !== null, e = e !== null && e.memoizedState !== null, l && (i = t.child, n = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (n = i.alternate.memoizedState.cachePool.pool), a = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (a = i.memoizedState.cachePool.pool), a !== n && (i.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), $s(t, t.updateQueue), Je(t), null);
      case 4:
        return $t(), e === null && Rr(t.stateNode.containerInfo), t.flags |= 67108864, Je(t), null;
      case 10:
        return Gl(t.type), Je(t), null;
      case 19:
        if (No(t), i = t.memoizedState, i === null) return Je(t), null;
        if (n = (t.flags & 128) !== 0, a = i.rendering, a === null)
          if (n) Ta(i, !1);
          else {
            if (it !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (a = Hs(e), a !== null) {
                  for (t.flags |= 128, Ta(i, !1), e = a.updateQueue, t.updateQueue = e, $s(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    vd(l, e), l = l.sibling;
                  return wa(
                    t,
                    jt.current & 1 | 2
                  ), be && Rl(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && _t() > ru && (t.flags |= 128, n = !0, Ta(i, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Hs(a), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, $s(t, e), Ta(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !a.alternate && !be)
                return Je(t), null;
            } else
              2 * _t() - i.renderingStartTime > ru && l !== 536870912 && (t.flags |= 128, n = !0, Ta(i, !1), t.lanes = 4194304);
          i.isBackwards ? (a.sibling = t.child, t.child = a) : (e = i.last, e !== null ? e.sibling = a : t.child = a, i.last = a);
        }
        if (i.tail !== null) {
          e = i.tail;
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
          return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = _t(), e.sibling = null, a = jt.current, a = n ? a & 1 | 2 : a & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !l || be ? wa(t, a) : (l = a, Y(vt, t), Y(jt, l), Tt === null && (Tt = t)), be && Rl(t, i.treeForkCount), e;
        }
        return Je(t), null;
      case 22:
      case 23:
        return Qt(t), Mo(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Je(t), l = t.updateQueue, l !== null && $s(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== l && (t.flags |= 2048), e !== null && q(Qi), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Gl(at), Je(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Je(t), null;
    }
    throw Error(c(156, t.tag));
  }
  function G1(e, t) {
    switch (fo(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Gl(at), $t(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ht(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Qt(t), t.alternate === null)
            throw Error(c(340));
          Gi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          Gi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return No(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return $t(), null;
      case 10:
        return Gl(t.type), null;
      case 22:
      case 23:
        return Qt(t), Mo(), e !== null && q(Qi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Gl(at), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Wf(e, t) {
    switch (fo(t), t.tag) {
      case 3:
        Gl(at), $t();
        break;
      case 26:
      case 27:
      case 5:
        Ht(t);
        break;
      case 4:
        $t();
        break;
      case 31:
        t.memoizedState !== null && Qt(t);
        break;
      case 13:
        Qt(t);
        break;
      case 19:
        No(t);
        break;
      case 10:
        Gl(t.type);
        break;
      case 22:
      case 23:
        Qt(t), Mo(), e !== null && q(Qi);
        break;
      case 24:
        Gl(at);
    }
  }
  function Aa(e, t) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var n = i.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            i = void 0;
            var a = l.create, o = l.inst;
            i = a(), o.destroy = i;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (d) {
      Ge(t, t.return, d);
    }
  }
  function hi(e, t, l) {
    try {
      var i = t.updateQueue, n = i !== null ? i.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        i = a;
        do {
          if ((i.tag & e) === e) {
            var o = i.inst, d = o.destroy;
            if (d !== void 0) {
              o.destroy = void 0, n = t;
              var x = l, N = d;
              try {
                N();
              } catch (O) {
                Ge(
                  n,
                  x,
                  O
                );
              }
            }
          }
          i = i.next;
        } while (i !== a);
      }
    } catch (O) {
      Ge(t, t.return, O);
    }
  }
  function If(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Rd(t, l);
      } catch (i) {
        Ge(e, e.return, i);
      }
    }
  }
  function $f(e, t, l) {
    l.props = Ii(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (i) {
      Ge(e, t, i);
    }
  }
  function Sl(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var i = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, a = Dl(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== a) && (n.ref = np(a)), i = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var o = new It(e);
              v(
                e.child,
                !1,
                Am,
                o,
                void 0,
                void 0
              ), e.stateNode = o;
            }
            i = e.stateNode;
            break;
          default:
            i = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(i) : l.current = i;
      }
    } catch (d) {
      Ge(e, t, d);
    }
  }
  function St(e, t) {
    var l = e.ref, i = e.refCleanup;
    if (l !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (n) {
          Ge(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Ge(e, t, n);
        }
      else l.current = null;
  }
  function Fs(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        cp(
          e.stateNode,
          t[l]
        );
  }
  function Ff(e) {
    for (var t = e.return; t !== null && (ar(t) && cp(e.stateNode, t.stateNode), !nr(t)); )
      t = t.return;
  }
  function _a(e) {
    for (var t = e.return; t !== null && (ar(t) && _m(e.stateNode, t.stateNode), !nr(t)); )
      t = t.return;
  }
  function nr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function ar(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function sr(e) {
    var t = e.type, l = e.memoizedProps, i = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && i.focus();
          break e;
        case "img":
          l.src ? i.src = l.src : l.srcSet && (i.srcset = l.srcSet);
      }
    } catch (n) {
      Ge(e, e.return, n);
    }
  }
  function ur(e, t, l) {
    try {
      var i = e.stateNode;
      fm(i, e.type, l, t), i[Ut] = t;
    } catch (n) {
      Ge(e, e.return, n);
    }
  }
  function Pf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && vi(e.type) || e.tag === 4;
  }
  function or(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Pf(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && vi(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function rr(e, t, l, i) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = yl)), Fs(e, i), Oe = !0;
    else if (n !== 4 && (n === 27 && (Fs(e, i), i = null, vi(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (rr(
        e,
        t,
        l,
        i
      ), e = e.sibling; e !== null; )
        rr(
          e,
          t,
          l,
          i
        ), e = e.sibling;
  }
  function Ps(e, t, l, i) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), Fs(e, i), Oe = !0;
    else if (n !== 4 && (n === 27 && (Fs(e, i), i = null, vi(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Ps(
        e,
        t,
        l,
        i
      ), e = e.sibling; e !== null; )
        Ps(
          e,
          t,
          l,
          i
        ), e = e.sibling;
  }
  function eh(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var i = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      zt(t, i, l), t[bt] = e, t[Ut] = l;
    } catch (a) {
      Ge(e, e.return, a);
    }
  }
  var eu = !1, Xt = null;
  function th(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (eu = !0);
  }
  var zl = null;
  function lh() {
    var e = zl;
    return zl = null, e;
  }
  var Bt = 0;
  function Tn(e, t, l, i, n) {
    return Bt = 0, ih(
      e.child,
      t,
      l,
      i,
      n
    );
  }
  function ih(e, t, l, i, n) {
    for (var a = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (i !== null) {
          var d = Xr(o);
          i.push(d), d.view && (a = !0);
        } else
          a || Xr(o).view && (a = !0);
        eu = !0, lp(
          o,
          Bt === 0 ? t : t + "_" + Bt,
          l
        ), Bt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || ih(
        e.child,
        t,
        l,
        i,
        n
      ) && (a = !0));
      e = e.sibling;
    }
    return a;
  }
  function wl(e, t) {
    for (; e !== null; )
      e.tag === 5 ? ip(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || wl(
        e.child,
        t
      )), e = e.sibling;
  }
  function tu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (tu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(c(544));
          var l = t.name;
          t = Hl(t.default, t.share), t !== "none" && (Tn(
            e,
            l,
            t,
            null,
            !1
          ) || wl(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function cr(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, i = e.memoizedProps, n = Dl(i, l), a = Hl(
        i.default,
        l.paired ? i.share : i.enter
      );
      a !== "none" ? Tn(e, n, a, null, !1) ? (tu(e), l.paired || t || Un(e, i.onEnter)) : wl(e.child, !1) : tu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        cr(e, t), e = e.sibling;
    else tu(e);
  }
  function dr(e) {
    if (Xt !== null && Xt.size !== 0) {
      var t = Xt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, i = l.name;
              if (i != null && i !== "auto") {
                var n = t.get(i);
                if (n !== void 0) {
                  var a = Hl(
                    l.default,
                    l.share
                  );
                  if (a !== "none" && (Tn(
                    e,
                    i,
                    a,
                    null,
                    !1
                  ) ? (a = e.stateNode, n.paired = a, a.paired = n, Un(e, l.onShare)) : wl(e.child, !1)), t.delete(i), t.size === 0) break;
                }
              }
            }
            dr(e);
          }
          e = e.sibling;
        }
    }
  }
  function fr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = Dl(t, e.stateNode), i = Xt !== null ? Xt.get(l) : void 0, n = Hl(
        t.default,
        i !== void 0 ? t.share : t.exit
      );
      n !== "none" && (Tn(e, l, n, null, !1) ? i !== void 0 ? (n = e.stateNode, i.paired = n, n.paired = i, Xt.delete(l), Un(e, t.onShare)) : Un(e, t.onExit) : wl(e.child, !1)), Xt !== null && dr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        fr(e), e = e.sibling;
    else
      Xt !== null && dr(e);
  }
  function nh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = Dl(t, e.stateNode);
        t = Hl(t.default, t.update), e.flags &= -5, t !== "none" && Tn(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && nh(e);
      e = e.sibling;
    }
  }
  function hr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, wl(e.child, !1));
          }
          hr(e);
        }
        e = e.sibling;
      }
  }
  function lu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, wl(e.child, !1), hr(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        lu(e), e = e.sibling;
    else hr(e);
  }
  function ah(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? wl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && ah(e), e = e.sibling;
  }
  function pr(e, t, l, i, n, a, o) {
    for (var d = !1; t !== null; ) {
      if (t.tag === 5) {
        var x = t.stateNode;
        if (a !== null && Bt < a.length) {
          var N = a[Bt], O = Xr(x);
          (N.view || O.view) && (d = !0);
          var B;
          if (B = (e.flags & 4) === 0)
            if (O.clip) B = !0;
            else {
              B = N.rect;
              var M = O.rect;
              B = B.y !== M.y || B.x !== M.x || B.height !== M.height || B.width !== M.width;
            }
          B && (e.flags |= 4), O.abs ? O = !N.abs : (N = N.rect, O = O.rect, O = N.height !== O.height || N.width !== O.width), O && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && lp(
          x,
          Bt === 0 ? l : l + "_" + Bt,
          n
        ), d && (e.flags & 4) !== 0 || (zl === null && (zl = []), zl.push(
          x,
          Bt === 0 ? i : i + "_" + Bt,
          t.memoizedProps
        )), Bt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : pr(
        e,
        t.child,
        l,
        i,
        n,
        a,
        o
      ) && (d = !0));
      t = t.sibling;
    }
    return d;
  }
  function sh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, i = e.stateNode, n = Dl(l, i), a = Hl(l.default, l.update), o;
        o = e.memoizedState, e.memoizedState = null, i = e;
        var d = e.child;
        Bt = 0, n = pr(
          i,
          d,
          n,
          n,
          a,
          o,
          !1
        ), (e.flags & 4) !== 0 && n && Un(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && sh(e);
      e = e.sibling;
    }
  }
  var mt = !1, He = !1, El = !1, gr = !1, uh = typeof WeakSet == "function" ? WeakSet : Set, xt = null, Ml = !1, Ca = !1, iu = !1, mr = !1;
  function V1(e, t, l) {
    if (e = e.containerInfo, Vr = Kn, e = cd(e), to(e)) {
      if ("selectionStart" in e)
        var i = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          i = (i = e.ownerDocument) && i.defaultView || window;
          var n = i.getSelection && i.getSelection();
          if (n && n.rangeCount !== 0) {
            i = n.anchorNode;
            var a = n.anchorOffset, o = n.focusNode;
            n = n.focusOffset;
            try {
              i.nodeType, o.nodeType;
            } catch {
              i = null;
              break e;
            }
            var d = 0, x = -1, N = -1, O = 0, B = 0, M = e, _ = null;
            t: for (; ; ) {
              for (var K; M !== i || a !== 0 && M.nodeType !== 3 || (x = d + a), M !== o || n !== 0 && M.nodeType !== 3 || (N = d + n), M.nodeType === 3 && (d += M.nodeValue.length), (K = M.firstChild) !== null; )
                _ = M, M = K;
              for (; ; ) {
                if (M === e) break t;
                if (_ === i && ++O === a && (x = d), _ === o && ++B === n && (N = d), (K = M.nextSibling) !== null) break;
                M = _, _ = M.parentNode;
              }
              M = K;
            }
            i = x === -1 || N === -1 ? null : { start: x, end: N };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Yr = { focusedElem: e, selectionRange: i }, Kn = !1, l = (l & 335544064) === l, xt = t, t = l ? 9270 : 1024; xt !== null; ) {
      if (e = xt, l && (i = e.deletions, i !== null))
        for (a = 0; a < i.length; a++)
          l && fr(i[a]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && th(e), nu(l);
      else {
        if (e.tag === 22) {
          if (i = e.alternate, e.memoizedState !== null) {
            i !== null && i.memoizedState === null && l && fr(i), nu(l);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            l && th(e), nu(l);
            continue;
          }
        }
        i = e.child, (e.subtreeFlags & t) !== 0 && i !== null ? (i.return = e, xt = i) : (l && nh(e), nu(l));
      }
    }
    Xt = null;
  }
  function nu(e) {
    for (; xt !== null; ) {
      var t = xt, l = e, i = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && i !== null) {
            l = void 0, n = i.memoizedProps, i = i.memoizedState;
            var a = t.stateNode;
            try {
              var o = Ii(
                t.type,
                n
              );
              l = a.getSnapshotBeforeUpdate(
                o,
                i
              ), a.__reactInternalSnapshotBeforeUpdate = l;
            } catch (d) {
              Ge(t, t.return, d);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (i = t.stateNode.containerInfo, l = i.nodeType, l === 9)
              Wr(i);
            else if (l === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Wr(i);
                  break;
                default:
                  i.textContent = "";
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
          l && i !== null && (l = Dl(
            i.memoizedProps,
            i.stateNode
          ), n = t.memoizedProps, n = Hl(n.default, n.update), n !== "none" && Tn(
            i,
            l,
            n,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(c(163));
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, xt = i;
        break;
      }
      xt = t.return;
    }
  }
  function oh(e, t, l) {
    var i = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        kl(e, l), i & 4 && Aa(5, l);
        break;
      case 1:
        if (kl(e, l), i & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (o) {
              Ge(l, l.return, o);
            }
          else {
            var n = Ii(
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
            } catch (o) {
              Ge(
                l,
                l.return,
                o
              );
            }
          }
        i & 64 && If(l), i & 512 && Sl(l, l.return);
        break;
      case 3:
        if (kl(e, l), i & 64 && (e = l.updateQueue, e !== null)) {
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
            Rd(e, t);
          } catch (o) {
            Ge(l, l.return, o);
          }
        }
        break;
      case 27:
        t === null && i & 4 && eh(l);
      case 26:
      case 5:
        kl(e, l), t === null && i & 4 && sr(l), i & 512 && Sl(l, l.return);
        break;
      case 12:
        kl(e, l);
        break;
      case 31:
        kl(e, l), i & 4 && fh(e, l);
        break;
      case 13:
        kl(e, l), i & 4 && hh(e, l), i & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = P1.bind(
          null,
          l
        ), Lm(e, l))));
        break;
      case 22:
        if (i = l.memoizedState !== null || mt, !i) {
          var a = t !== null && t.memoizedState !== null || He;
          t = mt, n = He, mt = i, (He = a) && !n ? (i = 2, (l.subtreeFlags & 8772) !== 0 && (i |= 1), hl(
            e,
            l,
            i
          )) : kl(e, l), mt = t, He = n;
        }
        break;
      case 30:
        kl(e, l), i & 512 && Sl(l, l.return);
        break;
      case 7:
        i & 512 && Sl(l, l.return);
      default:
        kl(e, l);
    }
  }
  function xr(e, t) {
    for (e = e.child; e !== null; )
      rh(e, t), e = e.sibling;
  }
  function rh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var i = l.style;
            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
          } else {
            var n = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
            n.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (x) {
          Ge(e, e.return, x);
        }
        br(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Oe = !0;
        } catch (x) {
          Ge(e, e.return, x);
        }
        break;
      case 18:
        try {
          var d = e.stateNode;
          t ? tp(d, !0) : tp(e.stateNode, !1);
        } catch (x) {
          Ge(e, e.return, x);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && xr(e, t);
        break;
      default:
        xr(e, t);
    }
  }
  function br(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, i = t;
          switch (l.tag) {
            case 4:
              rh(l, i);
              break e;
            case 22:
              l.memoizedState === null && br(l, i);
              break e;
            default:
              br(l, i);
          }
        }
        e = e.sibling;
      }
  }
  function ch(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ch(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && rs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var et = null, Gt = !1;
  function dl(e, t, l) {
    for (l = l.child; l !== null; )
      dh(e, t, l), l = l.sibling;
  }
  function dh(e, t, l) {
    if (kt && typeof kt.onCommitFiberUnmount == "function")
      try {
        kt.onCommitFiberUnmount($l, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        He || St(l, t), dl(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !He && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        He || St(l, t), _a(l);
        var i = et, n = Gt;
        vi(l.type) && (et = l.stateNode, Gt = !1), dl(
          e,
          t,
          l
        ), gp(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), et = i, Gt = n;
        break;
      case 5:
        He || St(l, t), _a(l);
      case 6:
        if (l.tag === 6 && _a(l), i = et, n = Gt, et = null, dl(
          e,
          t,
          l
        ), et = i, Gt = n, et !== null)
          if (Gt)
            try {
              (et.nodeType === 9 ? et.body : et.nodeName === "HTML" ? et.ownerDocument.body : et).removeChild(l.stateNode), Oe = !0;
            } catch (a) {
              Ge(
                l,
                t,
                a
              );
            }
          else
            try {
              et.removeChild(l.stateNode), Oe = !0;
            } catch (a) {
              Ge(
                l,
                t,
                a
              );
            }
        break;
      case 18:
        et !== null && (Gt ? (e = et, ep(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Jn(e)) : ep(et, l.stateNode));
        break;
      case 4:
        i = et, n = Gt, et = l.stateNode.containerInfo, Gt = !0, dl(
          e,
          t,
          l
        ), et = i, Gt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        hi(2, l, t), He || hi(4, l, t), dl(
          e,
          t,
          l
        );
        break;
      case 1:
        He || (St(l, t), i = l.stateNode, typeof i.componentWillUnmount == "function" && $f(
          l,
          t,
          i
        )), dl(
          e,
          t,
          l
        );
        break;
      case 21:
        dl(
          e,
          t,
          l
        );
        break;
      case 22:
        He = (i = He) || l.memoizedState !== null, dl(
          e,
          t,
          l
        ), He = i;
        break;
      case 30:
        St(l, t), dl(
          e,
          t,
          l
        );
        break;
      case 7:
        He || St(l, t), dl(
          e,
          t,
          l
        );
        break;
      default:
        dl(
          e,
          t,
          l
        );
    }
  }
  function fh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Jn(e);
      } catch (l) {
        Ge(t, t.return, l);
      }
    }
  }
  function hh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Jn(e);
      } catch (l) {
        Ge(t, t.return, l);
      }
  }
  function Y1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new uh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new uh()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function au(e, t) {
    var l = Y1(e);
    t.forEach(function(i) {
      if (!l.has(i)) {
        l.add(i);
        var n = em.bind(null, e, i);
        i.then(n, n);
      }
    });
  }
  function Lt(e, t, l) {
    var i = t.deletions;
    if (i !== null)
      for (var n = 0; n < i.length; n++) {
        var a = i[n], o = e, d = t, x = d;
        e: for (; x !== null; ) {
          switch (x.tag) {
            case 27:
              if (vi(x.type)) {
                et = x.stateNode, Gt = !1;
                break e;
              }
              break;
            case 5:
              et = x.stateNode, Gt = !1;
              break e;
            case 3:
            case 4:
              et = x.stateNode.containerInfo, Gt = !0;
              break e;
          }
          x = x.return;
        }
        if (et === null) throw Error(c(160));
        dh(o, d, a), et = null, Gt = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ph(t, e, l), t = t.sibling;
  }
  var fl = null;
  function ph(e, t, l) {
    var i = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (i = e.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var a = 0; a < i.length; a++) {
            var o = i[a];
            o.ref.impl = o.nextImpl;
          }
        Lt(t, e, l), Dt(e), n & 4 && (hi(3, e, e.return), Aa(3, e), hi(5, e, e.return));
        break;
      case 1:
        Lt(t, e, l), Dt(e), n & 512 && (He || i === null || St(i, i.return)), n & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (a = fl, Lt(t, e, l), Dt(e), n & 512 && (He || i === null || St(i, i.return)), n & 4)
          if (n = i !== null ? i.memoizedState : null, l = e.memoizedState, i === null)
            if (l === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = $h(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = a.ownerDocument || a;
                    t: switch (t) {
                      case "title":
                        i = n.getElementsByTagName("title")[0], (!i || i[na] || i[bt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = n.createElement(t), n.head.insertBefore(
                          i,
                          n.querySelector("head > title")
                        )), zt(i, t, l), i[bt] = e, pt(i), t = i;
                        break e;
                      case "link":
                        if (a = jp(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (o = 0; o < a.length; o++)
                            if (i = a[o], i.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && i.getAttribute("rel") === (l.rel == null ? null : l.rel) && i.getAttribute("title") === (l.title == null ? null : l.title) && i.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              a.splice(o, 1);
                              break t;
                            }
                        }
                        i = n.createElement(t), zt(i, t, l), n.head.appendChild(i);
                        break;
                      case "meta":
                        if (a = jp(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (o = 0; o < a.length; o++)
                            if (i = a[o], i.getAttribute("content") === (l.content == null ? null : "" + l.content) && i.getAttribute("name") === (l.name == null ? null : l.name) && i.getAttribute("property") === (l.property == null ? null : l.property) && i.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && i.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              a.splice(o, 1);
                              break t;
                            }
                        }
                        i = n.createElement(t), zt(i, t, l), n.head.appendChild(i);
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    i[bt] = e, pt(i), t = i;
                  }
                  e.stateNode = t;
                }
              else
                mt || lc(a, e.type, e.stateNode);
            else
              e.stateNode = vp(
                a,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = i.stateNode, t === null || He || t.parentNode.removeChild(t)) : n.count--, l === null ? mt || lc(a, e.type, e.stateNode) : vp(a, l, e.memoizedProps)) : l === null && e.stateNode !== null && ur(
              e,
              e.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        Lt(t, e, l), Dt(e), n & 512 && (He || i === null || St(i, i.return)), i !== null && n & 4 && ur(
          e,
          e.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (a = El, El = !1, Lt(t, e, l), El = a, Dt(e), n & 512 && (He || i === null || St(i, i.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            dn(t, ""), Oe = !0;
          } catch (O) {
            Ge(e, e.return, O);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, ur(
          e,
          t,
          i !== null ? i.memoizedProps : t
        )), n & 1024 && (gr = !0);
        break;
      case 6:
        if (Lt(t, e, l), Dt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(c(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, Oe = !0;
          } catch (O) {
            Ge(e, e.return, O);
          }
        }
        break;
      case 3:
        if (Oe = !1, vu = null, a = fl, fl = Va(t.containerInfo), Lt(t, e, l), fl = a, Dt(e), n & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            Jn(t.containerInfo);
          } catch (O) {
            Ge(e, e.return, O);
          }
        gr && (gr = !1, gh(e)), Oe = !1;
        break;
      case 4:
        n = El, El = mt, i = Lc(), a = fl, fl = Va(
          e.stateNode.containerInfo
        ), Lt(t, e, l), Dt(e), fl = a, Oe && Ca && (iu = !0), Oe = i, El = n;
        break;
      case 12:
        Lt(t, e, l), Dt(e);
        break;
      case 31:
        Lt(t, e, l), Dt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, au(e, t)));
        break;
      case 13:
        Lt(t, e, l), Dt(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (ou = _t()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, au(e, t)));
        break;
      case 22:
        a = e.memoizedState !== null, o = i !== null && i.memoizedState !== null;
        var d = mt, x = He, N = El;
        mt = d || a, El = N || a, He = x || o, Lt(t, e, l), He = x, El = N, mt = d, Dt(e), n & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || i === null || o || mt || He || (t = o || He, l = mt, i = He, mt = a || mt, He = t, pi(e, 2), mt = l, He = i), !a && El || xr(e, a)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, au(e, l))));
        break;
      case 19:
        Lt(t, e, l), Dt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, au(e, t)));
        break;
      case 30:
        n & 512 && (He || i === null || St(i, i.return)), n = Lc(), a = Ca, o = (l & 335544064) === l, d = e.memoizedProps, Ca = o && Hl(
          d.default,
          d.update
        ) !== "none", Lt(t, e, l), Dt(e), o && i !== null && Oe && (e.flags |= 4), Ca = a, Oe = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (He || i === null || St(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = e);
      default:
        Lt(t, e, l), Dt(e);
    }
  }
  function Dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, i = e.return; i !== null; ) {
          if (Pf(i)) {
            l = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var n = e.return; n !== null; ) {
          if (ar(n)) {
            var a = n.stateNode;
            i === null ? i = [a] : i.push(a);
          }
          if (nr(n)) break;
          n = n.return;
        }
        var o = i;
        if (l == null) throw Error(c(160));
        switch (l.tag) {
          case 27:
            var d = l.stateNode, x = or(e);
            Ps(
              e,
              x,
              d,
              o
            );
            break;
          case 5:
            var N = l.stateNode;
            l.flags & 32 && (dn(N, ""), l.flags &= -33);
            var O = or(e);
            Ps(
              e,
              O,
              N,
              o
            );
            break;
          case 3:
          case 4:
            var B = l.stateNode.containerInfo, M = or(e);
            rr(
              e,
              M,
              B,
              o
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (_) {
        Ge(e, e.return, _);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function gh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        gh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Kn = !0, t.reset(), Kn = !1), e = e.sibling;
      }
  }
  function An(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        mh(t, e), t = t.sibling;
    else sh(t);
  }
  function mh(e, t) {
    var l = e.alternate;
    if (l === null) cr(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (mr = Ml = !1, lh(), An(t, e), !Ml && !iu) {
            if (e = zl, e !== null)
              for (var i = 0; i < e.length; i += 3) {
                l = e[i];
                var n = e[i + 1];
                ip(l, e[i + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), mr = !0;
          }
          zl = null;
          break;
        case 5:
          An(t, e);
          break;
        case 4:
          i = Ml, Ml = !1, An(t, e), Ml && (iu = !0), Ml = i;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? cr(e, !1) : An(t, e));
          break;
        case 30:
          i = Ml, n = lh(), Ml = !1, An(t, e), Ml && (e.flags |= 4);
          var a = e.memoizedProps, o = e.stateNode;
          t = Dl(a, o), o = Dl(l.memoizedProps, o);
          var d = Hl(a.default, a.update);
          d === "none" ? t = !1 : (a = l.memoizedState, l.memoizedState = null, l = e.child, Bt = 0, t = pr(
            e,
            l,
            t,
            o,
            d,
            a,
            !0
          ), Bt !== (a === null ? 0 : a.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Un(
            e,
            e.memoizedProps.onUpdate
          ), zl = n) : n !== null && (n.push.apply(n, zl), zl = n), Ml = (e.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          An(t, e);
      }
  }
  function kl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        oh(e, t.alternate, t), t = t.sibling;
  }
  function pi(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, i = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          hi(4, l, l.return), pi(
            l,
            i
          );
          break;
        case 1:
          St(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && $f(
            l,
            l.return,
            n
          ), pi(
            l,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && gp(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          St(l, l.return), l.tag !== 5 && l.tag !== 27 || _a(l), pi(
            l,
            i
          );
          break;
        case 6:
          _a(l);
          break;
        case 26:
          St(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || He || n.parentNode.removeChild(n), pi(
            l,
            i
          );
          break;
        case 22:
          l.memoizedState === null && pi(
            l,
            i
          );
          break;
        case 30:
          St(l, l.return), pi(
            l,
            i
          );
          break;
        case 7:
          St(l, l.return);
        default:
          pi(
            l,
            i
          );
      }
      e = e.sibling;
    }
  }
  function hl(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var i = t.alternate, n = e, a = t, o = a.flags, d = (l & 1) !== 0;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          hl(
            n,
            a,
            l
          ), Aa(4, a);
          break;
        case 1:
          if (hl(
            n,
            a,
            l
          ), i = a, n = i.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (O) {
              Ge(i, i.return, O);
            }
          if (i = a, n = i.updateQueue, n !== null) {
            var x = i.stateNode;
            try {
              var N = n.shared.hiddenCallbacks;
              if (N !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < N.length; n++)
                  Ud(N[n], x);
            } catch (O) {
              Ge(i, i.return, O);
            }
          }
          d && o & 64 && If(a), Sl(a, a.return);
          break;
        case 27:
          (l & 2) !== 0 && eh(a);
        case 5:
          a.tag !== 5 && a.tag !== 27 || Ff(a), hl(
            n,
            a,
            l
          ), d && i === null && o & 4 && sr(a), Sl(a, a.return);
          break;
        case 6:
          Ff(a);
          break;
        case 26:
          x = a.stateNode, a.memoizedState !== null || x === null || mt || lc(
            Va(x.ownerDocument),
            a.type,
            x
          ), hl(
            n,
            a,
            l
          ), d && i === null && o & 4 && sr(a), Sl(a, a.return);
          break;
        case 12:
          hl(
            n,
            a,
            l
          );
          break;
        case 31:
          hl(
            n,
            a,
            l
          ), d && o & 4 && fh(n, a);
          break;
        case 13:
          hl(
            n,
            a,
            l
          ), d && o & 4 && hh(n, a);
          break;
        case 22:
          a.memoizedState === null && hl(
            n,
            a,
            l
          ), Sl(a, a.return);
          break;
        case 30:
          hl(
            n,
            a,
            l
          ), Sl(a, a.return);
          break;
        case 7:
          Sl(a, a.return);
        default:
          hl(
            n,
            a,
            l
          );
      }
      t = t.sibling;
    }
  }
  function yr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && xa(l));
  }
  function vr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && xa(e));
  }
  function nl(e, t, l, i) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        xh(
          e,
          t,
          l,
          i
        ), t = t.sibling;
    else n && ah(t);
  }
  function xh(e, t, l, i) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && lu(t);
    var a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        nl(
          e,
          t,
          l,
          i
        ), a & 2048 && Aa(9, t);
        break;
      case 1:
        nl(
          e,
          t,
          l,
          i
        );
        break;
      case 3:
        nl(
          e,
          t,
          l,
          i
        ), n && mr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && xa(a)));
        break;
      case 12:
        if (a & 2048) {
          nl(
            e,
            t,
            l,
            i
          ), a = t.stateNode;
          try {
            var o = t.memoizedProps, d = o.id, x = o.onPostCommit;
            typeof x == "function" && x(
              d,
              t.alternate === null ? "mount" : "update",
              a.passiveEffectDuration,
              -0
            );
          } catch (N) {
            Ge(t, t.return, N);
          }
        } else
          nl(
            e,
            t,
            l,
            i
          );
        break;
      case 31:
        nl(
          e,
          t,
          l,
          i
        );
        break;
      case 13:
        nl(
          e,
          t,
          l,
          i
        );
        break;
      case 23:
        break;
      case 22:
        o = t.stateNode, d = t.alternate, t.memoizedState !== null ? (n && d !== null && d.memoizedState === null && lu(d), o._visibility & 2 ? nl(
          e,
          t,
          l,
          i
        ) : Oa(
          e,
          t
        )) : (n && d !== null && d.memoizedState !== null && lu(t), o._visibility & 2 ? nl(
          e,
          t,
          l,
          i
        ) : (o._visibility |= 2, _n(
          e,
          t,
          l,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), a & 2048 && yr(d, t);
        break;
      case 24:
        nl(
          e,
          t,
          l,
          i
        ), a & 2048 && vr(t.alternate, t);
        break;
      case 30:
        n && (a = t.alternate, a !== null && (wl(a.child, !0), wl(t.child, !0))), nl(
          e,
          t,
          l,
          i
        );
        break;
      default:
        nl(
          e,
          t,
          l,
          i
        );
    }
  }
  function _n(e, t, l, i, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var a = e, o = t, d = l, x = i, N = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          _n(
            a,
            o,
            d,
            x,
            n
          ), Aa(8, o);
          break;
        case 23:
          break;
        case 22:
          var O = o.stateNode;
          o.memoizedState !== null ? O._visibility & 2 ? _n(
            a,
            o,
            d,
            x,
            n
          ) : Oa(
            a,
            o
          ) : (O._visibility |= 2, _n(
            a,
            o,
            d,
            x,
            n
          )), n && N & 2048 && yr(
            o.alternate,
            o
          );
          break;
        case 24:
          _n(
            a,
            o,
            d,
            x,
            n
          ), n && N & 2048 && vr(o.alternate, o);
          break;
        default:
          _n(
            a,
            o,
            d,
            x,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Oa(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, i = t, n = i.flags;
        switch (i.tag) {
          case 22:
            Oa(l, i), n & 2048 && yr(
              i.alternate,
              i
            );
            break;
          case 24:
            Oa(l, i), n & 2048 && vr(i.alternate, i);
            break;
          default:
            Oa(l, i);
        }
        t = t.sibling;
      }
  }
  var $i = 8192;
  function Fi(e, t, l) {
    if (e.subtreeFlags & $i)
      for (e = e.child; e !== null; )
        bh(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function bh(e, t, l) {
    switch (e.tag) {
      case 26:
        Fi(
          e,
          t,
          l
        ), e.flags & $i && (e.memoizedState !== null ? Jm(
          l,
          fl,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Ep(l, e)));
        break;
      case 5:
        Fi(
          e,
          t,
          l
        ), e.flags & $i && (e = e.stateNode, (t & 335544128) === t && Ep(l, e));
        break;
      case 3:
      case 4:
        var i = fl;
        fl = Va(e.stateNode.containerInfo), Fi(
          e,
          t,
          l
        ), fl = i;
        break;
      case 22:
        e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = $i, $i = 16777216, Fi(
          e,
          t,
          l
        ), $i = i) : Fi(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & $i) !== 0 && (i = e.memoizedProps.name, i != null && i !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Xt === null && (Xt = /* @__PURE__ */ new Map()), Xt.set(i, n);
        }
        Fi(
          e,
          t,
          l
        );
        break;
      default:
        Fi(
          e,
          t,
          l
        );
    }
  }
  function yh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function La(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var i = t[l];
          xt = i, jh(
            i,
            e
          );
        }
      yh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        vh(e), e = e.sibling;
  }
  function vh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        La(e), e.flags & 2048 && hi(9, e, e.return);
        break;
      case 3:
        La(e);
        break;
      case 12:
        La(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, su(e)) : La(e);
        break;
      default:
        La(e);
    }
  }
  function su(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var i = t[l];
          xt = i, jh(
            i,
            e
          );
        }
      yh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          hi(8, t, t.return), su(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, su(t));
          break;
        default:
          su(t);
      }
      e = e.sibling;
    }
  }
  function jh(e, t) {
    for (; xt !== null; ) {
      var l = xt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          hi(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var i = l.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          xa(l.memoizedState.cache);
      }
      if (i = l.child, i !== null) i.return = l, xt = i;
      else
        e: for (l = e; xt !== null; ) {
          i = xt;
          var n = i.sibling, a = i.return;
          if (ch(i), i === l) {
            xt = null;
            break e;
          }
          if (n !== null) {
            n.return = a, xt = n;
            break e;
          }
          xt = a;
        }
    }
  }
  var Z1 = {
    getCacheForType: function(e) {
      var t = yt(at), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(at).controller.signal;
    }
  }, q1 = typeof WeakMap == "function" ? WeakMap : Map, De = 0, Qe = null, ve = null, Me = 0, Be = 0, Kt = null, gi = !1, Cn = !1, jr = !1, Ql = 0, it = 0, mi = 0, Pi = 0, uu = 0, Jt = 0, On = 0, Da = null, Vt = null, Sr = !1, ou = 0, Sh = 0, ru = 1 / 0, cu = null, xi = null, tt = 0, pl = null, en = null, Nl = 0, zr = 0, wr = null, zh = null, Ln = null, Dn = null, Hn = null, Ha = 0, du = null;
  function Wt() {
    return (De & 2) !== 0 && Me !== 0 ? Me & -Me : C.T !== null ? Lr() : Ec();
  }
  function wh() {
    if (Jt === 0)
      if ((Me & 536870912) === 0 || be) {
        var e = _i;
        _i <<= 1, (_i & 3932160) === 0 && (_i = 262144), Jt = e;
      } else Jt = 536870912;
    return e = vt.current, e !== null && (e.flags |= 32), Jt;
  }
  function Un(e, t) {
    if (t != null) {
      var l = e.stateNode, i = l.ref;
      i === null && (i = l.ref = np(
        Dl(e.memoizedProps, l)
      )), Dn === null && (Dn = []), Dn.push(t.bind(null, i));
    }
  }
  function Yt(e, t, l) {
    (e === Qe && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (Rn(e, 0), bi(
      e,
      Me,
      Jt,
      !1
    )), G(e, l), ((De & 2) === 0 || e !== Qe) && (e === Qe && ((De & 2) === 0 && (Pi |= l), it === 4 && bi(
      e,
      Me,
      Jt,
      !1
    )), Tl(e));
  }
  function Eh(e, t, l) {
    if ((De & 6) !== 0) throw Error(c(327));
    var i = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Fl(e, t), n = i ? K1(e, t) : Mr(e, t, !0), a = i;
    do {
      if (n === 0) {
        Cn && !i && bi(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, a && !Q1(l)) {
          n = Mr(e, t, !1), a = !1;
          continue;
        }
        if (n === 2) {
          if (a = t, e.errorRecoveryDisabledLanes & a)
            var o = 0;
          else
            o = e.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            t = o;
            e: {
              var d = e;
              n = Da;
              var x = d.current.memoizedState.isDehydrated;
              if (x && (Rn(d, o).flags |= 256), o = Mr(
                d,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (jr && !x) {
                  d.errorRecoveryDisabledLanes |= a, Pi |= a, n = 4;
                  break e;
                }
                a = Vt, Vt = n, a !== null && (Vt === null ? Vt = a : Vt.push.apply(
                  Vt,
                  a
                ));
              }
              n = o;
            }
            if (a = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Rn(e, 0), bi(e, t, 0, !0);
          break;
        }
        e: {
          switch (i = e, a = n, a) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              bi(
                i,
                t,
                Jt,
                !gi
              );
              break e;
            case 2:
              Vt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (n = ou + 300 - _t(), 10 < n)) {
            if (bi(
              i,
              t,
              Jt,
              !gi
            ), Oi(i, 0, !0) !== 0) break e;
            Nl = t, i.timeoutHandle = Qr(
              Mh.bind(
                null,
                i,
                l,
                Vt,
                cu,
                Sr,
                t,
                Jt,
                Pi,
                On,
                gi,
                a,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          Mh(
            i,
            l,
            Vt,
            cu,
            Sr,
            t,
            Jt,
            Pi,
            On,
            gi,
            a,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Tl(e);
  }
  function Mh(e, t, l, i, n, a, o, d, x, N, O, B, M, _) {
    e.timeoutHandle = -1;
    var K = t.subtreeFlags, P = (a & 335544064) === a;
    if (B = null, (P || K & 8192 || (K & 16785408) === 16785408) && (B = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: yl
    }, Xt = null, bh(
      t,
      a,
      B
    ), P && (K = B, P = e.containerInfo, P = (P.nodeType === 9 ? P : P.ownerDocument).__reactViewTransition, P != null && (K.count++, K.waitingForViewTransition = !0, K = qa.bind(K), P.finished.then(K, K))), K = (a & 62914560) === a ? ou - _t() : (a & 4194048) === a ? Sh - _t() : 0, K = Wm(
      B,
      K
    ), K !== null)) {
      Nl = a, e.cancelPendingCommit = K(
        Lh.bind(
          null,
          e,
          t,
          a,
          l,
          i,
          n,
          o,
          d,
          x,
          N,
          O,
          B,
          null,
          M,
          _
        )
      ), bi(e, a, o, !N);
      return;
    }
    Lh(
      e,
      t,
      a,
      l,
      i,
      n,
      o,
      d,
      x,
      N,
      O,
      B
    );
  }
  function Q1(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var i = 0; i < l.length; i++) {
          var n = l[i], a = n.getSnapshot;
          n = n.value;
          try {
            if (!qt(a(), n)) return !1;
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
  function bi(e, t, l, i) {
    t = la(e, t), t &= ~uu, t &= ~Pi, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var a = 31 - Nt(n), o = 1 << a;
      i[a] = -1, n &= ~o;
    }
    l !== 0 && $(e, l, t);
  }
  function fu() {
    return (De & 6) === 0 ? (Ua(0), !1) : !0;
  }
  function Er() {
    if (ve !== null) {
      if (Be === 0)
        var e = ve.return;
      else
        e = ve, Bl = Vi = null, Oo(e), wn = null, va = 0, e = ve;
      for (; e !== null; )
        Wf(e.alternate, e), e = e.return;
      ve = null;
    }
  }
  function Rn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, gm(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Nl = 0, Er(), Qe = e, ve = l = Ul(e.current, null), Me = t, Be = 0, Kt = null, gi = !1, Cn = Fl(e, t), jr = !1, On = Jt = uu = Pi = mi = it = 0, Vt = Da = null, Sr = !1, Ql = la(e, t), vs(), l;
  }
  function kh(e, t) {
    ge = null, C.H = Qs, t === zn || t === _s ? (t = Od(), Be = 3) : t === vo ? (t = Od(), Be = 4) : Be = t === Jo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Kt = t, ve === null && (it = 1, Xs(
      e,
      el(t, e.current)
    ));
  }
  function Nh() {
    var e = vt.current;
    return e === null ? !0 : (Me & 4194048) === Me ? Tt === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === Tt : !1;
  }
  function Th() {
    var e = C.H;
    return C.H = Qs, e === null ? Qs : e;
  }
  function Ah() {
    var e = C.A;
    return C.A = Z1, e;
  }
  function hu() {
    it = 4, gi || (Me & 4194048) !== Me && vt.current !== null || (Cn = !0), (mi & 134217727) === 0 && (Pi & 134217727) === 0 || Qe === null || bi(
      Qe,
      Me,
      Jt,
      !1
    );
  }
  function Mr(e, t, l) {
    var i = De;
    De |= 2;
    var n = Th(), a = Ah();
    (Qe !== e || Me !== t) && (cu = null, Rn(e, t)), t = !1;
    var o = it;
    e: do
      try {
        if (Be !== 0 && ve !== null) {
          var d = ve, x = Kt;
          switch (Be) {
            case 8:
              Er(), o = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              vt.current === null && (t = !0);
              var N = Be;
              if (Be = 0, Kt = null, Bn(e, d, x, N), l && Cn) {
                o = 0;
                break e;
              }
              break;
            default:
              N = Be, Be = 0, Kt = null, Bn(e, d, x, N);
          }
        }
        X1(), o = it;
        break;
      } catch (O) {
        kh(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Bl = Vi = null, De = i, C.H = n, C.A = a, ve === null && (Qe = null, Me = 0, vs()), o;
  }
  function X1() {
    for (; ve !== null; ) _h(ve);
  }
  function K1(e, t) {
    var l = De;
    De |= 2;
    var i = Th(), n = Ah();
    Qe !== e || Me !== t ? (cu = null, ru = _t() + 500, Rn(e, t)) : Cn = Fl(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && ve !== null) {
          t = ve;
          var a = Kt;
          t: switch (Be) {
            case 1:
              Be = 0, Kt = null, Bn(e, t, a, 1);
              break;
            case 2:
            case 9:
              if (_d(a)) {
                Be = 0, Kt = null, Ch(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Qe !== e || (Be = 7), Tl(e);
              }, a.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              _d(a) ? (Be = 0, Kt = null, Ch(t)) : (Be = 0, Kt = null, Bn(e, t, a, 7));
              break;
            case 5:
              var o = null;
              switch (ve.tag) {
                case 26:
                  o = ve.memoizedState;
                case 5:
                case 27:
                  var d = ve;
                  if (o ? zp(o) : d.stateNode.complete) {
                    Be = 0, Kt = null;
                    var x = d.sibling;
                    if (x !== null) ve = x;
                    else {
                      var N = d.return;
                      N !== null ? (ve = N, pu(N)) : ve = null;
                    }
                    break t;
                  }
              }
              Be = 0, Kt = null, Bn(e, t, a, 5);
              break;
            case 6:
              Be = 0, Kt = null, Bn(e, t, a, 6);
              break;
            case 8:
              Er(), it = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        J1();
        break;
      } catch (O) {
        kh(e, O);
      }
    while (!0);
    return Bl = Vi = null, C.H = i, C.A = n, De = l, ve !== null ? 0 : (Qe = null, Me = 0, vs(), it);
  }
  function J1() {
    for (; ve !== null && !Hu(); )
      _h(ve);
  }
  function _h(e) {
    var t = Kf(e.alternate, e, Ql);
    e.memoizedProps = e.pendingProps, t === null ? pu(e) : ve = t;
  }
  function Ch(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Gf(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Me
        );
        break;
      case 11:
        t = Gf(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Me
        );
        break;
      case 5:
        Oo(t);
        var i = t;
        i === gt && (be ? (Ms(i), i.tag === 5 && i.stateNode != null && (Ke = i.stateNode)) : (Ms(i), be = !0));
      default:
        Wf(l, t), t = ve = vd(t, Ql), t = Kf(l, t, Ql);
    }
    e.memoizedProps = e.pendingProps, t === null ? pu(e) : ve = t;
  }
  function Bn(e, t, l, i) {
    Bl = Vi = null, Oo(t), wn = null, va = 0;
    var n = t.return;
    try {
      if (D1(
        e,
        n,
        t,
        l,
        Me
      )) {
        it = 1, Xs(
          e,
          el(l, e.current)
        ), ve = null;
        return;
      }
    } catch (a) {
      if (n !== null) throw ve = n, a;
      it = 1, Xs(
        e,
        el(l, e.current)
      ), ve = null;
      return;
    }
    t.flags & 32768 ? (be || i === 1 ? e = !0 : Cn || (Me & 536870912) !== 0 ? e = !1 : (gi = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = vt.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Oh(t, e)) : pu(t);
  }
  function pu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Oh(
          t,
          gi
        );
        return;
      }
      e = t.return;
      var l = B1(
        t.alternate,
        t,
        Ql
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
    it === 0 && (it = 5);
  }
  function Oh(e, t) {
    do {
      var l = G1(e.alternate, e);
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
    it = 6, ve = null;
  }
  function Lh(e, t, l, i, n, a, o, d, x, N, O, B) {
    e.cancelPendingCommit = null;
    do
      gu();
    while (tt !== 0);
    if ((De & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === Qe && (ve = Qe = null, Me = 0), en = t, pl = e, Nl = l, wr = n, zh = i, W1(
        e,
        t,
        l,
        o,
        d,
        x,
        B
      );
    }
  }
  function W1(e, t, l, i, n, a, o) {
    var d = t.lanes | t.childLanes;
    if (zr = d, d |= so, W(
      e,
      l,
      d,
      i,
      n,
      a
    ), Dn = null, (l & 335544064) === l ? (Hn = z1(e), i = 10262) : (Hn = null, i = 10256), (t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, tm(an, function() {
      return Ar(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), eu = !1, i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
      i = C.T, C.T = null, n = I.p, I.p = 2, a = De, De |= 4;
      try {
        V1(e, t, l);
      } finally {
        De = a, I.p = n, C.T = i;
      }
    }
    tt = 1, eu ? Ln = jm(
      o,
      e.containerInfo,
      Hn,
      kr,
      Nr,
      $1,
      Tr,
      Ar,
      I1
    ) : (kr(), Nr(), Tr());
  }
  function I1(e) {
    if (tt !== 0) {
      var t = pl.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function $1() {
    tt === 3 && (tt = 0, mh(en, pl), tt = 4);
  }
  function kr() {
    if (tt === 1) {
      tt = 0;
      var e = pl, t = en, l = Nl, i = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || i) {
        i = C.T, C.T = null;
        var n = I.p;
        I.p = 2;
        var a = De;
        De |= 4;
        try {
          Ca = iu = !1, ph(t, e, l), l = Yr;
          var o = cd(e.containerInfo), d = l.focusedElem, x = l.selectionRange;
          if (o !== d && d && d.ownerDocument && rd(
            d.ownerDocument.documentElement,
            d
          )) {
            if (x !== null && to(d)) {
              var N = x.start, O = x.end;
              if (O === void 0 && (O = N), "selectionStart" in d)
                d.selectionStart = N, d.selectionEnd = Math.min(
                  O,
                  d.value.length
                );
              else {
                var B = d.ownerDocument || document, M = B && B.defaultView || window;
                if (M.getSelection) {
                  var _ = M.getSelection(), K = d.textContent.length, P = Math.min(x.start, K), me = x.end === void 0 ? P : Math.min(x.end, K);
                  !_.extend && P > me && (o = me, me = P, P = o);
                  var k = od(
                    d,
                    P
                  ), S = od(
                    d,
                    me
                  );
                  if (k && S && (_.rangeCount !== 1 || _.anchorNode !== k.node || _.anchorOffset !== k.offset || _.focusNode !== S.node || _.focusOffset !== S.offset)) {
                    var A = B.createRange();
                    A.setStart(k.node, k.offset), _.removeAllRanges(), P > me ? (_.addRange(A), _.extend(S.node, S.offset)) : (A.setEnd(S.node, S.offset), _.addRange(A));
                  }
                }
              }
            }
            for (B = [], _ = d; _ = _.parentNode; )
              _.nodeType === 1 && B.push({
                element: _,
                left: _.scrollLeft,
                top: _.scrollTop
              });
            for (typeof d.focus == "function" && d.focus(), d = 0; d < B.length; d++) {
              var R = B[d];
              R.element.scrollLeft = R.left, R.element.scrollTop = R.top;
            }
          }
          Kn = !!Vr, Yr = Vr = null;
        } finally {
          De = a, I.p = n, C.T = i;
        }
      }
      e.current = t, tt = 2;
    }
  }
  function Nr() {
    if (tt === 2) {
      tt = 0;
      var e = pl, t = en, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = C.T, C.T = null;
        var i = I.p;
        I.p = 2;
        var n = De;
        De |= 4;
        try {
          oh(e, t.alternate, t);
        } finally {
          De = n, I.p = i, C.T = l;
        }
      }
      tt = 3;
    }
  }
  function Tr() {
    if (tt === 4 || tt === 3) {
      tt = 0;
      var e = Ln;
      Ln = null, Uu();
      var t = pl, l = en, i = Nl, n = zh, a = (i & 335544064) === i ? 10262 : 10256;
      if ((l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0 ? tt = 5 : (tt = 0, en = pl = null, Dh(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (xi = null), Pl(i), l = l.stateNode, kt && typeof kt.onCommitFiberRoot == "function")
        try {
          kt.onCommitFiberRoot(
            $l,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = C.T, a = I.p, I.p = 2, C.T = null;
        try {
          for (var o = t.onRecoverableError, d = 0; d < n.length; d++) {
            var x = n[d];
            o(x.value, {
              componentStack: x.stack
            });
          }
        } finally {
          C.T = l, I.p = a;
        }
      }
      if (n = Dn, o = Hn, Hn = null, n !== null && (Dn = null, o === null && (o = []), e !== null))
        for (x = 0; x < n.length; x++)
          l = (0, n[x])(
            o
          ), l !== void 0 && e.finished.finally(l);
      (Nl & 3) !== 0 && gu(), Tl(t), a = t.pendingLanes, (i & 261930) !== 0 && (a & 42) !== 0 ? t === du ? Ha++ : (Ha = 0, du = t) : (Ha = 0, du = null), Ua(0);
    }
  }
  function Dh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, xa(t)));
  }
  function gu() {
    return Ln !== null && (Ln.skipTransition(), Ln = null), kr(), Nr(), Tr(), Ar();
  }
  function Ar() {
    if (tt !== 5) return !1;
    var e = pl, t = zr;
    zr = 0;
    var l = Pl(Nl), i = C.T, n = I.p;
    try {
      I.p = 32 > l ? 32 : l, C.T = null, l = wr, wr = null;
      var a = pl, o = Nl;
      if (tt = 0, en = pl = null, Nl = 0, (De & 6) !== 0) throw Error(c(331));
      var d = De;
      if (De |= 4, vh(a.current), xh(
        a,
        a.current,
        o,
        l
      ), De = d, Ua(0, !1), kt && typeof kt.onPostCommitFiberRoot == "function")
        try {
          kt.onPostCommitFiberRoot($l, a);
        } catch {
        }
      return !0;
    } finally {
      I.p = n, C.T = i, Dh(e, t);
    }
  }
  function Hh(e, t, l) {
    t = el(l, t), t = Ko(e.stateNode, t, 2), e = ri(e, t, 2), e !== null && (G(e, 2), Tl(e));
  }
  function Ge(e, t, l) {
    if (e.tag === 3)
      Hh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Hh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (xi === null || !xi.has(i))) {
            e = el(l, e), l = Cf(2), i = ri(t, l, 2), i !== null && (Of(
              l,
              i,
              t,
              e
            ), G(i, 2), Tl(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function _r(e, t, l) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new q1();
      var n = /* @__PURE__ */ new Set();
      i.set(t, n);
    } else
      n = i.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), i.set(t, n));
    n.has(l) || (jr = !0, n.add(l), e = F1.bind(null, e, t, l), t.then(e, e));
  }
  function F1(e, t, l) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Qe === e && (Me & l) === l && ((it === 4 || it === 3 && (Me & 62914560) === Me && 300 > _t() - ou) && (De & 2) === 0 ? Rn(e, 0) : uu |= l, On === Me && (On = 0)), Tl(e);
  }
  function Uh(e, t) {
    t === 0 && (t = m()), e = Ri(e, t), e !== null && (G(e, t), Tl(e));
  }
  function P1(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Uh(e, l);
  }
  function em(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      case 22:
        i = e.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    i !== null && i.delete(t), Uh(e, l);
  }
  function tm(e, t) {
    return Pn(e, t);
  }
  var Gn = null, Vn = null, Cr = !1, mu = !1, Or = !1, yi = 0;
  function Tl(e) {
    e !== Vn && e.next === null && (Vn === null ? Gn = Vn = e : Vn = Vn.next = e), mu = !0, Cr || (Cr = !0, im());
  }
  function Ua(e, t) {
    if (!Or && mu) {
      Or = !0;
      do
        for (var l = !1, i = Gn; i !== null; ) {
          if (e !== 0) {
            var n = i.pendingLanes;
            if (n === 0) var a = 0;
            else {
              var o = i.suspendedLanes, d = i.pingedLanes;
              a = (1 << 31 - Nt(42 | e) + 1) - 1, a &= n & ~(o & ~d), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
            }
            a !== 0 && (l = !0, Vh(i, a));
          } else
            a = Me, a = Oi(
              i,
              i === Qe ? a : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (a & 3) === 0 || Fl(i, a) || (l = !0, Vh(i, a));
          i = i.next;
        }
      while (l);
      Or = !1;
    }
  }
  function lm() {
    Rh();
  }
  function Rh() {
    mu = Cr = !1;
    var e = 0;
    yi !== 0 && pm() && (e = yi);
    for (var t = _t(), l = null, i = Gn; i !== null; ) {
      var n = i.next, a = Bh(i, t);
      a === 0 ? (i.next = null, l === null ? Gn = n : l.next = n, n === null && (Vn = l)) : (l = i, (e !== 0 || (a & 3) !== 0) && (mu = !0)), i = n;
    }
    tt !== 0 && tt !== 5 || Ua(e), yi !== 0 && (yi = 0);
  }
  function Bh(e, t) {
    for (var l = e.suspendedLanes, i = e.pingedLanes, n = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a; ) {
      var o = 31 - Nt(a), d = 1 << o, x = n[o];
      x === -1 ? ((d & l) === 0 || (d & i) !== 0) && (n[o] = r(d, t)) : x <= t && (e.expiredLanes |= d), a &= ~d;
    }
    if (t = Qe, l = Me, l = Oi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, l === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && ea(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Fl(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (i !== null && ea(i), Pl(l)) {
        case 2:
        case 8:
          l = ts;
          break;
        case 32:
          l = an;
          break;
        case 268435456:
          l = ta;
          break;
        default:
          l = an;
      }
      return i = Gh.bind(null, e), l = Pn(l, i), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return i !== null && i !== null && ea(i), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Gh(e, t) {
    if (tt !== 0 && tt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (gu() && e.callbackNode !== l)
      return null;
    var i = Me;
    return i = Oi(
      e,
      e === Qe ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i === 0 ? null : (Eh(e, i, t), Bh(e, _t()), e.callbackNode != null && e.callbackNode === l ? Gh.bind(null, e) : null);
  }
  function Vh(e, t) {
    if (gu()) return null;
    Eh(e, t, !0);
  }
  function im() {
    mm(function() {
      (De & 6) !== 0 ? Pn(
        es,
        lm
      ) : Rh();
    });
  }
  function Lr() {
    if (yi === 0) {
      var e = qi;
      e === 0 && (e = Ai, Ai <<= 1, (Ai & 261888) === 0 && (Ai = 256)), yi = e;
    }
    return yi;
  }
  function Yh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : fs(e);
  }
  function nm(e, t, l, i, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var a = Yh(
        (n[Ut] || null).action
      ), o = i.submitter;
      o && (t = (t = o[Ut] || null) ? Yh(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
      var d = new ms(
        "action",
        "action",
        null,
        i,
        n
      );
      e.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (yi !== 0) {
                  var x = new FormData(n, o);
                  Yo(
                    l,
                    {
                      pending: !0,
                      data: x,
                      method: n.method,
                      action: a
                    },
                    null,
                    x
                  );
                }
              } else
                typeof a == "function" && (d.preventDefault(), x = new FormData(n, o), Yo(
                  l,
                  {
                    pending: !0,
                    data: x,
                    method: n.method,
                    action: a
                  },
                  a,
                  x
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Dr = 0; Dr < ao.length; Dr++) {
    var Hr = ao[Dr], am = Hr.toLowerCase(), sm = Hr[0].toUpperCase() + Hr.slice(1);
    cl(
      am,
      "on" + sm
    );
  }
  cl(hd, "onAnimationEnd"), cl(pd, "onAnimationIteration"), cl(gd, "onAnimationStart"), cl("dblclick", "onDoubleClick"), cl("focusin", "onFocus"), cl("focusout", "onBlur"), cl(g1, "onTransitionRun"), cl(m1, "onTransitionStart"), cl(x1, "onTransitionCancel"), cl(md, "onTransitionEnd"), rn("onMouseEnter", ["mouseout", "mouseover"]), rn("onMouseLeave", ["mouseout", "mouseover"]), rn("onPointerEnter", ["pointerout", "pointerover"]), rn("onPointerLeave", ["pointerout", "pointerover"]), Di(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Di(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Di("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Di(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Di(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Di(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ra = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), um = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ra)
  );
  function Zh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var i = e[l], n = i.event;
      i = i.listeners;
      e: {
        var a = void 0;
        if (t)
          for (var o = i.length - 1; 0 <= o; o--) {
            var d = i[o], x = d.instance, N = d.currentTarget;
            if (d = d.listener, x !== a && n.isPropagationStopped())
              break e;
            a = d, n.currentTarget = N;
            try {
              a(n);
            } catch (O) {
              ys(O);
            }
            n.currentTarget = null, a = x;
          }
        else
          for (o = 0; o < i.length; o++) {
            if (d = i[o], x = d.instance, N = d.currentTarget, d = d.listener, x !== a && n.isPropagationStopped())
              break e;
            a = d, n.currentTarget = N;
            try {
              a(n);
            } catch (O) {
              ys(O);
            }
            n.currentTarget = null, a = x;
          }
      }
    }
  }
  function je(e, t) {
    var l = t[kc];
    l === void 0 && (l = t[kc] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    l.has(i) || (qh(t, e, 2, !1), l.add(i));
  }
  function Ur(e, t, l) {
    var i = 0;
    t && (i |= 4), qh(
      l,
      e,
      i,
      t
    );
  }
  var xu = "_reactListening" + Math.random().toString(36).slice(2);
  function Rr(e) {
    if (!e[xu]) {
      e[xu] = !0, Ac.forEach(function(l) {
        l !== "selectionchange" && (um.has(l) || Ur(l, !1, e), Ur(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[xu] || (t[xu] = !0, Ur("selectionchange", !1, t));
    }
  }
  function qh(e, t, l, i) {
    switch (Op(t)) {
      case 2:
        var n = Pm;
        break;
      case 8:
        n = e0;
        break;
      default:
        n = nc;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !Qu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), i ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function Br(e, t, l, i, n) {
    var a = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (; ; ) {
        if (i === null) return;
        var o = i.tag;
        if (o === 3 || o === 4) {
          var d = i.stateNode.containerInfo;
          if (d === n) break;
          if (o === 4)
            for (o = i.return; o !== null; ) {
              var x = o.tag;
              if ((x === 3 || x === 4) && o.stateNode.containerInfo === n)
                return;
              o = o.return;
            }
          for (; d !== null; ) {
            if (o = Li(d), o === null) return;
            if (x = o.tag, x === 5 || x === 6 || x === 26 || x === 27) {
              i = a = o;
              continue e;
            }
            d = d.parentNode;
          }
        }
        i = i.return;
      }
    Zc(function() {
      var N = a, O = Zu(l), B = [];
      e: {
        var M = xd.get(e);
        if (M !== void 0) {
          var _ = ms, K = e;
          switch (e) {
            case "keypress":
              if (ps(l) === 0) break e;
            case "keydown":
            case "keyup":
              _ = Qg;
              break;
            case "focusin":
              K = "focus", _ = Wu;
              break;
            case "focusout":
              K = "blur", _ = Wu;
              break;
            case "beforeblur":
            case "afterblur":
              _ = Wu;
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
              _ = Xc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = Og;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = Ig;
              break;
            case hd:
            case pd:
            case gd:
              _ = Hg;
              break;
            case md:
              _ = Fg;
              break;
            case "scroll":
            case "scrollend":
              _ = _g;
              break;
            case "wheel":
              _ = e1;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = Rg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _ = Jc;
              break;
            case "submit":
              _ = Jg;
              break;
            case "toggle":
            case "beforetoggle":
              _ = l1;
          }
          var P = (t & 4) !== 0, me = !P && (e === "scroll" || e === "scrollend"), k = P ? M !== null ? M + "Capture" : null : M;
          P = [];
          for (var S = N, A; S !== null; ) {
            var R = S;
            if (A = R.stateNode, R = R.tag, R !== 5 && R !== 26 && R !== 27 || A === null || k === null || (R = sa(S, k), R != null && P.push(
              Ba(S, R, A)
            )), me) break;
            S = S.return;
          }
          0 < P.length && (M = new _(
            M,
            K,
            null,
            l,
            O
          ), B.push({ event: M, listeners: P }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (_ = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", _ && l !== Yu && (K = l.relatedTarget || l.fromElement) && (Li(K) || K[sn]))
            break e;
          (M || _) && (K = O.window === O ? O : (_ = O.ownerDocument) ? _.defaultView || _.parentWindow : window, M ? (_ = l.relatedTarget || l.toElement, M = N, _ = _ ? Li(_) : null, _ !== null && (me = p(_), P = _.tag, _ !== me || P !== 5 && P !== 27 && P !== 6) && (_ = null)) : (M = null, _ = N), M !== _ && (P = Xc, R = "onMouseLeave", k = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (P = Jc, R = "onPointerLeave", k = "onPointerEnter", S = "pointer"), me = M == null ? K : aa(M), A = _ == null ? K : aa(_), K = new P(
            R,
            S + "leave",
            M,
            l,
            O
          ), K.target = me, K.relatedTarget = A, R = null, Li(O) === N && (P = new P(
            k,
            S + "enter",
            _,
            l,
            O
          ), P.target = A, P.relatedTarget = me, R = P), me = R, P = M && _ ? Te(
            M,
            _,
            om
          ) : null, M !== null && Qh(
            B,
            K,
            M,
            P,
            !1
          ), _ !== null && me !== null && Qh(
            B,
            me,
            _,
            P,
            !0
          )));
        }
        e: {
          if (M = N ? aa(N) : window, _ = M.nodeName && M.nodeName.toLowerCase(), _ === "select" || _ === "input" && M.type === "file")
            var F = ld;
          else if (ed(M))
            if (id)
              F = f1;
            else {
              F = c1;
              var ke = r1;
            }
          else
            _ = M.nodeName, !_ || _.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? N && Vu(N.elementType) && (F = ld) : F = d1;
          if (F && (F = F(e, N))) {
            td(
              B,
              F,
              l,
              O
            );
            break e;
          }
          ke && ke(e, M, N);
        }
        switch (ke = N ? aa(N) : window, e) {
          case "focusin":
            (ed(ke) || ke.contentEditable === "true") && (gn = ke, lo = N, pa = null);
            break;
          case "focusout":
            pa = lo = gn = null;
            break;
          case "mousedown":
            io = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            io = !1, dd(B, l, O);
            break;
          case "selectionchange":
            if (p1) break;
          case "keydown":
          case "keyup":
            dd(B, l, O);
        }
        var ne;
        if ($u)
          e: {
            switch (e) {
              case "compositionstart":
                var oe = "onCompositionStart";
                break e;
              case "compositionend":
                oe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                oe = "onCompositionUpdate";
                break e;
            }
            oe = void 0;
          }
        else
          pn ? Fc(e, l) && (oe = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (oe = "onCompositionStart");
        oe && (Wc && l.locale !== "ko" && (pn || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && pn && (ne = qc()) : (ei = O, Xu = "value" in ei ? ei.value : ei.textContent, pn = !0)), ke = bu(N, oe), 0 < ke.length && (oe = new Kc(
          oe,
          e,
          null,
          l,
          O
        ), B.push({ event: oe, listeners: ke }), ne ? oe.data = ne : (ne = Pc(l), ne !== null && (oe.data = ne)))), (ne = n1 ? a1(e, l) : s1(e, l)) && (oe = bu(N, "onBeforeInput"), 0 < oe.length && (ke = new Kc(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), B.push({
          event: ke,
          listeners: oe
        }), ke.data = ne)), nm(
          B,
          e,
          N,
          l,
          O
        );
      }
      Zh(B, t);
    });
  }
  function Ba(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function bu(e, t) {
    for (var l = t + "Capture", i = []; e !== null; ) {
      var n = e, a = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || a === null || (n = sa(e, l), n != null && i.unshift(
        Ba(e, n, a)
      ), n = sa(e, t), n != null && i.push(
        Ba(e, n, a)
      )), e.tag === 3) return i;
      e = e.return;
    }
    return [];
  }
  function om(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Qh(e, t, l, i, n) {
    for (var a = t._reactName, o = []; l !== null && l !== i; ) {
      var d = l, x = d.alternate, N = d.stateNode;
      if (d = d.tag, x !== null && x === i) break;
      d !== 5 && d !== 26 && d !== 27 || N === null || (x = N, n ? (N = sa(l, a), N != null && o.unshift(
        Ba(l, N, x)
      )) : n || (N = sa(l, a), N != null && o.push(
        Ba(l, N, x)
      ))), l = l.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var rm = /\r\n?/g, cm = /\u0000|\uFFFD/g;
  function Xh(e) {
    return (typeof e == "string" ? e : "" + e).replace(rm, `
`).replace(cm, "");
  }
  function Kh(e, t) {
    return t = Xh(t), Xh(e) === t;
  }
  function Ve(e, t, l, i, n, a) {
    switch (l) {
      case "children":
        if (typeof i == "string")
          t === "body" || t === "textarea" && i === "" || dn(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          t !== "body" && dn(e, "" + i);
        else return;
        break;
      case "className":
        ds(e, "class", i);
        break;
      case "tabIndex":
        ds(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ds(e, l, i);
        break;
      case "style":
        Vc(e, i, a);
        return;
      case "data":
        if (t !== "object") {
          ds(e, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(l);
          break;
        }
        i = fs(i), e.setAttribute(l, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof a == "function" && (l === "formAction" ? (t !== "input" && Ve(e, t, "name", n.name, n, null), Ve(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ve(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ve(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ve(e, t, "encType", n.encType, n, null), Ve(e, t, "method", n.method, n, null), Ve(e, t, "target", n.target, n, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(l);
          break;
        }
        i = fs(i), e.setAttribute(l, i);
        break;
      case "onClick":
        i != null && (e.onclick = yl);
        return;
      case "onScroll":
        i != null && je("scroll", e);
        return;
      case "onScrollEnd":
        i != null && je("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(c(61));
          if (l = i.__html, l != null) {
            if (n.children != null) throw Error(c(60));
            (a != null ? a.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        e.muted = i && typeof i != "function" && typeof i != "symbol";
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
        if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = fs(i), e.setAttributeNS(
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
        i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(l, i) : e.removeAttribute(l);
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
        i && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        i === !0 ? e.setAttribute(l, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(l, i) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? e.setAttribute(l, i) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? e.removeAttribute(l) : e.setAttribute(l, i);
        break;
      case "popover":
        je("beforetoggle", e), je("toggle", e), cs(e, "popover", i);
        break;
      case "xlinkActuate":
        Ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        Ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        Ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        Ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        Ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        Ol(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        Ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        Ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        Ol(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        cs(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Tg.get(l) || l, cs(e, l, i);
        else return;
    }
    Oe = !0;
  }
  function Gr(e, t, l, i, n, a) {
    switch (l) {
      case "style":
        Vc(e, i, a);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(c(61));
          if (l = i.__html, l != null) {
            if (n.children != null) throw Error(c(60));
            (a != null ? a.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof i == "string") dn(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          dn(e, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && je("scroll", e);
        return;
      case "onScrollEnd":
        i != null && je("scrollend", e);
        return;
      case "onClick":
        i != null && (e.onclick = yl);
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
        if (!_c.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), a = l.slice(2, n ? l.length - 7 : void 0), t = e[Ut] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(a, t, n), typeof i == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(a, i, n);
              break e;
            }
            Oe = !0, l in e ? e[l] = i : i === !0 ? e.setAttribute(l, "") : cs(e, l, i);
          }
        return;
    }
    Oe = !0;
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
        var i = !1, n = !1, a;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var o = l[a];
            if (o != null)
              switch (a) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Ve(e, t, a, o, l, null);
              }
          }
        n && Ve(e, t, "srcSet", l.srcSet, l, null), i && Ve(e, t, "src", l.src, l, null);
        return;
      case "input":
        je("invalid", e);
        var d = a = o = n = null, x = null, N = null;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var O = l[i];
            if (O != null)
              switch (i) {
                case "name":
                  n = O;
                  break;
                case "type":
                  o = O;
                  break;
                case "checked":
                  x = O;
                  break;
                case "defaultChecked":
                  N = O;
                  break;
                case "value":
                  a = O;
                  break;
                case "defaultValue":
                  d = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(c(137, t));
                  break;
                default:
                  Ve(e, t, i, O, l, null);
              }
          }
        Uc(
          e,
          a,
          d,
          x,
          N,
          o,
          n,
          !1
        );
        return;
      case "select":
        je("invalid", e), i = o = a = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (d = l[n], d != null))
            switch (n) {
              case "value":
                a = d;
                break;
              case "defaultValue":
                o = d;
                break;
              case "multiple":
                i = d;
              default:
                Ve(e, t, n, d, l, null);
            }
        t = a, l = o, e.multiple = !!i, t != null ? cn(e, !!i, t, !1) : l != null && cn(e, !!i, l, !0);
        return;
      case "textarea":
        je("invalid", e), a = n = i = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (d = l[o], d != null))
            switch (o) {
              case "value":
                i = d;
                break;
              case "defaultValue":
                n = d;
                break;
              case "children":
                a = d;
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(c(91));
                break;
              default:
                Ve(e, t, o, d, l, null);
            }
        Bc(e, i, n, a);
        return;
      case "option":
        for (x in l)
          if (l.hasOwnProperty(x) && (i = l[x], i != null))
            switch (x) {
              case "selected":
                e.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Ve(e, t, x, i, l, null);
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
        for (i = 0; i < Ra.length; i++)
          je(Ra[i], e);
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
          if (l.hasOwnProperty(N) && (i = l[N], i != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Ve(e, t, N, i, l, null);
            }
        return;
      default:
        if (Vu(t)) {
          for (O in l)
            l.hasOwnProperty(O) && (i = l[O], i !== void 0 && Gr(
              e,
              t,
              O,
              i,
              l,
              void 0
            ));
          return;
        }
    }
    for (d in l)
      l.hasOwnProperty(d) && (i = l[d], i != null && Ve(e, t, d, i, l, null));
  }
  var dm = {};
  function fm(e, t, l, i) {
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
        var n = null, a = null, o = null, d = null, x = null, N = null, O = null;
        for (_ in l) {
          var B = l[_];
          if (l.hasOwnProperty(_) && B != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                x = B;
              default:
                i.hasOwnProperty(_) || Ve(e, t, _, null, i, B);
            }
        }
        for (var M in i) {
          var _ = i[M];
          if (B = l[M], i.hasOwnProperty(M) && (_ != null || B != null))
            switch (M) {
              case "type":
                _ !== B && (Oe = !0), a = _;
                break;
              case "name":
                _ !== B && (Oe = !0), n = _;
                break;
              case "checked":
                _ !== B && (Oe = !0), N = _;
                break;
              case "defaultChecked":
                _ !== B && (Oe = !0), O = _;
                break;
              case "value":
                _ !== B && (Oe = !0), o = _;
                break;
              case "defaultValue":
                _ !== B && (Oe = !0), d = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(c(137, t));
                break;
              default:
                _ !== B && Ve(
                  e,
                  t,
                  M,
                  _,
                  i,
                  B
                );
            }
        }
        Bu(
          e,
          o,
          d,
          x,
          N,
          O,
          a,
          n
        );
        return;
      case "select":
        _ = o = d = M = null;
        for (a in l)
          if (x = l[a], l.hasOwnProperty(a) && x != null)
            switch (a) {
              case "value":
                break;
              case "multiple":
                _ = x;
              default:
                i.hasOwnProperty(a) || Ve(
                  e,
                  t,
                  a,
                  null,
                  i,
                  x
                );
            }
        for (n in i)
          if (a = i[n], x = l[n], i.hasOwnProperty(n) && (a != null || x != null))
            switch (n) {
              case "value":
                a !== x && (Oe = !0), M = a;
                break;
              case "defaultValue":
                a !== x && (Oe = !0), d = a;
                break;
              case "multiple":
                a !== x && (Oe = !0), o = a;
              default:
                a !== x && Ve(
                  e,
                  t,
                  n,
                  a,
                  i,
                  x
                );
            }
        t = d, l = o, i = _, M != null ? cn(e, !!l, M, !1) : !!i != !!l && (t != null ? cn(e, !!l, t, !0) : cn(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        _ = M = null;
        for (d in l)
          if (n = l[d], l.hasOwnProperty(d) && n != null && !i.hasOwnProperty(d))
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ve(e, t, d, null, i, n);
            }
        for (o in i)
          if (n = i[o], a = l[o], i.hasOwnProperty(o) && (n != null || a != null))
            switch (o) {
              case "value":
                n !== a && (Oe = !0), M = n;
                break;
              case "defaultValue":
                n !== a && (Oe = !0), _ = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(c(91));
                break;
              default:
                n !== a && Ve(e, t, o, n, i, a);
            }
        Rc(e, M, _);
        return;
      case "option":
        for (var K in l)
          if (M = l[K], l.hasOwnProperty(K) && M != null && !i.hasOwnProperty(K))
            switch (K) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ve(
                  e,
                  t,
                  K,
                  null,
                  i,
                  M
                );
            }
        for (x in i)
          if (M = i[x], _ = l[x], i.hasOwnProperty(x) && M !== _ && (M != null || _ != null))
            switch (x) {
              case "selected":
                M !== _ && (Oe = !0), e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Ve(
                  e,
                  t,
                  x,
                  M,
                  i,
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
        for (var P in l)
          M = l[P], l.hasOwnProperty(P) && M != null && !i.hasOwnProperty(P) && Ve(e, t, P, null, i, M);
        for (N in i)
          if (M = i[N], _ = l[N], i.hasOwnProperty(N) && M !== _ && (M != null || _ != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(c(137, t));
                break;
              default:
                Ve(
                  e,
                  t,
                  N,
                  M,
                  i,
                  _
                );
            }
        return;
      default:
        if (Vu(t)) {
          for (var me in l)
            M = l[me], l.hasOwnProperty(me) && M !== void 0 && !i.hasOwnProperty(me) && Gr(
              e,
              t,
              me,
              void 0,
              i,
              M
            );
          for (O in i)
            M = i[O], _ = l[O], !i.hasOwnProperty(O) || M === _ || M === void 0 && _ === void 0 || Gr(
              e,
              t,
              O,
              M,
              i,
              _
            );
          return;
        }
    }
    for (var k in l)
      M = l[k], l.hasOwnProperty(k) && M != null && !i.hasOwnProperty(k) && Ve(e, t, k, null, i, M);
    for (B in i)
      M = i[B], _ = l[B], !i.hasOwnProperty(B) || M === _ || M == null && _ == null || Ve(e, t, B, M, i, _);
  }
  function Jh(e) {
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
  function hm() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), i = 0; i < l.length; i++) {
        var n = l[i], a = n.transferSize, o = n.initiatorType, d = n.duration;
        if (a && d && Jh(o)) {
          for (o = 0, d = n.responseEnd, i += 1; i < l.length; i++) {
            var x = l[i], N = x.startTime;
            if (N > d) break;
            var O = x.transferSize, B = x.initiatorType;
            O && Jh(B) && (x = x.responseEnd, o += O * (x < d ? 1 : (d - N) / (x - N)));
          }
          if (--i, t += 8 * (a + o) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Vr = null, Yr = null;
  function Ga(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Wh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Ih(e, t) {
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
  function $h(e, t, l, i) {
    return l = Ga(
      l
    ).createElement(e), l[bt] = i, l[Ut] = t, zt(l, e, t), pt(l), l;
  }
  function Zr(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var qr = null;
  function pm() {
    var e = window.event;
    return e && e.type === "popstate" ? e === qr ? !1 : (qr = e, !0) : (qr = null, !1);
  }
  var Qr = typeof setTimeout == "function" ? setTimeout : void 0, gm = typeof clearTimeout == "function" ? clearTimeout : void 0, Fh = typeof Promise == "function" ? Promise : void 0, Ph = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Qr, mm = typeof queueMicrotask == "function" ? queueMicrotask : typeof Fh < "u" ? function(e) {
    return Fh.resolve(null).then(e).catch(xm);
  } : Qr;
  function xm(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function vi(e) {
    return e === "head";
  }
  function ep(e, t) {
    var l = t, i = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (i === 0) {
            e.removeChild(n), Jn(t);
            return;
          }
          i--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          i++;
        else if (l === "html")
          Pr(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Pr(l);
          for (var a = l.firstChild; a; ) {
            var o = a.nextSibling, d = a.nodeName;
            a[na] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && a.rel.toLowerCase() === "stylesheet" || l.removeChild(a), a = o;
          }
        } else
          l === "body" && Pr(e.ownerDocument.body);
      l = n;
    } while (l);
    Jn(t);
  }
  function tp(e, t) {
    var l = e;
    e = 0;
    do {
      var i = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), i && i.nodeType === 8)
        if (l = i.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = i;
    } while (l);
  }
  function lp(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var i = 1;
      else
        for (var n = i = 0; n < t.length; n++) {
          var a = t[n];
          0 < a.width && 0 < a.height && i++;
        }
      i === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function ip(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function bm(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Xr(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return bm(t, l, e);
  }
  function ym(e) {
    return e.documentElement.clientHeight;
  }
  function vm(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function jm(e, t, l, i, n, a, o, d, x) {
    var N = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var O = N.startViewTransition({
        update: function() {
          var M = N.defaultView, _ = M.navigation && M.navigation.transition, K = N.fonts.status;
          i();
          var P = [];
          if (K === "loaded" && (ym(N), N.fonts.status === "loading" && P.push(N.fonts.ready)), K = P.length, e !== null)
            for (var me = e.suspenseyImages, k = 0, S = 0; S < me.length; S++) {
              var A = me[S];
              if (!A.complete) {
                var R = A.getBoundingClientRect();
                if (0 < R.bottom && 0 < R.right && R.top < M.innerHeight && R.left < M.innerWidth) {
                  if (k += wp(A), k > ju) {
                    P.length = K;
                    break;
                  }
                  A = new Promise(
                    vm.bind(A)
                  ), P.push(A);
                }
              }
            }
          if (0 < P.length)
            return M = Promise.race([
              Promise.all(P),
              new Promise(function(F) {
                return setTimeout(F, 500);
              })
            ]).then(n, n), (_ ? Promise.allSettled([_.finished, M]) : M).then(a, a);
          if (n(), _)
            return _.finished.then(
              a,
              a
            );
          a();
        },
        types: l
      });
      N.__reactViewTransition = O;
      var B = [];
      return O.ready.then(
        function() {
          for (var M = N.documentElement.getAnimations({
            subtree: !0
          }), _ = 0; _ < M.length; _++) {
            var K = M[_], P = K.effect, me = P.pseudoElement;
            if (me != null && me.startsWith("::view-transition")) {
              B.push(K), K = P.getKeyframes();
              for (var k = me = void 0, S = !0, A = 0; A < K.length; A++) {
                var R = K[A], F = R.width;
                if (me === void 0) me = F;
                else if (me !== F) {
                  S = !1;
                  break;
                }
                if (F = R.height, k === void 0) k = F;
                else if (k !== F) {
                  S = !1;
                  break;
                }
                delete R.width, delete R.height, R.transform === "none" && delete R.transform;
              }
              S && me !== void 0 && k !== void 0 && (P.setKeyframes(K), S = getComputedStyle(
                P.target,
                P.pseudoElement
              ), S.width !== me || S.height !== k) && (S = K[0], S.width = me, S.height = k, S = K[K.length - 1], S.width = me, S.height = k, P.setKeyframes(K));
            }
          }
          o();
        },
        function(M) {
          N.__reactViewTransition === O && (N.__reactViewTransition = null);
          try {
            if (typeof M == "object" && M !== null)
              switch (M.name) {
                case "InvalidStateError":
                  (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null);
              }
            M !== null && x(M);
          } finally {
            i(), n(), o();
          }
        }
      ), O.finished.finally(function() {
        for (var M = 0; M < B.length; M++)
          B[M].cancel();
        N.__reactViewTransition === O && (N.__reactViewTransition = null), d();
      }), O;
    } catch {
      return i(), n(), o(), null;
    }
  }
  function tn(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  tn.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : de({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, tn.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), i = [], n = 0; n < l.length; n++) {
      var a = l[n].effect;
      a !== null && a.target === e && a.pseudoElement === t && i.push(l[n]);
    }
    return i;
  }, tn.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function np(e) {
    return {
      name: e,
      group: new tn("group", e),
      imagePair: new tn("image-pair", e),
      old: new tn("old", e),
      new: new tn("new", e)
    };
  }
  function It(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  It.prototype.addEventListener = function(e, t, l) {
    var i = null, n = null;
    if (!(l != null && typeof l != "boolean" && (i = l.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var a = this._eventListeners;
      if (sp(a, e, t, l) === -1) {
        var o = this, d = t;
        l != null && typeof l != "boolean" && l.once === !0 && (d = function(x) {
          o.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, x) : t.handleEvent(x);
        }), i !== null && (n = o.removeEventListener.bind(
          o,
          e,
          t,
          l
        ), i.addEventListener("abort", n, { once: !0 }), n = i.removeEventListener.bind(i, "abort", n)), i = Yn(l), a.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: d,
          cleanup: n
        }), v(
          this._fragmentFiber.child,
          !1,
          Sm,
          e,
          d,
          i
        );
      }
      this._eventListeners = a;
    }
  };
  function Sm(e, t, l, i) {
    return J(e).addEventListener(
      t,
      l,
      i
    ), !1;
  }
  It.prototype.removeEventListener = function(e, t, l) {
    var i = this._eventListeners;
    if (i !== null && (t = sp(
      i,
      e,
      t,
      l
    ), t !== -1)) {
      var n = i[t];
      l = n.attachedListener;
      var a = n.cleanup;
      n = Yn(n.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        zm,
        e,
        l,
        n
      ), i.splice(t, 1), a !== null && a();
    }
  };
  function zm(e, t, l, i) {
    return J(e).removeEventListener(
      t,
      l,
      i
    ), !1;
  }
  function Yn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function ap(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function sp(e, t, l, i) {
    if (e.length === 0) return -1;
    i = ap(i);
    for (var n = 0; n < e.length; n++) {
      var a = e[n];
      if (a.type === t && a.listener === l && ap(a.optionsOrUseCapture) === i)
        return n;
    }
    return -1;
  }
  It.prototype.dispatchEvent = function(e) {
    var t = L(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = J(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var i = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var a = l[n];
          i.addEventListener(
            a.type,
            a.attachedListener,
            Yn(a.optionsOrUseCapture)
          );
        }
      if (t.appendChild(i), e = i.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          a = l[n], i.removeEventListener(
            a.type,
            a.attachedListener,
            Yn(a.optionsOrUseCapture)
          );
      return t.removeChild(i), e;
    }
    return t.dispatchEvent(e);
  }, It.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      up,
      e,
      void 0,
      void 0
    );
  };
  function up(e, t) {
    return e.tag === 6 ? !1 : (e = J(e), Dm(e, t));
  }
  It.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      Kr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !up(t[l], e); l--) ;
  };
  function Kr(e, t) {
    return t.push(e), !1;
  }
  It.prototype.blur = function() {
    var e = L(
      this._fragmentFiber
    );
    e !== null && (e = J(e), e = Ga(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      wm,
      e,
      void 0,
      void 0
    ));
  };
  function wm(e, t) {
    return e.tag === 6 ? !1 : (e = J(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  It.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      Em,
      e,
      void 0,
      void 0
    );
  };
  function Em(e, t) {
    return e.tag === 6 || (e = J(e), t.observe(e)), !1;
  }
  It.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        Mm,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < gl.length; l++) {
        var i = gl[l];
        i.fragmentInstance === this && i.observer === e ? e.unobserve(i.instance) : gl[t++] = i;
      }
      gl.length = t;
    }
  };
  function Mm(e, t) {
    return e.tag === 6 || (e = J(e), t.unobserve(e)), !1;
  }
  var gl = [], Jr = !1;
  function km(e, t, l) {
    gl.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Jr || (Jr = !0, Hm(function() {
      Jr = !1;
      var i = gl;
      gl = [];
      for (var n = 0; n < i.length; n++) {
        var a = i[n];
        a.observer.unobserve(a.instance);
      }
    }));
  }
  It.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      Nm,
      e,
      void 0,
      void 0
    ), e;
  };
  function Nm(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = J(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  It.prototype.getRootNode = function(e) {
    var t = L(
      this._fragmentFiber
    );
    return t === null ? this : J(t).getRootNode(e);
  }, It.prototype.compareDocumentPosition = function(e) {
    var t = L(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    v(
      this._fragmentFiber.child,
      !1,
      Kr,
      l,
      void 0,
      void 0
    );
    var i = J(t);
    if (l.length === 0) {
      if (l = i, Z(this._fragmentFiber)) {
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
      var n = i = l.compareDocumentPosition(e);
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = ue(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = J(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = J(l[0]), n = J(l[l.length - 1]);
    var a = Z(this._fragmentFiber) ? t.parentElement : i;
    if (a == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = t.compareDocumentPosition(e), d = n.compareDocumentPosition(e), x = o & Node.DOCUMENT_POSITION_CONTAINED_BY || d & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return d = i && a && o & Node.DOCUMENT_POSITION_FOLLOWING && d & Node.DOCUMENT_POSITION_PRECEDING, t = i && t === e || a && n === e || x || d ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && t === e || !a && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Tm(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Tm(e, t, l, i, n) {
    var a = Li(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!a)
        e: {
          for (; a !== null; ) {
            if (a.tag === 7 && (a === t || a.alternate === t)) {
              l = !0;
              break e;
            }
            a = a.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (a === null)
        return a = n.ownerDocument, n === a || n === a.documentElement || n === a.body;
      e: {
        for (a = t, t = L(t); a !== null; ) {
          if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
            a = !0;
            break e;
          }
          a = a.return;
        }
        a = !1;
      }
      return a;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === l) && (t = Te(
      l,
      a,
      Xe
    ), t === null ? t = !1 : (v(
      t,
      !0,
      Se,
      a,
      l
    ), a = re, re = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === i) && (t = Te(
      i,
      a,
      Xe
    ), t === null ? t = !1 : (v(
      t,
      !0,
      Ue,
      a,
      i
    ), a = re, xe = re = null, t = a !== null)), t) : !1;
  }
  function op(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  It.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(c(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      Kr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var i = ue(
        this._fragmentFiber
      );
      if (i = l ? i[1] || i[0] || L(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        e = J(i), op(e, l);
        return;
      }
      if (i = J(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          l = "host" in i ? i.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        i.scrollIntoView(e);
      }
    }
    for (i = l ? t.length - 1 : 0; i !== (l ? -1 : t.length); ) {
      var n = t[i];
      n.tag === 6 ? (n = J(n), op(n, l)) : J(n).scrollIntoView(e), i += l ? -1 : 1;
    }
  };
  function Am(e, t) {
    return e = J(e), rp(e, t), !1;
  }
  function rp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function cp(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var n = l[i];
        e.addEventListener(
          n.type,
          n.attachedListener,
          Yn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(a) {
      for (var o = 0, d = 0; d < gl.length; d++) {
        var x = gl[d];
        (x.fragmentInstance !== t || x.observer !== a || x.instance !== e) && (gl[o++] = x);
      }
      gl.length = o, a.observe(e);
    }), rp(e, t));
  }
  function _m(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var n = l[i];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          Yn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(a) {
      typeof a.rootMargin == "string" ? km(
        t,
        a,
        e
      ) : a.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Wr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Wr(l), rs(l);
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
  function Cm(e, t, l, i) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[na])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (a !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (a = e.getAttribute("src"), (a !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var a = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === a)
          return e;
      } else return e;
      if (e = al(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Om(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = al(e.nextSibling), e === null)) return null;
    return e;
  }
  function dp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = al(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ir(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function $r(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Lm(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var i = function() {
        t(), l.removeEventListener("DOMContentLoaded", i);
      };
      l.addEventListener("DOMContentLoaded", i), e._reactRetry = i;
    }
  }
  function al(e) {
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
  var Fr = null;
  function fp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return al(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function hp(e) {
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
  function Dm(e, t) {
    function l() {
      i = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var i = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return i;
  }
  function Hm(e) {
    Ph(function() {
      Ph(function(t) {
        return e(t);
      });
    });
  }
  function pp(e, t, l) {
    switch (t = Ga(l), e) {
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
  function gp(e, t, l) {
    for (var i in l) {
      var n = l[i];
      l.hasOwnProperty(i) && n != null && Ve(e, t, i, null, dm, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === yl && (e.onclick = null), rs(e);
  }
  function Pr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    rs(e);
  }
  var sl = /* @__PURE__ */ new Map(), mp = /* @__PURE__ */ new Set();
  function Va(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Xl = I.d;
  I.d = {
    f: Um,
    r: Rm,
    D: Bm,
    C: Gm,
    L: Vm,
    m: Ym,
    X: qm,
    S: Zm,
    M: Qm
  };
  function Um() {
    var e = Xl.f(), t = fu();
    return e || t;
  }
  function Rm(e) {
    var t = un(e);
    t !== null && t.tag === 5 && t.type === "form" ? bf(t) : Xl.r(e);
  }
  var Zn = typeof document > "u" ? null : document;
  function xp(e, t, l) {
    var i = Zn;
    if (i && typeof t == "string" && t) {
      var n = Ft(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), mp.has(n) || (mp.add(n), e = { rel: e, crossOrigin: l, href: t }, i.querySelector(n) === null && (t = i.createElement("link"), zt(t, "link", e), pt(t), i.head.appendChild(t)));
    }
  }
  function Bm(e) {
    Xl.D(e), xp("dns-prefetch", e, null);
  }
  function Gm(e, t) {
    Xl.C(e, t), xp("preconnect", e, t);
  }
  function Vm(e, t, l) {
    Xl.L(e, t, l);
    var i = Zn;
    if (i && e && t) {
      var n = 'link[rel="preload"][as="' + Ft(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ft(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ft(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Ft(e) + '"]';
      var a = n;
      switch (t) {
        case "style":
          a = qn(e);
          break;
        case "script":
          a = Qn(e);
      }
      if (!(sl.has(a) || (e = de(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), sl.set(a, e), i.querySelector(n) !== null || t === "style" && i.querySelector(Ya(a)) || t === "script" && i.querySelector(Za(a))))) {
        var o = i.createElement("link");
        zt(o, "link", e), t === "style" && (o[os] = !0, o.onload = o.onerror = function() {
          Tc(o);
        }), pt(o), i.head.appendChild(o);
      }
    }
  }
  function Ym(e, t) {
    Xl.m(e, t);
    var l = Zn;
    if (l && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Ft(i) + '"][href="' + Ft(e) + '"]', a = n;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          a = Qn(e);
      }
      if (!sl.has(a) && (e = de({ rel: "modulepreload", href: e }, t), sl.set(a, e), l.querySelector(n) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Za(a)))
              return;
        }
        i = l.createElement("link"), zt(i, "link", e), pt(i), l.head.appendChild(i);
      }
    }
  }
  function Zm(e, t, l) {
    Xl.S(e, t, l);
    var i = Zn;
    if (i && e) {
      var n = on(i).hoistableStyles, a = qn(e);
      t = t || "default";
      var o = n.get(a);
      if (!o) {
        var d = { loading: 0, preload: null };
        if (o = i.querySelector(
          Ya(a)
        ))
          d.loading = 5;
        else {
          e = de(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = sl.get(a)) && ec(e, l);
          var x = o = i.createElement("link");
          pt(x), zt(x, "link", e), x._p = new Promise(function(N, O) {
            x.onload = N, x.onerror = O;
          }), x.addEventListener("load", function() {
            d.loading |= 1;
          }), x.addEventListener("error", function() {
            d.loading |= 2;
          }), d.loading |= 4, yu(o, t, i);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: d
        }, n.set(a, o);
      }
    }
  }
  function qm(e, t) {
    Xl.X(e, t);
    var l = Zn;
    if (l && e) {
      var i = on(l).hoistableScripts, n = Qn(e), a = i.get(n);
      a || (a = l.querySelector(Za(n)), a || (e = de({ src: e, async: !0 }, t), (t = sl.get(n)) && tc(e, t), a = l.createElement("script"), pt(a), zt(a, "link", e), l.head.appendChild(a)), a = {
        type: "script",
        instance: a,
        count: 1,
        state: null
      }, i.set(n, a));
    }
  }
  function Qm(e, t) {
    Xl.M(e, t);
    var l = Zn;
    if (l && e) {
      var i = on(l).hoistableScripts, n = Qn(e), a = i.get(n);
      a || (a = l.querySelector(Za(n)), a || (e = de({ src: e, async: !0, type: "module" }, t), (t = sl.get(n)) && tc(e, t), a = l.createElement("script"), pt(a), zt(a, "link", e), l.head.appendChild(a)), a = {
        type: "script",
        instance: a,
        count: 1,
        state: null
      }, i.set(n, a));
    }
  }
  function bp(e, t, l, i) {
    var n = (n = Ze.current) ? Va(n) : null;
    if (!n) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = qn(l.href), t = on(
          n
        ).hoistableStyles, i = t.get(l), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = qn(l.href);
          var a = on(
            n
          ).hoistableStyles, o = a.get(e);
          if (o || (n = n.ownerDocument || n, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, a.set(e, o), (a = n.querySelector(
            Ya(e)
          )) ? a._p || (o.instance = a, o.state.loading = 5) : (a = sl.get(e), a || (a = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, sl.set(e, a)), Xm(
            n,
            e,
            a,
            o.state
          ))), t && i === null)
            throw Error(c(528, ""));
          return o;
        }
        if (t && i !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Qn(l), t = on(
          n
        ).hoistableScripts, i = t.get(l), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, e));
    }
  }
  function qn(e) {
    return 'href="' + Ft(e) + '"';
  }
  function Ya(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function yp(e) {
    return de({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Xm(e, t, l, i) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[os] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[os] = !0, t.onload = t.onerror = Tc.bind(null, t), zt(t, "link", l), pt(t), e.head.appendChild(t);
    i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function Qn(e) {
    return '[src="' + Ft(e) + '"]';
  }
  function Za(e) {
    return "script[async]" + e;
  }
  function vp(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var i = e.querySelector(
            'style[data-href~="' + Ft(l.href) + '"]'
          );
          if (i)
            return t.instance = i, pt(i), i;
          var n = de({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), pt(i), zt(i, "style", n), yu(i, l.precedence, e), t.instance = i;
        case "stylesheet":
          n = qn(l.href);
          var a = e.querySelector(
            Ya(n)
          );
          if (a)
            return t.state.loading |= 4, t.instance = a, pt(a), a;
          i = yp(l), (n = sl.get(n)) && ec(i, n), a = (e.ownerDocument || e).createElement("link"), pt(a);
          var o = a;
          return o._p = new Promise(function(d, x) {
            o.onload = d, o.onerror = x;
          }), zt(a, "link", i), t.state.loading |= 4, yu(a, l.precedence, e), t.instance = a;
        case "script":
          return a = Qn(l.src), (n = e.querySelector(
            Za(a)
          )) ? (t.instance = n, pt(n), n) : (i = l, (n = sl.get(a)) && (i = de({}, l), tc(i, n)), e = e.ownerDocument || e, n = e.createElement("script"), pt(n), zt(n, "link", i), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (i = t.instance, t.state.loading |= 4, yu(i, l.precedence, e));
    return t.instance;
  }
  function yu(e, t, l) {
    for (var i = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = i.length ? i[i.length - 1] : null, a = n, o = 0; o < i.length; o++) {
      var d = i[o];
      if (d.dataset.precedence === t) a = d;
      else if (a !== n) break;
    }
    a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function ec(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function tc(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var vu = null;
  function jp(e, t, l) {
    if (vu === null) {
      var i = /* @__PURE__ */ new Map(), n = vu = /* @__PURE__ */ new Map();
      n.set(l, i);
    } else
      n = vu, i = n.get(l), i || (i = /* @__PURE__ */ new Map(), n.set(l, i));
    if (i.has(e)) return i;
    for (i.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var a = l[n];
      if (!(a[na] || a[bt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = a.getAttribute(t) || "";
        o = e + o;
        var d = i.get(o);
        d ? d.push(a) : i.set(o, [a]);
      }
    }
    return i;
  }
  function lc(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Km(e, t, l) {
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
  function Sp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function zp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function wp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ep(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += wp(t), e.suspenseyImages.push(t)), e = Im.bind(e), t.decode().then(e, e));
  }
  function Jm(e, t, l, i) {
    if (l.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = qn(i.href), a = t.querySelector(
          Ya(n)
        );
        if (a) {
          t = a._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = qa.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = a, pt(a);
          return;
        }
        a = t.ownerDocument || t, i = yp(i), (n = sl.get(n)) && ec(i, n), a = a.createElement("link"), pt(a);
        var o = a;
        o._p = new Promise(function(d, x) {
          o.onload = d, o.onerror = x;
        }), zt(a, "link", i), l.instance = a;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = qa.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var ju = 0;
  function Wm(e, t) {
    return e.stylesheets && e.count === 0 && zu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var i = setTimeout(function() {
        if (e.stylesheets && zu(e, e.stylesheets), e.unsuspend) {
          var a = e.unsuspend;
          e.unsuspend = null, a();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ju === 0 && (ju = 62500 * hm());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && zu(e, e.stylesheets), e.unsuspend)) {
            var a = e.unsuspend;
            e.unsuspend = null, a();
          }
        },
        (e.imgBytes > ju ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(n);
      };
    } : null;
  }
  function Mp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) zu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function qa() {
    this.count--, Mp(this);
  }
  function Im() {
    this.imgCount--, Mp(this);
  }
  var Su = null;
  function zu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Su = /* @__PURE__ */ new Map(), t.forEach($m, e), Su = null, qa.call(e));
  }
  function $m(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Su.get(e);
      if (l) var i = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Su.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), a = 0; a < n.length; a++) {
          var o = n[a];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), i = o);
        }
        i && l.set(null, i);
      }
      n = t.instance, o = n.getAttribute("data-precedence"), a = l.get(o) || i, a === i && l.set(null, n), l.set(o, n), this.count++, i = qa.bind(this), n.addEventListener("load", i), n.addEventListener("error", i), a ? a.parentNode.insertBefore(n, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Xn = {
    $$typeof: Le,
    Provider: null,
    Consumer: null,
    _currentValue: T,
    _currentValue2: T,
    _threadCount: 0
  };
  function Fm(e, t, l, i, n, a, o, d, x) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = w(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = w(0), this.hiddenUpdates = w(null), this.identifierPrefix = i, this.onUncaughtError = n, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = x, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function kp(e, t, l, i, n, a, o, d, x, N, O, B) {
    return e = new Fm(
      e,
      t,
      l,
      o,
      x,
      N,
      O,
      B,
      d
    ), t = 1, a === !0 && (t |= 24), a = Rt(3, null, null, t), e.current = a, a.stateNode = e, t = xo(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
      element: i,
      isDehydrated: l,
      cache: t
    }, jo(a), e;
  }
  function Np(e) {
    return e ? (e = bn, e) : bn;
  }
  function Tp(e, t, l, i, n, a) {
    n = Np(n), i.context === null ? i.context = n : i.pendingContext = n, i = oi(t), i.payload = { element: l }, a = a === void 0 ? null : a, a !== null && (i.callback = a), l = ri(e, i, t), l !== null && (Yt(l, e, t), ja(l, e, t));
  }
  function Ap(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function ic(e, t) {
    Ap(e, t), (e = e.alternate) && Ap(e, t);
  }
  function _p(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ri(e, 67108864);
      t !== null && Yt(t, e, 67108864), ic(e, 67108864);
    }
  }
  function Cp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Wt();
      t = ia(t);
      var l = Ri(e, t);
      l !== null && Yt(l, e, t), ic(e, t);
    }
  }
  var Kn = !0;
  function Pm(e, t, l, i) {
    var n = C.T;
    C.T = null;
    var a = I.p;
    try {
      I.p = 2, nc(e, t, l, i);
    } finally {
      I.p = a, C.T = n;
    }
  }
  function e0(e, t, l, i) {
    var n = C.T;
    C.T = null;
    var a = I.p;
    try {
      I.p = 8, nc(e, t, l, i);
    } finally {
      I.p = a, C.T = n;
    }
  }
  function nc(e, t, l, i) {
    if (Kn) {
      var n = ac(i);
      if (n === null)
        Br(
          e,
          t,
          i,
          wu,
          l
        ), Lp(e, i);
      else if (l0(
        n,
        e,
        t,
        l,
        i
      ))
        i.stopPropagation();
      else if (Lp(e, i), t & 4 && -1 < t0.indexOf(e)) {
        for (; n !== null; ) {
          var a = un(n);
          if (a !== null)
            switch (a.tag) {
              case 3:
                if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
                  var o = bl(a.pendingLanes);
                  if (o !== 0) {
                    var d = a;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; o; ) {
                      var x = 1 << 31 - Nt(o);
                      d.entanglements[1] |= x, o &= ~x;
                    }
                    Tl(a), (De & 6) === 0 && (ru = _t() + 500, Ua(0));
                  }
                }
                break;
              case 31:
              case 13:
                d = Ri(a, 2), d !== null && Yt(d, a, 2), fu(), ic(a, 2);
            }
          if (a = ac(i), a === null && Br(
            e,
            t,
            i,
            wu,
            l
          ), a === n) break;
          n = a;
        }
        n !== null && i.stopPropagation();
      } else
        Br(
          e,
          t,
          i,
          null,
          l
        );
    }
  }
  function ac(e) {
    return e = Zu(e), sc(e);
  }
  var wu = null;
  function sc(e) {
    if (wu = null, e = Li(e), e !== null) {
      var t = p(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = g(t), e !== null) return e;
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
    return wu = e, null;
  }
  function Op(e) {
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
        switch (Pa()) {
          case es:
            return 2;
          case ts:
            return 8;
          case an:
          case ls:
            return 32;
          case ta:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var uc = !1, ji = null, Si = null, zi = null, Qa = /* @__PURE__ */ new Map(), Xa = /* @__PURE__ */ new Map(), wi = [], t0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Lp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ji = null;
        break;
      case "dragenter":
      case "dragleave":
        Si = null;
        break;
      case "mouseover":
      case "mouseout":
        zi = null;
        break;
      case "pointerover":
      case "pointerout":
        Qa.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xa.delete(t.pointerId);
    }
  }
  function Ka(e, t, l, i, n, a) {
    return e === null || e.nativeEvent !== a ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: i,
      nativeEvent: a,
      targetContainers: [n]
    }, t !== null && (t = un(t), t !== null && _p(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function l0(e, t, l, i, n) {
    switch (t) {
      case "focusin":
        return ji = Ka(
          ji,
          e,
          t,
          l,
          i,
          n
        ), !0;
      case "dragenter":
        return Si = Ka(
          Si,
          e,
          t,
          l,
          i,
          n
        ), !0;
      case "mouseover":
        return zi = Ka(
          zi,
          e,
          t,
          l,
          i,
          n
        ), !0;
      case "pointerover":
        var a = n.pointerId;
        return Qa.set(
          a,
          Ka(
            Qa.get(a) || null,
            e,
            t,
            l,
            i,
            n
          )
        ), !0;
      case "gotpointercapture":
        return a = n.pointerId, Xa.set(
          a,
          Ka(
            Xa.get(a) || null,
            e,
            t,
            l,
            i,
            n
          )
        ), !0;
    }
    return !1;
  }
  function Dp(e) {
    var t = Li(e.target);
    if (t !== null) {
      var l = p(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = g(l), t !== null) {
            e.blockedOn = t, Mc(e.priority, function() {
              Cp(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = b(l), t !== null) {
            e.blockedOn = t, Mc(e.priority, function() {
              Cp(l);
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
  function Eu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = ac(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var i = new l.constructor(
          l.type,
          l
        );
        Yu = i, l.target.dispatchEvent(i), Yu = null;
      } else
        return t = un(l), t !== null && _p(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Hp(e, t, l) {
    Eu(e) && l.delete(t);
  }
  function i0() {
    uc = !1, ji !== null && Eu(ji) && (ji = null), Si !== null && Eu(Si) && (Si = null), zi !== null && Eu(zi) && (zi = null), Qa.forEach(Hp), Xa.forEach(Hp);
  }
  function Mu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, uc || (uc = !0, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      i0
    )));
  }
  var ku = null;
  function Up(e) {
    ku !== e && (ku = e, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      function() {
        ku === e && (ku = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], i = e[t + 1], n = e[t + 2];
          if (typeof i != "function") {
            if (sc(i || l) === null)
              continue;
            break;
          }
          var a = un(l);
          a !== null && (e.splice(t, 3), t -= 3, Yo(
            a,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: i
            },
            i,
            n
          ));
        }
      }
    ));
  }
  function Jn(e) {
    function t(x) {
      return Mu(x, e);
    }
    ji !== null && Mu(ji, e), Si !== null && Mu(Si, e), zi !== null && Mu(zi, e), Qa.forEach(t), Xa.forEach(t);
    for (var l = 0; l < wi.length; l++) {
      var i = wi[l];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < wi.length && (l = wi[0], l.blockedOn === null); )
      Dp(l), l.blockedOn === null && wi.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (i = 0; i < l.length; i += 3) {
        var n = l[i], a = l[i + 1], o = n[Ut] || null;
        if (typeof a == "function")
          o || Up(l);
        else if (o) {
          var d = null;
          if (a && a.hasAttribute("formAction")) {
            if (n = a, o = a[Ut] || null)
              d = o.formAction;
            else if (sc(n) !== null) continue;
          } else d = o.action;
          typeof d == "function" ? l[i + 1] = d : (l.splice(i, 3), i -= 3), Up(l);
        }
      }
  }
  function Rp() {
    function e(a) {
      a.canIntercept && a.info === "react-transition" && a.intercept({
        handler: function() {
          return new Promise(function(o) {
            return n = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), i || setTimeout(l, 20);
    }
    function l() {
      if (!i && !navigation.transition) {
        var a = navigation.currentEntry;
        a && a.url != null && navigation.navigate(a.url, {
          state: a.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        i = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function oc(e) {
    this._internalRoot = e;
  }
  Nu.prototype.render = oc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var l = t.current, i = Wt();
    Tp(l, i, e, t, null, null);
  }, Nu.prototype.unmount = oc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Tp(e.current, 2, null, e, null, null), fu(), t[sn] = null;
    }
  };
  function Nu(e) {
    this._internalRoot = e;
  }
  Nu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ec();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < wi.length && t !== 0 && t < wi[l].priority; l++) ;
      wi.splice(l, 0, e), l === 0 && Dp(e);
    }
  };
  var Bp = h.version;
  if (Bp !== "19.3.1")
    throw Error(
      c(
        527,
        Bp,
        "19.3.1"
      )
    );
  I.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = U(t), e = e !== null ? D(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var n0 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Tu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Tu.isDisabled && Tu.supportsFiber)
      try {
        $l = Tu.inject(
          n0
        ), kt = Tu;
      } catch {
      }
  }
  return Wa.createRoot = function(e, t) {
    if (!f(e)) throw Error(c(299));
    var l = !1, i = "", n = Nf, a = Tf, o = Af;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = kp(
      e,
      1,
      !1,
      null,
      null,
      l,
      i,
      null,
      n,
      a,
      o,
      Rp
    ), e[sn] = t.current, Rr(e), new oc(t);
  }, Wa.hydrateRoot = function(e, t, l) {
    if (!f(e)) throw Error(c(299));
    var i = !1, n = "", a = Nf, o = Tf, d = Af, x = null;
    return l != null && (l.unstable_strictMode === !0 && (i = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (a = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (d = l.onRecoverableError), l.formState !== void 0 && (x = l.formState)), t = kp(
      e,
      1,
      !0,
      t,
      l ?? null,
      i,
      n,
      x,
      a,
      o,
      d,
      Rp
    ), t.context = Np(null), l = t.current, i = Wt(), i = ia(i), n = oi(i), n.callback = null, ri(l, n, i), l = i, t.current.lanes = l, G(t, l), Tl(t), e[sn] = t.current, Rr(e), new Nu(t);
  }, Wa.version = "19.3.1", Wa;
}
var Wp;
function x0() {
  if (Wp) return dc.exports;
  Wp = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (h) {
        console.error(h);
      }
  }
  return u(), dc.exports = m0(), dc.exports;
}
var b0 = x0();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y0 = (u) => u.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), sg = (...u) => u.filter((h, y, c) => !!h && h.trim() !== "" && c.indexOf(h) === y).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var v0 = {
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
const j0 = Ce.forwardRef(
  ({
    color: u = "currentColor",
    size: h = 24,
    strokeWidth: y = 2,
    absoluteStrokeWidth: c,
    className: f = "",
    children: p,
    iconNode: g,
    ...b
  }, j) => Ce.createElement(
    "svg",
    {
      ref: j,
      ...v0,
      width: h,
      height: h,
      stroke: u,
      strokeWidth: c ? Number(y) * 24 / Number(h) : y,
      className: sg("lucide", f),
      ...b
    },
    [
      ...g.map(([U, D]) => Ce.createElement(U, D)),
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
const dt = (u, h) => {
  const y = Ce.forwardRef(
    ({ className: c, ...f }, p) => Ce.createElement(j0, {
      ref: p,
      iconNode: h,
      className: sg(`lucide-${y0(u)}`, c),
      ...f
    })
  );
  return y.displayName = `${u}`, y;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ug = dt("Activity", [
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
const Ip = dt("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const og = dt("BatteryCharging", [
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
const S0 = dt("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rg = dt("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z0 = dt("Droplets", [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w0 = dt("Flame", [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cg = dt("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $p = dt("GitBranch", [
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
const dg = dt("House", [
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
const fg = dt("LayoutGrid", [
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
const E0 = dt("PanelLeft", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M0 = dt("Pencil", [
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
const k0 = dt("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N0 = dt("Sun", [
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
const hg = dt("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T0 = dt("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sc = dt("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zc = dt("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), ln = (u, h) => {
  var c, f;
  const y = (c = u == null ? void 0 : u.states) == null ? void 0 : c[h];
  return !y || ["unavailable", "unknown"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
};
function A0({ data: u, unit: h }) {
  const y = u.map((D) => ({ t: Date.parse(D.last_changed || D.last_updated || ""), v: Number(D.state) })).filter((D) => Number.isFinite(D.t) && Number.isFinite(D.v));
  if (y.length < 2) return /* @__PURE__ */ s.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let c = Math.min(...y.map((D) => D.v)), f = Math.max(...y.map((D) => D.v));
  c === f && (c -= 1, f += 1);
  const p = y[0].t, g = y[y.length - 1].t, b = (D) => 34 + (D - p) / Math.max(1, g - p) * 462, j = (D) => 162 - (D - c) / (f - c) * 139, U = y.map((D) => `${b(D.t)},${j(D.v)}`).join(" ");
  return /* @__PURE__ */ s.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ s.jsx("defs", { children: /* @__PURE__ */ s.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ s.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((D) => /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("line", { x1: "34", y1: 23 + D * 46.3, x2: "496", y2: 23 + D * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ s.jsx("text", { x: "29", y: 27 + D * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (f - (f - c) * D / 3).toFixed(1) })
    ] }, D)),
    /* @__PURE__ */ s.jsx("polygon", { points: `34,162 ${U} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ s.jsx("polyline", { points: U, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(p).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ s.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(g).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ s.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: h })
  ] }) });
}
function _0({ sensor: u, hass: h, onClose: y }) {
  var Z, ue, ce, J;
  const [c, f] = Ne.useState(24), [p, g] = Ne.useState([]), [b, j] = Ne.useState(!1), [U, D] = Ne.useState(""), v = (Z = h == null ? void 0 : h.states) == null ? void 0 : Z[u.entityId], L = ((ue = v == null ? void 0 : v.attributes) == null ? void 0 : ue.unit_of_measurement) || "";
  return Ne.useEffect(() => {
    let re = !1;
    return (async () => {
      if (g([]), D(""), !u.entityId) {
        D("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(h != null && h.callApi)) {
        D("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      j(!0);
      try {
        const Se = /* @__PURE__ */ new Date(), Ue = new Date(Se.getTime() - c * 36e5), Xe = "history/period/" + encodeURIComponent(Ue.toISOString()) + "?filter_entity_id=" + encodeURIComponent(u.entityId) + "&end_time=" + encodeURIComponent(Se.toISOString()) + "&minimal_response&no_attributes", Te = await h.callApi("GET", Xe);
        re || g(Array.isArray(Te == null ? void 0 : Te[0]) ? Te[0] : []);
      } catch (Se) {
        re || D("Historie konnte nicht geladen werden: " + (Se instanceof Error ? Se.message : "HA Recorder prüfen"));
      } finally {
        re || j(!1);
      }
    })(), () => {
      re = !0;
    };
  }, [u.entityId, c, h == null ? void 0 : h.callApi]), /* @__PURE__ */ s.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (re) => {
    re.target === re.currentTarget && y();
  }, children: /* @__PURE__ */ s.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + u.label, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ s.jsx("h3", { children: u.label || ((ce = v == null ? void 0 : v.attributes) == null ? void 0 : ce.friendly_name) || u.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: y, "aria-label": "Schließen", children: /* @__PURE__ */ s.jsx(Sc, { size: 19 }) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ s.jsx("strong", { children: ln(h, u.entityId) })
      ] }),
      /* @__PURE__ */ s.jsx(cg, { size: 33 })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx(ug, { size: 14 }),
        " ",
        ((J = v == null ? void 0 : v.attributes) == null ? void 0 : J.friendly_name) || u.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx(rg, { size: 14 }),
        " ",
        v != null && v.last_changed ? new Date(v.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ s.jsxs("strong", { children: [
        /* @__PURE__ */ s.jsx(T0, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ s.jsx("div", { children: [6, 24, 168].map((re) => /* @__PURE__ */ s.jsx("button", { type: "button", className: c === re ? "active" : "", onClick: () => f(re), children: re === 168 ? "7 Tage" : re + " h" }, re)) })
    ] }),
    b ? /* @__PURE__ */ s.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : U ? /* @__PURE__ */ s.jsx("p", { className: "es-sensor-note", children: U }) : /* @__PURE__ */ s.jsx(A0, { data: p, unit: L }),
    /* @__PURE__ */ s.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const C0 = { energie: "Energie", heizung: "Heizung", wasser: "Wasser", gebaeude: "Gebäude", sonstiges: "Info" }, O0 = (u) => u === "energie" ? zc : u === "heizung" ? w0 : u === "wasser" ? z0 : u === "gebaeude" ? dg : fg;
function L0(u) {
  return u && u.startsWith("/") && !u.startsWith("//") && !u.includes("\\") && !/\s/.test(u) ? u : null;
}
function D0({ tile: u, hass: h }) {
  const [y, c] = Ne.useState([]), [f, p] = Ne.useState("loading"), g = h == null ? void 0 : h.callApi;
  if (Ne.useEffect(() => {
    let v = !0;
    const L = u.entityId;
    if (!g || !L) {
      c([]), p("empty");
      return;
    }
    p("loading");
    const Z = new Date(Date.now() - (u.hours || 24) * 36e5).toISOString(), ue = "history/period/" + encodeURIComponent(Z) + "?filter_entity_id=" + encodeURIComponent(L) + "&minimal_response&no_attributes";
    return g("GET", ue).then((ce) => {
      if (!v) return;
      const J = (ce[0] || []).map((xe) => Number(xe.state)).filter(Number.isFinite), re = Math.max(1, Math.ceil(J.length / 90));
      c(J.filter((xe, Se) => Se % re === 0 || Se === J.length - 1).slice(0, 100)), p(J.length > 1 ? "ready" : "empty");
    }).catch(() => {
      v && (p("empty"), c([]));
    }), () => {
      v = !1;
    };
  }, [u.entityId, u.hours, g]), f !== "ready" || y.length < 2) return /* @__PURE__ */ s.jsx("div", { className: "es-tile-chart-placeholder", children: f === "loading" ? "Lade Verlauf …" : "Keine Verlaufsdaten" });
  let b = Math.min(...y), j = Math.max(...y);
  b === j && (b -= 1, j += 1);
  const U = y.map((v, L) => [4 + L / (y.length - 1) * 232, 54 - (v - b) / (j - b) * 45]), D = U.map(([v, L]) => v.toFixed(1) + "," + L.toFixed(1)).join(" ");
  return /* @__PURE__ */ s.jsxs("svg", { className: "es-tile-sparkline", viewBox: "0 0 240 60", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ s.jsx("path", { d: "M4 54H236M4 31H236", stroke: "#69899b", strokeOpacity: ".16", strokeDasharray: "3 5" }),
    /* @__PURE__ */ s.jsx("polyline", { points: D, fill: "none", stroke: "#83ddcc", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("circle", { cx: U[U.length - 1][0], cy: U[U.length - 1][1], r: "3.2", fill: "#b5fbe3" })
  ] });
}
function H0({ tile: u, hass: h, onSensor: y }) {
  var v;
  const c = u.kind === "chart" ? ug : u.kind === "link" ? Ip : u.kind === "sensor" ? cg : u.category === "energie" ? og : O0(u.category), f = u.entityId ? ln(h, u.entityId) : "–", p = f === "–" ? "–" : u.unit ? f.replace(/\s*[^\s\d.,%+-]+$/, "") + " " + u.unit : f, g = u.kind === "link" ? L0(u.path) : null, b = (u.kind === "sensor" || u.kind === "chart") && !!u.entityId, j = "es-glass-tile es-glass-tile-" + (u.size || "small") + " es-glass-tile-" + u.kind, U = /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "es-glass-tile-top", children: [
      /* @__PURE__ */ s.jsx("span", { className: "es-glass-tile-icon", children: /* @__PURE__ */ s.jsx(c, { size: 18 }) }),
      /* @__PURE__ */ s.jsx("span", { className: "es-glass-tile-category", children: C0[u.category || "sonstiges"] }),
      u.kind === "link" && /* @__PURE__ */ s.jsx(Ip, { size: 17, className: "es-glass-tile-link-icon" })
    ] }),
    /* @__PURE__ */ s.jsx("strong", { className: "es-glass-tile-heading", children: u.title }),
    (u.kind === "sensor" || u.kind === "chart") && /* @__PURE__ */ s.jsx("div", { className: "es-glass-tile-reading", children: p }),
    u.kind === "chart" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(D0, { tile: u, hass: h }),
      /* @__PURE__ */ s.jsxs("div", { className: "es-glass-tile-foot", children: [
        "Letzte ",
        u.hours === 168 ? "7 Tage" : (u.hours || 24) + " Stunden"
      ] })
    ] }),
    u.kind === "group" && /* @__PURE__ */ s.jsxs("div", { className: "es-glass-tile-group", children: [
      (u.entityIds || []).filter(Boolean).map((L) => {
        var Z, ue, ce, J;
        return /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("span", { children: ((ce = (ue = (Z = h == null ? void 0 : h.states) == null ? void 0 : Z[L]) == null ? void 0 : ue.attributes) == null ? void 0 : ce.friendly_name) || ((J = L.split(".").pop()) == null ? void 0 : J.replaceAll("_", " ")) || L }),
          /* @__PURE__ */ s.jsx("b", { children: ln(h, L) })
        ] }, L);
      }),
      !((v = u.entityIds) != null && v.some(Boolean)) && /* @__PURE__ */ s.jsx("small", { children: "Sensoren im Editor auswählen" })
    ] }),
    u.kind === "text" && /* @__PURE__ */ s.jsx("p", { className: "es-glass-tile-description", children: u.text || "Freier Infotext" }),
    u.kind === "link" && /* @__PURE__ */ s.jsx("p", { className: "es-glass-tile-description", children: u.text || "Dashboard öffnen" })
  ] }), D = { "--es-tile-accent": u.color || "#89cabc" };
  return g ? /* @__PURE__ */ s.jsx("a", { className: j + " es-glass-tile-action", href: g, style: D, children: U }) : b ? /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      className: j + " es-glass-tile-action",
      style: D,
      onClick: () => y({ entityId: u.entityId, label: u.title, display: u.kind === "chart" ? "chart" : "value" }),
      children: U
    }
  ) : /* @__PURE__ */ s.jsx("div", { className: j, style: D, children: U });
}
function U0({ plant: u, hass: h, onSensor: y }) {
  const c = u.bottomPanel, f = ((c == null ? void 0 : c.tiles) || []).filter((p) => p.enabled !== !1);
  return f.length ? /* @__PURE__ */ s.jsxs("section", { className: "es-bottom-panel", "aria-label": (c == null ? void 0 : c.heading) || "Zusatzinformationen", children: [
    (c == null ? void 0 : c.showHeading) !== !1 && /* @__PURE__ */ s.jsxs("div", { className: "es-bottom-panel-head", children: [
      /* @__PURE__ */ s.jsx("span", { children: (c == null ? void 0 : c.heading) || "Auf einen Blick" }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        f.length,
        " Kacheln"
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "es-bottom-tile-grid", children: f.map((p) => /* @__PURE__ */ s.jsx(H0, { tile: p, hass: h, onSensor: y }, p.id)) })
  ] }) : null;
}
const Mi = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, In = (u, h, y) => u + (h - u) * y, Au = (u, h) => {
  const y = { x: In(Mi.tl.x, Mi.tr.x, u), y: In(Mi.tl.y, Mi.tr.y, u) }, c = { x: In(Mi.bl.x, Mi.br.x, u), y: In(Mi.bl.y, Mi.br.y, u) };
  return { x: In(y.x, c.x, h), y: In(y.y, c.y, h) };
}, Fp = (u) => u.map((h) => h.x.toFixed(2) + "," + h.y.toFixed(2)).join(" "), Pp = (u) => Math.max(0, Math.min(1, u));
function ml({ x: u, y: h, w: y = 20, h: c = 28, side: f = !1, lit: p = !0 }) {
  const g = f ? [[u, h], [u + y, h - 8], [u + y, h + c - 8], [u, h + c]] : [[u, h], [u + y, h + 5], [u + y, h + c + 5], [u, h + c]];
  return /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("polygon", { points: g.map((b) => b.join(",")).join(" "), fill: p ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("polygon", { points: g.map((b) => b.join(",")).join(" "), fill: "#f3bd75", opacity: p ? ".15" : "0" }),
    f ? /* @__PURE__ */ s.jsx("path", { d: `M${u + y / 2} ${h - 4}v${c}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ s.jsx("path", { d: `M${u + y / 2} ${h + 2}v${c}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("path", { d: f ? `M${u + 2} ${h + c - 2}l${y - 4} -7` : `M${u + 2} ${h + c - 2}l${y - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function R0({ a: u }) {
  const h = u.cols || 4, y = u.rows || 2, c = Pp(u.x / 100) * 0.7 + 0.08, f = Pp(u.y / 100) * 0.55 + 0.09, p = Math.min(h * 0.044, 0.96 - c), g = Math.min(y * 0.1, 0.97 - f), b = (U, D, v, L) => [Au(U, D), Au(U + v, D), Au(U + v, D + L), Au(U, D + L)], j = b(c, f, p, g);
  return /* @__PURE__ */ s.jsxs("g", { "aria-label": u.label, children: [
    /* @__PURE__ */ s.jsx("polygon", { points: Fp(j), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: h * y }, (U, D) => {
      const v = D % h, L = Math.floor(D / h), Z = b(c + v * p / h, f + L * g / y, p / h, g / y);
      return /* @__PURE__ */ s.jsx("polygon", { points: Fp(Z), fill: (L + v) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, D);
    }),
    /* @__PURE__ */ s.jsx("path", { d: `M${j[0].x} ${j[0].y}L${j[1].x} ${j[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function B0({ device: u }) {
  const y = (u.houseAddons || []).filter((L) => L.enabled !== !1).filter((L) => L.kind === "pv"), c = "es-house-" + u.id.replace(/[^\w-]/g, ""), [f, p] = Ne.useState(() => (/* @__PURE__ */ new Date()).getHours());
  Ne.useEffect(() => {
    const L = window.setInterval(() => p((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(L);
  }, []);
  const g = u.houseImages, b = (g == null ? void 0 : g.mode) || "auto", j = (g == null ? void 0 : g.nightFrom) ?? 19, U = (g == null ? void 0 : g.dayFrom) ?? 7, D = j > U ? f >= j || f < U : f >= j && f < U, v = b === "day" ? (g == null ? void 0 : g.day) || (g == null ? void 0 : g.night) : b === "night" || D ? (g == null ? void 0 : g.night) || (g == null ? void 0 : g.day) : (g == null ? void 0 : g.day) || (g == null ? void 0 : g.night);
  return v ? /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + u.name, children: [
    /* @__PURE__ */ s.jsxs("defs", { children: [
      /* @__PURE__ */ s.jsx("filter", { id: c + "-edgeblur", x: "-40", y: "-40", width: "560", height: "360", filterUnits: "userSpaceOnUse", children: /* @__PURE__ */ s.jsx("feGaussianBlur", { stdDeviation: "13" }) }),
      /* @__PURE__ */ s.jsx("mask", { id: c + "-mask", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "480", height: "280", children: /* @__PURE__ */ s.jsx("rect", { x: "17", y: "16", width: "446", height: "248", rx: "26", fill: "#ffffff", filter: "url(#" + c + "-edgeblur)" }) })
    ] }),
    /* @__PURE__ */ s.jsx("image", { href: v, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + c + "-mask)" })
  ] }) : /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 370 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + u.name, children: [
    /* @__PURE__ */ s.jsxs("defs", { children: [
      /* @__PURE__ */ s.jsxs("linearGradient", { id: c + "-wall", x1: "0", y1: "0", x2: ".35", y2: "1", children: [
        /* @__PURE__ */ s.jsx("stop", { stopColor: "#bb7762" }),
        /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#8c5148" })
      ] }),
      /* @__PURE__ */ s.jsxs("linearGradient", { id: c + "-roof", x1: "0", y1: "0", x2: ".45", y2: "1", children: [
        /* @__PURE__ */ s.jsx("stop", { stopColor: "#4a6474" }),
        /* @__PURE__ */ s.jsx("stop", { offset: ".62", stopColor: "#344c5c" }),
        /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#263c4b" })
      ] }),
      /* @__PURE__ */ s.jsxs("linearGradient", { id: c + "-ground", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ s.jsx("stop", { stopColor: "#253d48", stopOpacity: ".88" }),
        /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#1a303d", stopOpacity: ".2" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("path", { d: "M15 197L236 256L357 220L144 164Z", fill: "url(#" + c + "-ground)", stroke: "#3b5560", strokeWidth: ".8", opacity: ".75" }),
    /* @__PURE__ */ s.jsx("path", { d: "M39 218L239 267L351 226", fill: "none", stroke: "#85a6a4", strokeOpacity: ".12", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("path", { d: "M36 135L245 187L245 250L36 199Z", fill: "url(#" + c + "-wall)", stroke: "#d09b80", strokeWidth: "1.25" }),
    /* @__PURE__ */ s.jsx("path", { d: "M245 187L348 143L348 215L245 250Z", fill: "#9c6054", stroke: "#d09b80", strokeWidth: "1.25" }),
    Array.from({ length: 10 }, (L, Z) => /* @__PURE__ */ s.jsx("path", { d: `M36 ${142 + Z * 5.7}L245 ${194 + Z * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, Z)),
    Array.from({ length: 8 }, (L, Z) => /* @__PURE__ */ s.jsx("path", { d: `M245 ${191 + Z * 7.1}L348 ${147 + Z * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, Z)),
    /* @__PURE__ */ s.jsx("polygon", { points: "29,137 96,46 299,97 244,188", fill: "url(#" + c + "-roof)", stroke: "#8599a4", strokeWidth: "1.5", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("polygon", { points: "96,46 145,31 348,142 299,97", fill: "#344c59", stroke: "#6e8694", strokeWidth: "1.3", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M29 137L244 190", fill: "none", stroke: "#aec0c5", strokeOpacity: ".75", strokeWidth: "2.3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M96 46L299 97", fill: "none", stroke: "#acc0c6", strokeOpacity: ".7", strokeWidth: "1.4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M82 61L287 110M63 87L267 141M46 111L252 167", fill: "none", stroke: "#9eb0ba", strokeOpacity: ".17", strokeWidth: ".8" }),
    /* @__PURE__ */ s.jsx("path", { d: "M244 188L299 97L348 143L348 215L245 250Z", fill: "#a76858", fillOpacity: ".08", stroke: "#b78473", strokeWidth: ".8" }),
    /* @__PURE__ */ s.jsx("path", { d: "M245 188L299 97L348 143", stroke: "#aab9bc", strokeWidth: "2.1", fill: "none", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M251 187L299 107L344 146", stroke: "#283d4d", strokeWidth: "3.1", fill: "none", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M92 124L92 96L110 80L128 100L128 133Z", fill: "#324956", stroke: "#849ba2", strokeWidth: "1.1" }),
      /* @__PURE__ */ s.jsx("path", { d: "M86 99L109 76L132 96L127 101L109 84L92 105Z", fill: "#506c78", stroke: "#a8bbc0", strokeWidth: "1.1" }),
      /* @__PURE__ */ s.jsx(ml, { x: 98, y: 104, w: 13, h: 20 }),
      /* @__PURE__ */ s.jsx(ml, { x: 112, y: 108, w: 11, h: 19 })
    ] }),
    /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M179 145L179 111L201 96L222 119L222 156Z", fill: "#334a59", stroke: "#8da2aa", strokeWidth: "1.2" }),
      /* @__PURE__ */ s.jsx("path", { d: "M175 114L200 91L226 115L221 121L201 101L180 119Z", fill: "#576f79", stroke: "#a4b9bf", strokeWidth: "1.2" }),
      /* @__PURE__ */ s.jsx(ml, { x: 184, y: 120, w: 16, h: 22 }),
      /* @__PURE__ */ s.jsx(ml, { x: 202, y: 125, w: 14, h: 22 })
    ] }),
    /* @__PURE__ */ s.jsx("polygon", { points: "145,111 157,100 168,103 156,116", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ s.jsx("polygon", { points: "158,115 170,104 180,107 168,119", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ s.jsx(ml, { x: 54, y: 156, w: 21, h: 28 }),
    /* @__PURE__ */ s.jsx(ml, { x: 84, y: 164, w: 20, h: 28 }),
    /* @__PURE__ */ s.jsx(ml, { x: 132, y: 176, w: 21, h: 30 }),
    /* @__PURE__ */ s.jsx(ml, { x: 186, y: 189, w: 21, h: 30 }),
    /* @__PURE__ */ s.jsx("path", { d: "M159 182L175 187V232L159 228Z", fill: "#243845", stroke: "#dcab8b", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("path", { d: "M160 182Q168 178 175 187", stroke: "#d7a07b", strokeWidth: "1.3", fill: "none" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "171", cy: "209", r: "1.6", fill: "#eacb9b" }),
    /* @__PURE__ */ s.jsx(ml, { x: 260, y: 191, w: 20, h: 29, side: !0 }),
    /* @__PURE__ */ s.jsx(ml, { x: 310, y: 170, w: 18, h: 29, side: !0 }),
    /* @__PURE__ */ s.jsx(ml, { x: 292, y: 123, w: 12, h: 19, side: !0, lit: !1 }),
    /* @__PURE__ */ s.jsx("polygon", { points: "27,174 81,157 115,171 61,190", fill: "#537b85", fillOpacity: ".38", stroke: "#7e9ba2", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("path", { d: "M27 174V220M61 190V229M115 171V211", stroke: "#879a9d", strokeWidth: "2", opacity: ".85" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 168L81 183M63 162L99 176", stroke: "#a3bdbe", strokeOpacity: ".35" }),
    y.map((L) => /* @__PURE__ */ s.jsx(R0, { a: L }, L.id)),
    /* @__PURE__ */ s.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ s.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function pg({ type: u }) {
  return /* @__PURE__ */ s.jsx("g", { transform: "translate(0,-2)", children: /* @__PURE__ */ s.jsx(G0, { type: u }) });
}
function G0({ type: u }) {
  const h = "#b58068", y = "#8ba4b5", c = "#5c7484", f = /* @__PURE__ */ s.jsx(s.Fragment, { children: /* @__PURE__ */ s.jsx("ellipse", { cx: "71", cy: "107", rx: "44", ry: "7", fill: "#050d15", opacity: ".32" }) }), p = (g, b, j = !1) => /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: j ? "M38 31L60 18H107L86 31Z" : "M30 43L53 30H111L88 43Z", fill: "#a0b1b8", stroke: "#d2dcd9", strokeWidth: "1.1" }),
    /* @__PURE__ */ s.jsx("path", { d: j ? "M86 31L107 18V89L86 102Z" : "M88 43L111 30V93L88 106Z", fill: "#263a4a", stroke: "#637d8b", strokeWidth: "1.3" }),
    /* @__PURE__ */ s.jsx("path", { d: j ? "M38 31H86V102H38Z" : "M30 43H88V106H30Z", fill: g, stroke: y, strokeWidth: "1.6" }),
    /* @__PURE__ */ s.jsx("path", { d: j ? "M38 31V102H43V37L86 37V31Z" : "M30 43V106H35V49L88 49V43Z", fill: "#ffffff", opacity: ".075" }),
    /* @__PURE__ */ s.jsx("path", { d: j ? "M81 32H86V101H81Z" : "M83 44H88V105H83Z", fill: "#0b1d2b", opacity: ".21" }),
    /* @__PURE__ */ s.jsx("path", { d: j ? "M42 37H82" : "M35 48H83", stroke: "#e8f1e8", opacity: ".38", strokeWidth: "1.6" }),
    /* @__PURE__ */ s.jsx("path", { d: j ? "M38 102H86L107 89" : "M30 106H88L111 93", fill: "none", stroke: "#121e2a", strokeWidth: "2", opacity: ".57" }),
    b
  ] });
  if (u === "stromnetz") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M67 102L73 12L81 12L86 101L76 105Z", fill: "#536f7e", stroke: "#9bb5be", strokeWidth: "1.3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M73 12L77 10L84 13L81 15Z", fill: "#c6d3d4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M77 12L84 13L86 101L78 104Z", fill: "#263d4d", opacity: ".74" }),
    /* @__PURE__ */ s.jsx("path", { d: "M33 36L40 31L112 32L105 38Z", fill: "#bbc9c8", stroke: "#e1dfd1", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("path", { d: "M33 36L105 38V43L33 41Z", fill: "#627f8d", stroke: "#93abb5", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("path", { d: "M105 38L112 32V38L105 43Z", fill: "#344c5c" }),
    /* @__PURE__ */ s.jsx("path", { d: "M24 55L32 50L120 52L112 57Z", fill: "#9dadae", stroke: "#d4d9d5" }),
    /* @__PURE__ */ s.jsx("path", { d: "M24 55L112 57V63L24 61Z", fill: "#617989", stroke: "#8ba5b2" }),
    /* @__PURE__ */ s.jsx("path", { d: "M112 57L120 52V59L112 63Z", fill: "#344c5c" }),
    [37, 52, 93, 108].map((g, b) => /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: `M${g} ${b % 2 === 0 ? 36 : 55}v-9`, fill: "none", stroke: "#839baa", strokeWidth: "3", strokeLinecap: "round" }),
      /* @__PURE__ */ s.jsx("ellipse", { cx: g, cy: b % 2 === 0 ? 26 : 45, rx: "4", ry: "2.5", fill: "#d0dbd9", stroke: "#91aaa9", strokeWidth: ".8" }),
      /* @__PURE__ */ s.jsx("path", { d: `M${g} ${b % 2 === 0 ? 26 : 45}v-6`, stroke: "#b9d1d1", strokeWidth: "2" })
    ] }, b)),
    /* @__PURE__ */ s.jsx("path", { d: "M8 28Q23 27 37 26M108 26Q123 28 138 23M4 48Q18 47 28 45M117 45Q127 44 140 43", fill: "none", stroke: "#7696a5", strokeWidth: "1.5", opacity: ".8" }),
    /* @__PURE__ */ s.jsx("path", { d: "M71 42L84 67M84 42L69 67", stroke: "#cad6d8", strokeWidth: "2", opacity: ".54" })
  ] });
  if (u === "pv_anlage" || u === "solarthermie") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M36 94V75M105 85V68M69 94V81", stroke: c, strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M22 62L90 32L119 62L51 94Z", fill: "#162a3b", stroke: "#91b4ca", strokeWidth: "2.2" }),
    /* @__PURE__ */ s.jsx("path", { d: "M25 61L90 34L116 62L51 90Z", fill: u === "solarthermie" ? "#386977" : "#24475e" }),
    /* @__PURE__ */ s.jsx("path", { d: "M47 52L74 79M69 43L96 71M91 35L114 61M31 70L100 41M41 83L110 52", stroke: "#a0bed1", strokeWidth: "1", opacity: ".85" }),
    /* @__PURE__ */ s.jsx("path", { d: "M27 61L89 36", stroke: "#c3d5d9", strokeWidth: "1.3" })
  ] });
  if (u === "windkraftanlage") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M66 98L71 32H81L85 98Z", fill: "#788e9d", stroke: "#d3dfe2", strokeWidth: "1.6" }),
    /* @__PURE__ */ s.jsx("path", { d: "M76 37L89 37L92 43H77Z", fill: "#bed0d4", stroke: "#6b8795" }),
    /* @__PURE__ */ s.jsxs("g", { transform: "translate(78 39)", fill: "#b9c9cf", stroke: "#728b9a", strokeWidth: "1", children: [
      /* @__PURE__ */ s.jsx("path", { d: "M-3 -5L-9 -34Q-3 -44 3 -32L3 0Z" }),
      /* @__PURE__ */ s.jsx("path", { d: "M4 -2L32 10Q38 22 24 16L0 5Z" }),
      /* @__PURE__ */ s.jsx("path", { d: "M0 5L-26 24Q-40 20 -29 10L0 -3Z" }),
      /* @__PURE__ */ s.jsx("circle", { r: "5", fill: "#dbe5e8" })
    ] })
  ] });
  if (u === "wasserkraftanlage") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M16 79L54 61L111 85L72 104Z", fill: "#275b76", stroke: "#6c9aaf" }),
    /* @__PURE__ */ s.jsx("path", { d: "M29 51L53 40L70 48L47 62Z", fill: "#93a7ae" }),
    /* @__PURE__ */ s.jsx("path", { d: "M29 51L47 62V88L29 78Z", fill: "#466479", stroke: "#a3b8c2" }),
    /* @__PURE__ */ s.jsx("path", { d: "M47 62L70 48V74L47 88Z", fill: "#253e52", stroke: "#768c9e" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "87", cy: "69", r: "22", fill: "#3c596a", stroke: "#acbdc4", strokeWidth: "3" }),
    Array.from({ length: 8 }, (g, b) => /* @__PURE__ */ s.jsx("path", { d: "M87 61L93 44L101 50L92 68Z", fill: "#a2c2cb", stroke: "#446679", strokeWidth: ".8", transform: `rotate(${b * 45} 87 69)` }, b)),
    /* @__PURE__ */ s.jsx("circle", { cx: "87", cy: "69", r: "7", fill: "#d2e0e0" }),
    /* @__PURE__ */ s.jsx("path", { d: "M25 92Q68 77 119 95", stroke: "#4ab7d0", strokeWidth: "2", fill: "none", opacity: ".55" })
  ] });
  if (u === "wassertank") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M32 36Q32 29 72 29Q111 29 111 36V88Q111 103 72 104Q32 104 32 88Z", fill: "#345b6c", stroke: "#a3bbc4", strokeWidth: "1.8" }),
    /* @__PURE__ */ s.jsx("path", { d: "M37 40Q72 53 106 40V86Q103 99 72 100Q40 100 37 86Z", fill: "#568b96", opacity: ".35" }),
    /* @__PURE__ */ s.jsx("path", { d: "M37 68Q72 79 106 68V88Q103 99 72 100Q40 99 37 88Z", fill: "#2c90aa", fillOpacity: ".65" }),
    /* @__PURE__ */ s.jsx("path", { d: "M37 68Q72 80 106 68", fill: "none", stroke: "#9cdef0", strokeWidth: "1.7" }),
    [49, 61, 73, 86].map((g) => /* @__PURE__ */ s.jsx("path", { d: `M34 ${g}Q72 ${g + 13} 109 ${g}`, fill: "none", stroke: "#afc7c9", strokeOpacity: ".36", strokeWidth: "1.8" }, g)),
    /* @__PURE__ */ s.jsx("path", { d: "M47 48V87", stroke: "#d4e4e0", opacity: ".3", strokeWidth: "5" }),
    /* @__PURE__ */ s.jsx("path", { d: "M98 46V91", stroke: "#182d42", opacity: ".25", strokeWidth: "5" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "72", cy: "35", rx: "40", ry: "12", fill: "#8aa7ae", stroke: "#d0dedb", strokeWidth: "1.9" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "72", cy: "34", rx: "32", ry: "8", fill: "#334e60", stroke: "#c3d6d5", strokeWidth: "1" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "72", cy: "34", rx: "19", ry: "5", fill: "#223b4b", stroke: "#a1b9c3", strokeWidth: ".9" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "72", cy: "34", rx: "9", ry: "2.7", fill: "#648b98" }),
    /* @__PURE__ */ s.jsx("path", { d: "M103 73H118V90H130", fill: "none", stroke: "#9ab6c2", strokeWidth: "6", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M105 71H118V90H130", fill: "none", stroke: "#d6e5df", strokeOpacity: ".32", strokeWidth: "2.2" }),
    /* @__PURE__ */ s.jsx("rect", { x: "57", y: "47", width: "30", height: "29", rx: "3", fill: "#1d3d50", fillOpacity: ".71", stroke: "#a0bcc2" }),
    /* @__PURE__ */ s.jsx("path", { d: "M64 68V53L72 61L78 52L82 59V69Z", fill: "#7bd5e6" })
  ] });
  if (u === "waermepumpe") return p("#7d949e", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "36", y: "49", width: "45", height: "49", rx: "3", fill: "#354d5e", stroke: "#a1bbc4", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "58", cy: "72", r: "19", fill: "#172f40", stroke: "#a4bdc4", strokeWidth: "2.5" }),
    Array.from({ length: 5 }, (g, b) => /* @__PURE__ */ s.jsx("path", { d: "M58 67Q66 49 73 60L60 75Z", fill: "#91afbb", transform: `rotate(${b * 72} 58 72)` }, b)),
    /* @__PURE__ */ s.jsx("circle", { cx: "58", cy: "72", r: "4", fill: "#d2e1e3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M94 61L103 57M94 67L103 63M94 73L103 69", stroke: "#718e9d" })
  ] }));
  if (u === "batteriespeicher") return p("#536b79", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "39", y: "51", width: "39", height: "43", rx: "4", fill: "#243f4e", stroke: "#8aa7b0", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 79V64H72V79Z", fill: "#68b49f", fillOpacity: ".22", stroke: "#79cbbb" }),
    /* @__PURE__ */ s.jsx("path", { d: "M49 73H65M59 68L65 73L59 78", stroke: "#9ee6bf", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "79", cy: "95", r: "3", fill: "#8cdbc0" })
  ] }), !0);
  if (u === "wechselrichter") return p("#647f89", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "38", y: "51", width: "42", height: "30", rx: "3", fill: "#1e3949", stroke: "#8da9b3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M42 70C49 56 56 80 63 68S75 62 77 66", fill: "none", stroke: "#78d8bf", strokeWidth: "2.6" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "54", cy: "91", r: "3", fill: "#83d3b3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M68 90H78", stroke: "#b0c5ca" })
  ] }));
  if (u === "stromzaehler") return p("#6a8191", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "41", y: "48", width: "36", height: "43", rx: "3", fill: "#253c4c", stroke: "#a2b9c3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "45", y: "54", width: "28", height: "16", rx: "2", fill: "#85b5b4", opacity: ".8" }),
    /* @__PURE__ */ s.jsx("text", { x: "59", y: "65", fontSize: "8", textAnchor: "middle", fill: "#142e3a", fontWeight: "700", children: "kWh" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "49", cy: "82", r: "3", fill: "#9ad7c0" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "69", cy: "82", r: "3", fill: "#a2b7c8" })
  ] }));
  if (u === "wallbox") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M48 33L61 24L91 24L79 33Z", fill: "#91a8b1" }),
    /* @__PURE__ */ s.jsx("path", { d: "M79 33L91 24V91L79 100Z", fill: "#263f51" }),
    /* @__PURE__ */ s.jsx("rect", { x: "48", y: "33", width: "31", height: "67", rx: "5", fill: "#54707e", stroke: "#9ebbc3", strokeWidth: "1.4" }),
    /* @__PURE__ */ s.jsx("rect", { x: "54", y: "43", width: "19", height: "25", rx: "4", fill: "#263d4c" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "64", cy: "53", r: "7", fill: "#76c4aa", opacity: ".85" }),
    /* @__PURE__ */ s.jsx("path", { d: "M81 63Q103 61 95 92L103 96", stroke: "#25343c", strokeWidth: "4", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M60 81H68", stroke: "#cee1d6", strokeWidth: "2" })
  ] });
  if (u === "verbraucher") return p("#516c7d", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "38", y: "53", width: "41", height: "31", rx: "3", fill: "#2e4657", stroke: "#9fbdc4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 74L53 62L62 71L71 59", stroke: "#f3c58b", strokeWidth: "2.5", fill: "none" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 90H75", stroke: "#c3d4d7", opacity: ".6" })
  ] }));
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(u)) {
    const g = u === "pelletheizung" ? "#eac07e" : u === "holzvergaser" ? "#efa46e" : u === "gasheizung" ? "#89cde4" : "#e7b37b";
    return p("#566e7b", /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("rect", { x: "36", y: "53", width: "36", height: "43", rx: "3", fill: "#25394b", stroke: "#9eb4bd", strokeWidth: "1.4" }),
      /* @__PURE__ */ s.jsx("path", { d: "M54 91Q36 78 52 62Q49 75 60 72Q73 83 54 91Z", fill: g }),
      /* @__PURE__ */ s.jsx("path", { d: "M74 60H85M74 68H85M74 76H85", stroke: "#8ca4b0", strokeWidth: "2" }),
      /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "92", r: "3", fill: "#83cfae" }),
      u === "pelletheizung" && /* @__PURE__ */ s.jsx("path", { d: "M92 26V9H102V31", stroke: "#7c909c", strokeWidth: "4", fill: "none" })
    ] }));
  }
  return u === "heizstab" ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M42 69L64 56L94 72L72 84Z", fill: "#516879" }),
    /* @__PURE__ */ s.jsx("path", { d: "M48 56V88M61 49V81M74 54V87", stroke: "#b2c9ca", strokeWidth: "6", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 58L57 49L79 60L67 70Z", fill: "#dbb58a", stroke: "#e5cda9" }),
    /* @__PURE__ */ s.jsx("path", { d: "M48 77L71 89", stroke: "#ebbf8a", strokeWidth: "3" })
  ] }) : u === "pumpe" ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M24 64H52V79H24M89 64H116V79H89", fill: "#668ba0", stroke: "#a9c1cb", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("path", { d: "M46 63L56 52H82L93 63V83L81 96H55L46 83Z", fill: "#3f6977", stroke: "#a5bec7", strokeWidth: "1.8" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "67", cy: "74", r: "23", fill: "#254353", stroke: "#90b5c5", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "67", cy: "74", r: "16", fill: "#416d7b" }),
    /* @__PURE__ */ s.jsx("path", { d: "M61 64L79 74L61 84Z", fill: "#d3e2e3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M53 54L62 46H81L75 53", fill: "#a2bac5", stroke: "#d5ddde" })
  ] }) : ["mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(u) ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M17 72H116", stroke: "#607f90", strokeWidth: "13" }),
    /* @__PURE__ */ s.jsx("path", { d: "M17 69H116", stroke: "#b1c6cd", strokeWidth: "4", opacity: ".8" }),
    u === "t_stueck" ? /* @__PURE__ */ s.jsx("path", { d: "M67 70V39", stroke: "#94afbb", strokeWidth: "13" }) : u === "waermemengenzaehler" ? /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M49 61L63 47H93L79 61V91L49 91Z", fill: "#486577", stroke: "#a2bbc3" }),
      /* @__PURE__ */ s.jsx("rect", { x: "55", y: "63", width: "18", height: "13", rx: "2", fill: "#7cc6bc" }),
      /* @__PURE__ */ s.jsx("text", { x: "64", y: "73", fontSize: "6", textAnchor: "middle", fill: "#173340", children: "m³" })
    ] }) : /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M49 60L67 47L85 60V83L67 97L49 83Z", fill: "#526f7b", stroke: "#a9c2c7", strokeWidth: "2" }),
      /* @__PURE__ */ s.jsx("path", { d: u === "mischventil" ? "M59 62L76 81M76 62L59 81" : "M58 72H77", stroke: "#d7e2e1", strokeWidth: "4" }),
      /* @__PURE__ */ s.jsx("path", { d: "M67 49V31", stroke: "#9bb6c0", strokeWidth: "6" }),
      /* @__PURE__ */ s.jsx("path", { d: "M52 31H82", stroke: "#b3cbd0", strokeWidth: "5", strokeLinecap: "round" })
    ] })
  ] }) : u === "waermetauscher" ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M34 56L57 42H107L84 56Z", fill: "#9bb0b8" }),
    /* @__PURE__ */ s.jsx("path", { d: "M84 56L107 42V93L84 105Z", fill: "#29465a" }),
    Array.from({ length: 7 }, (g, b) => /* @__PURE__ */ s.jsx("path", { d: `M${35 + b * 7} 58v45l5 -3V55`, fill: "#537b8c", stroke: "#c4d0d1", strokeWidth: "1.4" }, b)),
    /* @__PURE__ */ s.jsx("path", { d: "M16 71H36M97 86H122", stroke: "#e9a381", strokeWidth: "5" })
  ] }) : u === "heizkreis" ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M27 71L72 49L112 70L68 94Z", fill: "#3b596c", stroke: "#8ca7b4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M36 68L72 53L104 70L68 87Z", fill: "none", stroke: "#e9a17f", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M37 68L69 80L90 71L60 60L47 64L77 75", stroke: "#f1c098", fill: "none", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "32", cy: "68", r: "4", fill: "#e69a72" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "105", cy: "71", r: "4", fill: "#77bce7" })
  ] }) : u === "temperatursensor" || u === "messwertanzeige" || u === "statusanzeige" || u === "diagramm" || u === "textfeld" ? p("#4c6676", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "38", y: "51", width: "41", height: "37", rx: "5", fill: "#233d4d", stroke: "#a3bcc3" }),
    u === "diagramm" ? /* @__PURE__ */ s.jsx("path", { d: "M44 76L50 71L57 78L66 59L74 65", stroke: "#7ed8be", strokeWidth: "2.6", fill: "none" }) : u === "textfeld" ? /* @__PURE__ */ s.jsx("path", { d: "M45 60H72M45 67H65M45 74H70", stroke: "#c9d6d8", strokeWidth: "2.4" }) : u === "statusanzeige" ? /* @__PURE__ */ s.jsx("circle", { cx: "58", cy: "68", r: "8", fill: "#7acdab" }) : u === "temperatursensor" ? /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M57 58V75", stroke: "#dbad8c", strokeWidth: "6", strokeLinecap: "round" }),
      /* @__PURE__ */ s.jsx("circle", { cx: "57", cy: "77", r: "6", fill: "#eca276" })
    ] }) : /* @__PURE__ */ s.jsx("text", { x: "58", y: "76", fontSize: "13", textAnchor: "middle", fill: "#9be5ca", fontWeight: "700", children: "42" })
  ] })) : p("#556d7b", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "59", cy: "73", r: "17", fill: "#2f5468", stroke: "#a4c4ca" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "59", cy: "73", r: "6", fill: h })
  ] }));
}
function Cu({ device: u }) {
  const { width: h, height: y, type: c } = u;
  return c === "wohnhaus" ? /* @__PURE__ */ s.jsx(B0, { device: u }) : c === "gebaude" ? /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "2", y: "2", width: h - 4, height: y - 4, rx: "13", fill: "#294158", fillOpacity: ".08", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
    /* @__PURE__ */ s.jsx("text", { x: "24", y: "38", fontSize: "16", fontWeight: "700", fill: "#dce8f2", children: u.name }),
    /* @__PURE__ */ s.jsx("text", { x: "24", y: "58", fontSize: "11", fill: "#a2b9c9", children: "Gruppe · Container" })
  ] }) : c === "schichtspeicher" || c === "warmwasserspeicher" ? null : /* @__PURE__ */ s.jsx(pg, { type: c });
}
function gg({ width: u, height: h, style: y = "free" }) {
  if (y === "free") return null;
  if (y === "frame") return /* @__PURE__ */ s.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "1", y: "1", width: u - 2, height: h - 2, rx: "15", fill: "#192839", fillOpacity: ".87", stroke: "#718a9f", strokeOpacity: ".6", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "6", y: "6", width: u - 12, height: h - 12, rx: "11", fill: "none", stroke: "#d7eff3", strokeOpacity: ".065" }),
    /* @__PURE__ */ s.jsx("path", { d: `M18 7H${Math.max(18, u - 19)}`, stroke: "#bce0e7", strokeOpacity: ".2", strokeWidth: "1.2", strokeLinecap: "round" })
  ] });
  const c = Math.max(48, h - 21), f = 10, p = Math.max(35, u - 10), g = u / 2, b = Math.max(11, Math.min(23, u * 0.15));
  return /* @__PURE__ */ s.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: g, cy: c + b * 0.45, rx: u * 0.43, ry: b * 0.72, fill: "#07101b", opacity: ".3" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${f} ${c}L${g} ${c - b * 0.66}L${p} ${c}L${g} ${c + b * 0.62}Z`, fill: "#294458", stroke: "#688799", strokeWidth: "1.3" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${f} ${c}L${g} ${c + b * 0.62}L${g} ${c + b * 0.94}L${f} ${c + b * 0.31}Z`, fill: "#203443", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${g} ${c + b * 0.62}L${p} ${c}L${p} ${c + b * 0.31}L${g} ${c + b * 0.94}Z`, fill: "#172c3c", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${f + 8} ${c - 2}L${g} ${c - b * 0.66 + 7}L${p - 8} ${c - 2}`, stroke: "#87c3c0", strokeOpacity: ".3", strokeWidth: "1.2", fill: "none" })
  ] });
}
function V0(u, h = 34) {
  const y = u.trim().split(/\s+/).filter(Boolean), c = [];
  let f = "";
  for (const p of y)
    if (f && f.length + p.length + 1 > h && (c.push(f), f = ""), f += (f ? " " : "") + p, c.length >= 5) break;
  return f && c.length < 5 && c.push(f), c;
}
function Y0({ device: u, hass: h }) {
  const [y, c] = Ne.useState([]), f = h == null ? void 0 : h.callApi;
  Ne.useEffect(() => {
    if (u.type !== "diagramm" || !u.entityId || !f) {
      c([]);
      return;
    }
    let v = !0;
    const L = new Date(Date.now() - 24 * 36e5).toISOString();
    return f("GET", "history/period/" + encodeURIComponent(L) + "?filter_entity_id=" + encodeURIComponent(u.entityId) + "&minimal_response&no_attributes").then((Z) => {
      if (!v) return;
      const ue = (Z[0] || []).map((J) => Number(J.state)).filter(Number.isFinite), ce = Math.max(1, Math.ceil(ue.length / 90));
      c(ue.filter((J, re) => re % ce === 0 || re === ue.length - 1));
    }).catch(() => {
      v && c([]);
    }), () => {
      v = !1;
    };
  }, [f, u.entityId, u.type]);
  const p = Math.max(80, u.width), g = Math.max(85, u.height - 27), b = u.entityId ? ln(h, u.entityId) : "–", j = u.name.length > 42 ? u.name.slice(0, 40) + "…" : u.name;
  let U = "";
  if (y.length > 1) {
    let v = Math.min(...y), L = Math.max(...y);
    v === L && (v -= 1, L += 1), U = y.map((Z, ue) => [15 + ue / (y.length - 1) * (p - 30), g - 19 - (Z - v) / (L - v) * (g - 83)].map((ce) => ce.toFixed(1)).join(",")).join(" ");
  }
  const D = V0(u.textContent || "Hier kannst du eigenen Text und Hinweise hinterlegen.", Math.max(18, Math.floor(p / 7.1)));
  return /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "2", y: "2", width: p - 4, height: g - 4, rx: "13", fill: "#192d3e", fillOpacity: ".76", stroke: "#91bfc1", strokeOpacity: ".35", strokeWidth: "1.3" }),
    /* @__PURE__ */ s.jsx("path", { d: `M18 7H${Math.max(18, p - 19)}`, stroke: "#fff", strokeWidth: "1.3", opacity: ".14", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("text", { x: "17", y: "27", fill: "#e1eff4", fontSize: "13", fontWeight: "680", children: j }),
    u.type === "diagramm" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("text", { x: "17", y: "52", fill: "#a5e5d7", fontSize: "15", fontWeight: "720", children: b }),
      U ? /* @__PURE__ */ s.jsx("polyline", { points: U, fill: "none", stroke: "#86d9c9", strokeWidth: "2.6", strokeLinejoin: "round", strokeLinecap: "round" }) : /* @__PURE__ */ s.jsxs("g", { children: [
        /* @__PURE__ */ s.jsx("path", { d: `M15 ${g - 19}L${p - 15} ${g - 19}`, fill: "none", stroke: "#68849b", strokeOpacity: ".5", strokeDasharray: "4 5" }),
        /* @__PURE__ */ s.jsx("text", { x: p / 2, y: g - 30, fill: "#89a8b7", fontSize: "10", textAnchor: "middle", children: u.entityId ? "Warte auf Verlaufsdaten" : "Sensor auswählen" })
      ] }),
      /* @__PURE__ */ s.jsx("text", { x: p - 14, y: g - 7, fill: "#789aaa", fontSize: "9.5", textAnchor: "end", children: "24 STUNDEN" })
    ] }) : /* @__PURE__ */ s.jsx("g", { children: D.map((v, L) => /* @__PURE__ */ s.jsx("text", { x: "17", y: 55 + L * 17, fill: "#b9d1da", fontSize: "12", children: v }, L)) })
  ] });
}
function Z0({ addon: u }) {
  const h = "#8fa9b3", y = "#253b4c", c = "#637d89", f = "#91adaf";
  return u.kind === "grid" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": u.label, children: [
    /* @__PURE__ */ s.jsx("path", { d: "M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12", fill: "none", stroke: "#90a5b5", strokeWidth: "2.2", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13", stroke: "#9bb6c0", strokeWidth: "1.5", fill: "none" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "0", cy: "-29", r: "2", fill: "#a2c9c4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-11 19H11", stroke: "#bdd0cd", strokeOpacity: ".45", strokeWidth: "2" })
  ] }) : u.kind === "wallbox" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": u.label, children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "12", rx: "14", ry: "4", fill: "#080d18", fillOpacity: ".42" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-8 -22L7 -22L11 -17V11L-8 9Z", fill: y, stroke: h, strokeWidth: "1.7", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M7 -22L11 -17V11L7 9Z", fill: c }),
    /* @__PURE__ */ s.jsx("rect", { x: "-5", y: "-17", width: "11", height: "13", rx: "3", fill: "#344e59", stroke: "#718a91", strokeWidth: ".7" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "0", cy: "-11", r: "3", fill: "#77d3b3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M10 -4Q21 2 14 12", fill: "none", stroke: "#263b46", strokeWidth: "2.3", strokeLinecap: "round" })
  ] }) : u.kind === "klima" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": u.label, children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "14", rx: "24", ry: "5", fill: "#080d18", opacity: ".34" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-23 -17L-15 -22L22 -22L14 -17Z", fill: f }),
    /* @__PURE__ */ s.jsx("path", { d: "M14 -17L22 -22V13L14 17Z", fill: "#4d6671" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-23", y: "-17", width: "37", height: "34", rx: "3", fill: c, stroke: "#b1c2c4", strokeWidth: "1.4" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "-4", cy: "0", r: "14", fill: "#263e4d", stroke: "#96a9b0", strokeWidth: "2.7" }),
    Array.from({ length: 5 }, (p, g) => /* @__PURE__ */ s.jsx("path", { d: "M-4 -1Q3 -15 5 -6L-2 2Z", fill: "#8ca7b1", transform: `rotate(${g * 72} -4 0)` }, g)),
    /* @__PURE__ */ s.jsx("circle", { cx: "-4", cy: "0", r: "3", fill: "#c6d8d8" })
  ] }) : u.kind === "batterie" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": u.label, children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "19", rx: "17", ry: "5", fill: "#080d18", opacity: ".37" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-14 -24L-7 -29H15L9 -24Z", fill: "#6c8c96" }),
    /* @__PURE__ */ s.jsx("path", { d: "M9 -24L15 -29V17L9 20Z", fill: "#3c5968" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-14", y: "-24", width: "23", height: "44", rx: "3", fill: "#405e6a", stroke: "#9db2b6", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-8", y: "-16", width: "11", height: "23", rx: "2", fill: "#182c3a", stroke: "#648f93" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-5", y: "-12", width: "5", height: "13", rx: "1", fill: "#77c5a6" })
  ] }) : u.kind === "speicher" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": u.label, children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "18", rx: "15", ry: "5", fill: "#080d18", opacity: ".36" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-14", y: "-24", width: "28", height: "42", rx: "9", fill: "#667d87", stroke: "#a9c1c5", strokeWidth: "1.8" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-10", y: "-21", width: "20", height: "37", rx: "7", fill: "#966954", opacity: ".8" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "-23", rx: "13", ry: "4", fill: "#8ba5ae", stroke: "#b4c6c7", strokeWidth: ".7" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-10 -2H10", stroke: "#e0b398", strokeOpacity: ".5", strokeWidth: "1.5" })
  ] }) : /* @__PURE__ */ s.jsxs("g", { "aria-label": u.label, children: [
    /* @__PURE__ */ s.jsx("path", { d: "M-14 -19L14 -19L21 8L-7 8Z", fill: "#284c66", stroke: "#83a6bb", strokeWidth: "1.4" }),
    Array.from({ length: 3 }, (p, g) => /* @__PURE__ */ s.jsx("path", { d: `M${-6 + g * 8} -18L${1 + g * 8} 7`, stroke: "#7194a6", strokeWidth: ".65" }, g))
  ] });
}
const q0 = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], Q0 = ["Schichtspeicher", "Warmwasserspeicher", "Wassertank", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], X0 = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], K0 = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], J0 = (u) => u.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), Kl = [
  ["heat", q0],
  ["hydraulic", Q0],
  ["electric", X0],
  ["general", K0]
].flatMap(([u, h]) => h.map((y) => ({
  id: y === "Gruppe" ? "gebaude" : J0(y),
  label: y,
  kind: u,
  inPort: u === "heat" || u === "hydraulic" ? "thermal" : u === "electric" ? "electric" : void 0,
  outPort: u === "heat" || u === "hydraulic" ? "thermal" : u === "electric" ? "electric" : void 0
}))), mg = { version: 1, name: "Meine Energieanlage", devices: [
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
function W0(u) {
  if (!u || typeof u != "object") throw Error("Ungültiges Objekt");
  const h = u;
  if (h.version !== 1 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.pipes) || h.devices.length > 1e3 || h.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const y = /* @__PURE__ */ new Set();
  for (const c of h.devices) {
    if (!c || typeof c.id != "string" || y.has(c.id) || !Kl.some((f) => f.id === c.type) || typeof c.name != "string" || typeof c.x != "number" || typeof c.y != "number" || !Number.isFinite(c.x) || !Number.isFinite(c.y)) throw Error("Ungültiges Gerät");
    y.add(c.id);
  }
  for (const c of h.pipes) if (!c || !y.has(c.source) || !y.has(c.target) || c.source === c.target || !["thermal", "electric"].includes(c.kind) || c.lineType !== void 0 && !["supply", "return", "electric"].includes(c.lineType) || c.bendX !== void 0 && (!Number.isFinite(c.bendX) || typeof c.bendX != "number")) throw Error("Ungültige Leitung");
  return h;
}
const wc = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function I0(u) {
  if (u === "wohnhaus") return [
    { id: "grid", label: "Hausstrom", medium: "electric", role: "neutral", side: "left", height: 52 },
    { id: "pv", label: "PV / Einspeisung", medium: "electric", role: "neutral", side: "top", height: 58 },
    { id: "wallbox", label: "Wallbox", medium: "electric", role: "neutral", side: "right", height: 73 },
    { id: "heat", label: "Heizkreis", medium: "thermal", role: "neutral", side: "bottom", height: 42 }
  ];
  const h = Kl.find((f) => f.id === u);
  if (!h) return [];
  const y = h.kind === "electric", c = h.kind === "heat" || h.kind === "hydraulic";
  return y ? [
    { id: "electric_in", label: "Eingang", medium: "electric", role: "neutral", side: "left", height: 50 },
    { id: "electric_out", label: "Ausgang", medium: "electric", role: "neutral", side: "right", height: 50 }
  ] : c ? u === "wassertank" ? [
    { id: "water_in", label: "Zulauf", medium: "thermal", role: "neutral", side: "top", height: 35 },
    { id: "water_out", label: "Entnahme", medium: "thermal", role: "neutral", side: "right", height: 78 }
  ] : u === "schichtspeicher" || u === "warmwasserspeicher" ? [
    { id: "left_top", label: "Anschluss oben links", medium: "thermal", role: "supply", side: "left", height: 18 },
    { id: "left_bottom", label: "Anschluss unten links", medium: "thermal", role: "return", side: "left", height: 84 },
    { id: "right_top", label: "Anschluss oben rechts", medium: "thermal", role: "supply", side: "right", height: 18 },
    { id: "right_bottom", label: "Anschluss unten rechts", medium: "thermal", role: "return", side: "right", height: 84 }
  ] : [
    { id: "supply", label: "Vorlauf", medium: "thermal", role: "supply", side: "right", height: 25 },
    { id: "return", label: "Rücklauf", medium: "thermal", role: "return", side: "left", height: 76 }
  ] : [];
}
function xg(u, h = 120, y = 100, c) {
  const f = Kl.find((U) => U.id === u);
  if (!f) throw Error("Unbekannter Komponententyp");
  const p = u === "schichtspeicher" || u === "warmwasserspeicher", g = u === "wassertank", b = u === "gebaude", j = u === "wohnhaus";
  return {
    id: wc(),
    type: u,
    name: c || f.label,
    x: h,
    y,
    width: j ? 700 : b ? 360 : p ? 118 : g ? 144 : u === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(u) ? 106 : 140,
    height: j ? 475 : b ? 290 : p ? 190 : g ? 152 : u === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(u) ? 77 : 130,
    ports: I0(u),
    temperatures: p ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    visualStyle: "free",
    visualOpacity: 1,
    visualShadow: !0,
    sensorScale: 1,
    houseAddons: j ? [] : void 0,
    houseImages: j ? { mode: "auto", nightFrom: 19, dayFrom: 7 } : void 0,
    volumeLiters: p ? 1e3 : g ? 3e3 : void 0
  };
}
function Ou(u, h, y) {
  var c;
  return (c = u.devices.find((f) => f.id === h)) == null ? void 0 : c.ports.find((f) => f.id === y);
}
function nn(u, h) {
  const y = Math.max(0, Math.min(100, h.height)) / 100;
  return h.x !== void 0 && h.y !== void 0 ? { x: u.x + u.width * h.x / 100, y: u.y + u.height * h.y / 100 } : h.side === "top" ? { x: u.x + u.width * y, y: u.y } : h.side === "bottom" ? { x: u.x + u.width * y, y: u.y + u.height } : { x: u.x + (h.side === "left" ? 0 : u.width), y: u.y + u.height * y };
}
function bg(u, h) {
  return u.medium !== h.medium ? !1 : u.medium === "thermal" ? u.role === "neutral" || h.role === "neutral" ? !0 : u.role === h.role : !0;
}
function eg(u, h, y, c, f) {
  if (h === c) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const p = Ou(u, h, y), g = Ou(u, c, f);
  if (!p || !g || !bg(p, g)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const b = u.devices.find((L) => L.id === h), j = u.devices.find((L) => L.id === c), U = nn(b, p), D = nn(j, g), v = (U.x + D.x) / 2;
  return {
    id: wc(),
    fromId: h,
    fromPort: y,
    toId: c,
    toPort: f,
    medium: p.medium,
    role: p.medium === "electric" ? "neutral" : p.role === "neutral" ? g.role : p.role,
    width: 4,
    waypoints: [{ x: v, y: U.y }, { x: v, y: D.y }],
    sensors: []
  };
}
function $0(u) {
  return { ...u, sensors: [...u.sensors, { id: wc(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function F0(u) {
  const h = u.devices.map((f) => {
    var g;
    const p = xg(f.type, f.x, f.y, f.name);
    return p.id = f.id, p.entityId = (g = f.bindings) == null ? void 0 : g.primary, f.id === "central" && (p.volumeLiters = 1500), (f.id === "house" || f.id === "eduard") && (p.volumeLiters = 1e3), p;
  }), y = { schema: 2, name: u.name, devices: h, lines: [] }, c = (f) => h.find((p) => p.id === f);
  for (const f of u.pipes) {
    const p = c(f.source), g = c(f.target);
    if (!p || !g) continue;
    const b = f.kind === "electric" ? "electric" : "thermal", j = p.ports.find((v) => v.medium === b && v.role !== "return" && v.side === "right") || p.ports.find((v) => v.medium === b && v.role !== "return") || p.ports[0], U = g.ports.find((v) => v.medium === b && v.role === (j == null ? void 0 : j.role) && v.side === "left") || g.ports.find((v) => v.medium === b && v.role === (j == null ? void 0 : j.role)) || g.ports.find((v) => v.medium === b) || g.ports[0];
    if (!j || !U) continue;
    const D = {
      id: f.id,
      fromId: p.id,
      fromPort: j.id,
      toId: g.id,
      toPort: U.id,
      medium: b,
      role: b === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    y.lines.push(D);
  }
  return y;
}
const yc = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, We = (u) => typeof u == "number" && Number.isFinite(u);
function $a(u) {
  if (!u || typeof u != "object") throw Error("Ungültige Anlagenkonfiguration");
  const h = u;
  if (h.schema !== 2 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.lines) || h.devices.length > 400 || h.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const y = /* @__PURE__ */ new Set();
  for (const f of h.devices) {
    if (!f || typeof f.id != "string" || y.has(f.id) || !Kl.some((b) => b.id === f.type) || typeof f.name != "string" || !We(f.x) || !We(f.y) || !We(f.width) || !We(f.height) || f.width < 60 || f.height < 60 || f.width > 1e3 || f.height > 1e3 || !Array.isArray(f.ports) || !Array.isArray(f.temperatures) || f.ports.length > 30 || f.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (y.add(f.id), f.parentId !== void 0 && typeof f.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (f.views !== void 0 && (!Array.isArray(f.views) || f.views.some((b) => !["overview", "electric", "heat"].includes(b)))) throw Error("Ungültige Seitenzuordnung");
    if (f.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(f.display)) throw Error("Ungültige Sensor-Darstellung");
    if (f.showStatus !== void 0 && typeof f.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (f.sensorScale !== void 0 && (!We(f.sensorScale) || f.sensorScale < 0.3 || f.sensorScale > 3)) throw Error("Ungültige Sensorgröße");
    if (f.textContent !== void 0 && (typeof f.textContent != "string" || f.textContent.length > 1e3)) throw Error("Ungültiger Textfeldinhalt");
    if (f.artImage !== void 0 && (!/^data:image\/(?:png|webp|jpeg);base64,/.test(f.artImage) || f.artImage.length > 18e5))
      throw Error("Ungültige Objektgrafik");
    if (f.visualStyle !== void 0 && !["free", "platform", "frame"].includes(f.visualStyle)) throw Error("Ungültiger Objektrahmen");
    if (f.visualOpacity !== void 0 && (!We(f.visualOpacity) || f.visualOpacity < 0.1 || f.visualOpacity > 1)) throw Error("Ungültige Transparenz");
    if (f.visualShadow !== void 0 && typeof f.visualShadow != "boolean") throw Error("Ungültiger Schatten");
    if (f.houseImages !== void 0) {
      const b = f.houseImages;
      if (f.type !== "wohnhaus" || typeof b != "object" || b === null || b.day !== void 0 && (typeof b.day != "string" || !b.day.startsWith("data:image/") || b.day.length > 9e5) || b.night !== void 0 && (typeof b.night != "string" || !b.night.startsWith("data:image/") || b.night.length > 9e5) || b.mode !== void 0 && !["auto", "day", "night"].includes(b.mode) || b.dayFrom !== void 0 && (!Number.isInteger(b.dayFrom) || b.dayFrom < 0 || b.dayFrom > 23) || b.nightFrom !== void 0 && (!Number.isInteger(b.nightFrom) || b.nightFrom < 0 || b.nightFrom > 23))
        throw Error("Ungültige Tag-/Nachtbilder");
    }
    if (f.houseAddons !== void 0) {
      if (f.type !== "wohnhaus" || !Array.isArray(f.houseAddons) || f.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const b = /* @__PURE__ */ new Set();
      for (const j of f.houseAddons) {
        if (!j || typeof j.id != "string" || b.has(j.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(j.kind) || typeof j.label != "string" || !We(j.x) || !We(j.y) || j.x < 0 || j.x > 100 || j.y < 0 || j.y > 100 || j.cols !== void 0 && (!Number.isInteger(j.cols) || j.cols < 1 || j.cols > 12) || j.rows !== void 0 && (!Number.isInteger(j.rows) || j.rows < 1 || j.rows > 8) || j.entityId !== void 0 && typeof j.entityId != "string" || j.enabled !== void 0 && typeof j.enabled != "boolean" || j.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(j.display) || j.size !== void 0 && (!We(j.size) || j.size < 0.5 || j.size > 3) || j.visualStyle !== void 0 && !["free", "platform", "frame"].includes(j.visualStyle) || j.visualOpacity !== void 0 && (!We(j.visualOpacity) || j.visualOpacity < 0.1 || j.visualOpacity > 1) || j.visualShadow !== void 0 && typeof j.visualShadow != "boolean")
          throw Error("Ungültiges Gebäudeelement");
        b.add(j.id);
      }
    }
    const p = /* @__PURE__ */ new Set();
    for (const b of f.ports) {
      if (!b || typeof b.id != "string" || p.has(b.id) || !We(b.height) || b.height < 0 || b.height > 100 || b.x === void 0 != (b.y === void 0) || b.x !== void 0 && (!We(b.x) || b.x < 0 || b.x > 100 || !We(b.y) || b.y < 0 || b.y > 100) || !["left", "right", "top", "bottom"].includes(b.side) || !["thermal", "electric"].includes(b.medium) || !["supply", "return", "neutral"].includes(b.role) || typeof b.label != "string") throw Error("Ungültiger Anschluss");
      p.add(b.id);
    }
    const g = /* @__PURE__ */ new Set();
    for (const b of f.temperatures) {
      if (!b || typeof b.id != "string" || g.has(b.id) || !We(b.height) || b.height < 0 || b.height > 100 || typeof b.entityId != "string" || typeof b.label != "string" || b.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(b.display) || b.size !== void 0 && (!We(b.size) || b.size < 0.3 || b.size > 3)) throw Error("Ungültiger Temperatursensor");
      g.add(b.id);
    }
  }
  if (h.canvasZoom !== void 0 && (!We(h.canvasZoom) || h.canvasZoom < 0.5 || h.canvasZoom > 3)) throw Error("Ungültiger Ansichtszoom");
  if (h.canvasShiftX !== void 0 && (!We(h.canvasShiftX) || Math.abs(h.canvasShiftX) > 1e3) || h.canvasShiftY !== void 0 && (!We(h.canvasShiftY) || Math.abs(h.canvasShiftY) > 1e3)) throw Error("Ungültige Ansichtsverschiebung");
  if (h.freeLines !== void 0) {
    if (!Array.isArray(h.freeLines) || h.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const f = /* @__PURE__ */ new Set();
    for (const p of h.freeLines) {
      if (!p || typeof p.id != "string" || f.has(p.id) || typeof p.name != "string" || !Array.isArray(p.points) || p.points.length < 2 || p.points.length > 40 || p.points.some((g) => !We(g == null ? void 0 : g.x) || !We(g == null ? void 0 : g.y)) || typeof p.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(p.color) || !We(p.width) || p.width < 1 || p.width > 24 || p.glow !== void 0 && typeof p.glow != "boolean") throw Error("Ungültige freie Leitung");
      f.add(p.id);
    }
  }
  if (h.bottomPanel !== void 0) {
    const f = h.bottomPanel;
    if (!f || typeof f != "object" || !Array.isArray(f.tiles) || f.tiles.length > 60 || f.showHeading !== void 0 && typeof f.showHeading != "boolean" || f.heading !== void 0 && (typeof f.heading != "string" || f.heading.length > 80))
      throw Error("Ungültige untere Glas-Kacheln");
    const p = /* @__PURE__ */ new Set();
    for (const g of f.tiles) {
      if (!g || typeof g.id != "string" || p.has(g.id) || !["sensor", "chart", "group", "text", "link"].includes(g.kind) || typeof g.title != "string" || g.title.length > 100 || g.category !== void 0 && !["energie", "heizung", "wasser", "gebaeude", "sonstiges"].includes(g.category) || g.size !== void 0 && !["small", "medium", "wide"].includes(g.size) || g.enabled !== void 0 && typeof g.enabled != "boolean" || g.entityId !== void 0 && (typeof g.entityId != "string" || g.entityId.length > 200) || g.entityIds !== void 0 && (!Array.isArray(g.entityIds) || g.entityIds.length > 6 || g.entityIds.some((b) => typeof b != "string" || b.length > 200)) || g.text !== void 0 && (typeof g.text != "string" || g.text.length > 1e3) || g.path !== void 0 && (typeof g.path != "string" || g.path.length > 300 || !g.path.startsWith("/") || g.path.startsWith("//") || g.path.includes("\\") || /\s/.test(g.path)) || g.unit !== void 0 && (typeof g.unit != "string" || g.unit.length > 20) || g.icon !== void 0 && (typeof g.icon != "string" || g.icon.length > 30) || g.color !== void 0 && (typeof g.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(g.color)) || g.hours !== void 0 && ![6, 24, 168].includes(g.hours))
        throw Error("Ungültige Glas-Kachel");
      p.add(g.id);
    }
  }
  if (h.sidebar !== void 0) {
    const f = h.sidebar;
    if (!f || !We(f.width) || f.width < 140 || f.width > 450 || !Array.isArray(f.widgets) || f.widgets.length > 40 || f.showAuto !== void 0 && typeof f.showAuto != "boolean") throw Error("Ungültige Sidebar");
    const p = /* @__PURE__ */ new Set();
    for (const g of f.widgets) {
      if (!g || typeof g.id != "string" || p.has(g.id) || !["device", "sensor", "text", "clock"].includes(g.kind) || typeof g.title != "string" || g.title.length > 100 || g.deviceId !== void 0 && typeof g.deviceId != "string" || g.entityId !== void 0 && typeof g.entityId != "string" || g.text !== void 0 && (typeof g.text != "string" || g.text.length > 400) || g.enabled !== void 0 && typeof g.enabled != "boolean") throw Error("Ungültiger Sidebar-Block");
      p.add(g.id);
    }
  }
  for (const f of h.devices)
    if (f.parentId) {
      const p = h.devices.find((g) => g.id === f.parentId);
      if (!p || p.type !== "gebaude" || p.id === f.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const c = /* @__PURE__ */ new Set();
  for (const f of h.lines) {
    const p = Ou(h, f == null ? void 0 : f.fromId, f == null ? void 0 : f.fromPort), g = Ou(h, f == null ? void 0 : f.toId, f == null ? void 0 : f.toPort);
    if (!f || typeof f.id != "string" || c.has(f.id) || f.fromId === f.toId || !p || !g || !bg(p, g) || !["thermal", "electric"].includes(f.medium) || f.medium !== p.medium || !["supply", "return", "neutral"].includes(f.role) || !We(f.width) || f.width < 1 || f.width > 24 || !Array.isArray(f.waypoints) || f.waypoints.length > 40 || !Array.isArray(f.sensors) || f.sensors.length > 20) throw Error("Ungültige Leitung");
    c.add(f.id);
    for (const b of f.waypoints) if (!We(b == null ? void 0 : b.x) || !We(b == null ? void 0 : b.y)) throw Error("Ungültiger Wegpunkt");
    for (const b of f.sensors) if (!b || typeof b.id != "string" || !We(b.position) || b.position < 0 || b.position > 1 || typeof b.entityId != "string" || typeof b.label != "string" || b.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(b.display)) throw Error("Ungültiger Leitungssensor");
  }
  return h;
}
function tg(u, h) {
  const y = u.devices.find((U) => U.id === h.fromId), c = u.devices.find((U) => U.id === h.toId), f = y == null ? void 0 : y.ports.find((U) => U.id === h.fromPort), p = c == null ? void 0 : c.ports.find((U) => U.id === h.toPort);
  if (!y || !c || !f || !p) return [];
  const g = nn(y, f), b = nn(c, p);
  if (h.waypoints.length) return [g, ...h.waypoints, b];
  const j = (g.x + b.x) / 2;
  return [g, { x: j, y: g.y }, { x: j, y: b.y }, b];
}
function P0(u, h) {
  if (!u.length) return { x: 0, y: 0 };
  const y = u.slice(1).map((p, g) => Math.hypot(p.x - u[g].x, p.y - u[g].y)), c = y.reduce((p, g) => p + g, 0);
  if (c < 1e-3) return u[0];
  let f = c * Math.max(0, Math.min(1, h));
  for (let p = 0; p < y.length; p++) {
    if (f <= y[p]) {
      const g = y[p] ? f / y[p] : 0;
      return { x: u[p].x + (u[p + 1].x - u[p].x) * g, y: u[p].y + (u[p + 1].y - u[p].y) * g };
    }
    f -= y[p];
  }
  return u[u.length - 1];
}
function $n(u, h) {
  var f;
  const y = h ? (f = u == null ? void 0 : u[h]) == null ? void 0 : f.state : void 0;
  if (!y || y === "unknown" || y === "unavailable") return null;
  const c = Number(y);
  return Number.isFinite(c) ? c : null;
}
function Ni(u) {
  return u < 25 ? "#367ac9" : u < 35 ? "#56a2de" : u < 45 ? "#52b7c8" : u < 55 ? "#d6c36b" : u < 65 ? "#e4aa59" : u < 75 ? "#e98652" : "#ce534b";
}
function Ia({ entityId: u, label: h, display: y = "value", hass: c, onOpen: f, insideTank: p = !1 }) {
  var Z, ue, ce;
  const [g, b] = Ne.useState([]);
  if (Ne.useEffect(() => {
    const J = c == null ? void 0 : c.callApi;
    if (y !== "chart" || !u || !J) return;
    let re = !1;
    return (async () => {
      try {
        const Se = /* @__PURE__ */ new Date(), Ue = new Date(Se.getTime() - 6 * 36e5), Xe = "history/period/" + encodeURIComponent(Ue.toISOString()) + "?filter_entity_id=" + encodeURIComponent(u) + "&end_time=" + encodeURIComponent(Se.toISOString()) + "&minimal_response&no_attributes", Te = await J("GET", Xe), de = ((Te == null ? void 0 : Te[0]) || []).map((pe) => Number(pe.state)).filter(Number.isFinite);
        re || b(de.filter((pe, Ie) => Ie % Math.max(1, Math.floor(de.length / 30)) === 0).slice(-32));
      } catch {
        re || b([]);
      }
    })(), () => {
      re = !0;
    };
  }, [y, u, c == null ? void 0 : c.callApi]), y === "hidden") return null;
  const j = (Z = c == null ? void 0 : c.states) == null ? void 0 : Z[u], U = j && !["unknown", "unavailable"].includes(j.state) ? j.state + (((ue = j.attributes) == null ? void 0 : ue.unit_of_measurement) || "") : "–", D = $n(c == null ? void 0 : c.states, u), v = D === null ? "#9fb5c7" : Ni(D), L = h || ((ce = j == null ? void 0 : j.attributes) == null ? void 0 : ce.friendly_name) || u;
  if (y === "dot") return /* @__PURE__ */ s.jsxs("g", { className: "es-sensor-hit", onClick: (J) => {
    J.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ s.jsx("circle", { r: p ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ s.jsx("circle", { r: p ? 3 : 5, fill: v })
  ] });
  if (y === "chart") {
    const J = g.length ? Math.min(...g) : 0, re = g.length ? Math.max(...g) : 1, xe = g.map((Se, Ue) => `${-39 + (g.length === 1 ? 0 : Ue / (g.length - 1)) * 78},${-1 - (Se - J) / (re - J || 1) * 20}`).join(" ");
    return /* @__PURE__ */ s.jsxs("g", { className: "es-sensor-hit", onClick: (Se) => {
      Se.stopPropagation(), f == null || f();
    }, role: f ? "button" : void 0, "aria-label": L, children: [
      /* @__PURE__ */ s.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ s.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      xe && /* @__PURE__ */ s.jsx("polyline", { points: xe, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ s.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: U })
    ] });
  }
  return p ? /* @__PURE__ */ s.jsxs("g", { className: "es-sensor-hit", onClick: (J) => {
    J.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ s.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ s.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: U })
  ] }) : /* @__PURE__ */ s.jsxs("g", { className: "es-sensor-hit", onClick: (J) => {
    J.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ s.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: v }),
    /* @__PURE__ */ s.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: U }),
    /* @__PURE__ */ s.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: L.length > 14 ? L.slice(0, 13) + "…" : L })
  ] });
}
const Al = 1100, _l = 710, rt = (u, h, y) => Math.max(h, Math.min(y, u));
function ex({ device: u, index: h, states: y, hass: c, onOpenSensor: f }) {
  const p = "es-gradient-" + h, g = u.temperatures.map((U) => ({ height: U.height, value: $n(y, U.entityId), id: U.id, label: U.label })).sort((U, D) => U.height - D.height), b = g.filter((U) => U.value !== null), j = u.height - 35;
  return /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsxs("defs", { children: [
      /* @__PURE__ */ s.jsx("linearGradient", { id: p, x1: "0", x2: "0", y1: "0", y2: "1", children: b.length === 0 ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : b.length === 1 ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: Ni(b[0].value) }),
        /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: Ni(b[0].value) })
      ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        b[0].height > 0 && /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: Ni(b[0].value) }),
        b.map((U) => /* @__PURE__ */ s.jsx("stop", { offset: U.height + "%", stopColor: Ni(U.value) }, U.id)),
        b[b.length - 1].height < 100 && /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: Ni(b[b.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ s.jsxs("linearGradient", { id: "es-steel-" + h, children: [
        /* @__PURE__ */ s.jsx("stop", { stopColor: "#283e50" }),
        /* @__PURE__ */ s.jsx("stop", { offset: ".18", stopColor: "#6c8797" }),
        /* @__PURE__ */ s.jsx("stop", { offset: ".45", stopColor: "#c0d0d1" }),
        /* @__PURE__ */ s.jsx("stop", { offset: ".66", stopColor: "#698291" }),
        /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#253b4d" })
      ] }),
      /* @__PURE__ */ s.jsxs("linearGradient", { id: "es-tank-face-" + h, children: [
        /* @__PURE__ */ s.jsx("stop", { stopColor: "#071524", stopOpacity: ".4" }),
        /* @__PURE__ */ s.jsx("stop", { offset: ".28", stopColor: "#ffffff", stopOpacity: ".05" }),
        /* @__PURE__ */ s.jsx("stop", { offset: ".72", stopColor: "#ffffff", stopOpacity: ".17" }),
        /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#0d2035", stopOpacity: ".5" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: u.width * 0.5, cy: j + 23, rx: u.width * 0.29, ry: "9", fill: "#050d17", opacity: ".27" }),
    /* @__PURE__ */ s.jsx("rect", { x: u.width * 0.255, y: "17", width: u.width * 0.49, height: j - 4, rx: u.width * 0.105, fill: "url(#es-steel-" + h + ")", stroke: "#b6c8c9", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: u.width * 0.335, y: "23", width: u.width * 0.33, height: j - 17, rx: u.width * 0.065, fill: "url(#" + p + ")", stroke: "#b4d1d1", strokeOpacity: ".33" }),
    /* @__PURE__ */ s.jsx("rect", { x: u.width * 0.335, y: "23", width: u.width * 0.33, height: j - 17, rx: u.width * 0.065, fill: "url(#es-tank-face-" + h + ")" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${u.width * 0.315} 42V${j - 12}`, stroke: "#fff", strokeWidth: Math.max(3, u.width * 0.028), opacity: ".15", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${u.width * 0.7} 43V${j - 14}`, stroke: "#0c2538", strokeWidth: Math.max(2, u.width * 0.04), opacity: ".24", strokeLinecap: "round" }),
    [0.33, 0.66].map((U) => /* @__PURE__ */ s.jsx("path", { d: `M${u.width * 0.32} ${23 + U * (j - 17)}H${u.width * 0.68}`, stroke: "#e9f4f3", strokeOpacity: ".18", strokeDasharray: "3 4" }, U)),
    /* @__PURE__ */ s.jsx("ellipse", { cx: u.width * 0.5, cy: "20", rx: u.width * 0.245, ry: "11", fill: "#9aafb9", stroke: "#d4e4e0", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: u.width * 0.5, cy: "20", rx: u.width * 0.15, ry: "5.6", fill: "#567386", stroke: "#afc7c9", strokeWidth: ".8" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: u.width * 0.5, cy: j + 13, rx: u.width * 0.245, ry: "8", fill: "#334e63", stroke: "#7d9aab", strokeWidth: "1.2" }),
    [0.29, 0.74].map((U) => /* @__PURE__ */ s.jsxs("g", { opacity: ".82", children: [
      /* @__PURE__ */ s.jsx("path", { d: `M${u.width * 0.27} ${j * U + 5}H${u.width * 0.13}`, stroke: "#97afb8", strokeWidth: "7", strokeLinecap: "round" }),
      /* @__PURE__ */ s.jsx("path", { d: `M${u.width * 0.73} ${j * U + 5}H${u.width * 0.86}`, stroke: "#7696a5", strokeWidth: "7", strokeLinecap: "round" })
    ] }, U)),
    g.map((U) => {
      var D, v, L;
      return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${u.width * 0.5},${16 + U.height / 100 * (j - 8)})`, children: [
        /* @__PURE__ */ s.jsx("path", { d: `M-${u.width * 0.2} 0H${u.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ s.jsx("g", { transform: `translate(0,-4) scale(${((D = u.temperatures.find((Z) => Z.id === U.id)) == null ? void 0 : D.size) || u.sensorScale || 1})`, children: /* @__PURE__ */ s.jsx(Ia, { entityId: ((v = u.temperatures.find((Z) => Z.id === U.id)) == null ? void 0 : v.entityId) || "", label: U.label, display: ((L = u.temperatures.find((Z) => Z.id === U.id)) == null ? void 0 : L.display) || "value", hass: c, insideTank: !0, onOpen: () => {
          var Z;
          return f == null ? void 0 : f({ entityId: ((Z = u.temperatures.find((ue) => ue.id === U.id)) == null ? void 0 : Z.entityId) || "", label: u.name + " · " + U.label });
        } }) })
      ] }, U.id);
    })
  ] });
}
function tx({ device: u, states: h, index: y, hass: c, onOpenSensor: f, editing: p = !1 }) {
  var U, D, v, L, Z, ue, ce;
  const g = u.type === "schichtspeicher" || u.type === "warmwasserspeicher", b = u.type === "gebaude" || u.type === "wohnhaus", j = $n(h, u.entityId || "");
  if (b && u.type === "gebaude") return /* @__PURE__ */ s.jsx(Cu, { device: u });
  if (u.type === "textfeld" || u.type === "diagramm") return /* @__PURE__ */ s.jsx(Y0, { device: u, hass: c });
  if (b && u.type === "wohnhaus") return /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("svg", { x: "0", y: "0", width: u.width, height: Math.max(1, u.height - 29), viewBox: (U = u.houseImages) != null && U.day || (D = u.houseImages) != null && D.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ s.jsx(Cu, { device: { ...u, width: 370, height: 280 } }) }),
    p && /* @__PURE__ */ s.jsx("text", { x: u.width / 2, y: u.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: u.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(u.type)) {
    const J = u.entityId ? (v = h == null ? void 0 : h[u.entityId]) == null ? void 0 : v.state : void 0, re = J && !["unknown", "unavailable"].includes(J) ? J : "–", xe = j === null ? re || "–" : j.toFixed(1) + "°C";
    return /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("rect", { x: "2", y: "12", width: u.width - 4, height: u.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ s.jsx("path", { d: `M18 15 H${u.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ s.jsx("circle", { cx: "18", cy: u.height * 0.44, r: "4", fill: j === null ? "#9db4c5" : Ni(j) }),
      /* @__PURE__ */ s.jsx("text", { x: u.width * 0.57, y: u.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: xe }),
      /* @__PURE__ */ s.jsx("text", { x: u.width / 2, y: u.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: u.name.length > 18 ? u.name.slice(0, 17) + "…" : u.name })
    ] });
  }
  return /* @__PURE__ */ s.jsxs("g", { children: [
    u.artImage ? /* @__PURE__ */ s.jsx("svg", { x: "0", y: "0", width: u.width, height: Math.max(1, u.height - 29), viewBox: "0 0 140 115", preserveAspectRatio: "xMidYMid meet", overflow: "visible", children: /* @__PURE__ */ s.jsx("image", { href: u.artImage, x: "0", y: "0", width: "140", height: "115", preserveAspectRatio: "xMidYMid meet" }) }) : g ? /* @__PURE__ */ s.jsx(ex, { device: u, states: h, index: y, hass: c, onOpenSensor: f }) : /* @__PURE__ */ s.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: u.width,
        height: Math.max(1, u.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "xMidYMid meet",
        overflow: "visible",
        children: /* @__PURE__ */ s.jsx(Cu, { device: { ...u, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ s.jsx("text", { x: u.width / 2, y: u.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: u.name.length > 21 ? u.name.slice(0, 20) + "…" : u.name }),
    u.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(u.type) && /* @__PURE__ */ s.jsxs("g", { transform: `translate(${u.width - 13},13)`, children: [
      /* @__PURE__ */ s.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ s.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((Z = (L = c == null ? void 0 : c.states) == null ? void 0 : L[u.entityId || ""]) == null ? void 0 : Z.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((ce = (ue = c == null ? void 0 : c.states) == null ? void 0 : ue[u.entityId || ""]) == null ? void 0 : ce.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    u.entityId && /* @__PURE__ */ s.jsx("g", { transform: `translate(${u.width / 2},${u.height - 9}) scale(${u.sensorScale || 1})`, children: /* @__PURE__ */ s.jsx(Ia, { entityId: u.entityId, label: u.name, display: u.display, hass: c, onOpen: () => f == null ? void 0 : f({ entityId: u.entityId || "", label: u.name }) }) })
  ] });
}
function yg({
  plant: u,
  states: h,
  hass: y,
  onOpenSensor: c,
  onOpenDevice: f,
  editing: p = !1,
  selectedDevice: g,
  selectedLine: b,
  onPickDevice: j,
  onPickPort: U,
  onConnectPorts: D,
  portEditing: v = !1,
  onMovePort: L,
  onPickLine: Z,
  onPickLineSensor: ue,
  onMoveDevice: ce,
  onAssignParent: J,
  onResizeDevice: re,
  onMoveWaypoint: xe,
  onAddWaypoint: Se,
  onMoveHouseAddon: Ue,
  onPickHouseAddon: Xe,
  onPickFreeLine: Te,
  selectedFreeLine: de,
  onMoveFreePoint: pe,
  onAddPortAt: Ie,
  drawing: le = !1,
  drawingPoints: ze = [],
  onDrawPoint: $e,
  onDrawStroke: Fe
}) {
  const ft = Ce.useRef(null), Le = Ce.useRef(null), Q = Ce.useRef(null), [se, ae] = Ce.useState([]), [Ae, ie] = Ce.useState(null), At = Ne.useMemo(() => {
    if (p || !u.devices.length) return `0 0 ${Al} ${_l}`;
    const T = [], E = [];
    for (const Et of u.devices)
      T.push(Et.x, Et.x + Et.width), E.push(Et.y, Et.y + Et.height);
    for (const Et of u.lines)
      for (const Mt of tg(u, Et))
        T.push(Mt.x), E.push(Mt.y);
    for (const Et of u.freeLines || [])
      for (const Mt of Et.points)
        T.push(Mt.x), E.push(Mt.y);
    if (!T.length) return `0 0 ${Al} ${_l}`;
    const H = Math.min(...T), X = Math.max(...T), q = Math.min(...E), Y = Math.max(...E), he = Math.max(300, X - H), Re = Math.max(240, Y - q), Ze = Math.max(45, he * 0.11), Jl = Math.max(44, Re * 0.14), xl = u.canvasZoom || 1, $t = (he + Ze * 2) / xl, Wl = (Re + Jl * 2) / xl, Ht = (H + X) / 2 + (u.canvasShiftX || 0), ol = (q + Y) / 2 + (u.canvasShiftY || 0);
    return `${Ht - $t / 2} ${ol - Wl / 2} ${$t} ${Wl}`;
  }, [p, u]);
  function Pe(T) {
    var q;
    const E = (q = ft.current) == null ? void 0 : q.getScreenCTM();
    if (!E || !ft.current) return null;
    const H = ft.current.createSVGPoint();
    H.x = T.clientX, H.y = T.clientY;
    const X = H.matrixTransform(E.inverse());
    return { x: X.x, y: X.y };
  }
  function ul(T) {
    if (!le || T.button !== 0) return;
    const E = Pe(T);
    if (!E) return;
    T.stopPropagation();
    const H = { x: Math.round(rt(E.x, 0, Al)), y: Math.round(rt(E.y, 0, _l)) };
    Q.current = { start: H, points: [H], moved: !1 }, ae([H]), T.currentTarget.setPointerCapture(T.pointerId);
  }
  function z(T) {
    const E = Q.current;
    if (!le || !E) return;
    const H = Pe(T);
    if (!H) return;
    const X = { x: Math.round(rt(H.x, 0, Al)), y: Math.round(rt(H.y, 0, _l)) };
    Math.hypot(X.x - E.start.x, X.y - E.start.y) > 8 && (E.moved = !0);
    const q = E.points[E.points.length - 1];
    Math.hypot(X.x - q.x, X.y - q.y) >= 12 && E.points.length < 40 && (E.points.push(X), ae([...E.points]));
  }
  function V(T) {
    const E = Q.current;
    if (!E) return;
    T.stopPropagation(), T.currentTarget.hasPointerCapture(T.pointerId) && T.currentTarget.releasePointerCapture(T.pointerId), Q.current = null, ae([]);
    const H = Pe(T), X = H ? { x: Math.round(rt(H.x, 0, Al)), y: Math.round(rt(H.y, 0, _l)) } : E.start;
    if (E.moved) {
      const q = E.points[E.points.length - 1];
      Math.hypot(X.x - q.x, X.y - q.y) >= 3 && E.points.length < 40 && E.points.push(X), E.points.length >= 2 && (Fe == null || Fe(E.points));
    } else
      $e == null || $e(E.start);
  }
  function te(T, E, H, X) {
    var Re;
    if (!p) return;
    T.stopPropagation();
    const q = Pe(T);
    if (!q) return;
    const Y = u.devices.find((Ze) => Ze.id === E), he = u.lines.find((Ze) => Ze.id === E);
    H === "device" && (j == null || j(E)), Le.current = {
      type: H,
      id: E,
      index: X,
      start: q,
      origin: H === "waypoint" ? (he == null ? void 0 : he.waypoints[X || 0]) || q : { x: (Y == null ? void 0 : Y.x) || 0, y: (Y == null ? void 0 : Y.y) || 0 },
      width: Y == null ? void 0 : Y.width,
      height: Y == null ? void 0 : Y.height
    }, (Re = ft.current) == null || Re.setPointerCapture(T.pointerId);
  }
  function ee(T, E, H) {
    var Y, he;
    if (!p) return;
    const X = (Y = E.houseAddons) == null ? void 0 : Y.find((Re) => Re.id === H);
    if (!X) return;
    T.stopPropagation();
    const q = Pe(T);
    q && (j == null || j(E.id), Xe == null || Xe(E.id, H), Le.current = { type: "addon", id: E.id, addonId: H, start: q, origin: { x: X.x, y: X.y } }, (he = ft.current) == null || he.setPointerCapture(T.pointerId));
  }
  function ye(T, E, H) {
    var Y, he;
    if (!p) return;
    T.stopPropagation();
    const X = Pe(T), q = (Y = u.freeLines) == null ? void 0 : Y.find((Re) => Re.id === E);
    !X || !q || (Te == null || Te(E), Le.current = { type: "free-point", id: E, index: H, start: X, origin: q.points[H] }, (he = ft.current) == null || he.setPointerCapture(T.pointerId));
  }
  function we(T, E, H) {
    var Y;
    if (!p) return;
    T.stopPropagation();
    const X = Pe(T);
    if (!X) return;
    const q = v && g === E.id;
    Le.current = { type: q ? "port-adjust" : "port", id: E.id, portId: H.id, start: X, origin: X }, q || ie({ from: nn(E, H), to: X }), (Y = ft.current) == null || Y.setPointerCapture(T.pointerId);
  }
  function Ee(T, E) {
    const H = Pe(T);
    let X = !1;
    if (H && E.portId)
      for (const q of u.devices) {
        for (const Y of q.ports) {
          const he = nn(q, Y);
          if (q.id !== E.id && Math.hypot(H.x - he.x, H.y - he.y) < 19) {
            D == null || D(E.id, E.portId, q.id, Y.id), X = !0;
            break;
          }
        }
        if (X) break;
      }
    !X && E.portId && Math.hypot(((H == null ? void 0 : H.x) || 0) - E.start.x, ((H == null ? void 0 : H.y) || 0) - E.start.y) < 14 && (U == null || U(E.id, E.portId)), ie(null);
  }
  function C(T) {
    const E = Le.current, H = Pe(T);
    if (!E || !H) return;
    if (E.type === "port") {
      ie((Y) => Y ? { ...Y, to: H } : null);
      return;
    }
    if (E.type === "port-adjust" && E.portId) {
      const Y = u.devices.find((he) => he.id === E.id);
      if (!Y) return;
      L == null || L(
        Y.id,
        E.portId,
        Math.round(rt((H.x - Y.x) / Y.width * 100, 0, 100)),
        Math.round(rt((H.y - Y.y) / Y.height * 100, 0, 100))
      );
      return;
    }
    const X = H.x - E.start.x, q = H.y - E.start.y;
    if (E.type === "addon" && E.addonId) {
      const Y = u.devices.find((he) => he.id === E.id);
      Y && (Ue == null || Ue(
        Y.id,
        E.addonId,
        Math.round(rt(E.origin.x + X / Y.width * 100, 0, 100)),
        Math.round(rt(E.origin.y + q / Math.max(1, Y.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (E.type === "free-point" && E.index !== void 0) {
      pe == null || pe(E.id, E.index, { x: Math.round(rt(E.origin.x + X, 0, Al)), y: Math.round(rt(E.origin.y + q, 0, _l)) });
      return;
    }
    E.type === "device" && (ce == null || ce(E.id, rt(E.origin.x + X, 0, Al - 60), rt(E.origin.y + q, 0, _l - 60))), E.type === "resize" && (re == null || re(E.id, rt((E.width || 120) + X, 65, 850), rt((E.height || 130) + q, 70, 650))), E.type === "waypoint" && E.index !== void 0 && (xe == null || xe(E.id, E.index, { x: rt(E.origin.x + X, 0, Al), y: rt(E.origin.y + q, 0, _l) }));
  }
  function I(T) {
    var E, H;
    if (((E = Le.current) == null ? void 0 : E.type) === "port" && Ee(T, Le.current), ((H = Le.current) == null ? void 0 : H.type) === "device") {
      const X = u.devices.find((q) => {
        var Y;
        return q.id === ((Y = Le.current) == null ? void 0 : Y.id);
      });
      if (X && X.type !== "gebaude") {
        const q = X.x + X.width / 2, Y = X.y + X.height / 2, he = [...u.devices].reverse().find((Re) => Re.type === "gebaude" && q > Re.x + 12 && q < Re.x + Re.width - 12 && Y > Re.y + 30 && Y < Re.y + Re.height - 12);
        J == null || J(X.id, he == null ? void 0 : he.id);
      }
    }
    Le.current = null, T.currentTarget.hasPointerCapture(T.pointerId) && T.currentTarget.releasePointerCapture(T.pointerId);
  }
  return /* @__PURE__ */ s.jsxs(
    "svg",
    {
      ref: ft,
      viewBox: At,
      preserveAspectRatio: "xMidYMid meet",
      className: "es-studio-svg" + (p ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: C,
      onPointerUp: I,
      onPointerCancel: I,
      children: [
        /* @__PURE__ */ s.jsxs("defs", { children: [
          /* @__PURE__ */ s.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ s.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }),
          /* @__PURE__ */ s.jsx("filter", { id: "es-flow-glow", children: /* @__PURE__ */ s.jsx("feGaussianBlur", { stdDeviation: "3" }) }),
          /* @__PURE__ */ s.jsx("filter", { id: "es-object-shadow", x: "-35%", y: "-35%", width: "170%", height: "180%", children: /* @__PURE__ */ s.jsx("feDropShadow", { dx: "0", dy: "4", stdDeviation: "4.5", floodColor: "#040b16", floodOpacity: ".42" }) })
        ] }),
        p && /* @__PURE__ */ s.jsx("rect", { width: Al, height: _l, fill: "url(#es-studio-grid)" }),
        Ae && /* @__PURE__ */ s.jsx("path", { d: `M${Ae.from.x} ${Ae.from.y} L${Ae.to.x} ${Ae.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...u.devices].sort((T, E) => (T.type === "gebaude" ? -1 : 0) - (E.type === "gebaude" ? -1 : 0)).map((T, E) => /* @__PURE__ */ s.jsxs("g", { transform: `translate(${T.x},${T.y})`, className: p ? "es-studio-object-edit" : "es-studio-object-view", opacity: T.visualOpacity ?? 1, onClick: (H) => {
          p || (H.stopPropagation(), f == null || f(T.id));
        }, children: [
          /* @__PURE__ */ s.jsx("rect", { x: "-3", y: "-3", width: T.width + 6, height: T.height + 6, rx: "14", fill: "none", stroke: g === T.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          T.type !== "gebaude" && !["diagramm", "textfeld"].includes(T.type) && /* @__PURE__ */ s.jsx(gg, { width: T.width, height: T.height, style: T.visualStyle || "free" }),
          /* @__PURE__ */ s.jsx("g", { filter: T.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ s.jsx(tx, { device: T, states: h, index: E, hass: y, editing: p, onOpenSensor: p ? void 0 : c }) }),
          p && /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: T.width, height: T.type === "gebaude" ? 87 : T.height, rx: "12", fill: "transparent", style: { cursor: v && g === T.id ? "crosshair" : "grab" }, onPointerDown: (H) => {
            v && g === T.id || te(H, T.id, "device");
          }, onDoubleClick: (H) => {
            if (!v || g !== T.id) return;
            H.stopPropagation();
            const X = Pe(H);
            X && (Ie == null || Ie(T.id, Math.round(rt((X.x - T.x) / T.width * 100, 0, 100)), Math.round(rt((X.y - T.y) / T.height * 100, 0, 100))));
          } }),
          p && T.ports.map((H) => {
            const X = nn(T, H);
            return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${X.x - T.x},${X.y - T.y})`, className: "es-studio-port", style: { cursor: v && g === T.id ? "move" : "crosshair" }, onPointerDown: (q) => we(q, T, H), children: [
              /* @__PURE__ */ s.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ s.jsx("circle", { r: "6", fill: H.medium === "electric" ? "#e1ba72" : H.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, H.id);
          }),
          p && g === T.id && /* @__PURE__ */ s.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (H) => te(H, T.id, "resize"), children: [
            /* @__PURE__ */ s.jsx("rect", { x: T.width - 14, y: T.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ s.jsx("path", { d: `M${T.width - 9} ${T.height + 2}l11 -11 M${T.width - 2} ${T.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, T.id)),
        u.lines.map((T) => {
          const E = tg(u, T);
          if (E.length < 2) return null;
          const H = E.map((q) => `${q.x},${q.y}`).join(" "), X = T.medium === "electric" ? "#69d6fc" : T.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ s.jsxs("g", { className: p ? "es-studio-line-edit" : "", children: [
            p && /* @__PURE__ */ s.jsx("polyline", { points: H, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, T.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (q) => {
              q.stopPropagation(), Z == null || Z(T.id);
            }, onDoubleClick: (q) => {
              if (!Se) return;
              const Y = Pe(q);
              Y && Se(T.id, Y);
            } }),
            /* @__PURE__ */ s.jsx("polyline", { points: H, fill: "none", stroke: "#071625", strokeOpacity: ".62", strokeWidth: T.width + 4, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ s.jsx("polyline", { points: H, fill: "none", stroke: X, strokeWidth: T.width * 3, strokeOpacity: ".37", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ s.jsx("polyline", { points: H, fill: "none", stroke: X, strokeWidth: T.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            !p && /* @__PURE__ */ s.jsx("polyline", { className: "es-flow-pulse", points: H, fill: "none", stroke: "#eaffff", strokeOpacity: ".68", strokeWidth: Math.max(1.3, T.width * 0.51), strokeDasharray: "2 19", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            T.sensors.map((q) => {
              const Y = P0(E, q.position);
              return $n(h, q.entityId), /* @__PURE__ */ s.jsx("g", { transform: `translate(${Y.x},${Y.y})`, onPointerDown: (he) => {
                p && (he.stopPropagation(), Z == null || Z(T.id), ue == null || ue(T.id, q.id));
              }, className: p ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ s.jsx(Ia, { entityId: q.entityId, label: q.label, display: q.display, hass: y, onOpen: () => c == null ? void 0 : c({ entityId: q.entityId, label: q.label, display: q.display }) }) }, q.id);
            }),
            p && b === T.id && T.waypoints.map((q, Y) => /* @__PURE__ */ s.jsx("rect", { x: q.x - 7, y: q.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (he) => te(he, T.id, "waypoint", Y) }, Y))
          ] }, T.id);
        }),
        (u.freeLines || []).map((T) => /* @__PURE__ */ s.jsxs("g", { children: [
          /* @__PURE__ */ s.jsx("polyline", { points: T.points.map((E) => E.x + "," + E.y).join(" "), stroke: "#071625", strokeWidth: T.width + 3, strokeOpacity: ".55", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ s.jsx("polyline", { points: T.points.map((E) => E.x + "," + E.y).join(" "), stroke: T.color, strokeWidth: T.width * 3, strokeOpacity: T.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ s.jsx("polyline", { points: T.points.map((E) => E.x + "," + E.y).join(" "), stroke: T.color, strokeWidth: T.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          !p && T.glow !== !1 && /* @__PURE__ */ s.jsx("polyline", { className: "es-flow-pulse", points: T.points.map((E) => E.x + "," + E.y).join(" "), stroke: "#e8ffff", strokeOpacity: ".65", strokeWidth: Math.max(1.2, T.width * 0.5), strokeDasharray: "2 20", fill: "none", strokeLinecap: "round", pointerEvents: "none" }),
          p && /* @__PURE__ */ s.jsx("polyline", { points: T.points.map((E) => E.x + "," + E.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (E) => {
            E.stopPropagation(), Te == null || Te(T.id);
          } }),
          p && T.points.map((E, H) => /* @__PURE__ */ s.jsx("g", { onPointerDown: (X) => ye(X, T.id, H), className: "es-studio-sensor-edit", children: /* @__PURE__ */ s.jsx("circle", { cx: E.x, cy: E.y, r: de === T.id ? 9 : 6, fill: T.color, stroke: "#152336", strokeWidth: "2" }) }, H))
        ] }, T.id)),
        u.devices.filter((T) => T.type === "wohnhaus").flatMap((T) => (T.houseAddons || []).filter((E) => E.enabled !== !1 && E.kind !== "pv").map((E) => /* @__PURE__ */ s.jsxs(
          "g",
          {
            transform: `translate(${T.x + T.width * E.x / 100},${T.y + (T.height - 29) * E.y / 100})`,
            opacity: E.visualOpacity ?? 1,
            onPointerDown: (H) => ee(H, T, E.id),
            onClick: (H) => {
              p || (H.stopPropagation(), E.entityId ? c == null || c({ entityId: E.entityId, label: E.label, display: E.display }) : f == null || f(T.id));
            },
            style: { cursor: p ? "move" : "pointer" },
            children: [
              E.kind !== "sensor" && E.visualStyle === "frame" && /* @__PURE__ */ s.jsx("rect", { x: "-31", y: "-43", width: "62", height: "76", rx: "9", fill: "#192d3e", fillOpacity: ".87", stroke: "#7997a5", strokeWidth: "1.5" }),
              E.kind !== "sensor" && E.visualStyle === "platform" && /* @__PURE__ */ s.jsxs("g", { children: [
                /* @__PURE__ */ s.jsx("path", { d: "M-31 16L0 4L31 16L0 33Z", fill: "#385366", stroke: "#96b9bf", strokeWidth: "1.1" }),
                /* @__PURE__ */ s.jsx("path", { d: "M-31 16L0 33V37L-31 20Z", fill: "#1e3344" }),
                /* @__PURE__ */ s.jsx("path", { d: "M0 33L31 16V20L0 37Z", fill: "#1a2e3e" })
              ] }),
              E.kind === "sensor" ? /* @__PURE__ */ s.jsx("g", { transform: `scale(${E.size || 1})`, children: /* @__PURE__ */ s.jsx(Ia, { entityId: E.entityId || "", label: E.label, display: E.display || "value", hass: y, onOpen: () => c == null ? void 0 : c({ entityId: E.entityId || "", label: E.label, display: E.display }) }) }) : /* @__PURE__ */ s.jsx("g", { transform: `scale(${E.size || 1})`, filter: E.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ s.jsx(Z0, { addon: E }) }),
              E.kind !== "sensor" && E.entityId && !p && /* @__PURE__ */ s.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ s.jsx(Ia, { entityId: E.entityId, label: E.label, display: E.display || "dot", hass: y, onOpen: () => c == null ? void 0 : c({ entityId: E.entityId || "", label: E.label }) }) }),
              p && /* @__PURE__ */ s.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          T.id + "-" + E.id
        ))),
        p && le && /* @__PURE__ */ s.jsxs("g", { children: [
          ze.length > 0 && /* @__PURE__ */ s.jsx("polyline", { points: ze.map((T) => T.x + "," + T.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: "7 5", pointerEvents: "none" }),
          ze.map((T, E) => /* @__PURE__ */ s.jsx("circle", { cx: T.x, cy: T.y, r: "5", fill: "#77e2ff", stroke: "#0a1c2a", strokeWidth: "2", pointerEvents: "none" }, E)),
          se.length > 1 && /* @__PURE__ */ s.jsx("polyline", { points: se.map((T) => T.x + "," + T.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ s.jsx(
            "rect",
            {
              x: "0",
              y: "0",
              width: Al,
              height: _l,
              fill: "transparent",
              style: { cursor: "crosshair", touchAction: "none" },
              onPointerDown: ul,
              onPointerMove: z,
              onPointerUp: V,
              onPointerCancel: () => {
                Q.current = null, ae([]);
              }
            }
          )
        ] })
      ]
    }
  );
}
function lx({ plant: u, device: h, hass: y, onClose: c, onSensor: f }) {
  const p = ["schichtspeicher", "warmwasserspeicher"].includes(h.type), g = u.lines.filter((j) => j.fromId === h.id || j.toId === h.id), b = [...h.temperatures].filter((j) => $n(y == null ? void 0 : y.states, j.entityId) !== null).sort((j, U) => j.height - U.height);
  return /* @__PURE__ */ s.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ s.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ s.jsx("h2", { children: h.name }),
        /* @__PURE__ */ s.jsx("span", { children: h.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: c, "aria-label": "Schließen", children: /* @__PURE__ */ s.jsx(Sc, { size: 20 }) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ s.jsx("div", { className: "es-object-preview", children: p ? /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ s.jsx("defs", { children: /* @__PURE__ */ s.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: b.length === 0 ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : b.map((j) => /* @__PURE__ */ s.jsx("stop", { offset: j.height + "%", stopColor: Ni($n(y == null ? void 0 : y.states, j.entityId)) }, j.id)) }) }),
        /* @__PURE__ */ s.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ s.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ s.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ s.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ s.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": h.name, children: /* @__PURE__ */ s.jsx(Cu, { device: { ...h, width: 140, height: 130 } }) }) }),
      h.type === "wohnhaus" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("h3", { children: [
          /* @__PURE__ */ s.jsx($p, { size: 16 }),
          " Gebäudeausstattung (",
          (h.houseAddons || []).length,
          ")"
        ] }),
        (h.houseAddons || []).filter((j) => j.enabled !== !1).length === 0 && /* @__PURE__ */ s.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (h.houseAddons || []).filter((j) => j.enabled !== !1).map((j) => j.entityId ? /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: j.entityId, label: h.name + " · " + j.label }), children: [
          /* @__PURE__ */ s.jsx("span", { children: j.label }),
          /* @__PURE__ */ s.jsx("strong", { children: ln(y, j.entityId) }),
          /* @__PURE__ */ s.jsx("span", { children: "›" })
        ] }, j.id) : /* @__PURE__ */ s.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ s.jsx("span", { children: j.label }),
          /* @__PURE__ */ s.jsx("strong", { children: j.kind === "pv" ? (j.cols || 4) * (j.rows || 2) + " Module" : "–" })
        ] }, j.id))
      ] }),
      (p || h.type === "wassertank") && h.volumeLiters !== void 0 && /* @__PURE__ */ s.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ s.jsx("span", { children: h.type === "wassertank" ? "Tankvolumen" : "Speichervolumen" }),
        /* @__PURE__ */ s.jsxs("strong", { children: [
          h.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      h.entityId && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: h.entityId, label: h.name }), children: [
        /* @__PURE__ */ s.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ s.jsx("strong", { children: ln(y, h.entityId) }),
        /* @__PURE__ */ s.jsx("span", { children: "›" })
      ] }),
      h.temperatures.length > 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("h3", { children: [
          /* @__PURE__ */ s.jsx(hg, { size: 16 }),
          " Temperaturen"
        ] }),
        h.temperatures.map((j) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: j.entityId, label: h.name + " · " + j.label }), children: [
          /* @__PURE__ */ s.jsx("span", { children: j.label }),
          /* @__PURE__ */ s.jsx("strong", { children: ln(y, j.entityId) }),
          /* @__PURE__ */ s.jsx("span", { children: "›" })
        ] }, j.id))
      ] }),
      /* @__PURE__ */ s.jsxs("h3", { children: [
        /* @__PURE__ */ s.jsx($p, { size: 16 }),
        " Verbindungen (",
        g.length,
        ")"
      ] }),
      g.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      g.map((j) => {
        const U = u.devices.find((D) => D.id === (j.fromId === h.id ? j.toId : j.fromId));
        return /* @__PURE__ */ s.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ s.jsx("span", { children: j.medium === "electric" ? "Strom" : j.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ s.jsx("strong", { children: (U == null ? void 0 : U.name) || "Verbindung" })
        ] }, j.id);
      }),
      /* @__PURE__ */ s.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Lu = (u, h) => {
  var c;
  const y = u == null ? void 0 : u[h];
  return y && !["unknown", "unavailable"].includes(y.state) ? y.state + ((c = y.attributes) != null && c.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "") : "—";
}, ix = (u) => u === "wohnhaus" ? dg : ["pv_anlage", "wechselrichter"].includes(u) ? N0 : u === "batteriespeicher" ? og : ["schichtspeicher", "warmwasserspeicher"].includes(u) ? hg : zc, nx = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function vg({ d: u, title: h, states: y, onSelect: c }) {
  const f = ix(u.type), p = u.temperatures.find((g) => g.entityId);
  return /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => c(u.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ s.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ s.jsx(f, { size: 16 }) }),
    /* @__PURE__ */ s.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      h || u.name,
      /* @__PURE__ */ s.jsx("small", { children: u.type === "wohnhaus" ? "Gebäude" : u.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ s.jsx("strong", { children: u.entityId ? Lu(y, u.entityId) : p ? Lu(y, p.entityId) : "›" })
  ] });
}
function ax({ w: u, plant: h, states: y, onSelect: c, onSensor: f, time: p }) {
  if (u.enabled === !1) return null;
  const g = h.devices.find((b) => b.id === u.deviceId);
  return u.kind === "device" && g ? /* @__PURE__ */ s.jsx(vg, { d: g, title: u.title || g.name, states: y, onSelect: c }) : u.kind === "clock" ? /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ s.jsx(rg, { size: 15 }),
    /* @__PURE__ */ s.jsx("span", { children: u.title || "Uhrzeit" }),
    /* @__PURE__ */ s.jsx("strong", { children: p })
  ] }) : u.kind === "text" ? /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-text", children: [
    /* @__PURE__ */ s.jsx("strong", { children: u.title }),
    /* @__PURE__ */ s.jsx("p", { children: u.text || "Notiz" })
  ] }) : u.kind === "sensor" ? /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-flow-sidebar-item", onClick: () => u.entityId && f({ entityId: u.entityId, label: u.title }), children: [
    /* @__PURE__ */ s.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ s.jsx(zc, { size: 16 }) }),
    /* @__PURE__ */ s.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      u.title || u.entityId || "Sensor",
      /* @__PURE__ */ s.jsx("small", { children: u.entityId || "Keine Entität" })
    ] }),
    /* @__PURE__ */ s.jsx("strong", { children: Lu(y, u.entityId || "") })
  ] }) : /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-empty", children: [
    u.title,
    ": Bitte Objekt auswählen."
  ] });
}
function sx({ plant: u, states: h, onSelect: y, onSensor: c, onClose: f }) {
  var v;
  const [p, g] = Ne.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  Ne.useEffect(() => {
    const L = window.setInterval(() => g((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(L);
  }, []);
  const b = u.sidebar, j = u.devices.filter((L) => nx.includes(L.type)), U = u.devices.filter((L) => L.type === "wohnhaus"), D = (b == null ? void 0 : b.showAuto) !== !1;
  return /* @__PURE__ */ s.jsxs("aside", { className: "es-flow-sidebar", style: { width: (b == null ? void 0 : b.width) || 205 }, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx(fg, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: f, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ s.jsx(S0, { size: 17 }) })
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    D && j.length === 0 && !((v = b == null ? void 0 : b.widgets) != null && v.length) && /* @__PURE__ */ s.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-list", children: [
      D && j.map((L) => /* @__PURE__ */ s.jsx(vg, { d: L, states: h, onSelect: y }, L.id)),
      ((b == null ? void 0 : b.widgets) || []).map((L) => /* @__PURE__ */ s.jsx(ax, { w: L, plant: u, states: h, onSelect: y, onSensor: c, time: p }, L.id))
    ] }),
    D && U.some((L) => (L.houseAddons || []).some((Z) => Z.enabled !== !1 && Z.kind !== "pv")) && /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ s.jsx("h4", { children: "Gebäude" }),
      U.flatMap((L) => (L.houseAddons || []).filter((Z) => Z.enabled !== !1 && Z.kind !== "pv").map((Z) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => Z.entityId ? c({ entityId: Z.entityId, label: Z.label }) : y(L.id), children: [
        /* @__PURE__ */ s.jsxs("span", { children: [
          Z.kind === "wallbox" ? "ϟ" : Z.kind === "klima" ? "❄" : Z.kind === "grid" ? "⌁" : "◉",
          " ",
          Z.label
        ] }),
        /* @__PURE__ */ s.jsx("b", { children: Z.entityId ? Lu(h, Z.entityId) : "›" })
      ] }, Z.id)))
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const ux = [
  { name: "Wasser & Wärmespeicher", ids: ["wassertank", "schichtspeicher", "warmwasserspeicher"] },
  { name: "Wärmeerzeugung", ids: ["pelletheizung", "holzvergaser", "gasheizung", "oelheizung", "waermepumpe", "solarthermie", "heizstab"] },
  { name: "Pumpen, Ventile & Heizkreis", ids: ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermetauscher", "heizkreis", "waermemengenzaehler"] },
  { name: "Strom & Erzeugung", ids: ["stromnetz", "pv_anlage", "wechselrichter", "batteriespeicher", "stromzaehler", "wallbox", "verbraucher", "windkraftanlage", "wasserkraftanlage"] },
  { name: "Sensorik & Anzeige", ids: ["temperatursensor", "messwertanzeige", "statusanzeige", "diagramm", "textfeld"] }
], ox = (u) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 140 115", "aria-label": u, children: [
  /* @__PURE__ */ s.jsx("defs", { children: /* @__PURE__ */ s.jsxs("linearGradient", { id: "gallery-tank-" + u, x1: "0", x2: "1", children: [
    /* @__PURE__ */ s.jsx("stop", { stopColor: "#385065" }),
    /* @__PURE__ */ s.jsx("stop", { offset: ".46", stopColor: u === "warmwasserspeicher" ? "#c18a65" : "#7793a4" }),
    /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#31485b" })
  ] }) }),
  /* @__PURE__ */ s.jsx("ellipse", { cx: "70", cy: "104", rx: "38", ry: "7", fill: "#060e18", opacity: ".27" }),
  /* @__PURE__ */ s.jsx("rect", { x: "47", y: "26", width: "46", height: "73", rx: "13", fill: "url(#gallery-tank-" + u + ")", stroke: "#b3c9ce", strokeWidth: "1.7" }),
  /* @__PURE__ */ s.jsx("ellipse", { cx: "70", cy: "27", rx: "23", ry: "8", fill: "#92a9b5", stroke: "#cad5d6", strokeWidth: "1.4" }),
  /* @__PURE__ */ s.jsx("ellipse", { cx: "70", cy: "99", rx: "23", ry: "7", fill: "#3c596a" }),
  /* @__PURE__ */ s.jsx("path", { d: "M47 48H93M47 73H93", stroke: "#e1ab83", strokeOpacity: ".46" }),
  /* @__PURE__ */ s.jsx("path", { d: "M47 52H34V63M93 85H106V92", stroke: "#90b3bd", strokeWidth: "5", fill: "none" })
] });
function rx({ template: u, onAdd: h, style: y, opacity: c }) {
  const f = ["schichtspeicher", "warmwasserspeicher"].includes(u.id);
  return /* @__PURE__ */ s.jsxs("div", { className: "studio-graphic-card", children: [
    /* @__PURE__ */ s.jsx("div", { className: "studio-graphic-art", children: /* @__PURE__ */ s.jsx("svg", { viewBox: "0 0 140 115", role: "img", "aria-label": u.label, children: /* @__PURE__ */ s.jsx("g", { opacity: c, children: ["diagramm", "textfeld"].includes(u.id) ? /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("rect", { x: "7", y: "12", width: "126", height: "90", rx: "11", fill: "#192d3e", stroke: "#719eab", strokeOpacity: ".7" }),
      /* @__PURE__ */ s.jsx("path", { d: "M22 20H117", stroke: "#fff", strokeOpacity: ".2" }),
      /* @__PURE__ */ s.jsx("text", { x: "21", y: "39", fontSize: "12", fill: "#e2eff1", children: u.label }),
      u.id === "diagramm" ? /* @__PURE__ */ s.jsxs("g", { children: [
        /* @__PURE__ */ s.jsx("path", { d: "M23 81L45 68L64 74L83 52L103 64L122 42", stroke: "#80d4c3", strokeWidth: "2.8", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }),
        /* @__PURE__ */ s.jsx("text", { x: "24", y: "55", fontSize: "9", fill: "#b9c9d4", children: "Live-Sensor" })
      ] }) : /* @__PURE__ */ s.jsx("g", { children: /* @__PURE__ */ s.jsx("path", { d: "M23 56H110M23 67H102M23 78H85", stroke: "#a8bfcb", strokeWidth: "3", strokeLinecap: "round", opacity: ".8" }) })
    ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(gg, { width: 140, height: 115, style: y }),
      f ? ox(u.id) : /* @__PURE__ */ s.jsx(pg, { type: u.id })
    ] }) }) }) }),
    /* @__PURE__ */ s.jsx("div", { className: "studio-graphic-name", children: u.label }),
    /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => h(u.id), title: u.label + " zur Anlage hinzufügen", children: [
      /* @__PURE__ */ s.jsx(k0, { size: 14 }),
      " Einfügen"
    ] })
  ] });
}
function cx({ onClose: u, onAdd: h }) {
  const [y, c] = Ne.useState("free"), [f, p] = Ne.useState(1);
  return /* @__PURE__ */ s.jsxs("section", { className: "studio-graphics-gallery", role: "region", "aria-label": "Alle Energy Studio Komponentengrafiken", children: [
    /* @__PURE__ */ s.jsxs("header", { className: "studio-graphics-head", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("small", { children: "ENERGY STUDIO · KOMPONENTEN" }),
        /* @__PURE__ */ s.jsx("h2", { children: "Grafikübersicht" }),
        /* @__PURE__ */ s.jsx("p", { children: "Skalierbare 2,5D-Vektorgrafiken. Alle Bauteile kannst du direkt einfügen und später positionieren." })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: u, children: [
        /* @__PURE__ */ s.jsx(Sc, { size: 18 }),
        " Zurück zum Editor"
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "studio-gallery-appearance", children: [
      /* @__PURE__ */ s.jsx("span", { children: "Vorschau aller Grafiken:" }),
      /* @__PURE__ */ s.jsx("div", { className: "studio-gallery-choices", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([g, b]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: y === g ? "active" : "", onClick: () => c(g), children: b }, g)) }),
      /* @__PURE__ */ s.jsxs("label", { children: [
        "Deckkraft ",
        /* @__PURE__ */ s.jsxs("strong", { children: [
          Math.round(f * 100),
          " %"
        ] }),
        /* @__PURE__ */ s.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round(f * 100), onChange: (g) => p(Number(g.target.value) / 100) })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "studio-graphics-scroll", children: ux.map((g) => /* @__PURE__ */ s.jsxs("section", { className: "studio-graphics-section", children: [
      /* @__PURE__ */ s.jsx("h3", { children: g.name }),
      /* @__PURE__ */ s.jsx("div", { className: "studio-graphics-grid", children: g.ids.map((b) => {
        const j = Kl.find((U) => U.id === b);
        return j ? /* @__PURE__ */ s.jsx(rx, { template: j, onAdd: h, style: y, opacity: f }, b) : null;
      }) })
    ] }, g.name)) })
  ] });
}
const ki = () => {
  var u;
  return ((u = crypto.randomUUID) == null ? void 0 : u.call(crypto)) || Math.random().toString(36).slice(2);
}, gc = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, mc = (u, h) => ["wohnhaus", "gebaude"].includes(u) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(u) ? "display" : h, xc = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, bc = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, _u = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, lg = (u) => u === "schichtspeicher" || u === "warmwasserspeicher";
function ig({ value: u, min: h, max: y, onCommit: c }) {
  const [f, p] = Ne.useState(String(Math.round(u)));
  Ne.useEffect(() => p(String(Math.round(u))), [u]);
  const g = () => {
    const b = Number(f);
    Number.isFinite(b) ? c(Math.max(h, Math.min(y, b))) : p(String(Math.round(u)));
  };
  return /* @__PURE__ */ s.jsx(
    "input",
    {
      type: "number",
      min: h,
      max: y,
      value: f,
      onChange: (b) => p(b.target.value),
      onBlur: g,
      onKeyDown: (b) => {
        b.key === "Enter" && b.currentTarget.blur();
      }
    }
  );
}
function dx({ plant: u, states: h, onSave: y, onClose: c, forceSave: f = !1 }) {
  var ls, ta, is, ns, $l, kt, rl, Nt, as, ss, us, Ai, _i, Ci, bl, Oi, Fl, la;
  const [p, g] = Ce.useState(() => structuredClone(u)), [b, j] = Ce.useState(null), [U, D] = Ce.useState(null), [v, L] = Ce.useState(null), [Z, ue] = Ce.useState(!1), [ce, J] = Ce.useState([]), [re, xe] = Ce.useState(!1), [Se, Ue] = Ce.useState(!1), [Xe, Te] = Ce.useState(!1), [de, pe] = Ce.useState(null), [Ie, le] = Ce.useState(null), [ze, $e] = Ce.useState("all"), [Fe, ft] = Ce.useState(""), [Le, Q] = Ce.useState(!1), [se, ae] = Ce.useState(!1), [Ae, ie] = Ce.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [At, Pe] = Ce.useState(!0), [ul, z] = Ce.useState(!0), [V, te] = Ce.useState(!1), [ee, ye] = Ce.useState(!1), we = Ce.useMemo(() => Object.entries(h || {}).filter(([r]) => r.startsWith("sensor.") || r.startsWith("binary_sensor.") || r.startsWith("switch.") || r.startsWith("number.")).slice(0, 2e3), [h]), Ee = Ce.useMemo(() => Kl.filter((r) => (ze === "all" || mc(r.id, r.kind) === ze) && r.label.toLowerCase().includes(Fe.toLowerCase())), [ze, Fe]), C = p.devices.find((r) => r.id === b), I = p.lines.find((r) => r.id === U), T = (p.freeLines || []).find((r) => r.id === v), E = (r) => {
    g((m) => r(m)), Q(!0);
  }, H = (r) => {
    b && E((m) => ({ ...m, devices: m.devices.map((w) => w.id === b ? { ...w, ...r } : w) }));
  }, X = (r) => {
    U && E((m) => ({ ...m, lines: m.lines.map((w) => w.id === U ? { ...w, ...r } : w) }));
  }, q = (r) => {
    v && E((m) => ({ ...m, freeLines: (m.freeLines || []).map((w) => w.id === v ? { ...w, ...r } : w) }));
  }, Y = (r) => E((m) => {
    var w, G, W;
    return { ...m, sidebar: { width: ((w = m.sidebar) == null ? void 0 : w.width) || 205, widgets: ((G = m.sidebar) == null ? void 0 : G.widgets) || [], showAuto: ((W = m.sidebar) == null ? void 0 : W.showAuto) ?? !0, ...r } };
  }), he = (r, m) => {
    var w;
    return Y({ widgets: (((w = p.sidebar) == null ? void 0 : w.widgets) || []).map((G) => G.id === r ? { ...G, ...m } : G) });
  }, Re = (r) => E((m) => {
    var w, G, W;
    return { ...m, bottomPanel: { tiles: ((w = m.bottomPanel) == null ? void 0 : w.tiles) || [], showHeading: ((G = m.bottomPanel) == null ? void 0 : G.showHeading) ?? !0, heading: ((W = m.bottomPanel) == null ? void 0 : W.heading) || "Auf einen Blick", ...r } };
  }), Ze = (r, m) => E((w) => {
    var G;
    return { ...w, bottomPanel: { ...w.bottomPanel, tiles: (((G = w.bottomPanel) == null ? void 0 : G.tiles) || []).map((W) => W.id === r ? { ...W, ...m } : W) } };
  }), Jl = (r) => {
    var G;
    const m = { sensor: "Sensorwert", chart: "Verlaufsdiagramm", group: "Mehrere Messwerte", text: "Infotext", link: "Dashboard öffnen" }, w = {
      id: ki(),
      kind: r,
      title: m[r],
      category: r === "link" ? "gebaeude" : "energie",
      size: r === "group" || r === "chart" ? "medium" : "small",
      enabled: !0,
      ...r === "chart" ? { hours: 24 } : {},
      ...r === "group" ? { entityIds: [] } : {},
      ...r === "text" ? { text: "Meine Information" } : {},
      ...r === "link" ? { path: "/lovelace/0", text: "Zur Übersicht" } : {}
    };
    Re({ tiles: [...((G = p.bottomPanel) == null ? void 0 : G.tiles) || [], w] }), ie("Neue Glaskachel hinzugefügt. Entität, Größe und Anzeige rechts konfigurieren, dann speichern.");
  }, xl = (r, m) => {
    var $;
    const w = (($ = p.bottomPanel) == null ? void 0 : $.tiles) || [], G = r + m;
    if (G < 0 || G >= w.length) return;
    const W = [...w];
    [W[r], W[G]] = [W[G], W[r]], Re({ tiles: W });
  }, $t = async (r, m) => {
    if (!(!C || C.type !== "wohnhaus")) {
      if (!m.type.startsWith("image/")) {
        ie("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const w = URL.createObjectURL(m), G = new Image();
        try {
          G.src = w, await G.decode();
        } finally {
          URL.revokeObjectURL(w);
        }
        const W = Math.min(1, 1600 / Math.max(G.naturalWidth, G.naturalHeight)), $ = document.createElement("canvas");
        $.width = Math.round(G.naturalWidth * W), $.height = Math.round(G.naturalHeight * W);
        const qe = $.getContext("2d");
        if (!qe) throw Error("Canvas nicht verfügbar");
        qe.drawImage(G, 0, 0, $.width, $.height);
        const ht = $.toDataURL("image/jpeg", 0.84);
        if (ht.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        H({ houseImages: { ...C.houseImages, [r]: ht } }), ie((r === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (w) {
        ie("Bild konnte nicht geladen werden: " + (w instanceof Error ? w.message : "Dateifehler"));
      }
    }
  }, Wl = async (r) => {
    if (!C) return;
    const m = C.id;
    if (!["image/png", "image/webp", "image/jpeg"].includes(r.type)) {
      ie("Bitte ein PNG, WebP oder JPG verwenden. Transparenz bleibt bei PNG/WebP erhalten.");
      return;
    }
    try {
      const w = await new Promise((G, W) => {
        const $ = new FileReader();
        $.onerror = () => W(Error("Lesefehler")), $.onload = () => G(String($.result || "")), $.readAsDataURL(r);
      });
      if (w.length > 18e5) throw Error("Maximal 1,3 MB. Bitte als komprimiertes WebP speichern.");
      E((G) => ({ ...G, devices: G.devices.map((W) => W.id === m ? { ...W, artImage: w } : W) })), ie("3D-Objektbild übernommen. Transparenz und Perspektive bleiben erhalten. Bitte speichern.");
    } catch (w) {
      ie("Objektbild konnte nicht übernommen werden: " + (w instanceof Error ? w.message : "Dateifehler"));
    }
  }, Ht = (r, m) => {
    if (!C) return;
    const w = C.ports.map((G) => G.id === r ? { ...G, ...m } : G);
    H({ ports: w });
  }, ol = (r, m) => {
    C && H({ temperatures: C.temperatures.map((w) => w.id === r ? { ...w, ...m } : w) });
  }, Et = (r) => {
    const m = p.devices.length, w = p.devices.find(($) => $.id === b && $.type === "gebaude"), G = r !== "gebaude" && r !== "wohnhaus" ? w : void 0, W = xg(r, G ? G.x + 70 : 55 + m % 5 * 170, G ? G.y + 95 : 65 + Math.floor(m / 5) % 3 * 160);
    G && (W.parentId = G.id), E(($) => ({ ...$, devices: [...$.devices, W] })), j(W.id), D(null), L(null), xe(!1), z(!0), ie("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, Mt = (r, m) => {
    if (!Ie) {
      le({ device: r, port: m }), ie("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const w = eg(p, Ie.device, Ie.port, r, m);
      E((G) => ({ ...G, lines: [...G.lines, w] })), D(w.id), L(null), j(null), xe(!1), ie("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (w) {
      ie(w instanceof Error ? w.message : "Verbindung nicht möglich");
    }
    le(null);
  }, Fn = async () => {
    ae(!0);
    try {
      await y($a(p)), Q(!1), c();
    } catch (r) {
      ie("Speichern fehlgeschlagen: " + (r instanceof Error ? r.message : "Bitte erneut versuchen"));
    } finally {
      ae(!1);
    }
  }, Ti = () => {
    C ? (E((r) => ({ ...r, lines: r.lines.filter((m) => m.fromId !== C.id && m.toId !== C.id), devices: r.devices.filter((m) => m.id !== C.id).map((m) => m.parentId === C.id ? { ...m, parentId: void 0 } : m) })), j(null)) : I ? (E((r) => ({ ...r, lines: r.lines.filter((m) => m.id !== I.id) })), D(null)) : T && (E((r) => ({ ...r, freeLines: (r.freeLines || []).filter((m) => m.id !== T.id) })), L(null));
  }, Du = () => {
    const r = new Blob([JSON.stringify(p, null, 2)], { type: "application/json" }), m = URL.createObjectURL(r), w = document.createElement("a");
    w.href = m, w.download = "energy-studio-anlage.json", w.click(), setTimeout(() => URL.revokeObjectURL(m), 2e3);
  }, Fa = async (r) => {
    var w;
    const m = (w = r.currentTarget.files) == null ? void 0 : w[0];
    if (m) {
      try {
        const G = $a(JSON.parse(await m.text()));
        g(G), Q(!0), j(null), D(null), le(null), ie("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (G) {
        ie(G instanceof Error ? G.message : "Ungültige JSON-Datei");
      }
      r.currentTarget.value = "";
    }
  }, Il = (r, m) => {
    I && X({ sensors: I.sensors.map((w) => w.id === r ? { ...w, ...m } : w) });
  }, Pn = () => {
    var m;
    if (!C) return;
    const r = ((m = Kl.find((w) => w.id === C.type)) == null ? void 0 : m.kind) === "electric" ? "electric" : "thermal";
    H({ ports: [...C.ports, { id: ki(), label: "Neuer Anschluss", medium: r, role: "neutral", side: "right", height: 50, x: 50, y: 50 }] });
  }, ea = (r) => {
    C && (H({ ports: C.ports.filter((m) => m.id !== r) }), E((m) => ({ ...m, lines: m.lines.filter((w) => !(w.fromId === C.id && w.fromPort === r) && !(w.toId === C.id && w.toPort === r)) })));
  }, Hu = (r, m, w, G) => {
    try {
      const W = eg(p, r, m, w, G);
      E(($) => ({ ...$, lines: [...$.lines, W] })), D(W.id), j(null), le(null), z(!0), ie("Verbindung erstellt");
    } catch (W) {
      ie(W instanceof Error ? W.message : "Verbindung nicht möglich");
    }
  }, Uu = (r) => {
    Ue(!1), ue(!1), J([]), D(r), L(null), j(null), xe(!1), z(!0);
  }, _t = (r) => {
    Ue(!1), ue(!1), J([]), L(r), D(null), j(null), xe(!1), z(!0);
  }, Pa = (r) => {
    if (r.length < 2) return;
    const m = r.slice(0, 40).map((G) => ({ x: Math.round(G.x), y: Math.round(G.y) })), w = { id: ki(), name: "Neonleitung", color: "#6ad9ff", width: 3, glow: !0, points: m };
    E((G) => ({ ...G, freeLines: [...G.freeLines || [], w] })), L(w.id), D(null), j(null), ue(!1), J([]), z(!0), ie("Neonleitung direkt im Hausbild gezeichnet. Farbe und Stärke rechts einstellen. Danach Speichern.");
  }, es = () => {
    if (ce.length < 2) {
      ie("Mindestens zwei Stellen im Bild anklicken oder mit gedrückter Maus eine Linie zeichnen.");
      return;
    }
    Pa(ce);
  }, ts = () => {
    ue(!0), J([]), j(null), D(null), L(null), le(null), xe(!1), ie("ZEICHNEN: Auf das Hausbild klicken für Eckpunkte oder mit gedrückter Maustaste eine Linie frei ziehen. Anschließend „Fertig“.");
  }, an = (r) => {
    Ue(!1), ue(!1), J([]), j(r), D(null), L(null), xe(!1), z(!0);
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ s.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ s.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ s.jsxs("span", { className: "studio-toolbar-count", children: [
        p.devices.length,
        " Objekte · ",
        p.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ s.jsx("button", { title: "Komponenten", onClick: () => Pe((r) => !r), type: "button", children: "＋" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: Xe ? "studio-active" : "", onClick: () => Te((r) => !r), title: "Alle 3D-Komponentengrafiken ansehen", children: "▦ Grafikübersicht" }),
      /* @__PURE__ */ s.jsx("button", { title: "Eigenschaften", onClick: () => z((r) => !r), type: "button", children: "⚙" }),
      /* @__PURE__ */ s.jsx("button", { title: "Sidebar bearbeiten", className: re ? "studio-active" : "", onClick: () => {
        xe(!0), Ue(!1), j(null), D(null), L(null), z(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ s.jsx("button", { title: "Untere Glas-Kacheln bearbeiten", className: Se ? "studio-active" : "", onClick: () => {
        Ue(!0), xe(!1), j(null), D(null), L(null), ue(!1), J([]), z(!0);
      }, type: "button", children: "▦ Untere Kacheln" }),
      /* @__PURE__ */ s.jsx("button", { title: "Im Hausbild frei zeichnen", className: Z ? "studio-active" : "", onClick: Z ? () => {
        ue(!1), J([]), ie("Zeichnen abgebrochen.");
      } : ts, type: "button", children: Z ? "✕ Zeichnen abbrechen" : "✎ Leitung zeichnen" }),
      Z && /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-save", onClick: es, disabled: ce.length < 2, children: "✓ Leitung fertig" }),
      Z && ce.length > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => J((r) => r.slice(0, -1)), children: "↶ Letzter Punkt" }),
      /* @__PURE__ */ s.jsx("button", { title: "Anlage als JSON sichern", onClick: Du, type: "button", children: "↓" }),
      /* @__PURE__ */ s.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ s.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (r) => {
          Fa(r);
        } })
      ] }),
      /* @__PURE__ */ s.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (g({ schema: 2, name: p.name, devices: [], lines: [] }), Q(!0), j(null), D(null), le(null), ie("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ s.jsx("button", { className: "studio-save", type: "button", onClick: Fn, disabled: !Le && !f || se, children: se ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ s.jsx("button", { className: "studio-close", type: "button", onClick: c, children: "Schließen" })
    ] }),
    Xe ? /* @__PURE__ */ s.jsx(cx, { onClose: () => Te(!1), onAdd: (r) => {
      Et(r), Te(!1);
    } }) : /* @__PURE__ */ s.jsxs("div", { className: "studio-panels", children: [
      At && /* @__PURE__ */ s.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ s.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ s.jsx("span", { className: "studio-palette-count", children: Ee.length })
        ] }),
        /* @__PURE__ */ s.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: Fe, onChange: (r) => ft(r.target.value) }),
        /* @__PURE__ */ s.jsx("div", { className: "studio-category-nav", children: Object.entries(gc).map(([r, m]) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: ze === r ? "active" : "", onClick: () => $e(r), children: [
          r === "all" ? "▦" : xc[r],
          " ",
          /* @__PURE__ */ s.jsx("span", { children: m })
        ] }, r)) }),
        /* @__PURE__ */ s.jsx("div", { className: "studio-catalog", children: (ze === "all" && !Fe ? Object.keys(gc).filter((r) => r !== "all") : ["results"]).map((r) => /* @__PURE__ */ s.jsxs("section", { className: "studio-catalog-section", children: [
          r !== "results" && /* @__PURE__ */ s.jsxs("h4", { children: [
            xc[r],
            " ",
            gc[r]
          ] }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-catalog-items", children: Ee.filter((m) => r === "results" || mc(m.id, m.kind) === r).map((m) => /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => Et(m.id), children: [
            /* @__PURE__ */ s.jsx("span", { className: "studio-item-symbol", children: xc[mc(m.id, m.kind)] }),
            /* @__PURE__ */ s.jsx("span", { children: m.label }),
            /* @__PURE__ */ s.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, m.id)) })
        ] }, r)) })
      ] }),
      /* @__PURE__ */ s.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ s.jsx("strong", { children: p.name }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-zoom-control", title: "Darstellungszoom in Home Assistant", children: [
            "HA-Zoom ",
            (p.canvasZoom ?? 1).toFixed(1),
            "×",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: ".5", max: "2.5", step: ".1", value: p.canvasZoom ?? 1, onChange: (r) => E((m) => ({ ...m, canvasZoom: Number(r.target.value) })) })
          ] }),
          /* @__PURE__ */ s.jsx("span", { children: Z ? "Zeichnen: klicken = Eckpunkt · Maus ziehen = Freihand" : Ie ? "● Zielanschluss wählen" : "Objekte · Neonleitungen · Sensoren ziehen" }),
          /* @__PURE__ */ s.jsxs("div", { className: "studio-view-shift", children: [
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Bild X ",
              /* @__PURE__ */ s.jsx("input", { type: "number", step: "10", value: p.canvasShiftX ?? 0, onChange: (r) => E((m) => ({ ...m, canvasShiftX: Number(r.target.value) || 0 })) })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Bild Y ",
              /* @__PURE__ */ s.jsx("input", { type: "number", step: "10", value: p.canvasShiftY ?? 0, onChange: (r) => E((m) => ({ ...m, canvasShiftY: Number(r.target.value) || 0 })) })
            ] })
          ] }),
          Ie && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            le(null), ie("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ s.jsx(
          yg,
          {
            plant: p,
            states: h,
            editing: !0,
            selectedDevice: b,
            selectedLine: U,
            selectedFreeLine: v,
            drawing: Z,
            drawingPoints: ce,
            onDrawPoint: (r) => J((m) => m.length < 40 ? [...m, r] : m),
            onDrawStroke: (r) => Pa(r),
            onPickFreeLine: _t,
            onMoveFreePoint: (r, m, w) => E((G) => ({ ...G, freeLines: (G.freeLines || []).map((W) => W.id === r ? { ...W, points: W.points.map(($, qe) => qe === m ? w : $) } : W) })),
            onPickHouseAddon: (r, m) => {
              j(r), pe(m), xe(!1), z(!0);
            },
            onMoveHouseAddon: (r, m, w, G) => E((W) => ({ ...W, devices: W.devices.map(($) => $.id === r ? { ...$, houseAddons: ($.houseAddons || []).map((qe) => qe.id === m ? { ...qe, x: w, y: G } : qe) } : $) })),
            onPickDevice: an,
            onPickLine: Uu,
            onPickPort: Mt,
            onConnectPorts: Hu,
            portEditing: ee && !!b,
            onMovePort: (r, m, w, G) => E((W) => ({ ...W, devices: W.devices.map(($) => $.id === r ? { ...$, ports: $.ports.map((qe) => qe.id === m ? { ...qe, x: w, y: G } : qe) } : $) })),
            onAddPortAt: (r, m, w) => E((G) => ({ ...G, devices: G.devices.map((W) => {
              var $;
              return W.id === r ? { ...W, ports: [...W.ports, { id: ki(), label: "Bildanschluss", medium: (($ = Kl.find((qe) => qe.id === W.type)) == null ? void 0 : $.kind) === "electric" ? "electric" : "thermal", role: "neutral", side: "left", height: 50, x: m, y: w }] } : W;
            }) })),
            onPickLineSensor: (r, m) => {
              D(r), z(!0);
            },
            onMoveDevice: (r, m, w) => E((G) => {
              const W = G.devices.find((ht) => ht.id === r);
              if (!W) return G;
              const $ = m - W.x, qe = w - W.y;
              return { ...G, devices: G.devices.map((ht) => ht.id === r ? { ...ht, x: m, y: w } : W.type === "gebaude" && ht.parentId === r ? { ...ht, x: ht.x + $, y: ht.y + qe } : ht) };
            }),
            onAssignParent: (r, m) => E((w) => ({ ...w, devices: w.devices.map((G) => G.id === r ? { ...G, parentId: m } : G) })),
            onResizeDevice: (r, m, w) => E((G) => ({ ...G, devices: G.devices.map((W) => W.id === r ? { ...W, width: m, height: w } : W) })),
            onMoveWaypoint: (r, m, w) => E((G) => ({ ...G, lines: G.lines.map((W) => W.id === r ? { ...W, waypoints: W.waypoints.map(($, qe) => qe === m ? w : $) } : W) })),
            onAddWaypoint: (r, m) => E((w) => ({ ...w, lines: w.lines.map((G) => G.id === r ? { ...G, waypoints: [...G.waypoints, m] } : G) }))
          }
        ) }),
        Se && /* @__PURE__ */ s.jsxs("div", { className: "studio-bottom-preview", children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Vorschau der unteren Kacheln" }),
          /* @__PURE__ */ s.jsxs("div", { className: "studio-bottom-preview-grid", children: [
            (((ls = p.bottomPanel) == null ? void 0 : ls.tiles) || []).filter((r) => r.enabled !== !1).map((r) => /* @__PURE__ */ s.jsxs("div", { className: "studio-bottom-preview-tile " + (r.size || "small"), children: [
              /* @__PURE__ */ s.jsx("span", { children: r.category || "energie" }),
              /* @__PURE__ */ s.jsx("b", { children: r.title }),
              /* @__PURE__ */ s.jsx("small", { children: r.kind === "link" ? r.path || "Dashboard" : r.kind === "text" ? r.text || "Infotext" : r.kind === "group" ? (r.entityIds || []).filter(Boolean).length + " Sensoren" : r.entityId || "Sensor auswählen" })
            ] }, r.id)),
            !(((ta = p.bottomPanel) == null ? void 0 : ta.tiles) || []).some((r) => r.enabled !== !1) && /* @__PURE__ */ s.jsx("span", { children: "Füge rechts eine Kachel hinzu." })
          ] })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "studio-message", children: Ae })
      ] }),
      ul && /* @__PURE__ */ s.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ s.jsx("h3", { children: Se ? "Glas-Kacheln" : re ? "Seitenleiste" : "Eigenschaften" }),
        Se ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form studio-bottom-editor", children: [
          /* @__PURE__ */ s.jsx("p", { className: "studio-kind", children: "Zusätzliche Kacheln unter dem Anlagenbild · individuell pro Energy-Studio-Karte" }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Überschrift anzeigen" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: ((is = p.bottomPanel) == null ? void 0 : is.showHeading) !== !1, onChange: (r) => Re({ showHeading: r.target.checked }) })
          ] }),
          ((ns = p.bottomPanel) == null ? void 0 : ns.showHeading) !== !1 && /* @__PURE__ */ s.jsxs("label", { children: [
            "Bereichstitel",
            /* @__PURE__ */ s.jsx("input", { value: (($l = p.bottomPanel) == null ? void 0 : $l.heading) || "Auf einen Blick", onChange: (r) => Re({ heading: r.target.value }) })
          ] }),
          /* @__PURE__ */ s.jsx("strong", { children: "Neue Kachel hinzufügen" }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-bottom-add-buttons", children: [["sensor", "Livewert"], ["chart", "Diagramm"], ["group", "Mehrfachwerte"], ["text", "Text"], ["link", "Navigation"]].map(([r, m]) => /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => Jl(r), children: [
            "＋ ",
            m
          ] }, r)) }),
          /* @__PURE__ */ s.jsx("small", { children: "Sensor- und Diagrammkacheln öffnen beim Anklicken ihre Details. Navigationskacheln wechseln zu einer HA-Dashboard-Adresse." }),
          (((kt = p.bottomPanel) == null ? void 0 : kt.tiles) || []).map((r, m) => {
            var w, G, W;
            return /* @__PURE__ */ s.jsxs("details", { className: "studio-accordion studio-bottom-tile-editor", open: void 0, children: [
              /* @__PURE__ */ s.jsxs("summary", { children: [
                /* @__PURE__ */ s.jsx("span", { className: "studio-bottom-tile-index", children: m + 1 }),
                " ",
                r.title || "Unbenannt",
                " ",
                /* @__PURE__ */ s.jsx("span", { className: "studio-tile-meta", children: r.kind })
              ] }),
              /* @__PURE__ */ s.jsxs("div", { className: "studio-bottom-edit-controls", children: [
                /* @__PURE__ */ s.jsx("button", { type: "button", disabled: m === 0, onClick: () => xl(m, -1), children: "↑ Nach oben" }),
                /* @__PURE__ */ s.jsx("button", { type: "button", disabled: m === (((w = p.bottomPanel) == null ? void 0 : w.tiles) || []).length - 1, onClick: () => xl(m, 1), children: "↓ Nach unten" }),
                /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: () => Re({ tiles: p.bottomPanel.tiles.filter(($) => $.id !== r.id) }), children: "Entfernen" })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ s.jsx("span", { children: "Kachel anzeigen" }),
                /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.enabled !== !1, onChange: ($) => Ze(r.id, { enabled: $.target.checked }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Titel",
                /* @__PURE__ */ s.jsx("input", { value: r.title, onChange: ($) => Ze(r.id, { title: $.target.value }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Bereich",
                /* @__PURE__ */ s.jsxs("select", { value: r.category || "energie", onChange: ($) => Ze(r.id, { category: $.target.value }), children: [
                  /* @__PURE__ */ s.jsx("option", { value: "energie", children: "Energie" }),
                  /* @__PURE__ */ s.jsx("option", { value: "heizung", children: "Heizung" }),
                  /* @__PURE__ */ s.jsx("option", { value: "wasser", children: "Wasser" }),
                  /* @__PURE__ */ s.jsx("option", { value: "gebaeude", children: "Gebäude" }),
                  /* @__PURE__ */ s.jsx("option", { value: "sonstiges", children: "Sonstiges" })
                ] })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Breite",
                /* @__PURE__ */ s.jsxs("select", { value: r.size || "small", onChange: ($) => Ze(r.id, { size: $.target.value }), children: [
                  /* @__PURE__ */ s.jsx("option", { value: "small", children: "Klein" }),
                  /* @__PURE__ */ s.jsx("option", { value: "medium", children: "Mittel" }),
                  /* @__PURE__ */ s.jsx("option", { value: "wide", children: "Breit" })
                ] })
              ] }),
              (r.kind === "sensor" || r.kind === "chart") && /* @__PURE__ */ s.jsxs("label", { children: [
                "Home-Assistant-Entität",
                /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: r.entityId || "", onChange: ($) => Ze(r.id, { entityId: $.target.value }) })
              ] }),
              r.kind === "sensor" && /* @__PURE__ */ s.jsxs("label", { children: [
                "Einheit überschreiben (optional)",
                /* @__PURE__ */ s.jsx("input", { placeholder: "Automatisch", value: r.unit || "", maxLength: 20, onChange: ($) => Ze(r.id, { unit: $.target.value }) })
              ] }),
              r.kind === "chart" && /* @__PURE__ */ s.jsxs("label", { children: [
                "Diagramm-Zeitraum",
                /* @__PURE__ */ s.jsxs("select", { value: r.hours || 24, onChange: ($) => Ze(r.id, { hours: Number($.target.value) }), children: [
                  /* @__PURE__ */ s.jsx("option", { value: 6, children: "6 Stunden" }),
                  /* @__PURE__ */ s.jsx("option", { value: 24, children: "24 Stunden" }),
                  /* @__PURE__ */ s.jsx("option", { value: 168, children: "7 Tage" })
                ] })
              ] }),
              r.kind === "group" && /* @__PURE__ */ s.jsxs("div", { className: "studio-bottom-group-inputs", children: [
                /* @__PURE__ */ s.jsx("strong", { children: "Messwerte (bis zu 6)" }),
                Array.from({ length: Math.max(3, ((G = r.entityIds) == null ? void 0 : G.length) || 0) }, ($, qe) => {
                  var ht;
                  return /* @__PURE__ */ s.jsxs("label", { children: [
                    "Sensor ",
                    qe + 1,
                    /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: ((ht = r.entityIds) == null ? void 0 : ht[qe]) || "", onChange: (ia) => {
                      const Pl = [...r.entityIds || []];
                      for (; Pl.length <= qe; ) Pl.push("");
                      Pl[qe] = ia.target.value, Ze(r.id, { entityIds: Pl });
                    } })
                  ] }, qe);
                }),
                (((W = r.entityIds) == null ? void 0 : W.length) || 0) < 6 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => Ze(r.id, { entityIds: [...r.entityIds || [], ""] }), children: "＋ Weiterer Sensor" })
              ] }),
              (r.kind === "text" || r.kind === "link") && /* @__PURE__ */ s.jsxs("label", { children: [
                r.kind === "text" ? "Infotext" : "Beschreibung",
                /* @__PURE__ */ s.jsx("textarea", { rows: 3, value: r.text || "", maxLength: 1e3, onChange: ($) => Ze(r.id, { text: $.target.value }) })
              ] }),
              r.kind === "link" && /* @__PURE__ */ s.jsxs("label", { children: [
                "HA-Dashboard-Pfad (z. B. /lovelace/heizung)",
                /* @__PURE__ */ s.jsx("input", { placeholder: "/lovelace/heizung", value: r.path || "", onChange: ($) => Ze(r.id, { path: $.target.value }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Akzentfarbe",
                /* @__PURE__ */ s.jsx("input", { type: "color", value: r.color || "#89cabc", onChange: ($) => Ze(r.id, { color: $.target.value }) })
              ] })
            ] }, r.id);
          }),
          !(((rl = p.bottomPanel) == null ? void 0 : rl.tiles) || []).length && /* @__PURE__ */ s.jsx("p", { className: "studio-empty", children: "Hier erscheinen deine zusätzlichen Karten, zum Beispiel PV-Ertrag, Speichertemperatur oder der Link zur Heizungsseite." })
        ] }) : re ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form studio-sidebar-editor", children: [
          /* @__PURE__ */ s.jsx("p", { className: "studio-kind", children: "Sidebar · eigene Einstellungen pro Dashboard-Karte" }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Breite: ",
            ((Nt = p.sidebar) == null ? void 0 : Nt.width) || 205,
            " px",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((as = p.sidebar) == null ? void 0 : as.width) || 205, onChange: (r) => Y({ width: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: ((ss = p.sidebar) == null ? void 0 : ss.showAuto) !== !1, onChange: (r) => Y({ showAuto: r.target.checked }) })
          ] }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            const r = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            Y({ showAuto: !1, widgets: p.devices.filter((m) => r.includes(m.type)).map((m) => ({ id: ki(), kind: "device", title: m.name, deviceId: m.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((r) => /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => {
            var m;
            return Y({ widgets: [...((m = p.sidebar) == null ? void 0 : m.widgets) || [], { id: ki(), kind: r, title: r === "device" ? "Gerät" : r === "sensor" ? "Livewert" : r === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            r === "device" ? "Gerät" : r === "sensor" ? "Sensor" : r === "clock" ? "Uhrzeit" : "Text"
          ] }, r)) }),
          (((us = p.sidebar) == null ? void 0 : us.widgets) || []).map((r, m) => /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ s.jsxs("strong", { children: [
                m + 1,
                ". ",
                r.title
              ] }),
              /* @__PURE__ */ s.jsx("button", { title: "Entfernen", type: "button", onClick: () => Y({ widgets: p.sidebar.widgets.filter((w) => w.id !== r.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ s.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.enabled !== !1, onChange: (w) => he(r.id, { enabled: w.target.checked }) })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ s.jsx("input", { value: r.title, onChange: (w) => he(r.id, { title: w.target.value }) })
            ] }),
            r.kind === "device" && /* @__PURE__ */ s.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ s.jsxs("select", { value: r.deviceId || "", onChange: (w) => he(r.id, { deviceId: w.target.value }), children: [
                /* @__PURE__ */ s.jsx("option", { value: "", children: "Bitte auswählen" }),
                p.devices.map((w) => /* @__PURE__ */ s.jsx("option", { value: w.id, children: w.name }, w.id))
              ] })
            ] }),
            r.kind === "sensor" && /* @__PURE__ */ s.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: r.entityId || "", onChange: (w) => he(r.id, { entityId: w.target.value }) })
            ] }),
            r.kind === "text" && /* @__PURE__ */ s.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ s.jsx("textarea", { rows: 3, value: r.text || "", maxLength: 400, onChange: (w) => he(r.id, { text: w.target.value }) })
            ] }),
            /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ s.jsx("button", { type: "button", disabled: m === 0, onClick: () => {
                const w = [...p.sidebar.widgets];
                [w[m - 1], w[m]] = [w[m], w[m - 1]], Y({ widgets: w });
              }, children: "↑" }),
              /* @__PURE__ */ s.jsx("button", { type: "button", disabled: m === p.sidebar.widgets.length - 1, onClick: () => {
                const w = [...p.sidebar.widgets];
                [w[m], w[m + 1]] = [w[m + 1], w[m]], Y({ widgets: w });
              }, children: "↓" })
            ] })
          ] }, r.id))
        ] }) : C ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ s.jsx("p", { className: "studio-kind", children: (Ai = Kl.find((r) => r.id === C.type)) == null ? void 0 : Ai.label }),
          C.type !== "gebaude" && /* @__PURE__ */ s.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ s.jsxs("select", { value: C.parentId || "", onChange: (r) => H({ parentId: r.target.value || void 0 }), children: [
              /* @__PURE__ */ s.jsx("option", { value: "", children: "Ohne Gruppe" }),
              p.devices.filter((r) => r.type === "gebaude").map((r) => /* @__PURE__ */ s.jsx("option", { value: r.id, children: r.name }, r.id))
            ] })
          ] }),
          C.type === "gebaude" && /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ s.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ s.jsxs("small", { children: [
              p.devices.filter((r) => r.parentId === C.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => Pe(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          C.type === "wohnhaus" && /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ s.jsx("strong", { children: "⌂ Tag- und Nachtansicht" }),
            /* @__PURE__ */ s.jsx("small", { children: "Deine Hausbilder bleiben privat in der Anlagenkonfiguration und werden nicht im öffentlichen GitHub-Repository gespeichert. Für Synchronisation die HA-Integration verwenden." }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Helles Tagesbild",
              /* @__PURE__ */ s.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (r) => {
                var w;
                const m = (w = r.currentTarget.files) == null ? void 0 : w[0];
                m && $t("day", m), r.currentTarget.value = "";
              } })
            ] }),
            ((_i = C.houseImages) == null ? void 0 : _i.day) && /* @__PURE__ */ s.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ s.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => H({ houseImages: { ...C.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ s.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (r) => {
                var w;
                const m = (w = r.currentTarget.files) == null ? void 0 : w[0];
                m && $t("night", m), r.currentTarget.value = "";
              } })
            ] }),
            ((Ci = C.houseImages) == null ? void 0 : Ci.night) && /* @__PURE__ */ s.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ s.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => H({ houseImages: { ...C.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ s.jsxs("select", { value: ((bl = C.houseImages) == null ? void 0 : bl.mode) || "auto", onChange: (r) => H({ houseImages: { ...C.houseImages, mode: r.target.value } }), children: [
                /* @__PURE__ */ s.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ s.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ s.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((Oi = C.houseImages) == null ? void 0 : Oi.mode) || "auto") === "auto" && /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "23", value: ((Fl = C.houseImages) == null ? void 0 : Fl.dayFrom) ?? 7, onChange: (r) => H({ houseImages: { ...C.houseImages, dayFrom: Math.min(23, Math.max(0, Number(r.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "23", value: ((la = C.houseImages) == null ? void 0 : la.nightFrom) ?? 19, onChange: (r) => H({ houseImages: { ...C.houseImages, nightFrom: Math.min(23, Math.max(0, Number(r.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ s.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ s.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ s.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ s.jsx("div", { className: "studio-addon-actions", children: Object.keys(bc).filter((r) => r !== "pv").map((r) => /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => H({ houseAddons: [...C.houseAddons || [], { id: ki(), kind: r, label: bc[r] + " " + ((C.houseAddons || []).filter((m) => m.kind === r).length + 1), x: r === "sensor" ? 45 : r === "wallbox" ? 79 : r === "klima" ? 65 : r === "grid" ? 10 : 65, y: r === "sensor" ? 48 : r === "wallbox" ? 70 : r === "klima" ? 74 : r === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              bc[r]
            ] }, r)) }),
            (C.houseAddons || []).map((r) => /* @__PURE__ */ s.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ s.jsxs("summary", { children: [
                de === r.id ? "◎ " : r.enabled === !1 ? "○ " : "● ",
                r.label
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ s.jsx("input", { value: r.label, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, label: m.target.value } : w) }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ s.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.enabled !== !1, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, enabled: m.target.checked } : w) }) })
              ] }),
              /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "100", value: r.x, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, x: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : w) }) })
                ] }),
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "100", value: r.y, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, y: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : w) }) })
                ] })
              ] }),
              r.kind !== "sensor" && r.kind !== "pv" && /* @__PURE__ */ s.jsxs("label", { children: [
                "Symbolgröße ",
                r.size || 1,
                "×",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: r.size || 1, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, size: Number(m.target.value) } : w) }) })
              ] }),
              r.kind !== "sensor" && /* @__PURE__ */ s.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "Sockel"], ["frame", "Rahmen"]].map(([m, w]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: (r.visualStyle || "free") === m ? "active" : "", onClick: () => H({ houseAddons: C.houseAddons.map((G) => G.id === r.id ? { ...G, visualStyle: m } : G) }), children: w }, m)) }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Deckkraft: ",
                Math.round((r.visualOpacity ?? 1) * 100),
                " %",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((r.visualOpacity ?? 1) * 100), onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, visualOpacity: Number(m.target.value) / 100 } : w) }) })
              ] }),
              r.kind !== "sensor" && /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ s.jsx("span", { children: "Objektschatten" }),
                /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.visualShadow !== !1, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, visualShadow: m.target.checked } : w) }) })
              ] }),
              r.kind === "sensor" && /* @__PURE__ */ s.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ s.jsx("select", { value: r.display || "value", onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, display: m.target.value } : w) }), children: Object.entries(_u).map(([m, w]) => /* @__PURE__ */ s.jsx("option", { value: m, children: w }, m)) })
              ] }),
              r.kind === "pv" && /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "1", max: "12", value: r.cols || 4, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, cols: Math.min(12, Math.max(1, Number(m.target.value) || 1)) } : w) }) })
                ] }),
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "1", max: "8", value: r.rows || 2, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, rows: Math.min(8, Math.max(1, Number(m.target.value) || 1)) } : w) }) })
                ] })
              ] }),
              r.kind === "sensor" && /* @__PURE__ */ s.jsxs("label", { children: [
                "Sensorgröße ",
                (r.size || 1).toFixed(1),
                "×",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: r.size || 1, onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, size: Number(m.target.value) } : w) }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: r.entityId || "", onChange: (m) => H({ houseAddons: C.houseAddons.map((w) => w.id === r.id ? { ...w, entityId: m.target.value } : w) }) })
              ] }),
              /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: () => H({ houseAddons: C.houseAddons.filter((m) => m.id !== r.id) }), children: "Element entfernen" })
            ] }, r.id))
          ] }),
          C.type !== "wohnhaus" && C.type !== "gebaude" && /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ s.jsx("strong", { children: "Gerendertes 3D-Objekt" }),
            /* @__PURE__ */ s.jsx("small", { children: "Hier kannst du eine freigestellte PNG- oder WebP-Grafik nutzen. Sie ersetzt die bisherige SVG-Zeichnung und bleibt zusammen mit der Anlage gespeichert." }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Eigene 3D-Grafik hochladen",
              /* @__PURE__ */ s.jsx("input", { type: "file", accept: "image/png,image/webp,image/jpeg", onChange: (r) => {
                var w;
                const m = (w = r.currentTarget.files) == null ? void 0 : w[0];
                m && Wl(m), r.currentTarget.value = "";
              } })
            ] }),
            C.artImage && /* @__PURE__ */ s.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ s.jsx("span", { children: "✓ Gerenderte Grafik aktiv" }),
              /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => H({ artImage: void 0 }), children: "SVG verwenden" })
            ] })
          ] }),
          /* @__PURE__ */ s.jsx("h4", { children: "Darstellung" }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([r, m]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: (C.visualStyle || "free") === r ? "active" : "", onClick: () => H({ visualStyle: r }), children: m }, r)) }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Deckkraft: ",
            Math.round((C.visualOpacity ?? 1) * 100),
            " %",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((C.visualOpacity ?? 1) * 100), onChange: (r) => H({ visualOpacity: Number(r.target.value) / 100 }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Weicher Objektschatten" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: C.visualShadow !== !1, onChange: (r) => H({ visualShadow: r.target.checked }) })
          ] }),
          /* @__PURE__ */ s.jsx("small", { children: "Freigestellt: nur das Objekt. Sockel: 3D-Plattform. Rahmen: dunkle Glas-Kachel. Alle Einstellungen gelten nur für dieses Objekt." }),
          /* @__PURE__ */ s.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ s.jsx("input", { value: C.name, onChange: (r) => H({ name: r.target.value }) })
          ] }),
          C.type === "textfeld" && /* @__PURE__ */ s.jsxs("label", { children: [
            "Text / Hinweis",
            /* @__PURE__ */ s.jsx("textarea", { rows: 5, maxLength: 1e3, value: C.textContent || "", placeholder: "Hier deinen eigenen Text eingeben …", onChange: (r) => H({ textContent: r.target.value }) })
          ] }),
          C.type === "diagramm" && /* @__PURE__ */ s.jsx("small", { children: "Das Diagramm verwendet den unter „Hauptsensor“ angegebenen HA-Sensor und dessen Messwerte der letzten 24 Stunden." }),
          C.entityId && /* @__PURE__ */ s.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ s.jsx("select", { value: C.display || "value", onChange: (r) => H({ display: r.target.value }), children: Object.entries(_u).map(([r, m]) => /* @__PURE__ */ s.jsx("option", { value: r, children: m }, r)) })
          ] }),
          C.type === "wohnhaus" && /* @__PURE__ */ s.jsxs("label", { children: [
            "Hausgröße ",
            /* @__PURE__ */ s.jsxs("span", { children: [
              Math.round(C.width),
              " px"
            ] }),
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "300", max: "950", step: "10", value: C.width, onChange: (r) => H({ width: Number(r.target.value), height: Math.round(Number(r.target.value) * 0.68) }) })
          ] }),
          C.type !== "gebaude" && /* @__PURE__ */ s.jsxs("label", { children: [
            "Sensorgröße: ",
            (C.sensorScale ?? 1).toFixed(1),
            "×",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: ".3", max: "3", step: ".1", value: C.sensorScale ?? 1, onChange: (r) => H({ sensorScale: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ s.jsx(ig, { value: C.width, min: 65, max: 950, onCommit: (r) => H({ width: r }) }, C.id + "-w")
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ s.jsx(ig, { value: C.height, min: 70, max: 650, onCommit: (r) => H({ height: r }) }, C.id + "-h")
            ] })
          ] }),
          (lg(C.type) || C.type === "wassertank") && /* @__PURE__ */ s.jsxs("label", { children: [
            C.type === "wassertank" ? "Tankvolumen (L)" : "Speichervolumen (L)",
            /* @__PURE__ */ s.jsx("input", { type: "number", min: "1", value: C.volumeLiters || 0, onChange: (r) => H({ volumeLiters: Number(r.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(C.type) && /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: C.showStatus !== !1, onChange: (r) => H({ showStatus: r.target.checked }) })
          ] }),
          C.type === "wassertank" && /* @__PURE__ */ s.jsx("small", { children: "Regenwasser-/Brauchwassertank. Der Hauptsensor kann z. B. sensor.regenwasser_fuellstand (%, L oder m³) sein." }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            C.type === "wassertank" ? "Füllstandsensor" : "Hauptsensor",
            " ",
            /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: C.entityId || "", onChange: (r) => H({ entityId: r.target.value }) })
          ] }),
          /* @__PURE__ */ s.jsxs("button", { type: "button", className: "studio-section-toggle" + (ee ? " active" : ""), onClick: () => ye((r) => !r), children: [
            "◎ Anschlüsse (",
            C.ports.length,
            ") ",
            ee ? "· Bild bearbeiten" : "⌄"
          ] }),
          ee && /* @__PURE__ */ s.jsxs("div", { className: "studio-collapsible", children: [
            /* @__PURE__ */ s.jsx("small", { children: "Neuen Anschluss: im ausgewählten Bild doppelklicken. Anschlüsse verschieben: Punkt mit der Maus ziehen. Zum Verbinden Bildbearbeitung schließen und von Punkt zu Punkt ziehen." }),
            C.ports.map((r) => /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ s.jsx("strong", { children: r.label }),
                /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ea(r.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ s.jsx("input", { value: r.label, onChange: (m) => Ht(r.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ s.jsxs("select", { value: r.role, disabled: r.medium === "electric", onChange: (m) => Ht(r.id, { role: m.target.value }), children: [
                    /* @__PURE__ */ s.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ s.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ s.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Seite (alte Anschlüsse)",
                  /* @__PURE__ */ s.jsxs("select", { disabled: r.x !== void 0, value: r.side, onChange: (m) => Ht(r.id, { side: m.target.value }), children: [
                    /* @__PURE__ */ s.jsx("option", { value: "left", children: "Links" }),
                    /* @__PURE__ */ s.jsx("option", { value: "right", children: "Rechts" }),
                    /* @__PURE__ */ s.jsx("option", { value: "top", children: "Oben" }),
                    /* @__PURE__ */ s.jsx("option", { value: "bottom", children: "Unten" })
                  ] })
                ] })
              ] }),
              r.x !== void 0 && r.y !== void 0 && /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Bild X (%)",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "100", value: r.x, onChange: (m) => Ht(r.id, { x: Math.min(100, Math.max(0, Number(m.target.value))) }) })
                ] }),
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Bild Y (%)",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "100", value: r.y, onChange: (m) => Ht(r.id, { y: Math.min(100, Math.max(0, Number(m.target.value))) }) })
                ] })
              ] }),
              r.x === void 0 && /* @__PURE__ */ s.jsxs("label", { children: [
                "Randposition ",
                r.height,
                "%",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: r.height, onChange: (m) => Ht(r.id, { height: Number(m.target.value) }) })
              ] }),
              r.x === void 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => Ht(r.id, { x: 50, y: 50 }), children: "Im Bild positionieren" })
            ] }, r.id)),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Pn, children: "＋ Anschluss" })
          ] }),
          lg(C.type) && /* @__PURE__ */ s.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ s.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              C.temperatures.length,
              ")"
            ] }),
            C.temperatures.map((r) => /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ s.jsx("strong", { children: r.label }),
                /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => H({ temperatures: C.temperatures.filter((m) => m.id !== r.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ s.jsx("input", { value: r.label, onChange: (m) => ol(r.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: r.entityId, onChange: (m) => ol(r.id, { entityId: m.target.value }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ s.jsx("select", { value: r.display || "value", onChange: (m) => ol(r.id, { display: m.target.value }), children: Object.entries(_u).map(([m, w]) => /* @__PURE__ */ s.jsx("option", { value: m, children: w }, m)) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Sensorgröße ",
                (r.size ?? C.sensorScale ?? 1).toFixed(1),
                "×",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: ".3", max: "3", step: ".1", value: r.size ?? C.sensorScale ?? 1, onChange: (m) => ol(r.id, { size: Number(m.target.value) }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Messhöhe ",
                r.height,
                "% (0% oben)",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: r.height, onChange: (m) => ol(r.id, { height: Number(m.target.value) }) })
              ] })
            ] }, r.id)),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => H({ temperatures: [...C.temperatures, { id: ki(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: Ti, children: "✕ Löschen" })
        ] }) : T ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ s.jsx("p", { className: "studio-kind", children: "Freie Neonleitung" }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ s.jsx("input", { value: T.name, onChange: (r) => q({ name: r.target.value }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Farbe",
            /* @__PURE__ */ s.jsx("input", { type: "color", value: T.color, onChange: (r) => q({ color: r.target.value }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Breite ",
            T.width,
            "px",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "1", max: "20", value: T.width, onChange: (r) => q({ width: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Neon-Leuchten" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: T.glow !== !1, onChange: (r) => q({ glow: r.target.checked }) })
          ] }),
          /* @__PURE__ */ s.jsx("strong", { children: "Leitungsführung" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => q({ points: [...T.points, { x: Math.round(T.points.at(-1).x + 40), y: Math.round(T.points.at(-1).y + 25) }] }), children: "＋ Weiteren Punkt hinzufügen" }),
          T.points.map((r, m) => /* @__PURE__ */ s.jsx("div", { className: "studio-subpanel", children: /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
            /* @__PURE__ */ s.jsxs("span", { children: [
              "Punkt ",
              m + 1,
              " (",
              Math.round(r.x),
              " / ",
              Math.round(r.y),
              ")"
            ] }),
            /* @__PURE__ */ s.jsx("button", { type: "button", disabled: T.points.length <= 2, onClick: () => q({ points: T.points.filter((w, G) => G !== m) }), children: "×" })
          ] }) }, m)),
          /* @__PURE__ */ s.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: Ti, children: "Leitung entfernen" })
        ] }) : I ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ s.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            I.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          I.medium === "thermal" && /* @__PURE__ */ s.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ s.jsxs("select", { value: I.role, onChange: (r) => X({ role: r.target.value }), children: [
              /* @__PURE__ */ s.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ s.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ s.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Dicke der Leitung: ",
            I.width,
            "px",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: I.width, onChange: (r) => X({ width: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ s.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            const r = p.devices.find((w) => w.id === I.fromId), m = p.devices.find((w) => w.id === I.toId);
            X({ waypoints: [...I.waypoints, { x: (((r == null ? void 0 : r.x) || 0) + ((m == null ? void 0 : m.x) || 400)) / 2, y: (((r == null ? void 0 : r.y) || 0) + ((m == null ? void 0 : m.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => X({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          I.waypoints.map((r, m) => /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ s.jsxs("span", { children: [
              m + 1,
              ": ",
              Math.round(r.x),
              " / ",
              Math.round(r.y)
            ] }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => X({ waypoints: I.waypoints.filter((w, G) => G !== m) }), children: "×" })
          ] }, m)),
          /* @__PURE__ */ s.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ s.jsxs("summary", { children: [
              "◎ Sensoren (",
              I.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => X($0(I)), children: "＋ Sensor an Leitung" }),
            I.sensors.map((r) => /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ s.jsx("strong", { children: r.label }),
                /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => X({ sensors: I.sensors.filter((m) => m.id !== r.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ s.jsx("input", { value: r.label, onChange: (m) => Il(r.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ s.jsx("input", { list: "studio-entities", value: r.entityId, placeholder: "sensor.vorlauf", onChange: (m) => Il(r.id, { entityId: m.target.value }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ s.jsx("select", { value: r.display || "value", onChange: (m) => Il(r.id, { display: m.target.value }), children: Object.entries(_u).map(([m, w]) => /* @__PURE__ */ s.jsx("option", { value: m, children: w }, m)) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(r.position * 100),
                "%",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(r.position * 100), onChange: (m) => Il(r.id, { position: Number(m.target.value) / 100 }) })
              ] })
            ] }, r.id))
          ] }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: Ti, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ s.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ s.jsx("datalist", { id: "studio-entities", children: we.map(([r, m]) => {
          var w;
          return /* @__PURE__ */ s.jsx("option", { value: r, label: ((w = m.attributes) == null ? void 0 : w.friendly_name) || r }, r);
        }) }),
        V && /* @__PURE__ */ s.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ s.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ s.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => te((r) => !r), children: V ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const jg = ':host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}:host{--es-bg:#151827;--es-panel:#1c2633;--es-border:#303f50}ha-card{background:linear-gradient(140deg,#171927,#141725 65%,#131825);border-color:#292f42}.es-flow-layout{border:none;background:transparent;gap:10px;overflow:visible;margin-top:3px}.es-flow-canvas{border:0;border-radius:12px;min-width:0;background:radial-gradient(ellipse at 48% 51%,#1b2133,#171827 58%,#131725)}.es-flow-canvas .es-diagram{background:transparent;border:0;min-height:320px}.es-flow-sidebar{border:1px solid #293749;border-radius:11px;background:linear-gradient(180deg,#1d2636,#151e2c);box-shadow:0 12px 30px #080f1854}.es-flow-sidebar-time,.es-flow-sidebar-text{border:1px solid #2b4154;border-radius:9px;background:#1a2939;padding:12px;margin:2px 0}.es-flow-sidebar-time{display:flex;align-items:center;gap:7px;color:#a6cad3;font-size:11px}.es-flow-sidebar-time strong{margin-left:auto;color:#f5e1ba;font-size:16px}.es-flow-sidebar-text strong{font-size:11px;color:#e3edf6}.es-flow-sidebar-text p{font-size:11px;color:#b1c3d0;white-space:pre-wrap;line-height:1.55;margin:5px 0 0}.es-studio-svg .es-studio-object-view{transition:filter .15s ease}.es-flow-canvas .es-studio-svg{max-height:620px}@container (max-width:620px){.es-flow-layout{overflow:hidden;gap:0}.es-flow-sidebar{width:100%!important;border-radius:9px 9px 0 0;max-height:270px}.es-flow-canvas .es-diagram{min-height:180px}}:host{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.es-head{padding:18px 23px 15px}.es-brand{font-size:17px;letter-spacing:.2px;font-weight:750;gap:11px}.es-status{font-size:12px}.es-page-name{font-size:12px;letter-spacing:.3px;text-transform:none;font-weight:650;color:#b8c6d5;padding:0 23px 16px}.es-storage-state{font-size:12px}.es-open-editor,.es-flow-sidebar-toggle{min-height:39px;font-size:13px;border-radius:11px;padding:9px 13px;background:#26394d;border-color:#3d566d;gap:8px}.es-open-editor:hover,.es-flow-sidebar-toggle:hover{background:#324e60;border-color:#689c9f}.es-flow-layout{gap:13px;margin:2px 14px 16px}.es-flow-sidebar{padding:17px 12px 14px;border-radius:14px;gap:11px;min-width:0}.es-flow-sidebar-head{font-size:15px;letter-spacing:-.1px}.es-flow-sidebar-subtitle,.es-flow-sidebar-empty{font-size:12px}.es-flow-sidebar-list{gap:7px;max-height:430px}.es-flow-sidebar-item{padding:10px;gap:10px;min-height:60px;border-radius:11px;background:#1e3042}.es-flow-sidebar-icon{padding:8px;border-radius:9px}.es-flow-sidebar-item-title{font-size:13px;font-weight:650;line-height:1.35}.es-flow-sidebar-item-title small{font-size:11px;margin-top:3px;color:#9eb4c6}.es-flow-sidebar-item strong{font-size:12px;max-width:95px}.es-flow-sidebar-block h4{font-size:12px}.es-flow-sidebar-addon{font-size:12px;padding:11px 5px}.es-flow-sidebar-addon b{font-size:12px}.es-flow-sidebar-bottom{font-size:10px}.es-flow-sidebar-time,.es-flow-sidebar-text{padding:14px}.es-flow-sidebar-time{font-size:13px}.es-flow-sidebar-time strong{font-size:20px}.es-flow-sidebar-text strong{font-size:13px}.es-flow-sidebar-text p{font-size:12px}.es-object-sheet{font-size:14px;font-family:inherit}.es-object-head{padding:24px}.es-object-head small{font-size:12px;letter-spacing:.8px}.es-object-head h2{font-size:24px;letter-spacing:-.35px}.es-object-head span{font-size:13px}.es-object-scroll{padding:20px 24px 36px}.es-object-scroll h3{font-size:15px;margin-top:24px}.es-object-stat{font-size:14px;padding:14px 9px}.es-object-stat strong{font-size:14px}.es-object-note{font-size:12px;line-height:1.6}.es-sensor-title h3{font-size:22px}.es-sensor-title small{font-size:12px}.es-sensor-primary span{font-size:13px}.es-sensor-primary strong{font-size:30px}.es-sensor-meta span{font-size:13px}.es-sensor-subtitle button,.es-sensor-foot,.es-sensor-note{font-size:12px}.es-mobile-row{font-size:13px}.es-hint{font-size:12px}.es-start-empty strong{font-size:18px}.es-start-empty span,.es-start-empty button{font-size:14px}.es-editor{font-family:inherit;font-size:14px}.es-editor label{font-size:13px}.es-editor input,.es-editor select{font-size:14px;min-height:42px}.es-editor small{font-size:12px}:host button:focus-visible,:host input:focus-visible,:host select:focus-visible{outline:2px solid #80d5bf;outline-offset:2px}@container (max-width:620px){.es-head{padding:15px 14px 12px}.es-brand{font-size:15px}.es-page-name{padding:0 14px 12px;font-size:12px}.es-flow-layout{margin:0 8px 10px}.es-flow-sidebar{padding:12px}.es-flow-sidebar-item{min-height:52px}}.es-flow-layout{align-items:flex-start;gap:14px}.es-flow-sidebar{align-self:flex-start;min-height:0;height:auto;max-height:min(78vh,650px);overflow-y:auto;box-shadow:0 12px 30px #04091432}.es-flow-sidebar-list{max-height:unset;overflow:visible}.es-flow-sidebar-bottom{padding-top:18px;margin-top:8px}.es-flow-canvas{align-self:stretch;min-height:unset;display:block;background:transparent}.es-flow-canvas .es-diagram{min-height:unset;display:block;padding:0 9px}.es-flow-canvas .es-studio-svg{max-height:min(73vh,740px);width:100%;height:auto;overflow:visible}.es-page-name{padding-bottom:10px}.es-hint{margin:0 16px 10px;padding:8px 11px;background:#1a253125;border-top:1px solid #29384722;border-radius:8px}@container (max-width:620px){.es-flow-layout{display:flex;flex-direction:column;align-items:stretch}.es-flow-sidebar{align-self:stretch;max-height:300px;width:100%!important}.es-flow-canvas{align-self:stretch}.es-flow-canvas .es-studio-svg{max-height:60vh}}.es-head-clean{padding:10px 19px;min-height:50px;justify-content:space-between}.es-card-identity{font-family:inherit;font-size:10px;color:#7897a9;font-weight:800;letter-spacing:1.75px;white-space:nowrap}.es-head-clean .es-head-right{gap:10px}.es-head-clean .es-storage-state{font-size:11px;white-space:nowrap;color:#97c5bd}.es-head-clean .es-storage-local{color:#ebc484}.es-head-clean .es-storage-loading{color:#adc0cd}.es-bottom-panel{margin:8px 18px 22px;display:flex;flex-direction:column;gap:12px}.es-bottom-panel-head{display:flex;justify-content:space-between;align-items:center;color:#e9f1f5;font-weight:700;font-size:15px;letter-spacing:-.15px;padding:2px 3px}.es-bottom-panel-head span:last-child{font-size:11px;color:#7899a9;font-weight:500;letter-spacing:.3px}.es-bottom-tile-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}.es-glass-tile{--es-tile-accent:#89cabc;position:relative;min-width:0;min-height:135px;padding:16px 18px 17px;border-radius:17px;border:1px solid #718a9a42;box-shadow:0 10px 27px #03081626,inset 0 1px #ffffff17;background:linear-gradient(133deg,#6e87931c,#465a6812 48%,#101b2825),#1a263382;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#eaf3f7;display:flex;flex-direction:column;gap:6px;font:inherit;text-decoration:none;text-align:left;overflow:hidden}.es-glass-tile:before{content:"";position:absolute;inset:0 auto auto 15px;height:2px;width:55px;background:var(--es-tile-accent);opacity:.85;box-shadow:0 0 12px var(--es-tile-accent);border-radius:8px}.es-glass-tile-action{cursor:pointer;transition:border-color .15s,background .15s,transform .15s}.es-glass-tile-action:hover{border-color:#9bd3c285;background-color:#243547c9;transform:translateY(-2px)}.es-glass-tile-action:focus-visible{outline:2px solid #7fdcc6;outline-offset:3px}.es-glass-tile-medium{grid-column:span 2}.es-glass-tile-wide{grid-column:span 4}.es-glass-tile-top{display:flex;gap:9px;align-items:center;color:#abc1ca;min-height:23px}.es-glass-tile-icon{display:inline-flex;color:var(--es-tile-accent)}.es-glass-tile-category{font-size:10px;text-transform:uppercase;letter-spacing:1.05px;font-weight:650}.es-glass-tile-link-icon{margin-left:auto;color:var(--es-tile-accent)}.es-glass-tile-heading{font-size:14px;line-height:1.45;font-weight:660;letter-spacing:-.1px;overflow-wrap:anywhere}.es-glass-tile-reading{font-size:25px;line-height:1.25;color:#eff8f8;letter-spacing:-.8px;font-weight:730;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;margin-top:3px}.es-glass-tile-chart{min-height:175px}.es-glass-tile-chart .es-glass-tile-reading{font-size:22px}.es-tile-sparkline{width:100%;height:auto;max-height:72px;margin-top:auto;overflow:visible}.es-tile-chart-placeholder{font-size:12px;color:#93acbc;padding:15px 0}.es-glass-tile-foot{font-size:10px;color:#83a2b0;margin-top:0}.es-glass-tile-description{font-size:12px;line-height:1.55;color:#b8cbd3;white-space:pre-wrap;overflow-wrap:anywhere;margin:3px 0 0}.es-glass-tile-group{display:flex;flex-direction:column;gap:6px;margin-top:4px}.es-glass-tile-group>div{display:flex;align-items:baseline;justify-content:space-between;gap:10px;border-bottom:1px solid #7192a41f;padding:5px 0}.es-glass-tile-group span{font-size:12px;color:#b4cad4;min-width:0;overflow-wrap:anywhere}.es-glass-tile-group b{color:#e8f4f4;font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap}.es-glass-tile-group small{font-size:12px;color:#8daabc}@container (max-width:900px){.es-bottom-tile-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.es-glass-tile-wide{grid-column:span 3}}@container (max-width:650px){.es-bottom-tile-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.es-glass-tile-medium,.es-glass-tile-wide{grid-column:span 2}.es-head-clean{padding:9px 13px}.es-card-identity{font-size:9px}.es-bottom-panel{margin:9px 11px 17px}}@container (max-width:380px){.es-bottom-tile-grid{grid-template-columns:minmax(0,1fr)}.es-glass-tile,.es-glass-tile-medium,.es-glass-tile-wide{grid-column:span 1}.es-glass-tile{min-height:115px;padding:14px}}@media(prefers-reduced-motion:reduce){.es-glass-tile-action{transition:none}.es-glass-tile-action:hover{transform:none}}.es-flow-pulse{animation:es-flow-dash 2.8s linear infinite;stroke-linecap:round}@keyframes es-flow-dash{to{stroke-dashoffset:-84}}@media(prefers-reduced-motion:reduce){.es-flow-pulse{animation:none;stroke-opacity:.18}}', fx = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}.studio-editor{background:#121928}.studio-toolbar{background:#192534}.studio-editor button.studio-active{color:#c8f2e7;border-color:#528d82;background:#24453f}.studio-editor input[type=file]{font-size:10px;min-width:0;padding:7px;background:#172b38;cursor:pointer}.studio-editor input[type=color]{height:38px;cursor:pointer;padding:3px;background:#162737}.studio-editor textarea{min-width:0;width:100%;background:#121f2c;color:#e3edf6;border:1px solid #405b72;border-radius:6px;padding:8px;resize:vertical;font:inherit}.studio-image-loaded{display:flex;gap:6px;align-items:center;justify-content:space-between;font-size:10px;color:#9be0c3}.studio-image-loaded button{font-size:10px;padding:6px}.studio-house-settings{background:#172a38;border-color:#34546a}.studio-sidebar-editor .studio-subpanel{background:#1b2f3e;border:1px solid #395366}.studio-sidebar-editor .studio-subhead{justify-content:space-between}.studio-house-settings>strong{font-size:12px}.studio-house-settings>small{font-size:10px;line-height:1.6}.es-studio-svg.editing{background:radial-gradient(ellipse at center,#1d2333,#141826 75%)}.studio-canvas{background:radial-gradient(ellipse at center,#1c2030,#111522)}.studio-editor{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.45;letter-spacing:0;color:#e7edf5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.studio-toolbar{padding:15px 19px;gap:9px;background:linear-gradient(180deg,#1d2939,#172231);border-bottom:1px solid #29394a}.studio-toolbar-title strong{font-size:16px;letter-spacing:.75px;font-weight:750}.studio-toolbar-title span{font-size:12px;letter-spacing:.4px}.studio-toolbar-count{font-size:12px;color:#a6b9c9}.studio-editor button,.studio-editor .studio-import{font-size:13px;font-weight:550;padding:10px 12px;min-height:40px;border-radius:11px;border:1px solid #385063;background:linear-gradient(180deg,#293b4d,#233344);color:#e5edf5;transition:background .15s ease,border-color .15s ease,transform .15s ease}.studio-editor button:hover,.studio-editor .studio-import:hover{background:#345065;border-color:#5e8190}.studio-editor button:focus-visible,.studio-editor input:focus-visible,.studio-editor select:focus-visible,.studio-editor textarea:focus-visible{outline:2px solid #83c8c0;outline-offset:2px}.studio-editor .studio-save,.studio-editor button.studio-save{background:#477a6d;border-color:#6aab91;color:#f5fff9;font-weight:700}.studio-editor button.studio-save:hover{background:#569281}.studio-editor button.studio-close{border-color:#66515d;background:#332b39}.studio-palette{width:274px;padding:18px 14px;background:#172333}.studio-inspector{width:336px;padding:18px 17px;background:#172333}.studio-palette h3,.studio-inspector h3{font-size:17px;font-weight:725;letter-spacing:-.25px;line-height:1.4;margin-bottom:15px}.studio-palette-count{font-size:12px;padding:3px 8px}.studio-palette .studio-search{min-height:44px;font-size:14px;padding:10px 12px;border-radius:12px}.studio-category-nav{gap:7px;margin-bottom:19px}.studio-category-nav button,.studio-editor .studio-category-nav button{font-size:12px;font-weight:580;min-height:43px;padding:10px 9px;border-radius:10px;background:#203044}.studio-category-nav button.active,.studio-editor .studio-category-nav button.active{background:#23453f;border-color:#538778;color:#d9f9e9}.studio-catalog{gap:20px}.studio-catalog-section h4,.studio-inspector h4{font-size:11px;letter-spacing:.7px;font-weight:750;color:#a4b9c8}.studio-catalog-items{gap:7px}.studio-catalog-items button,.studio-editor .studio-catalog-items button{padding:12px 10px;min-height:48px;font-size:13px;font-weight:570;background:#1e3041;border:1px solid #35485a;border-radius:11px}.studio-item-symbol{font-size:20px;width:28px;color:#a5d4cb}.studio-item-add{font-size:18px}.studio-work-header{padding:13px 17px;background:#182638;gap:12px}.studio-work-header strong{font-size:15px;font-weight:700}.studio-work-header span{font-size:12px}.studio-message{padding:12px 16px;font-size:12px;line-height:1.5;min-height:44px}.studio-inspector-form{gap:13px}.studio-inspector-form>label,.studio-subpanel label,.studio-addon>label,.studio-sidebar-editor label{font-size:13px;color:#c1d0dd;gap:7px;line-height:1.4}.studio-inspector-form input,.studio-inspector-form select,.studio-inspector-form textarea,.studio-subpanel input,.studio-subpanel select,.studio-subpanel textarea{font-size:14px;min-height:43px;padding:10px 11px;background:#111e2c;border:1px solid #43576a;border-radius:10px;color:#edf4fb}.studio-inspector-form input[type=range],.studio-subpanel input[type=range]{min-height:24px;padding:0;accent-color:#79c7af}.studio-inspector-form input[type=checkbox],.studio-subpanel input[type=checkbox]{min-height:20px;width:20px;height:20px;accent-color:#79c7af}.studio-inspector-form input[type=file],.studio-subpanel input[type=file]{font-size:12px}.studio-inspector-form h4,.studio-legend h4{font-size:12px;font-weight:740;margin:16px 0 0}.studio-kind{font-size:13px;font-weight:660;background:#24374a;border:1px solid #354c5d;padding:11px 12px;border-radius:10px}.studio-columns{gap:10px}.studio-subpanel{padding:13px;gap:11px;border-radius:12px;background:#1f3042;border-color:#3b4e60}.studio-subhead strong{font-size:13px}.studio-setting-row{padding:12px 13px;border-radius:11px}.studio-accordion{padding:11px;border-radius:12px;gap:10px;background:#1d3043}.studio-accordion>summary{font-size:13px;padding:10px 6px}.studio-editor .studio-addon-actions button{font-size:12px;min-height:48px;padding:9px}.studio-house-settings>strong{font-size:14px}.studio-house-settings>small,.studio-sidebar-editor small,.studio-palette p{font-size:12px;line-height:1.6;color:#adc0cd}.studio-empty{font-size:13px;line-height:1.7}.studio-image-loaded{font-size:12px}.studio-editor .studio-subhead button{font-size:17px;min-height:32px}@media(max-width:1100px){.studio-palette{width:245px}.studio-inspector{width:300px}}@media(max-width:750px){.studio-toolbar{padding:10px}.studio-palette{position:absolute;width:min(290px,86vw);top:0;bottom:0;z-index:5}.studio-inspector{position:absolute;width:min(332px,90vw);top:0;bottom:0;z-index:5}.studio-toolbar-title strong{font-size:14px}}.studio-graphics-gallery{flex:1;min-height:0;display:flex;flex-direction:column;background:#141e2b;color:#e8f0f7}.studio-graphics-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:20px 25px;border-bottom:1px solid #2d4154;background:linear-gradient(180deg,#1d2b3c,#152131)}.studio-graphics-head small{color:#7ac4b2;letter-spacing:1.2px;font-size:11px;font-weight:700}.studio-graphics-head h2{margin:4px 0;font-size:23px;letter-spacing:-.3px}.studio-graphics-head p{margin:0;color:#a6bbc9;font-size:13px;line-height:1.5}.studio-graphics-head button{display:flex;align-items:center;gap:7px;white-space:nowrap}.studio-graphics-scroll{overflow:auto;flex:1;padding:20px 25px 35px}.studio-graphics-section{margin:0 0 25px}.studio-graphics-section h3{margin:0 0 13px;font-size:15px;font-weight:750;color:#c5d5df}.studio-graphics-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:13px}.studio-graphic-card{min-width:0;background:linear-gradient(160deg,#203247,#1b2939);border:1px solid #344d60;border-radius:15px;padding:14px;display:flex;flex-direction:column;align-items:center;gap:10px;transition:border-color .15s,background .15s}.studio-graphic-card:hover{border-color:#6baca2;background:linear-gradient(160deg,#28445a,#1c3442)}.studio-graphic-art{height:130px;width:100%;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#2c4053 2%,transparent 73%)}.studio-graphic-art svg{width:140px;height:115px;max-width:100%;overflow:visible}.studio-graphic-name{font-size:13px;text-align:center;font-weight:650;min-height:22px}.studio-editor .studio-graphic-card button{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;background:#29483f;border:1px solid #417765;color:#c8f6df;font-size:12px}.studio-editor .studio-graphic-card button:hover{background:#356655}@media(max-width:750px){.studio-graphics-head{padding:14px;flex-direction:column}.studio-graphics-scroll{padding:14px}.studio-graphics-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.studio-graphic-art{height:100px}.studio-graphic-art svg{width:115px;height:94px}}.studio-presentation{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.studio-editor .studio-presentation button{font-size:11px;padding:8px 4px;line-height:1.2;min-height:43px;background:#1a2c3c;border-color:#38536a}.studio-editor .studio-presentation button.active{background:#315c54;border-color:#7bccb6;color:#e5fff2}.studio-gallery-appearance{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:13px 25px;background:#1a2938;border-bottom:1px solid #344757}.studio-gallery-appearance>span{font-size:12px;font-weight:650;color:#c2d6e0}.studio-gallery-choices{display:flex;gap:6px;flex-wrap:wrap}.studio-editor .studio-gallery-choices button{font-size:11px;min-height:33px;padding:7px 10px}.studio-editor .studio-gallery-choices button.active{background:#356158;color:#e1fff5;border-color:#76c0b5}.studio-gallery-appearance label{display:flex;align-items:center;gap:7px;margin-left:auto;font-size:12px}.studio-gallery-appearance input[type=range]{width:130px;accent-color:#79d9be}.studio-zoom-control{display:flex;align-items:center;gap:8px;font-size:12px;color:#b9d1db;white-space:nowrap;margin-left:auto}.studio-zoom-control input[type=range]{width:105px;accent-color:#74c9b8}.studio-view-shift{display:flex;align-items:center;gap:7px}.studio-view-shift label{display:flex;align-items:center;gap:4px;color:#b6c8d7;font-size:11px}.studio-view-shift input{width:63px;height:30px;font-size:12px;padding:4px 5px;background:#1a2939;border:1px solid #435b6d;color:#e8f4f9;border-radius:6px}@media(max-width:1100px){.studio-view-shift{display:none}}.studio-bottom-editor{gap:13px}.studio-bottom-add-buttons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.studio-editor .studio-bottom-add-buttons button{font-size:12px;text-align:left;min-height:47px;background:#233c4b;border-color:#42716c}.studio-bottom-tile-editor{background:#1c3041;border:1px solid #435c6e;border-radius:12px;padding:11px;margin-top:2px}.studio-bottom-tile-editor>summary{display:flex;align-items:center;gap:7px;cursor:pointer;font-size:13px;font-weight:640;min-height:34px}.studio-bottom-tile-editor>summary::marker{font-size:10px}.studio-bottom-tile-index{display:inline-flex;align-items:center;justify-content:center;flex:none;border:1px solid #587b8a;background:#27475a;color:#cce2e5;border-radius:7px;min-width:25px;height:25px;font-size:11px}.studio-tile-meta{margin-left:auto;font-size:10px;font-weight:500;color:#86adae}.studio-bottom-edit-controls{display:flex;gap:5px;margin:9px 0}.studio-bottom-edit-controls button,.studio-editor .studio-bottom-edit-controls button{font-size:11px;padding:6px 7px;min-height:31px;flex:1}.studio-bottom-tile-editor label{display:flex;flex-direction:column;font-size:12px;gap:6px;margin:10px 0}.studio-bottom-tile-editor label.studio-setting-row{flex-direction:row}.studio-bottom-group-inputs{display:flex;flex-direction:column;gap:4px;padding-top:8px;border-top:1px solid #49677944}.studio-bottom-group-inputs strong{font-size:12px}.studio-bottom-preview{border-top:1px solid #31495c;padding:15px;display:flex;flex-direction:column;gap:12px;background:#152132}.studio-bottom-preview>strong{font-size:13px;color:#adcad6}.studio-bottom-preview-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-items:stretch}.studio-bottom-preview-tile{min-width:0;border:1px solid #68889b6b;background:linear-gradient(150deg,#506d8340,#1b314345);border-radius:11px;padding:11px;min-height:76px;display:flex;flex-direction:column;gap:5px}.studio-bottom-preview-tile.medium{grid-column:span 2}.studio-bottom-preview-tile.wide{grid-column:span 4}.studio-bottom-preview-tile span{font-size:9px;letter-spacing:.6px;text-transform:uppercase;color:#8fc5b7}.studio-bottom-preview-tile b{font-size:12px;color:#edf6f7;overflow-wrap:anywhere}.studio-bottom-preview-tile small{font-size:10px;color:#92afbe;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@media(max-width:900px){.studio-bottom-preview-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.studio-bottom-preview-tile.wide{grid-column:span 2}}';
function vc(u) {
  return "energy-studio-project-v2:" + (u.project_id || "main");
}
function hx(u) {
  try {
    if (u.plant) {
      const h = W0(u.plant);
      return h.devices.length === 7 && h.pipes.length === 5 && h.devices.every((c) => {
        var p;
        const f = mg.devices.find((g) => g.id === c.id);
        return f && f.type === c.type && f.name === c.name && f.x === c.x && f.y === c.y && !((p = c.bindings) != null && p.primary);
      }) ? structuredClone(yc) : F0(h);
    }
  } catch {
  }
  return structuredClone(yc);
}
function ng(u) {
  try {
    const h = localStorage.getItem(vc(u));
    if (h) {
      const y = $a(JSON.parse(h));
      return y.devices.length === 7 && y.lines.length === 5 && y.devices.every((f) => {
        const p = mg.devices.find((g) => g.id === f.id);
        return p && p.name === f.name && p.x === f.x && p.y === f.y && !f.entityId && !f.parentId && f.temperatures.every((g) => !g.entityId);
      }) ? structuredClone(yc) : y;
    }
  } catch (h) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", h);
  }
  return hx(u);
}
function ag(u, h) {
  var c, f;
  if (!h) return "–";
  const y = (c = u == null ? void 0 : u.states) == null ? void 0 : c[h];
  return !y || ["unknown", "unavailable"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
}
function px({ config: u, hass: h }) {
  var Ie;
  const [y, c] = Ne.useState(null), [f, p] = Ne.useState(null), g = Ne.useRef(null), [b, j] = Ne.useState(() => ng(u)), [U, D] = Ne.useState(!1), [v, L] = Ne.useState(!0), [Z, ue] = Ne.useState(""), [ce, J] = Ne.useState("loading"), [re, xe] = Ne.useState(!1), Se = Ne.useRef(0), Ue = Ne.useRef(null), Xe = u.project_id || "main";
  Ne.useEffect(() => {
    let le = !0;
    const ze = ng(u);
    j(ze), J("loading"), xe(!1), Se.current = 0;
    const $e = h == null ? void 0 : h.callWS;
    if (!$e) {
      J("local");
      return;
    }
    return $e({ type: "energy_studio/get_plant", project_id: Xe }).then((Fe) => {
      le && (Se.current = Fe.revision, Fe.plant && j($a(Fe.plant)), xe(!Fe.plant && ze.devices.length > 0), J("connected"), !Fe.plant && ze.devices.length > 0 ? ue("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : ue(""));
    }).catch(() => {
      le && (J("local"), ue("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      le = !1;
    };
  }, [Xe, h == null ? void 0 : h.callWS]), Ne.useEffect(() => {
    const le = Ue.current;
    le && (U && !le.open && le.showModal(), !U && le.open && le.close());
  }, [U]), Ne.useEffect(() => {
    const le = g.current;
    le && (f && !le.open && le.showModal(), !f && le.open && le.close());
  }, [f]);
  const Te = b, de = async (le) => {
    const ze = $a(le), $e = h == null ? void 0 : h.callWS;
    if ($e && ce === "connected") {
      const Fe = await $e({
        type: "energy_studio/save_plant",
        project_id: Xe,
        plant: ze,
        revision: Se.current
      });
      Se.current = Fe.revision, j(ze), xe(!1);
      try {
        localStorage.setItem(vc(u), JSON.stringify(ze));
      } catch {
      }
      ue("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(vc(u), JSON.stringify(ze)), j(ze), ue("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, pe = ((Ie = h == null ? void 0 : h.user) == null ? void 0 : Ie.is_admin) !== !1;
  return Ne.createElement("ha-card", null, /* @__PURE__ */ s.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "es-head es-head-clean", children: [
      /* @__PURE__ */ s.jsx("span", { className: "es-card-identity", children: "ENERGY STUDIO" }),
      /* @__PURE__ */ s.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ s.jsx("span", { className: "es-storage-state es-storage-" + ce, children: ce === "connected" ? "● HA verbunden" : ce === "loading" ? "● Verbinde …" : "● Nur lokal" }),
        b.devices.length > 0 && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => L((le) => !le), title: v ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ s.jsx(E0, { size: 15 }),
          /* @__PURE__ */ s.jsx("span", { children: "Übersicht" })
        ] }),
        pe && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => D(!0), children: [
          /* @__PURE__ */ s.jsx(M0, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    b.devices.length === 0 && /* @__PURE__ */ s.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ s.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ s.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ s.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => D(!0), children: "Anlage erstellen" })
    ] }),
    b.devices.length > 0 && /* @__PURE__ */ s.jsxs("div", { className: "es-flow-layout", children: [
      v && /* @__PURE__ */ s.jsx(sx, { plant: b, states: h == null ? void 0 : h.states, onSelect: p, onSensor: c, onClose: () => L(!1) }),
      /* @__PURE__ */ s.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ s.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ s.jsx(yg, { plant: Te, states: h == null ? void 0 : h.states, hass: h, onOpenSensor: c, onOpenDevice: p }) }) })
    ] }),
    /* @__PURE__ */ s.jsx(U0, { plant: b, hass: h, onSensor: c }),
    b.devices.length > 0 && /* @__PURE__ */ s.jsx("div", { className: "es-mobile", children: b.devices.map((le) => /* @__PURE__ */ s.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ s.jsx("span", { children: le.name }),
      /* @__PURE__ */ s.jsx("small", { children: le.entityId ? ag(h, le.entityId) : le.temperatures.find((ze) => ze.entityId) ? ag(h, le.temperatures.find((ze) => ze.entityId).entityId) : "–" })
    ] }, le.id)) }),
    Z && /* @__PURE__ */ s.jsx("div", { className: "es-hint", children: Z }),
    /* @__PURE__ */ s.jsx("dialog", { ref: g, className: "es-object-dialog", onClose: () => p(null), onClick: (le) => {
      le.target === le.currentTarget && p(null);
    }, children: f && b.devices.find((le) => le.id === f) && /* @__PURE__ */ s.jsx(
      lx,
      {
        plant: b,
        device: b.devices.find((le) => le.id === f),
        hass: h,
        onClose: () => p(null),
        onSensor: (le) => {
          p(null), c(le);
        }
      }
    ) }),
    y && /* @__PURE__ */ s.jsx(_0, { sensor: y, hass: h, onClose: () => c(null) }),
    /* @__PURE__ */ s.jsx("dialog", { ref: Ue, className: "es-modal-dialog", onClose: () => D(!1), children: U && /* @__PURE__ */ s.jsx(dx, { plant: b, states: h == null ? void 0 : h.states, forceSave: re, onSave: de, onClose: () => D(!1) }, Xe) })
  ] }));
}
class gx extends HTMLElement {
  constructor() {
    super();
    Wn(this, "root");
    Wn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    Wn(this, "homeAssistant");
    Wn(this, "container");
    const y = this.attachShadow({ mode: "open" }), c = document.createElement("style");
    c.textContent = jg + `
` + fx, y.append(c), this.container = document.createElement("div"), y.append(this.container), this.root = b0.createRoot(this.container);
  }
  setConfig(y) {
    if (!y || y.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...y }, this.render();
  }
  set hass(y) {
    this.homeAssistant = y, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ s.jsx(px, { config: this.config, hass: this.homeAssistant }));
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
class mx extends HTMLElement {
  constructor() {
    super(...arguments);
    Wn(this, "config", { type: "custom:energy-studio-card", view: "overview" });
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
    y.textContent = jg, this.append(y);
    const c = document.createElement("div");
    c.className = "es-editor";
    const f = document.createElement("strong");
    f.textContent = "Energy Studio – Kartenoptionen", c.append(f);
    const p = (b, j, U, D) => {
      const v = document.createElement("label");
      v.textContent = b, c.append(v);
      const L = document.createElement("input");
      L.value = j, L.addEventListener("change", () => D(L.value)), c.append(L);
    };
    p("Titel", this.config.title || "Energy Studio", void 0, (b) => this.update({ title: b })), p("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (b) => this.update({ project_id: b }));
    const g = document.createElement("small");
    g.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", c.append(g), this.append(c);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", gx);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", mx);
window.customCards = window.customCards || [];
window.customCards.some((u) => u.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.10");
