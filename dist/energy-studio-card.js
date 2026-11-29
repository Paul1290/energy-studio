var s0 = Object.defineProperty;
var u0 = (o, h, y) => h in o ? s0(o, h, { enumerable: !0, configurable: !0, writable: !0, value: y }) : o[h] = y;
var Ka = (o, h, y) => u0(o, typeof h != "symbol" ? h + "" : h, y);
function o0(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var rc = { exports: {} }, Jn = {};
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
  if (Gp) return Jn;
  Gp = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function y(c, f, g) {
    var p = null;
    if (g !== void 0 && (p = "" + g), f.key !== void 0 && (p = "" + f.key), "key" in f) {
      g = {};
      for (var b in f)
        b !== "key" && (g[b] = f[b]);
    } else g = f;
    return f = g.ref, {
      $$typeof: o,
      type: c,
      key: p,
      ref: f !== void 0 ? f : null,
      props: g
    };
  }
  return Jn.Fragment = h, Jn.jsx = y, Jn.jsxs = y, Jn;
}
var cc = { exports: {} }, de = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yp;
function c0() {
  if (Yp) return de;
  Yp = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), p = Symbol.for("react.context"), b = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), B = Symbol.for("react.memo"), L = Symbol.for("react.lazy"), z = Symbol.for("react.activity"), D = Symbol.for("react.view_transition"), q = Symbol.iterator;
  function oe(j) {
    return j === null || typeof j != "object" ? null : (j = q && j[q] || j["@@iterator"], typeof j == "function" ? j : null);
  }
  var he = {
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
  function xe(j, Y, te) {
    this.props = j, this.context = Y, this.refs = re, this.updater = te || he;
  }
  xe.prototype.isReactComponent = {}, xe.prototype.setState = function(j, Y) {
    if (typeof j != "object" && typeof j != "function" && j != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, j, Y, "setState");
  }, xe.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function Se() {
  }
  Se.prototype = xe.prototype;
  function He(j, Y, te) {
    this.props = j, this.context = Y, this.refs = re, this.updater = te || he;
  }
  var Xe = He.prototype = new Se();
  Xe.constructor = He, J(Xe, xe.prototype), Xe.isPureReactComponent = !0;
  var Te = Array.isArray;
  function ce() {
  }
  var pe = { H: null, A: null, T: null, S: null }, Ie = Object.prototype.hasOwnProperty;
  function le(j, Y, te) {
    var ee = te.ref;
    return {
      $$typeof: o,
      type: j,
      key: Y,
      ref: ee !== void 0 ? ee : null,
      props: te
    };
  }
  function ze(j, Y) {
    return le(j.type, Y, j.props);
  }
  function $e(j) {
    return typeof j == "object" && j !== null && j.$$typeof === o;
  }
  function Fe(j) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(te) {
      return Y[te];
    });
  }
  var ft = /\/+/g;
  function Le(j, Y) {
    return typeof j == "object" && j !== null && j.key != null ? Fe("" + j.key) : Y.toString(36);
  }
  function Q(j) {
    switch (j.status) {
      case "fulfilled":
        return j.value;
      case "rejected":
        throw j.reason;
      default:
        switch (typeof j.status == "string" ? j.then(ce, ce) : (j.status = "pending", j.then(
          function(Y) {
            j.status === "pending" && (j.status = "fulfilled", j.value = Y);
          },
          function(Y) {
            j.status === "pending" && (j.status = "rejected", j.reason = Y);
          }
        )), j.status) {
          case "fulfilled":
            return j.value;
          case "rejected":
            throw j.reason;
        }
    }
    throw j;
  }
  function se(j, Y, te, ee, ye) {
    var we = typeof j;
    (we === "undefined" || we === "boolean") && (j = null);
    var Ee = !1;
    if (j === null) Ee = !0;
    else
      switch (we) {
        case "bigint":
        case "string":
        case "number":
          Ee = !0;
          break;
        case "object":
          switch (j.$$typeof) {
            case o:
            case h:
              Ee = !0;
              break;
            case L:
              return Ee = j._init, se(
                Ee(j._payload),
                Y,
                te,
                ee,
                ye
              );
          }
      }
    if (Ee)
      return ye = ye(j), Ee = ee === "" ? "." + Le(j, 0) : ee, Te(ye) ? (te = "", Ee != null && (te = Ee.replace(ft, "$&/") + "/"), se(ye, Y, te, "", function(k) {
        return k;
      })) : ye != null && ($e(ye) && (ye = ze(
        ye,
        te + (ye.key == null || j && j.key === ye.key ? "" : ("" + ye.key).replace(
          ft,
          "$&/"
        ) + "/") + Ee
      )), Y.push(ye)), 1;
    Ee = 0;
    var C = ee === "" ? "." : ee + ":";
    if (Te(j))
      for (var I = 0; I < j.length; I++)
        ee = j[I], we = C + Le(ee, I), Ee += se(
          ee,
          Y,
          te,
          we,
          ye
        );
    else if (I = oe(j), typeof I == "function")
      for (j = I.call(j), I = 0; !(ee = j.next()).done; )
        ee = ee.value, we = C + Le(ee, I++), Ee += se(
          ee,
          Y,
          te,
          we,
          ye
        );
    else if (we === "object") {
      if (typeof j.then == "function")
        return se(
          Q(j),
          Y,
          te,
          ee,
          ye
        );
      throw Y = String(j), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ee;
  }
  function ne(j, Y, te) {
    if (j == null) return j;
    var ee = [], ye = 0;
    return se(j, ee, "", "", function(we) {
      return Y.call(te, we, ye++);
    }), ee;
  }
  function ke(j) {
    if (j._status === -1) {
      var Y = j._result, te = Y();
      te.then(
        function(ee) {
          (j._status === 0 || j._status === -1) && (j._status = 1, j._result = ee, te.status === void 0 && (te.status = "fulfilled", te.value = ee));
        },
        function(ee) {
          (j._status === 0 || j._status === -1) && (j._status = 2, j._result = ee, te.status === void 0 && (te.status = "rejected", te.reason = ee));
        }
      ), j._status === -1 && (j._status = 0, j._result = te);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var ie = typeof reportError == "function" ? reportError : function(j) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof j == "object" && j !== null && typeof j.message == "string" ? String(j.message) : String(j),
        error: j
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", j);
      return;
    }
    console.error(j);
  };
  function At(j) {
    var Y = pe.T, te = {};
    te.types = Y !== null ? Y.types : null, pe.T = te;
    try {
      var ee = j(), ye = pe.S;
      ye !== null && ye(te, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(ce, ie);
    } catch (we) {
      ie(we);
    } finally {
      Y !== null && te.types !== null && (Y.types = te.types), pe.T = Y;
    }
  }
  function Pe(j) {
    var Y = pe.T;
    if (Y !== null) {
      var te = Y.types;
      te === null ? Y.types = [j] : te.indexOf(j) === -1 && te.push(j);
    } else At(Pe.bind(null, j));
  }
  var ul = {
    map: ne,
    forEach: function(j, Y, te) {
      ne(
        j,
        function() {
          Y.apply(this, arguments);
        },
        te
      );
    },
    count: function(j) {
      var Y = 0;
      return ne(j, function() {
        Y++;
      }), Y;
    },
    toArray: function(j) {
      return ne(j, function(Y) {
        return Y;
      }) || [];
    },
    only: function(j) {
      if (!$e(j))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return j;
    }
  };
  return de.Activity = z, de.Children = ul, de.Component = xe, de.Fragment = y, de.Profiler = f, de.PureComponent = He, de.StrictMode = c, de.Suspense = w, de.ViewTransition = D, de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = pe, de.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(j) {
      return pe.H.useMemoCache(j);
    }
  }, de.addTransitionType = Pe, de.cache = function(j) {
    return function() {
      return j.apply(null, arguments);
    };
  }, de.cacheSignal = function() {
    return null;
  }, de.cloneElement = function(j, Y, te) {
    if (j == null)
      throw Error(
        "The argument must be a React element, but you passed " + j + "."
      );
    var ee = J({}, j.props), ye = j.key;
    if (Y != null)
      for (we in Y.key !== void 0 && (ye = "" + Y.key), Y)
        !Ie.call(Y, we) || we === "key" || we === "__self" || we === "__source" || we === "ref" && Y.ref === void 0 || (ee[we] = Y[we]);
    var we = arguments.length - 2;
    if (we === 1) ee.children = te;
    else if (1 < we) {
      for (var Ee = Array(we), C = 0; C < we; C++)
        Ee[C] = arguments[C + 2];
      ee.children = Ee;
    }
    return le(j.type, ye, ee);
  }, de.createContext = function(j) {
    return j = {
      $$typeof: p,
      _currentValue: j,
      _currentValue2: j,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, j.Provider = j, j.Consumer = {
      $$typeof: g,
      _context: j
    }, j;
  }, de.createElement = function(j, Y, te) {
    var ee, ye = {}, we = null;
    if (Y != null)
      for (ee in Y.key !== void 0 && (we = "" + Y.key), Y)
        Ie.call(Y, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (ye[ee] = Y[ee]);
    var Ee = arguments.length - 2;
    if (Ee === 1) ye.children = te;
    else if (1 < Ee) {
      for (var C = Array(Ee), I = 0; I < Ee; I++)
        C[I] = arguments[I + 2];
      ye.children = C;
    }
    if (j && j.defaultProps)
      for (ee in Ee = j.defaultProps, Ee)
        ye[ee] === void 0 && (ye[ee] = Ee[ee]);
    return le(j, we, ye);
  }, de.createRef = function() {
    return { current: null };
  }, de.forwardRef = function(j) {
    return { $$typeof: b, render: j };
  }, de.isValidElement = $e, de.lazy = function(j) {
    return {
      $$typeof: L,
      _payload: { _status: -1, _result: j },
      _init: ke
    };
  }, de.memo = function(j, Y) {
    return {
      $$typeof: B,
      type: j,
      compare: Y === void 0 ? null : Y
    };
  }, de.startTransition = At, de.unstable_useCacheRefresh = function() {
    return pe.H.useCacheRefresh();
  }, de.use = function(j) {
    return pe.H.use(j);
  }, de.useActionState = function(j, Y, te) {
    return pe.H.useActionState(j, Y, te);
  }, de.useCallback = function(j, Y) {
    return pe.H.useCallback(j, Y);
  }, de.useContext = function(j) {
    return pe.H.useContext(j);
  }, de.useDebugValue = function() {
  }, de.useDeferredValue = function(j, Y) {
    return pe.H.useDeferredValue(j, Y);
  }, de.useEffect = function(j, Y) {
    return pe.H.useEffect(j, Y);
  }, de.useEffectEvent = function(j) {
    return pe.H.useEffectEvent(j);
  }, de.useId = function() {
    return pe.H.useId();
  }, de.useImperativeHandle = function(j, Y, te) {
    return pe.H.useImperativeHandle(j, Y, te);
  }, de.useInsertionEffect = function(j, Y) {
    return pe.H.useInsertionEffect(j, Y);
  }, de.useLayoutEffect = function(j, Y) {
    return pe.H.useLayoutEffect(j, Y);
  }, de.useMemo = function(j, Y) {
    return pe.H.useMemo(j, Y);
  }, de.useOptimistic = function(j, Y) {
    return pe.H.useOptimistic(j, Y);
  }, de.useReducer = function(j, Y, te) {
    return pe.H.useReducer(j, Y, te);
  }, de.useRef = function(j) {
    return pe.H.useRef(j);
  }, de.useState = function(j) {
    return pe.H.useState(j);
  }, de.useSyncExternalStore = function(j, Y, te) {
    return pe.H.useSyncExternalStore(
      j,
      Y,
      te
    );
  }, de.useTransition = function() {
    return pe.H.useTransition();
  }, de.version = "19.3.1", de;
}
var Vp;
function jc() {
  return Vp || (Vp = 1, cc.exports = c0()), cc.exports;
}
var Zp;
function d0() {
  return Zp || (Zp = 1, rc.exports = r0()), rc.exports;
}
var s = d0(), Ce = jc();
const _e = /* @__PURE__ */ o0(Ce);
var dc = { exports: {} }, Wn = {}, fc = { exports: {} }, hc = {};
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
  return qp || (qp = 1, (function(o) {
    function h(Q, se) {
      var ne = Q.length;
      Q.push(se);
      e: for (; 0 < ne; ) {
        var ke = ne - 1 >>> 1, ie = Q[ke];
        if (0 < f(ie, se))
          Q[ke] = se, Q[ne] = ie, ne = ke;
        else break e;
      }
    }
    function y(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function c(Q) {
      if (Q.length === 0) return null;
      var se = Q[0], ne = Q.pop();
      if (ne !== se) {
        Q[0] = ne;
        e: for (var ke = 0, ie = Q.length, At = ie >>> 1; ke < At; ) {
          var Pe = 2 * (ke + 1) - 1, ul = Q[Pe], j = Pe + 1, Y = Q[j];
          if (0 > f(ul, ne))
            j < ie && 0 > f(Y, ul) ? (Q[ke] = Y, Q[j] = ne, ke = j) : (Q[ke] = ul, Q[Pe] = ne, ke = Pe);
          else if (j < ie && 0 > f(Y, ne))
            Q[ke] = Y, Q[j] = ne, ke = j;
          else break e;
        }
      }
      return se;
    }
    function f(Q, se) {
      var ne = Q.sortIndex - se.sortIndex;
      return ne !== 0 ? ne : Q.id - se.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      o.unstable_now = function() {
        return g.now();
      };
    } else {
      var p = Date, b = p.now();
      o.unstable_now = function() {
        return p.now() - b;
      };
    }
    var w = [], B = [], L = 1, z = null, D = 3, q = !1, oe = !1, he = !1, J = !1, re = typeof setTimeout == "function" ? setTimeout : null, xe = typeof clearTimeout == "function" ? clearTimeout : null, Se = typeof setImmediate < "u" ? setImmediate : null;
    function He(Q) {
      for (var se = y(B); se !== null; ) {
        if (se.callback === null) c(B);
        else if (se.startTime <= Q)
          c(B), se.sortIndex = se.expirationTime, h(w, se);
        else break;
        se = y(B);
      }
    }
    function Xe(Q) {
      if (he = !1, He(Q), !oe)
        if (y(w) !== null)
          oe = !0, Te || (Te = !0, $e());
        else {
          var se = y(B);
          se !== null && Le(Xe, se.startTime - Q);
        }
    }
    var Te = !1, ce = -1, pe = 5, Ie = -1;
    function le() {
      return J ? !0 : !(o.unstable_now() - Ie < pe);
    }
    function ze() {
      if (J = !1, Te) {
        var Q = o.unstable_now();
        Ie = Q;
        var se = !0;
        try {
          e: {
            oe = !1, he && (he = !1, xe(ce), ce = -1), q = !0;
            var ne = D;
            try {
              t: {
                for (He(Q), z = y(w); z !== null && !(z.expirationTime > Q && le()); ) {
                  var ke = z.callback;
                  if (typeof ke == "function") {
                    z.callback = null, D = z.priorityLevel;
                    var ie = ke(
                      z.expirationTime <= Q
                    );
                    if (Q = o.unstable_now(), typeof ie == "function") {
                      z.callback = ie, He(Q), se = !0;
                      break t;
                    }
                    z === y(w) && c(w), He(Q);
                  } else c(w);
                  z = y(w);
                }
                if (z !== null) se = !0;
                else {
                  var At = y(B);
                  At !== null && Le(
                    Xe,
                    At.startTime - Q
                  ), se = !1;
                }
              }
              break e;
            } finally {
              z = null, D = ne, q = !1;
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
      ce = re(function() {
        Q(o.unstable_now());
      }, se);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, o.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : pe = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return D;
    }, o.unstable_next = function(Q) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var se = 3;
          break;
        default:
          se = D;
      }
      var ne = D;
      D = se;
      try {
        return Q();
      } finally {
        D = ne;
      }
    }, o.unstable_requestPaint = function() {
      J = !0;
    }, o.unstable_runWithPriority = function(Q, se) {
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
      var ne = D;
      D = Q;
      try {
        return se();
      } finally {
        D = ne;
      }
    }, o.unstable_scheduleCallback = function(Q, se, ne) {
      var ke = o.unstable_now();
      switch (typeof ne == "object" && ne !== null ? (ne = ne.delay, ne = typeof ne == "number" && 0 < ne ? ke + ne : ke) : ne = ke, Q) {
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
      return ie = ne + ie, Q = {
        id: L++,
        callback: se,
        priorityLevel: Q,
        startTime: ne,
        expirationTime: ie,
        sortIndex: -1
      }, ne > ke ? (Q.sortIndex = ne, h(B, Q), y(w) === null && Q === y(B) && (he ? (xe(ce), ce = -1) : he = !0, Le(Xe, ne - ke))) : (Q.sortIndex = ie, h(w, Q), oe || q || (oe = !0, Te || (Te = !0, $e()))), Q;
    }, o.unstable_shouldYield = le, o.unstable_wrapCallback = function(Q) {
      var se = D;
      return function() {
        var ne = D;
        D = se;
        try {
          return Q.apply(this, arguments);
        } finally {
          D = ne;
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
  var o = jc();
  function h(L) {
    var z = "https://react.dev/errors/" + L;
    if (1 < arguments.length) {
      z += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var D = 2; D < arguments.length; D++)
        z += "&args[]=" + encodeURIComponent(arguments[D]);
    }
    return "Minified React error #" + L + "; visit " + z + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, f = Symbol.for("react.portal"), g = Symbol.for("react.recoverable"), p = Symbol.for("react.optimistic_key");
  function b(L, z, D) {
    var q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: q == null ? null : q === p ? p : "" + q,
      children: L,
      containerInfo: z,
      implementation: D
    };
  }
  var w = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(L, z) {
    if (L === "font") return "";
    if (typeof z == "string")
      return z === "use-credentials" ? z : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, wt.browser = function(L) {
    return { $$typeof: g, _reason: L };
  }, wt.createPortal = function(L, z) {
    var D = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!z || z.nodeType !== 1 && z.nodeType !== 9 && z.nodeType !== 11)
      throw Error(h(299));
    return b(L, z, null, D);
  }, wt.flushSync = function(L) {
    var z = w.T, D = c.p;
    try {
      if (w.T = null, c.p = 2, L) return L();
    } finally {
      w.T = z, c.p = D, c.d.f();
    }
  }, wt.preconnect = function(L, z) {
    typeof L == "string" && (z ? (z = z.crossOrigin, z = typeof z == "string" ? z === "use-credentials" ? z : "" : void 0) : z = null, c.d.C(L, z));
  }, wt.prefetchDNS = function(L) {
    typeof L == "string" && c.d.D(L);
  }, wt.preinit = function(L, z) {
    if (typeof L == "string" && z && typeof z.as == "string") {
      var D = z.as, q = B(D, z.crossOrigin), oe = typeof z.integrity == "string" ? z.integrity : void 0, he = typeof z.fetchPriority == "string" ? z.fetchPriority : void 0;
      D === "style" ? c.d.S(
        L,
        typeof z.precedence == "string" ? z.precedence : void 0,
        {
          crossOrigin: q,
          integrity: oe,
          fetchPriority: he
        }
      ) : D === "script" && c.d.X(L, {
        crossOrigin: q,
        integrity: oe,
        fetchPriority: he,
        nonce: typeof z.nonce == "string" ? z.nonce : void 0
      });
    }
  }, wt.preinitModule = function(L, z) {
    if (typeof L == "string")
      if (typeof z == "object" && z !== null) {
        if (z.as == null || z.as === "script") {
          var D = B(
            z.as,
            z.crossOrigin
          );
          c.d.M(L, {
            crossOrigin: D,
            integrity: typeof z.integrity == "string" ? z.integrity : void 0,
            nonce: typeof z.nonce == "string" ? z.nonce : void 0,
            fetchPriority: typeof z.fetchPriority == "string" ? z.fetchPriority : void 0
          });
        }
      } else z == null && c.d.M(L);
  }, wt.preload = function(L, z) {
    if (typeof L == "string" && typeof z == "object" && z !== null && typeof z.as == "string") {
      var D = z.as, q = B(D, z.crossOrigin);
      c.d.L(L, D, {
        crossOrigin: q,
        integrity: typeof z.integrity == "string" ? z.integrity : void 0,
        nonce: typeof z.nonce == "string" ? z.nonce : void 0,
        type: typeof z.type == "string" ? z.type : void 0,
        fetchPriority: typeof z.fetchPriority == "string" ? z.fetchPriority : void 0,
        referrerPolicy: typeof z.referrerPolicy == "string" ? z.referrerPolicy : void 0,
        imageSrcSet: typeof z.imageSrcSet == "string" ? z.imageSrcSet : void 0,
        imageSizes: typeof z.imageSizes == "string" ? z.imageSizes : void 0,
        media: typeof z.media == "string" ? z.media : void 0
      });
    }
  }, wt.preloadModule = function(L, z) {
    if (typeof L == "string")
      if (z) {
        var D = B(z.as, z.crossOrigin);
        c.d.m(L, {
          as: typeof z.as == "string" && z.as !== "script" ? z.as : void 0,
          crossOrigin: D,
          integrity: typeof z.integrity == "string" ? z.integrity : void 0,
          nonce: typeof z.nonce == "string" ? z.nonce : void 0,
          fetchPriority: typeof z.fetchPriority == "string" ? z.fetchPriority : void 0
        });
      } else c.d.m(L);
  }, wt.requestFormReset = function(L) {
    c.d.r(L);
  }, wt.unstable_batchedUpdates = function(L, z) {
    return L(z);
  }, wt.useFormState = function(L, z, D) {
    return w.H.useFormState(L, z, D);
  }, wt.useFormStatus = function() {
    return w.H.useHostTransitionStatus();
  }, wt.version = "19.3.1", wt;
}
var Kp;
function g0() {
  if (Kp) return pc.exports;
  Kp = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (h) {
        console.error(h);
      }
  }
  return o(), pc.exports = p0(), pc.exports;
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
  if (Jp) return Wn;
  Jp = 1;
  var o = h0(), h = jc(), y = g0();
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
  function p(e) {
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
  function w(e) {
    if (g(e) !== e)
      throw Error(c(188));
  }
  function B(e) {
    var t = e.alternate;
    if (!t) {
      if (t = g(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var l = e, i = t; ; ) {
      var a = l.return;
      if (a === null) break;
      var n = a.alternate;
      if (n === null) {
        if (i = a.return, i !== null) {
          l = i;
          continue;
        }
        break;
      }
      if (a.child === n.child) {
        for (n = a.child; n; ) {
          if (n === l) return w(a), e;
          if (n === i) return w(a), t;
          n = n.sibling;
        }
        throw Error(c(188));
      }
      if (l.return !== i.return) l = a, i = n;
      else {
        for (var u = !1, d = a.child; d; ) {
          if (d === l) {
            u = !0, l = a, i = n;
            break;
          }
          if (d === i) {
            u = !0, i = a, l = n;
            break;
          }
          d = d.sibling;
        }
        if (!u) {
          for (d = n.child; d; ) {
            if (d === l) {
              u = !0, l = n, i = a;
              break;
            }
            if (d === i) {
              u = !0, i = n, l = a;
              break;
            }
            d = d.sibling;
          }
          if (!u) throw Error(c(189));
        }
      }
      if (l.alternate !== i) throw Error(c(190));
    }
    if (l.tag !== 3) throw Error(c(188));
    return l.stateNode.current === l ? e : t;
  }
  function L(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = L(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function z(e, t, l, i, a, n) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, i, a, n) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && z(
        e.child,
        t,
        l,
        i,
        a,
        n
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function D(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function q(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function oe(e) {
    var t = [null, null], l = D(e);
    return l === null || he(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function he(e, t, l, i) {
    for (; l !== null; ) {
      if (l === t) i.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (i.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && he(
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
  function He(e, t, l) {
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
    for (var i = 0, a = e; a; a = l(a)) i++;
    a = 0;
    for (var n = t; n; n = l(n)) a++;
    for (; 0 < i - a; ) e = l(e), i--;
    for (; 0 < a - i; ) t = l(t), a--;
    for (; i--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var ce = Object.assign, pe = Symbol.for("react.element"), Ie = Symbol.for("react.transitional.element"), le = Symbol.for("react.portal"), ze = Symbol.for("react.fragment"), $e = Symbol.for("react.strict_mode"), Fe = Symbol.for("react.profiler"), ft = Symbol.for("react.consumer"), Le = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), se = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), ke = Symbol.for("react.memo"), ie = Symbol.for("react.lazy"), At = Symbol.for("react.activity"), Pe = Symbol.for("react.legacy_hidden"), ul = Symbol.for("react.memo_cache_sentinel"), j = Symbol.for("react.view_transition"), Y = Symbol.for("react.recoverable"), te = Symbol.iterator;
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
      case ne:
        return "SuspenseList";
      case At:
        return "Activity";
      case j:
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
        case ke:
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
  var Ee = Array.isArray, C = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, k = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, E = [], U = -1;
  function X(e) {
    return { current: e };
  }
  function Z(e) {
    0 > U || (e.current = E[U], E[U] = null, U--);
  }
  function V(e, t) {
    U++, E[U] = e.current, e.current = t;
  }
  var fe = X(null), Re = X(null), Ze = X(null), Jl = X(null);
  function xl(e, t) {
    switch (V(Ze, t), V(Re, e), V(fe, null), t.nodeType) {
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
    Z(fe), V(fe, e);
  }
  function $t() {
    Z(fe), Z(Re), Z(Ze);
  }
  function Wl(e) {
    var t = e.memoizedState;
    t !== null && (qa._currentValue = t.memoizedState, V(Jl, e)), t = fe.current;
    var l = Ih(t, e.type);
    t !== l && (V(Re, e), V(fe, l));
  }
  function Ut(e) {
    Re.current === e && (Z(fe), Z(Re)), Jl.current === e && (Z(Jl), qa._currentValue = k);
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
  var $a = !1;
  function ki(e, t) {
    if (!e || $a) return "";
    $a = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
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
                } catch (K) {
                  var M = K;
                }
                Reflect.construct(e, [], R);
              } else {
                try {
                  R.call();
                } catch (K) {
                  M = K;
                }
                R = !1;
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
                  }), R = !0, new e();
                } finally {
                  R && (_ !== void 0 ? Object.defineProperty(e.prototype, "props", _) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                M = K;
              }
              (R = e()) && typeof R.catch == "function" && R.catch(function() {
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
      var a = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = i.DetermineComponentFrameRoot(), u = n[0], d = n[1];
      if (u && d) {
        var x = u.split(`
`), T = d.split(`
`);
        for (a = i = 0; i < x.length && !x[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; a < T.length && !T[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (i === x.length || a === T.length)
          for (i = x.length - 1, a = T.length - 1; 1 <= i && 0 <= a && x[i] !== T[a]; )
            a--;
        for (; 1 <= i && 0 <= a; i--, a--)
          if (x[i] !== T[a]) {
            if (i !== 1 || a !== 1)
              do
                if (i--, a--, 0 > a || x[i] !== T[a]) {
                  var O = `
` + x[i].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= i && 0 <= a);
            break;
          }
      }
    } finally {
      $a = !1, Error.prepareStackTrace = l;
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
        return ki(e.type, !1);
      case 11:
        return ki(e.type.render, !1);
      case 1:
        return ki(e.type, !0);
      case 31:
        return Mt("Activity");
      case 30:
        return Mt("ViewTransition");
      default:
        return "";
    }
  }
  function Fn(e) {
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
  var Il = Object.prototype.hasOwnProperty, Fa = o.unstable_scheduleCallback, Pa = o.unstable_cancelCallback, Uu = o.unstable_shouldYield, Hu = o.unstable_requestPaint, _t = o.unstable_now, Pn = o.unstable_getCurrentPriorityLevel, es = o.unstable_ImmediatePriority, ts = o.unstable_UserBlockingPriority, ia = o.unstable_NormalPriority, ls = o.unstable_LowPriority, en = o.unstable_IdlePriority, is = o.log, as = o.unstable_setDisableYieldValue, $l = null, Nt = null;
  function rl(e) {
    if (typeof is == "function" && as(e), Nt && typeof Nt.setStrictMode == "function")
      try {
        Nt.setStrictMode($l, e);
      } catch {
      }
  }
  var Tt = Math.clz32 ? Math.clz32 : us, ns = Math.log, ss = Math.LN2;
  function us(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ns(e) / ss | 0) | 0;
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
    var a = 0, n = e.suspendedLanes, u = e.pingedLanes;
    e = e.warmLanes;
    var d = i & 134217727;
    return d !== 0 ? (i = d & ~n, i !== 0 ? a = bl(i) : (u &= d, u !== 0 ? a = bl(u) : l || (l = d & ~e, l !== 0 && (a = bl(l))))) : (d = i & ~n, d !== 0 ? a = bl(d) : u !== 0 ? a = bl(u) : l || (l = i & ~e, l !== 0 && (a = bl(l)))), a === 0 ? 0 : t !== 0 && t !== a && (t & n) === 0 && (n = a & -a, l = t & -t, n >= l || n === 32 && (l & 4194048) !== 0) ? t : a;
  }
  function Fl(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function tn(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var i = 31 - Tt(l), a = 1 << i;
        t |= e[i], l &= ~a;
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
  function S(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function G(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function W(e, t, l, i, a, n) {
    var u = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var d = e.entanglements, x = e.expirationTimes, T = e.hiddenUpdates;
    for (l = u & ~l; 0 < l; ) {
      var O = 31 - Tt(l), R = 1 << O;
      d[O] = 0, x[O] = -1;
      var M = T[O];
      if (M !== null)
        for (T[O] = null, O = 0; O < M.length; O++) {
          var _ = M[O];
          _ !== null && (_.lane &= -536870913);
        }
      l &= ~R;
    }
    i !== 0 && $(e, i, 0), n !== 0 && a === 0 && e.tag !== 0 && (e.suspendedLanes |= n & ~(u & ~t));
  }
  function $(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - Tt(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | l & 261930;
  }
  function qe(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var i = 31 - Tt(l), a = 1 << i;
      a & t | e[i] & t && (e[i] |= t), l &= ~a;
    }
  }
  function ht(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : ln(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function ln(e) {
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
  var Cl = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Cl, Ht = "__reactProps$" + Cl, aa = "__reactContainer$" + Cl, Nc = "__reactEvents$" + Cl, Sg = "__reactListeners$" + Cl, zg = "__reactHandles$" + Cl, Tc = "__reactResources$" + Cl, an = "__reactMarker$" + Cl, os = "__reactLoad$" + Cl;
  function rs(e) {
    delete e[bt], delete e[Ht], delete e[Sg], delete e[zg];
  }
  function Li(e) {
    var t;
    if (t = e[bt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[aa] || l[bt]) {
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
  function na(e) {
    if (e = e[bt] || e[aa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function nn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function sa(e) {
    var t = e[Tc];
    return t || (t = e[Tc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function pt(e) {
    e[an] = !0;
  }
  function kc(e) {
    e[os] = void 0;
  }
  var Ac = /* @__PURE__ */ new Set(), _c = {};
  function Di(e, t) {
    ua(e, t), ua(e + "Capture", t);
  }
  function ua(e, t) {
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
      var a = i.get, n = i.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(u) {
          l = "" + u, n.call(this, u);
        }
      }), Object.defineProperty(e, t, {
        enumerable: i.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(u) {
          l = "" + u;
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
  function Uc(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), i = "";
    return e && (i = Dc(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Ng = /[\n"\\]/g;
  function Ft(e) {
    return e.replace(
      Ng,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Bu(e, t, l, i, a, n, u, d) {
    e.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? e.type = u : e.removeAttribute("type"), t != null ? u === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Zt(t)) : e.value !== "" + Zt(t) && (e.value = "" + Zt(t)) : u !== "submit" && u !== "reset" || e.removeAttribute("value"), t != null ? u === "number" && e.value == t ? Gu(e, Zt(e.value)) : Gu(e, Zt(t)) : l != null ? Gu(e, Zt(l)) : i != null && e.removeAttribute("value"), a == null && n != null && (e.defaultChecked = !!n), a != null && (e.checked = a && typeof a != "function" && typeof a != "symbol"), d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.name = "" + Zt(d) : e.removeAttribute("name");
  }
  function Hc(e, t, l, i, a, n, u, d) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (e.type = n), t != null || l != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        Ru(e);
        return;
      }
      l = l != null ? "" + Zt(l) : "", t = t != null ? "" + Zt(t) : l, d || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? a, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = d ? e.checked : !!i, e.defaultChecked = !!i, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.name = u), Ru(e);
  }
  function Gu(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function oa(e, t, l, i) {
    if (e = e.options, t) {
      t = {};
      for (var a = 0; a < l.length; a++)
        t["$" + l[a]] = !0;
      for (l = 0; l < e.length; l++)
        a = t.hasOwnProperty("$" + e[l].value), e[l].selected !== a && (e[l].selected = a), a && i && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Zt(l), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === l) {
          e[a].selected = !0, i && (e[a].defaultSelected = !0);
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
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
  function ra(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Tg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Gc(e, t, l) {
    var i = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Tg.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Yc(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, l != null) {
      for (var i in l)
        !l.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "", Oe = !0);
      for (var a in t)
        i = t[a], t.hasOwnProperty(a) && l[a] !== i && (Gc(e, a, i), Oe = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Gc(e, n, t[n]);
  }
  function Yu(e) {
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
  var kg = /* @__PURE__ */ new Map([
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
  var Vu = null;
  function Zu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ca = null, da = null;
  function Vc(e) {
    var t = na(e);
    if (t && (e = t.stateNode)) {
      var l = e[Ht] || null;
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
                var a = i[Ht] || null;
                if (!a) throw Error(c(90));
                Bu(
                  i,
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
            for (t = 0; t < l.length; t++)
              i = l[t], i.form === e.form && Uc(i);
          }
          break e;
        case "textarea":
          Rc(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && oa(e, !!l.multiple, t, !1);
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
      if (qu = !1, (ca !== null || da !== null) && (fu(), ca && (t = ca, e = da, da = ca = null, Vc(t), e)))
        for (t = 0; t < e.length; t++) Vc(e[t]);
    }
  }
  function sn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var i = l[Ht] || null;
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
      var un = {};
      Object.defineProperty(un, "passive", {
        get: function() {
          Qu = !0;
        }
      }), window.addEventListener("test", un, un), window.removeEventListener("test", un, un);
    } catch {
      Qu = !1;
    }
  var ei = null, Xu = null, hs = null;
  function qc() {
    if (hs) return hs;
    var e, t = Xu, l = t.length, i, a = "value" in ei ? ei.value : ei.textContent, n = a.length;
    for (e = 0; e < l && t[e] === a[e]; e++) ;
    var u = l - e;
    for (i = 1; i <= u && t[l - i] === a[n - i]; i++) ;
    return hs = a.slice(e, 1 < i ? 1 - i : void 0);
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
    function t(l, i, a, n, u) {
      this._reactName = l, this._targetInst = a, this.type = i, this.nativeEvent = n, this.target = u, this.currentTarget = null;
      for (var d in e)
        e.hasOwnProperty(d) && (l = e[d], this[d] = l ? l(n) : n[d]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? gs : Qc, this.isPropagationStopped = Qc, this;
    }
    return ce(t.prototype, {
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
  }, ms = Ct(ti), on = ce({}, ti, { view: 0, detail: 0 }), _g = Ct(on), Ku, Ju, rn, xs = ce({}, on, {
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
      return "movementX" in e ? e.movementX : (e !== rn && (rn && e.type === "mousemove" ? (Ku = e.screenX - rn.screenX, Ju = e.screenY - rn.screenY) : Ju = Ku = 0, rn = e), Ku);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ju;
    }
  }), Xc = Ct(xs), Cg = ce({}, xs, { dataTransfer: 0 }), Og = Ct(Cg), Lg = ce({}, on, { relatedTarget: 0 }), Wu = Ct(Lg), Dg = ce({}, ti, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ug = Ct(Dg), Hg = ce({}, ti, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Rg = Ct(Hg), Bg = ce({}, ti, { data: 0 }), Kc = Ct(Bg), Gg = {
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
  }, Yg = {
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
  }, Vg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Zg(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Vg[e]) ? !!t[e] : !1;
  }
  function Iu() {
    return Zg;
  }
  var qg = ce({}, on, {
    key: function(e) {
      if (e.key) {
        var t = Gg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ps(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Yg[e.keyCode] || "Unidentified" : "";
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
  }), Qg = Ct(qg), Xg = ce({}, xs, {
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
  }), Jc = Ct(Xg), Kg = ce({}, ti, { submitter: 0 }), Jg = Ct(Kg), Wg = ce({}, on, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Iu
  }), Ig = Ct(Wg), $g = ce({}, ti, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fg = Ct($g), Pg = ce({}, xs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), e1 = Ct(Pg), t1 = ce({}, ti, {
    newState: 0,
    oldState: 0,
    source: 0
  }), l1 = Ct(t1), i1 = [9, 13, 27, 32], $u = Ll && "CompositionEvent" in window, cn = null;
  Ll && "documentMode" in document && (cn = document.documentMode);
  var a1 = Ll && "TextEvent" in window && !cn, Wc = Ll && (!$u || cn && 8 < cn && 11 >= cn), Ic = " ", $c = !1;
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
  var fa = !1;
  function n1(e, t) {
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
    if (fa)
      return e === "compositionend" || !$u && Fc(e, t) ? (e = qc(), hs = Xu = ei = null, fa = !1, e) : null;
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
    ca ? da ? da.push(i) : da = [i] : ca = i, t = bu(t, "onChange"), 0 < t.length && (l = new ms(
      "onChange",
      "change",
      null,
      l,
      i
    ), e.push({ event: l, listeners: t }));
  }
  var dn = null, fn = null;
  function o1(e) {
    Zh(e, 0);
  }
  function bs(e) {
    var t = nn(e);
    if (Uc(t)) return e;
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
        var ad = document.createElement("div");
        ad.setAttribute("oninput", "return;"), Pu = typeof ad.oninput == "function";
      }
      Fu = Pu;
    } else Fu = !1;
    id = Fu && (!document.documentMode || 9 < document.documentMode);
  }
  function nd() {
    dn && (dn.detachEvent("onpropertychange", sd), fn = dn = null);
  }
  function sd(e) {
    if (e.propertyName === "value" && bs(fn)) {
      var t = [];
      td(
        t,
        fn,
        e,
        Zu(e)
      ), Zc(o1, t);
    }
  }
  function r1(e, t, l) {
    e === "focusin" ? (nd(), dn = t, fn = l, dn.attachEvent("onpropertychange", sd)) : e === "focusout" && nd();
  }
  function c1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return bs(fn);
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
  function hn(e, t) {
    if (qt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), i = Object.keys(t);
    if (l.length !== i.length) return !1;
    for (i = 0; i < l.length; i++) {
      var a = l[i];
      if (!Il.call(t, a) || !qt(e[a], t[a]))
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
  var p1 = Ll && "documentMode" in document && 11 >= document.documentMode, ha = null, lo = null, pn = null, io = !1;
  function dd(e, t, l) {
    var i = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    io || ha == null || ha !== eo(i) || (i = ha, "selectionStart" in i && to(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), pn && hn(pn, i) || (pn = i, i = bu(lo, "onSelect"), 0 < i.length && (t = new ms(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: i }), t.target = ha)));
  }
  function Ui(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var pa = {
    animationend: Ui("Animation", "AnimationEnd"),
    animationiteration: Ui("Animation", "AnimationIteration"),
    animationstart: Ui("Animation", "AnimationStart"),
    transitionrun: Ui("Transition", "TransitionRun"),
    transitionstart: Ui("Transition", "TransitionStart"),
    transitioncancel: Ui("Transition", "TransitionCancel"),
    transitionend: Ui("Transition", "TransitionEnd")
  }, ao = {}, fd = {};
  Ll && (fd = document.createElement("div").style, "AnimationEvent" in window || (delete pa.animationend.animation, delete pa.animationiteration.animation, delete pa.animationstart.animation), "TransitionEvent" in window || delete pa.transitionend.transition);
  function Hi(e) {
    if (ao[e]) return ao[e];
    if (!pa[e]) return e;
    var t = pa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in fd)
        return ao[e] = t[l];
    return e;
  }
  var hd = Hi("animationend"), pd = Hi("animationiteration"), gd = Hi("animationstart"), g1 = Hi("transitionrun"), m1 = Hi("transitionstart"), x1 = Hi("transitioncancel"), md = Hi("transitionend"), xd = /* @__PURE__ */ new Map(), no = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  no.push("scrollEnd");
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
    var t = null, l = La;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var a = e[l[i]];
        if (a != null) {
          if (a === "none") return "none";
          t = t == null ? a : t + (" " + a);
        }
      }
    return t ?? e.default;
  }
  function Ul(e, t) {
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
  }, Pt = [], ga = 0, so = 0;
  function vs() {
    for (var e = ga, t = so = ga = 0; t < e; ) {
      var l = Pt[t];
      Pt[t++] = null;
      var i = Pt[t];
      Pt[t++] = null;
      var a = Pt[t];
      Pt[t++] = null;
      var n = Pt[t];
      if (Pt[t++] = null, i !== null && a !== null) {
        var u = i.pending;
        u === null ? a.next = a : (a.next = u.next, u.next = a), i.pending = a;
      }
      n !== 0 && yd(l, a, n);
    }
  }
  function js(e, t, l, i) {
    Pt[ga++] = e, Pt[ga++] = t, Pt[ga++] = l, Pt[ga++] = i, so |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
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
    for (var a = !1, n = e.return; n !== null; )
      n.childLanes |= l, i = n.alternate, i !== null && (i.childLanes |= l), n.tag === 22 && (e = n.stateNode, e === null || e._visibility & 1 || (a = !0)), e = n, n = n.return;
    return e.tag === 3 ? (n = e.stateNode, a && t !== null && (a = 31 - Tt(l), e = n.hiddenUpdates, i = e[a], i === null ? e[a] = [t] : i.push(t), t.lane = l | 536870912), n) : null;
  }
  function Ss(e) {
    if (50 < Un)
      throw Un = 0, du = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ma = {};
  function y1(e, t, l, i) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Rt(e, t, l, i) {
    return new y1(e, t, l, i);
  }
  function oo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Hl(e, t) {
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
  function zs(e, t, l, i, a, n) {
    var u = 0;
    if (i = e, typeof i == "function") oo(i) && (u = 1);
    else if (typeof i == "string")
      u = Km(
        e,
        l,
        fe.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (i) {
        case At:
          return e = Rt(31, l, t, a), e.elementType = At, e.lanes = n, e;
        case ze:
          return Bi(l.children, a, n, t);
        case $e:
          u = 8, a |= 24;
          break;
        case Fe:
          return e = Rt(12, l, t, a | 2), e.elementType = Fe, e.lanes = n, e;
        case se:
          return e = Rt(13, l, t, a), e.elementType = se, e.lanes = n, e;
        case ne:
          return e = Rt(19, l, t, a), e.elementType = ne, e.lanes = n, e;
        case Pe:
        case j:
          return e = a | 32, e = Rt(30, l, t, e), e.elementType = j, e.lanes = n, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case Le:
                u = 10;
                break e;
              case ft:
                u = 9;
                break e;
              case Q:
                u = 11;
                break e;
              case ke:
                u = 14;
                break e;
              case ie:
                u = 16, i = null;
                break e;
            }
          u = 29, l = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), i = null;
      }
    return t = Rt(u, l, t, a), t.elementType = e, t.type = i, t.lanes = n, t;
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
        stack: Fn(t)
      }, Sd.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Fn(t)
    };
  }
  var xa = [], ba = 0, ws = null, gn = 0, tl = [], ll = 0, li = null, vl = 1, jl = "";
  function Rl(e, t) {
    xa[ba++] = gn, xa[ba++] = ws, ws = e, gn = t;
  }
  function zd(e, t, l) {
    tl[ll++] = vl, tl[ll++] = jl, tl[ll++] = li, li = e;
    var i = vl;
    e = jl;
    var a = 32 - Tt(i) - 1;
    i &= ~(1 << a), l += 1;
    var n = 32 - Tt(t) + a;
    if (30 < n) {
      var u = a - a % 5;
      n = (i & (1 << u) - 1).toString(32), i >>= u, a -= u, vl = 1 << 32 - Tt(t) + a | l << a | i, jl = n + e;
    } else
      vl = 1 << n | l << a | i, jl = e;
  }
  function Es(e) {
    e.return !== null && (Rl(e, 1), zd(e, 1, 0));
  }
  function fo(e) {
    for (; e === ws; )
      ws = xa[--ba], xa[ba] = null, gn = xa[--ba], xa[ba] = null;
    for (; e === li; )
      li = tl[--ll], tl[ll] = null, jl = tl[--ll], tl[ll] = null, vl = tl[--ll], tl[ll] = null;
  }
  function wd(e, t) {
    tl[ll++] = vl, tl[ll++] = jl, tl[ll++] = li, vl = t.id, jl = t.overflow, li = e;
  }
  var gt = null, Ke = null, be = !1, ii = null, il = !1, ho = Error(c(519));
  function ai(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw mn(el(t, e)), ho;
  }
  function Ed(e) {
    var t = e.stateNode, l = e.type, i = e.memoizedProps;
    switch (t[bt] = e, t[Ht] = i, l) {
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
        for (l = 0; l < Rn.length; l++)
          je(Rn[l], t);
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
        je("invalid", t), Hc(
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
    l = i.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || i.suppressHydrationWarning === !0 || Kh(t.textContent, l) ? (i.popover != null && (je("beforetoggle", t), je("toggle", t)), i.onScroll != null && je("scroll", t), i.onScrollEnd != null && je("scrollend", t), i.onClick != null && (t.onclick = yl), t = !0) : t = !1, t || ai(e, !0);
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
  function ya(e) {
    if (e !== gt) return !1;
    if (!be) return Ms(e), be = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Zr(e.type, e.memoizedProps)), l = !l), l && Ke && ai(e), Ms(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ke = fp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ke = fp(e);
    } else
      t === 27 ? (t = Ke, vi(e.type) ? (e = Fr, Fr = null, Ke = e) : Ke = t) : Ke = gt ? nl(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Gi() {
    Ke = gt = null, be = !1;
  }
  function po() {
    var e = ii;
    return e !== null && (Yt === null ? Yt = e : Yt.push.apply(
      Yt,
      e
    ), ii = null), e;
  }
  function mn(e) {
    ii === null ? ii = [e] : ii.push(e);
  }
  var go = X(null), Yi = null, Bl = null;
  function ni(e, t, l) {
    V(go, t._currentValue), t._currentValue = l;
  }
  function Gl(e) {
    e._currentValue = go.current, Z(go);
  }
  function Ns(e, t, l) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function mo(e, t, l, i) {
    var a = e.child;
    for (a !== null && (a.return = e); a !== null; ) {
      var n = a.dependencies;
      if (n !== null) {
        var u = a.child;
        n = n.firstContext;
        e: for (; n !== null; ) {
          var d = n;
          n = a;
          for (var x = 0; x < t.length; x++)
            if (d.context === t[x]) {
              n.lanes |= l, d = n.alternate, d !== null && (d.lanes |= l), Ns(
                n.return,
                l,
                e
              ), i || (u = null);
              break e;
            }
          n = d.next;
        }
      } else if (a.tag === 18) {
        if (u = a.return, u === null) throw Error(c(341));
        u.lanes |= l, n = u.alternate, n !== null && (n.lanes |= l), Ns(u, l, e), u = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= l, u = a.alternate, u !== null && (u.lanes |= l), Ns(
          a.return,
          l,
          e
        ), u = a.child, u = u !== null ? u.sibling : null) : u = a.child;
      if (u !== null) u.return = a;
      else
        for (u = a; u !== null; ) {
          if (u === e) {
            u = null;
            break;
          }
          if (a = u.sibling, a !== null) {
            a.return = u.return, u = a;
            break;
          }
          u = u.return;
        }
      a = u;
    }
  }
  function Vi(e, t, l, i) {
    e = null;
    for (var a = t, n = !1; a !== null; ) {
      if (!n) {
        if ((a.flags & 524288) !== 0) n = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var u = a.alternate;
        if (u === null) throw Error(c(387));
        if (u = u.memoizedProps, u !== null) {
          var d = a.type;
          qt(a.pendingProps.value, u.value) || (e !== null ? e.push(d) : e = [d]);
        }
      } else if (a === Jl.current) {
        if (u = a.alternate, u === null) throw Error(c(387));
        u.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e !== null ? e.push(qa) : e = [qa]);
      }
      a = a.return;
    }
    return e !== null && mo(
      t,
      e,
      l,
      i
    ), t.flags |= 262144, e !== null;
  }
  function Ts(e) {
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
    Yi = e, Bl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return Md(Yi, e);
  }
  function ks(e, t) {
    return Yi === null && Zi(e), Md(e, t);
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
  }, j1 = o.unstable_scheduleCallback, S1 = o.unstable_NormalPriority, nt = {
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
  function xn(e) {
    e.refCount--, e.refCount === 0 && j1(S1, function() {
      e.controller.abort();
    });
  }
  function Nd(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var i = t[e];
        l.indexOf(i) === -1 && l.push(i);
      }
    }
  }
  var bn = null;
  function z1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var yn = null, bo = 0, qi = 0, va = null;
  function w1(e, t) {
    if (yn === null) {
      var l = yn = [];
      bo = 0, qi = Lr(), va = {
        status: "pending",
        value: void 0,
        then: function(i) {
          l.push(i);
        }
      };
    }
    return bo++, t.then(Td, Td), t;
  }
  function Td() {
    if (--bo === 0 && (bn = null, yn !== null)) {
      va !== null && (va.status = "fulfilled");
      var e = yn;
      yn = null, qi = 0, va = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function E1(e, t) {
    var l = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        l.push(a);
      }
    };
    return e.then(
      function() {
        i.status = "fulfilled", i.value = t;
        for (var a = 0; a < l.length; a++) (0, l[a])(t);
      },
      function(a) {
        for (i.status = "rejected", i.reason = a, a = 0; a < l.length; a++)
          (0, l[a])(void 0);
      }
    ), i;
  }
  var kd = C.S;
  C.S = function(e, t) {
    if (Sh = _t(), typeof t == "object" && t !== null && typeof t.then == "function" && w1(e, t), bn !== null)
      for (var l = Ra; l !== null; )
        Nd(l, bn), l = l.next;
    if (l = e.types, l !== null) {
      for (var i = Ra; i !== null; )
        Nd(i, l), i = i.next;
      if (qi !== 0) {
        i = bn, i === null && (i = bn = []);
        for (var a = 0; a < l.length; a++) {
          var n = l[a];
          i.indexOf(n) === -1 && i.push(n);
        }
      }
    }
    kd !== null && kd(e, t);
  };
  var Qi = X(null);
  function yo() {
    var e = Qi.current;
    return e !== null ? e : Qe.pooledCache;
  }
  function As(e, t) {
    t === null ? V(Qi, Qi.current) : V(Qi, t.pool);
  }
  function Ad() {
    var e = yo();
    return e === null ? null : { parent: nt._currentValue, pool: e };
  }
  var ja = Error(c(460)), vo = Error(c(474)), _s = Error(c(542)), Cs = { then: function() {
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
                var a = t;
                a.status = "fulfilled", a.value = i;
              }
            },
            function(i) {
              if (t.status === "pending") {
                var a = t;
                a.status = "rejected", a.reason = i;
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
        throw Ki = t, ja;
    }
  }
  function Xi(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ki = l, ja) : l;
    }
  }
  var Ki = null;
  function Od() {
    if (Ki === null) throw Error(c(459));
    var e = Ki;
    return Ki = null, e;
  }
  function Ld(e) {
    if (e === ja || e === _s)
      throw Error(c(483));
  }
  var Sa = null, vn = 0;
  function Os(e) {
    var t = vn;
    return vn += 1, Sa === null && (Sa = []), Cd(Sa, e, t);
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
    function t(N, v) {
      if (e) {
        var A = N.deletions;
        A === null ? (N.deletions = [v], N.flags |= 16) : A.push(v);
      }
    }
    function l(N, v) {
      if (!e) return null;
      for (; v !== null; )
        t(N, v), v = v.sibling;
      return null;
    }
    function i(N) {
      for (var v = /* @__PURE__ */ new Map(); N !== null; )
        N.key === null ? v.set(N.index, N) : v.set(N.key, N), N = N.sibling;
      return v;
    }
    function a(N, v) {
      return N = Hl(N, v), N.index = 0, N.sibling = null, N;
    }
    function n(N, v, A) {
      return N.index = A, e ? (A = N.alternate, A !== null ? (A = A.index, A < v ? (N.flags |= 2, v) : A) : (N.flags |= 134217730, v)) : (N.flags |= 1048576, v);
    }
    function u(N) {
      return e && N.alternate === null && (N.flags |= 134217730), N;
    }
    function d(N, v, A, H) {
      return v === null || v.tag !== 6 ? (v = ro(A, N.mode, H), v.return = N, v) : (v = a(v, A), v.return = N, v);
    }
    function x(N, v, A, H) {
      var F = A.type;
      return F === ze ? (N = O(
        N,
        v,
        A.props.children,
        H,
        A.key
      ), si(N, A), N) : v !== null && (v.elementType === F || typeof F == "object" && F !== null && F.$$typeof === ie && Xi(F) === v.type) ? (v = a(v, A.props), si(v, A), v.return = N, v) : (v = zs(
        A.type,
        A.key,
        A.props,
        null,
        N.mode,
        H
      ), si(v, A), v.return = N, v);
    }
    function T(N, v, A, H) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== A.containerInfo || v.stateNode.implementation !== A.implementation ? (v = co(A, N.mode, H), v.return = N, v) : (v = a(v, A.children || []), v.return = N, v);
    }
    function O(N, v, A, H, F) {
      return v === null || v.tag !== 7 ? (v = Bi(
        A,
        N.mode,
        H,
        F
      ), v.return = N, v) : (v = a(v, A), v.return = N, v);
    }
    function R(N, v, A) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = ro(
          "" + v,
          N.mode,
          A
        ), v.return = N, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Ie:
            return A = zs(
              v.type,
              v.key,
              v.props,
              null,
              N.mode,
              A
            ), si(A, v), A.return = N, A;
          case le:
            return v = co(
              v,
              N.mode,
              A
            ), v.return = N, v;
          case ie:
            return v = Xi(v), R(N, v, A);
        }
        if (Ee(v) || ee(v))
          return v = Bi(
            v,
            N.mode,
            A,
            null
          ), v.return = N, v;
        if (typeof v.then == "function")
          return R(N, Os(v), A);
        if (v.$$typeof === Le)
          return R(
            N,
            ks(N, v),
            A
          );
        Ls(N, v);
      }
      return null;
    }
    function M(N, v, A, H) {
      var F = v !== null ? v.key : null;
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return F !== null ? null : d(N, v, "" + A, H);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Ie:
            return A.key === F ? x(N, v, A, H) : null;
          case le:
            return A.key === F ? T(N, v, A, H) : null;
          case ie:
            return A = Xi(A), M(N, v, A, H);
        }
        if (Ee(A) || ee(A))
          return F !== null ? null : O(N, v, A, H, null);
        if (typeof A.then == "function")
          return M(
            N,
            v,
            Os(A),
            H
          );
        if (A.$$typeof === Le)
          return M(
            N,
            v,
            ks(N, A),
            H
          );
        Ls(N, A);
      }
      return null;
    }
    function _(N, v, A, H, F) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return N = N.get(A) || null, d(v, N, "" + H, F);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case Ie:
            return N = N.get(
              H.key === null ? A : H.key
            ) || null, x(v, N, H, F);
          case le:
            return N = N.get(
              H.key === null ? A : H.key
            ) || null, T(v, N, H, F);
          case ie:
            return H = Xi(H), _(
              N,
              v,
              A,
              H,
              F
            );
        }
        if (Ee(H) || ee(H))
          return N = N.get(A) || null, O(v, N, H, F, null);
        if (typeof H.then == "function")
          return _(
            N,
            v,
            A,
            Os(H),
            F
          );
        if (H.$$typeof === Le)
          return _(
            N,
            v,
            A,
            ks(v, H),
            F
          );
        Ls(v, H);
      }
      return null;
    }
    function K(N, v, A, H) {
      for (var F = null, Ne = null, ae = v, ue = v = 0, ot = null; ae !== null && ue < A.length; ue++) {
        ae.index > ue ? (ot = ae, ae = null) : ot = ae.sibling;
        var Ae = M(
          N,
          ae,
          A[ue],
          H
        );
        if (Ae === null) {
          ae === null && (ae = ot);
          break;
        }
        e && ae && Ae.alternate === null && t(N, ae), v = n(Ae, v, ue), Ne === null ? F = Ae : Ne.sibling = Ae, Ne = Ae, ae = ot;
      }
      if (ue === A.length)
        return l(N, ae), be && Rl(N, ue), F;
      if (ae === null) {
        for (; ue < A.length; ue++)
          ae = R(N, A[ue], H), ae !== null && (v = n(
            ae,
            v,
            ue
          ), Ne === null ? F = ae : Ne.sibling = ae, Ne = ae);
        return be && Rl(N, ue), F;
      }
      for (ae = i(ae); ue < A.length; ue++)
        ot = _(
          ae,
          N,
          ue,
          A[ue],
          H
        ), ot !== null && (e && (Ae = ot.alternate, Ae !== null && ae.delete(Ae.key === null ? ue : Ae.key)), v = n(
          ot,
          v,
          ue
        ), Ne === null ? F = ot : Ne.sibling = ot, Ne = ot);
      return e && ae.forEach(function(Ei) {
        return t(N, Ei);
      }), be && Rl(N, ue), F;
    }
    function P(N, v, A, H) {
      if (A == null) throw Error(c(151));
      for (var F = null, Ne = null, ae = v, ue = v = 0, ot = null, Ae = A.next(); ae !== null && !Ae.done; ue++, Ae = A.next()) {
        ae.index > ue ? (ot = ae, ae = null) : ot = ae.sibling;
        var Ei = M(N, ae, Ae.value, H);
        if (Ei === null) {
          ae === null && (ae = ot);
          break;
        }
        e && ae && Ei.alternate === null && t(N, ae), v = n(Ei, v, ue), Ne === null ? F = Ei : Ne.sibling = Ei, Ne = Ei, ae = ot;
      }
      if (Ae.done)
        return l(N, ae), be && Rl(N, ue), F;
      if (ae === null) {
        for (; !Ae.done; ue++, Ae = A.next())
          Ae = R(N, Ae.value, H), Ae !== null && (v = n(Ae, v, ue), Ne === null ? F = Ae : Ne.sibling = Ae, Ne = Ae);
        return be && Rl(N, ue), F;
      }
      for (ae = i(ae); !Ae.done; ue++, Ae = A.next())
        Ae = _(ae, N, ue, Ae.value, H), Ae !== null && (e && (ot = Ae.alternate, ot !== null && ae.delete(
          ot.key === null ? ue : ot.key
        )), v = n(Ae, v, ue), Ne === null ? F = Ae : Ne.sibling = Ae, Ne = Ae);
      return e && ae.forEach(function(n0) {
        return t(N, n0);
      }), be && Rl(N, ue), F;
    }
    function me(N, v, A, H) {
      if (typeof A == "object" && A !== null && A.type === ze && A.key === null && A.props.ref === void 0 && (A = A.props.children), typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Ie:
            e: {
              for (var F = A.key; v !== null; ) {
                if (v.key === F) {
                  if (F = A.type, F === ze) {
                    if (v.tag === 7) {
                      l(
                        N,
                        v.sibling
                      ), H = a(
                        v,
                        A.props.children
                      ), si(H, A), H.return = N, N = H;
                      break e;
                    }
                  } else if (v.elementType === F || typeof F == "object" && F !== null && F.$$typeof === ie && Xi(F) === v.type) {
                    l(
                      N,
                      v.sibling
                    ), H = a(v, A.props), si(H, A), H.return = N, N = H;
                    break e;
                  }
                  l(N, v);
                  break;
                } else t(N, v);
                v = v.sibling;
              }
              A.type === ze ? (H = Bi(
                A.props.children,
                N.mode,
                H,
                A.key
              ), si(H, A), H.return = N, N = H) : (H = zs(
                A.type,
                A.key,
                A.props,
                null,
                N.mode,
                H
              ), si(H, A), H.return = N, N = H);
            }
            return u(N);
          case le:
            e: {
              for (F = A.key; v !== null; ) {
                if (v.key === F)
                  if (v.tag === 4 && v.stateNode.containerInfo === A.containerInfo && v.stateNode.implementation === A.implementation) {
                    l(
                      N,
                      v.sibling
                    ), H = a(v, A.children || []), H.return = N, N = H;
                    break e;
                  } else {
                    l(N, v);
                    break;
                  }
                else t(N, v);
                v = v.sibling;
              }
              H = co(A, N.mode, H), H.return = N, N = H;
            }
            return u(N);
          case ie:
            return A = Xi(A), me(
              N,
              v,
              A,
              H
            );
        }
        if (Ee(A))
          return K(
            N,
            v,
            A,
            H
          );
        if (ee(A)) {
          if (F = ee(A), typeof F != "function") throw Error(c(150));
          return A = F.call(A), P(
            N,
            v,
            A,
            H
          );
        }
        if (typeof A.then == "function")
          return me(
            N,
            v,
            Os(A),
            H
          );
        if (A.$$typeof === Le)
          return me(
            N,
            v,
            ks(N, A),
            H
          );
        Ls(N, A);
      }
      return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A, v !== null && v.tag === 6 ? (l(N, v.sibling), H = a(v, A), H.return = N, N = H) : (l(N, v), H = ro(A, N.mode, H), H.return = N, N = H), u(N)) : l(N, v);
    }
    return function(N, v, A, H) {
      try {
        vn = 0;
        var F = me(
          N,
          v,
          A,
          H
        );
        return Sa = null, F;
      } catch (ae) {
        if (ae === ja || ae === _s) throw ae;
        var Ne = Rt(29, ae, null, N.mode);
        return Ne.lanes = H, Ne.return = N, Ne;
      } finally {
      }
    };
  }
  var Ji = Dd(!0), Ud = Dd(!1), ui = !1;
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
      var a = i.pending;
      return a === null ? t.next = t : (t.next = a.next, a.next = t), i.pending = t, t = Ss(e), yd(e, null, l), t;
    }
    return js(e, i, t, l), Ss(e);
  }
  function jn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, qe(e, l);
    }
  }
  function zo(e, t) {
    var l = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, l === i)) {
      var a = null, n = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var u = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          n === null ? a = n = u : n = n.next = u, l = l.next;
        } while (l !== null);
        n === null ? a = n = t : n = n.next = t;
      } else a = n = t;
      l = {
        baseState: i.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: n,
        shared: i.shared,
        callbacks: i.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var wo = !1;
  function Sn() {
    if (wo) {
      var e = va;
      if (e !== null) throw e;
    }
  }
  function zn(e, t, l, i) {
    wo = !1;
    var a = e.updateQueue;
    ui = !1;
    var n = a.firstBaseUpdate, u = a.lastBaseUpdate, d = a.shared.pending;
    if (d !== null) {
      a.shared.pending = null;
      var x = d, T = x.next;
      x.next = null, u === null ? n = T : u.next = T, u = x;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, d = O.lastBaseUpdate, d !== u && (d === null ? O.firstBaseUpdate = T : d.next = T, O.lastBaseUpdate = x));
    }
    if (n !== null) {
      var R = a.baseState;
      u = 0, O = T = x = null, d = n;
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
                  R = K.call(me, R, M);
                  break e;
                }
                R = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = P.payload, M = typeof K == "function" ? K.call(me, R, M) : K, M == null) break e;
                R = ce({}, R, M);
                break e;
              case 2:
                ui = !0;
            }
          }
          M = d.callback, M !== null && (e.flags |= 64, _ && (e.flags |= 8192), _ = a.callbacks, _ === null ? a.callbacks = [M] : _.push(M));
        } else
          _ = {
            lane: M,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          }, O === null ? (T = O = _, x = R) : O = O.next = _, u |= M;
        if (d = d.next, d === null) {
          if (d = a.shared.pending, d === null)
            break;
          _ = d, d = _.next, _.next = null, a.lastBaseUpdate = _, a.shared.pending = null;
        }
      } while (!0);
      O === null && (x = R), a.baseState = x, a.firstBaseUpdate = T, a.lastBaseUpdate = O, n === null && (a.shared.lanes = 0), mi |= u, e.lanes = u, e.memoizedState = R;
    }
  }
  function Hd(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function Rd(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Hd(l[e], t);
  }
  var ci = X(null), Ds = X(0);
  function Bd(e, t) {
    e = Ql, V(Ds, e), V(ci, t), Ql = e | t.baseLanes;
  }
  function Eo() {
    V(Ds, Ql), V(ci, ci.current);
  }
  function Mo() {
    Ql = Ds.current, Z(ci), Z(Ds);
  }
  var vt = X(null), kt = null;
  function di(e) {
    var t = e.alternate;
    V(jt, jt.current & 1), V(vt, e), kt === null && (t === null || ci.current !== null || t.memoizedState !== null) && (kt = e);
  }
  function No(e) {
    V(jt, jt.current), V(vt, e), kt === null && (kt = e);
  }
  function Gd(e) {
    e.tag === 22 ? (V(jt, jt.current), V(vt, e), kt === null && (kt = e)) : fi();
  }
  function fi() {
    V(jt, jt.current), V(vt, vt.current);
  }
  function Qt(e) {
    Z(vt), kt === e && (kt = null), Z(jt);
  }
  var jt = X(0);
  function wn(e, t) {
    V(vt, vt.current), V(jt, t);
  }
  function To(e) {
    Z(jt), Z(vt), kt === e && (kt = null);
  }
  function Us(e) {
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
  var Yl = 0, ge = null, Ve = null, st = null, Hs = !1, za = !1, Wi = !1, Rs = 0, En = 0, wa = null, M1 = 0;
  function lt() {
    throw Error(c(321));
  }
  function ko(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!qt(e[l], t[l])) return !1;
    return !0;
  }
  function Ao(e, t, l, i, a, n) {
    return Yl = n, ge = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, C.H = e === null || e.memoizedState === null ? wf : Ef, Wi = !1, n = l(i, a), Wi = !1, za && (n = Vd(
      t,
      l,
      i,
      a
    )), Yd(e), n;
  }
  function Yd(e) {
    C.H = Qs;
    var t = Ve !== null && Ve.next !== null;
    if (Yl = 0, st = Ve = ge = null, Hs = !1, En = 0, wa = null, t) throw Error(c(300));
    e === null || ut || (e = e.dependencies, e !== null && Ts(e) && (ut = !0));
  }
  function Vd(e, t, l, i) {
    ge = e;
    var a = 0;
    do {
      if (za && (wa = null), En = 0, za = !1, 25 <= a) throw Error(c(301));
      if (a += 1, st = Ve = null, e.updateQueue != null) {
        var n = e.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      C.H = L1, n = t(l, i);
    } while (za);
    return n;
  }
  function N1() {
    var e = C.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Mn(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (ge.flags |= 1024), t;
  }
  function _o() {
    var e = Rs !== 0;
    return Rs = 0, e;
  }
  function Co(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Oo(e) {
    if (Hs) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Hs = !1;
    }
    Yl = 0, st = Ve = ge = null, za = !1, En = Rs = 0, wa = null;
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
  function at() {
    if (Ve === null) {
      var e = ge.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ve.next;
    var t = st === null ? ge.memoizedState : st.next;
    if (t !== null)
      st = t, Ve = e;
    else {
      if (e === null)
        throw ge.alternate === null ? Error(c(467)) : Error(c(310));
      Ve = e, e = {
        memoizedState: Ve.memoizedState,
        baseState: Ve.baseState,
        baseQueue: Ve.baseQueue,
        queue: Ve.queue,
        next: null
      }, st === null ? ge.memoizedState = st = e : st = st.next = e;
    }
    return st;
  }
  function Bs() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Mn(e) {
    var t = En;
    return En += 1, wa === null && (wa = []), e = Cd(wa, e, t), t = ge, (st === null ? t.memoizedState : st.next) === null && (t = t.alternate, C.H = t === null || t.memoizedState === null ? wf : Ef), e;
  }
  function Gs(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Mn(e);
      if (e.$$typeof === Y) return;
      if (e.$$typeof === Le) return yt(e);
    }
    throw Error(c(438, String(e)));
  }
  function Lo(e) {
    var t = null, l = ge.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var i = ge.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Bs(), ge.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), i = 0; i < e; i++)
        l[i] = ul;
    return t.index++, l;
  }
  function Vl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ys(e) {
    var t = at();
    return Do(t, Ve, e);
  }
  function Do(e, t, l) {
    var i = e.queue;
    if (i === null) throw Error(c(311));
    i.lastRenderedReducer = l;
    var a = e.baseQueue, n = i.pending;
    if (n !== null) {
      if (a !== null) {
        var u = a.next;
        a.next = n.next, n.next = u;
      }
      t.baseQueue = a = n, i.pending = null;
    }
    if (n = e.baseState, a === null) e.memoizedState = n;
    else {
      t = a.next;
      var d = u = null, x = null, T = t, O = !1;
      do {
        var R = T.lane & -536870913;
        if (R !== T.lane ? (Me & R) === R : (Yl & R) === R) {
          var M = T.revertLane;
          if (M === 0)
            x !== null && (x = x.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }), R === qi && (O = !0);
          else if ((Yl & M) === M) {
            T = T.next, M === qi && (O = !0);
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
            }, x === null ? (d = x = R, u = n) : x = x.next = R, ge.lanes |= M, mi |= M;
          R = T.action, Wi && l(n, R), n = T.hasEagerState ? T.eagerState : l(n, R);
        } else
          M = {
            lane: R,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, x === null ? (d = x = M, u = n) : x = x.next = M, ge.lanes |= R, mi |= R;
        T = T.next;
      } while (T !== null && T !== t);
      if (x === null ? u = n : x.next = d, !qt(n, e.memoizedState) && (ut = !0, O && (l = va, l !== null)))
        throw l;
      e.memoizedState = n, e.baseState = u, e.baseQueue = x, i.lastRenderedState = n;
    }
    return a === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function Uo(e) {
    var t = at(), l = t.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = e;
    var i = l.dispatch, a = l.pending, n = t.memoizedState;
    if (a !== null) {
      l.pending = null;
      var u = a = a.next;
      do
        n = e(n, u.action), u = u.next;
      while (u !== a);
      qt(n, t.memoizedState) || (ut = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), l.lastRenderedState = n;
    }
    return [n, i];
  }
  function Zd(e, t, l) {
    var i = ge, a = at(), n = be;
    if (n) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = t();
    var u = !qt(
      (Ve || a).memoizedState,
      l
    );
    if (u && (a.memoizedState = l, ut = !0), a = a.queue, Bo(Xd.bind(null, i, a, e), [
      e
    ]), e = a.getSnapshot !== t || u || st !== null && (st.memoizedState.tag & 1) !== 0, Ea(
      e ? 9 : 8,
      { destroy: void 0 },
      Qd.bind(null, i, a, l, t),
      null
    ), e) {
      if (i.flags |= 2048, Qe === null) throw Error(c(349));
      n || (Yl & 127) !== 0 || qd(i, t, l);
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
    t !== null && Vt(t, e, 2);
  }
  function Ho(e) {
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
      lastRenderedReducer: Vl,
      lastRenderedState: e
    }, t;
  }
  function Wd(e, t, l, i) {
    return e.baseState = l, Do(
      e,
      Ve,
      typeof i == "function" ? i : Vl
    );
  }
  function T1(e, t, l, i, a) {
    if (qs(e)) throw Error(c(485));
    if (e = t.action, e !== null) {
      var n = {
        payload: a,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(u) {
          n.listeners.push(u);
        }
      };
      C.T !== null ? l(!0) : n.isTransition = !1, i(n), l = t.pending, l === null ? (n.next = t.pending = n, Id(t, n)) : (n.next = l.next, t.pending = l.next = n);
    }
  }
  function Id(e, t) {
    var l = t.action, i = t.payload, a = e.state;
    if (t.isTransition) {
      var n = C.T, u = {};
      u.types = n !== null ? n.types : null, C.T = u;
      try {
        var d = l(a, i), x = C.S;
        x !== null && x(u, d), $d(e, t, d);
      } catch (T) {
        Ro(e, t, T);
      } finally {
        n !== null && u.types !== null && (n.types = u.types), C.T = n;
      }
    } else
      try {
        n = l(a, i), $d(e, t, n);
      } catch (T) {
        Ro(e, t, T);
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
                for (var a = Ke, n = il; a.nodeType !== 8; ) {
                  if (!n) {
                    a = null;
                    break t;
                  }
                  if (a = nl(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break t;
                  }
                }
                n = a.data, a = n === "F!" || n === "F" ? a : null;
              }
              if (a) {
                Ke = nl(
                  a.nextSibling
                ), i = a.data === "F!";
                break e;
              }
            }
            ai(i);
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
    ), i.dispatch = l, i = Ho(!1), n = qo.bind(
      null,
      ge,
      !1,
      i.queue
    ), i = Ot(), a = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = a, l = T1.bind(
      null,
      ge,
      a,
      n,
      l
    ), a.dispatch = l, i.memoizedState = e, [t, l, !1];
  }
  function lf(e) {
    var t = at();
    return af(t, Ve, e);
  }
  function af(e, t, l) {
    if (t = Do(
      e,
      t,
      ef
    )[0], e = Ys(Vl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = Mn(t);
      } catch (u) {
        throw u === ja ? _s : u;
      }
    else i = t;
    t = at();
    var a = t.queue, n = a.dispatch;
    return l !== t.memoizedState && (ge.flags |= 2048, Ea(
      9,
      { destroy: void 0 },
      k1.bind(null, a, l),
      null
    )), [i, n, e];
  }
  function k1(e, t) {
    e.action = t;
  }
  function nf(e) {
    var t = at(), l = Ve;
    if (l !== null)
      return af(t, l, e);
    at(), t = t.memoizedState, l = at();
    var i = l.queue.dispatch;
    return l.memoizedState = e, [t, i, !1];
  }
  function Ea(e, t, l, i) {
    return e = { tag: e, create: l, deps: i, inst: t, next: null }, t = ge.updateQueue, t === null && (t = Bs(), ge.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (i = l.next, l.next = e, e.next = i, t.lastEffect = e), e;
  }
  function sf() {
    return at().memoizedState;
  }
  function Vs(e, t, l, i) {
    var a = Ot();
    ge.flags |= e, a.memoizedState = Ea(
      1 | t,
      { destroy: void 0 },
      l,
      i === void 0 ? null : i
    );
  }
  function Zs(e, t, l, i) {
    var a = at();
    i = i === void 0 ? null : i;
    var n = a.memoizedState.inst;
    Ve !== null && i !== null && ko(i, Ve.memoizedState.deps) ? a.memoizedState = Ea(t, n, l, i) : (ge.flags |= e, a.memoizedState = Ea(
      1 | t,
      n,
      l,
      i
    ));
  }
  function uf(e, t) {
    Vs(8390656, 8, e, t);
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
    var t = at().memoizedState;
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
    var l = at();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    return t !== null && ko(t, i[1]) ? i[0] : (l.memoizedState = [e, t], e);
  }
  function pf(e, t) {
    var l = at();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    if (t !== null && ko(t, i[1]))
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
  function Yo(e, t, l) {
    return l === void 0 || (Yl & 1073741824) !== 0 && (Me & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = wh(), ge.lanes |= e, mi |= e, l);
  }
  function gf(e, t, l, i) {
    return qt(l, t) ? l : ci.current !== null ? (e = Yo(e, l, i), qt(e, t) || (ut = !0), e) : (Yl & 106) === 0 || (Yl & 1073741824) !== 0 && (Me & 261930) === 0 ? (ut = !0, e.memoizedState = l) : (e = wh(), ge.lanes |= e, mi |= e, t);
  }
  function mf(e, t, l, i, a) {
    var n = I.p;
    I.p = n !== 0 && 8 > n ? n : 8;
    var u = C.T, d = {};
    d.types = u !== null ? u.types : null, C.T = d, qo(e, !1, t, l);
    try {
      var x = a(), T = C.S;
      if (T !== null && T(d, x), x !== null && typeof x == "object" && typeof x.then == "function") {
        var O = E1(
          x,
          i
        );
        Nn(
          e,
          t,
          O,
          Wt(e)
        );
      } else
        Nn(
          e,
          t,
          i,
          Wt(e)
        );
    } catch (R) {
      Nn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: R },
        Wt()
      );
    } finally {
      I.p = n, u !== null && d.types !== null && (u.types = d.types), C.T = u;
    }
  }
  function _1() {
  }
  function Vo(e, t, l, i) {
    if (e.tag !== 5) throw Error(c(476));
    var a = xf(e).queue;
    mf(
      e,
      a,
      t,
      k,
      l === null ? _1 : function() {
        return bf(e), l(i);
      }
    );
  }
  function xf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: k,
      baseState: k,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Vl,
        lastRenderedState: k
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
        lastRenderedReducer: Vl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function bf(e) {
    var t = xf(e);
    t.next === null && (t = e.alternate.memoizedState), Nn(
      e,
      t.next.queue,
      {},
      Wt()
    );
  }
  function Zo() {
    return yt(qa);
  }
  function yf() {
    return at().memoizedState;
  }
  function vf() {
    return at().memoizedState;
  }
  function C1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Wt();
          e = oi(l);
          var i = ri(t, e, l);
          i !== null && (Vt(i, t, l), jn(i, t, l)), t = { cache: xo() }, e.payload = t;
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
    }, qs(e) ? Sf(t, l) : (l = uo(e, t, l, i), l !== null && (Vt(l, e, i), zf(l, t, i)));
  }
  function jf(e, t, l) {
    var i = Wt();
    Nn(e, t, l, i);
  }
  function Nn(e, t, l, i) {
    var a = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (qs(e)) Sf(t, a);
    else {
      var n = e.alternate;
      if (e.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var u = t.lastRenderedState, d = n(u, l);
          if (a.hasEagerState = !0, a.eagerState = d, qt(d, u))
            return js(e, t, a, 0), Qe === null && vs(), !1;
        } catch {
        } finally {
        }
      if (l = uo(e, t, a, i), l !== null)
        return Vt(l, e, i), zf(l, t, i), !0;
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
      ), t !== null && Vt(t, e, 2);
  }
  function qs(e) {
    var t = e.alternate;
    return e === ge || t !== null && t === ge;
  }
  function Sf(e, t) {
    za = Hs = !0;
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
      l = l != null ? l.concat([e]) : null, Vs(
        4194308,
        4,
        df.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Vs(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Vs(4, 2, e, t);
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
        var a = l(t);
        if (Wi) {
          rl(!0);
          try {
            l(t);
          } finally {
            rl(!1);
          }
        }
      } else a = t;
      return i.memoizedState = i.baseState = a, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: a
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
      e = Ho(e);
      var t = e.queue, l = jf.bind(null, ge, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Go,
    useDeferredValue: function(e, t) {
      var l = Ot();
      return Yo(l, e, t);
    },
    useTransition: function() {
      var e = Ho(!1);
      return e = mf.bind(
        null,
        ge,
        e.queue,
        !0,
        !1
      ), Ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var i = ge, a = Ot();
      if (be) {
        if (l === void 0)
          throw Error(c(407));
        l = l();
      } else {
        if (l = t(), Qe === null)
          throw Error(c(349));
        (Me & 127) !== 0 || qd(i, t, l);
      }
      a.memoizedState = l;
      var n = { value: l, getSnapshot: t };
      return a.queue = n, uf(Xd.bind(null, i, n, e), [
        e
      ]), i.flags |= 2048, Ea(
        9,
        { destroy: void 0 },
        Qd.bind(
          null,
          i,
          n,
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
        l = (i & ~(1 << 32 - Tt(i) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Rs++, 0 < l && (t += "H" + l.toString(32)), t += "_";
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
    useReducer: Ys,
    useRef: sf,
    useState: function() {
      return Ys(Vl);
    },
    useDebugValue: Go,
    useDeferredValue: function(e, t) {
      var l = at();
      return gf(
        l,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ys(Vl)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : Mn(e),
        t
      ];
    },
    useSyncExternalStore: Zd,
    useId: yf,
    useHostTransitionStatus: Zo,
    useFormState: lf,
    useActionState: lf,
    useOptimistic: function(e, t) {
      var l = at();
      return Wd(l, Ve, e, t);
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
    useReducer: Uo,
    useRef: sf,
    useState: function() {
      return Uo(Vl);
    },
    useDebugValue: Go,
    useDeferredValue: function(e, t) {
      var l = at();
      return Ve === null ? Yo(l, e, t) : gf(
        l,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Uo(Vl)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : Mn(e),
        t
      ];
    },
    useSyncExternalStore: Zd,
    useId: yf,
    useHostTransitionStatus: Zo,
    useFormState: nf,
    useActionState: nf,
    useOptimistic: function(e, t) {
      var l = at();
      return Ve !== null ? Wd(l, Ve, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Lo,
    useCacheRefresh: vf,
    useEffectEvent: of
  };
  function Qo(e, t, l, i) {
    t = e.memoizedState, l = l(i, t), l = l == null ? t : ce({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Xo = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var i = Wt(), a = oi(i);
      a.payload = t, l != null && (a.callback = l), t = ri(e, a, i), t !== null && (Vt(t, e, i), jn(t, e, i));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var i = Wt(), a = oi(i);
      a.tag = 1, a.payload = t, l != null && (a.callback = l), t = ri(e, a, i), t !== null && (Vt(t, e, i), jn(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Wt(), i = oi(l);
      i.tag = 2, t != null && (i.callback = t), t = ri(e, i, l), t !== null && (Vt(t, e, l), jn(t, e, l));
    }
  };
  function Mf(e, t, l, i, a, n, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, n, u) : t.prototype && t.prototype.isPureReactComponent ? !hn(l, i) || !hn(a, n) : !0;
  }
  function Nf(e, t, l, i) {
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
      l === t && (l = ce({}, l));
      for (var a in e)
        l[a] === void 0 && (l[a] = e[a]);
    }
    return l;
  }
  function Tf(e) {
    ys(e);
  }
  function kf(e) {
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
    } catch (a) {
      setTimeout(function() {
        throw a;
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
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var n = i.value;
      e.payload = function() {
        return a(n);
      }, e.callback = function() {
        _f(t, l, i);
      };
    }
    var u = l.stateNode;
    u !== null && typeof u.componentDidCatch == "function" && (e.callback = function() {
      _f(t, l, i), typeof a != "function" && (xi === null ? xi = /* @__PURE__ */ new Set([this]) : xi.add(this));
      var d = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: d !== null ? d : ""
      });
    });
  }
  function D1(e, t, l, i, a) {
    if (l.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = l.alternate, t !== null && Vi(
        t,
        l,
        a,
        !0
      ), l = vt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return kt === null ? hu() : l.alternate === null && it === 0 && (it = 3), l.flags &= -257, l.flags |= 65536, l.lanes = a, i === Cs ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), _r(e, i, a)), !1;
          case 22:
            return l.flags |= 65536, i === Cs ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : l.add(i)), _r(e, i, a)), !1;
        }
        throw Error(c(435, l.tag));
      }
      return _r(e, i, a), hu(), !1;
    }
    if (be)
      return t = vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = a, i !== ho && (e = Error(c(422), { cause: i }), mn(el(e, l)))) : (i !== ho && (t = Error(c(423), {
        cause: i
      }), mn(
        el(t, l)
      )), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, i = el(i, l), a = Ko(
        e.stateNode,
        i,
        a
      ), zo(e, a), it !== 4 && (it = 2)), !1;
    var n = Error(c(520), { cause: i });
    if (n = el(n, l), Dn === null ? Dn = [n] : Dn.push(n), it !== 4 && (it = 2), t === null) return !0;
    i = el(i, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = a & -a, l.lanes |= e, e = Ko(l.stateNode, i, e), zo(l, e), !1;
        case 1:
          if (t = l.type, n = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (xi === null || !xi.has(n))))
            return l.flags |= 65536, a &= -a, l.lanes |= a, a = Cf(a), Of(
              a,
              e,
              l,
              i
            ), zo(l, a), !1;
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
    t.child = e === null ? Ud(t, null, l, i) : Ji(
      t,
      e.child,
      l,
      i
    );
  }
  function Lf(e, t, l, i, a) {
    l = l.render;
    var n = t.ref;
    if ("ref" in i) {
      var u = {};
      for (var d in i)
        d !== "ref" && (u[d] = i[d]);
    } else u = i;
    return Zi(t), i = Ao(
      e,
      t,
      l,
      u,
      n,
      a
    ), d = _o(), e !== null && !ut ? (Co(e, t, a), Zl(e, t, a)) : (be && d && Es(t), t.flags |= 1, ct(e, t, i, a), t.child);
  }
  function Df(e, t, l, i, a) {
    if (e === null) {
      var n = l.type;
      return typeof n == "function" && !oo(n) && n.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = n, Uf(
        e,
        t,
        n,
        i,
        a
      )) : (e = zs(
        l.type,
        null,
        i,
        t,
        t.mode,
        a
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (n = e.child, !lr(e, a)) {
      var u = n.memoizedProps;
      if (l = l.compare, l = l !== null ? l : hn, l(u, i) && e.ref === t.ref)
        return Zl(e, t, a);
    }
    return t.flags |= 1, e = Hl(n, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Uf(e, t, l, i, a) {
    if (e !== null) {
      var n = e.memoizedProps;
      if (hn(n, i) && e.ref === t.ref)
        if (ut = !1, t.pendingProps = i = n, lr(e, a))
          (e.flags & 131072) !== 0 && (ut = !0);
        else
          return t.lanes = e.lanes, Zl(e, t, a);
    }
    return Wo(
      e,
      t,
      l,
      i,
      a
    );
  }
  function Hf(e, t, l, i) {
    var a = i.children, n = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | l : l, e !== null) {
          for (i = t.child = e.child, a = 0; i !== null; )
            a = a | i.lanes | i.childLanes, i = i.sibling;
          i = a & ~n;
        } else i = 0, t.child = null;
        return Rf(
          e,
          t,
          n,
          l,
          i
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && As(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Bd(t, n) : Eo(), Gd(t);
      else
        return i = t.lanes = 536870912, Rf(
          e,
          t,
          n !== null ? n.baseLanes | l : l,
          l,
          i
        );
    } else
      n !== null ? (As(t, n.cachePool), Bd(t, n), fi(), t.memoizedState = null) : (e !== null && As(t, null), Eo(), fi());
    return ct(e, t, a, l), t.child;
  }
  function Tn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Rf(e, t, l, i, a) {
    var n = yo();
    return n = n === null ? null : { parent: nt._currentValue, pool: n }, t.memoizedState = {
      baseLanes: l,
      cachePool: n
    }, e !== null && As(t, null), Eo(), Gd(t), e !== null && Vi(e, t, i, !0), t.childLanes = a, null;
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
  function U1(e, t, l) {
    var i = t.pendingProps, a = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (be) {
        if (i.mode === "hidden")
          return e = Ks(t, i), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Tn(null, e);
        if (No(t), (e = Ke) ? (e = dp(
          e,
          il
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: li !== null ? { id: vl, overflow: jl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = jd(e), l.return = t, t.child = l, gt = t, Ke = null)) : e = null, e === null) throw ai(t);
        return t.lanes = 536870912, null;
      }
      return Ks(t, i);
    }
    var n = e.memoizedState;
    if (n !== null) {
      var u = n.dehydrated;
      if (No(t), a)
        if (t.flags & 256)
          t.flags &= -257, t = Bf(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (ut || Vi(e, t, l, !1), a = (l & e.childLanes) !== 0, ut || a) {
        if (ci.current === null) {
          if (i = Qe, i !== null && (u = ht(i, l), u !== 0 && u !== n.retryLane))
            throw n.retryLane = u, Ri(e, u), Vt(i, e, u), Jo;
          hu();
        }
        t = Bf(
          e,
          t,
          l
        );
      } else
        e = n.treeContext, Ke = nl(u.nextSibling), gt = t, be = !0, ii = null, il = !1, e !== null && wd(t, e), t = Ks(t, i), t.flags |= 134221824;
      return t;
    }
    return e = Hl(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ma(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(c(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Wo(e, t, l, i, a) {
    return Zi(t), l = Ao(
      e,
      t,
      l,
      i,
      void 0,
      a
    ), i = _o(), e !== null && !ut ? (Co(e, t, a), Zl(e, t, a)) : (be && i && Es(t), t.flags |= 1, ct(e, t, l, a), t.child);
  }
  function Gf(e, t, l, i, a, n) {
    return Zi(t), t.updateQueue = null, l = Vd(
      t,
      i,
      l,
      a
    ), Yd(e), i = _o(), e !== null && !ut ? (Co(e, t, n), Zl(e, t, n)) : (be && i && Es(t), t.flags |= 1, ct(e, t, l, n), t.child);
  }
  function Yf(e, t, l, i, a) {
    if (Zi(t), t.stateNode === null) {
      var n = ma, u = l.contextType;
      typeof u == "object" && u !== null && (n = yt(u)), n = new l(i, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Xo, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = i, n.state = t.memoizedState, n.refs = {}, jo(t), u = l.contextType, n.context = typeof u == "object" && u !== null ? yt(u) : ma, n.state = t.memoizedState, u = l.getDerivedStateFromProps, typeof u == "function" && (Qo(
        t,
        l,
        u,
        i
      ), n.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (u = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), u !== n.state && Xo.enqueueReplaceState(n, n.state, null), zn(t, i, n, a), Sn(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      n = t.stateNode;
      var d = t.memoizedProps, x = Ii(l, d);
      n.props = x;
      var T = n.context, O = l.contextType;
      u = ma, typeof O == "object" && O !== null && (u = yt(O));
      var R = l.getDerivedStateFromProps;
      O = typeof R == "function" || typeof n.getSnapshotBeforeUpdate == "function", d = t.pendingProps !== d, O || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (d || T !== u) && Nf(
        t,
        n,
        i,
        u
      ), ui = !1;
      var M = t.memoizedState;
      n.state = M, zn(t, i, n, a), Sn(), T = t.memoizedState, d || M !== T || ui ? (typeof R == "function" && (Qo(
        t,
        l,
        R,
        i
      ), T = t.memoizedState), (x = ui || Mf(
        t,
        l,
        x,
        i,
        M,
        T,
        u
      )) ? (O || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = T), n.props = i, n.state = T, n.context = u, i = x) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      n = t.stateNode, So(e, t), u = t.memoizedProps, O = Ii(l, u), n.props = O, R = t.pendingProps, M = n.context, T = l.contextType, x = ma, typeof T == "object" && T !== null && (x = yt(T)), d = l.getDerivedStateFromProps, (T = typeof d == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (u !== R || M !== x) && Nf(
        t,
        n,
        i,
        x
      ), ui = !1, M = t.memoizedState, n.state = M, zn(t, i, n, a), Sn();
      var _ = t.memoizedState;
      u !== R || M !== _ || ui || e !== null && e.dependencies !== null && Ts(e.dependencies) ? (typeof d == "function" && (Qo(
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
      ) || e !== null && e.dependencies !== null && Ts(e.dependencies)) ? (T || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(i, _, x), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        i,
        _,
        x
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || u === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = _), n.props = i, n.state = _, n.context = x, i = O) : (typeof n.componentDidUpdate != "function" || u === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return n = i, Ma(e, t), i = (t.flags & 128) !== 0, n || i ? (n = t.stateNode, l = i && typeof l.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, e !== null && i ? (t.child = Ji(
      t,
      e.child,
      null,
      a
    ), t.child = Ji(
      t,
      null,
      l,
      a
    )) : ct(e, t, l, a), t.memoizedState = n.state, e = t.child) : e = Zl(
      e,
      t,
      a
    ), e;
  }
  function Vf(e, t, l, i) {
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
    var i = t.pendingProps, a = !1, n = (t.flags & 128) !== 0, u;
    if ((u = n) || (u = e !== null && e.memoizedState === null ? !1 : (jt.current & 2) !== 0), u && (a = !0, t.flags &= -129), u = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (be) {
        if (a ? di(t) : fi(), (e = Ke) ? (e = dp(
          e,
          il
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: li !== null ? { id: vl, overflow: jl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = jd(e), l.return = t, t.child = l, gt = t, Ke = null)) : e = null, e === null) throw ai(t);
        return $r(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = i.children, i = i.fallback, a ? (fi(), a = t.mode, n = Js(
        { mode: "hidden", children: n },
        a
      ), i = Bi(
        i,
        a,
        l,
        null
      ), n.return = t, i.return = t, n.sibling = i, t.child = n, i = t.child, i.memoizedState = $o(l), i.childLanes = Fo(
        e,
        u,
        l
      ), t.memoizedState = Io, Tn(null, i)) : (di(t), Po(t, n));
    }
    var d = e.memoizedState;
    if (d !== null) {
      var x = d.dehydrated;
      if (x !== null)
        return H1(
          e,
          t,
          n,
          u,
          i,
          x,
          d,
          l
        );
    }
    return a ? (fi(), a = i.fallback, n = t.mode, d = e.child, x = d.sibling, i = Hl(d, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = d.subtreeFlags & 1206910976, x !== null ? a = Hl(x, a) : (a = Bi(
      a,
      n,
      l,
      null
    ), a.flags |= 2), a.return = t, i.return = t, i.sibling = a, t.child = i, Tn(null, i), i = t.child, a = e.child.memoizedState, a === null ? a = $o(l) : (n = a.cachePool, n !== null ? (d = nt._currentValue, n = n.parent !== d ? { parent: d, pool: d } : n) : n = Ad(), a = {
      baseLanes: a.baseLanes | l,
      cachePool: n
    }), i.memoizedState = a, i.childLanes = Fo(
      e,
      u,
      l
    ), t.memoizedState = Io, Tn(e.child, i)) : (di(t), l = e.child, e = l.sibling, l = Hl(l, {
      mode: "visible",
      children: i.children
    }), l.return = t, l.sibling = null, e !== null && (u = t.deletions, u === null ? (t.deletions = [e], t.flags |= 16) : u.push(e)), t.child = l, t.memoizedState = null, l);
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
  function H1(e, t, l, i, a, n, u, d) {
    if (l)
      return t.flags & 256 ? (di(t), t.flags &= -257, Ws(
        e,
        t,
        d
      )) : t.memoizedState !== null ? (fi(), t.child = e.child, t.flags |= 128, null) : (fi(), n = a.fallback, u = t.mode, a = Js(
        { mode: "visible", children: a.children },
        u
      ), n = Bi(
        n,
        u,
        d,
        null
      ), n.flags |= 2, a.return = t, n.return = t, a.sibling = n, t.child = a, Ji(t, e.child, null, d), a = t.child, a.memoizedState = $o(d), a.childLanes = Fo(
        e,
        i,
        d
      ), t.memoizedState = Io, Tn(null, a));
    if (di(t), $r(n)) {
      if (i = n.nextSibling && n.nextSibling.dataset, i) var x = i.dgst;
      return i = x, i !== "" && (a = Error(c(419)), a.stack = "", a.digest = i, mn({ value: a, source: null, stack: null })), Ws(
        e,
        t,
        d
      );
    }
    if (ut || Vi(e, t, d, !1), i = (d & e.childLanes) !== 0, ut || i) {
      if (ci.current !== null)
        return Ws(
          e,
          t,
          d
        );
      if (i = Qe, i !== null && (a = ht(
        i,
        d
      ), a !== 0 && a !== u.retryLane))
        throw u.retryLane = a, Ri(e, a), Vt(i, e, a), Jo;
      return Ir(n) || hu(), Ws(
        e,
        t,
        d
      );
    }
    return Ir(n) ? (t.flags |= 192, t.child = e.child, null) : (e = u.treeContext, Ke = nl(n.nextSibling), gt = t, be = !0, ii = null, il = !1, e !== null && wd(t, e), t = Po(
      t,
      a.children
    ), t.flags |= 134221824, t);
  }
  function qf(e, t, l) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Ns(e.return, t, l);
  }
  function Qf(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Us(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Is(e, t, l, i, a, n) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: l,
      tailMode: a,
      treeForkCount: n
    } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = i, u.tail = l, u.tailMode = a, u.treeForkCount = n);
  }
  function er(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function tr(e, t, l) {
    var i = t.pendingProps, a = i.revealOrder, n = i.tail;
    i = i.children;
    var u = jt.current;
    if (t.flags & 128)
      return wn(t, u), null;
    var d = (u & 2) !== 0;
    if (d ? (u = u & 1 | 2, t.flags |= 128) : u &= 1, wn(t, u), a === "backwards" && e !== null ? (er(e), ct(e, t, i, l), er(e)) : ct(e, t, i, l), i = be ? gn : 0, !d && e !== null && (e.flags & 128) !== 0)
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
    switch (a) {
      case "backwards":
        l = Qf(t.child), l === null ? (a = t.child, t.child = null) : (a = l.sibling, l.sibling = null, er(t)), Is(
          t,
          !0,
          a,
          null,
          n,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = t.child, t.child = null; a !== null; ) {
          if (e = a.alternate, e !== null && Us(e) === null) {
            t.child = a;
            break;
          }
          e = a.sibling, a.sibling = l, l = a, a = e;
        }
        Is(
          t,
          !0,
          l,
          null,
          n,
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
        l = Qf(t.child), l === null ? (a = t.child, t.child = null) : (a = l.sibling, l.sibling = null), Is(
          t,
          !1,
          a,
          l,
          n,
          i
        );
    }
    return t.child;
  }
  function Xf(e, t, l) {
    var i = t.pendingProps;
    return ni(t, t.type, i.value), ct(e, t, i.children, l), t.child;
  }
  function Zl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), mi |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Vi(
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
      for (e = t.child, l = Hl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Hl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function lr(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ts(e)));
  }
  function R1(e, t, l) {
    switch (t.tag) {
      case 3:
        xl(t, t.stateNode.containerInfo), ni(t, nt, e.memoizedState.cache), Gi();
        break;
      case 27:
      case 5:
        Wl(t);
        break;
      case 4:
        xl(t, t.stateNode.containerInfo);
        break;
      case 10:
        ni(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, No(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return di(t), t.flags |= 128, null;
          i = Vi(
            e,
            t,
            l,
            !1
          );
          var a = t.child.childLanes;
          return i || (l & a) !== 0 ? Zf(e, t, l) : (di(t), e = Zl(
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
        if (a = (e.flags & 128) !== 0, i = (l & t.childLanes) !== 0, i || (Vi(
          e,
          t,
          l,
          !1
        ), i = (l & t.childLanes) !== 0), a) {
          if (i)
            return tr(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (a = t.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), wn(t, jt.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, Hf(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        ni(t, nt, e.memoizedState.cache);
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
      ut = !1, be && (t.flags & 1048576) !== 0 && zd(t, gn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = Xi(t.elementType), t.type = e, typeof e == "function")
            oo(e) ? (i = Ii(e, i), t.tag = 1, t = Yf(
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
              var a = e.$$typeof;
              if (a === Q) {
                t.tag = 11, t = Lf(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (a === ke) {
                t.tag = 14, t = Df(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (a === Le) {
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
        return i = t.type, a = Ii(
          i,
          t.pendingProps
        ), Yf(
          e,
          t,
          i,
          a,
          l
        );
      case 3:
        e: {
          if (xl(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          i = t.pendingProps;
          var n = t.memoizedState;
          a = n.element, So(e, t), zn(t, i, null, l);
          var u = t.memoizedState;
          if (i = u.cache, ni(t, nt, i), i !== n.cache && mo(
            t,
            [nt],
            l,
            !0
          ), Sn(), i = u.element, n.isDehydrated)
            if (n = {
              element: i,
              isDehydrated: !1,
              cache: u.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Vf(
                e,
                t,
                i,
                l
              );
              break e;
            } else if (i !== a) {
              a = el(
                Error(c(424)),
                t
              ), mn(a), t = Vf(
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
              for (Ke = nl(e.firstChild), gt = t, be = !0, ii = null, il = !0, l = Ud(
                t,
                null,
                i,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Gi(), i === a) {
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
        return Ma(e, t), e === null ? (l = bp(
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
        ), gt = t, il = !0, a = Ke, vi(t.type) ? (Fr = a, Ke = nl(i.firstChild)) : Ke = a), ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), Ma(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && be && ((a = i = Ke) && (i = Cm(
          i,
          t.type,
          t.pendingProps,
          il
        ), i !== null ? (t.stateNode = i, gt = t, Ke = nl(i.firstChild), il = !1, a = !0) : a = !1), a || ai(t)), Wl(t), a = t.type, n = t.pendingProps, u = e !== null ? e.memoizedProps : null, i = n.children, Zr(a, n) ? i = null : u !== null && Zr(a, u) && (t.flags |= 32), t.memoizedState !== null && (a = Ao(
          e,
          t,
          N1,
          null,
          null,
          l
        ), qa._currentValue = a), Ma(e, t), ct(e, t, i, l), t.child;
      case 6:
        return e === null && be && ((e = l = Ke) && (l = Om(
          l,
          t.pendingProps,
          il
        ), l !== null ? (t.stateNode = l, gt = t, Ke = null, e = !0) : e = !1), e || ai(t)), null;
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
        return i = t.pendingProps, Ma(e, t), ct(e, t, i, l), t.child;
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
        return a = t.type._context, i = t.pendingProps.children, Zi(t), a = yt(a), i = i(a), t.flags |= 1, ct(e, t, i, l), t.child;
      case 14:
        return Df(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Uf(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return tr(e, t, l);
      case 31:
        return U1(e, t, l);
      case 22:
        return Hf(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Zi(t), i = yt(nt), e === null ? (a = yo(), a === null && (a = Qe, n = xo(), a.pooledCache = n, n.refCount++, n !== null && (a.pooledCacheLanes |= l), a = n), t.memoizedState = { parent: i, cache: a }, jo(t), ni(t, nt, a)) : ((e.lanes & l) !== 0 && (So(e, t), zn(t, null, null, l), Sn()), a = e.memoizedState, n = t.memoizedState, a.parent !== i ? (a = { parent: i, cache: i }, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ni(t, nt, i)) : (i = n.cache, ni(t, nt, i), i !== a.cache && mo(
          t,
          [nt],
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
        }), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : be && Es(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : Ma(e, t), ct(e, t, i.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function ql(e) {
    e.flags |= 4;
  }
  function ir(e, t, l, i, a) {
    var n;
    if ((n = (e.mode & 32) !== 0) && (n = l === null ? Sp(t, i) : Sp(t, i) && (i.src !== l.src || i.srcSet !== l.srcSet)), n) {
      if (e.flags |= 16777216, (a & 335544128) === a)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Th()) e.flags |= 8192;
        else
          throw Ki = Cs, vo;
    } else e.flags &= -16777217;
  }
  function Jf(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !zp(t))
      if (Th()) e.flags |= 8192;
      else
        throw Ki = Cs, vo;
  }
  function $s(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? m() : 536870912, e.lanes |= t, _a |= t);
  }
  function kn(e, t) {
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
      for (var a = e.child; a !== null; )
        l |= a.lanes | a.childLanes, i |= a.subtreeFlags & 1206910976, i |= a.flags & 1206910976, a.return = e, a = a.sibling;
    else
      for (a = e.child; a !== null; )
        l |= a.lanes | a.childLanes, i |= a.subtreeFlags, i |= a.flags, a.return = e, a = a.sibling;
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
        return l = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Gl(nt), $t(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (ya(t) ? ql(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, po())), Je(t), null;
      case 26:
        var a = t.type, n = t.memoizedState;
        return e === null ? (ql(t), n !== null ? (Je(t), Jf(t, n)) : (Je(t), ir(
          t,
          a,
          null,
          i,
          l
        ))) : n ? n !== e.memoizedState ? (ql(t), Je(t), Jf(t, n)) : (Je(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && ql(t), Je(t), ir(
          t,
          a,
          e,
          i,
          l
        )), null;
      case 27:
        if (Ut(t), l = Ze.current, a = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && ql(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Je(t), t.subtreeFlags &= -33554433, null;
          }
          e = fe.current, ya(t) ? Ed(t) : (e = pp(a, i, l), t.stateNode = e, ql(t));
        }
        return Je(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ut(t), a = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && ql(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Je(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = fe.current, ya(t))
            Ed(t);
          else {
            var u = Gn(
              Ze.current
            );
            switch (n) {
              case 1:
                n = u.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                n = u.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    n = u.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    n = u.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    n = u.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof i.is == "string" ? u.createElement("select", {
                      is: i.is
                    }) : u.createElement("select"), i.multiple ? n.multiple = !0 : i.size && (n.size = i.size);
                    break;
                  default:
                    n = typeof i.is == "string" ? u.createElement(a, { is: i.is }) : u.createElement(a);
                }
            }
            n[bt] = t, n[Ht] = i;
            e: for (u = t.child; u !== null; ) {
              if (u.tag === 5 || u.tag === 6)
                n.appendChild(u.stateNode);
              else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                u.child.return = u, u = u.child;
                continue;
              }
              if (u === t) break e;
              for (; u.sibling === null; ) {
                if (u.return === null || u.return === t)
                  break e;
                u = u.return;
              }
              u.sibling.return = u.return, u = u.sibling;
            }
            t.stateNode = n;
            e: switch (zt(n, a, i), a) {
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
          if (e = Ze.current, ya(t)) {
            if (e = t.stateNode, l = t.memoizedProps, i = null, a = gt, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  i = a.memoizedProps;
              }
            e[bt] = t, e = !!(e.nodeValue === l || i !== null && i.suppressHydrationWarning === !0 || Kh(e.nodeValue, l)), e || ai(t, !0);
          } else
            e = Gn(e).createTextNode(
              i
            ), e[bt] = t, t.stateNode = e;
        }
        return Je(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = ya(t), l !== null) {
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
          if (a = ya(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!a) throw Error(c(318));
              if (a = t.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(c(317));
              a[bt] = t;
            } else
              Gi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), a = !1;
          } else
            a = po(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
        }
        return Qt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = i !== null, e = e !== null && e.memoizedState !== null, l && (i = t.child, a = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (a = i.alternate.memoizedState.cachePool.pool), n = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (n = i.memoizedState.cachePool.pool), n !== a && (i.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), $s(t, t.updateQueue), Je(t), null);
      case 4:
        return $t(), e === null && Rr(t.stateNode.containerInfo), t.flags |= 67108864, Je(t), null;
      case 10:
        return Gl(t.type), Je(t), null;
      case 19:
        if (To(t), i = t.memoizedState, i === null) return Je(t), null;
        if (a = (t.flags & 128) !== 0, n = i.rendering, n === null)
          if (a) kn(i, !1);
          else {
            if (it !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (n = Us(e), n !== null) {
                  for (t.flags |= 128, kn(i, !1), e = n.updateQueue, t.updateQueue = e, $s(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    vd(l, e), l = l.sibling;
                  return wn(
                    t,
                    jt.current & 1 | 2
                  ), be && Rl(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && _t() > ru && (t.flags |= 128, a = !0, kn(i, !1), t.lanes = 4194304);
          }
        else {
          if (!a)
            if (e = Us(n), e !== null) {
              if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, $s(t, e), kn(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !n.alternate && !be)
                return Je(t), null;
            } else
              2 * _t() - i.renderingStartTime > ru && l !== 536870912 && (t.flags |= 128, a = !0, kn(i, !1), t.lanes = 4194304);
          i.isBackwards ? (n.sibling = t.child, t.child = n) : (e = i.last, e !== null ? e.sibling = n : t.child = n, i.last = n);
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
          return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = _t(), e.sibling = null, n = jt.current, n = a ? n & 1 | 2 : n & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !l || be ? wn(t, n) : (l = n, V(vt, t), V(jt, l), kt === null && (kt = t)), be && Rl(t, i.treeForkCount), e;
        }
        return Je(t), null;
      case 22:
      case 23:
        return Qt(t), Mo(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Je(t), l = t.updateQueue, l !== null && $s(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== l && (t.flags |= 2048), e !== null && Z(Qi), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Gl(nt), Je(t), null;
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
        return Gl(nt), $t(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ut(t), null;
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
        return To(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return $t(), null;
      case 10:
        return Gl(t.type), null;
      case 22:
      case 23:
        return Qt(t), Mo(), e !== null && Z(Qi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Gl(nt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Wf(e, t) {
    switch (fo(t), t.tag) {
      case 3:
        Gl(nt), $t();
        break;
      case 26:
      case 27:
      case 5:
        Ut(t);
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
        To(t);
        break;
      case 10:
        Gl(t.type);
        break;
      case 22:
      case 23:
        Qt(t), Mo(), e !== null && Z(Qi);
        break;
      case 24:
        Gl(nt);
    }
  }
  function An(e, t) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var a = i.next;
        l = a;
        do {
          if ((l.tag & e) === e) {
            i = void 0;
            var n = l.create, u = l.inst;
            i = n(), u.destroy = i;
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (d) {
      Ge(t, t.return, d);
    }
  }
  function hi(e, t, l) {
    try {
      var i = t.updateQueue, a = i !== null ? i.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        i = n;
        do {
          if ((i.tag & e) === e) {
            var u = i.inst, d = u.destroy;
            if (d !== void 0) {
              u.destroy = void 0, a = t;
              var x = l, T = d;
              try {
                T();
              } catch (O) {
                Ge(
                  a,
                  x,
                  O
                );
              }
            }
          }
          i = i.next;
        } while (i !== n);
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
            var a = e.stateNode, n = Dl(e.memoizedProps, a);
            (a.ref === null || a.ref.name !== n) && (a.ref = ap(n)), i = a.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var u = new It(e);
              z(
                e.child,
                !1,
                Am,
                u,
                void 0,
                void 0
              ), e.stateNode = u;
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
        } catch (a) {
          Ge(e, t, a);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          Ge(e, t, a);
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
    for (var t = e.return; t !== null && (nr(t) && cp(e.stateNode, t.stateNode), !ar(t)); )
      t = t.return;
  }
  function _n(e) {
    for (var t = e.return; t !== null && (nr(t) && _m(e.stateNode, t.stateNode), !ar(t)); )
      t = t.return;
  }
  function ar(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function nr(e) {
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
    } catch (a) {
      Ge(e, e.return, a);
    }
  }
  function ur(e, t, l) {
    try {
      var i = e.stateNode;
      fm(i, e.type, l, t), i[Ht] = t;
    } catch (a) {
      Ge(e, e.return, a);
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
    var a = e.tag;
    if (a === 5 || a === 6)
      a = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(a, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(a), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = yl)), Fs(e, i), Oe = !0;
    else if (a !== 4 && (a === 27 && (Fs(e, i), i = null, vi(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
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
    var a = e.tag;
    if (a === 5 || a === 6)
      a = e.stateNode, t ? l.insertBefore(a, t) : l.appendChild(a), Fs(e, i), Oe = !0;
    else if (a !== 4 && (a === 27 && (Fs(e, i), i = null, vi(e.type) && (l = e.stateNode)), e = e.child, e !== null))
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
      for (var i = e.type, a = t.attributes; a.length; )
        t.removeAttributeNode(a[0]);
      zt(t, i, l), t[bt] = e, t[Ht] = l;
    } catch (n) {
      Ge(e, e.return, n);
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
  function Na(e, t, l, i, a) {
    return Bt = 0, ih(
      e.child,
      t,
      l,
      i,
      a
    );
  }
  function ih(e, t, l, i, a) {
    for (var n = !1; e !== null; ) {
      if (e.tag === 5) {
        var u = e.stateNode;
        if (i !== null) {
          var d = Xr(u);
          i.push(d), d.view && (n = !0);
        } else
          n || Xr(u).view && (n = !0);
        eu = !0, lp(
          u,
          Bt === 0 ? t : t + "_" + Bt,
          l
        ), Bt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && a || ih(
        e.child,
        t,
        l,
        i,
        a
      ) && (n = !0));
      e = e.sibling;
    }
    return n;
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
          t = Ul(t.default, t.share), t !== "none" && (Na(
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
      var l = e.stateNode, i = e.memoizedProps, a = Dl(i, l), n = Ul(
        i.default,
        l.paired ? i.share : i.enter
      );
      n !== "none" ? Na(e, a, n, null, !1) ? (tu(e), l.paired || t || Da(e, i.onEnter)) : wl(e.child, !1) : tu(e);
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
                var a = t.get(i);
                if (a !== void 0) {
                  var n = Ul(
                    l.default,
                    l.share
                  );
                  if (n !== "none" && (Na(
                    e,
                    i,
                    n,
                    null,
                    !1
                  ) ? (n = e.stateNode, a.paired = n, n.paired = a, Da(e, l.onShare)) : wl(e.child, !1)), t.delete(i), t.size === 0) break;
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
      var t = e.memoizedProps, l = Dl(t, e.stateNode), i = Xt !== null ? Xt.get(l) : void 0, a = Ul(
        t.default,
        i !== void 0 ? t.share : t.exit
      );
      a !== "none" && (Na(e, l, a, null, !1) ? i !== void 0 ? (a = e.stateNode, i.paired = a, a.paired = i, Xt.delete(l), Da(e, t.onShare)) : Da(e, t.onExit) : wl(e.child, !1)), Xt !== null && dr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        fr(e), e = e.sibling;
    else
      Xt !== null && dr(e);
  }
  function ah(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = Dl(t, e.stateNode);
        t = Ul(t.default, t.update), e.flags &= -5, t !== "none" && Na(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && ah(e);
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
  function nh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? wl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && nh(e), e = e.sibling;
  }
  function pr(e, t, l, i, a, n, u) {
    for (var d = !1; t !== null; ) {
      if (t.tag === 5) {
        var x = t.stateNode;
        if (n !== null && Bt < n.length) {
          var T = n[Bt], O = Xr(x);
          (T.view || O.view) && (d = !0);
          var R;
          if (R = (e.flags & 4) === 0)
            if (O.clip) R = !0;
            else {
              R = T.rect;
              var M = O.rect;
              R = R.y !== M.y || R.x !== M.x || R.height !== M.height || R.width !== M.width;
            }
          R && (e.flags |= 4), O.abs ? O = !T.abs : (T = T.rect, O = O.rect, O = T.height !== O.height || T.width !== O.width), O && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && lp(
          x,
          Bt === 0 ? l : l + "_" + Bt,
          a
        ), d && (e.flags & 4) !== 0 || (zl === null && (zl = []), zl.push(
          x,
          Bt === 0 ? i : i + "_" + Bt,
          t.memoizedProps
        )), Bt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u ? e.flags |= t.flags & 32 : pr(
        e,
        t.child,
        l,
        i,
        a,
        n,
        u
      ) && (d = !0));
      t = t.sibling;
    }
    return d;
  }
  function sh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, i = e.stateNode, a = Dl(l, i), n = Ul(l.default, l.update), u;
        u = e.memoizedState, e.memoizedState = null, i = e;
        var d = e.child;
        Bt = 0, a = pr(
          i,
          d,
          a,
          a,
          n,
          u,
          !1
        ), (e.flags & 4) !== 0 && a && Da(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && sh(e);
      e = e.sibling;
    }
  }
  var mt = !1, Ue = !1, El = !1, gr = !1, uh = typeof WeakSet == "function" ? WeakSet : Set, xt = null, Ml = !1, Cn = !1, iu = !1, mr = !1;
  function Y1(e, t, l) {
    if (e = e.containerInfo, Yr = Qa, e = cd(e), to(e)) {
      if ("selectionStart" in e)
        var i = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          i = (i = e.ownerDocument) && i.defaultView || window;
          var a = i.getSelection && i.getSelection();
          if (a && a.rangeCount !== 0) {
            i = a.anchorNode;
            var n = a.anchorOffset, u = a.focusNode;
            a = a.focusOffset;
            try {
              i.nodeType, u.nodeType;
            } catch {
              i = null;
              break e;
            }
            var d = 0, x = -1, T = -1, O = 0, R = 0, M = e, _ = null;
            t: for (; ; ) {
              for (var K; M !== i || n !== 0 && M.nodeType !== 3 || (x = d + n), M !== u || a !== 0 && M.nodeType !== 3 || (T = d + a), M.nodeType === 3 && (d += M.nodeValue.length), (K = M.firstChild) !== null; )
                _ = M, M = K;
              for (; ; ) {
                if (M === e) break t;
                if (_ === i && ++O === n && (x = d), _ === u && ++R === a && (T = d), (K = M.nextSibling) !== null) break;
                M = _, _ = M.parentNode;
              }
              M = K;
            }
            i = x === -1 || T === -1 ? null : { start: x, end: T };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Vr = { focusedElem: e, selectionRange: i }, Qa = !1, l = (l & 335544064) === l, xt = t, t = l ? 9270 : 1024; xt !== null; ) {
      if (e = xt, l && (i = e.deletions, i !== null))
        for (n = 0; n < i.length; n++)
          l && fr(i[n]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && th(e), au(l);
      else {
        if (e.tag === 22) {
          if (i = e.alternate, e.memoizedState !== null) {
            i !== null && i.memoizedState === null && l && fr(i), au(l);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            l && th(e), au(l);
            continue;
          }
        }
        i = e.child, (e.subtreeFlags & t) !== 0 && i !== null ? (i.return = e, xt = i) : (l && ah(e), au(l));
      }
    }
    Xt = null;
  }
  function au(e) {
    for (; xt !== null; ) {
      var t = xt, l = e, i = t.alternate, a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && i !== null) {
            l = void 0, a = i.memoizedProps, i = i.memoizedState;
            var n = t.stateNode;
            try {
              var u = Ii(
                t.type,
                a
              );
              l = n.getSnapshotBeforeUpdate(
                u,
                i
              ), n.__reactInternalSnapshotBeforeUpdate = l;
            } catch (d) {
              Ge(t, t.return, d);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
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
          ), a = t.memoizedProps, a = Ul(a.default, a.update), a !== "none" && Na(
            i,
            l,
            a,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(c(163));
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
        Nl(e, l), i & 4 && An(5, l);
        break;
      case 1:
        if (Nl(e, l), i & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (u) {
              Ge(l, l.return, u);
            }
          else {
            var a = Ii(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                a,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (u) {
              Ge(
                l,
                l.return,
                u
              );
            }
          }
        i & 64 && If(l), i & 512 && Sl(l, l.return);
        break;
      case 3:
        if (Nl(e, l), i & 64 && (e = l.updateQueue, e !== null)) {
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
          } catch (u) {
            Ge(l, l.return, u);
          }
        }
        break;
      case 27:
        t === null && i & 4 && eh(l);
      case 26:
      case 5:
        Nl(e, l), t === null && i & 4 && sr(l), i & 512 && Sl(l, l.return);
        break;
      case 12:
        Nl(e, l);
        break;
      case 31:
        Nl(e, l), i & 4 && fh(e, l);
        break;
      case 13:
        Nl(e, l), i & 4 && hh(e, l), i & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = P1.bind(
          null,
          l
        ), Lm(e, l))));
        break;
      case 22:
        if (i = l.memoizedState !== null || mt, !i) {
          var n = t !== null && t.memoizedState !== null || Ue;
          t = mt, a = Ue, mt = i, (Ue = n) && !a ? (i = 2, (l.subtreeFlags & 8772) !== 0 && (i |= 1), hl(
            e,
            l,
            i
          )) : Nl(e, l), mt = t, Ue = a;
        }
        break;
      case 30:
        Nl(e, l), i & 512 && Sl(l, l.return);
        break;
      case 7:
        i & 512 && Sl(l, l.return);
      default:
        Nl(e, l);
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
            var a = e.stateNode, n = e.memoizedProps.style, u = n != null && n.hasOwnProperty("display") ? n.display : null;
            a.style.display = u == null || typeof u == "boolean" ? "" : ("" + u).trim();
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
    if (Nt && typeof Nt.onCommitFiberUnmount == "function")
      try {
        Nt.onCommitFiberUnmount($l, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ue || St(l, t), dl(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ue && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ue || St(l, t), _n(l);
        var i = et, a = Gt;
        vi(l.type) && (et = l.stateNode, Gt = !1), dl(
          e,
          t,
          l
        ), gp(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), et = i, Gt = a;
        break;
      case 5:
        Ue || St(l, t), _n(l);
      case 6:
        if (l.tag === 6 && _n(l), i = et, a = Gt, et = null, dl(
          e,
          t,
          l
        ), et = i, Gt = a, et !== null)
          if (Gt)
            try {
              (et.nodeType === 9 ? et.body : et.nodeName === "HTML" ? et.ownerDocument.body : et).removeChild(l.stateNode), Oe = !0;
            } catch (n) {
              Ge(
                l,
                t,
                n
              );
            }
          else
            try {
              et.removeChild(l.stateNode), Oe = !0;
            } catch (n) {
              Ge(
                l,
                t,
                n
              );
            }
        break;
      case 18:
        et !== null && (Gt ? (e = et, ep(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Xa(e)) : ep(et, l.stateNode));
        break;
      case 4:
        i = et, a = Gt, et = l.stateNode.containerInfo, Gt = !0, dl(
          e,
          t,
          l
        ), et = i, Gt = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        hi(2, l, t), Ue || hi(4, l, t), dl(
          e,
          t,
          l
        );
        break;
      case 1:
        Ue || (St(l, t), i = l.stateNode, typeof i.componentWillUnmount == "function" && $f(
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
        Ue = (i = Ue) || l.memoizedState !== null, dl(
          e,
          t,
          l
        ), Ue = i;
        break;
      case 30:
        St(l, t), dl(
          e,
          t,
          l
        );
        break;
      case 7:
        Ue || St(l, t), dl(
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
        Xa(e);
      } catch (l) {
        Ge(t, t.return, l);
      }
    }
  }
  function hh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Xa(e);
      } catch (l) {
        Ge(t, t.return, l);
      }
  }
  function V1(e) {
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
  function nu(e, t) {
    var l = V1(e);
    t.forEach(function(i) {
      if (!l.has(i)) {
        l.add(i);
        var a = em.bind(null, e, i);
        i.then(a, a);
      }
    });
  }
  function Lt(e, t, l) {
    var i = t.deletions;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var n = i[a], u = e, d = t, x = d;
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
        dh(u, d, n), et = null, Gt = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ph(t, e, l), t = t.sibling;
  }
  var fl = null;
  function ph(e, t, l) {
    var i = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (i = e.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var n = 0; n < i.length; n++) {
            var u = i[n];
            u.ref.impl = u.nextImpl;
          }
        Lt(t, e, l), Dt(e), a & 4 && (hi(3, e, e.return), An(3, e), hi(5, e, e.return));
        break;
      case 1:
        Lt(t, e, l), Dt(e), a & 512 && (Ue || i === null || St(i, i.return)), a & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (n = fl, Lt(t, e, l), Dt(e), a & 512 && (Ue || i === null || St(i, i.return)), a & 4)
          if (a = i !== null ? i.memoizedState : null, l = e.memoizedState, i === null)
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
                    t = e.type, l = e.memoizedProps, a = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        i = a.getElementsByTagName("title")[0], (!i || i[an] || i[bt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = a.createElement(t), a.head.insertBefore(
                          i,
                          a.querySelector("head > title")
                        )), zt(i, t, l), i[bt] = e, pt(i), t = i;
                        break e;
                      case "link":
                        if (n = jp(
                          "link",
                          "href",
                          a
                        ).get(t + (l.href || ""))) {
                          for (u = 0; u < n.length; u++)
                            if (i = n[u], i.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && i.getAttribute("rel") === (l.rel == null ? null : l.rel) && i.getAttribute("title") === (l.title == null ? null : l.title) && i.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              n.splice(u, 1);
                              break t;
                            }
                        }
                        i = a.createElement(t), zt(i, t, l), a.head.appendChild(i);
                        break;
                      case "meta":
                        if (n = jp(
                          "meta",
                          "content",
                          a
                        ).get(t + (l.content || ""))) {
                          for (u = 0; u < n.length; u++)
                            if (i = n[u], i.getAttribute("content") === (l.content == null ? null : "" + l.content) && i.getAttribute("name") === (l.name == null ? null : l.name) && i.getAttribute("property") === (l.property == null ? null : l.property) && i.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && i.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              n.splice(u, 1);
                              break t;
                            }
                        }
                        i = a.createElement(t), zt(i, t, l), a.head.appendChild(i);
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    i[bt] = e, pt(i), t = i;
                  }
                  e.stateNode = t;
                }
              else
                mt || lc(n, e.type, e.stateNode);
            else
              e.stateNode = vp(
                n,
                l,
                e.memoizedProps
              );
          else
            a !== l ? (a === null ? (t = i.stateNode, t === null || Ue || t.parentNode.removeChild(t)) : a.count--, l === null ? mt || lc(n, e.type, e.stateNode) : vp(n, l, e.memoizedProps)) : l === null && e.stateNode !== null && ur(
              e,
              e.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        Lt(t, e, l), Dt(e), a & 512 && (Ue || i === null || St(i, i.return)), i !== null && a & 4 && ur(
          e,
          e.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (n = El, El = !1, Lt(t, e, l), El = n, Dt(e), a & 512 && (Ue || i === null || St(i, i.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ra(t, ""), Oe = !0;
          } catch (O) {
            Ge(e, e.return, O);
          }
        }
        a & 4 && e.stateNode != null && (t = e.memoizedProps, ur(
          e,
          t,
          i !== null ? i.memoizedProps : t
        )), a & 1024 && (gr = !0);
        break;
      case 6:
        if (Lt(t, e, l), Dt(e), a & 4) {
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
        if (Oe = !1, vu = null, n = fl, fl = Yn(t.containerInfo), Lt(t, e, l), fl = n, Dt(e), a & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            Xa(t.containerInfo);
          } catch (O) {
            Ge(e, e.return, O);
          }
        gr && (gr = !1, gh(e)), Oe = !1;
        break;
      case 4:
        a = El, El = mt, i = Lc(), n = fl, fl = Yn(
          e.stateNode.containerInfo
        ), Lt(t, e, l), Dt(e), fl = n, Oe && Cn && (iu = !0), Oe = i, El = a;
        break;
      case 12:
        Lt(t, e, l), Dt(e);
        break;
      case 31:
        Lt(t, e, l), Dt(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, nu(e, t)));
        break;
      case 13:
        Lt(t, e, l), Dt(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (ou = _t()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, nu(e, t)));
        break;
      case 22:
        n = e.memoizedState !== null, u = i !== null && i.memoizedState !== null;
        var d = mt, x = Ue, T = El;
        mt = d || n, El = T || n, Ue = x || u, Lt(t, e, l), Ue = x, El = T, mt = d, Dt(e), a & 8192 && (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || i === null || u || mt || Ue || (t = u || Ue, l = mt, i = Ue, mt = n || mt, Ue = t, pi(e, 2), mt = l, Ue = i), !n && El || xr(e, n)), a & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, nu(e, l))));
        break;
      case 19:
        Lt(t, e, l), Dt(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, nu(e, t)));
        break;
      case 30:
        a & 512 && (Ue || i === null || St(i, i.return)), a = Lc(), n = Cn, u = (l & 335544064) === l, d = e.memoizedProps, Cn = u && Ul(
          d.default,
          d.update
        ) !== "none", Lt(t, e, l), Dt(e), u && i !== null && Oe && (e.flags |= 4), Cn = n, Oe = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (Ue || i === null || St(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = e);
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
        for (var a = e.return; a !== null; ) {
          if (nr(a)) {
            var n = a.stateNode;
            i === null ? i = [n] : i.push(n);
          }
          if (ar(a)) break;
          a = a.return;
        }
        var u = i;
        if (l == null) throw Error(c(160));
        switch (l.tag) {
          case 27:
            var d = l.stateNode, x = or(e);
            Ps(
              e,
              x,
              d,
              u
            );
            break;
          case 5:
            var T = l.stateNode;
            l.flags & 32 && (ra(T, ""), l.flags &= -33);
            var O = or(e);
            Ps(
              e,
              O,
              T,
              u
            );
            break;
          case 3:
          case 4:
            var R = l.stateNode.containerInfo, M = or(e);
            rr(
              e,
              M,
              R,
              u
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
        gh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Qa = !0, t.reset(), Qa = !1), e = e.sibling;
      }
  }
  function Ta(e, t) {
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
          if (mr = Ml = !1, lh(), Ta(t, e), !Ml && !iu) {
            if (e = zl, e !== null)
              for (var i = 0; i < e.length; i += 3) {
                l = e[i];
                var a = e[i + 1];
                ip(l, e[i + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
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
          Ta(t, e);
          break;
        case 4:
          i = Ml, Ml = !1, Ta(t, e), Ml && (iu = !0), Ml = i;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? cr(e, !1) : Ta(t, e));
          break;
        case 30:
          i = Ml, a = lh(), Ml = !1, Ta(t, e), Ml && (e.flags |= 4);
          var n = e.memoizedProps, u = e.stateNode;
          t = Dl(n, u), u = Dl(l.memoizedProps, u);
          var d = Ul(n.default, n.update);
          d === "none" ? t = !1 : (n = l.memoizedState, l.memoizedState = null, l = e.child, Bt = 0, t = pr(
            e,
            l,
            t,
            u,
            d,
            n,
            !0
          ), Bt !== (n === null ? 0 : n.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Da(
            e,
            e.memoizedProps.onUpdate
          ), zl = a) : a !== null && (a.push.apply(a, zl), zl = a), Ml = (e.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          Ta(t, e);
      }
  }
  function Nl(e, t) {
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
          var a = l.stateNode;
          typeof a.componentWillUnmount == "function" && $f(
            l,
            l.return,
            a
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
          St(l, l.return), l.tag !== 5 && l.tag !== 27 || _n(l), pi(
            l,
            i
          );
          break;
        case 6:
          _n(l);
          break;
        case 26:
          St(l, l.return), a = l.stateNode, l.memoizedState !== null || a === null || Ue || a.parentNode.removeChild(a), pi(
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
      var i = t.alternate, a = e, n = t, u = n.flags, d = (l & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          hl(
            a,
            n,
            l
          ), An(4, n);
          break;
        case 1:
          if (hl(
            a,
            n,
            l
          ), i = n, a = i.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (O) {
              Ge(i, i.return, O);
            }
          if (i = n, a = i.updateQueue, a !== null) {
            var x = i.stateNode;
            try {
              var T = a.shared.hiddenCallbacks;
              if (T !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < T.length; a++)
                  Hd(T[a], x);
            } catch (O) {
              Ge(i, i.return, O);
            }
          }
          d && u & 64 && If(n), Sl(n, n.return);
          break;
        case 27:
          (l & 2) !== 0 && eh(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || Ff(n), hl(
            a,
            n,
            l
          ), d && i === null && u & 4 && sr(n), Sl(n, n.return);
          break;
        case 6:
          Ff(n);
          break;
        case 26:
          x = n.stateNode, n.memoizedState !== null || x === null || mt || lc(
            Yn(x.ownerDocument),
            n.type,
            x
          ), hl(
            a,
            n,
            l
          ), d && i === null && u & 4 && sr(n), Sl(n, n.return);
          break;
        case 12:
          hl(
            a,
            n,
            l
          );
          break;
        case 31:
          hl(
            a,
            n,
            l
          ), d && u & 4 && fh(a, n);
          break;
        case 13:
          hl(
            a,
            n,
            l
          ), d && u & 4 && hh(a, n);
          break;
        case 22:
          n.memoizedState === null && hl(
            a,
            n,
            l
          ), Sl(n, n.return);
          break;
        case 30:
          hl(
            a,
            n,
            l
          ), Sl(n, n.return);
          break;
        case 7:
          Sl(n, n.return);
        default:
          hl(
            a,
            n,
            l
          );
      }
      t = t.sibling;
    }
  }
  function yr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && xn(l));
  }
  function vr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && xn(e));
  }
  function al(e, t, l, i) {
    var a = (l & 335544064) === l;
    if (t.subtreeFlags & (a ? 10262 : 10256))
      for (t = t.child; t !== null; )
        xh(
          e,
          t,
          l,
          i
        ), t = t.sibling;
    else a && nh(t);
  }
  function xh(e, t, l, i) {
    var a = (l & 335544064) === l;
    a && t.alternate === null && t.return !== null && t.return.alternate !== null && lu(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        al(
          e,
          t,
          l,
          i
        ), n & 2048 && An(9, t);
        break;
      case 1:
        al(
          e,
          t,
          l,
          i
        );
        break;
      case 3:
        al(
          e,
          t,
          l,
          i
        ), a && mr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && xn(n)));
        break;
      case 12:
        if (n & 2048) {
          al(
            e,
            t,
            l,
            i
          ), n = t.stateNode;
          try {
            var u = t.memoizedProps, d = u.id, x = u.onPostCommit;
            typeof x == "function" && x(
              d,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (T) {
            Ge(t, t.return, T);
          }
        } else
          al(
            e,
            t,
            l,
            i
          );
        break;
      case 31:
        al(
          e,
          t,
          l,
          i
        );
        break;
      case 13:
        al(
          e,
          t,
          l,
          i
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, d = t.alternate, t.memoizedState !== null ? (a && d !== null && d.memoizedState === null && lu(d), u._visibility & 2 ? al(
          e,
          t,
          l,
          i
        ) : On(
          e,
          t
        )) : (a && d !== null && d.memoizedState !== null && lu(t), u._visibility & 2 ? al(
          e,
          t,
          l,
          i
        ) : (u._visibility |= 2, ka(
          e,
          t,
          l,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && yr(d, t);
        break;
      case 24:
        al(
          e,
          t,
          l,
          i
        ), n & 2048 && vr(t.alternate, t);
        break;
      case 30:
        a && (n = t.alternate, n !== null && (wl(n.child, !0), wl(t.child, !0))), al(
          e,
          t,
          l,
          i
        );
        break;
      default:
        al(
          e,
          t,
          l,
          i
        );
    }
  }
  function ka(e, t, l, i, a) {
    for (a = a && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = e, u = t, d = l, x = i, T = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          ka(
            n,
            u,
            d,
            x,
            a
          ), An(8, u);
          break;
        case 23:
          break;
        case 22:
          var O = u.stateNode;
          u.memoizedState !== null ? O._visibility & 2 ? ka(
            n,
            u,
            d,
            x,
            a
          ) : On(
            n,
            u
          ) : (O._visibility |= 2, ka(
            n,
            u,
            d,
            x,
            a
          )), a && T & 2048 && yr(
            u.alternate,
            u
          );
          break;
        case 24:
          ka(
            n,
            u,
            d,
            x,
            a
          ), a && T & 2048 && vr(u.alternate, u);
          break;
        default:
          ka(
            n,
            u,
            d,
            x,
            a
          );
      }
      t = t.sibling;
    }
  }
  function On(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, i = t, a = i.flags;
        switch (i.tag) {
          case 22:
            On(l, i), a & 2048 && yr(
              i.alternate,
              i
            );
            break;
          case 24:
            On(l, i), a & 2048 && vr(i.alternate, i);
            break;
          default:
            On(l, i);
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
        fl = Yn(e.stateNode.containerInfo), Fi(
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
          var a = e.stateNode;
          a.paired = null, Xt === null && (Xt = /* @__PURE__ */ new Map()), Xt.set(i, a);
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
  function Ln(e) {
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
        Ln(e), e.flags & 2048 && hi(9, e, e.return);
        break;
      case 3:
        Ln(e);
        break;
      case 12:
        Ln(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, su(e)) : Ln(e);
        break;
      default:
        Ln(e);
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
          xn(l.memoizedState.cache);
      }
      if (i = l.child, i !== null) i.return = l, xt = i;
      else
        e: for (l = e; xt !== null; ) {
          i = xt;
          var a = i.sibling, n = i.return;
          if (ch(i), i === l) {
            xt = null;
            break e;
          }
          if (a !== null) {
            a.return = n, xt = a;
            break e;
          }
          xt = n;
        }
    }
  }
  var Z1 = {
    getCacheForType: function(e) {
      var t = yt(nt), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(nt).controller.signal;
    }
  }, q1 = typeof WeakMap == "function" ? WeakMap : Map, De = 0, Qe = null, ve = null, Me = 0, Be = 0, Kt = null, gi = !1, Aa = !1, jr = !1, Ql = 0, it = 0, mi = 0, Pi = 0, uu = 0, Jt = 0, _a = 0, Dn = null, Yt = null, Sr = !1, ou = 0, Sh = 0, ru = 1 / 0, cu = null, xi = null, tt = 0, pl = null, ea = null, Tl = 0, zr = 0, wr = null, zh = null, Ca = null, Oa = null, La = null, Un = 0, du = null;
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
  function Da(e, t) {
    if (t != null) {
      var l = e.stateNode, i = l.ref;
      i === null && (i = l.ref = ap(
        Dl(e.memoizedProps, l)
      )), Oa === null && (Oa = []), Oa.push(t.bind(null, i));
    }
  }
  function Vt(e, t, l) {
    (e === Qe && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (Ua(e, 0), bi(
      e,
      Me,
      Jt,
      !1
    )), G(e, l), ((De & 2) === 0 || e !== Qe) && (e === Qe && ((De & 2) === 0 && (Pi |= l), it === 4 && bi(
      e,
      Me,
      Jt,
      !1
    )), kl(e));
  }
  function Eh(e, t, l) {
    if ((De & 6) !== 0) throw Error(c(327));
    var i = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Fl(e, t), a = i ? K1(e, t) : Mr(e, t, !0), n = i;
    do {
      if (a === 0) {
        Aa && !i && bi(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, n && !Q1(l)) {
          a = Mr(e, t, !1), n = !1;
          continue;
        }
        if (a === 2) {
          if (n = t, e.errorRecoveryDisabledLanes & n)
            var u = 0;
          else
            u = e.pendingLanes & -536870913, u = u !== 0 ? u : u & 536870912 ? 536870912 : 0;
          if (u !== 0) {
            t = u;
            e: {
              var d = e;
              a = Dn;
              var x = d.current.memoizedState.isDehydrated;
              if (x && (Ua(d, u).flags |= 256), u = Mr(
                d,
                u,
                !1
              ), u !== 2 && u !== 6) {
                if (jr && !x) {
                  d.errorRecoveryDisabledLanes |= n, Pi |= n, a = 4;
                  break e;
                }
                n = Yt, Yt = a, n !== null && (Yt === null ? Yt = n : Yt.push.apply(
                  Yt,
                  n
                ));
              }
              a = u;
            }
            if (n = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          Ua(e, 0), bi(e, t, 0, !0);
          break;
        }
        e: {
          switch (i = e, n = a, n) {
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
              Yt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (a = ou + 300 - _t(), 10 < a)) {
            if (bi(
              i,
              t,
              Jt,
              !gi
            ), Oi(i, 0, !0) !== 0) break e;
            Tl = t, i.timeoutHandle = Qr(
              Mh.bind(
                null,
                i,
                l,
                Yt,
                cu,
                Sr,
                t,
                Jt,
                Pi,
                _a,
                gi,
                n,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break e;
          }
          Mh(
            i,
            l,
            Yt,
            cu,
            Sr,
            t,
            Jt,
            Pi,
            _a,
            gi,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    kl(e);
  }
  function Mh(e, t, l, i, a, n, u, d, x, T, O, R, M, _) {
    e.timeoutHandle = -1;
    var K = t.subtreeFlags, P = (n & 335544064) === n;
    if (R = null, (P || K & 8192 || (K & 16785408) === 16785408) && (R = {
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
      n,
      R
    ), P && (K = R, P = e.containerInfo, P = (P.nodeType === 9 ? P : P.ownerDocument).__reactViewTransition, P != null && (K.count++, K.waitingForViewTransition = !0, K = qn.bind(K), P.finished.then(K, K))), K = (n & 62914560) === n ? ou - _t() : (n & 4194048) === n ? Sh - _t() : 0, K = Wm(
      R,
      K
    ), K !== null)) {
      Tl = n, e.cancelPendingCommit = K(
        Lh.bind(
          null,
          e,
          t,
          n,
          l,
          i,
          a,
          u,
          d,
          x,
          T,
          O,
          R,
          null,
          M,
          _
        )
      ), bi(e, n, u, !T);
      return;
    }
    Lh(
      e,
      t,
      n,
      l,
      i,
      a,
      u,
      d,
      x,
      T,
      O,
      R
    );
  }
  function Q1(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var i = 0; i < l.length; i++) {
          var a = l[i], n = a.getSnapshot;
          a = a.value;
          try {
            if (!qt(n(), a)) return !1;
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
    t = tn(e, t), t &= ~uu, t &= ~Pi, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var a = t; 0 < a; ) {
      var n = 31 - Tt(a), u = 1 << n;
      i[n] = -1, a &= ~u;
    }
    l !== 0 && $(e, l, t);
  }
  function fu() {
    return (De & 6) === 0 ? (Hn(0), !1) : !0;
  }
  function Er() {
    if (ve !== null) {
      if (Be === 0)
        var e = ve.return;
      else
        e = ve, Bl = Yi = null, Oo(e), Sa = null, vn = 0, e = ve;
      for (; e !== null; )
        Wf(e.alternate, e), e = e.return;
      ve = null;
    }
  }
  function Ua(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, gm(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Tl = 0, Er(), Qe = e, ve = l = Hl(e.current, null), Me = t, Be = 0, Kt = null, gi = !1, Aa = Fl(e, t), jr = !1, _a = Jt = uu = Pi = mi = it = 0, Yt = Dn = null, Sr = !1, Ql = tn(e, t), vs(), l;
  }
  function Nh(e, t) {
    ge = null, C.H = Qs, t === ja || t === _s ? (t = Od(), Be = 3) : t === vo ? (t = Od(), Be = 4) : Be = t === Jo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Kt = t, ve === null && (it = 1, Xs(
      e,
      el(t, e.current)
    ));
  }
  function Th() {
    var e = vt.current;
    return e === null ? !0 : (Me & 4194048) === Me ? kt === null : (Me & 62914560) === Me || (Me & 536870912) !== 0 ? e === kt : !1;
  }
  function kh() {
    var e = C.H;
    return C.H = Qs, e === null ? Qs : e;
  }
  function Ah() {
    var e = C.A;
    return C.A = Z1, e;
  }
  function hu() {
    it = 4, gi || (Me & 4194048) !== Me && vt.current !== null || (Aa = !0), (mi & 134217727) === 0 && (Pi & 134217727) === 0 || Qe === null || bi(
      Qe,
      Me,
      Jt,
      !1
    );
  }
  function Mr(e, t, l) {
    var i = De;
    De |= 2;
    var a = kh(), n = Ah();
    (Qe !== e || Me !== t) && (cu = null, Ua(e, t)), t = !1;
    var u = it;
    e: do
      try {
        if (Be !== 0 && ve !== null) {
          var d = ve, x = Kt;
          switch (Be) {
            case 8:
              Er(), u = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              vt.current === null && (t = !0);
              var T = Be;
              if (Be = 0, Kt = null, Ha(e, d, x, T), l && Aa) {
                u = 0;
                break e;
              }
              break;
            default:
              T = Be, Be = 0, Kt = null, Ha(e, d, x, T);
          }
        }
        X1(), u = it;
        break;
      } catch (O) {
        Nh(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Bl = Yi = null, De = i, C.H = a, C.A = n, ve === null && (Qe = null, Me = 0, vs()), u;
  }
  function X1() {
    for (; ve !== null; ) _h(ve);
  }
  function K1(e, t) {
    var l = De;
    De |= 2;
    var i = kh(), a = Ah();
    Qe !== e || Me !== t ? (cu = null, ru = _t() + 500, Ua(e, t)) : Aa = Fl(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && ve !== null) {
          t = ve;
          var n = Kt;
          t: switch (Be) {
            case 1:
              Be = 0, Kt = null, Ha(e, t, n, 1);
              break;
            case 2:
            case 9:
              if (_d(n)) {
                Be = 0, Kt = null, Ch(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Qe !== e || (Be = 7), kl(e);
              }, n.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              _d(n) ? (Be = 0, Kt = null, Ch(t)) : (Be = 0, Kt = null, Ha(e, t, n, 7));
              break;
            case 5:
              var u = null;
              switch (ve.tag) {
                case 26:
                  u = ve.memoizedState;
                case 5:
                case 27:
                  var d = ve;
                  if (u ? zp(u) : d.stateNode.complete) {
                    Be = 0, Kt = null;
                    var x = d.sibling;
                    if (x !== null) ve = x;
                    else {
                      var T = d.return;
                      T !== null ? (ve = T, pu(T)) : ve = null;
                    }
                    break t;
                  }
              }
              Be = 0, Kt = null, Ha(e, t, n, 5);
              break;
            case 6:
              Be = 0, Kt = null, Ha(e, t, n, 6);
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
        Nh(e, O);
      }
    while (!0);
    return Bl = Yi = null, C.H = i, C.A = a, De = l, ve !== null ? 0 : (Qe = null, Me = 0, vs(), it);
  }
  function J1() {
    for (; ve !== null && !Uu(); )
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
  function Ha(e, t, l, i) {
    Bl = Yi = null, Oo(t), Sa = null, vn = 0;
    var a = t.return;
    try {
      if (D1(
        e,
        a,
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
    } catch (n) {
      if (a !== null) throw ve = a, n;
      it = 1, Xs(
        e,
        el(l, e.current)
      ), ve = null;
      return;
    }
    t.flags & 32768 ? (be || i === 1 ? e = !0 : Aa || (Me & 536870912) !== 0 ? e = !1 : (gi = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = vt.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Oh(t, e)) : pu(t);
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
  function Lh(e, t, l, i, a, n, u, d, x, T, O, R) {
    e.cancelPendingCommit = null;
    do
      gu();
    while (tt !== 0);
    if ((De & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === Qe && (ve = Qe = null, Me = 0), ea = t, pl = e, Tl = l, wr = a, zh = i, W1(
        e,
        t,
        l,
        u,
        d,
        x,
        R
      );
    }
  }
  function W1(e, t, l, i, a, n, u) {
    var d = t.lanes | t.childLanes;
    if (zr = d, d |= so, W(
      e,
      l,
      d,
      i,
      a,
      n
    ), Oa = null, (l & 335544064) === l ? (La = z1(e), i = 10262) : (La = null, i = 10256), (t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, tm(ia, function() {
      return Ar(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), eu = !1, i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
      i = C.T, C.T = null, a = I.p, I.p = 2, n = De, De |= 4;
      try {
        Y1(e, t, l);
      } finally {
        De = n, I.p = a, C.T = i;
      }
    }
    tt = 1, eu ? Ca = jm(
      u,
      e.containerInfo,
      La,
      Nr,
      Tr,
      $1,
      kr,
      Ar,
      I1
    ) : (Nr(), Tr(), kr());
  }
  function I1(e) {
    if (tt !== 0) {
      var t = pl.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function $1() {
    tt === 3 && (tt = 0, mh(ea, pl), tt = 4);
  }
  function Nr() {
    if (tt === 1) {
      tt = 0;
      var e = pl, t = ea, l = Tl, i = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || i) {
        i = C.T, C.T = null;
        var a = I.p;
        I.p = 2;
        var n = De;
        De |= 4;
        try {
          Cn = iu = !1, ph(t, e, l), l = Vr;
          var u = cd(e.containerInfo), d = l.focusedElem, x = l.selectionRange;
          if (u !== d && d && d.ownerDocument && rd(
            d.ownerDocument.documentElement,
            d
          )) {
            if (x !== null && to(d)) {
              var T = x.start, O = x.end;
              if (O === void 0 && (O = T), "selectionStart" in d)
                d.selectionStart = T, d.selectionEnd = Math.min(
                  O,
                  d.value.length
                );
              else {
                var R = d.ownerDocument || document, M = R && R.defaultView || window;
                if (M.getSelection) {
                  var _ = M.getSelection(), K = d.textContent.length, P = Math.min(x.start, K), me = x.end === void 0 ? P : Math.min(x.end, K);
                  !_.extend && P > me && (u = me, me = P, P = u);
                  var N = od(
                    d,
                    P
                  ), v = od(
                    d,
                    me
                  );
                  if (N && v && (_.rangeCount !== 1 || _.anchorNode !== N.node || _.anchorOffset !== N.offset || _.focusNode !== v.node || _.focusOffset !== v.offset)) {
                    var A = R.createRange();
                    A.setStart(N.node, N.offset), _.removeAllRanges(), P > me ? (_.addRange(A), _.extend(v.node, v.offset)) : (A.setEnd(v.node, v.offset), _.addRange(A));
                  }
                }
              }
            }
            for (R = [], _ = d; _ = _.parentNode; )
              _.nodeType === 1 && R.push({
                element: _,
                left: _.scrollLeft,
                top: _.scrollTop
              });
            for (typeof d.focus == "function" && d.focus(), d = 0; d < R.length; d++) {
              var H = R[d];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          Qa = !!Yr, Vr = Yr = null;
        } finally {
          De = n, I.p = a, C.T = i;
        }
      }
      e.current = t, tt = 2;
    }
  }
  function Tr() {
    if (tt === 2) {
      tt = 0;
      var e = pl, t = ea, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = C.T, C.T = null;
        var i = I.p;
        I.p = 2;
        var a = De;
        De |= 4;
        try {
          oh(e, t.alternate, t);
        } finally {
          De = a, I.p = i, C.T = l;
        }
      }
      tt = 3;
    }
  }
  function kr() {
    if (tt === 4 || tt === 3) {
      tt = 0;
      var e = Ca;
      Ca = null, Hu();
      var t = pl, l = ea, i = Tl, a = zh, n = (i & 335544064) === i ? 10262 : 10256;
      if ((l.subtreeFlags & n) !== 0 || (l.flags & n) !== 0 ? tt = 5 : (tt = 0, ea = pl = null, Dh(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (xi = null), Pl(i), l = l.stateNode, Nt && typeof Nt.onCommitFiberRoot == "function")
        try {
          Nt.onCommitFiberRoot(
            $l,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        l = C.T, n = I.p, I.p = 2, C.T = null;
        try {
          for (var u = t.onRecoverableError, d = 0; d < a.length; d++) {
            var x = a[d];
            u(x.value, {
              componentStack: x.stack
            });
          }
        } finally {
          C.T = l, I.p = n;
        }
      }
      if (a = Oa, u = La, La = null, a !== null && (Oa = null, u === null && (u = []), e !== null))
        for (x = 0; x < a.length; x++)
          l = (0, a[x])(
            u
          ), l !== void 0 && e.finished.finally(l);
      (Tl & 3) !== 0 && gu(), kl(t), n = t.pendingLanes, (i & 261930) !== 0 && (n & 42) !== 0 ? t === du ? Un++ : (Un = 0, du = t) : (Un = 0, du = null), Hn(0);
    }
  }
  function Dh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, xn(t)));
  }
  function gu() {
    return Ca !== null && (Ca.skipTransition(), Ca = null), Nr(), Tr(), kr(), Ar();
  }
  function Ar() {
    if (tt !== 5) return !1;
    var e = pl, t = zr;
    zr = 0;
    var l = Pl(Tl), i = C.T, a = I.p;
    try {
      I.p = 32 > l ? 32 : l, C.T = null, l = wr, wr = null;
      var n = pl, u = Tl;
      if (tt = 0, ea = pl = null, Tl = 0, (De & 6) !== 0) throw Error(c(331));
      var d = De;
      if (De |= 4, vh(n.current), xh(
        n,
        n.current,
        u,
        l
      ), De = d, Hn(0, !1), Nt && typeof Nt.onPostCommitFiberRoot == "function")
        try {
          Nt.onPostCommitFiberRoot($l, n);
        } catch {
        }
      return !0;
    } finally {
      I.p = a, C.T = i, Dh(e, t);
    }
  }
  function Uh(e, t, l) {
    t = el(l, t), t = Ko(e.stateNode, t, 2), e = ri(e, t, 2), e !== null && (G(e, 2), kl(e));
  }
  function Ge(e, t, l) {
    if (e.tag === 3)
      Uh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Uh(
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
            ), G(i, 2), kl(i));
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
      var a = /* @__PURE__ */ new Set();
      i.set(t, a);
    } else
      a = i.get(t), a === void 0 && (a = /* @__PURE__ */ new Set(), i.set(t, a));
    a.has(l) || (jr = !0, a.add(l), e = F1.bind(null, e, t, l), t.then(e, e));
  }
  function F1(e, t, l) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Qe === e && (Me & l) === l && ((it === 4 || it === 3 && (Me & 62914560) === Me && 300 > _t() - ou) && (De & 2) === 0 ? Ua(e, 0) : uu |= l, _a === Me && (_a = 0)), kl(e);
  }
  function Hh(e, t) {
    t === 0 && (t = m()), e = Ri(e, t), e !== null && (G(e, t), kl(e));
  }
  function P1(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Hh(e, l);
  }
  function em(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode, a = e.memoizedState;
        a !== null && (l = a.retryLane);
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
    i !== null && i.delete(t), Hh(e, l);
  }
  function tm(e, t) {
    return Fa(e, t);
  }
  var Ra = null, Ba = null, Cr = !1, mu = !1, Or = !1, yi = 0;
  function kl(e) {
    e !== Ba && e.next === null && (Ba === null ? Ra = Ba = e : Ba = Ba.next = e), mu = !0, Cr || (Cr = !0, im());
  }
  function Hn(e, t) {
    if (!Or && mu) {
      Or = !0;
      do
        for (var l = !1, i = Ra; i !== null; ) {
          if (e !== 0) {
            var a = i.pendingLanes;
            if (a === 0) var n = 0;
            else {
              var u = i.suspendedLanes, d = i.pingedLanes;
              n = (1 << 31 - Tt(42 | e) + 1) - 1, n &= a & ~(u & ~d), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (l = !0, Yh(i, n));
          } else
            n = Me, n = Oi(
              i,
              i === Qe ? n : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (n & 3) === 0 || Fl(i, n) || (l = !0, Yh(i, n));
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
    for (var t = _t(), l = null, i = Ra; i !== null; ) {
      var a = i.next, n = Bh(i, t);
      n === 0 ? (i.next = null, l === null ? Ra = a : l.next = a, a === null && (Ba = l)) : (l = i, (e !== 0 || (n & 3) !== 0) && (mu = !0)), i = a;
    }
    tt !== 0 && tt !== 5 || Hn(e), yi !== 0 && (yi = 0);
  }
  function Bh(e, t) {
    for (var l = e.suspendedLanes, i = e.pingedLanes, a = e.expirationTimes, n = e.pendingLanes & -62914561; 0 < n; ) {
      var u = 31 - Tt(n), d = 1 << u, x = a[u];
      x === -1 ? ((d & l) === 0 || (d & i) !== 0) && (a[u] = r(d, t)) : x <= t && (e.expiredLanes |= d), n &= ~d;
    }
    if (t = Qe, l = Me, l = Oi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, l === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && Pa(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Fl(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (i !== null && Pa(i), Pl(l)) {
        case 2:
        case 8:
          l = ts;
          break;
        case 32:
          l = ia;
          break;
        case 268435456:
          l = en;
          break;
        default:
          l = ia;
      }
      return i = Gh.bind(null, e), l = Fa(l, i), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return i !== null && i !== null && Pa(i), e.callbackPriority = 2, e.callbackNode = null, 2;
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
  function Yh(e, t) {
    if (gu()) return null;
    Eh(e, t, !0);
  }
  function im() {
    mm(function() {
      (De & 6) !== 0 ? Fa(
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
  function Vh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : fs(e);
  }
  function am(e, t, l, i, a) {
    if (t === "submit" && l && l.stateNode === a) {
      var n = Vh(
        (a[Ht] || null).action
      ), u = i.submitter;
      u && (t = (t = u[Ht] || null) ? Vh(t.formAction) : u.getAttribute("formAction"), t !== null && (n = t, u = null));
      var d = new ms(
        "action",
        "action",
        null,
        i,
        a
      );
      e.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (yi !== 0) {
                  var x = new FormData(a, u);
                  Vo(
                    l,
                    {
                      pending: !0,
                      data: x,
                      method: a.method,
                      action: n
                    },
                    null,
                    x
                  );
                }
              } else
                typeof n == "function" && (d.preventDefault(), x = new FormData(a, u), Vo(
                  l,
                  {
                    pending: !0,
                    data: x,
                    method: a.method,
                    action: n
                  },
                  n,
                  x
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Dr = 0; Dr < no.length; Dr++) {
    var Ur = no[Dr], nm = Ur.toLowerCase(), sm = Ur[0].toUpperCase() + Ur.slice(1);
    cl(
      nm,
      "on" + sm
    );
  }
  cl(hd, "onAnimationEnd"), cl(pd, "onAnimationIteration"), cl(gd, "onAnimationStart"), cl("dblclick", "onDoubleClick"), cl("focusin", "onFocus"), cl("focusout", "onBlur"), cl(g1, "onTransitionRun"), cl(m1, "onTransitionStart"), cl(x1, "onTransitionCancel"), cl(md, "onTransitionEnd"), ua("onMouseEnter", ["mouseout", "mouseover"]), ua("onMouseLeave", ["mouseout", "mouseover"]), ua("onPointerEnter", ["pointerout", "pointerover"]), ua("onPointerLeave", ["pointerout", "pointerover"]), Di(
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
  var Rn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), um = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rn)
  );
  function Zh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var i = e[l], a = i.event;
      i = i.listeners;
      e: {
        var n = void 0;
        if (t)
          for (var u = i.length - 1; 0 <= u; u--) {
            var d = i[u], x = d.instance, T = d.currentTarget;
            if (d = d.listener, x !== n && a.isPropagationStopped())
              break e;
            n = d, a.currentTarget = T;
            try {
              n(a);
            } catch (O) {
              ys(O);
            }
            a.currentTarget = null, n = x;
          }
        else
          for (u = 0; u < i.length; u++) {
            if (d = i[u], x = d.instance, T = d.currentTarget, d = d.listener, x !== n && a.isPropagationStopped())
              break e;
            n = d, a.currentTarget = T;
            try {
              n(a);
            } catch (O) {
              ys(O);
            }
            a.currentTarget = null, n = x;
          }
      }
    }
  }
  function je(e, t) {
    var l = t[Nc];
    l === void 0 && (l = t[Nc] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    l.has(i) || (qh(t, e, 2, !1), l.add(i));
  }
  function Hr(e, t, l) {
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
        l !== "selectionchange" && (um.has(l) || Hr(l, !1, e), Hr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[xu] || (t[xu] = !0, Hr("selectionchange", !1, t));
    }
  }
  function qh(e, t, l, i) {
    switch (Op(t)) {
      case 2:
        var a = Pm;
        break;
      case 8:
        a = e0;
        break;
      default:
        a = ac;
    }
    l = a.bind(
      null,
      t,
      l,
      e
    ), a = void 0, !Qu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (a = !0), i ? a !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: a
    }) : e.addEventListener(t, l, !0) : a !== void 0 ? e.addEventListener(t, l, {
      passive: a
    }) : e.addEventListener(t, l, !1);
  }
  function Br(e, t, l, i, a) {
    var n = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (; ; ) {
        if (i === null) return;
        var u = i.tag;
        if (u === 3 || u === 4) {
          var d = i.stateNode.containerInfo;
          if (d === a) break;
          if (u === 4)
            for (u = i.return; u !== null; ) {
              var x = u.tag;
              if ((x === 3 || x === 4) && u.stateNode.containerInfo === a)
                return;
              u = u.return;
            }
          for (; d !== null; ) {
            if (u = Li(d), u === null) return;
            if (x = u.tag, x === 5 || x === 6 || x === 26 || x === 27) {
              i = n = u;
              continue e;
            }
            d = d.parentNode;
          }
        }
        i = i.return;
      }
    Zc(function() {
      var T = n, O = Zu(l), R = [];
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
              _ = Ug;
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
          var P = (t & 4) !== 0, me = !P && (e === "scroll" || e === "scrollend"), N = P ? M !== null ? M + "Capture" : null : M;
          P = [];
          for (var v = T, A; v !== null; ) {
            var H = v;
            if (A = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || A === null || N === null || (H = sn(v, N), H != null && P.push(
              Bn(v, H, A)
            )), me) break;
            v = v.return;
          }
          0 < P.length && (M = new _(
            M,
            K,
            null,
            l,
            O
          ), R.push({ event: M, listeners: P }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (_ = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", _ && l !== Vu && (K = l.relatedTarget || l.fromElement) && (Li(K) || K[aa]))
            break e;
          (M || _) && (K = O.window === O ? O : (_ = O.ownerDocument) ? _.defaultView || _.parentWindow : window, M ? (_ = l.relatedTarget || l.toElement, M = T, _ = _ ? Li(_) : null, _ !== null && (me = g(_), P = _.tag, _ !== me || P !== 5 && P !== 27 && P !== 6) && (_ = null)) : (M = null, _ = T), M !== _ && (P = Xc, H = "onMouseLeave", N = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (P = Jc, H = "onPointerLeave", N = "onPointerEnter", v = "pointer"), me = M == null ? K : nn(M), A = _ == null ? K : nn(_), K = new P(
            H,
            v + "leave",
            M,
            l,
            O
          ), K.target = me, K.relatedTarget = A, H = null, Li(O) === T && (P = new P(
            N,
            v + "enter",
            _,
            l,
            O
          ), P.target = A, P.relatedTarget = me, H = P), me = H, P = M && _ ? Te(
            M,
            _,
            om
          ) : null, M !== null && Qh(
            R,
            K,
            M,
            P,
            !1
          ), _ !== null && me !== null && Qh(
            R,
            me,
            _,
            P,
            !0
          )));
        }
        e: {
          if (M = T ? nn(T) : window, _ = M.nodeName && M.nodeName.toLowerCase(), _ === "select" || _ === "input" && M.type === "file")
            var F = ld;
          else if (ed(M))
            if (id)
              F = f1;
            else {
              F = c1;
              var Ne = r1;
            }
          else
            _ = M.nodeName, !_ || _.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? T && Yu(T.elementType) && (F = ld) : F = d1;
          if (F && (F = F(e, T))) {
            td(
              R,
              F,
              l,
              O
            );
            break e;
          }
          Ne && Ne(e, M, T);
        }
        switch (Ne = T ? nn(T) : window, e) {
          case "focusin":
            (ed(Ne) || Ne.contentEditable === "true") && (ha = Ne, lo = T, pn = null);
            break;
          case "focusout":
            pn = lo = ha = null;
            break;
          case "mousedown":
            io = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            io = !1, dd(R, l, O);
            break;
          case "selectionchange":
            if (p1) break;
          case "keydown":
          case "keyup":
            dd(R, l, O);
        }
        var ae;
        if ($u)
          e: {
            switch (e) {
              case "compositionstart":
                var ue = "onCompositionStart";
                break e;
              case "compositionend":
                ue = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ue = "onCompositionUpdate";
                break e;
            }
            ue = void 0;
          }
        else
          fa ? Fc(e, l) && (ue = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ue = "onCompositionStart");
        ue && (Wc && l.locale !== "ko" && (fa || ue !== "onCompositionStart" ? ue === "onCompositionEnd" && fa && (ae = qc()) : (ei = O, Xu = "value" in ei ? ei.value : ei.textContent, fa = !0)), Ne = bu(T, ue), 0 < Ne.length && (ue = new Kc(
          ue,
          e,
          null,
          l,
          O
        ), R.push({ event: ue, listeners: Ne }), ae ? ue.data = ae : (ae = Pc(l), ae !== null && (ue.data = ae)))), (ae = a1 ? n1(e, l) : s1(e, l)) && (ue = bu(T, "onBeforeInput"), 0 < ue.length && (Ne = new Kc(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), R.push({
          event: Ne,
          listeners: ue
        }), Ne.data = ae)), am(
          R,
          e,
          T,
          l,
          O
        );
      }
      Zh(R, t);
    });
  }
  function Bn(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function bu(e, t) {
    for (var l = t + "Capture", i = []; e !== null; ) {
      var a = e, n = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || n === null || (a = sn(e, l), a != null && i.unshift(
        Bn(e, a, n)
      ), a = sn(e, t), a != null && i.push(
        Bn(e, a, n)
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
  function Qh(e, t, l, i, a) {
    for (var n = t._reactName, u = []; l !== null && l !== i; ) {
      var d = l, x = d.alternate, T = d.stateNode;
      if (d = d.tag, x !== null && x === i) break;
      d !== 5 && d !== 26 && d !== 27 || T === null || (x = T, a ? (T = sn(l, n), T != null && u.unshift(
        Bn(l, T, x)
      )) : a || (T = sn(l, n), T != null && u.push(
        Bn(l, T, x)
      ))), l = l.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var rm = /\r\n?/g, cm = /\u0000|\uFFFD/g;
  function Xh(e) {
    return (typeof e == "string" ? e : "" + e).replace(rm, `
`).replace(cm, "");
  }
  function Kh(e, t) {
    return t = Xh(t), Xh(e) === t;
  }
  function Ye(e, t, l, i, a, n) {
    switch (l) {
      case "children":
        if (typeof i == "string")
          t === "body" || t === "textarea" && i === "" || ra(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          t !== "body" && ra(e, "" + i);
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
        Yc(e, i, n);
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
          typeof n == "function" && (l === "formAction" ? (t !== "input" && Ye(e, t, "name", a.name, a, null), Ye(
            e,
            t,
            "formEncType",
            a.formEncType,
            a,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            a.formMethod,
            a,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (Ye(e, t, "encType", a.encType, a, null), Ye(e, t, "method", a.method, a, null), Ye(e, t, "target", a.target, a, null)));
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
            if (a.children != null) throw Error(c(60));
            (n != null ? n.__html : void 0) !== l && (e.innerHTML = l);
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
          l = kg.get(l) || l, cs(e, l, i);
        else return;
    }
    Oe = !0;
  }
  function Gr(e, t, l, i, a, n) {
    switch (l) {
      case "style":
        Yc(e, i, n);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(c(61));
          if (l = i.__html, l != null) {
            if (a.children != null) throw Error(c(60));
            (n != null ? n.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof i == "string") ra(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          ra(e, "" + i);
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
            if (l[0] === "o" && l[1] === "n" && (a = l.endsWith("Capture"), n = l.slice(2, a ? l.length - 7 : void 0), t = e[Ht] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(n, t, a), typeof i == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(n, i, a);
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
        var i = !1, a = !1, n;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var u = l[n];
            if (u != null)
              switch (n) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Ye(e, t, n, u, l, null);
              }
          }
        a && Ye(e, t, "srcSet", l.srcSet, l, null), i && Ye(e, t, "src", l.src, l, null);
        return;
      case "input":
        je("invalid", e);
        var d = n = u = a = null, x = null, T = null;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var O = l[i];
            if (O != null)
              switch (i) {
                case "name":
                  a = O;
                  break;
                case "type":
                  u = O;
                  break;
                case "checked":
                  x = O;
                  break;
                case "defaultChecked":
                  T = O;
                  break;
                case "value":
                  n = O;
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
                  Ye(e, t, i, O, l, null);
              }
          }
        Hc(
          e,
          n,
          d,
          x,
          T,
          u,
          a,
          !1
        );
        return;
      case "select":
        je("invalid", e), i = u = n = null;
        for (a in l)
          if (l.hasOwnProperty(a) && (d = l[a], d != null))
            switch (a) {
              case "value":
                n = d;
                break;
              case "defaultValue":
                u = d;
                break;
              case "multiple":
                i = d;
              default:
                Ye(e, t, a, d, l, null);
            }
        t = n, l = u, e.multiple = !!i, t != null ? oa(e, !!i, t, !1) : l != null && oa(e, !!i, l, !0);
        return;
      case "textarea":
        je("invalid", e), n = a = i = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (d = l[u], d != null))
            switch (u) {
              case "value":
                i = d;
                break;
              case "defaultValue":
                a = d;
                break;
              case "children":
                n = d;
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(c(91));
                break;
              default:
                Ye(e, t, u, d, l, null);
            }
        Bc(e, i, a, n);
        return;
      case "option":
        for (x in l)
          if (l.hasOwnProperty(x) && (i = l[x], i != null))
            switch (x) {
              case "selected":
                e.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Ye(e, t, x, i, l, null);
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
        for (i = 0; i < Rn.length; i++)
          je(Rn[i], e);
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
        for (T in l)
          if (l.hasOwnProperty(T) && (i = l[T], i != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Ye(e, t, T, i, l, null);
            }
        return;
      default:
        if (Yu(t)) {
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
      l.hasOwnProperty(d) && (i = l[d], i != null && Ye(e, t, d, i, l, null));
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
        var a = null, n = null, u = null, d = null, x = null, T = null, O = null;
        for (_ in l) {
          var R = l[_];
          if (l.hasOwnProperty(_) && R != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                x = R;
              default:
                i.hasOwnProperty(_) || Ye(e, t, _, null, i, R);
            }
        }
        for (var M in i) {
          var _ = i[M];
          if (R = l[M], i.hasOwnProperty(M) && (_ != null || R != null))
            switch (M) {
              case "type":
                _ !== R && (Oe = !0), n = _;
                break;
              case "name":
                _ !== R && (Oe = !0), a = _;
                break;
              case "checked":
                _ !== R && (Oe = !0), T = _;
                break;
              case "defaultChecked":
                _ !== R && (Oe = !0), O = _;
                break;
              case "value":
                _ !== R && (Oe = !0), u = _;
                break;
              case "defaultValue":
                _ !== R && (Oe = !0), d = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(c(137, t));
                break;
              default:
                _ !== R && Ye(
                  e,
                  t,
                  M,
                  _,
                  i,
                  R
                );
            }
        }
        Bu(
          e,
          u,
          d,
          x,
          T,
          O,
          n,
          a
        );
        return;
      case "select":
        _ = u = d = M = null;
        for (n in l)
          if (x = l[n], l.hasOwnProperty(n) && x != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                _ = x;
              default:
                i.hasOwnProperty(n) || Ye(
                  e,
                  t,
                  n,
                  null,
                  i,
                  x
                );
            }
        for (a in i)
          if (n = i[a], x = l[a], i.hasOwnProperty(a) && (n != null || x != null))
            switch (a) {
              case "value":
                n !== x && (Oe = !0), M = n;
                break;
              case "defaultValue":
                n !== x && (Oe = !0), d = n;
                break;
              case "multiple":
                n !== x && (Oe = !0), u = n;
              default:
                n !== x && Ye(
                  e,
                  t,
                  a,
                  n,
                  i,
                  x
                );
            }
        t = d, l = u, i = _, M != null ? oa(e, !!l, M, !1) : !!i != !!l && (t != null ? oa(e, !!l, t, !0) : oa(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        _ = M = null;
        for (d in l)
          if (a = l[d], l.hasOwnProperty(d) && a != null && !i.hasOwnProperty(d))
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, d, null, i, a);
            }
        for (u in i)
          if (a = i[u], n = l[u], i.hasOwnProperty(u) && (a != null || n != null))
            switch (u) {
              case "value":
                a !== n && (Oe = !0), M = a;
                break;
              case "defaultValue":
                a !== n && (Oe = !0), _ = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(c(91));
                break;
              default:
                a !== n && Ye(e, t, u, a, i, n);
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
                Ye(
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
                Ye(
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
          M = l[P], l.hasOwnProperty(P) && M != null && !i.hasOwnProperty(P) && Ye(e, t, P, null, i, M);
        for (T in i)
          if (M = i[T], _ = l[T], i.hasOwnProperty(T) && M !== _ && (M != null || _ != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(c(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  T,
                  M,
                  i,
                  _
                );
            }
        return;
      default:
        if (Yu(t)) {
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
    for (var N in l)
      M = l[N], l.hasOwnProperty(N) && M != null && !i.hasOwnProperty(N) && Ye(e, t, N, null, i, M);
    for (R in i)
      M = i[R], _ = l[R], !i.hasOwnProperty(R) || M === _ || M == null && _ == null || Ye(e, t, R, M, i, _);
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
        var a = l[i], n = a.transferSize, u = a.initiatorType, d = a.duration;
        if (n && d && Jh(u)) {
          for (u = 0, d = a.responseEnd, i += 1; i < l.length; i++) {
            var x = l[i], T = x.startTime;
            if (T > d) break;
            var O = x.transferSize, R = x.initiatorType;
            O && Jh(R) && (x = x.responseEnd, u += O * (x < d ? 1 : (d - T) / (x - T)));
          }
          if (--i, t += 8 * (n + u) / (a.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Yr = null, Vr = null;
  function Gn(e) {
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
    return l = Gn(
      l
    ).createElement(e), l[bt] = i, l[Ht] = t, zt(l, e, t), pt(l), l;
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
      var a = l.nextSibling;
      if (e.removeChild(l), a && a.nodeType === 8)
        if (l = a.data, l === "/$" || l === "/&") {
          if (i === 0) {
            e.removeChild(a), Xa(t);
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
          for (var n = l.firstChild; n; ) {
            var u = n.nextSibling, d = n.nodeName;
            n[an] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && n.rel.toLowerCase() === "stylesheet" || l.removeChild(n), n = u;
          }
        } else
          l === "body" && Pr(e.ownerDocument.body);
      l = a;
    } while (l);
    Xa(t);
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
        for (var a = i = 0; a < t.length; a++) {
          var n = t[a];
          0 < n.width && 0 < n.height && i++;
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
  function jm(e, t, l, i, a, n, u, d, x) {
    var T = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var O = T.startViewTransition({
        update: function() {
          var M = T.defaultView, _ = M.navigation && M.navigation.transition, K = T.fonts.status;
          i();
          var P = [];
          if (K === "loaded" && (ym(T), T.fonts.status === "loading" && P.push(T.fonts.ready)), K = P.length, e !== null)
            for (var me = e.suspenseyImages, N = 0, v = 0; v < me.length; v++) {
              var A = me[v];
              if (!A.complete) {
                var H = A.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < M.innerHeight && H.left < M.innerWidth) {
                  if (N += wp(A), N > ju) {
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
            ]).then(a, a), (_ ? Promise.allSettled([_.finished, M]) : M).then(n, n);
          if (a(), _)
            return _.finished.then(
              n,
              n
            );
          n();
        },
        types: l
      });
      T.__reactViewTransition = O;
      var R = [];
      return O.ready.then(
        function() {
          for (var M = T.documentElement.getAnimations({
            subtree: !0
          }), _ = 0; _ < M.length; _++) {
            var K = M[_], P = K.effect, me = P.pseudoElement;
            if (me != null && me.startsWith("::view-transition")) {
              R.push(K), K = P.getKeyframes();
              for (var N = me = void 0, v = !0, A = 0; A < K.length; A++) {
                var H = K[A], F = H.width;
                if (me === void 0) me = F;
                else if (me !== F) {
                  v = !1;
                  break;
                }
                if (F = H.height, N === void 0) N = F;
                else if (N !== F) {
                  v = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              v && me !== void 0 && N !== void 0 && (P.setKeyframes(K), v = getComputedStyle(
                P.target,
                P.pseudoElement
              ), v.width !== me || v.height !== N) && (v = K[0], v.width = me, v.height = N, v = K[K.length - 1], v.width = me, v.height = N, P.setKeyframes(K));
            }
          }
          u();
        },
        function(M) {
          T.__reactViewTransition === O && (T.__reactViewTransition = null);
          try {
            if (typeof M == "object" && M !== null)
              switch (M.name) {
                case "InvalidStateError":
                  (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null);
              }
            M !== null && x(M);
          } finally {
            i(), a(), u();
          }
        }
      ), O.finished.finally(function() {
        for (var M = 0; M < R.length; M++)
          R[M].cancel();
        T.__reactViewTransition === O && (T.__reactViewTransition = null), d();
      }), O;
    } catch {
      return i(), a(), u(), null;
    }
  }
  function ta(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ta.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : ce({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ta.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), i = [], a = 0; a < l.length; a++) {
      var n = l[a].effect;
      n !== null && n.target === e && n.pseudoElement === t && i.push(l[a]);
    }
    return i;
  }, ta.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ap(e) {
    return {
      name: e,
      group: new ta("group", e),
      imagePair: new ta("image-pair", e),
      old: new ta("old", e),
      new: new ta("new", e)
    };
  }
  function It(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  It.prototype.addEventListener = function(e, t, l) {
    var i = null, a = null;
    if (!(l != null && typeof l != "boolean" && (i = l.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (sp(n, e, t, l) === -1) {
        var u = this, d = t;
        l != null && typeof l != "boolean" && l.once === !0 && (d = function(x) {
          u.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, x) : t.handleEvent(x);
        }), i !== null && (a = u.removeEventListener.bind(
          u,
          e,
          t,
          l
        ), i.addEventListener("abort", a, { once: !0 }), a = i.removeEventListener.bind(i, "abort", a)), i = Ga(l), n.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: d,
          cleanup: a
        }), z(
          this._fragmentFiber.child,
          !1,
          Sm,
          e,
          d,
          i
        );
      }
      this._eventListeners = n;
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
      var a = i[t];
      l = a.attachedListener;
      var n = a.cleanup;
      a = Ga(a.optionsOrUseCapture), z(
        this._fragmentFiber.child,
        !1,
        zm,
        e,
        l,
        a
      ), i.splice(t, 1), n !== null && n();
    }
  };
  function zm(e, t, l, i) {
    return J(e).removeEventListener(
      t,
      l,
      i
    ), !1;
  }
  function Ga(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function np(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function sp(e, t, l, i) {
    if (e.length === 0) return -1;
    i = np(i);
    for (var a = 0; a < e.length; a++) {
      var n = e[a];
      if (n.type === t && n.listener === l && np(n.optionsOrUseCapture) === i)
        return a;
    }
    return -1;
  }
  It.prototype.dispatchEvent = function(e) {
    var t = D(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = J(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var i = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var a = 0; a < l.length; a++) {
          var n = l[a];
          i.addEventListener(
            n.type,
            n.attachedListener,
            Ga(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(i), e = i.dispatchEvent(e), l)
        for (a = 0; a < l.length; a++)
          n = l[a], i.removeEventListener(
            n.type,
            n.attachedListener,
            Ga(n.optionsOrUseCapture)
          );
      return t.removeChild(i), e;
    }
    return t.dispatchEvent(e);
  }, It.prototype.focus = function(e) {
    z(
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
    z(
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
    var e = D(
      this._fragmentFiber
    );
    e !== null && (e = J(e), e = Gn(e).activeElement, e !== null && z(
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
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), z(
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
      t.delete(e), z(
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
  function Nm(e, t, l) {
    gl.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Jr || (Jr = !0, Um(function() {
      Jr = !1;
      var i = gl;
      gl = [];
      for (var a = 0; a < i.length; a++) {
        var n = i[a];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  It.prototype.getClientRects = function() {
    var e = [];
    return z(
      this._fragmentFiber.child,
      !1,
      Tm,
      e,
      void 0,
      void 0
    ), e;
  };
  function Tm(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = J(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  It.prototype.getRootNode = function(e) {
    var t = D(
      this._fragmentFiber
    );
    return t === null ? this : J(t).getRootNode(e);
  }, It.prototype.compareDocumentPosition = function(e) {
    var t = D(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    z(
      this._fragmentFiber.child,
      !1,
      Kr,
      l,
      void 0,
      void 0
    );
    var i = J(t);
    if (l.length === 0) {
      if (l = i, q(this._fragmentFiber)) {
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
      var a = i = l.compareDocumentPosition(e);
      return l === e ? a = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = oe(t)[1], l === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (e = J(l).compareDocumentPosition(
        e
      ), a = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = J(l[0]), a = J(l[l.length - 1]);
    var n = q(this._fragmentFiber) ? t.parentElement : i;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var u = t.compareDocumentPosition(e), d = a.compareDocumentPosition(e), x = u & Node.DOCUMENT_POSITION_CONTAINED_BY || d & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return d = i && n && u & Node.DOCUMENT_POSITION_FOLLOWING && d & Node.DOCUMENT_POSITION_PRECEDING, t = i && t === e || n && a === e || x || d ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && t === e || !n && a === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : u, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || km(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function km(e, t, l, i, a) {
    var n = Li(a);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!n)
        e: {
          for (; n !== null; ) {
            if (n.tag === 7 && (n === t || n.alternate === t)) {
              l = !0;
              break e;
            }
            n = n.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (n === null)
        return n = a.ownerDocument, a === n || a === n.documentElement || a === n.body;
      e: {
        for (n = t, t = D(t); n !== null; ) {
          if (!(n.tag !== 5 && n.tag !== 3 && n.tag !== 27 || n !== t && n.alternate !== t)) {
            n = !0;
            break e;
          }
          n = n.return;
        }
        n = !1;
      }
      return n;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === l) && (t = Te(
      l,
      n,
      Xe
    ), t === null ? t = !1 : (z(
      t,
      !0,
      Se,
      n,
      l
    ), n = re, re = null, t = n !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === i) && (t = Te(
      i,
      n,
      Xe
    ), t === null ? t = !1 : (z(
      t,
      !0,
      He,
      n,
      i
    ), n = re, xe = re = null, t = n !== null)), t) : !1;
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
    z(
      this._fragmentFiber.child,
      !1,
      Kr,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var i = oe(
        this._fragmentFiber
      );
      if (i = l ? i[1] || i[0] || D(this._fragmentFiber) : i[0] || i[1], i === null) return;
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
      var a = t[i];
      a.tag === 6 ? (a = J(a), op(a, l)) : J(a).scrollIntoView(e), i += l ? -1 : 1;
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
        var a = l[i];
        e.addEventListener(
          a.type,
          a.attachedListener,
          Ga(a.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(n) {
      for (var u = 0, d = 0; d < gl.length; d++) {
        var x = gl[d];
        (x.fragmentInstance !== t || x.observer !== n || x.instance !== e) && (gl[u++] = x);
      }
      gl.length = u, n.observe(e);
    }), rp(e, t));
  }
  function _m(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var a = l[i];
        e.removeEventListener(
          a.type,
          a.attachedListener,
          Ga(a.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(n) {
      typeof n.rootMargin == "string" ? Nm(
        t,
        n,
        e
      ) : n.unobserve(e);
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
      var a = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[an])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (n = e.getAttribute("rel"), n === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (n !== a.rel || e.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || e.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || e.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (n = e.getAttribute("src"), (n !== (a.src == null ? null : a.src) || e.getAttribute("type") !== (a.type == null ? null : a.type) || e.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && n && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var n = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && e.getAttribute("name") === n)
          return e;
      } else return e;
      if (e = nl(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Om(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = nl(e.nextSibling), e === null)) return null;
    return e;
  }
  function dp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = nl(e.nextSibling), e === null)) return null;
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
  function nl(e) {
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
            return nl(e.nextSibling);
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
  function Um(e) {
    Ph(function() {
      Ph(function(t) {
        return e(t);
      });
    });
  }
  function pp(e, t, l) {
    switch (t = Gn(l), e) {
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
      var a = l[i];
      l.hasOwnProperty(i) && a != null && Ye(e, t, i, null, dm, a);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === yl && (e.onclick = null), rs(e);
  }
  function Pr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    rs(e);
  }
  var sl = /* @__PURE__ */ new Map(), mp = /* @__PURE__ */ new Set();
  function Yn(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Xl = I.d;
  I.d = {
    f: Hm,
    r: Rm,
    D: Bm,
    C: Gm,
    L: Ym,
    m: Vm,
    X: qm,
    S: Zm,
    M: Qm
  };
  function Hm() {
    var e = Xl.f(), t = fu();
    return e || t;
  }
  function Rm(e) {
    var t = na(e);
    t !== null && t.tag === 5 && t.type === "form" ? bf(t) : Xl.r(e);
  }
  var Ya = typeof document > "u" ? null : document;
  function xp(e, t, l) {
    var i = Ya;
    if (i && typeof t == "string" && t) {
      var a = Ft(t);
      a = 'link[rel="' + e + '"][href="' + a + '"]', typeof l == "string" && (a += '[crossorigin="' + l + '"]'), mp.has(a) || (mp.add(a), e = { rel: e, crossOrigin: l, href: t }, i.querySelector(a) === null && (t = i.createElement("link"), zt(t, "link", e), pt(t), i.head.appendChild(t)));
    }
  }
  function Bm(e) {
    Xl.D(e), xp("dns-prefetch", e, null);
  }
  function Gm(e, t) {
    Xl.C(e, t), xp("preconnect", e, t);
  }
  function Ym(e, t, l) {
    Xl.L(e, t, l);
    var i = Ya;
    if (i && e && t) {
      var a = 'link[rel="preload"][as="' + Ft(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (a += '[imagesrcset="' + Ft(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (a += '[imagesizes="' + Ft(
        l.imageSizes
      ) + '"]')) : a += '[href="' + Ft(e) + '"]';
      var n = a;
      switch (t) {
        case "style":
          n = Va(e);
          break;
        case "script":
          n = Za(e);
      }
      if (!(sl.has(n) || (e = ce(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), sl.set(n, e), i.querySelector(a) !== null || t === "style" && i.querySelector(Vn(n)) || t === "script" && i.querySelector(Zn(n))))) {
        var u = i.createElement("link");
        zt(u, "link", e), t === "style" && (u[os] = !0, u.onload = u.onerror = function() {
          kc(u);
        }), pt(u), i.head.appendChild(u);
      }
    }
  }
  function Vm(e, t) {
    Xl.m(e, t);
    var l = Ya;
    if (l && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", a = 'link[rel="modulepreload"][as="' + Ft(i) + '"][href="' + Ft(e) + '"]', n = a;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = Za(e);
      }
      if (!sl.has(n) && (e = ce({ rel: "modulepreload", href: e }, t), sl.set(n, e), l.querySelector(a) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Zn(n)))
              return;
        }
        i = l.createElement("link"), zt(i, "link", e), pt(i), l.head.appendChild(i);
      }
    }
  }
  function Zm(e, t, l) {
    Xl.S(e, t, l);
    var i = Ya;
    if (i && e) {
      var a = sa(i).hoistableStyles, n = Va(e);
      t = t || "default";
      var u = a.get(n);
      if (!u) {
        var d = { loading: 0, preload: null };
        if (u = i.querySelector(
          Vn(n)
        ))
          d.loading = 5;
        else {
          e = ce(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = sl.get(n)) && ec(e, l);
          var x = u = i.createElement("link");
          pt(x), zt(x, "link", e), x._p = new Promise(function(T, O) {
            x.onload = T, x.onerror = O;
          }), x.addEventListener("load", function() {
            d.loading |= 1;
          }), x.addEventListener("error", function() {
            d.loading |= 2;
          }), d.loading |= 4, yu(u, t, i);
        }
        u = {
          type: "stylesheet",
          instance: u,
          count: 1,
          state: d
        }, a.set(n, u);
      }
    }
  }
  function qm(e, t) {
    Xl.X(e, t);
    var l = Ya;
    if (l && e) {
      var i = sa(l).hoistableScripts, a = Za(e), n = i.get(a);
      n || (n = l.querySelector(Zn(a)), n || (e = ce({ src: e, async: !0 }, t), (t = sl.get(a)) && tc(e, t), n = l.createElement("script"), pt(n), zt(n, "link", e), l.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, i.set(a, n));
    }
  }
  function Qm(e, t) {
    Xl.M(e, t);
    var l = Ya;
    if (l && e) {
      var i = sa(l).hoistableScripts, a = Za(e), n = i.get(a);
      n || (n = l.querySelector(Zn(a)), n || (e = ce({ src: e, async: !0, type: "module" }, t), (t = sl.get(a)) && tc(e, t), n = l.createElement("script"), pt(n), zt(n, "link", e), l.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, i.set(a, n));
    }
  }
  function bp(e, t, l, i) {
    var a = (a = Ze.current) ? Yn(a) : null;
    if (!a) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Va(l.href), t = sa(
          a
        ).hoistableStyles, i = t.get(l), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Va(l.href);
          var n = sa(
            a
          ).hoistableStyles, u = n.get(e);
          if (u || (a = a.ownerDocument || a, u = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(e, u), (n = a.querySelector(
            Vn(e)
          )) ? n._p || (u.instance = n, u.state.loading = 5) : (n = sl.get(e), n || (n = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, sl.set(e, n)), Xm(
            a,
            e,
            n,
            u.state
          ))), t && i === null)
            throw Error(c(528, ""));
          return u;
        }
        if (t && i !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Za(l), t = sa(
          a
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
  function Va(e) {
    return 'href="' + Ft(e) + '"';
  }
  function Vn(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function yp(e) {
    return ce({}, e, {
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
      t = e.createElement("link"), t[os] = !0, t.onload = t.onerror = kc.bind(null, t), zt(t, "link", l), pt(t), e.head.appendChild(t);
    i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function Za(e) {
    return '[src="' + Ft(e) + '"]';
  }
  function Zn(e) {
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
          var a = ce({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), pt(i), zt(i, "style", a), yu(i, l.precedence, e), t.instance = i;
        case "stylesheet":
          a = Va(l.href);
          var n = e.querySelector(
            Vn(a)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, pt(n), n;
          i = yp(l), (a = sl.get(a)) && ec(i, a), n = (e.ownerDocument || e).createElement("link"), pt(n);
          var u = n;
          return u._p = new Promise(function(d, x) {
            u.onload = d, u.onerror = x;
          }), zt(n, "link", i), t.state.loading |= 4, yu(n, l.precedence, e), t.instance = n;
        case "script":
          return n = Za(l.src), (a = e.querySelector(
            Zn(n)
          )) ? (t.instance = a, pt(a), a) : (i = l, (a = sl.get(n)) && (i = ce({}, l), tc(i, a)), e = e.ownerDocument || e, a = e.createElement("script"), pt(a), zt(a, "link", i), e.head.appendChild(a), t.instance = a);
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
    ), a = i.length ? i[i.length - 1] : null, n = a, u = 0; u < i.length; u++) {
      var d = i[u];
      if (d.dataset.precedence === t) n = d;
      else if (n !== a) break;
    }
    n ? n.parentNode.insertBefore(e, n.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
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
      var i = /* @__PURE__ */ new Map(), a = vu = /* @__PURE__ */ new Map();
      a.set(l, i);
    } else
      a = vu, i = a.get(l), i || (i = /* @__PURE__ */ new Map(), a.set(l, i));
    if (i.has(e)) return i;
    for (i.set(e, null), l = l.getElementsByTagName(e), a = 0; a < l.length; a++) {
      var n = l[a];
      if (!(n[an] || n[bt] || e === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var u = n.getAttribute(t) || "";
        u = e + u;
        var d = i.get(u);
        d ? d.push(n) : i.set(u, [n]);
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
        var a = Va(i.href), n = t.querySelector(
          Vn(a)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = qn.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = n, pt(n);
          return;
        }
        n = t.ownerDocument || t, i = yp(i), (a = sl.get(a)) && ec(i, a), n = n.createElement("link"), pt(n);
        var u = n;
        u._p = new Promise(function(d, x) {
          u.onload = d, u.onerror = x;
        }), zt(n, "link", i), l.instance = n;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = qn.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var ju = 0;
  function Wm(e, t) {
    return e.stylesheets && e.count === 0 && zu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var i = setTimeout(function() {
        if (e.stylesheets && zu(e, e.stylesheets), e.unsuspend) {
          var n = e.unsuspend;
          e.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ju === 0 && (ju = 62500 * hm());
      var a = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && zu(e, e.stylesheets), e.unsuspend)) {
            var n = e.unsuspend;
            e.unsuspend = null, n();
          }
        },
        (e.imgBytes > ju ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(a);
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
  function qn() {
    this.count--, Mp(this);
  }
  function Im() {
    this.imgCount--, Mp(this);
  }
  var Su = null;
  function zu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Su = /* @__PURE__ */ new Map(), t.forEach($m, e), Su = null, qn.call(e));
  }
  function $m(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Su.get(e);
      if (l) var i = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Su.set(e, l);
        for (var a = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < a.length; n++) {
          var u = a[n];
          (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (l.set(u.dataset.precedence, u), i = u);
        }
        i && l.set(null, i);
      }
      a = t.instance, u = a.getAttribute("data-precedence"), n = l.get(u) || i, n === i && l.set(null, a), l.set(u, a), this.count++, i = qn.bind(this), a.addEventListener("load", i), a.addEventListener("error", i), n ? n.parentNode.insertBefore(a, n.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(a, e.firstChild)), t.state.loading |= 4;
    }
  }
  var qa = {
    $$typeof: Le,
    Provider: null,
    Consumer: null,
    _currentValue: k,
    _currentValue2: k,
    _threadCount: 0
  };
  function Fm(e, t, l, i, a, n, u, d, x) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = S(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = S(0), this.hiddenUpdates = S(null), this.identifierPrefix = i, this.onUncaughtError = a, this.onCaughtError = n, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = x, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Np(e, t, l, i, a, n, u, d, x, T, O, R) {
    return e = new Fm(
      e,
      t,
      l,
      u,
      x,
      T,
      O,
      R,
      d
    ), t = 1, n === !0 && (t |= 24), n = Rt(3, null, null, t), e.current = n, n.stateNode = e, t = xo(), t.refCount++, e.pooledCache = t, t.refCount++, n.memoizedState = {
      element: i,
      isDehydrated: l,
      cache: t
    }, jo(n), e;
  }
  function Tp(e) {
    return e ? (e = ma, e) : ma;
  }
  function kp(e, t, l, i, a, n) {
    a = Tp(a), i.context === null ? i.context = a : i.pendingContext = a, i = oi(t), i.payload = { element: l }, n = n === void 0 ? null : n, n !== null && (i.callback = n), l = ri(e, i, t), l !== null && (Vt(l, e, t), jn(l, e, t));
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
      t !== null && Vt(t, e, 67108864), ic(e, 67108864);
    }
  }
  function Cp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Wt();
      t = ln(t);
      var l = Ri(e, t);
      l !== null && Vt(l, e, t), ic(e, t);
    }
  }
  var Qa = !0;
  function Pm(e, t, l, i) {
    var a = C.T;
    C.T = null;
    var n = I.p;
    try {
      I.p = 2, ac(e, t, l, i);
    } finally {
      I.p = n, C.T = a;
    }
  }
  function e0(e, t, l, i) {
    var a = C.T;
    C.T = null;
    var n = I.p;
    try {
      I.p = 8, ac(e, t, l, i);
    } finally {
      I.p = n, C.T = a;
    }
  }
  function ac(e, t, l, i) {
    if (Qa) {
      var a = nc(i);
      if (a === null)
        Br(
          e,
          t,
          i,
          wu,
          l
        ), Lp(e, i);
      else if (l0(
        a,
        e,
        t,
        l,
        i
      ))
        i.stopPropagation();
      else if (Lp(e, i), t & 4 && -1 < t0.indexOf(e)) {
        for (; a !== null; ) {
          var n = na(a);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var u = bl(n.pendingLanes);
                  if (u !== 0) {
                    var d = n;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; u; ) {
                      var x = 1 << 31 - Tt(u);
                      d.entanglements[1] |= x, u &= ~x;
                    }
                    kl(n), (De & 6) === 0 && (ru = _t() + 500, Hn(0));
                  }
                }
                break;
              case 31:
              case 13:
                d = Ri(n, 2), d !== null && Vt(d, n, 2), fu(), ic(n, 2);
            }
          if (n = nc(i), n === null && Br(
            e,
            t,
            i,
            wu,
            l
          ), n === a) break;
          a = n;
        }
        a !== null && i.stopPropagation();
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
  function nc(e) {
    return e = Zu(e), sc(e);
  }
  var wu = null;
  function sc(e) {
    if (wu = null, e = Li(e), e !== null) {
      var t = g(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = p(t), e !== null) return e;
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
        switch (Pn()) {
          case es:
            return 2;
          case ts:
            return 8;
          case ia:
          case ls:
            return 32;
          case en:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var uc = !1, ji = null, Si = null, zi = null, Qn = /* @__PURE__ */ new Map(), Xn = /* @__PURE__ */ new Map(), wi = [], t0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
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
        Qn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xn.delete(t.pointerId);
    }
  }
  function Kn(e, t, l, i, a, n) {
    return e === null || e.nativeEvent !== n ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: i,
      nativeEvent: n,
      targetContainers: [a]
    }, t !== null && (t = na(t), t !== null && _p(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, a !== null && t.indexOf(a) === -1 && t.push(a), e);
  }
  function l0(e, t, l, i, a) {
    switch (t) {
      case "focusin":
        return ji = Kn(
          ji,
          e,
          t,
          l,
          i,
          a
        ), !0;
      case "dragenter":
        return Si = Kn(
          Si,
          e,
          t,
          l,
          i,
          a
        ), !0;
      case "mouseover":
        return zi = Kn(
          zi,
          e,
          t,
          l,
          i,
          a
        ), !0;
      case "pointerover":
        var n = a.pointerId;
        return Qn.set(
          n,
          Kn(
            Qn.get(n) || null,
            e,
            t,
            l,
            i,
            a
          )
        ), !0;
      case "gotpointercapture":
        return n = a.pointerId, Xn.set(
          n,
          Kn(
            Xn.get(n) || null,
            e,
            t,
            l,
            i,
            a
          )
        ), !0;
    }
    return !1;
  }
  function Dp(e) {
    var t = Li(e.target);
    if (t !== null) {
      var l = g(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = p(l), t !== null) {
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
      var l = nc(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var i = new l.constructor(
          l.type,
          l
        );
        Vu = i, l.target.dispatchEvent(i), Vu = null;
      } else
        return t = na(l), t !== null && _p(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Up(e, t, l) {
    Eu(e) && l.delete(t);
  }
  function i0() {
    uc = !1, ji !== null && Eu(ji) && (ji = null), Si !== null && Eu(Si) && (Si = null), zi !== null && Eu(zi) && (zi = null), Qn.forEach(Up), Xn.forEach(Up);
  }
  function Mu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, uc || (uc = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      i0
    )));
  }
  var Nu = null;
  function Hp(e) {
    Nu !== e && (Nu = e, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        Nu === e && (Nu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], i = e[t + 1], a = e[t + 2];
          if (typeof i != "function") {
            if (sc(i || l) === null)
              continue;
            break;
          }
          var n = na(l);
          n !== null && (e.splice(t, 3), t -= 3, Vo(
            n,
            {
              pending: !0,
              data: a,
              method: l.method,
              action: i
            },
            i,
            a
          ));
        }
      }
    ));
  }
  function Xa(e) {
    function t(x) {
      return Mu(x, e);
    }
    ji !== null && Mu(ji, e), Si !== null && Mu(Si, e), zi !== null && Mu(zi, e), Qn.forEach(t), Xn.forEach(t);
    for (var l = 0; l < wi.length; l++) {
      var i = wi[l];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < wi.length && (l = wi[0], l.blockedOn === null); )
      Dp(l), l.blockedOn === null && wi.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (i = 0; i < l.length; i += 3) {
        var a = l[i], n = l[i + 1], u = a[Ht] || null;
        if (typeof n == "function")
          u || Hp(l);
        else if (u) {
          var d = null;
          if (n && n.hasAttribute("formAction")) {
            if (a = n, u = n[Ht] || null)
              d = u.formAction;
            else if (sc(a) !== null) continue;
          } else d = u.action;
          typeof d == "function" ? l[i + 1] = d : (l.splice(i, 3), i -= 3), Hp(l);
        }
      }
  }
  function Rp() {
    function e(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(u) {
            return a = u;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      a !== null && (a(), a = null), i || setTimeout(l, 20);
    }
    function l() {
      if (!i && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, a = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        i = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), a !== null && (a(), a = null);
      };
    }
  }
  function oc(e) {
    this._internalRoot = e;
  }
  Tu.prototype.render = oc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var l = t.current, i = Wt();
    kp(l, i, e, t, null, null);
  }, Tu.prototype.unmount = oc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      kp(e.current, 2, null, e, null, null), fu(), t[aa] = null;
    }
  };
  function Tu(e) {
    this._internalRoot = e;
  }
  Tu.prototype.unstable_scheduleHydration = function(e) {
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
    return e = B(t), e = e !== null ? L(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var a0 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ku = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ku.isDisabled && ku.supportsFiber)
      try {
        $l = ku.inject(
          a0
        ), Nt = ku;
      } catch {
      }
  }
  return Wn.createRoot = function(e, t) {
    if (!f(e)) throw Error(c(299));
    var l = !1, i = "", a = Tf, n = kf, u = Af;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (u = t.onRecoverableError)), t = Np(
      e,
      1,
      !1,
      null,
      null,
      l,
      i,
      null,
      a,
      n,
      u,
      Rp
    ), e[aa] = t.current, Rr(e), new oc(t);
  }, Wn.hydrateRoot = function(e, t, l) {
    if (!f(e)) throw Error(c(299));
    var i = !1, a = "", n = Tf, u = kf, d = Af, x = null;
    return l != null && (l.unstable_strictMode === !0 && (i = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (n = l.onUncaughtError), l.onCaughtError !== void 0 && (u = l.onCaughtError), l.onRecoverableError !== void 0 && (d = l.onRecoverableError), l.formState !== void 0 && (x = l.formState)), t = Np(
      e,
      1,
      !0,
      t,
      l ?? null,
      i,
      a,
      x,
      n,
      u,
      d,
      Rp
    ), t.context = Tp(null), l = t.current, i = Wt(), i = ln(i), a = oi(i), a.callback = null, ri(l, a, i), l = i, t.current.lanes = l, G(t, l), kl(t), e[aa] = t.current, Rr(e), new Tu(t);
  }, Wn.version = "19.3.1", Wn;
}
var Wp;
function x0() {
  if (Wp) return dc.exports;
  Wp = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (h) {
        console.error(h);
      }
  }
  return o(), dc.exports = m0(), dc.exports;
}
var b0 = x0();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y0 = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), sg = (...o) => o.filter((h, y, c) => !!h && h.trim() !== "" && c.indexOf(h) === y).join(" ").trim();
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
    color: o = "currentColor",
    size: h = 24,
    strokeWidth: y = 2,
    absoluteStrokeWidth: c,
    className: f = "",
    children: g,
    iconNode: p,
    ...b
  }, w) => Ce.createElement(
    "svg",
    {
      ref: w,
      ...v0,
      width: h,
      height: h,
      stroke: o,
      strokeWidth: c ? Number(y) * 24 / Number(h) : y,
      className: sg("lucide", f),
      ...b
    },
    [
      ...p.map(([B, L]) => Ce.createElement(B, L)),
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
const dt = (o, h) => {
  const y = Ce.forwardRef(
    ({ className: c, ...f }, g) => Ce.createElement(j0, {
      ref: g,
      iconNode: h,
      className: sg(`lucide-${y0(o)}`, c),
      ...f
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
const N0 = dt("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T0 = dt("Sun", [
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
const k0 = dt("TrendingUp", [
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
]), Wa = (o, h) => {
  var c, f;
  const y = (c = o == null ? void 0 : o.states) == null ? void 0 : c[h];
  return !y || ["unavailable", "unknown"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
};
function A0({ data: o, unit: h }) {
  const y = o.map((L) => ({ t: Date.parse(L.last_changed || L.last_updated || ""), v: Number(L.state) })).filter((L) => Number.isFinite(L.t) && Number.isFinite(L.v));
  if (y.length < 2) return /* @__PURE__ */ s.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let c = Math.min(...y.map((L) => L.v)), f = Math.max(...y.map((L) => L.v));
  c === f && (c -= 1, f += 1);
  const g = y[0].t, p = y[y.length - 1].t, b = (L) => 34 + (L - g) / Math.max(1, p - g) * 462, w = (L) => 162 - (L - c) / (f - c) * 139, B = y.map((L) => `${b(L.t)},${w(L.v)}`).join(" ");
  return /* @__PURE__ */ s.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ s.jsx("defs", { children: /* @__PURE__ */ s.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ s.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((L) => /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("line", { x1: "34", y1: 23 + L * 46.3, x2: "496", y2: 23 + L * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ s.jsx("text", { x: "29", y: 27 + L * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (f - (f - c) * L / 3).toFixed(1) })
    ] }, L)),
    /* @__PURE__ */ s.jsx("polygon", { points: `34,162 ${B} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ s.jsx("polyline", { points: B, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(g).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ s.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(p).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ s.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: h })
  ] }) });
}
function _0({ sensor: o, hass: h, onClose: y }) {
  var q, oe, he, J;
  const [c, f] = _e.useState(24), [g, p] = _e.useState([]), [b, w] = _e.useState(!1), [B, L] = _e.useState(""), z = (q = h == null ? void 0 : h.states) == null ? void 0 : q[o.entityId], D = ((oe = z == null ? void 0 : z.attributes) == null ? void 0 : oe.unit_of_measurement) || "";
  return _e.useEffect(() => {
    let re = !1;
    return (async () => {
      if (p([]), L(""), !o.entityId) {
        L("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(h != null && h.callApi)) {
        L("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      w(!0);
      try {
        const Se = /* @__PURE__ */ new Date(), He = new Date(Se.getTime() - c * 36e5), Xe = "history/period/" + encodeURIComponent(He.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o.entityId) + "&end_time=" + encodeURIComponent(Se.toISOString()) + "&minimal_response&no_attributes", Te = await h.callApi("GET", Xe);
        re || p(Array.isArray(Te == null ? void 0 : Te[0]) ? Te[0] : []);
      } catch (Se) {
        re || L("Historie konnte nicht geladen werden: " + (Se instanceof Error ? Se.message : "HA Recorder prüfen"));
      } finally {
        re || w(!1);
      }
    })(), () => {
      re = !0;
    };
  }, [o.entityId, c, h == null ? void 0 : h.callApi]), /* @__PURE__ */ s.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (re) => {
    re.target === re.currentTarget && y();
  }, children: /* @__PURE__ */ s.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + o.label, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ s.jsx("h3", { children: o.label || ((he = z == null ? void 0 : z.attributes) == null ? void 0 : he.friendly_name) || o.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: y, "aria-label": "Schließen", children: /* @__PURE__ */ s.jsx(Sc, { size: 19 }) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ s.jsx("strong", { children: Wa(h, o.entityId) })
      ] }),
      /* @__PURE__ */ s.jsx(cg, { size: 33 })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx(ug, { size: 14 }),
        " ",
        ((J = z == null ? void 0 : z.attributes) == null ? void 0 : J.friendly_name) || o.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx(rg, { size: 14 }),
        " ",
        z != null && z.last_changed ? new Date(z.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ s.jsxs("strong", { children: [
        /* @__PURE__ */ s.jsx(k0, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ s.jsx("div", { children: [6, 24, 168].map((re) => /* @__PURE__ */ s.jsx("button", { type: "button", className: c === re ? "active" : "", onClick: () => f(re), children: re === 168 ? "7 Tage" : re + " h" }, re)) })
    ] }),
    b ? /* @__PURE__ */ s.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : B ? /* @__PURE__ */ s.jsx("p", { className: "es-sensor-note", children: B }) : /* @__PURE__ */ s.jsx(A0, { data: g, unit: D }),
    /* @__PURE__ */ s.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const C0 = { energie: "Energie", heizung: "Heizung", wasser: "Wasser", gebaeude: "Gebäude", sonstiges: "Info" }, O0 = (o) => o === "energie" ? zc : o === "heizung" ? w0 : o === "wasser" ? z0 : o === "gebaeude" ? dg : fg;
function L0(o) {
  return o && o.startsWith("/") && !o.startsWith("//") && !o.includes("\\") && !/\s/.test(o) ? o : null;
}
function D0({ tile: o, hass: h }) {
  const [y, c] = _e.useState([]), [f, g] = _e.useState("loading"), p = h == null ? void 0 : h.callApi;
  if (_e.useEffect(() => {
    let z = !0;
    const D = o.entityId;
    if (!p || !D) {
      c([]), g("empty");
      return;
    }
    g("loading");
    const q = new Date(Date.now() - (o.hours || 24) * 36e5).toISOString(), oe = "history/period/" + encodeURIComponent(q) + "?filter_entity_id=" + encodeURIComponent(D) + "&minimal_response&no_attributes";
    return p("GET", oe).then((he) => {
      if (!z) return;
      const J = (he[0] || []).map((xe) => Number(xe.state)).filter(Number.isFinite), re = Math.max(1, Math.ceil(J.length / 90));
      c(J.filter((xe, Se) => Se % re === 0 || Se === J.length - 1).slice(0, 100)), g(J.length > 1 ? "ready" : "empty");
    }).catch(() => {
      z && (g("empty"), c([]));
    }), () => {
      z = !1;
    };
  }, [o.entityId, o.hours, p]), f !== "ready" || y.length < 2) return /* @__PURE__ */ s.jsx("div", { className: "es-tile-chart-placeholder", children: f === "loading" ? "Lade Verlauf …" : "Keine Verlaufsdaten" });
  let b = Math.min(...y), w = Math.max(...y);
  b === w && (b -= 1, w += 1);
  const B = y.map((z, D) => [4 + D / (y.length - 1) * 232, 54 - (z - b) / (w - b) * 45]), L = B.map(([z, D]) => z.toFixed(1) + "," + D.toFixed(1)).join(" ");
  return /* @__PURE__ */ s.jsxs("svg", { className: "es-tile-sparkline", viewBox: "0 0 240 60", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ s.jsx("path", { d: "M4 54H236M4 31H236", stroke: "#69899b", strokeOpacity: ".16", strokeDasharray: "3 5" }),
    /* @__PURE__ */ s.jsx("polyline", { points: L, fill: "none", stroke: "#83ddcc", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("circle", { cx: B[B.length - 1][0], cy: B[B.length - 1][1], r: "3.2", fill: "#b5fbe3" })
  ] });
}
function U0({ tile: o, hass: h, onSensor: y }) {
  var z;
  const c = o.kind === "chart" ? ug : o.kind === "link" ? Ip : o.kind === "sensor" ? cg : o.category === "energie" ? og : O0(o.category), f = o.entityId ? Wa(h, o.entityId) : "–", g = f === "–" ? "–" : o.unit ? f.replace(/\s*[^\s\d.,%+-]+$/, "") + " " + o.unit : f, p = o.kind === "link" ? L0(o.path) : null, b = (o.kind === "sensor" || o.kind === "chart") && !!o.entityId, w = "es-glass-tile es-glass-tile-" + (o.size || "small") + " es-glass-tile-" + o.kind, B = /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsxs("div", { className: "es-glass-tile-top", children: [
      /* @__PURE__ */ s.jsx("span", { className: "es-glass-tile-icon", children: /* @__PURE__ */ s.jsx(c, { size: 18 }) }),
      /* @__PURE__ */ s.jsx("span", { className: "es-glass-tile-category", children: C0[o.category || "sonstiges"] }),
      o.kind === "link" && /* @__PURE__ */ s.jsx(Ip, { size: 17, className: "es-glass-tile-link-icon" })
    ] }),
    /* @__PURE__ */ s.jsx("strong", { className: "es-glass-tile-heading", children: o.title }),
    (o.kind === "sensor" || o.kind === "chart") && /* @__PURE__ */ s.jsx("div", { className: "es-glass-tile-reading", children: g }),
    o.kind === "chart" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx(D0, { tile: o, hass: h }),
      /* @__PURE__ */ s.jsxs("div", { className: "es-glass-tile-foot", children: [
        "Letzte ",
        o.hours === 168 ? "7 Tage" : (o.hours || 24) + " Stunden"
      ] })
    ] }),
    o.kind === "group" && /* @__PURE__ */ s.jsxs("div", { className: "es-glass-tile-group", children: [
      (o.entityIds || []).filter(Boolean).map((D) => {
        var q, oe, he, J;
        return /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("span", { children: ((he = (oe = (q = h == null ? void 0 : h.states) == null ? void 0 : q[D]) == null ? void 0 : oe.attributes) == null ? void 0 : he.friendly_name) || ((J = D.split(".").pop()) == null ? void 0 : J.replaceAll("_", " ")) || D }),
          /* @__PURE__ */ s.jsx("b", { children: Wa(h, D) })
        ] }, D);
      }),
      !((z = o.entityIds) != null && z.some(Boolean)) && /* @__PURE__ */ s.jsx("small", { children: "Sensoren im Editor auswählen" })
    ] }),
    o.kind === "text" && /* @__PURE__ */ s.jsx("p", { className: "es-glass-tile-description", children: o.text || "Freier Infotext" }),
    o.kind === "link" && /* @__PURE__ */ s.jsx("p", { className: "es-glass-tile-description", children: o.text || "Dashboard öffnen" })
  ] }), L = { "--es-tile-accent": o.color || "#89cabc" };
  return p ? /* @__PURE__ */ s.jsx("a", { className: w + " es-glass-tile-action", href: p, style: L, children: B }) : b ? /* @__PURE__ */ s.jsx(
    "button",
    {
      type: "button",
      className: w + " es-glass-tile-action",
      style: L,
      onClick: () => y({ entityId: o.entityId, label: o.title, display: o.kind === "chart" ? "chart" : "value" }),
      children: B
    }
  ) : /* @__PURE__ */ s.jsx("div", { className: w, style: L, children: B });
}
function H0({ plant: o, hass: h, onSensor: y }) {
  const c = o.bottomPanel, f = ((c == null ? void 0 : c.tiles) || []).filter((g) => g.enabled !== !1);
  return f.length ? /* @__PURE__ */ s.jsxs("section", { className: "es-bottom-panel", "aria-label": (c == null ? void 0 : c.heading) || "Zusatzinformationen", children: [
    (c == null ? void 0 : c.showHeading) !== !1 && /* @__PURE__ */ s.jsxs("div", { className: "es-bottom-panel-head", children: [
      /* @__PURE__ */ s.jsx("span", { children: (c == null ? void 0 : c.heading) || "Auf einen Blick" }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        f.length,
        " Kacheln"
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "es-bottom-tile-grid", children: f.map((g) => /* @__PURE__ */ s.jsx(U0, { tile: g, hass: h, onSensor: y }, g.id)) })
  ] }) : null;
}
const Mi = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, Ja = (o, h, y) => o + (h - o) * y, Au = (o, h) => {
  const y = { x: Ja(Mi.tl.x, Mi.tr.x, o), y: Ja(Mi.tl.y, Mi.tr.y, o) }, c = { x: Ja(Mi.bl.x, Mi.br.x, o), y: Ja(Mi.bl.y, Mi.br.y, o) };
  return { x: Ja(y.x, c.x, h), y: Ja(y.y, c.y, h) };
}, Fp = (o) => o.map((h) => h.x.toFixed(2) + "," + h.y.toFixed(2)).join(" "), Pp = (o) => Math.max(0, Math.min(1, o));
function ml({ x: o, y: h, w: y = 20, h: c = 28, side: f = !1, lit: g = !0 }) {
  const p = f ? [[o, h], [o + y, h - 8], [o + y, h + c - 8], [o, h + c]] : [[o, h], [o + y, h + 5], [o + y, h + c + 5], [o, h + c]];
  return /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("polygon", { points: p.map((b) => b.join(",")).join(" "), fill: g ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("polygon", { points: p.map((b) => b.join(",")).join(" "), fill: "#f3bd75", opacity: g ? ".15" : "0" }),
    f ? /* @__PURE__ */ s.jsx("path", { d: `M${o + y / 2} ${h - 4}v${c}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ s.jsx("path", { d: `M${o + y / 2} ${h + 2}v${c}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("path", { d: f ? `M${o + 2} ${h + c - 2}l${y - 4} -7` : `M${o + 2} ${h + c - 2}l${y - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function R0({ a: o }) {
  const h = o.cols || 4, y = o.rows || 2, c = Pp(o.x / 100) * 0.7 + 0.08, f = Pp(o.y / 100) * 0.55 + 0.09, g = Math.min(h * 0.044, 0.96 - c), p = Math.min(y * 0.1, 0.97 - f), b = (B, L, z, D) => [Au(B, L), Au(B + z, L), Au(B + z, L + D), Au(B, L + D)], w = b(c, f, g, p);
  return /* @__PURE__ */ s.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ s.jsx("polygon", { points: Fp(w), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: h * y }, (B, L) => {
      const z = L % h, D = Math.floor(L / h), q = b(c + z * g / h, f + D * p / y, g / h, p / y);
      return /* @__PURE__ */ s.jsx("polygon", { points: Fp(q), fill: (D + z) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, L);
    }),
    /* @__PURE__ */ s.jsx("path", { d: `M${w[0].x} ${w[0].y}L${w[1].x} ${w[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function B0({ device: o }) {
  const y = (o.houseAddons || []).filter((D) => D.enabled !== !1).filter((D) => D.kind === "pv"), c = "es-house-" + o.id.replace(/[^\w-]/g, ""), [f, g] = _e.useState(() => (/* @__PURE__ */ new Date()).getHours());
  _e.useEffect(() => {
    const D = window.setInterval(() => g((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(D);
  }, []);
  const p = o.houseImages, b = (p == null ? void 0 : p.mode) || "auto", w = (p == null ? void 0 : p.nightFrom) ?? 19, B = (p == null ? void 0 : p.dayFrom) ?? 7, L = w > B ? f >= w || f < B : f >= w && f < B, z = b === "day" ? (p == null ? void 0 : p.day) || (p == null ? void 0 : p.night) : b === "night" || L ? (p == null ? void 0 : p.night) || (p == null ? void 0 : p.day) : (p == null ? void 0 : p.day) || (p == null ? void 0 : p.night);
  return z ? /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ s.jsxs("defs", { children: [
      /* @__PURE__ */ s.jsx("filter", { id: c + "-edgeblur", x: "-40", y: "-40", width: "560", height: "360", filterUnits: "userSpaceOnUse", children: /* @__PURE__ */ s.jsx("feGaussianBlur", { stdDeviation: "13" }) }),
      /* @__PURE__ */ s.jsx("mask", { id: c + "-mask", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "480", height: "280", children: /* @__PURE__ */ s.jsx("rect", { x: "17", y: "16", width: "446", height: "248", rx: "26", fill: "#ffffff", filter: "url(#" + c + "-edgeblur)" }) })
    ] }),
    /* @__PURE__ */ s.jsx("image", { href: z, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + c + "-mask)" })
  ] }) : /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 370 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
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
    Array.from({ length: 10 }, (D, q) => /* @__PURE__ */ s.jsx("path", { d: `M36 ${142 + q * 5.7}L245 ${194 + q * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, q)),
    Array.from({ length: 8 }, (D, q) => /* @__PURE__ */ s.jsx("path", { d: `M245 ${191 + q * 7.1}L348 ${147 + q * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, q)),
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
    y.map((D) => /* @__PURE__ */ s.jsx(R0, { a: D }, D.id)),
    /* @__PURE__ */ s.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ s.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function pg({ type: o }) {
  return /* @__PURE__ */ s.jsx("g", { transform: "translate(0,-2)", children: /* @__PURE__ */ s.jsx(G0, { type: o }) });
}
function G0({ type: o }) {
  const h = "#b58068", y = "#8ba4b5", c = "#5c7484", f = /* @__PURE__ */ s.jsx(s.Fragment, { children: /* @__PURE__ */ s.jsx("ellipse", { cx: "71", cy: "107", rx: "44", ry: "7", fill: "#050d15", opacity: ".32" }) }), g = (p, b, w = !1) => /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: w ? "M38 31L60 18H107L86 31Z" : "M30 43L53 30H111L88 43Z", fill: "#a0b1b8", stroke: "#d2dcd9", strokeWidth: "1.1" }),
    /* @__PURE__ */ s.jsx("path", { d: w ? "M86 31L107 18V89L86 102Z" : "M88 43L111 30V93L88 106Z", fill: "#263a4a", stroke: "#637d8b", strokeWidth: "1.3" }),
    /* @__PURE__ */ s.jsx("path", { d: w ? "M38 31H86V102H38Z" : "M30 43H88V106H30Z", fill: p, stroke: y, strokeWidth: "1.6" }),
    /* @__PURE__ */ s.jsx("path", { d: w ? "M38 31V102H43V37L86 37V31Z" : "M30 43V106H35V49L88 49V43Z", fill: "#ffffff", opacity: ".075" }),
    /* @__PURE__ */ s.jsx("path", { d: w ? "M81 32H86V101H81Z" : "M83 44H88V105H83Z", fill: "#0b1d2b", opacity: ".21" }),
    /* @__PURE__ */ s.jsx("path", { d: w ? "M42 37H82" : "M35 48H83", stroke: "#e8f1e8", opacity: ".38", strokeWidth: "1.6" }),
    /* @__PURE__ */ s.jsx("path", { d: w ? "M38 102H86L107 89" : "M30 106H88L111 93", fill: "none", stroke: "#121e2a", strokeWidth: "2", opacity: ".57" }),
    b
  ] });
  if (o === "stromnetz") return /* @__PURE__ */ s.jsxs("g", { children: [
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
    [37, 52, 93, 108].map((p, b) => /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: `M${p} ${b % 2 === 0 ? 36 : 55}v-9`, fill: "none", stroke: "#839baa", strokeWidth: "3", strokeLinecap: "round" }),
      /* @__PURE__ */ s.jsx("ellipse", { cx: p, cy: b % 2 === 0 ? 26 : 45, rx: "4", ry: "2.5", fill: "#d0dbd9", stroke: "#91aaa9", strokeWidth: ".8" }),
      /* @__PURE__ */ s.jsx("path", { d: `M${p} ${b % 2 === 0 ? 26 : 45}v-6`, stroke: "#b9d1d1", strokeWidth: "2" })
    ] }, b)),
    /* @__PURE__ */ s.jsx("path", { d: "M8 28Q23 27 37 26M108 26Q123 28 138 23M4 48Q18 47 28 45M117 45Q127 44 140 43", fill: "none", stroke: "#7696a5", strokeWidth: "1.5", opacity: ".8" }),
    /* @__PURE__ */ s.jsx("path", { d: "M71 42L84 67M84 42L69 67", stroke: "#cad6d8", strokeWidth: "2", opacity: ".54" })
  ] });
  if (o === "pv_anlage" || o === "solarthermie") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M36 94V75M105 85V68M69 94V81", stroke: c, strokeWidth: "4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M22 62L90 32L119 62L51 94Z", fill: "#162a3b", stroke: "#91b4ca", strokeWidth: "2.2" }),
    /* @__PURE__ */ s.jsx("path", { d: "M25 61L90 34L116 62L51 90Z", fill: o === "solarthermie" ? "#386977" : "#24475e" }),
    /* @__PURE__ */ s.jsx("path", { d: "M47 52L74 79M69 43L96 71M91 35L114 61M31 70L100 41M41 83L110 52", stroke: "#a0bed1", strokeWidth: "1", opacity: ".85" }),
    /* @__PURE__ */ s.jsx("path", { d: "M27 61L89 36", stroke: "#c3d5d9", strokeWidth: "1.3" })
  ] });
  if (o === "windkraftanlage") return /* @__PURE__ */ s.jsxs("g", { children: [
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
  if (o === "wasserkraftanlage") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M16 79L54 61L111 85L72 104Z", fill: "#275b76", stroke: "#6c9aaf" }),
    /* @__PURE__ */ s.jsx("path", { d: "M29 51L53 40L70 48L47 62Z", fill: "#93a7ae" }),
    /* @__PURE__ */ s.jsx("path", { d: "M29 51L47 62V88L29 78Z", fill: "#466479", stroke: "#a3b8c2" }),
    /* @__PURE__ */ s.jsx("path", { d: "M47 62L70 48V74L47 88Z", fill: "#253e52", stroke: "#768c9e" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "87", cy: "69", r: "22", fill: "#3c596a", stroke: "#acbdc4", strokeWidth: "3" }),
    Array.from({ length: 8 }, (p, b) => /* @__PURE__ */ s.jsx("path", { d: "M87 61L93 44L101 50L92 68Z", fill: "#a2c2cb", stroke: "#446679", strokeWidth: ".8", transform: `rotate(${b * 45} 87 69)` }, b)),
    /* @__PURE__ */ s.jsx("circle", { cx: "87", cy: "69", r: "7", fill: "#d2e0e0" }),
    /* @__PURE__ */ s.jsx("path", { d: "M25 92Q68 77 119 95", stroke: "#4ab7d0", strokeWidth: "2", fill: "none", opacity: ".55" })
  ] });
  if (o === "wassertank") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M32 36Q32 29 72 29Q111 29 111 36V88Q111 103 72 104Q32 104 32 88Z", fill: "#345b6c", stroke: "#a3bbc4", strokeWidth: "1.8" }),
    /* @__PURE__ */ s.jsx("path", { d: "M37 40Q72 53 106 40V86Q103 99 72 100Q40 100 37 86Z", fill: "#568b96", opacity: ".35" }),
    /* @__PURE__ */ s.jsx("path", { d: "M37 68Q72 79 106 68V88Q103 99 72 100Q40 99 37 88Z", fill: "#2c90aa", fillOpacity: ".65" }),
    /* @__PURE__ */ s.jsx("path", { d: "M37 68Q72 80 106 68", fill: "none", stroke: "#9cdef0", strokeWidth: "1.7" }),
    [49, 61, 73, 86].map((p) => /* @__PURE__ */ s.jsx("path", { d: `M34 ${p}Q72 ${p + 13} 109 ${p}`, fill: "none", stroke: "#afc7c9", strokeOpacity: ".36", strokeWidth: "1.8" }, p)),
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
  if (o === "waermepumpe") return g("#7d949e", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "36", y: "49", width: "45", height: "49", rx: "3", fill: "#354d5e", stroke: "#a1bbc4", strokeWidth: "2" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "58", cy: "72", r: "19", fill: "#172f40", stroke: "#a4bdc4", strokeWidth: "2.5" }),
    Array.from({ length: 5 }, (p, b) => /* @__PURE__ */ s.jsx("path", { d: "M58 67Q66 49 73 60L60 75Z", fill: "#91afbb", transform: `rotate(${b * 72} 58 72)` }, b)),
    /* @__PURE__ */ s.jsx("circle", { cx: "58", cy: "72", r: "4", fill: "#d2e1e3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M94 61L103 57M94 67L103 63M94 73L103 69", stroke: "#718e9d" })
  ] }));
  if (o === "batteriespeicher") return g("#536b79", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "39", y: "51", width: "39", height: "43", rx: "4", fill: "#243f4e", stroke: "#8aa7b0", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 79V64H72V79Z", fill: "#68b49f", fillOpacity: ".22", stroke: "#79cbbb" }),
    /* @__PURE__ */ s.jsx("path", { d: "M49 73H65M59 68L65 73L59 78", stroke: "#9ee6bf", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "79", cy: "95", r: "3", fill: "#8cdbc0" })
  ] }), !0);
  if (o === "wechselrichter") return g("#647f89", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "38", y: "51", width: "42", height: "30", rx: "3", fill: "#1e3949", stroke: "#8da9b3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M42 70C49 56 56 80 63 68S75 62 77 66", fill: "none", stroke: "#78d8bf", strokeWidth: "2.6" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "54", cy: "91", r: "3", fill: "#83d3b3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M68 90H78", stroke: "#b0c5ca" })
  ] }));
  if (o === "stromzaehler") return g("#6a8191", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "41", y: "48", width: "36", height: "43", rx: "3", fill: "#253c4c", stroke: "#a2b9c3" }),
    /* @__PURE__ */ s.jsx("rect", { x: "45", y: "54", width: "28", height: "16", rx: "2", fill: "#85b5b4", opacity: ".8" }),
    /* @__PURE__ */ s.jsx("text", { x: "59", y: "65", fontSize: "8", textAnchor: "middle", fill: "#142e3a", fontWeight: "700", children: "kWh" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "49", cy: "82", r: "3", fill: "#9ad7c0" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "69", cy: "82", r: "3", fill: "#a2b7c8" })
  ] }));
  if (o === "wallbox") return /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M48 33L61 24L91 24L79 33Z", fill: "#91a8b1" }),
    /* @__PURE__ */ s.jsx("path", { d: "M79 33L91 24V91L79 100Z", fill: "#263f51" }),
    /* @__PURE__ */ s.jsx("rect", { x: "48", y: "33", width: "31", height: "67", rx: "5", fill: "#54707e", stroke: "#9ebbc3", strokeWidth: "1.4" }),
    /* @__PURE__ */ s.jsx("rect", { x: "54", y: "43", width: "19", height: "25", rx: "4", fill: "#263d4c" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "64", cy: "53", r: "7", fill: "#76c4aa", opacity: ".85" }),
    /* @__PURE__ */ s.jsx("path", { d: "M81 63Q103 61 95 92L103 96", stroke: "#25343c", strokeWidth: "4", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M60 81H68", stroke: "#cee1d6", strokeWidth: "2" })
  ] });
  if (o === "verbraucher") return g("#516c7d", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "38", y: "53", width: "41", height: "31", rx: "3", fill: "#2e4657", stroke: "#9fbdc4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 74L53 62L62 71L71 59", stroke: "#f3c58b", strokeWidth: "2.5", fill: "none" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 90H75", stroke: "#c3d4d7", opacity: ".6" })
  ] }));
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(o)) {
    const p = o === "pelletheizung" ? "#eac07e" : o === "holzvergaser" ? "#efa46e" : o === "gasheizung" ? "#89cde4" : "#e7b37b";
    return g("#566e7b", /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("rect", { x: "36", y: "53", width: "36", height: "43", rx: "3", fill: "#25394b", stroke: "#9eb4bd", strokeWidth: "1.4" }),
      /* @__PURE__ */ s.jsx("path", { d: "M54 91Q36 78 52 62Q49 75 60 72Q73 83 54 91Z", fill: p }),
      /* @__PURE__ */ s.jsx("path", { d: "M74 60H85M74 68H85M74 76H85", stroke: "#8ca4b0", strokeWidth: "2" }),
      /* @__PURE__ */ s.jsx("circle", { cx: "80", cy: "92", r: "3", fill: "#83cfae" }),
      o === "pelletheizung" && /* @__PURE__ */ s.jsx("path", { d: "M92 26V9H102V31", stroke: "#7c909c", strokeWidth: "4", fill: "none" })
    ] }));
  }
  return o === "heizstab" ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M42 69L64 56L94 72L72 84Z", fill: "#516879" }),
    /* @__PURE__ */ s.jsx("path", { d: "M48 56V88M61 49V81M74 54V87", stroke: "#b2c9ca", strokeWidth: "6", strokeLinecap: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M45 58L57 49L79 60L67 70Z", fill: "#dbb58a", stroke: "#e5cda9" }),
    /* @__PURE__ */ s.jsx("path", { d: "M48 77L71 89", stroke: "#ebbf8a", strokeWidth: "3" })
  ] }) : o === "pumpe" ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M24 64H52V79H24M89 64H116V79H89", fill: "#668ba0", stroke: "#a9c1cb", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("path", { d: "M46 63L56 52H82L93 63V83L81 96H55L46 83Z", fill: "#3f6977", stroke: "#a5bec7", strokeWidth: "1.8" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "67", cy: "74", r: "23", fill: "#254353", stroke: "#90b5c5", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "67", cy: "74", r: "16", fill: "#416d7b" }),
    /* @__PURE__ */ s.jsx("path", { d: "M61 64L79 74L61 84Z", fill: "#d3e2e3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M53 54L62 46H81L75 53", fill: "#a2bac5", stroke: "#d5ddde" })
  ] }) : ["mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(o) ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M17 72H116", stroke: "#607f90", strokeWidth: "13" }),
    /* @__PURE__ */ s.jsx("path", { d: "M17 69H116", stroke: "#b1c6cd", strokeWidth: "4", opacity: ".8" }),
    o === "t_stueck" ? /* @__PURE__ */ s.jsx("path", { d: "M67 70V39", stroke: "#94afbb", strokeWidth: "13" }) : o === "waermemengenzaehler" ? /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M49 61L63 47H93L79 61V91L49 91Z", fill: "#486577", stroke: "#a2bbc3" }),
      /* @__PURE__ */ s.jsx("rect", { x: "55", y: "63", width: "18", height: "13", rx: "2", fill: "#7cc6bc" }),
      /* @__PURE__ */ s.jsx("text", { x: "64", y: "73", fontSize: "6", textAnchor: "middle", fill: "#173340", children: "m³" })
    ] }) : /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M49 60L67 47L85 60V83L67 97L49 83Z", fill: "#526f7b", stroke: "#a9c2c7", strokeWidth: "2" }),
      /* @__PURE__ */ s.jsx("path", { d: o === "mischventil" ? "M59 62L76 81M76 62L59 81" : "M58 72H77", stroke: "#d7e2e1", strokeWidth: "4" }),
      /* @__PURE__ */ s.jsx("path", { d: "M67 49V31", stroke: "#9bb6c0", strokeWidth: "6" }),
      /* @__PURE__ */ s.jsx("path", { d: "M52 31H82", stroke: "#b3cbd0", strokeWidth: "5", strokeLinecap: "round" })
    ] })
  ] }) : o === "waermetauscher" ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M34 56L57 42H107L84 56Z", fill: "#9bb0b8" }),
    /* @__PURE__ */ s.jsx("path", { d: "M84 56L107 42V93L84 105Z", fill: "#29465a" }),
    Array.from({ length: 7 }, (p, b) => /* @__PURE__ */ s.jsx("path", { d: `M${35 + b * 7} 58v45l5 -3V55`, fill: "#537b8c", stroke: "#c4d0d1", strokeWidth: "1.4" }, b)),
    /* @__PURE__ */ s.jsx("path", { d: "M16 71H36M97 86H122", stroke: "#e9a381", strokeWidth: "5" })
  ] }) : o === "heizkreis" ? /* @__PURE__ */ s.jsxs("g", { children: [
    f,
    /* @__PURE__ */ s.jsx("path", { d: "M27 71L72 49L112 70L68 94Z", fill: "#3b596c", stroke: "#8ca7b4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M36 68L72 53L104 70L68 87Z", fill: "none", stroke: "#e9a17f", strokeWidth: "3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M37 68L69 80L90 71L60 60L47 64L77 75", stroke: "#f1c098", fill: "none", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "32", cy: "68", r: "4", fill: "#e69a72" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "105", cy: "71", r: "4", fill: "#77bce7" })
  ] }) : o === "temperatursensor" || o === "messwertanzeige" || o === "statusanzeige" || o === "diagramm" || o === "textfeld" ? g("#4c6676", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "38", y: "51", width: "41", height: "37", rx: "5", fill: "#233d4d", stroke: "#a3bcc3" }),
    o === "diagramm" ? /* @__PURE__ */ s.jsx("path", { d: "M44 76L50 71L57 78L66 59L74 65", stroke: "#7ed8be", strokeWidth: "2.6", fill: "none" }) : o === "textfeld" ? /* @__PURE__ */ s.jsx("path", { d: "M45 60H72M45 67H65M45 74H70", stroke: "#c9d6d8", strokeWidth: "2.4" }) : o === "statusanzeige" ? /* @__PURE__ */ s.jsx("circle", { cx: "58", cy: "68", r: "8", fill: "#7acdab" }) : o === "temperatursensor" ? /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("path", { d: "M57 58V75", stroke: "#dbad8c", strokeWidth: "6", strokeLinecap: "round" }),
      /* @__PURE__ */ s.jsx("circle", { cx: "57", cy: "77", r: "6", fill: "#eca276" })
    ] }) : /* @__PURE__ */ s.jsx("text", { x: "58", y: "76", fontSize: "13", textAnchor: "middle", fill: "#9be5ca", fontWeight: "700", children: "42" })
  ] })) : g("#556d7b", /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("circle", { cx: "59", cy: "73", r: "17", fill: "#2f5468", stroke: "#a4c4ca" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "59", cy: "73", r: "6", fill: h })
  ] }));
}
function Cu({ device: o }) {
  const { width: h, height: y, type: c } = o;
  return c === "wohnhaus" ? /* @__PURE__ */ s.jsx(B0, { device: o }) : c === "gebaude" ? /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("rect", { x: "2", y: "2", width: h - 4, height: y - 4, rx: "13", fill: "#294158", fillOpacity: ".08", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
    /* @__PURE__ */ s.jsx("text", { x: "24", y: "38", fontSize: "16", fontWeight: "700", fill: "#dce8f2", children: o.name }),
    /* @__PURE__ */ s.jsx("text", { x: "24", y: "58", fontSize: "11", fill: "#a2b9c9", children: "Gruppe · Container" })
  ] }) : c === "schichtspeicher" || c === "warmwasserspeicher" ? null : /* @__PURE__ */ s.jsx(pg, { type: c });
}
function gg({ width: o, height: h, style: y = "free" }) {
  if (y === "free") return null;
  if (y === "frame") return /* @__PURE__ */ s.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ s.jsx("rect", { x: "1", y: "1", width: o - 2, height: h - 2, rx: "15", fill: "#192839", fillOpacity: ".87", stroke: "#718a9f", strokeOpacity: ".6", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "6", y: "6", width: o - 12, height: h - 12, rx: "11", fill: "none", stroke: "#d7eff3", strokeOpacity: ".065" }),
    /* @__PURE__ */ s.jsx("path", { d: `M18 7H${Math.max(18, o - 19)}`, stroke: "#bce0e7", strokeOpacity: ".2", strokeWidth: "1.2", strokeLinecap: "round" })
  ] });
  const c = Math.max(48, h - 21), f = 10, g = Math.max(35, o - 10), p = o / 2, b = Math.max(11, Math.min(23, o * 0.15));
  return /* @__PURE__ */ s.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: p, cy: c + b * 0.45, rx: o * 0.43, ry: b * 0.72, fill: "#07101b", opacity: ".3" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${f} ${c}L${p} ${c - b * 0.66}L${g} ${c}L${p} ${c + b * 0.62}Z`, fill: "#294458", stroke: "#688799", strokeWidth: "1.3" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${f} ${c}L${p} ${c + b * 0.62}L${p} ${c + b * 0.94}L${f} ${c + b * 0.31}Z`, fill: "#203443", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${p} ${c + b * 0.62}L${g} ${c}L${g} ${c + b * 0.31}L${p} ${c + b * 0.94}Z`, fill: "#172c3c", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ s.jsx("path", { d: `M${f + 8} ${c - 2}L${p} ${c - b * 0.66 + 7}L${g - 8} ${c - 2}`, stroke: "#87c3c0", strokeOpacity: ".3", strokeWidth: "1.2", fill: "none" })
  ] });
}
function Y0({ addon: o }) {
  const h = "#8fa9b3", y = "#253b4c", c = "#637d89", f = "#91adaf";
  return o.kind === "grid" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ s.jsx("path", { d: "M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12", fill: "none", stroke: "#90a5b5", strokeWidth: "2.2", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13", stroke: "#9bb6c0", strokeWidth: "1.5", fill: "none" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "0", cy: "-29", r: "2", fill: "#a2c9c4" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-11 19H11", stroke: "#bdd0cd", strokeOpacity: ".45", strokeWidth: "2" })
  ] }) : o.kind === "wallbox" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "12", rx: "14", ry: "4", fill: "#080d18", fillOpacity: ".42" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-8 -22L7 -22L11 -17V11L-8 9Z", fill: y, stroke: h, strokeWidth: "1.7", strokeLinejoin: "round" }),
    /* @__PURE__ */ s.jsx("path", { d: "M7 -22L11 -17V11L7 9Z", fill: c }),
    /* @__PURE__ */ s.jsx("rect", { x: "-5", y: "-17", width: "11", height: "13", rx: "3", fill: "#344e59", stroke: "#718a91", strokeWidth: ".7" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "0", cy: "-11", r: "3", fill: "#77d3b3" }),
    /* @__PURE__ */ s.jsx("path", { d: "M10 -4Q21 2 14 12", fill: "none", stroke: "#263b46", strokeWidth: "2.3", strokeLinecap: "round" })
  ] }) : o.kind === "klima" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "14", rx: "24", ry: "5", fill: "#080d18", opacity: ".34" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-23 -17L-15 -22L22 -22L14 -17Z", fill: f }),
    /* @__PURE__ */ s.jsx("path", { d: "M14 -17L22 -22V13L14 17Z", fill: "#4d6671" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-23", y: "-17", width: "37", height: "34", rx: "3", fill: c, stroke: "#b1c2c4", strokeWidth: "1.4" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "-4", cy: "0", r: "14", fill: "#263e4d", stroke: "#96a9b0", strokeWidth: "2.7" }),
    Array.from({ length: 5 }, (g, p) => /* @__PURE__ */ s.jsx("path", { d: "M-4 -1Q3 -15 5 -6L-2 2Z", fill: "#8ca7b1", transform: `rotate(${p * 72} -4 0)` }, p)),
    /* @__PURE__ */ s.jsx("circle", { cx: "-4", cy: "0", r: "3", fill: "#c6d8d8" })
  ] }) : o.kind === "batterie" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "19", rx: "17", ry: "5", fill: "#080d18", opacity: ".37" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-14 -24L-7 -29H15L9 -24Z", fill: "#6c8c96" }),
    /* @__PURE__ */ s.jsx("path", { d: "M9 -24L15 -29V17L9 20Z", fill: "#3c5968" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-14", y: "-24", width: "23", height: "44", rx: "3", fill: "#405e6a", stroke: "#9db2b6", strokeWidth: "1.5" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-8", y: "-16", width: "11", height: "23", rx: "2", fill: "#182c3a", stroke: "#648f93" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-5", y: "-12", width: "5", height: "13", rx: "1", fill: "#77c5a6" })
  ] }) : o.kind === "speicher" ? /* @__PURE__ */ s.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "18", rx: "15", ry: "5", fill: "#080d18", opacity: ".36" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-14", y: "-24", width: "28", height: "42", rx: "9", fill: "#667d87", stroke: "#a9c1c5", strokeWidth: "1.8" }),
    /* @__PURE__ */ s.jsx("rect", { x: "-10", y: "-21", width: "20", height: "37", rx: "7", fill: "#966954", opacity: ".8" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: "0", cy: "-23", rx: "13", ry: "4", fill: "#8ba5ae", stroke: "#b4c6c7", strokeWidth: ".7" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-10 -2H10", stroke: "#e0b398", strokeOpacity: ".5", strokeWidth: "1.5" })
  ] }) : /* @__PURE__ */ s.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ s.jsx("path", { d: "M-14 -19L14 -19L21 8L-7 8Z", fill: "#284c66", stroke: "#83a6bb", strokeWidth: "1.4" }),
    Array.from({ length: 3 }, (g, p) => /* @__PURE__ */ s.jsx("path", { d: `M${-6 + p * 8} -18L${1 + p * 8} 7`, stroke: "#7194a6", strokeWidth: ".65" }, p))
  ] });
}
const V0 = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], Z0 = ["Schichtspeicher", "Warmwasserspeicher", "Wassertank", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], q0 = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], Q0 = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], X0 = (o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), Kl = [
  ["heat", V0],
  ["hydraulic", Z0],
  ["electric", q0],
  ["general", Q0]
].flatMap(([o, h]) => h.map((y) => ({
  id: y === "Gruppe" ? "gebaude" : X0(y),
  label: y,
  kind: o,
  inPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0,
  outPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0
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
function K0(o) {
  if (!o || typeof o != "object") throw Error("Ungültiges Objekt");
  const h = o;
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
function J0(o) {
  if (o === "wohnhaus") return [
    { id: "grid", label: "Hausstrom", medium: "electric", role: "neutral", side: "left", height: 52 },
    { id: "pv", label: "PV / Einspeisung", medium: "electric", role: "neutral", side: "top", height: 58 },
    { id: "wallbox", label: "Wallbox", medium: "electric", role: "neutral", side: "right", height: 73 },
    { id: "heat", label: "Heizkreis", medium: "thermal", role: "neutral", side: "bottom", height: 42 }
  ];
  const h = Kl.find((f) => f.id === o);
  if (!h) return [];
  const y = h.kind === "electric", c = h.kind === "heat" || h.kind === "hydraulic";
  return y ? [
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
function xg(o, h = 120, y = 100, c) {
  const f = Kl.find((B) => B.id === o);
  if (!f) throw Error("Unbekannter Komponententyp");
  const g = o === "schichtspeicher" || o === "warmwasserspeicher", p = o === "wassertank", b = o === "gebaude", w = o === "wohnhaus";
  return {
    id: wc(),
    type: o,
    name: c || f.label,
    x: h,
    y,
    width: w ? 700 : b ? 360 : g ? 118 : p ? 144 : o === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 106 : 140,
    height: w ? 475 : b ? 290 : g ? 190 : p ? 152 : o === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 77 : 130,
    ports: J0(o),
    temperatures: g ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    visualStyle: "free",
    visualOpacity: 1,
    visualShadow: !0,
    sensorScale: 1,
    houseAddons: w ? [] : void 0,
    houseImages: w ? { mode: "auto", nightFrom: 19, dayFrom: 7 } : void 0,
    volumeLiters: g ? 1e3 : p ? 3e3 : void 0
  };
}
function Ou(o, h, y) {
  var c;
  return (c = o.devices.find((f) => f.id === h)) == null ? void 0 : c.ports.find((f) => f.id === y);
}
function la(o, h) {
  const y = Math.max(0, Math.min(100, h.height)) / 100;
  return h.x !== void 0 && h.y !== void 0 ? { x: o.x + o.width * h.x / 100, y: o.y + o.height * h.y / 100 } : h.side === "top" ? { x: o.x + o.width * y, y: o.y } : h.side === "bottom" ? { x: o.x + o.width * y, y: o.y + o.height } : { x: o.x + (h.side === "left" ? 0 : o.width), y: o.y + o.height * y };
}
function bg(o, h) {
  return o.medium !== h.medium ? !1 : o.medium === "thermal" ? o.role === "neutral" || h.role === "neutral" ? !0 : o.role === h.role : !0;
}
function eg(o, h, y, c, f) {
  if (h === c) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const g = Ou(o, h, y), p = Ou(o, c, f);
  if (!g || !p || !bg(g, p)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const b = o.devices.find((D) => D.id === h), w = o.devices.find((D) => D.id === c), B = la(b, g), L = la(w, p), z = (B.x + L.x) / 2;
  return {
    id: wc(),
    fromId: h,
    fromPort: y,
    toId: c,
    toPort: f,
    medium: g.medium,
    role: g.medium === "electric" ? "neutral" : g.role === "neutral" ? p.role : g.role,
    width: 4,
    waypoints: [{ x: z, y: B.y }, { x: z, y: L.y }],
    sensors: []
  };
}
function W0(o) {
  return { ...o, sensors: [...o.sensors, { id: wc(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function I0(o) {
  const h = o.devices.map((f) => {
    var p;
    const g = xg(f.type, f.x, f.y, f.name);
    return g.id = f.id, g.entityId = (p = f.bindings) == null ? void 0 : p.primary, f.id === "central" && (g.volumeLiters = 1500), (f.id === "house" || f.id === "eduard") && (g.volumeLiters = 1e3), g;
  }), y = { schema: 2, name: o.name, devices: h, lines: [] }, c = (f) => h.find((g) => g.id === f);
  for (const f of o.pipes) {
    const g = c(f.source), p = c(f.target);
    if (!g || !p) continue;
    const b = f.kind === "electric" ? "electric" : "thermal", w = g.ports.find((z) => z.medium === b && z.role !== "return" && z.side === "right") || g.ports.find((z) => z.medium === b && z.role !== "return") || g.ports[0], B = p.ports.find((z) => z.medium === b && z.role === (w == null ? void 0 : w.role) && z.side === "left") || p.ports.find((z) => z.medium === b && z.role === (w == null ? void 0 : w.role)) || p.ports.find((z) => z.medium === b) || p.ports[0];
    if (!w || !B) continue;
    const L = {
      id: f.id,
      fromId: g.id,
      fromPort: w.id,
      toId: p.id,
      toPort: B.id,
      medium: b,
      role: b === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    y.lines.push(L);
  }
  return y;
}
const yc = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, We = (o) => typeof o == "number" && Number.isFinite(o);
function $n(o) {
  if (!o || typeof o != "object") throw Error("Ungültige Anlagenkonfiguration");
  const h = o;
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
      for (const w of f.houseAddons) {
        if (!w || typeof w.id != "string" || b.has(w.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(w.kind) || typeof w.label != "string" || !We(w.x) || !We(w.y) || w.x < 0 || w.x > 100 || w.y < 0 || w.y > 100 || w.cols !== void 0 && (!Number.isInteger(w.cols) || w.cols < 1 || w.cols > 12) || w.rows !== void 0 && (!Number.isInteger(w.rows) || w.rows < 1 || w.rows > 8) || w.entityId !== void 0 && typeof w.entityId != "string" || w.enabled !== void 0 && typeof w.enabled != "boolean" || w.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(w.display) || w.size !== void 0 && (!We(w.size) || w.size < 0.5 || w.size > 3) || w.visualStyle !== void 0 && !["free", "platform", "frame"].includes(w.visualStyle) || w.visualOpacity !== void 0 && (!We(w.visualOpacity) || w.visualOpacity < 0.1 || w.visualOpacity > 1) || w.visualShadow !== void 0 && typeof w.visualShadow != "boolean")
          throw Error("Ungültiges Gebäudeelement");
        b.add(w.id);
      }
    }
    const g = /* @__PURE__ */ new Set();
    for (const b of f.ports) {
      if (!b || typeof b.id != "string" || g.has(b.id) || !We(b.height) || b.height < 0 || b.height > 100 || b.x === void 0 != (b.y === void 0) || b.x !== void 0 && (!We(b.x) || b.x < 0 || b.x > 100 || !We(b.y) || b.y < 0 || b.y > 100) || !["left", "right", "top", "bottom"].includes(b.side) || !["thermal", "electric"].includes(b.medium) || !["supply", "return", "neutral"].includes(b.role) || typeof b.label != "string") throw Error("Ungültiger Anschluss");
      g.add(b.id);
    }
    const p = /* @__PURE__ */ new Set();
    for (const b of f.temperatures) {
      if (!b || typeof b.id != "string" || p.has(b.id) || !We(b.height) || b.height < 0 || b.height > 100 || typeof b.entityId != "string" || typeof b.label != "string" || b.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(b.display) || b.size !== void 0 && (!We(b.size) || b.size < 0.3 || b.size > 3)) throw Error("Ungültiger Temperatursensor");
      p.add(b.id);
    }
  }
  if (h.canvasZoom !== void 0 && (!We(h.canvasZoom) || h.canvasZoom < 0.5 || h.canvasZoom > 3)) throw Error("Ungültiger Ansichtszoom");
  if (h.canvasShiftX !== void 0 && (!We(h.canvasShiftX) || Math.abs(h.canvasShiftX) > 1e3) || h.canvasShiftY !== void 0 && (!We(h.canvasShiftY) || Math.abs(h.canvasShiftY) > 1e3)) throw Error("Ungültige Ansichtsverschiebung");
  if (h.freeLines !== void 0) {
    if (!Array.isArray(h.freeLines) || h.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const f = /* @__PURE__ */ new Set();
    for (const g of h.freeLines) {
      if (!g || typeof g.id != "string" || f.has(g.id) || typeof g.name != "string" || !Array.isArray(g.points) || g.points.length < 2 || g.points.length > 40 || g.points.some((p) => !We(p == null ? void 0 : p.x) || !We(p == null ? void 0 : p.y)) || typeof g.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(g.color) || !We(g.width) || g.width < 1 || g.width > 24 || g.glow !== void 0 && typeof g.glow != "boolean") throw Error("Ungültige freie Leitung");
      f.add(g.id);
    }
  }
  if (h.bottomPanel !== void 0) {
    const f = h.bottomPanel;
    if (!f || typeof f != "object" || !Array.isArray(f.tiles) || f.tiles.length > 60 || f.showHeading !== void 0 && typeof f.showHeading != "boolean" || f.heading !== void 0 && (typeof f.heading != "string" || f.heading.length > 80))
      throw Error("Ungültige untere Glas-Kacheln");
    const g = /* @__PURE__ */ new Set();
    for (const p of f.tiles) {
      if (!p || typeof p.id != "string" || g.has(p.id) || !["sensor", "chart", "group", "text", "link"].includes(p.kind) || typeof p.title != "string" || p.title.length > 100 || p.category !== void 0 && !["energie", "heizung", "wasser", "gebaeude", "sonstiges"].includes(p.category) || p.size !== void 0 && !["small", "medium", "wide"].includes(p.size) || p.enabled !== void 0 && typeof p.enabled != "boolean" || p.entityId !== void 0 && (typeof p.entityId != "string" || p.entityId.length > 200) || p.entityIds !== void 0 && (!Array.isArray(p.entityIds) || p.entityIds.length > 6 || p.entityIds.some((b) => typeof b != "string" || b.length > 200)) || p.text !== void 0 && (typeof p.text != "string" || p.text.length > 1e3) || p.path !== void 0 && (typeof p.path != "string" || p.path.length > 300 || !p.path.startsWith("/") || p.path.startsWith("//") || p.path.includes("\\") || /\s/.test(p.path)) || p.unit !== void 0 && (typeof p.unit != "string" || p.unit.length > 20) || p.icon !== void 0 && (typeof p.icon != "string" || p.icon.length > 30) || p.color !== void 0 && (typeof p.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(p.color)) || p.hours !== void 0 && ![6, 24, 168].includes(p.hours))
        throw Error("Ungültige Glas-Kachel");
      g.add(p.id);
    }
  }
  if (h.sidebar !== void 0) {
    const f = h.sidebar;
    if (!f || !We(f.width) || f.width < 140 || f.width > 450 || !Array.isArray(f.widgets) || f.widgets.length > 40 || f.showAuto !== void 0 && typeof f.showAuto != "boolean") throw Error("Ungültige Sidebar");
    const g = /* @__PURE__ */ new Set();
    for (const p of f.widgets) {
      if (!p || typeof p.id != "string" || g.has(p.id) || !["device", "sensor", "text", "clock"].includes(p.kind) || typeof p.title != "string" || p.title.length > 100 || p.deviceId !== void 0 && typeof p.deviceId != "string" || p.entityId !== void 0 && typeof p.entityId != "string" || p.text !== void 0 && (typeof p.text != "string" || p.text.length > 400) || p.enabled !== void 0 && typeof p.enabled != "boolean") throw Error("Ungültiger Sidebar-Block");
      g.add(p.id);
    }
  }
  for (const f of h.devices)
    if (f.parentId) {
      const g = h.devices.find((p) => p.id === f.parentId);
      if (!g || g.type !== "gebaude" || g.id === f.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const c = /* @__PURE__ */ new Set();
  for (const f of h.lines) {
    const g = Ou(h, f == null ? void 0 : f.fromId, f == null ? void 0 : f.fromPort), p = Ou(h, f == null ? void 0 : f.toId, f == null ? void 0 : f.toPort);
    if (!f || typeof f.id != "string" || c.has(f.id) || f.fromId === f.toId || !g || !p || !bg(g, p) || !["thermal", "electric"].includes(f.medium) || f.medium !== g.medium || !["supply", "return", "neutral"].includes(f.role) || !We(f.width) || f.width < 1 || f.width > 24 || !Array.isArray(f.waypoints) || f.waypoints.length > 40 || !Array.isArray(f.sensors) || f.sensors.length > 20) throw Error("Ungültige Leitung");
    c.add(f.id);
    for (const b of f.waypoints) if (!We(b == null ? void 0 : b.x) || !We(b == null ? void 0 : b.y)) throw Error("Ungültiger Wegpunkt");
    for (const b of f.sensors) if (!b || typeof b.id != "string" || !We(b.position) || b.position < 0 || b.position > 1 || typeof b.entityId != "string" || typeof b.label != "string" || b.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(b.display)) throw Error("Ungültiger Leitungssensor");
  }
  return h;
}
function tg(o, h) {
  const y = o.devices.find((B) => B.id === h.fromId), c = o.devices.find((B) => B.id === h.toId), f = y == null ? void 0 : y.ports.find((B) => B.id === h.fromPort), g = c == null ? void 0 : c.ports.find((B) => B.id === h.toPort);
  if (!y || !c || !f || !g) return [];
  const p = la(y, f), b = la(c, g);
  if (h.waypoints.length) return [p, ...h.waypoints, b];
  const w = (p.x + b.x) / 2;
  return [p, { x: w, y: p.y }, { x: w, y: b.y }, b];
}
function $0(o, h) {
  if (!o.length) return { x: 0, y: 0 };
  const y = o.slice(1).map((g, p) => Math.hypot(g.x - o[p].x, g.y - o[p].y)), c = y.reduce((g, p) => g + p, 0);
  if (c < 1e-3) return o[0];
  let f = c * Math.max(0, Math.min(1, h));
  for (let g = 0; g < y.length; g++) {
    if (f <= y[g]) {
      const p = y[g] ? f / y[g] : 0;
      return { x: o[g].x + (o[g + 1].x - o[g].x) * p, y: o[g].y + (o[g + 1].y - o[g].y) * p };
    }
    f -= y[g];
  }
  return o[o.length - 1];
}
function Ia(o, h) {
  var f;
  const y = h ? (f = o == null ? void 0 : o[h]) == null ? void 0 : f.state : void 0;
  if (!y || y === "unknown" || y === "unavailable") return null;
  const c = Number(y);
  return Number.isFinite(c) ? c : null;
}
function Ti(o) {
  return o < 25 ? "#367ac9" : o < 35 ? "#56a2de" : o < 45 ? "#52b7c8" : o < 55 ? "#d6c36b" : o < 65 ? "#e4aa59" : o < 75 ? "#e98652" : "#ce534b";
}
function In({ entityId: o, label: h, display: y = "value", hass: c, onOpen: f, insideTank: g = !1 }) {
  var q, oe, he;
  const [p, b] = _e.useState([]);
  if (_e.useEffect(() => {
    const J = c == null ? void 0 : c.callApi;
    if (y !== "chart" || !o || !J) return;
    let re = !1;
    return (async () => {
      try {
        const Se = /* @__PURE__ */ new Date(), He = new Date(Se.getTime() - 6 * 36e5), Xe = "history/period/" + encodeURIComponent(He.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o) + "&end_time=" + encodeURIComponent(Se.toISOString()) + "&minimal_response&no_attributes", Te = await J("GET", Xe), ce = ((Te == null ? void 0 : Te[0]) || []).map((pe) => Number(pe.state)).filter(Number.isFinite);
        re || b(ce.filter((pe, Ie) => Ie % Math.max(1, Math.floor(ce.length / 30)) === 0).slice(-32));
      } catch {
        re || b([]);
      }
    })(), () => {
      re = !0;
    };
  }, [y, o, c == null ? void 0 : c.callApi]), y === "hidden") return null;
  const w = (q = c == null ? void 0 : c.states) == null ? void 0 : q[o], B = w && !["unknown", "unavailable"].includes(w.state) ? w.state + (((oe = w.attributes) == null ? void 0 : oe.unit_of_measurement) || "") : "–", L = Ia(c == null ? void 0 : c.states, o), z = L === null ? "#9fb5c7" : Ti(L), D = h || ((he = w == null ? void 0 : w.attributes) == null ? void 0 : he.friendly_name) || o;
  if (y === "dot") return /* @__PURE__ */ s.jsxs("g", { className: "es-sensor-hit", onClick: (J) => {
    J.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": D, children: [
    /* @__PURE__ */ s.jsx("circle", { r: g ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ s.jsx("circle", { r: g ? 3 : 5, fill: z })
  ] });
  if (y === "chart") {
    const J = p.length ? Math.min(...p) : 0, re = p.length ? Math.max(...p) : 1, xe = p.map((Se, He) => `${-39 + (p.length === 1 ? 0 : He / (p.length - 1)) * 78},${-1 - (Se - J) / (re - J || 1) * 20}`).join(" ");
    return /* @__PURE__ */ s.jsxs("g", { className: "es-sensor-hit", onClick: (Se) => {
      Se.stopPropagation(), f == null || f();
    }, role: f ? "button" : void 0, "aria-label": D, children: [
      /* @__PURE__ */ s.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ s.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      xe && /* @__PURE__ */ s.jsx("polyline", { points: xe, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ s.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: B })
    ] });
  }
  return g ? /* @__PURE__ */ s.jsxs("g", { className: "es-sensor-hit", onClick: (J) => {
    J.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": D, children: [
    /* @__PURE__ */ s.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ s.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: B })
  ] }) : /* @__PURE__ */ s.jsxs("g", { className: "es-sensor-hit", onClick: (J) => {
    J.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": D, children: [
    /* @__PURE__ */ s.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ s.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ s.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: z }),
    /* @__PURE__ */ s.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: B }),
    /* @__PURE__ */ s.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: D.length > 14 ? D.slice(0, 13) + "…" : D })
  ] });
}
const Al = 1100, _l = 710, rt = (o, h, y) => Math.max(h, Math.min(y, o));
function F0({ device: o, index: h, states: y, hass: c, onOpenSensor: f }) {
  const g = "es-gradient-" + h, p = o.temperatures.map((B) => ({ height: B.height, value: Ia(y, B.entityId), id: B.id, label: B.label })).sort((B, L) => B.height - L.height), b = p.filter((B) => B.value !== null), w = o.height - 35;
  return /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsxs("defs", { children: [
      /* @__PURE__ */ s.jsx("linearGradient", { id: g, x1: "0", x2: "0", y1: "0", y2: "1", children: b.length === 0 ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : b.length === 1 ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: Ti(b[0].value) }),
        /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: Ti(b[0].value) })
      ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        b[0].height > 0 && /* @__PURE__ */ s.jsx("stop", { offset: "0%", stopColor: Ti(b[0].value) }),
        b.map((B) => /* @__PURE__ */ s.jsx("stop", { offset: B.height + "%", stopColor: Ti(B.value) }, B.id)),
        b[b.length - 1].height < 100 && /* @__PURE__ */ s.jsx("stop", { offset: "100%", stopColor: Ti(b[b.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ s.jsxs("linearGradient", { id: "es-steel-" + h, children: [
        /* @__PURE__ */ s.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ s.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("rect", { x: o.width * 0.27, y: "12", width: o.width * 0.46, height: w, rx: "9", fill: "url(#es-steel-" + h + ")" }),
    /* @__PURE__ */ s.jsx("rect", { x: o.width * 0.32, y: "16", width: o.width * 0.36, height: w - 8, rx: "4", fill: "url(#" + g + ")" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: o.width * 0.5, cy: "15", rx: o.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ s.jsx("ellipse", { cx: o.width * 0.5, cy: 12 + w, rx: o.width * 0.23, ry: "7", fill: "#425b73" }),
    p.map((B) => {
      var L, z, D;
      return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${o.width * 0.5},${16 + B.height / 100 * (w - 8)})`, children: [
        /* @__PURE__ */ s.jsx("path", { d: `M-${o.width * 0.2} 0H${o.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ s.jsx("g", { transform: `translate(0,-4) scale(${((L = o.temperatures.find((q) => q.id === B.id)) == null ? void 0 : L.size) || o.sensorScale || 1})`, children: /* @__PURE__ */ s.jsx(In, { entityId: ((z = o.temperatures.find((q) => q.id === B.id)) == null ? void 0 : z.entityId) || "", label: B.label, display: ((D = o.temperatures.find((q) => q.id === B.id)) == null ? void 0 : D.display) || "value", hass: c, insideTank: !0, onOpen: () => {
          var q;
          return f == null ? void 0 : f({ entityId: ((q = o.temperatures.find((oe) => oe.id === B.id)) == null ? void 0 : q.entityId) || "", label: o.name + " · " + B.label });
        } }) })
      ] }, B.id);
    })
  ] });
}
function P0({ device: o, states: h, index: y, hass: c, onOpenSensor: f, editing: g = !1 }) {
  var B, L, z, D, q, oe, he;
  const p = o.type === "schichtspeicher" || o.type === "warmwasserspeicher", b = o.type === "gebaude" || o.type === "wohnhaus", w = Ia(h, o.entityId || "");
  if (b && o.type === "gebaude") return /* @__PURE__ */ s.jsx(Cu, { device: o });
  if (b && o.type === "wohnhaus") return /* @__PURE__ */ s.jsxs("g", { children: [
    /* @__PURE__ */ s.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: (B = o.houseImages) != null && B.day || (L = o.houseImages) != null && L.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ s.jsx(Cu, { device: { ...o, width: 370, height: 280 } }) }),
    g && /* @__PURE__ */ s.jsx("text", { x: o.width / 2, y: o.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: o.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o.type)) {
    const J = o.entityId ? (z = h == null ? void 0 : h[o.entityId]) == null ? void 0 : z.state : void 0, re = J && !["unknown", "unavailable"].includes(J) ? J : "–", xe = w === null ? re || "–" : w.toFixed(1) + "°C";
    return /* @__PURE__ */ s.jsxs("g", { children: [
      /* @__PURE__ */ s.jsx("rect", { x: "2", y: "12", width: o.width - 4, height: o.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ s.jsx("path", { d: `M18 15 H${o.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ s.jsx("circle", { cx: "18", cy: o.height * 0.44, r: "4", fill: w === null ? "#9db4c5" : Ti(w) }),
      /* @__PURE__ */ s.jsx("text", { x: o.width * 0.57, y: o.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: xe }),
      /* @__PURE__ */ s.jsx("text", { x: o.width / 2, y: o.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: o.name.length > 18 ? o.name.slice(0, 17) + "…" : o.name })
    ] });
  }
  return /* @__PURE__ */ s.jsxs("g", { children: [
    o.artImage ? /* @__PURE__ */ s.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: "0 0 140 115", preserveAspectRatio: "xMidYMid meet", overflow: "visible", children: /* @__PURE__ */ s.jsx("image", { href: o.artImage, x: "0", y: "0", width: "140", height: "115", preserveAspectRatio: "xMidYMid meet" }) }) : p ? /* @__PURE__ */ s.jsx(F0, { device: o, states: h, index: y, hass: c, onOpenSensor: f }) : /* @__PURE__ */ s.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: o.width,
        height: Math.max(1, o.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "xMidYMid meet",
        overflow: "visible",
        children: /* @__PURE__ */ s.jsx(Cu, { device: { ...o, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ s.jsx("text", { x: o.width / 2, y: o.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: o.name.length > 21 ? o.name.slice(0, 20) + "…" : o.name }),
    o.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(o.type) && /* @__PURE__ */ s.jsxs("g", { transform: `translate(${o.width - 13},13)`, children: [
      /* @__PURE__ */ s.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ s.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((q = (D = c == null ? void 0 : c.states) == null ? void 0 : D[o.entityId || ""]) == null ? void 0 : q.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((he = (oe = c == null ? void 0 : c.states) == null ? void 0 : oe[o.entityId || ""]) == null ? void 0 : he.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    o.entityId && /* @__PURE__ */ s.jsx("g", { transform: `translate(${o.width / 2},${o.height - 9}) scale(${o.sensorScale || 1})`, children: /* @__PURE__ */ s.jsx(In, { entityId: o.entityId, label: o.name, display: o.display, hass: c, onOpen: () => f == null ? void 0 : f({ entityId: o.entityId || "", label: o.name }) }) })
  ] });
}
function yg({
  plant: o,
  states: h,
  hass: y,
  onOpenSensor: c,
  onOpenDevice: f,
  editing: g = !1,
  selectedDevice: p,
  selectedLine: b,
  onPickDevice: w,
  onPickPort: B,
  onConnectPorts: L,
  portEditing: z = !1,
  onMovePort: D,
  onPickLine: q,
  onPickLineSensor: oe,
  onMoveDevice: he,
  onAssignParent: J,
  onResizeDevice: re,
  onMoveWaypoint: xe,
  onAddWaypoint: Se,
  onMoveHouseAddon: He,
  onPickHouseAddon: Xe,
  onPickFreeLine: Te,
  selectedFreeLine: ce,
  onMoveFreePoint: pe,
  onAddPortAt: Ie,
  drawing: le = !1,
  drawingPoints: ze = [],
  onDrawPoint: $e,
  onDrawStroke: Fe
}) {
  const ft = Ce.useRef(null), Le = Ce.useRef(null), Q = Ce.useRef(null), [se, ne] = Ce.useState([]), [ke, ie] = Ce.useState(null), At = _e.useMemo(() => {
    if (g || !o.devices.length) return `0 0 ${Al} ${_l}`;
    const k = [], E = [];
    for (const Et of o.devices)
      k.push(Et.x, Et.x + Et.width), E.push(Et.y, Et.y + Et.height);
    for (const Et of o.lines)
      for (const Mt of tg(o, Et))
        k.push(Mt.x), E.push(Mt.y);
    for (const Et of o.freeLines || [])
      for (const Mt of Et.points)
        k.push(Mt.x), E.push(Mt.y);
    if (!k.length) return `0 0 ${Al} ${_l}`;
    const U = Math.min(...k), X = Math.max(...k), Z = Math.min(...E), V = Math.max(...E), fe = Math.max(300, X - U), Re = Math.max(240, V - Z), Ze = Math.max(45, fe * 0.11), Jl = Math.max(44, Re * 0.14), xl = o.canvasZoom || 1, $t = (fe + Ze * 2) / xl, Wl = (Re + Jl * 2) / xl, Ut = (U + X) / 2 + (o.canvasShiftX || 0), ol = (Z + V) / 2 + (o.canvasShiftY || 0);
    return `${Ut - $t / 2} ${ol - Wl / 2} ${$t} ${Wl}`;
  }, [g, o]);
  function Pe(k) {
    var Z;
    const E = (Z = ft.current) == null ? void 0 : Z.getScreenCTM();
    if (!E || !ft.current) return null;
    const U = ft.current.createSVGPoint();
    U.x = k.clientX, U.y = k.clientY;
    const X = U.matrixTransform(E.inverse());
    return { x: X.x, y: X.y };
  }
  function ul(k) {
    if (!le || k.button !== 0) return;
    const E = Pe(k);
    if (!E) return;
    k.stopPropagation();
    const U = { x: Math.round(rt(E.x, 0, Al)), y: Math.round(rt(E.y, 0, _l)) };
    Q.current = { start: U, points: [U], moved: !1 }, ne([U]), k.currentTarget.setPointerCapture(k.pointerId);
  }
  function j(k) {
    const E = Q.current;
    if (!le || !E) return;
    const U = Pe(k);
    if (!U) return;
    const X = { x: Math.round(rt(U.x, 0, Al)), y: Math.round(rt(U.y, 0, _l)) };
    Math.hypot(X.x - E.start.x, X.y - E.start.y) > 8 && (E.moved = !0);
    const Z = E.points[E.points.length - 1];
    Math.hypot(X.x - Z.x, X.y - Z.y) >= 12 && E.points.length < 40 && (E.points.push(X), ne([...E.points]));
  }
  function Y(k) {
    const E = Q.current;
    if (!E) return;
    k.stopPropagation(), k.currentTarget.hasPointerCapture(k.pointerId) && k.currentTarget.releasePointerCapture(k.pointerId), Q.current = null, ne([]);
    const U = Pe(k), X = U ? { x: Math.round(rt(U.x, 0, Al)), y: Math.round(rt(U.y, 0, _l)) } : E.start;
    if (E.moved) {
      const Z = E.points[E.points.length - 1];
      Math.hypot(X.x - Z.x, X.y - Z.y) >= 3 && E.points.length < 40 && E.points.push(X), E.points.length >= 2 && (Fe == null || Fe(E.points));
    } else
      $e == null || $e(E.start);
  }
  function te(k, E, U, X) {
    var Re;
    if (!g) return;
    k.stopPropagation();
    const Z = Pe(k);
    if (!Z) return;
    const V = o.devices.find((Ze) => Ze.id === E), fe = o.lines.find((Ze) => Ze.id === E);
    U === "device" && (w == null || w(E)), Le.current = {
      type: U,
      id: E,
      index: X,
      start: Z,
      origin: U === "waypoint" ? (fe == null ? void 0 : fe.waypoints[X || 0]) || Z : { x: (V == null ? void 0 : V.x) || 0, y: (V == null ? void 0 : V.y) || 0 },
      width: V == null ? void 0 : V.width,
      height: V == null ? void 0 : V.height
    }, (Re = ft.current) == null || Re.setPointerCapture(k.pointerId);
  }
  function ee(k, E, U) {
    var V, fe;
    if (!g) return;
    const X = (V = E.houseAddons) == null ? void 0 : V.find((Re) => Re.id === U);
    if (!X) return;
    k.stopPropagation();
    const Z = Pe(k);
    Z && (w == null || w(E.id), Xe == null || Xe(E.id, U), Le.current = { type: "addon", id: E.id, addonId: U, start: Z, origin: { x: X.x, y: X.y } }, (fe = ft.current) == null || fe.setPointerCapture(k.pointerId));
  }
  function ye(k, E, U) {
    var V, fe;
    if (!g) return;
    k.stopPropagation();
    const X = Pe(k), Z = (V = o.freeLines) == null ? void 0 : V.find((Re) => Re.id === E);
    !X || !Z || (Te == null || Te(E), Le.current = { type: "free-point", id: E, index: U, start: X, origin: Z.points[U] }, (fe = ft.current) == null || fe.setPointerCapture(k.pointerId));
  }
  function we(k, E, U) {
    var V;
    if (!g) return;
    k.stopPropagation();
    const X = Pe(k);
    if (!X) return;
    const Z = z && p === E.id;
    Le.current = { type: Z ? "port-adjust" : "port", id: E.id, portId: U.id, start: X, origin: X }, Z || ie({ from: la(E, U), to: X }), (V = ft.current) == null || V.setPointerCapture(k.pointerId);
  }
  function Ee(k, E) {
    const U = Pe(k);
    let X = !1;
    if (U && E.portId)
      for (const Z of o.devices) {
        for (const V of Z.ports) {
          const fe = la(Z, V);
          if (Z.id !== E.id && Math.hypot(U.x - fe.x, U.y - fe.y) < 19) {
            L == null || L(E.id, E.portId, Z.id, V.id), X = !0;
            break;
          }
        }
        if (X) break;
      }
    !X && E.portId && Math.hypot(((U == null ? void 0 : U.x) || 0) - E.start.x, ((U == null ? void 0 : U.y) || 0) - E.start.y) < 14 && (B == null || B(E.id, E.portId)), ie(null);
  }
  function C(k) {
    const E = Le.current, U = Pe(k);
    if (!E || !U) return;
    if (E.type === "port") {
      ie((V) => V ? { ...V, to: U } : null);
      return;
    }
    if (E.type === "port-adjust" && E.portId) {
      const V = o.devices.find((fe) => fe.id === E.id);
      if (!V) return;
      D == null || D(
        V.id,
        E.portId,
        Math.round(rt((U.x - V.x) / V.width * 100, 0, 100)),
        Math.round(rt((U.y - V.y) / V.height * 100, 0, 100))
      );
      return;
    }
    const X = U.x - E.start.x, Z = U.y - E.start.y;
    if (E.type === "addon" && E.addonId) {
      const V = o.devices.find((fe) => fe.id === E.id);
      V && (He == null || He(
        V.id,
        E.addonId,
        Math.round(rt(E.origin.x + X / V.width * 100, 0, 100)),
        Math.round(rt(E.origin.y + Z / Math.max(1, V.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (E.type === "free-point" && E.index !== void 0) {
      pe == null || pe(E.id, E.index, { x: Math.round(rt(E.origin.x + X, 0, Al)), y: Math.round(rt(E.origin.y + Z, 0, _l)) });
      return;
    }
    E.type === "device" && (he == null || he(E.id, rt(E.origin.x + X, 0, Al - 60), rt(E.origin.y + Z, 0, _l - 60))), E.type === "resize" && (re == null || re(E.id, rt((E.width || 120) + X, 65, 850), rt((E.height || 130) + Z, 70, 650))), E.type === "waypoint" && E.index !== void 0 && (xe == null || xe(E.id, E.index, { x: rt(E.origin.x + X, 0, Al), y: rt(E.origin.y + Z, 0, _l) }));
  }
  function I(k) {
    var E, U;
    if (((E = Le.current) == null ? void 0 : E.type) === "port" && Ee(k, Le.current), ((U = Le.current) == null ? void 0 : U.type) === "device") {
      const X = o.devices.find((Z) => {
        var V;
        return Z.id === ((V = Le.current) == null ? void 0 : V.id);
      });
      if (X && X.type !== "gebaude") {
        const Z = X.x + X.width / 2, V = X.y + X.height / 2, fe = [...o.devices].reverse().find((Re) => Re.type === "gebaude" && Z > Re.x + 12 && Z < Re.x + Re.width - 12 && V > Re.y + 30 && V < Re.y + Re.height - 12);
        J == null || J(X.id, fe == null ? void 0 : fe.id);
      }
    }
    Le.current = null, k.currentTarget.hasPointerCapture(k.pointerId) && k.currentTarget.releasePointerCapture(k.pointerId);
  }
  return /* @__PURE__ */ s.jsxs(
    "svg",
    {
      ref: ft,
      viewBox: At,
      preserveAspectRatio: "xMidYMid meet",
      className: "es-studio-svg" + (g ? " editing" : ""),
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
        g && /* @__PURE__ */ s.jsx("rect", { width: Al, height: _l, fill: "url(#es-studio-grid)" }),
        ke && /* @__PURE__ */ s.jsx("path", { d: `M${ke.from.x} ${ke.from.y} L${ke.to.x} ${ke.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...o.devices].sort((k, E) => (k.type === "gebaude" ? -1 : 0) - (E.type === "gebaude" ? -1 : 0)).map((k, E) => /* @__PURE__ */ s.jsxs("g", { transform: `translate(${k.x},${k.y})`, className: g ? "es-studio-object-edit" : "es-studio-object-view", opacity: k.visualOpacity ?? 1, onClick: (U) => {
          g || (U.stopPropagation(), f == null || f(k.id));
        }, children: [
          /* @__PURE__ */ s.jsx("rect", { x: "-3", y: "-3", width: k.width + 6, height: k.height + 6, rx: "14", fill: "none", stroke: p === k.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          k.type !== "gebaude" && /* @__PURE__ */ s.jsx(gg, { width: k.width, height: k.height, style: k.visualStyle || "free" }),
          /* @__PURE__ */ s.jsx("g", { filter: k.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ s.jsx(P0, { device: k, states: h, index: E, hass: y, editing: g, onOpenSensor: g ? void 0 : c }) }),
          g && /* @__PURE__ */ s.jsx("rect", { x: "0", y: "0", width: k.width, height: k.type === "gebaude" ? 87 : k.height, rx: "12", fill: "transparent", style: { cursor: z && p === k.id ? "crosshair" : "grab" }, onPointerDown: (U) => {
            z && p === k.id || te(U, k.id, "device");
          }, onDoubleClick: (U) => {
            if (!z || p !== k.id) return;
            U.stopPropagation();
            const X = Pe(U);
            X && (Ie == null || Ie(k.id, Math.round(rt((X.x - k.x) / k.width * 100, 0, 100)), Math.round(rt((X.y - k.y) / k.height * 100, 0, 100))));
          } }),
          g && k.ports.map((U) => {
            const X = la(k, U);
            return /* @__PURE__ */ s.jsxs("g", { transform: `translate(${X.x - k.x},${X.y - k.y})`, className: "es-studio-port", style: { cursor: z && p === k.id ? "move" : "crosshair" }, onPointerDown: (Z) => we(Z, k, U), children: [
              /* @__PURE__ */ s.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ s.jsx("circle", { r: "6", fill: U.medium === "electric" ? "#e1ba72" : U.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, U.id);
          }),
          g && p === k.id && /* @__PURE__ */ s.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (U) => te(U, k.id, "resize"), children: [
            /* @__PURE__ */ s.jsx("rect", { x: k.width - 14, y: k.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ s.jsx("path", { d: `M${k.width - 9} ${k.height + 2}l11 -11 M${k.width - 2} ${k.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, k.id)),
        o.lines.map((k) => {
          const E = tg(o, k);
          if (E.length < 2) return null;
          const U = E.map((Z) => `${Z.x},${Z.y}`).join(" "), X = k.medium === "electric" ? "#69d6fc" : k.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ s.jsxs("g", { className: g ? "es-studio-line-edit" : "", children: [
            g && /* @__PURE__ */ s.jsx("polyline", { points: U, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, k.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (Z) => {
              Z.stopPropagation(), q == null || q(k.id);
            }, onDoubleClick: (Z) => {
              if (!Se) return;
              const V = Pe(Z);
              V && Se(k.id, V);
            } }),
            /* @__PURE__ */ s.jsx("polyline", { points: U, fill: "none", stroke: X, strokeWidth: k.width * 2.7, strokeOpacity: ".40", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ s.jsx("polyline", { points: U, fill: "none", stroke: X, strokeWidth: k.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            k.sensors.map((Z) => {
              const V = $0(E, Z.position);
              return Ia(h, Z.entityId), /* @__PURE__ */ s.jsx("g", { transform: `translate(${V.x},${V.y})`, onPointerDown: (fe) => {
                g && (fe.stopPropagation(), q == null || q(k.id), oe == null || oe(k.id, Z.id));
              }, className: g ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ s.jsx(In, { entityId: Z.entityId, label: Z.label, display: Z.display, hass: y, onOpen: () => c == null ? void 0 : c({ entityId: Z.entityId, label: Z.label, display: Z.display }) }) }, Z.id);
            }),
            g && b === k.id && k.waypoints.map((Z, V) => /* @__PURE__ */ s.jsx("rect", { x: Z.x - 7, y: Z.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (fe) => te(fe, k.id, "waypoint", V) }, V))
          ] }, k.id);
        }),
        (o.freeLines || []).map((k) => /* @__PURE__ */ s.jsxs("g", { children: [
          /* @__PURE__ */ s.jsx("polyline", { points: k.points.map((E) => E.x + "," + E.y).join(" "), stroke: k.color, strokeWidth: k.width * 3, strokeOpacity: k.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ s.jsx("polyline", { points: k.points.map((E) => E.x + "," + E.y).join(" "), stroke: k.color, strokeWidth: k.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          g && /* @__PURE__ */ s.jsx("polyline", { points: k.points.map((E) => E.x + "," + E.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (E) => {
            E.stopPropagation(), Te == null || Te(k.id);
          } }),
          g && k.points.map((E, U) => /* @__PURE__ */ s.jsx("g", { onPointerDown: (X) => ye(X, k.id, U), className: "es-studio-sensor-edit", children: /* @__PURE__ */ s.jsx("circle", { cx: E.x, cy: E.y, r: ce === k.id ? 9 : 6, fill: k.color, stroke: "#152336", strokeWidth: "2" }) }, U))
        ] }, k.id)),
        o.devices.filter((k) => k.type === "wohnhaus").flatMap((k) => (k.houseAddons || []).filter((E) => E.enabled !== !1 && E.kind !== "pv").map((E) => /* @__PURE__ */ s.jsxs(
          "g",
          {
            transform: `translate(${k.x + k.width * E.x / 100},${k.y + (k.height - 29) * E.y / 100})`,
            opacity: E.visualOpacity ?? 1,
            onPointerDown: (U) => ee(U, k, E.id),
            onClick: (U) => {
              g || (U.stopPropagation(), E.entityId ? c == null || c({ entityId: E.entityId, label: E.label, display: E.display }) : f == null || f(k.id));
            },
            style: { cursor: g ? "move" : "pointer" },
            children: [
              E.kind !== "sensor" && E.visualStyle === "frame" && /* @__PURE__ */ s.jsx("rect", { x: "-31", y: "-43", width: "62", height: "76", rx: "9", fill: "#192d3e", fillOpacity: ".87", stroke: "#7997a5", strokeWidth: "1.5" }),
              E.kind !== "sensor" && E.visualStyle === "platform" && /* @__PURE__ */ s.jsxs("g", { children: [
                /* @__PURE__ */ s.jsx("path", { d: "M-31 16L0 4L31 16L0 33Z", fill: "#385366", stroke: "#96b9bf", strokeWidth: "1.1" }),
                /* @__PURE__ */ s.jsx("path", { d: "M-31 16L0 33V37L-31 20Z", fill: "#1e3344" }),
                /* @__PURE__ */ s.jsx("path", { d: "M0 33L31 16V20L0 37Z", fill: "#1a2e3e" })
              ] }),
              E.kind === "sensor" ? /* @__PURE__ */ s.jsx("g", { transform: `scale(${E.size || 1})`, children: /* @__PURE__ */ s.jsx(In, { entityId: E.entityId || "", label: E.label, display: E.display || "value", hass: y, onOpen: () => c == null ? void 0 : c({ entityId: E.entityId || "", label: E.label, display: E.display }) }) }) : /* @__PURE__ */ s.jsx("g", { transform: `scale(${E.size || 1})`, filter: E.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ s.jsx(Y0, { addon: E }) }),
              E.kind !== "sensor" && E.entityId && !g && /* @__PURE__ */ s.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ s.jsx(In, { entityId: E.entityId, label: E.label, display: E.display || "dot", hass: y, onOpen: () => c == null ? void 0 : c({ entityId: E.entityId || "", label: E.label }) }) }),
              g && /* @__PURE__ */ s.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          k.id + "-" + E.id
        ))),
        g && le && /* @__PURE__ */ s.jsxs("g", { children: [
          ze.length > 0 && /* @__PURE__ */ s.jsx("polyline", { points: ze.map((k) => k.x + "," + k.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: "7 5", pointerEvents: "none" }),
          ze.map((k, E) => /* @__PURE__ */ s.jsx("circle", { cx: k.x, cy: k.y, r: "5", fill: "#77e2ff", stroke: "#0a1c2a", strokeWidth: "2", pointerEvents: "none" }, E)),
          se.length > 1 && /* @__PURE__ */ s.jsx("polyline", { points: se.map((k) => k.x + "," + k.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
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
              onPointerMove: j,
              onPointerUp: Y,
              onPointerCancel: () => {
                Q.current = null, ne([]);
              }
            }
          )
        ] })
      ]
    }
  );
}
function ex({ plant: o, device: h, hass: y, onClose: c, onSensor: f }) {
  const g = ["schichtspeicher", "warmwasserspeicher"].includes(h.type), p = o.lines.filter((w) => w.fromId === h.id || w.toId === h.id), b = [...h.temperatures].filter((w) => Ia(y == null ? void 0 : y.states, w.entityId) !== null).sort((w, B) => w.height - B.height);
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
      /* @__PURE__ */ s.jsx("div", { className: "es-object-preview", children: g ? /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ s.jsx("defs", { children: /* @__PURE__ */ s.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: b.length === 0 ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : b.map((w) => /* @__PURE__ */ s.jsx("stop", { offset: w.height + "%", stopColor: Ti(Ia(y == null ? void 0 : y.states, w.entityId)) }, w.id)) }) }),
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
        (h.houseAddons || []).filter((w) => w.enabled !== !1).length === 0 && /* @__PURE__ */ s.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (h.houseAddons || []).filter((w) => w.enabled !== !1).map((w) => w.entityId ? /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: w.entityId, label: h.name + " · " + w.label }), children: [
          /* @__PURE__ */ s.jsx("span", { children: w.label }),
          /* @__PURE__ */ s.jsx("strong", { children: Wa(y, w.entityId) }),
          /* @__PURE__ */ s.jsx("span", { children: "›" })
        ] }, w.id) : /* @__PURE__ */ s.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ s.jsx("span", { children: w.label }),
          /* @__PURE__ */ s.jsx("strong", { children: w.kind === "pv" ? (w.cols || 4) * (w.rows || 2) + " Module" : "–" })
        ] }, w.id))
      ] }),
      (g || h.type === "wassertank") && h.volumeLiters !== void 0 && /* @__PURE__ */ s.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ s.jsx("span", { children: h.type === "wassertank" ? "Tankvolumen" : "Speichervolumen" }),
        /* @__PURE__ */ s.jsxs("strong", { children: [
          h.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      h.entityId && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: h.entityId, label: h.name }), children: [
        /* @__PURE__ */ s.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ s.jsx("strong", { children: Wa(y, h.entityId) }),
        /* @__PURE__ */ s.jsx("span", { children: "›" })
      ] }),
      h.temperatures.length > 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("h3", { children: [
          /* @__PURE__ */ s.jsx(hg, { size: 16 }),
          " Temperaturen"
        ] }),
        h.temperatures.map((w) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: w.entityId, label: h.name + " · " + w.label }), children: [
          /* @__PURE__ */ s.jsx("span", { children: w.label }),
          /* @__PURE__ */ s.jsx("strong", { children: Wa(y, w.entityId) }),
          /* @__PURE__ */ s.jsx("span", { children: "›" })
        ] }, w.id))
      ] }),
      /* @__PURE__ */ s.jsxs("h3", { children: [
        /* @__PURE__ */ s.jsx($p, { size: 16 }),
        " Verbindungen (",
        p.length,
        ")"
      ] }),
      p.length === 0 && /* @__PURE__ */ s.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      p.map((w) => {
        const B = o.devices.find((L) => L.id === (w.fromId === h.id ? w.toId : w.fromId));
        return /* @__PURE__ */ s.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ s.jsx("span", { children: w.medium === "electric" ? "Strom" : w.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ s.jsx("strong", { children: (B == null ? void 0 : B.name) || "Verbindung" })
        ] }, w.id);
      }),
      /* @__PURE__ */ s.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Lu = (o, h) => {
  var c;
  const y = o == null ? void 0 : o[h];
  return y && !["unknown", "unavailable"].includes(y.state) ? y.state + ((c = y.attributes) != null && c.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "") : "—";
}, tx = (o) => o === "wohnhaus" ? dg : ["pv_anlage", "wechselrichter"].includes(o) ? T0 : o === "batteriespeicher" ? og : ["schichtspeicher", "warmwasserspeicher"].includes(o) ? hg : zc, lx = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function vg({ d: o, title: h, states: y, onSelect: c }) {
  const f = tx(o.type), g = o.temperatures.find((p) => p.entityId);
  return /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => c(o.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ s.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ s.jsx(f, { size: 16 }) }),
    /* @__PURE__ */ s.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      h || o.name,
      /* @__PURE__ */ s.jsx("small", { children: o.type === "wohnhaus" ? "Gebäude" : o.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ s.jsx("strong", { children: o.entityId ? Lu(y, o.entityId) : g ? Lu(y, g.entityId) : "›" })
  ] });
}
function ix({ w: o, plant: h, states: y, onSelect: c, onSensor: f, time: g }) {
  if (o.enabled === !1) return null;
  const p = h.devices.find((b) => b.id === o.deviceId);
  return o.kind === "device" && p ? /* @__PURE__ */ s.jsx(vg, { d: p, title: o.title || p.name, states: y, onSelect: c }) : o.kind === "clock" ? /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ s.jsx(rg, { size: 15 }),
    /* @__PURE__ */ s.jsx("span", { children: o.title || "Uhrzeit" }),
    /* @__PURE__ */ s.jsx("strong", { children: g })
  ] }) : o.kind === "text" ? /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-text", children: [
    /* @__PURE__ */ s.jsx("strong", { children: o.title }),
    /* @__PURE__ */ s.jsx("p", { children: o.text || "Notiz" })
  ] }) : o.kind === "sensor" ? /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-flow-sidebar-item", onClick: () => o.entityId && f({ entityId: o.entityId, label: o.title }), children: [
    /* @__PURE__ */ s.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ s.jsx(zc, { size: 16 }) }),
    /* @__PURE__ */ s.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      o.title || o.entityId || "Sensor",
      /* @__PURE__ */ s.jsx("small", { children: o.entityId || "Keine Entität" })
    ] }),
    /* @__PURE__ */ s.jsx("strong", { children: Lu(y, o.entityId || "") })
  ] }) : /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-empty", children: [
    o.title,
    ": Bitte Objekt auswählen."
  ] });
}
function ax({ plant: o, states: h, onSelect: y, onSensor: c, onClose: f }) {
  var z;
  const [g, p] = _e.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  _e.useEffect(() => {
    const D = window.setInterval(() => p((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(D);
  }, []);
  const b = o.sidebar, w = o.devices.filter((D) => lx.includes(D.type)), B = o.devices.filter((D) => D.type === "wohnhaus"), L = (b == null ? void 0 : b.showAuto) !== !1;
  return /* @__PURE__ */ s.jsxs("aside", { className: "es-flow-sidebar", style: { width: (b == null ? void 0 : b.width) || 205 }, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx(fg, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: f, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ s.jsx(S0, { size: 17 }) })
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    L && w.length === 0 && !((z = b == null ? void 0 : b.widgets) != null && z.length) && /* @__PURE__ */ s.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-list", children: [
      L && w.map((D) => /* @__PURE__ */ s.jsx(vg, { d: D, states: h, onSelect: y }, D.id)),
      ((b == null ? void 0 : b.widgets) || []).map((D) => /* @__PURE__ */ s.jsx(ix, { w: D, plant: o, states: h, onSelect: y, onSensor: c, time: g }, D.id))
    ] }),
    L && B.some((D) => (D.houseAddons || []).some((q) => q.enabled !== !1 && q.kind !== "pv")) && /* @__PURE__ */ s.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ s.jsx("h4", { children: "Gebäude" }),
      B.flatMap((D) => (D.houseAddons || []).filter((q) => q.enabled !== !1 && q.kind !== "pv").map((q) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => q.entityId ? c({ entityId: q.entityId, label: q.label }) : y(D.id), children: [
        /* @__PURE__ */ s.jsxs("span", { children: [
          q.kind === "wallbox" ? "ϟ" : q.kind === "klima" ? "❄" : q.kind === "grid" ? "⌁" : "◉",
          " ",
          q.label
        ] }),
        /* @__PURE__ */ s.jsx("b", { children: q.entityId ? Lu(h, q.entityId) : "›" })
      ] }, q.id)))
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const nx = [
  { name: "Wasser & Wärmespeicher", ids: ["wassertank", "schichtspeicher", "warmwasserspeicher"] },
  { name: "Wärmeerzeugung", ids: ["pelletheizung", "holzvergaser", "gasheizung", "oelheizung", "waermepumpe", "solarthermie", "heizstab"] },
  { name: "Pumpen, Ventile & Heizkreis", ids: ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermetauscher", "heizkreis", "waermemengenzaehler"] },
  { name: "Strom & Erzeugung", ids: ["stromnetz", "pv_anlage", "wechselrichter", "batteriespeicher", "stromzaehler", "wallbox", "verbraucher", "windkraftanlage", "wasserkraftanlage"] },
  { name: "Sensorik & Anzeige", ids: ["temperatursensor", "messwertanzeige", "statusanzeige", "diagramm", "textfeld"] }
], sx = (o) => /* @__PURE__ */ s.jsxs("svg", { viewBox: "0 0 140 115", "aria-label": o, children: [
  /* @__PURE__ */ s.jsx("defs", { children: /* @__PURE__ */ s.jsxs("linearGradient", { id: "gallery-tank-" + o, x1: "0", x2: "1", children: [
    /* @__PURE__ */ s.jsx("stop", { stopColor: "#385065" }),
    /* @__PURE__ */ s.jsx("stop", { offset: ".46", stopColor: o === "warmwasserspeicher" ? "#c18a65" : "#7793a4" }),
    /* @__PURE__ */ s.jsx("stop", { offset: "1", stopColor: "#31485b" })
  ] }) }),
  /* @__PURE__ */ s.jsx("ellipse", { cx: "70", cy: "104", rx: "38", ry: "7", fill: "#060e18", opacity: ".27" }),
  /* @__PURE__ */ s.jsx("rect", { x: "47", y: "26", width: "46", height: "73", rx: "13", fill: "url(#gallery-tank-" + o + ")", stroke: "#b3c9ce", strokeWidth: "1.7" }),
  /* @__PURE__ */ s.jsx("ellipse", { cx: "70", cy: "27", rx: "23", ry: "8", fill: "#92a9b5", stroke: "#cad5d6", strokeWidth: "1.4" }),
  /* @__PURE__ */ s.jsx("ellipse", { cx: "70", cy: "99", rx: "23", ry: "7", fill: "#3c596a" }),
  /* @__PURE__ */ s.jsx("path", { d: "M47 48H93M47 73H93", stroke: "#e1ab83", strokeOpacity: ".46" }),
  /* @__PURE__ */ s.jsx("path", { d: "M47 52H34V63M93 85H106V92", stroke: "#90b3bd", strokeWidth: "5", fill: "none" })
] });
function ux({ template: o, onAdd: h, style: y, opacity: c }) {
  const f = ["schichtspeicher", "warmwasserspeicher"].includes(o.id);
  return /* @__PURE__ */ s.jsxs("div", { className: "studio-graphic-card", children: [
    /* @__PURE__ */ s.jsx("div", { className: "studio-graphic-art", children: /* @__PURE__ */ s.jsx("svg", { viewBox: "0 0 140 115", role: "img", "aria-label": o.label, children: /* @__PURE__ */ s.jsxs("g", { opacity: c, children: [
      /* @__PURE__ */ s.jsx(gg, { width: 140, height: 115, style: y }),
      f ? sx(o.id) : /* @__PURE__ */ s.jsx(pg, { type: o.id })
    ] }) }) }),
    /* @__PURE__ */ s.jsx("div", { className: "studio-graphic-name", children: o.label }),
    /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => h(o.id), title: o.label + " zur Anlage hinzufügen", children: [
      /* @__PURE__ */ s.jsx(N0, { size: 14 }),
      " Einfügen"
    ] })
  ] });
}
function ox({ onClose: o, onAdd: h }) {
  const [y, c] = _e.useState("free"), [f, g] = _e.useState(1);
  return /* @__PURE__ */ s.jsxs("section", { className: "studio-graphics-gallery", role: "region", "aria-label": "Alle Energy Studio Komponentengrafiken", children: [
    /* @__PURE__ */ s.jsxs("header", { className: "studio-graphics-head", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("small", { children: "ENERGY STUDIO · KOMPONENTEN" }),
        /* @__PURE__ */ s.jsx("h2", { children: "Grafikübersicht" }),
        /* @__PURE__ */ s.jsx("p", { children: "Skalierbare 2,5D-Vektorgrafiken. Alle Bauteile kannst du direkt einfügen und später positionieren." })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: o, children: [
        /* @__PURE__ */ s.jsx(Sc, { size: 18 }),
        " Zurück zum Editor"
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "studio-gallery-appearance", children: [
      /* @__PURE__ */ s.jsx("span", { children: "Vorschau aller Grafiken:" }),
      /* @__PURE__ */ s.jsx("div", { className: "studio-gallery-choices", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([p, b]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: y === p ? "active" : "", onClick: () => c(p), children: b }, p)) }),
      /* @__PURE__ */ s.jsxs("label", { children: [
        "Deckkraft ",
        /* @__PURE__ */ s.jsxs("strong", { children: [
          Math.round(f * 100),
          " %"
        ] }),
        /* @__PURE__ */ s.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round(f * 100), onChange: (p) => g(Number(p.target.value) / 100) })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "studio-graphics-scroll", children: nx.map((p) => /* @__PURE__ */ s.jsxs("section", { className: "studio-graphics-section", children: [
      /* @__PURE__ */ s.jsx("h3", { children: p.name }),
      /* @__PURE__ */ s.jsx("div", { className: "studio-graphics-grid", children: p.ids.map((b) => {
        const w = Kl.find((B) => B.id === b);
        return w ? /* @__PURE__ */ s.jsx(ux, { template: w, onAdd: h, style: y, opacity: f }, b) : null;
      }) })
    ] }, p.name)) })
  ] });
}
const Ni = () => {
  var o;
  return ((o = crypto.randomUUID) == null ? void 0 : o.call(crypto)) || Math.random().toString(36).slice(2);
}, gc = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, mc = (o, h) => ["wohnhaus", "gebaude"].includes(o) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(o) ? "display" : h, xc = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, bc = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, _u = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, lg = (o) => o === "schichtspeicher" || o === "warmwasserspeicher";
function ig({ value: o, min: h, max: y, onCommit: c }) {
  const [f, g] = _e.useState(String(Math.round(o)));
  _e.useEffect(() => g(String(Math.round(o))), [o]);
  const p = () => {
    const b = Number(f);
    Number.isFinite(b) ? c(Math.max(h, Math.min(y, b))) : g(String(Math.round(o)));
  };
  return /* @__PURE__ */ s.jsx(
    "input",
    {
      type: "number",
      min: h,
      max: y,
      value: f,
      onChange: (b) => g(b.target.value),
      onBlur: p,
      onKeyDown: (b) => {
        b.key === "Enter" && b.currentTarget.blur();
      }
    }
  );
}
function rx({ plant: o, states: h, onSave: y, onClose: c, forceSave: f = !1 }) {
  var ls, en, is, as, $l, Nt, rl, Tt, ns, ss, us, Ai, _i, Ci, bl, Oi, Fl, tn;
  const [g, p] = Ce.useState(() => structuredClone(o)), [b, w] = Ce.useState(null), [B, L] = Ce.useState(null), [z, D] = Ce.useState(null), [q, oe] = Ce.useState(!1), [he, J] = Ce.useState([]), [re, xe] = Ce.useState(!1), [Se, He] = Ce.useState(!1), [Xe, Te] = Ce.useState(!1), [ce, pe] = Ce.useState(null), [Ie, le] = Ce.useState(null), [ze, $e] = Ce.useState("all"), [Fe, ft] = Ce.useState(""), [Le, Q] = Ce.useState(!1), [se, ne] = Ce.useState(!1), [ke, ie] = Ce.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [At, Pe] = Ce.useState(!0), [ul, j] = Ce.useState(!0), [Y, te] = Ce.useState(!1), [ee, ye] = Ce.useState(!1), we = Ce.useMemo(() => Object.entries(h || {}).filter(([r]) => r.startsWith("sensor.") || r.startsWith("binary_sensor.") || r.startsWith("switch.") || r.startsWith("number.")).slice(0, 2e3), [h]), Ee = Ce.useMemo(() => Kl.filter((r) => (ze === "all" || mc(r.id, r.kind) === ze) && r.label.toLowerCase().includes(Fe.toLowerCase())), [ze, Fe]), C = g.devices.find((r) => r.id === b), I = g.lines.find((r) => r.id === B), k = (g.freeLines || []).find((r) => r.id === z), E = (r) => {
    p((m) => r(m)), Q(!0);
  }, U = (r) => {
    b && E((m) => ({ ...m, devices: m.devices.map((S) => S.id === b ? { ...S, ...r } : S) }));
  }, X = (r) => {
    B && E((m) => ({ ...m, lines: m.lines.map((S) => S.id === B ? { ...S, ...r } : S) }));
  }, Z = (r) => {
    z && E((m) => ({ ...m, freeLines: (m.freeLines || []).map((S) => S.id === z ? { ...S, ...r } : S) }));
  }, V = (r) => E((m) => {
    var S, G, W;
    return { ...m, sidebar: { width: ((S = m.sidebar) == null ? void 0 : S.width) || 205, widgets: ((G = m.sidebar) == null ? void 0 : G.widgets) || [], showAuto: ((W = m.sidebar) == null ? void 0 : W.showAuto) ?? !0, ...r } };
  }), fe = (r, m) => {
    var S;
    return V({ widgets: (((S = g.sidebar) == null ? void 0 : S.widgets) || []).map((G) => G.id === r ? { ...G, ...m } : G) });
  }, Re = (r) => E((m) => {
    var S, G, W;
    return { ...m, bottomPanel: { tiles: ((S = m.bottomPanel) == null ? void 0 : S.tiles) || [], showHeading: ((G = m.bottomPanel) == null ? void 0 : G.showHeading) ?? !0, heading: ((W = m.bottomPanel) == null ? void 0 : W.heading) || "Auf einen Blick", ...r } };
  }), Ze = (r, m) => E((S) => {
    var G;
    return { ...S, bottomPanel: { ...S.bottomPanel, tiles: (((G = S.bottomPanel) == null ? void 0 : G.tiles) || []).map((W) => W.id === r ? { ...W, ...m } : W) } };
  }), Jl = (r) => {
    var G;
    const m = { sensor: "Sensorwert", chart: "Verlaufsdiagramm", group: "Mehrere Messwerte", text: "Infotext", link: "Dashboard öffnen" }, S = {
      id: Ni(),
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
    Re({ tiles: [...((G = g.bottomPanel) == null ? void 0 : G.tiles) || [], S] }), ie("Neue Glaskachel hinzugefügt. Entität, Größe und Anzeige rechts konfigurieren, dann speichern.");
  }, xl = (r, m) => {
    var $;
    const S = (($ = g.bottomPanel) == null ? void 0 : $.tiles) || [], G = r + m;
    if (G < 0 || G >= S.length) return;
    const W = [...S];
    [W[r], W[G]] = [W[G], W[r]], Re({ tiles: W });
  }, $t = async (r, m) => {
    if (!(!C || C.type !== "wohnhaus")) {
      if (!m.type.startsWith("image/")) {
        ie("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const S = URL.createObjectURL(m), G = new Image();
        try {
          G.src = S, await G.decode();
        } finally {
          URL.revokeObjectURL(S);
        }
        const W = Math.min(1, 1600 / Math.max(G.naturalWidth, G.naturalHeight)), $ = document.createElement("canvas");
        $.width = Math.round(G.naturalWidth * W), $.height = Math.round(G.naturalHeight * W);
        const qe = $.getContext("2d");
        if (!qe) throw Error("Canvas nicht verfügbar");
        qe.drawImage(G, 0, 0, $.width, $.height);
        const ht = $.toDataURL("image/jpeg", 0.84);
        if (ht.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        U({ houseImages: { ...C.houseImages, [r]: ht } }), ie((r === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (S) {
        ie("Bild konnte nicht geladen werden: " + (S instanceof Error ? S.message : "Dateifehler"));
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
      const S = await new Promise((G, W) => {
        const $ = new FileReader();
        $.onerror = () => W(Error("Lesefehler")), $.onload = () => G(String($.result || "")), $.readAsDataURL(r);
      });
      if (S.length > 18e5) throw Error("Maximal 1,3 MB. Bitte als komprimiertes WebP speichern.");
      E((G) => ({ ...G, devices: G.devices.map((W) => W.id === m ? { ...W, artImage: S } : W) })), ie("3D-Objektbild übernommen. Transparenz und Perspektive bleiben erhalten. Bitte speichern.");
    } catch (S) {
      ie("Objektbild konnte nicht übernommen werden: " + (S instanceof Error ? S.message : "Dateifehler"));
    }
  }, Ut = (r, m) => {
    if (!C) return;
    const S = C.ports.map((G) => G.id === r ? { ...G, ...m } : G);
    U({ ports: S });
  }, ol = (r, m) => {
    C && U({ temperatures: C.temperatures.map((S) => S.id === r ? { ...S, ...m } : S) });
  }, Et = (r) => {
    const m = g.devices.length, S = g.devices.find(($) => $.id === b && $.type === "gebaude"), G = r !== "gebaude" && r !== "wohnhaus" ? S : void 0, W = xg(r, G ? G.x + 70 : 55 + m % 5 * 170, G ? G.y + 95 : 65 + Math.floor(m / 5) % 3 * 160);
    G && (W.parentId = G.id), E(($) => ({ ...$, devices: [...$.devices, W] })), w(W.id), L(null), D(null), xe(!1), j(!0), ie("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, Mt = (r, m) => {
    if (!Ie) {
      le({ device: r, port: m }), ie("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const S = eg(g, Ie.device, Ie.port, r, m);
      E((G) => ({ ...G, lines: [...G.lines, S] })), L(S.id), D(null), w(null), xe(!1), ie("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (S) {
      ie(S instanceof Error ? S.message : "Verbindung nicht möglich");
    }
    le(null);
  }, $a = async () => {
    ne(!0);
    try {
      await y($n(g)), Q(!1), c();
    } catch (r) {
      ie("Speichern fehlgeschlagen: " + (r instanceof Error ? r.message : "Bitte erneut versuchen"));
    } finally {
      ne(!1);
    }
  }, ki = () => {
    C ? (E((r) => ({ ...r, lines: r.lines.filter((m) => m.fromId !== C.id && m.toId !== C.id), devices: r.devices.filter((m) => m.id !== C.id).map((m) => m.parentId === C.id ? { ...m, parentId: void 0 } : m) })), w(null)) : I ? (E((r) => ({ ...r, lines: r.lines.filter((m) => m.id !== I.id) })), L(null)) : k && (E((r) => ({ ...r, freeLines: (r.freeLines || []).filter((m) => m.id !== k.id) })), D(null));
  }, Du = () => {
    const r = new Blob([JSON.stringify(g, null, 2)], { type: "application/json" }), m = URL.createObjectURL(r), S = document.createElement("a");
    S.href = m, S.download = "energy-studio-anlage.json", S.click(), setTimeout(() => URL.revokeObjectURL(m), 2e3);
  }, Fn = async (r) => {
    var S;
    const m = (S = r.currentTarget.files) == null ? void 0 : S[0];
    if (m) {
      try {
        const G = $n(JSON.parse(await m.text()));
        p(G), Q(!0), w(null), L(null), le(null), ie("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (G) {
        ie(G instanceof Error ? G.message : "Ungültige JSON-Datei");
      }
      r.currentTarget.value = "";
    }
  }, Il = (r, m) => {
    I && X({ sensors: I.sensors.map((S) => S.id === r ? { ...S, ...m } : S) });
  }, Fa = () => {
    var m;
    if (!C) return;
    const r = ((m = Kl.find((S) => S.id === C.type)) == null ? void 0 : m.kind) === "electric" ? "electric" : "thermal";
    U({ ports: [...C.ports, { id: Ni(), label: "Neuer Anschluss", medium: r, role: "neutral", side: "right", height: 50, x: 50, y: 50 }] });
  }, Pa = (r) => {
    C && (U({ ports: C.ports.filter((m) => m.id !== r) }), E((m) => ({ ...m, lines: m.lines.filter((S) => !(S.fromId === C.id && S.fromPort === r) && !(S.toId === C.id && S.toPort === r)) })));
  }, Uu = (r, m, S, G) => {
    try {
      const W = eg(g, r, m, S, G);
      E(($) => ({ ...$, lines: [...$.lines, W] })), L(W.id), w(null), le(null), j(!0), ie("Verbindung erstellt");
    } catch (W) {
      ie(W instanceof Error ? W.message : "Verbindung nicht möglich");
    }
  }, Hu = (r) => {
    He(!1), oe(!1), J([]), L(r), D(null), w(null), xe(!1), j(!0);
  }, _t = (r) => {
    He(!1), oe(!1), J([]), D(r), L(null), w(null), xe(!1), j(!0);
  }, Pn = (r) => {
    if (r.length < 2) return;
    const m = r.slice(0, 40).map((G) => ({ x: Math.round(G.x), y: Math.round(G.y) })), S = { id: Ni(), name: "Neonleitung", color: "#6ad9ff", width: 3, glow: !0, points: m };
    E((G) => ({ ...G, freeLines: [...G.freeLines || [], S] })), D(S.id), L(null), w(null), oe(!1), J([]), j(!0), ie("Neonleitung direkt im Hausbild gezeichnet. Farbe und Stärke rechts einstellen. Danach Speichern.");
  }, es = () => {
    if (he.length < 2) {
      ie("Mindestens zwei Stellen im Bild anklicken oder mit gedrückter Maus eine Linie zeichnen.");
      return;
    }
    Pn(he);
  }, ts = () => {
    oe(!0), J([]), w(null), L(null), D(null), le(null), xe(!1), ie("ZEICHNEN: Auf das Hausbild klicken für Eckpunkte oder mit gedrückter Maustaste eine Linie frei ziehen. Anschließend „Fertig“.");
  }, ia = (r) => {
    He(!1), oe(!1), J([]), w(r), L(null), D(null), xe(!1), j(!0);
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ s.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ s.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ s.jsxs("span", { className: "studio-toolbar-count", children: [
        g.devices.length,
        " Objekte · ",
        g.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ s.jsx("button", { title: "Komponenten", onClick: () => Pe((r) => !r), type: "button", children: "＋" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: Xe ? "studio-active" : "", onClick: () => Te((r) => !r), title: "Alle 3D-Komponentengrafiken ansehen", children: "▦ Grafikübersicht" }),
      /* @__PURE__ */ s.jsx("button", { title: "Eigenschaften", onClick: () => j((r) => !r), type: "button", children: "⚙" }),
      /* @__PURE__ */ s.jsx("button", { title: "Sidebar bearbeiten", className: re ? "studio-active" : "", onClick: () => {
        xe(!0), He(!1), w(null), L(null), D(null), j(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ s.jsx("button", { title: "Untere Glas-Kacheln bearbeiten", className: Se ? "studio-active" : "", onClick: () => {
        He(!0), xe(!1), w(null), L(null), D(null), oe(!1), J([]), j(!0);
      }, type: "button", children: "▦ Untere Kacheln" }),
      /* @__PURE__ */ s.jsx("button", { title: "Im Hausbild frei zeichnen", className: q ? "studio-active" : "", onClick: q ? () => {
        oe(!1), J([]), ie("Zeichnen abgebrochen.");
      } : ts, type: "button", children: q ? "✕ Zeichnen abbrechen" : "✎ Leitung zeichnen" }),
      q && /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-save", onClick: es, disabled: he.length < 2, children: "✓ Leitung fertig" }),
      q && he.length > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => J((r) => r.slice(0, -1)), children: "↶ Letzter Punkt" }),
      /* @__PURE__ */ s.jsx("button", { title: "Anlage als JSON sichern", onClick: Du, type: "button", children: "↓" }),
      /* @__PURE__ */ s.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ s.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (r) => {
          Fn(r);
        } })
      ] }),
      /* @__PURE__ */ s.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (p({ schema: 2, name: g.name, devices: [], lines: [] }), Q(!0), w(null), L(null), le(null), ie("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ s.jsx("button", { className: "studio-save", type: "button", onClick: $a, disabled: !Le && !f || se, children: se ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ s.jsx("button", { className: "studio-close", type: "button", onClick: c, children: "Schließen" })
    ] }),
    Xe ? /* @__PURE__ */ s.jsx(ox, { onClose: () => Te(!1), onAdd: (r) => {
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
          /* @__PURE__ */ s.jsx("strong", { children: g.name }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-zoom-control", title: "Darstellungszoom in Home Assistant", children: [
            "HA-Zoom ",
            (g.canvasZoom ?? 1).toFixed(1),
            "×",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: ".5", max: "2.5", step: ".1", value: g.canvasZoom ?? 1, onChange: (r) => E((m) => ({ ...m, canvasZoom: Number(r.target.value) })) })
          ] }),
          /* @__PURE__ */ s.jsx("span", { children: q ? "Zeichnen: klicken = Eckpunkt · Maus ziehen = Freihand" : Ie ? "● Zielanschluss wählen" : "Objekte · Neonleitungen · Sensoren ziehen" }),
          /* @__PURE__ */ s.jsxs("div", { className: "studio-view-shift", children: [
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Bild X ",
              /* @__PURE__ */ s.jsx("input", { type: "number", step: "10", value: g.canvasShiftX ?? 0, onChange: (r) => E((m) => ({ ...m, canvasShiftX: Number(r.target.value) || 0 })) })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Bild Y ",
              /* @__PURE__ */ s.jsx("input", { type: "number", step: "10", value: g.canvasShiftY ?? 0, onChange: (r) => E((m) => ({ ...m, canvasShiftY: Number(r.target.value) || 0 })) })
            ] })
          ] }),
          Ie && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            le(null), ie("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ s.jsx(
          yg,
          {
            plant: g,
            states: h,
            editing: !0,
            selectedDevice: b,
            selectedLine: B,
            selectedFreeLine: z,
            drawing: q,
            drawingPoints: he,
            onDrawPoint: (r) => J((m) => m.length < 40 ? [...m, r] : m),
            onDrawStroke: (r) => Pn(r),
            onPickFreeLine: _t,
            onMoveFreePoint: (r, m, S) => E((G) => ({ ...G, freeLines: (G.freeLines || []).map((W) => W.id === r ? { ...W, points: W.points.map(($, qe) => qe === m ? S : $) } : W) })),
            onPickHouseAddon: (r, m) => {
              w(r), pe(m), xe(!1), j(!0);
            },
            onMoveHouseAddon: (r, m, S, G) => E((W) => ({ ...W, devices: W.devices.map(($) => $.id === r ? { ...$, houseAddons: ($.houseAddons || []).map((qe) => qe.id === m ? { ...qe, x: S, y: G } : qe) } : $) })),
            onPickDevice: ia,
            onPickLine: Hu,
            onPickPort: Mt,
            onConnectPorts: Uu,
            portEditing: ee && !!b,
            onMovePort: (r, m, S, G) => E((W) => ({ ...W, devices: W.devices.map(($) => $.id === r ? { ...$, ports: $.ports.map((qe) => qe.id === m ? { ...qe, x: S, y: G } : qe) } : $) })),
            onAddPortAt: (r, m, S) => E((G) => ({ ...G, devices: G.devices.map((W) => {
              var $;
              return W.id === r ? { ...W, ports: [...W.ports, { id: Ni(), label: "Bildanschluss", medium: (($ = Kl.find((qe) => qe.id === W.type)) == null ? void 0 : $.kind) === "electric" ? "electric" : "thermal", role: "neutral", side: "left", height: 50, x: m, y: S }] } : W;
            }) })),
            onPickLineSensor: (r, m) => {
              L(r), j(!0);
            },
            onMoveDevice: (r, m, S) => E((G) => {
              const W = G.devices.find((ht) => ht.id === r);
              if (!W) return G;
              const $ = m - W.x, qe = S - W.y;
              return { ...G, devices: G.devices.map((ht) => ht.id === r ? { ...ht, x: m, y: S } : W.type === "gebaude" && ht.parentId === r ? { ...ht, x: ht.x + $, y: ht.y + qe } : ht) };
            }),
            onAssignParent: (r, m) => E((S) => ({ ...S, devices: S.devices.map((G) => G.id === r ? { ...G, parentId: m } : G) })),
            onResizeDevice: (r, m, S) => E((G) => ({ ...G, devices: G.devices.map((W) => W.id === r ? { ...W, width: m, height: S } : W) })),
            onMoveWaypoint: (r, m, S) => E((G) => ({ ...G, lines: G.lines.map((W) => W.id === r ? { ...W, waypoints: W.waypoints.map(($, qe) => qe === m ? S : $) } : W) })),
            onAddWaypoint: (r, m) => E((S) => ({ ...S, lines: S.lines.map((G) => G.id === r ? { ...G, waypoints: [...G.waypoints, m] } : G) }))
          }
        ) }),
        Se && /* @__PURE__ */ s.jsxs("div", { className: "studio-bottom-preview", children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Vorschau der unteren Kacheln" }),
          /* @__PURE__ */ s.jsxs("div", { className: "studio-bottom-preview-grid", children: [
            (((ls = g.bottomPanel) == null ? void 0 : ls.tiles) || []).filter((r) => r.enabled !== !1).map((r) => /* @__PURE__ */ s.jsxs("div", { className: "studio-bottom-preview-tile " + (r.size || "small"), children: [
              /* @__PURE__ */ s.jsx("span", { children: r.category || "energie" }),
              /* @__PURE__ */ s.jsx("b", { children: r.title }),
              /* @__PURE__ */ s.jsx("small", { children: r.kind === "link" ? r.path || "Dashboard" : r.kind === "text" ? r.text || "Infotext" : r.kind === "group" ? (r.entityIds || []).filter(Boolean).length + " Sensoren" : r.entityId || "Sensor auswählen" })
            ] }, r.id)),
            !(((en = g.bottomPanel) == null ? void 0 : en.tiles) || []).some((r) => r.enabled !== !1) && /* @__PURE__ */ s.jsx("span", { children: "Füge rechts eine Kachel hinzu." })
          ] })
        ] }),
        /* @__PURE__ */ s.jsx("div", { className: "studio-message", children: ke })
      ] }),
      ul && /* @__PURE__ */ s.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ s.jsx("h3", { children: Se ? "Glas-Kacheln" : re ? "Seitenleiste" : "Eigenschaften" }),
        Se ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form studio-bottom-editor", children: [
          /* @__PURE__ */ s.jsx("p", { className: "studio-kind", children: "Zusätzliche Kacheln unter dem Anlagenbild · individuell pro Energy-Studio-Karte" }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Überschrift anzeigen" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: ((is = g.bottomPanel) == null ? void 0 : is.showHeading) !== !1, onChange: (r) => Re({ showHeading: r.target.checked }) })
          ] }),
          ((as = g.bottomPanel) == null ? void 0 : as.showHeading) !== !1 && /* @__PURE__ */ s.jsxs("label", { children: [
            "Bereichstitel",
            /* @__PURE__ */ s.jsx("input", { value: (($l = g.bottomPanel) == null ? void 0 : $l.heading) || "Auf einen Blick", onChange: (r) => Re({ heading: r.target.value }) })
          ] }),
          /* @__PURE__ */ s.jsx("strong", { children: "Neue Kachel hinzufügen" }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-bottom-add-buttons", children: [["sensor", "Livewert"], ["chart", "Diagramm"], ["group", "Mehrfachwerte"], ["text", "Text"], ["link", "Navigation"]].map(([r, m]) => /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => Jl(r), children: [
            "＋ ",
            m
          ] }, r)) }),
          /* @__PURE__ */ s.jsx("small", { children: "Sensor- und Diagrammkacheln öffnen beim Anklicken ihre Details. Navigationskacheln wechseln zu einer HA-Dashboard-Adresse." }),
          (((Nt = g.bottomPanel) == null ? void 0 : Nt.tiles) || []).map((r, m) => {
            var S, G, W;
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
                /* @__PURE__ */ s.jsx("button", { type: "button", disabled: m === (((S = g.bottomPanel) == null ? void 0 : S.tiles) || []).length - 1, onClick: () => xl(m, 1), children: "↓ Nach unten" }),
                /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: () => Re({ tiles: g.bottomPanel.tiles.filter(($) => $.id !== r.id) }), children: "Entfernen" })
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
                    /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: ((ht = r.entityIds) == null ? void 0 : ht[qe]) || "", onChange: (ln) => {
                      const Pl = [...r.entityIds || []];
                      for (; Pl.length <= qe; ) Pl.push("");
                      Pl[qe] = ln.target.value, Ze(r.id, { entityIds: Pl });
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
          !(((rl = g.bottomPanel) == null ? void 0 : rl.tiles) || []).length && /* @__PURE__ */ s.jsx("p", { className: "studio-empty", children: "Hier erscheinen deine zusätzlichen Karten, zum Beispiel PV-Ertrag, Speichertemperatur oder der Link zur Heizungsseite." })
        ] }) : re ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form studio-sidebar-editor", children: [
          /* @__PURE__ */ s.jsx("p", { className: "studio-kind", children: "Sidebar · eigene Einstellungen pro Dashboard-Karte" }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Breite: ",
            ((Tt = g.sidebar) == null ? void 0 : Tt.width) || 205,
            " px",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((ns = g.sidebar) == null ? void 0 : ns.width) || 205, onChange: (r) => V({ width: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: ((ss = g.sidebar) == null ? void 0 : ss.showAuto) !== !1, onChange: (r) => V({ showAuto: r.target.checked }) })
          ] }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            const r = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            V({ showAuto: !1, widgets: g.devices.filter((m) => r.includes(m.type)).map((m) => ({ id: Ni(), kind: "device", title: m.name, deviceId: m.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((r) => /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => {
            var m;
            return V({ widgets: [...((m = g.sidebar) == null ? void 0 : m.widgets) || [], { id: Ni(), kind: r, title: r === "device" ? "Gerät" : r === "sensor" ? "Livewert" : r === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            r === "device" ? "Gerät" : r === "sensor" ? "Sensor" : r === "clock" ? "Uhrzeit" : "Text"
          ] }, r)) }),
          (((us = g.sidebar) == null ? void 0 : us.widgets) || []).map((r, m) => /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ s.jsxs("strong", { children: [
                m + 1,
                ". ",
                r.title
              ] }),
              /* @__PURE__ */ s.jsx("button", { title: "Entfernen", type: "button", onClick: () => V({ widgets: g.sidebar.widgets.filter((S) => S.id !== r.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ s.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.enabled !== !1, onChange: (S) => fe(r.id, { enabled: S.target.checked }) })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ s.jsx("input", { value: r.title, onChange: (S) => fe(r.id, { title: S.target.value }) })
            ] }),
            r.kind === "device" && /* @__PURE__ */ s.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ s.jsxs("select", { value: r.deviceId || "", onChange: (S) => fe(r.id, { deviceId: S.target.value }), children: [
                /* @__PURE__ */ s.jsx("option", { value: "", children: "Bitte auswählen" }),
                g.devices.map((S) => /* @__PURE__ */ s.jsx("option", { value: S.id, children: S.name }, S.id))
              ] })
            ] }),
            r.kind === "sensor" && /* @__PURE__ */ s.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: r.entityId || "", onChange: (S) => fe(r.id, { entityId: S.target.value }) })
            ] }),
            r.kind === "text" && /* @__PURE__ */ s.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ s.jsx("textarea", { rows: 3, value: r.text || "", maxLength: 400, onChange: (S) => fe(r.id, { text: S.target.value }) })
            ] }),
            /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ s.jsx("button", { type: "button", disabled: m === 0, onClick: () => {
                const S = [...g.sidebar.widgets];
                [S[m - 1], S[m]] = [S[m], S[m - 1]], V({ widgets: S });
              }, children: "↑" }),
              /* @__PURE__ */ s.jsx("button", { type: "button", disabled: m === g.sidebar.widgets.length - 1, onClick: () => {
                const S = [...g.sidebar.widgets];
                [S[m], S[m + 1]] = [S[m + 1], S[m]], V({ widgets: S });
              }, children: "↓" })
            ] })
          ] }, r.id))
        ] }) : C ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ s.jsx("p", { className: "studio-kind", children: (Ai = Kl.find((r) => r.id === C.type)) == null ? void 0 : Ai.label }),
          C.type !== "gebaude" && /* @__PURE__ */ s.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ s.jsxs("select", { value: C.parentId || "", onChange: (r) => U({ parentId: r.target.value || void 0 }), children: [
              /* @__PURE__ */ s.jsx("option", { value: "", children: "Ohne Gruppe" }),
              g.devices.filter((r) => r.type === "gebaude").map((r) => /* @__PURE__ */ s.jsx("option", { value: r.id, children: r.name }, r.id))
            ] })
          ] }),
          C.type === "gebaude" && /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ s.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ s.jsxs("small", { children: [
              g.devices.filter((r) => r.parentId === C.id).length,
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
                var S;
                const m = (S = r.currentTarget.files) == null ? void 0 : S[0];
                m && $t("day", m), r.currentTarget.value = "";
              } })
            ] }),
            ((_i = C.houseImages) == null ? void 0 : _i.day) && /* @__PURE__ */ s.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ s.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => U({ houseImages: { ...C.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ s.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (r) => {
                var S;
                const m = (S = r.currentTarget.files) == null ? void 0 : S[0];
                m && $t("night", m), r.currentTarget.value = "";
              } })
            ] }),
            ((Ci = C.houseImages) == null ? void 0 : Ci.night) && /* @__PURE__ */ s.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ s.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => U({ houseImages: { ...C.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ s.jsxs("select", { value: ((bl = C.houseImages) == null ? void 0 : bl.mode) || "auto", onChange: (r) => U({ houseImages: { ...C.houseImages, mode: r.target.value } }), children: [
                /* @__PURE__ */ s.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ s.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ s.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((Oi = C.houseImages) == null ? void 0 : Oi.mode) || "auto") === "auto" && /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "23", value: ((Fl = C.houseImages) == null ? void 0 : Fl.dayFrom) ?? 7, onChange: (r) => U({ houseImages: { ...C.houseImages, dayFrom: Math.min(23, Math.max(0, Number(r.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "23", value: ((tn = C.houseImages) == null ? void 0 : tn.nightFrom) ?? 19, onChange: (r) => U({ houseImages: { ...C.houseImages, nightFrom: Math.min(23, Math.max(0, Number(r.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ s.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ s.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ s.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ s.jsx("div", { className: "studio-addon-actions", children: Object.keys(bc).filter((r) => r !== "pv").map((r) => /* @__PURE__ */ s.jsxs("button", { type: "button", onClick: () => U({ houseAddons: [...C.houseAddons || [], { id: Ni(), kind: r, label: bc[r] + " " + ((C.houseAddons || []).filter((m) => m.kind === r).length + 1), x: r === "sensor" ? 45 : r === "wallbox" ? 79 : r === "klima" ? 65 : r === "grid" ? 10 : 65, y: r === "sensor" ? 48 : r === "wallbox" ? 70 : r === "klima" ? 74 : r === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              bc[r]
            ] }, r)) }),
            (C.houseAddons || []).map((r) => /* @__PURE__ */ s.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ s.jsxs("summary", { children: [
                ce === r.id ? "◎ " : r.enabled === !1 ? "○ " : "● ",
                r.label
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ s.jsx("input", { value: r.label, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, label: m.target.value } : S) }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ s.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.enabled !== !1, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, enabled: m.target.checked } : S) }) })
              ] }),
              /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "100", value: r.x, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, x: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : S) }) })
                ] }),
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "100", value: r.y, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, y: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : S) }) })
                ] })
              ] }),
              r.kind !== "sensor" && r.kind !== "pv" && /* @__PURE__ */ s.jsxs("label", { children: [
                "Symbolgröße ",
                r.size || 1,
                "×",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: r.size || 1, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, size: Number(m.target.value) } : S) }) })
              ] }),
              r.kind !== "sensor" && /* @__PURE__ */ s.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "Sockel"], ["frame", "Rahmen"]].map(([m, S]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: (r.visualStyle || "free") === m ? "active" : "", onClick: () => U({ houseAddons: C.houseAddons.map((G) => G.id === r.id ? { ...G, visualStyle: m } : G) }), children: S }, m)) }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Deckkraft: ",
                Math.round((r.visualOpacity ?? 1) * 100),
                " %",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((r.visualOpacity ?? 1) * 100), onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, visualOpacity: Number(m.target.value) / 100 } : S) }) })
              ] }),
              r.kind !== "sensor" && /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ s.jsx("span", { children: "Objektschatten" }),
                /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.visualShadow !== !1, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, visualShadow: m.target.checked } : S) }) })
              ] }),
              r.kind === "sensor" && /* @__PURE__ */ s.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ s.jsx("select", { value: r.display || "value", onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, display: m.target.value } : S) }), children: Object.entries(_u).map(([m, S]) => /* @__PURE__ */ s.jsx("option", { value: m, children: S }, m)) })
              ] }),
              r.kind === "pv" && /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "1", max: "12", value: r.cols || 4, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, cols: Math.min(12, Math.max(1, Number(m.target.value) || 1)) } : S) }) })
                ] }),
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "1", max: "8", value: r.rows || 2, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, rows: Math.min(8, Math.max(1, Number(m.target.value) || 1)) } : S) }) })
                ] })
              ] }),
              r.kind === "sensor" && /* @__PURE__ */ s.jsxs("label", { children: [
                "Sensorgröße ",
                (r.size || 1).toFixed(1),
                "×",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: r.size || 1, onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, size: Number(m.target.value) } : S) }) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: r.entityId || "", onChange: (m) => U({ houseAddons: C.houseAddons.map((S) => S.id === r.id ? { ...S, entityId: m.target.value } : S) }) })
              ] }),
              /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: () => U({ houseAddons: C.houseAddons.filter((m) => m.id !== r.id) }), children: "Element entfernen" })
            ] }, r.id))
          ] }),
          C.type !== "wohnhaus" && C.type !== "gebaude" && /* @__PURE__ */ s.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ s.jsx("strong", { children: "Gerendertes 3D-Objekt" }),
            /* @__PURE__ */ s.jsx("small", { children: "Hier kannst du eine freigestellte PNG- oder WebP-Grafik nutzen. Sie ersetzt die bisherige SVG-Zeichnung und bleibt zusammen mit der Anlage gespeichert." }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Eigene 3D-Grafik hochladen",
              /* @__PURE__ */ s.jsx("input", { type: "file", accept: "image/png,image/webp,image/jpeg", onChange: (r) => {
                var S;
                const m = (S = r.currentTarget.files) == null ? void 0 : S[0];
                m && Wl(m), r.currentTarget.value = "";
              } })
            ] }),
            C.artImage && /* @__PURE__ */ s.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ s.jsx("span", { children: "✓ Gerenderte Grafik aktiv" }),
              /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => U({ artImage: void 0 }), children: "SVG verwenden" })
            ] })
          ] }),
          /* @__PURE__ */ s.jsx("h4", { children: "Darstellung" }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([r, m]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: (C.visualStyle || "free") === r ? "active" : "", onClick: () => U({ visualStyle: r }), children: m }, r)) }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Deckkraft: ",
            Math.round((C.visualOpacity ?? 1) * 100),
            " %",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((C.visualOpacity ?? 1) * 100), onChange: (r) => U({ visualOpacity: Number(r.target.value) / 100 }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Weicher Objektschatten" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: C.visualShadow !== !1, onChange: (r) => U({ visualShadow: r.target.checked }) })
          ] }),
          /* @__PURE__ */ s.jsx("small", { children: "Freigestellt: nur das Objekt. Sockel: 3D-Plattform. Rahmen: dunkle Glas-Kachel. Alle Einstellungen gelten nur für dieses Objekt." }),
          /* @__PURE__ */ s.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ s.jsx("input", { value: C.name, onChange: (r) => U({ name: r.target.value }) })
          ] }),
          C.entityId && /* @__PURE__ */ s.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ s.jsx("select", { value: C.display || "value", onChange: (r) => U({ display: r.target.value }), children: Object.entries(_u).map(([r, m]) => /* @__PURE__ */ s.jsx("option", { value: r, children: m }, r)) })
          ] }),
          C.type === "wohnhaus" && /* @__PURE__ */ s.jsxs("label", { children: [
            "Hausgröße ",
            /* @__PURE__ */ s.jsxs("span", { children: [
              Math.round(C.width),
              " px"
            ] }),
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "300", max: "950", step: "10", value: C.width, onChange: (r) => U({ width: Number(r.target.value), height: Math.round(Number(r.target.value) * 0.68) }) })
          ] }),
          C.type !== "gebaude" && /* @__PURE__ */ s.jsxs("label", { children: [
            "Sensorgröße: ",
            (C.sensorScale ?? 1).toFixed(1),
            "×",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: ".3", max: "3", step: ".1", value: C.sensorScale ?? 1, onChange: (r) => U({ sensorScale: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ s.jsx(ig, { value: C.width, min: 65, max: 950, onCommit: (r) => U({ width: r }) }, C.id + "-w")
            ] }),
            /* @__PURE__ */ s.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ s.jsx(ig, { value: C.height, min: 70, max: 650, onCommit: (r) => U({ height: r }) }, C.id + "-h")
            ] })
          ] }),
          (lg(C.type) || C.type === "wassertank") && /* @__PURE__ */ s.jsxs("label", { children: [
            C.type === "wassertank" ? "Tankvolumen (L)" : "Speichervolumen (L)",
            /* @__PURE__ */ s.jsx("input", { type: "number", min: "1", value: C.volumeLiters || 0, onChange: (r) => U({ volumeLiters: Number(r.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(C.type) && /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: C.showStatus !== !1, onChange: (r) => U({ showStatus: r.target.checked }) })
          ] }),
          C.type === "wassertank" && /* @__PURE__ */ s.jsx("small", { children: "Regenwasser-/Brauchwassertank. Der Hauptsensor kann z. B. sensor.regenwasser_fuellstand (%, L oder m³) sein." }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            C.type === "wassertank" ? "Füllstandsensor" : "Hauptsensor",
            " ",
            /* @__PURE__ */ s.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: C.entityId || "", onChange: (r) => U({ entityId: r.target.value }) })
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
                /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => Pa(r.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ s.jsx("input", { value: r.label, onChange: (m) => Ut(r.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ s.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ s.jsxs("select", { value: r.role, disabled: r.medium === "electric", onChange: (m) => Ut(r.id, { role: m.target.value }), children: [
                    /* @__PURE__ */ s.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ s.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ s.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Seite (alte Anschlüsse)",
                  /* @__PURE__ */ s.jsxs("select", { disabled: r.x !== void 0, value: r.side, onChange: (m) => Ut(r.id, { side: m.target.value }), children: [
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
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "100", value: r.x, onChange: (m) => Ut(r.id, { x: Math.min(100, Math.max(0, Number(m.target.value))) }) })
                ] }),
                /* @__PURE__ */ s.jsxs("label", { children: [
                  "Bild Y (%)",
                  /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "100", value: r.y, onChange: (m) => Ut(r.id, { y: Math.min(100, Math.max(0, Number(m.target.value))) }) })
                ] })
              ] }),
              r.x === void 0 && /* @__PURE__ */ s.jsxs("label", { children: [
                "Randposition ",
                r.height,
                "%",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: r.height, onChange: (m) => Ut(r.id, { height: Number(m.target.value) }) })
              ] }),
              r.x === void 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => Ut(r.id, { x: 50, y: 50 }), children: "Im Bild positionieren" })
            ] }, r.id)),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Fa, children: "＋ Anschluss" })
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
                /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => U({ temperatures: C.temperatures.filter((m) => m.id !== r.id) }), title: "Messpunkt entfernen", children: "×" })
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
                /* @__PURE__ */ s.jsx("select", { value: r.display || "value", onChange: (m) => ol(r.id, { display: m.target.value }), children: Object.entries(_u).map(([m, S]) => /* @__PURE__ */ s.jsx("option", { value: m, children: S }, m)) })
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
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => U({ temperatures: [...C.temperatures, { id: Ni(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: ki, children: "✕ Löschen" })
        ] }) : k ? /* @__PURE__ */ s.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ s.jsx("p", { className: "studio-kind", children: "Freie Neonleitung" }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ s.jsx("input", { value: k.name, onChange: (r) => Z({ name: r.target.value }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Farbe",
            /* @__PURE__ */ s.jsx("input", { type: "color", value: k.color, onChange: (r) => Z({ color: r.target.value }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { children: [
            "Breite ",
            k.width,
            "px",
            /* @__PURE__ */ s.jsx("input", { type: "range", min: "1", max: "20", value: k.width, onChange: (r) => Z({ width: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ s.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ s.jsx("span", { children: "Neon-Leuchten" }),
            /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: k.glow !== !1, onChange: (r) => Z({ glow: r.target.checked }) })
          ] }),
          /* @__PURE__ */ s.jsx("strong", { children: "Leitungsführung" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => Z({ points: [...k.points, { x: Math.round(k.points.at(-1).x + 40), y: Math.round(k.points.at(-1).y + 25) }] }), children: "＋ Weiteren Punkt hinzufügen" }),
          k.points.map((r, m) => /* @__PURE__ */ s.jsx("div", { className: "studio-subpanel", children: /* @__PURE__ */ s.jsxs("div", { className: "studio-subhead", children: [
            /* @__PURE__ */ s.jsxs("span", { children: [
              "Punkt ",
              m + 1,
              " (",
              Math.round(r.x),
              " / ",
              Math.round(r.y),
              ")"
            ] }),
            /* @__PURE__ */ s.jsx("button", { type: "button", disabled: k.points.length <= 2, onClick: () => Z({ points: k.points.filter((S, G) => G !== m) }), children: "×" })
          ] }) }, m)),
          /* @__PURE__ */ s.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: ki, children: "Leitung entfernen" })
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
            const r = g.devices.find((S) => S.id === I.fromId), m = g.devices.find((S) => S.id === I.toId);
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
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => X({ waypoints: I.waypoints.filter((S, G) => G !== m) }), children: "×" })
          ] }, m)),
          /* @__PURE__ */ s.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ s.jsxs("summary", { children: [
              "◎ Sensoren (",
              I.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => X(W0(I)), children: "＋ Sensor an Leitung" }),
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
                /* @__PURE__ */ s.jsx("select", { value: r.display || "value", onChange: (m) => Il(r.id, { display: m.target.value }), children: Object.entries(_u).map(([m, S]) => /* @__PURE__ */ s.jsx("option", { value: m, children: S }, m)) })
              ] }),
              /* @__PURE__ */ s.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(r.position * 100),
                "%",
                /* @__PURE__ */ s.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(r.position * 100), onChange: (m) => Il(r.id, { position: Number(m.target.value) / 100 }) })
              ] })
            ] }, r.id))
          ] }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-danger", onClick: ki, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ s.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ s.jsx("datalist", { id: "studio-entities", children: we.map(([r, m]) => {
          var S;
          return /* @__PURE__ */ s.jsx("option", { value: r, label: ((S = m.attributes) == null ? void 0 : S.friendly_name) || r }, r);
        }) }),
        Y && /* @__PURE__ */ s.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ s.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ s.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ s.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => te((r) => !r), children: Y ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const jg = ':host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}:host{--es-bg:#151827;--es-panel:#1c2633;--es-border:#303f50}ha-card{background:linear-gradient(140deg,#171927,#141725 65%,#131825);border-color:#292f42}.es-flow-layout{border:none;background:transparent;gap:10px;overflow:visible;margin-top:3px}.es-flow-canvas{border:0;border-radius:12px;min-width:0;background:radial-gradient(ellipse at 48% 51%,#1b2133,#171827 58%,#131725)}.es-flow-canvas .es-diagram{background:transparent;border:0;min-height:320px}.es-flow-sidebar{border:1px solid #293749;border-radius:11px;background:linear-gradient(180deg,#1d2636,#151e2c);box-shadow:0 12px 30px #080f1854}.es-flow-sidebar-time,.es-flow-sidebar-text{border:1px solid #2b4154;border-radius:9px;background:#1a2939;padding:12px;margin:2px 0}.es-flow-sidebar-time{display:flex;align-items:center;gap:7px;color:#a6cad3;font-size:11px}.es-flow-sidebar-time strong{margin-left:auto;color:#f5e1ba;font-size:16px}.es-flow-sidebar-text strong{font-size:11px;color:#e3edf6}.es-flow-sidebar-text p{font-size:11px;color:#b1c3d0;white-space:pre-wrap;line-height:1.55;margin:5px 0 0}.es-studio-svg .es-studio-object-view{transition:filter .15s ease}.es-flow-canvas .es-studio-svg{max-height:620px}@container (max-width:620px){.es-flow-layout{overflow:hidden;gap:0}.es-flow-sidebar{width:100%!important;border-radius:9px 9px 0 0;max-height:270px}.es-flow-canvas .es-diagram{min-height:180px}}:host{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.es-head{padding:18px 23px 15px}.es-brand{font-size:17px;letter-spacing:.2px;font-weight:750;gap:11px}.es-status{font-size:12px}.es-page-name{font-size:12px;letter-spacing:.3px;text-transform:none;font-weight:650;color:#b8c6d5;padding:0 23px 16px}.es-storage-state{font-size:12px}.es-open-editor,.es-flow-sidebar-toggle{min-height:39px;font-size:13px;border-radius:11px;padding:9px 13px;background:#26394d;border-color:#3d566d;gap:8px}.es-open-editor:hover,.es-flow-sidebar-toggle:hover{background:#324e60;border-color:#689c9f}.es-flow-layout{gap:13px;margin:2px 14px 16px}.es-flow-sidebar{padding:17px 12px 14px;border-radius:14px;gap:11px;min-width:0}.es-flow-sidebar-head{font-size:15px;letter-spacing:-.1px}.es-flow-sidebar-subtitle,.es-flow-sidebar-empty{font-size:12px}.es-flow-sidebar-list{gap:7px;max-height:430px}.es-flow-sidebar-item{padding:10px;gap:10px;min-height:60px;border-radius:11px;background:#1e3042}.es-flow-sidebar-icon{padding:8px;border-radius:9px}.es-flow-sidebar-item-title{font-size:13px;font-weight:650;line-height:1.35}.es-flow-sidebar-item-title small{font-size:11px;margin-top:3px;color:#9eb4c6}.es-flow-sidebar-item strong{font-size:12px;max-width:95px}.es-flow-sidebar-block h4{font-size:12px}.es-flow-sidebar-addon{font-size:12px;padding:11px 5px}.es-flow-sidebar-addon b{font-size:12px}.es-flow-sidebar-bottom{font-size:10px}.es-flow-sidebar-time,.es-flow-sidebar-text{padding:14px}.es-flow-sidebar-time{font-size:13px}.es-flow-sidebar-time strong{font-size:20px}.es-flow-sidebar-text strong{font-size:13px}.es-flow-sidebar-text p{font-size:12px}.es-object-sheet{font-size:14px;font-family:inherit}.es-object-head{padding:24px}.es-object-head small{font-size:12px;letter-spacing:.8px}.es-object-head h2{font-size:24px;letter-spacing:-.35px}.es-object-head span{font-size:13px}.es-object-scroll{padding:20px 24px 36px}.es-object-scroll h3{font-size:15px;margin-top:24px}.es-object-stat{font-size:14px;padding:14px 9px}.es-object-stat strong{font-size:14px}.es-object-note{font-size:12px;line-height:1.6}.es-sensor-title h3{font-size:22px}.es-sensor-title small{font-size:12px}.es-sensor-primary span{font-size:13px}.es-sensor-primary strong{font-size:30px}.es-sensor-meta span{font-size:13px}.es-sensor-subtitle button,.es-sensor-foot,.es-sensor-note{font-size:12px}.es-mobile-row{font-size:13px}.es-hint{font-size:12px}.es-start-empty strong{font-size:18px}.es-start-empty span,.es-start-empty button{font-size:14px}.es-editor{font-family:inherit;font-size:14px}.es-editor label{font-size:13px}.es-editor input,.es-editor select{font-size:14px;min-height:42px}.es-editor small{font-size:12px}:host button:focus-visible,:host input:focus-visible,:host select:focus-visible{outline:2px solid #80d5bf;outline-offset:2px}@container (max-width:620px){.es-head{padding:15px 14px 12px}.es-brand{font-size:15px}.es-page-name{padding:0 14px 12px;font-size:12px}.es-flow-layout{margin:0 8px 10px}.es-flow-sidebar{padding:12px}.es-flow-sidebar-item{min-height:52px}}.es-flow-layout{align-items:flex-start;gap:14px}.es-flow-sidebar{align-self:flex-start;min-height:0;height:auto;max-height:min(78vh,650px);overflow-y:auto;box-shadow:0 12px 30px #04091432}.es-flow-sidebar-list{max-height:unset;overflow:visible}.es-flow-sidebar-bottom{padding-top:18px;margin-top:8px}.es-flow-canvas{align-self:stretch;min-height:unset;display:block;background:transparent}.es-flow-canvas .es-diagram{min-height:unset;display:block;padding:0 9px}.es-flow-canvas .es-studio-svg{max-height:min(73vh,740px);width:100%;height:auto;overflow:visible}.es-page-name{padding-bottom:10px}.es-hint{margin:0 16px 10px;padding:8px 11px;background:#1a253125;border-top:1px solid #29384722;border-radius:8px}@container (max-width:620px){.es-flow-layout{display:flex;flex-direction:column;align-items:stretch}.es-flow-sidebar{align-self:stretch;max-height:300px;width:100%!important}.es-flow-canvas{align-self:stretch}.es-flow-canvas .es-studio-svg{max-height:60vh}}.es-head-clean{padding:10px 19px;min-height:50px;justify-content:space-between}.es-card-identity{font-family:inherit;font-size:10px;color:#7897a9;font-weight:800;letter-spacing:1.75px;white-space:nowrap}.es-head-clean .es-head-right{gap:10px}.es-head-clean .es-storage-state{font-size:11px;white-space:nowrap;color:#97c5bd}.es-head-clean .es-storage-local{color:#ebc484}.es-head-clean .es-storage-loading{color:#adc0cd}.es-bottom-panel{margin:8px 18px 22px;display:flex;flex-direction:column;gap:12px}.es-bottom-panel-head{display:flex;justify-content:space-between;align-items:center;color:#e9f1f5;font-weight:700;font-size:15px;letter-spacing:-.15px;padding:2px 3px}.es-bottom-panel-head span:last-child{font-size:11px;color:#7899a9;font-weight:500;letter-spacing:.3px}.es-bottom-tile-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}.es-glass-tile{--es-tile-accent:#89cabc;position:relative;min-width:0;min-height:135px;padding:16px 18px 17px;border-radius:17px;border:1px solid #718a9a42;box-shadow:0 10px 27px #03081626,inset 0 1px #ffffff17;background:linear-gradient(133deg,#6e87931c,#465a6812 48%,#101b2825),#1a263382;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#eaf3f7;display:flex;flex-direction:column;gap:6px;font:inherit;text-decoration:none;text-align:left;overflow:hidden}.es-glass-tile:before{content:"";position:absolute;inset:0 auto auto 15px;height:2px;width:55px;background:var(--es-tile-accent);opacity:.85;box-shadow:0 0 12px var(--es-tile-accent);border-radius:8px}.es-glass-tile-action{cursor:pointer;transition:border-color .15s,background .15s,transform .15s}.es-glass-tile-action:hover{border-color:#9bd3c285;background-color:#243547c9;transform:translateY(-2px)}.es-glass-tile-action:focus-visible{outline:2px solid #7fdcc6;outline-offset:3px}.es-glass-tile-medium{grid-column:span 2}.es-glass-tile-wide{grid-column:span 4}.es-glass-tile-top{display:flex;gap:9px;align-items:center;color:#abc1ca;min-height:23px}.es-glass-tile-icon{display:inline-flex;color:var(--es-tile-accent)}.es-glass-tile-category{font-size:10px;text-transform:uppercase;letter-spacing:1.05px;font-weight:650}.es-glass-tile-link-icon{margin-left:auto;color:var(--es-tile-accent)}.es-glass-tile-heading{font-size:14px;line-height:1.45;font-weight:660;letter-spacing:-.1px;overflow-wrap:anywhere}.es-glass-tile-reading{font-size:25px;line-height:1.25;color:#eff8f8;letter-spacing:-.8px;font-weight:730;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;margin-top:3px}.es-glass-tile-chart{min-height:175px}.es-glass-tile-chart .es-glass-tile-reading{font-size:22px}.es-tile-sparkline{width:100%;height:auto;max-height:72px;margin-top:auto;overflow:visible}.es-tile-chart-placeholder{font-size:12px;color:#93acbc;padding:15px 0}.es-glass-tile-foot{font-size:10px;color:#83a2b0;margin-top:0}.es-glass-tile-description{font-size:12px;line-height:1.55;color:#b8cbd3;white-space:pre-wrap;overflow-wrap:anywhere;margin:3px 0 0}.es-glass-tile-group{display:flex;flex-direction:column;gap:6px;margin-top:4px}.es-glass-tile-group>div{display:flex;align-items:baseline;justify-content:space-between;gap:10px;border-bottom:1px solid #7192a41f;padding:5px 0}.es-glass-tile-group span{font-size:12px;color:#b4cad4;min-width:0;overflow-wrap:anywhere}.es-glass-tile-group b{color:#e8f4f4;font-size:13px;font-variant-numeric:tabular-nums;white-space:nowrap}.es-glass-tile-group small{font-size:12px;color:#8daabc}@container (max-width:900px){.es-bottom-tile-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.es-glass-tile-wide{grid-column:span 3}}@container (max-width:650px){.es-bottom-tile-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.es-glass-tile-medium,.es-glass-tile-wide{grid-column:span 2}.es-head-clean{padding:9px 13px}.es-card-identity{font-size:9px}.es-bottom-panel{margin:9px 11px 17px}}@container (max-width:380px){.es-bottom-tile-grid{grid-template-columns:minmax(0,1fr)}.es-glass-tile,.es-glass-tile-medium,.es-glass-tile-wide{grid-column:span 1}.es-glass-tile{min-height:115px;padding:14px}}@media(prefers-reduced-motion:reduce){.es-glass-tile-action{transition:none}.es-glass-tile-action:hover{transform:none}}', cx = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}.studio-editor{background:#121928}.studio-toolbar{background:#192534}.studio-editor button.studio-active{color:#c8f2e7;border-color:#528d82;background:#24453f}.studio-editor input[type=file]{font-size:10px;min-width:0;padding:7px;background:#172b38;cursor:pointer}.studio-editor input[type=color]{height:38px;cursor:pointer;padding:3px;background:#162737}.studio-editor textarea{min-width:0;width:100%;background:#121f2c;color:#e3edf6;border:1px solid #405b72;border-radius:6px;padding:8px;resize:vertical;font:inherit}.studio-image-loaded{display:flex;gap:6px;align-items:center;justify-content:space-between;font-size:10px;color:#9be0c3}.studio-image-loaded button{font-size:10px;padding:6px}.studio-house-settings{background:#172a38;border-color:#34546a}.studio-sidebar-editor .studio-subpanel{background:#1b2f3e;border:1px solid #395366}.studio-sidebar-editor .studio-subhead{justify-content:space-between}.studio-house-settings>strong{font-size:12px}.studio-house-settings>small{font-size:10px;line-height:1.6}.es-studio-svg.editing{background:radial-gradient(ellipse at center,#1d2333,#141826 75%)}.studio-canvas{background:radial-gradient(ellipse at center,#1c2030,#111522)}.studio-editor{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.45;letter-spacing:0;color:#e7edf5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.studio-toolbar{padding:15px 19px;gap:9px;background:linear-gradient(180deg,#1d2939,#172231);border-bottom:1px solid #29394a}.studio-toolbar-title strong{font-size:16px;letter-spacing:.75px;font-weight:750}.studio-toolbar-title span{font-size:12px;letter-spacing:.4px}.studio-toolbar-count{font-size:12px;color:#a6b9c9}.studio-editor button,.studio-editor .studio-import{font-size:13px;font-weight:550;padding:10px 12px;min-height:40px;border-radius:11px;border:1px solid #385063;background:linear-gradient(180deg,#293b4d,#233344);color:#e5edf5;transition:background .15s ease,border-color .15s ease,transform .15s ease}.studio-editor button:hover,.studio-editor .studio-import:hover{background:#345065;border-color:#5e8190}.studio-editor button:focus-visible,.studio-editor input:focus-visible,.studio-editor select:focus-visible,.studio-editor textarea:focus-visible{outline:2px solid #83c8c0;outline-offset:2px}.studio-editor .studio-save,.studio-editor button.studio-save{background:#477a6d;border-color:#6aab91;color:#f5fff9;font-weight:700}.studio-editor button.studio-save:hover{background:#569281}.studio-editor button.studio-close{border-color:#66515d;background:#332b39}.studio-palette{width:274px;padding:18px 14px;background:#172333}.studio-inspector{width:336px;padding:18px 17px;background:#172333}.studio-palette h3,.studio-inspector h3{font-size:17px;font-weight:725;letter-spacing:-.25px;line-height:1.4;margin-bottom:15px}.studio-palette-count{font-size:12px;padding:3px 8px}.studio-palette .studio-search{min-height:44px;font-size:14px;padding:10px 12px;border-radius:12px}.studio-category-nav{gap:7px;margin-bottom:19px}.studio-category-nav button,.studio-editor .studio-category-nav button{font-size:12px;font-weight:580;min-height:43px;padding:10px 9px;border-radius:10px;background:#203044}.studio-category-nav button.active,.studio-editor .studio-category-nav button.active{background:#23453f;border-color:#538778;color:#d9f9e9}.studio-catalog{gap:20px}.studio-catalog-section h4,.studio-inspector h4{font-size:11px;letter-spacing:.7px;font-weight:750;color:#a4b9c8}.studio-catalog-items{gap:7px}.studio-catalog-items button,.studio-editor .studio-catalog-items button{padding:12px 10px;min-height:48px;font-size:13px;font-weight:570;background:#1e3041;border:1px solid #35485a;border-radius:11px}.studio-item-symbol{font-size:20px;width:28px;color:#a5d4cb}.studio-item-add{font-size:18px}.studio-work-header{padding:13px 17px;background:#182638;gap:12px}.studio-work-header strong{font-size:15px;font-weight:700}.studio-work-header span{font-size:12px}.studio-message{padding:12px 16px;font-size:12px;line-height:1.5;min-height:44px}.studio-inspector-form{gap:13px}.studio-inspector-form>label,.studio-subpanel label,.studio-addon>label,.studio-sidebar-editor label{font-size:13px;color:#c1d0dd;gap:7px;line-height:1.4}.studio-inspector-form input,.studio-inspector-form select,.studio-inspector-form textarea,.studio-subpanel input,.studio-subpanel select,.studio-subpanel textarea{font-size:14px;min-height:43px;padding:10px 11px;background:#111e2c;border:1px solid #43576a;border-radius:10px;color:#edf4fb}.studio-inspector-form input[type=range],.studio-subpanel input[type=range]{min-height:24px;padding:0;accent-color:#79c7af}.studio-inspector-form input[type=checkbox],.studio-subpanel input[type=checkbox]{min-height:20px;width:20px;height:20px;accent-color:#79c7af}.studio-inspector-form input[type=file],.studio-subpanel input[type=file]{font-size:12px}.studio-inspector-form h4,.studio-legend h4{font-size:12px;font-weight:740;margin:16px 0 0}.studio-kind{font-size:13px;font-weight:660;background:#24374a;border:1px solid #354c5d;padding:11px 12px;border-radius:10px}.studio-columns{gap:10px}.studio-subpanel{padding:13px;gap:11px;border-radius:12px;background:#1f3042;border-color:#3b4e60}.studio-subhead strong{font-size:13px}.studio-setting-row{padding:12px 13px;border-radius:11px}.studio-accordion{padding:11px;border-radius:12px;gap:10px;background:#1d3043}.studio-accordion>summary{font-size:13px;padding:10px 6px}.studio-editor .studio-addon-actions button{font-size:12px;min-height:48px;padding:9px}.studio-house-settings>strong{font-size:14px}.studio-house-settings>small,.studio-sidebar-editor small,.studio-palette p{font-size:12px;line-height:1.6;color:#adc0cd}.studio-empty{font-size:13px;line-height:1.7}.studio-image-loaded{font-size:12px}.studio-editor .studio-subhead button{font-size:17px;min-height:32px}@media(max-width:1100px){.studio-palette{width:245px}.studio-inspector{width:300px}}@media(max-width:750px){.studio-toolbar{padding:10px}.studio-palette{position:absolute;width:min(290px,86vw);top:0;bottom:0;z-index:5}.studio-inspector{position:absolute;width:min(332px,90vw);top:0;bottom:0;z-index:5}.studio-toolbar-title strong{font-size:14px}}.studio-graphics-gallery{flex:1;min-height:0;display:flex;flex-direction:column;background:#141e2b;color:#e8f0f7}.studio-graphics-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:20px 25px;border-bottom:1px solid #2d4154;background:linear-gradient(180deg,#1d2b3c,#152131)}.studio-graphics-head small{color:#7ac4b2;letter-spacing:1.2px;font-size:11px;font-weight:700}.studio-graphics-head h2{margin:4px 0;font-size:23px;letter-spacing:-.3px}.studio-graphics-head p{margin:0;color:#a6bbc9;font-size:13px;line-height:1.5}.studio-graphics-head button{display:flex;align-items:center;gap:7px;white-space:nowrap}.studio-graphics-scroll{overflow:auto;flex:1;padding:20px 25px 35px}.studio-graphics-section{margin:0 0 25px}.studio-graphics-section h3{margin:0 0 13px;font-size:15px;font-weight:750;color:#c5d5df}.studio-graphics-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:13px}.studio-graphic-card{min-width:0;background:linear-gradient(160deg,#203247,#1b2939);border:1px solid #344d60;border-radius:15px;padding:14px;display:flex;flex-direction:column;align-items:center;gap:10px;transition:border-color .15s,background .15s}.studio-graphic-card:hover{border-color:#6baca2;background:linear-gradient(160deg,#28445a,#1c3442)}.studio-graphic-art{height:130px;width:100%;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#2c4053 2%,transparent 73%)}.studio-graphic-art svg{width:140px;height:115px;max-width:100%;overflow:visible}.studio-graphic-name{font-size:13px;text-align:center;font-weight:650;min-height:22px}.studio-editor .studio-graphic-card button{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;background:#29483f;border:1px solid #417765;color:#c8f6df;font-size:12px}.studio-editor .studio-graphic-card button:hover{background:#356655}@media(max-width:750px){.studio-graphics-head{padding:14px;flex-direction:column}.studio-graphics-scroll{padding:14px}.studio-graphics-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.studio-graphic-art{height:100px}.studio-graphic-art svg{width:115px;height:94px}}.studio-presentation{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.studio-editor .studio-presentation button{font-size:11px;padding:8px 4px;line-height:1.2;min-height:43px;background:#1a2c3c;border-color:#38536a}.studio-editor .studio-presentation button.active{background:#315c54;border-color:#7bccb6;color:#e5fff2}.studio-gallery-appearance{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:13px 25px;background:#1a2938;border-bottom:1px solid #344757}.studio-gallery-appearance>span{font-size:12px;font-weight:650;color:#c2d6e0}.studio-gallery-choices{display:flex;gap:6px;flex-wrap:wrap}.studio-editor .studio-gallery-choices button{font-size:11px;min-height:33px;padding:7px 10px}.studio-editor .studio-gallery-choices button.active{background:#356158;color:#e1fff5;border-color:#76c0b5}.studio-gallery-appearance label{display:flex;align-items:center;gap:7px;margin-left:auto;font-size:12px}.studio-gallery-appearance input[type=range]{width:130px;accent-color:#79d9be}.studio-zoom-control{display:flex;align-items:center;gap:8px;font-size:12px;color:#b9d1db;white-space:nowrap;margin-left:auto}.studio-zoom-control input[type=range]{width:105px;accent-color:#74c9b8}.studio-view-shift{display:flex;align-items:center;gap:7px}.studio-view-shift label{display:flex;align-items:center;gap:4px;color:#b6c8d7;font-size:11px}.studio-view-shift input{width:63px;height:30px;font-size:12px;padding:4px 5px;background:#1a2939;border:1px solid #435b6d;color:#e8f4f9;border-radius:6px}@media(max-width:1100px){.studio-view-shift{display:none}}.studio-bottom-editor{gap:13px}.studio-bottom-add-buttons{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.studio-editor .studio-bottom-add-buttons button{font-size:12px;text-align:left;min-height:47px;background:#233c4b;border-color:#42716c}.studio-bottom-tile-editor{background:#1c3041;border:1px solid #435c6e;border-radius:12px;padding:11px;margin-top:2px}.studio-bottom-tile-editor>summary{display:flex;align-items:center;gap:7px;cursor:pointer;font-size:13px;font-weight:640;min-height:34px}.studio-bottom-tile-editor>summary::marker{font-size:10px}.studio-bottom-tile-index{display:inline-flex;align-items:center;justify-content:center;flex:none;border:1px solid #587b8a;background:#27475a;color:#cce2e5;border-radius:7px;min-width:25px;height:25px;font-size:11px}.studio-tile-meta{margin-left:auto;font-size:10px;font-weight:500;color:#86adae}.studio-bottom-edit-controls{display:flex;gap:5px;margin:9px 0}.studio-bottom-edit-controls button,.studio-editor .studio-bottom-edit-controls button{font-size:11px;padding:6px 7px;min-height:31px;flex:1}.studio-bottom-tile-editor label{display:flex;flex-direction:column;font-size:12px;gap:6px;margin:10px 0}.studio-bottom-tile-editor label.studio-setting-row{flex-direction:row}.studio-bottom-group-inputs{display:flex;flex-direction:column;gap:4px;padding-top:8px;border-top:1px solid #49677944}.studio-bottom-group-inputs strong{font-size:12px}.studio-bottom-preview{border-top:1px solid #31495c;padding:15px;display:flex;flex-direction:column;gap:12px;background:#152132}.studio-bottom-preview>strong{font-size:13px;color:#adcad6}.studio-bottom-preview-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-items:stretch}.studio-bottom-preview-tile{min-width:0;border:1px solid #68889b6b;background:linear-gradient(150deg,#506d8340,#1b314345);border-radius:11px;padding:11px;min-height:76px;display:flex;flex-direction:column;gap:5px}.studio-bottom-preview-tile.medium{grid-column:span 2}.studio-bottom-preview-tile.wide{grid-column:span 4}.studio-bottom-preview-tile span{font-size:9px;letter-spacing:.6px;text-transform:uppercase;color:#8fc5b7}.studio-bottom-preview-tile b{font-size:12px;color:#edf6f7;overflow-wrap:anywhere}.studio-bottom-preview-tile small{font-size:10px;color:#92afbe;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@media(max-width:900px){.studio-bottom-preview-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.studio-bottom-preview-tile.wide{grid-column:span 2}}';
function vc(o) {
  return "energy-studio-project-v2:" + (o.project_id || "main");
}
function dx(o) {
  try {
    if (o.plant) {
      const h = K0(o.plant);
      return h.devices.length === 7 && h.pipes.length === 5 && h.devices.every((c) => {
        var g;
        const f = mg.devices.find((p) => p.id === c.id);
        return f && f.type === c.type && f.name === c.name && f.x === c.x && f.y === c.y && !((g = c.bindings) != null && g.primary);
      }) ? structuredClone(yc) : I0(h);
    }
  } catch {
  }
  return structuredClone(yc);
}
function ag(o) {
  try {
    const h = localStorage.getItem(vc(o));
    if (h) {
      const y = $n(JSON.parse(h));
      return y.devices.length === 7 && y.lines.length === 5 && y.devices.every((f) => {
        const g = mg.devices.find((p) => p.id === f.id);
        return g && g.name === f.name && g.x === f.x && g.y === f.y && !f.entityId && !f.parentId && f.temperatures.every((p) => !p.entityId);
      }) ? structuredClone(yc) : y;
    }
  } catch (h) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", h);
  }
  return dx(o);
}
function ng(o, h) {
  var c, f;
  if (!h) return "–";
  const y = (c = o == null ? void 0 : o.states) == null ? void 0 : c[h];
  return !y || ["unknown", "unavailable"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
}
function fx({ config: o, hass: h }) {
  var Ie;
  const [y, c] = _e.useState(null), [f, g] = _e.useState(null), p = _e.useRef(null), [b, w] = _e.useState(() => ag(o)), [B, L] = _e.useState(!1), [z, D] = _e.useState(!0), [q, oe] = _e.useState(""), [he, J] = _e.useState("loading"), [re, xe] = _e.useState(!1), Se = _e.useRef(0), He = _e.useRef(null), Xe = o.project_id || "main";
  _e.useEffect(() => {
    let le = !0;
    const ze = ag(o);
    w(ze), J("loading"), xe(!1), Se.current = 0;
    const $e = h == null ? void 0 : h.callWS;
    if (!$e) {
      J("local");
      return;
    }
    return $e({ type: "energy_studio/get_plant", project_id: Xe }).then((Fe) => {
      le && (Se.current = Fe.revision, Fe.plant && w($n(Fe.plant)), xe(!Fe.plant && ze.devices.length > 0), J("connected"), !Fe.plant && ze.devices.length > 0 ? oe("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : oe(""));
    }).catch(() => {
      le && (J("local"), oe("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      le = !1;
    };
  }, [Xe, h == null ? void 0 : h.callWS]), _e.useEffect(() => {
    const le = He.current;
    le && (B && !le.open && le.showModal(), !B && le.open && le.close());
  }, [B]), _e.useEffect(() => {
    const le = p.current;
    le && (f && !le.open && le.showModal(), !f && le.open && le.close());
  }, [f]);
  const Te = b, ce = async (le) => {
    const ze = $n(le), $e = h == null ? void 0 : h.callWS;
    if ($e && he === "connected") {
      const Fe = await $e({
        type: "energy_studio/save_plant",
        project_id: Xe,
        plant: ze,
        revision: Se.current
      });
      Se.current = Fe.revision, w(ze), xe(!1);
      try {
        localStorage.setItem(vc(o), JSON.stringify(ze));
      } catch {
      }
      oe("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(vc(o), JSON.stringify(ze)), w(ze), oe("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, pe = ((Ie = h == null ? void 0 : h.user) == null ? void 0 : Ie.is_admin) !== !1;
  return _e.createElement("ha-card", null, /* @__PURE__ */ s.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "es-head es-head-clean", children: [
      /* @__PURE__ */ s.jsx("span", { className: "es-card-identity", children: "ENERGY STUDIO" }),
      /* @__PURE__ */ s.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ s.jsx("span", { className: "es-storage-state es-storage-" + he, children: he === "connected" ? "● HA verbunden" : he === "loading" ? "● Verbinde …" : "● Nur lokal" }),
        b.devices.length > 0 && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => D((le) => !le), title: z ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ s.jsx(E0, { size: 15 }),
          /* @__PURE__ */ s.jsx("span", { children: "Übersicht" })
        ] }),
        pe && /* @__PURE__ */ s.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => L(!0), children: [
          /* @__PURE__ */ s.jsx(M0, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    b.devices.length === 0 && /* @__PURE__ */ s.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ s.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ s.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ s.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => L(!0), children: "Anlage erstellen" })
    ] }),
    b.devices.length > 0 && /* @__PURE__ */ s.jsxs("div", { className: "es-flow-layout", children: [
      z && /* @__PURE__ */ s.jsx(ax, { plant: b, states: h == null ? void 0 : h.states, onSelect: g, onSensor: c, onClose: () => D(!1) }),
      /* @__PURE__ */ s.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ s.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ s.jsx(yg, { plant: Te, states: h == null ? void 0 : h.states, hass: h, onOpenSensor: c, onOpenDevice: g }) }) })
    ] }),
    /* @__PURE__ */ s.jsx(H0, { plant: b, hass: h, onSensor: c }),
    b.devices.length > 0 && /* @__PURE__ */ s.jsx("div", { className: "es-mobile", children: b.devices.map((le) => /* @__PURE__ */ s.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ s.jsx("span", { children: le.name }),
      /* @__PURE__ */ s.jsx("small", { children: le.entityId ? ng(h, le.entityId) : le.temperatures.find((ze) => ze.entityId) ? ng(h, le.temperatures.find((ze) => ze.entityId).entityId) : "–" })
    ] }, le.id)) }),
    q && /* @__PURE__ */ s.jsx("div", { className: "es-hint", children: q }),
    /* @__PURE__ */ s.jsx("dialog", { ref: p, className: "es-object-dialog", onClose: () => g(null), onClick: (le) => {
      le.target === le.currentTarget && g(null);
    }, children: f && b.devices.find((le) => le.id === f) && /* @__PURE__ */ s.jsx(
      ex,
      {
        plant: b,
        device: b.devices.find((le) => le.id === f),
        hass: h,
        onClose: () => g(null),
        onSensor: (le) => {
          g(null), c(le);
        }
      }
    ) }),
    y && /* @__PURE__ */ s.jsx(_0, { sensor: y, hass: h, onClose: () => c(null) }),
    /* @__PURE__ */ s.jsx("dialog", { ref: He, className: "es-modal-dialog", onClose: () => L(!1), children: B && /* @__PURE__ */ s.jsx(rx, { plant: b, states: h == null ? void 0 : h.states, forceSave: re, onSave: ce, onClose: () => L(!1) }, Xe) })
  ] }));
}
class hx extends HTMLElement {
  constructor() {
    super();
    Ka(this, "root");
    Ka(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    Ka(this, "homeAssistant");
    Ka(this, "container");
    const y = this.attachShadow({ mode: "open" }), c = document.createElement("style");
    c.textContent = jg + `
` + cx, y.append(c), this.container = document.createElement("div"), y.append(this.container), this.root = b0.createRoot(this.container);
  }
  setConfig(y) {
    if (!y || y.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...y }, this.render();
  }
  set hass(y) {
    this.homeAssistant = y, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ s.jsx(fx, { config: this.config, hass: this.homeAssistant }));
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
class px extends HTMLElement {
  constructor() {
    super(...arguments);
    Ka(this, "config", { type: "custom:energy-studio-card", view: "overview" });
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
    const g = (b, w, B, L) => {
      const z = document.createElement("label");
      z.textContent = b, c.append(z);
      const D = document.createElement("input");
      D.value = w, D.addEventListener("change", () => L(D.value)), c.append(D);
    };
    g("Titel", this.config.title || "Energy Studio", void 0, (b) => this.update({ title: b })), g("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (b) => this.update({ project_id: b }));
    const p = document.createElement("small");
    p.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", c.append(p), this.append(c);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", hx);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", px);
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.10");
