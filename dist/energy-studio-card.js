var em = Object.defineProperty;
var tm = (o, h, y) => h in o ? em(o, h, { enumerable: !0, configurable: !0, writable: !0, value: y }) : o[h] = y;
var Ln = (o, h, y) => tm(o, typeof h != "symbol" ? h + "" : h, y);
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
var R1;
function am() {
  if (R1) return Bi;
  R1 = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function y(d, f, g) {
    var b = null;
    if (g !== void 0 && (b = "" + g), f.key !== void 0 && (b = "" + f.key), "key" in f) {
      g = {};
      for (var x in f)
        x !== "key" && (g[x] = f[x]);
    } else g = f;
    return f = g.ref, {
      $$typeof: o,
      type: d,
      key: b,
      ref: f !== void 0 ? f : null,
      props: g
    };
  }
  return Bi.Fragment = h, Bi.jsx = y, Bi.jsxs = y, Bi;
}
var ac = { exports: {} }, ce = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var B1;
function nm() {
  if (B1) return ce;
  B1 = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), d = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), b = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), S = Symbol.for("react.suspense"), R = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), L = Symbol.for("react.view_transition"), Z = Symbol.iterator;
  function ge(j) {
    return j === null || typeof j != "object" ? null : (j = Z && j[Z] || j["@@iterator"], typeof j == "function" ? j : null);
  }
  var xe = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, P = Object.assign, fe = {};
  function ye(j, B, ee) {
    this.props = j, this.context = B, this.refs = fe, this.updater = ee || xe;
  }
  ye.prototype.isReactComponent = {}, ye.prototype.setState = function(j, B) {
    if (typeof j != "object" && typeof j != "function" && j != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, j, B, "setState");
  }, ye.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function Le() {
  }
  Le.prototype = ye.prototype;
  function qe(j, B, ee) {
    this.props = j, this.context = B, this.refs = fe, this.updater = ee || xe;
  }
  var Ke = qe.prototype = new Le();
  Ke.constructor = qe, P(Ke, ye.prototype), Ke.isPureReactComponent = !0;
  var Ae = Array.isArray;
  function ue() {
  }
  var oe = { H: null, A: null, T: null, S: null }, Je = Object.prototype.hasOwnProperty;
  function ae(j, B, ee) {
    var te = ee.ref;
    return {
      $$typeof: o,
      type: j,
      key: B,
      ref: te !== void 0 ? te : null,
      props: ee
    };
  }
  function Me(j, B) {
    return ae(j.type, B, j.props);
  }
  function We(j) {
    return typeof j == "object" && j !== null && j.$$typeof === o;
  }
  function Pe(j) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(ee) {
      return B[ee];
    });
  }
  var lt = /\/+/g;
  function ke(j, B) {
    return typeof j == "object" && j !== null && j.key != null ? Pe("" + j.key) : B.toString(36);
  }
  function Q(j) {
    switch (j.status) {
      case "fulfilled":
        return j.value;
      case "rejected":
        throw j.reason;
      default:
        switch (typeof j.status == "string" ? j.then(ue, ue) : (j.status = "pending", j.then(
          function(B) {
            j.status === "pending" && (j.status = "fulfilled", j.value = B);
          },
          function(B) {
            j.status === "pending" && (j.status = "rejected", j.reason = B);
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
  function ne(j, B, ee, te, be) {
    var D = typeof j;
    (D === "undefined" || D === "boolean") && (j = null);
    var ie = !1;
    if (j === null) ie = !0;
    else
      switch (D) {
        case "bigint":
        case "string":
        case "number":
          ie = !0;
          break;
        case "object":
          switch (j.$$typeof) {
            case o:
            case h:
              ie = !0;
              break;
            case C:
              return ie = j._init, ne(
                ie(j._payload),
                B,
                ee,
                te,
                be
              );
          }
      }
    if (ie)
      return be = be(j), ie = te === "" ? "." + ke(j, 0) : te, Ae(be) ? (ee = "", ie != null && (ee = ie.replace(lt, "$&/") + "/"), ne(be, B, ee, "", function(z) {
        return z;
      })) : be != null && (We(be) && (be = Me(
        be,
        ee + (be.key == null || j && j.key === be.key ? "" : ("" + be.key).replace(
          lt,
          "$&/"
        ) + "/") + ie
      )), B.push(be)), 1;
    ie = 0;
    var J = te === "" ? "." : te + ":";
    if (Ae(j))
      for (var $ = 0; $ < j.length; $++)
        te = j[$], D = J + ke(te, $), ie += ne(
          te,
          B,
          ee,
          D,
          be
        );
    else if ($ = ge(j), typeof $ == "function")
      for (j = $.call(j), $ = 0; !(te = j.next()).done; )
        te = te.value, D = J + ke(te, $++), ie += ne(
          te,
          B,
          ee,
          D,
          be
        );
    else if (D === "object") {
      if (typeof j.then == "function")
        return ne(
          Q(j),
          B,
          ee,
          te,
          be
        );
      throw B = String(j), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ie;
  }
  function W(j, B, ee) {
    if (j == null) return j;
    var te = [], be = 0;
    return ne(j, te, "", "", function(D) {
      return B.call(ee, D, be++);
    }), te;
  }
  function Te(j) {
    if (j._status === -1) {
      var B = j._result, ee = B();
      ee.then(
        function(te) {
          (j._status === 0 || j._status === -1) && (j._status = 1, j._result = te, ee.status === void 0 && (ee.status = "fulfilled", ee.value = te));
        },
        function(te) {
          (j._status === 0 || j._status === -1) && (j._status = 2, j._result = te, ee.status === void 0 && (ee.status = "rejected", ee.reason = te));
        }
      ), j._status === -1 && (j._status = 0, j._result = ee);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var ve = typeof reportError == "function" ? reportError : function(j) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof j == "object" && j !== null && typeof j.message == "string" ? String(j.message) : String(j),
        error: j
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", j);
      return;
    }
    console.error(j);
  };
  function At(j) {
    var B = oe.T, ee = {};
    ee.types = B !== null ? B.types : null, oe.T = ee;
    try {
      var te = j(), be = oe.S;
      be !== null && be(ee, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(ue, ve);
    } catch (D) {
      ve(D);
    } finally {
      B !== null && ee.types !== null && (B.types = ee.types), oe.T = B;
    }
  }
  function _e(j) {
    var B = oe.T;
    if (B !== null) {
      var ee = B.types;
      ee === null ? B.types = [j] : ee.indexOf(j) === -1 && ee.push(j);
    } else At(_e.bind(null, j));
  }
  var Jt = {
    map: W,
    forEach: function(j, B, ee) {
      W(
        j,
        function() {
          B.apply(this, arguments);
        },
        ee
      );
    },
    count: function(j) {
      var B = 0;
      return W(j, function() {
        B++;
      }), B;
    },
    toArray: function(j) {
      return W(j, function(B) {
        return B;
      }) || [];
    },
    only: function(j) {
      if (!We(j))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return j;
    }
  };
  return ce.Activity = w, ce.Children = Jt, ce.Component = ye, ce.Fragment = y, ce.Profiler = f, ce.PureComponent = qe, ce.StrictMode = d, ce.Suspense = S, ce.ViewTransition = L, ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = oe, ce.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(j) {
      return oe.H.useMemoCache(j);
    }
  }, ce.addTransitionType = _e, ce.cache = function(j) {
    return function() {
      return j.apply(null, arguments);
    };
  }, ce.cacheSignal = function() {
    return null;
  }, ce.cloneElement = function(j, B, ee) {
    if (j == null)
      throw Error(
        "The argument must be a React element, but you passed " + j + "."
      );
    var te = P({}, j.props), be = j.key;
    if (B != null)
      for (D in B.key !== void 0 && (be = "" + B.key), B)
        !Je.call(B, D) || D === "key" || D === "__self" || D === "__source" || D === "ref" && B.ref === void 0 || (te[D] = B[D]);
    var D = arguments.length - 2;
    if (D === 1) te.children = ee;
    else if (1 < D) {
      for (var ie = Array(D), J = 0; J < D; J++)
        ie[J] = arguments[J + 2];
      te.children = ie;
    }
    return ae(j.type, be, te);
  }, ce.createContext = function(j) {
    return j = {
      $$typeof: b,
      _currentValue: j,
      _currentValue2: j,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, j.Provider = j, j.Consumer = {
      $$typeof: g,
      _context: j
    }, j;
  }, ce.createElement = function(j, B, ee) {
    var te, be = {}, D = null;
    if (B != null)
      for (te in B.key !== void 0 && (D = "" + B.key), B)
        Je.call(B, te) && te !== "key" && te !== "__self" && te !== "__source" && (be[te] = B[te]);
    var ie = arguments.length - 2;
    if (ie === 1) be.children = ee;
    else if (1 < ie) {
      for (var J = Array(ie), $ = 0; $ < ie; $++)
        J[$] = arguments[$ + 2];
      be.children = J;
    }
    if (j && j.defaultProps)
      for (te in ie = j.defaultProps, ie)
        be[te] === void 0 && (be[te] = ie[te]);
    return ae(j, D, be);
  }, ce.createRef = function() {
    return { current: null };
  }, ce.forwardRef = function(j) {
    return { $$typeof: x, render: j };
  }, ce.isValidElement = We, ce.lazy = function(j) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: j },
      _init: Te
    };
  }, ce.memo = function(j, B) {
    return {
      $$typeof: R,
      type: j,
      compare: B === void 0 ? null : B
    };
  }, ce.startTransition = At, ce.unstable_useCacheRefresh = function() {
    return oe.H.useCacheRefresh();
  }, ce.use = function(j) {
    return oe.H.use(j);
  }, ce.useActionState = function(j, B, ee) {
    return oe.H.useActionState(j, B, ee);
  }, ce.useCallback = function(j, B) {
    return oe.H.useCallback(j, B);
  }, ce.useContext = function(j) {
    return oe.H.useContext(j);
  }, ce.useDebugValue = function() {
  }, ce.useDeferredValue = function(j, B) {
    return oe.H.useDeferredValue(j, B);
  }, ce.useEffect = function(j, B) {
    return oe.H.useEffect(j, B);
  }, ce.useEffectEvent = function(j) {
    return oe.H.useEffectEvent(j);
  }, ce.useId = function() {
    return oe.H.useId();
  }, ce.useImperativeHandle = function(j, B, ee) {
    return oe.H.useImperativeHandle(j, B, ee);
  }, ce.useInsertionEffect = function(j, B) {
    return oe.H.useInsertionEffect(j, B);
  }, ce.useLayoutEffect = function(j, B) {
    return oe.H.useLayoutEffect(j, B);
  }, ce.useMemo = function(j, B) {
    return oe.H.useMemo(j, B);
  }, ce.useOptimistic = function(j, B) {
    return oe.H.useOptimistic(j, B);
  }, ce.useReducer = function(j, B, ee) {
    return oe.H.useReducer(j, B, ee);
  }, ce.useRef = function(j) {
    return oe.H.useRef(j);
  }, ce.useState = function(j) {
    return oe.H.useState(j);
  }, ce.useSyncExternalStore = function(j, B, ee) {
    return oe.H.useSyncExternalStore(
      j,
      B,
      ee
    );
  }, ce.useTransition = function() {
    return oe.H.useTransition();
  }, ce.version = "19.3.1", ce;
}
var G1;
function pc() {
  return G1 || (G1 = 1, ac.exports = nm()), ac.exports;
}
var V1;
function im() {
  return V1 || (V1 = 1, lc.exports = am()), lc.exports;
}
var u = im(), Ce = pc();
const Ue = /* @__PURE__ */ lm(Ce);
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
var Y1;
function um() {
  return Y1 || (Y1 = 1, (function(o) {
    function h(Q, ne) {
      var W = Q.length;
      Q.push(ne);
      e: for (; 0 < W; ) {
        var Te = W - 1 >>> 1, ve = Q[Te];
        if (0 < f(ve, ne))
          Q[Te] = ne, Q[W] = ve, W = Te;
        else break e;
      }
    }
    function y(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function d(Q) {
      if (Q.length === 0) return null;
      var ne = Q[0], W = Q.pop();
      if (W !== ne) {
        Q[0] = W;
        e: for (var Te = 0, ve = Q.length, At = ve >>> 1; Te < At; ) {
          var _e = 2 * (Te + 1) - 1, Jt = Q[_e], j = _e + 1, B = Q[j];
          if (0 > f(Jt, W))
            j < ve && 0 > f(B, Jt) ? (Q[Te] = B, Q[j] = W, Te = j) : (Q[Te] = Jt, Q[_e] = W, Te = _e);
          else if (j < ve && 0 > f(B, W))
            Q[Te] = B, Q[j] = W, Te = j;
          else break e;
        }
      }
      return ne;
    }
    function f(Q, ne) {
      var W = Q.sortIndex - ne.sortIndex;
      return W !== 0 ? W : Q.id - ne.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      o.unstable_now = function() {
        return g.now();
      };
    } else {
      var b = Date, x = b.now();
      o.unstable_now = function() {
        return b.now() - x;
      };
    }
    var S = [], R = [], C = 1, w = null, L = 3, Z = !1, ge = !1, xe = !1, P = !1, fe = typeof setTimeout == "function" ? setTimeout : null, ye = typeof clearTimeout == "function" ? clearTimeout : null, Le = typeof setImmediate < "u" ? setImmediate : null;
    function qe(Q) {
      for (var ne = y(R); ne !== null; ) {
        if (ne.callback === null) d(R);
        else if (ne.startTime <= Q)
          d(R), ne.sortIndex = ne.expirationTime, h(S, ne);
        else break;
        ne = y(R);
      }
    }
    function Ke(Q) {
      if (xe = !1, qe(Q), !ge)
        if (y(S) !== null)
          ge = !0, Ae || (Ae = !0, We());
        else {
          var ne = y(R);
          ne !== null && ke(Ke, ne.startTime - Q);
        }
    }
    var Ae = !1, ue = -1, oe = 5, Je = -1;
    function ae() {
      return P ? !0 : !(o.unstable_now() - Je < oe);
    }
    function Me() {
      if (P = !1, Ae) {
        var Q = o.unstable_now();
        Je = Q;
        var ne = !0;
        try {
          e: {
            ge = !1, xe && (xe = !1, ye(ue), ue = -1), Z = !0;
            var W = L;
            try {
              t: {
                for (qe(Q), w = y(S); w !== null && !(w.expirationTime > Q && ae()); ) {
                  var Te = w.callback;
                  if (typeof Te == "function") {
                    w.callback = null, L = w.priorityLevel;
                    var ve = Te(
                      w.expirationTime <= Q
                    );
                    if (Q = o.unstable_now(), typeof ve == "function") {
                      w.callback = ve, qe(Q), ne = !0;
                      break t;
                    }
                    w === y(S) && d(S), qe(Q);
                  } else d(S);
                  w = y(S);
                }
                if (w !== null) ne = !0;
                else {
                  var At = y(R);
                  At !== null && ke(
                    Ke,
                    At.startTime - Q
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              w = null, L = W, Z = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? We() : Ae = !1;
        }
      }
    }
    var We;
    if (typeof Le == "function")
      We = function() {
        Le(Me);
      };
    else if (typeof MessageChannel < "u") {
      var Pe = new MessageChannel(), lt = Pe.port2;
      Pe.port1.onmessage = Me, We = function() {
        lt.postMessage(null);
      };
    } else
      We = function() {
        fe(Me, 0);
      };
    function ke(Q, ne) {
      ue = fe(function() {
        Q(o.unstable_now());
      }, ne);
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
          var ne = 3;
          break;
        default:
          ne = L;
      }
      var W = L;
      L = ne;
      try {
        return Q();
      } finally {
        L = W;
      }
    }, o.unstable_requestPaint = function() {
      P = !0;
    }, o.unstable_runWithPriority = function(Q, ne) {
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
      var W = L;
      L = Q;
      try {
        return ne();
      } finally {
        L = W;
      }
    }, o.unstable_scheduleCallback = function(Q, ne, W) {
      var Te = o.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? Te + W : Te) : W = Te, Q) {
        case 1:
          var ve = -1;
          break;
        case 2:
          ve = 250;
          break;
        case 5:
          ve = 1073741823;
          break;
        case 4:
          ve = 1e4;
          break;
        default:
          ve = 5e3;
      }
      return ve = W + ve, Q = {
        id: C++,
        callback: ne,
        priorityLevel: Q,
        startTime: W,
        expirationTime: ve,
        sortIndex: -1
      }, W > Te ? (Q.sortIndex = W, h(R, Q), y(S) === null && Q === y(R) && (xe ? (ye(ue), ue = -1) : xe = !0, ke(Ke, W - Te))) : (Q.sortIndex = ve, h(S, Q), ge || Z || (ge = !0, Ae || (Ae = !0, We()))), Q;
    }, o.unstable_shouldYield = ae, o.unstable_wrapCallback = function(Q) {
      var ne = L;
      return function() {
        var W = L;
        L = ne;
        try {
          return Q.apply(this, arguments);
        } finally {
          L = W;
        }
      };
    };
  })(uc)), uc;
}
var q1;
function sm() {
  return q1 || (q1 = 1, ic.exports = um()), ic.exports;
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
var Z1;
function om() {
  if (Z1) return wt;
  Z1 = 1;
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
  function y() {
  }
  var d = {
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
  }, f = Symbol.for("react.portal"), g = Symbol.for("react.recoverable"), b = Symbol.for("react.optimistic_key");
  function x(C, w, L) {
    var Z = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: Z == null ? null : Z === b ? b : "" + Z,
      children: C,
      containerInfo: w,
      implementation: L
    };
  }
  var S = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function R(C, w) {
    if (C === "font") return "";
    if (typeof w == "string")
      return w === "use-credentials" ? w : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, wt.browser = function(C) {
    return { $$typeof: g, _reason: C };
  }, wt.createPortal = function(C, w) {
    var L = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!w || w.nodeType !== 1 && w.nodeType !== 9 && w.nodeType !== 11)
      throw Error(h(299));
    return x(C, w, null, L);
  }, wt.flushSync = function(C) {
    var w = S.T, L = d.p;
    try {
      if (S.T = null, d.p = 2, C) return C();
    } finally {
      S.T = w, d.p = L, d.d.f();
    }
  }, wt.preconnect = function(C, w) {
    typeof C == "string" && (w ? (w = w.crossOrigin, w = typeof w == "string" ? w === "use-credentials" ? w : "" : void 0) : w = null, d.d.C(C, w));
  }, wt.prefetchDNS = function(C) {
    typeof C == "string" && d.d.D(C);
  }, wt.preinit = function(C, w) {
    if (typeof C == "string" && w && typeof w.as == "string") {
      var L = w.as, Z = R(L, w.crossOrigin), ge = typeof w.integrity == "string" ? w.integrity : void 0, xe = typeof w.fetchPriority == "string" ? w.fetchPriority : void 0;
      L === "style" ? d.d.S(
        C,
        typeof w.precedence == "string" ? w.precedence : void 0,
        {
          crossOrigin: Z,
          integrity: ge,
          fetchPriority: xe
        }
      ) : L === "script" && d.d.X(C, {
        crossOrigin: Z,
        integrity: ge,
        fetchPriority: xe,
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
          d.d.M(C, {
            crossOrigin: L,
            integrity: typeof w.integrity == "string" ? w.integrity : void 0,
            nonce: typeof w.nonce == "string" ? w.nonce : void 0,
            fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
          });
        }
      } else w == null && d.d.M(C);
  }, wt.preload = function(C, w) {
    if (typeof C == "string" && typeof w == "object" && w !== null && typeof w.as == "string") {
      var L = w.as, Z = R(L, w.crossOrigin);
      d.d.L(C, L, {
        crossOrigin: Z,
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
        d.d.m(C, {
          as: typeof w.as == "string" && w.as !== "script" ? w.as : void 0,
          crossOrigin: L,
          integrity: typeof w.integrity == "string" ? w.integrity : void 0,
          nonce: typeof w.nonce == "string" ? w.nonce : void 0,
          fetchPriority: typeof w.fetchPriority == "string" ? w.fetchPriority : void 0
        });
      } else d.d.m(C);
  }, wt.requestFormReset = function(C) {
    d.d.r(C);
  }, wt.unstable_batchedUpdates = function(C, w) {
    return C(w);
  }, wt.useFormState = function(C, w, L) {
    return S.H.useFormState(C, w, L);
  }, wt.useFormStatus = function() {
    return S.H.useHostTransitionStatus();
  }, wt.version = "19.3.1", wt;
}
var Q1;
function rm() {
  if (Q1) return sc.exports;
  Q1 = 1;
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
var X1;
function cm() {
  if (X1) return Gi;
  X1 = 1;
  var o = sm(), h = pc(), y = rm();
  function d(e) {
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
  function b(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function x(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function S(e) {
    if (g(e) !== e)
      throw Error(d(188));
  }
  function R(e) {
    var t = e.alternate;
    if (!t) {
      if (t = g(e), t === null) throw Error(d(188));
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
          if (i === l) return S(n), e;
          if (i === a) return S(n), t;
          i = i.sibling;
        }
        throw Error(d(188));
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
          if (!s) throw Error(d(189));
        }
      }
      if (l.alternate !== a) throw Error(d(190));
    }
    if (l.tag !== 3) throw Error(d(188));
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
  function Z(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function ge(e) {
    var t = [null, null], l = L(e);
    return l === null || xe(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function xe(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && xe(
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
  function P(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(d(559));
    }
  }
  var fe = null, ye = null;
  function Le(e, t, l) {
    return e === l ? !0 : e === t ? (fe = e, !0) : !1;
  }
  function qe(e, t, l) {
    return e === l ? (ye = e, !1) : e === t ? (ye !== null && (fe = e), !0) : !1;
  }
  function Ke(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ae(e, t, l) {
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
  var ue = Object.assign, oe = Symbol.for("react.element"), Je = Symbol.for("react.transitional.element"), ae = Symbol.for("react.portal"), Me = Symbol.for("react.fragment"), We = Symbol.for("react.strict_mode"), Pe = Symbol.for("react.profiler"), lt = Symbol.for("react.consumer"), ke = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), W = Symbol.for("react.suspense_list"), Te = Symbol.for("react.memo"), ve = Symbol.for("react.lazy"), At = Symbol.for("react.activity"), _e = Symbol.for("react.legacy_hidden"), Jt = Symbol.for("react.memo_cache_sentinel"), j = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), ee = Symbol.iterator;
  function te(e) {
    return e === null || typeof e != "object" ? null : (e = ee && e[ee] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function D(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Me:
        return "Fragment";
      case Pe:
        return "Profiler";
      case We:
        return "StrictMode";
      case ne:
        return "Suspense";
      case W:
        return "SuspenseList";
      case At:
        return "Activity";
      case j:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ae:
          return "Portal";
        case ke:
          return e.displayName || "Context";
        case lt:
          return (e._context.displayName || "Context") + ".Consumer";
        case Q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Te:
          return t = e.displayName || null, t !== null ? t : D(e.type) || "Memo";
        case ve:
          t = e._payload, e = e._init;
          try {
            return D(e(t));
          } catch {
          }
      }
    return null;
  }
  var ie = Array.isArray, J = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, z = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, A = [], V = -1;
  function K(e) {
    return { current: e };
  }
  function Y(e) {
    0 > V || (e.current = A[V], A[V] = null, V--);
  }
  function q(e, t) {
    V++, A[V] = e.current, e.current = t;
  }
  var de = K(null), Re = K(null), dt = K(null), El = K(null);
  function mt(e, t) {
    switch (q(dt, t), q(Re, e), q(de, null), t.nodeType) {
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
    Y(de), q(de, e);
  }
  function Et() {
    Y(de), Y(Re), Y(dt);
  }
  function Hn(e) {
    var t = e.memoizedState;
    t !== null && (_n._currentValue = t.memoizedState, q(El, e)), t = de.current;
    var l = Jh(t, e.type);
    t !== l && (q(Re, e), q(de, l));
  }
  function qa(e) {
    Re.current === e && (Y(de), Y(Re)), El.current === e && (Y(El), _n._currentValue = z);
  }
  var Yl, qi;
  function dl(e) {
    if (Yl === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Yl = t && t[1] || "", qi = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Yl + e + qi;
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
              var H = function() {
                throw Error();
              };
              if (Object.defineProperty(H.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(H, []);
                } catch (X) {
                  var M = X;
                }
                Reflect.construct(e, [], H);
              } else {
                try {
                  H.call();
                } catch (X) {
                  M = X;
                }
                H = !1;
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
                  }), H = !0, new e();
                } finally {
                  H && (_ !== void 0 ? Object.defineProperty(e.prototype, "props", _) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (X) {
                M = X;
              }
              (H = e()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (X) {
            if (X && M && typeof X.stack == "string")
              return [X.stack, M.stack];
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
    return (l = e ? e.displayName || e.name : "") ? dl(l) : "";
  }
  function Ts(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return dl(e.type);
      case 16:
        return dl("Lazy");
      case 13:
        return e.child !== t && t !== null ? dl("Suspense Fallback") : dl("Suspense");
      case 19:
        return dl("SuspenseList");
      case 0:
      case 15:
        return Bn(e.type, !1);
      case 11:
        return Bn(e.type.render, !1);
      case 1:
        return Bn(e.type, !0);
      case 31:
        return dl("Activity");
      case 30:
        return dl("ViewTransition");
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
  var Vn = Object.prototype.hasOwnProperty, Yn = o.unstable_scheduleCallback, qn = o.unstable_cancelCallback, Zi = o.unstable_shouldYield, Qi = o.unstable_requestPaint, Mt = o.unstable_now, Xi = o.unstable_getCurrentPriorityLevel, Zn = o.unstable_ImmediatePriority, Qn = o.unstable_UserBlockingPriority, xa = o.unstable_NormalPriority, Ki = o.unstable_LowPriority, Xn = o.unstable_IdlePriority, Ji = o.log, Wi = o.unstable_setDisableYieldValue, c = null, m = null;
  function E(e) {
    if (typeof Ji == "function" && Wi(e), m && typeof m.setStrictMode == "function")
      try {
        m.setStrictMode(c, e);
      } catch {
      }
  }
  var G = Math.clz32 ? Math.clz32 : nt, re = Math.log, ze = Math.LN2;
  function nt(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (re(e) / ze | 0) | 0;
  }
  var xt = 256, $i = 262144, Ii = 4194304;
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
        var a = 31 - G(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function pp(e, t) {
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
    var e = Ii;
    return Ii <<= 1, (Ii & 62914560) === 0 && (Ii = 4194304), e;
  }
  function Ns(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Jn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function gp(e, t, l, a, n, i) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var r = e.entanglements, p = e.expirationTimes, N = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var O = 31 - G(l), H = 1 << O;
      r[O] = 0, p[O] = -1;
      var M = N[O];
      if (M !== null)
        for (N[O] = null, O = 0; O < M.length; O++) {
          var _ = M[O];
          _ !== null && (_.lane &= -536870913);
        }
      l &= ~H;
    }
    a !== 0 && vc(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t));
  }
  function vc(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - G(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function jc(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - G(l), n = 1 << a;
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
  function ks(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function zc() {
    var e = $.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : _1(e.type));
  }
  function wc(e, t) {
    var l = $.p;
    try {
      return $.p = e, t();
    } finally {
      $.p = l;
    }
  }
  var Ml = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Ml, Lt = "__reactProps$" + Ml, Za = "__reactContainer$" + Ml, Ec = "__reactEvents$" + Ml, mp = "__reactListeners$" + Ml, xp = "__reactHandles$" + Ml, Mc = "__reactResources$" + Ml, Wn = "__reactMarker$" + Ml, Pi = "__reactLoad$" + Ml;
  function eu(e) {
    delete e[bt], delete e[Lt], delete e[mp], delete e[xp];
  }
  function ya(e) {
    var t;
    if (t = e[bt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Za] || l[bt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = d1(e); e !== null; ) {
            if (l = e[bt]) return l;
            e = d1(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Qa(e) {
    if (e = e[bt] || e[Za]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function $n(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(d(33));
  }
  function Xa(e) {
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
    Ka(e, t), Ka(e + "Capture", t);
  }
  function Ka(e, t) {
    for (Ac[e] = t, e = 0; e < t.length; e++)
      Nc.add(t[e]);
  }
  var bp = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), kc = {}, _c = {};
  function yp(e) {
    return Vn.call(_c, e) ? !0 : Vn.call(kc, e) ? !1 : bp.test(e) ? _c[e] = !0 : (kc[e] = !0, !1);
  }
  var Oe = !1;
  function Oc() {
    var e = Oe;
    return Oe = !1, e;
  }
  function tu(e, t, l) {
    if (yp(t))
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
  function Gt(e) {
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
  function vp(e, t, l) {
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
  function _s(e) {
    if (!e._valueTracker) {
      var t = Cc(e) ? "checked" : "value";
      e._valueTracker = vp(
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
  var jp = /[\n"\\]/g;
  function Wt(e) {
    return e.replace(
      jp,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Os(e, t, l, a, n, i, s, r) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Cs(e, Gt(e.value)) : Cs(e, Gt(t)) : l != null ? Cs(e, Gt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + Gt(r) : e.removeAttribute("name");
  }
  function Dc(e, t, l, a, n, i, s, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        _s(e);
        return;
      }
      l = l != null ? "" + Gt(l) : "", t = t != null ? "" + Gt(t) : l, r || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = r ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), _s(e);
  }
  function Cs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ja(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Gt(l), t = null, n = 0; n < e.length; n++) {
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
    if (t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Gt(l) : "";
  }
  function Hc(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(d(92));
        if (ie(a)) {
          if (1 < a.length) throw Error(d(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Gt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), _s(e);
  }
  function Wa(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Sp = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Rc(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Sp.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Bc(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(d(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Oe = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (Rc(e, n, a), Oe = !0);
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
  var zp = /* @__PURE__ */ new Map([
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
  ]), wp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function au(e) {
    return wp.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function fl() {
  }
  var Ds = null;
  function Us(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var $a = null, Ia = null;
  function Gc(e) {
    var t = Qa(e);
    if (t && (e = t.stateNode)) {
      var l = e[Lt] || null;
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
                var n = a[Lt] || null;
                if (!n) throw Error(d(90));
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
          t = l.value, t != null && Ja(e, !!l.multiple, t, !1);
      }
    }
  }
  var Hs = !1;
  function Vc(e, t, l) {
    if (Hs) return e(t, l);
    Hs = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Hs = !1, ($a !== null || Ia !== null) && (as(), $a && (t = $a, e = Ia, Ia = $a = null, Gc(t), e)))
        for (t = 0; t < e.length; t++) Gc(e[t]);
    }
  }
  function In(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[Lt] || null;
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
        d(231, t, typeof l)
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
  function Yc() {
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
  function qc() {
    return !1;
  }
  function kt(e) {
    function t(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (l = e[r], this[r] = l ? l(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? uu : qc, this.isPropagationStopped = qc, this;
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
  var Zl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, su = kt(Zl), Pn = ue({}, Zl, { view: 0, detail: 0 }), Ep = kt(Pn), Gs, Vs, ei, ou = ue({}, Pn, {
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
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ei && (ei && e.type === "mousemove" ? (Gs = e.screenX - ei.screenX, Vs = e.screenY - ei.screenY) : Vs = Gs = 0, ei = e), Gs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Vs;
    }
  }), Zc = kt(ou), Mp = ue({}, ou, { dataTransfer: 0 }), Tp = kt(Mp), Np = ue({}, Pn, { relatedTarget: 0 }), Ys = kt(Np), Ap = ue({}, Zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), kp = kt(Ap), _p = ue({}, Zl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Op = kt(_p), Cp = ue({}, Zl, { data: 0 }), Qc = kt(Cp), Lp = {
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
  function Hp(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Up[e]) ? !!t[e] : !1;
  }
  function qs() {
    return Hp;
  }
  var Rp = ue({}, Pn, {
    key: function(e) {
      if (e.key) {
        var t = Lp[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = iu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Dp[e.keyCode] || "Unidentified" : "";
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
    charCode: function(e) {
      return e.type === "keypress" ? iu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? iu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Bp = kt(Rp), Gp = ue({}, ou, {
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
  }), Xc = kt(Gp), Vp = ue({}, Zl, { submitter: 0 }), Yp = kt(Vp), qp = ue({}, Pn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: qs
  }), Zp = kt(qp), Qp = ue({}, Zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xp = kt(Qp), Kp = ue({}, ou, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Jp = kt(Kp), Wp = ue({}, Zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), $p = kt(Wp), Ip = [9, 13, 27, 32], Zs = Nl && "CompositionEvent" in window, ti = null;
  Nl && "documentMode" in document && (ti = document.documentMode);
  var Fp = Nl && "TextEvent" in window && !ti, Kc = Nl && (!Zs || ti && 8 < ti && 11 >= ti), Jc = " ", Wc = !1;
  function $c(e, t) {
    switch (e) {
      case "keyup":
        return Ip.indexOf(t.keyCode) !== -1;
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
  function Ic(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Fa = !1;
  function Pp(e, t) {
    switch (e) {
      case "compositionend":
        return Ic(t);
      case "keypress":
        return t.which !== 32 ? null : (Wc = !0, Jc);
      case "textInput":
        return e = t.data, e === Jc && Wc ? null : e;
      default:
        return null;
    }
  }
  function eg(e, t) {
    if (Fa)
      return e === "compositionend" || !Zs && $c(e, t) ? (e = Yc(), nu = Bs = ql = null, Fa = !1, e) : null;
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
    $a ? Ia ? Ia.push(a) : Ia = [a] : $a = a, t = rs(t, "onChange"), 0 < t.length && (l = new su(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var li = null, ai = null;
  function lg(e) {
    Vh(e, 0);
  }
  function ru(e) {
    var t = $n(e);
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
      ), Vc(lg, t);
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
  var Vt = typeof Object.is == "function" ? Object.is : sg;
  function ni(e, t) {
    if (Vt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!Vn.call(t, n) || !Vt(e[n], t[n]))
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
  var og = Nl && "documentMode" in document && 11 >= document.documentMode, Pa = null, Ws = null, ii = null, $s = !1;
  function rd(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    $s || Pa == null || Pa !== Ks(a) || (a = Pa, "selectionStart" in a && Js(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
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
    ), e.push({ event: t, listeners: a }), t.target = Pa)));
  }
  function ja(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var en = {
    animationend: ja("Animation", "AnimationEnd"),
    animationiteration: ja("Animation", "AnimationIteration"),
    animationstart: ja("Animation", "AnimationStart"),
    transitionrun: ja("Transition", "TransitionRun"),
    transitionstart: ja("Transition", "TransitionStart"),
    transitioncancel: ja("Transition", "TransitionCancel"),
    transitionend: ja("Transition", "TransitionEnd")
  }, Is = {}, cd = {};
  Nl && (cd = document.createElement("div").style, "AnimationEvent" in window || (delete en.animationend.animation, delete en.animationiteration.animation, delete en.animationstart.animation), "TransitionEvent" in window || delete en.transitionend.transition);
  function Sa(e) {
    if (Is[e]) return Is[e];
    if (!en[e]) return e;
    var t = en[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in cd)
        return Is[e] = t[l];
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
    var t = null, l = jn;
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
  function kl(e, t) {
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
  }, $t = [], tn = 0, Ps = 0;
  function du() {
    for (var e = tn, t = Ps = tn = 0; t < e; ) {
      var l = $t[t];
      $t[t++] = null;
      var a = $t[t];
      $t[t++] = null;
      var n = $t[t];
      $t[t++] = null;
      var i = $t[t];
      if ($t[t++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && xd(l, n, i);
    }
  }
  function fu(e, t, l, a) {
    $t[tn++] = e, $t[tn++] = t, $t[tn++] = l, $t[tn++] = a, Ps |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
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
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - G(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function hu(e) {
    if (50 < Ti)
      throw Ti = 0, ls = null, Error(d(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ln = {};
  function hg(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Dt(e, t, l, a) {
    return new hg(e, t, l, a);
  }
  function to(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function _l(e, t) {
    var l = e.alternate;
    return l === null ? (l = Dt(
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
      s = V0(
        e,
        l,
        de.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case At:
          return e = Dt(31, l, t, n), e.elementType = At, e.lanes = i, e;
        case Me:
          return wa(l.children, n, i, t);
        case We:
          s = 8, n |= 24;
          break;
        case Pe:
          return e = Dt(12, l, t, n | 2), e.elementType = Pe, e.lanes = i, e;
        case ne:
          return e = Dt(13, l, t, n), e.elementType = ne, e.lanes = i, e;
        case W:
          return e = Dt(19, l, t, n), e.elementType = W, e.lanes = i, e;
        case _e:
        case j:
          return e = n | 32, e = Dt(30, l, t, e), e.elementType = j, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ke:
                s = 10;
                break e;
              case lt:
                s = 9;
                break e;
              case Q:
                s = 11;
                break e;
              case Te:
                s = 14;
                break e;
              case ve:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            d(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Dt(s, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function wa(e, t, l, a) {
    return e = Dt(7, e, a, t), e.lanes = l, e;
  }
  function lo(e, t, l) {
    return e = Dt(6, e, null, t), e.lanes = l, e;
  }
  function yd(e) {
    var t = Dt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ao(e, t, l) {
    return t = Dt(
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
  function It(e, t) {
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
  var an = [], nn = 0, gu = null, ui = 0, Ft = [], Pt = 0, Ql = null, hl = 1, pl = "";
  function Ol(e, t) {
    an[nn++] = ui, an[nn++] = gu, gu = e, ui = t;
  }
  function jd(e, t, l) {
    Ft[Pt++] = hl, Ft[Pt++] = pl, Ft[Pt++] = Ql, Ql = e;
    var a = hl;
    e = pl;
    var n = 32 - G(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - G(t) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, hl = 1 << 32 - G(t) + n | l << n | a, pl = i + e;
    } else
      hl = 1 << i | l << n | a, pl = e;
  }
  function mu(e) {
    e.return !== null && (Ol(e, 1), jd(e, 1, 0));
  }
  function no(e) {
    for (; e === gu; )
      gu = an[--nn], an[nn] = null, ui = an[--nn], an[nn] = null;
    for (; e === Ql; )
      Ql = Ft[--Pt], Ft[Pt] = null, pl = Ft[--Pt], Ft[Pt] = null, hl = Ft[--Pt], Ft[Pt] = null;
  }
  function Sd(e, t) {
    Ft[Pt++] = hl, Ft[Pt++] = pl, Ft[Pt++] = Ql, hl = t.id, pl = t.overflow, Ql = e;
  }
  var ht = null, Qe = null, me = !1, Xl = null, el = !1, io = Error(d(519));
  function Kl(e) {
    var t = Error(
      d(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw si(It(t, e)), io;
  }
  function zd(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[bt] = e, t[Lt] = a, l) {
      case "dialog":
        Se("cancel", t), Se("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Se("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Ai.length; l++)
          Se(Ai[l], t);
        break;
      case "source":
        Se("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Se("error", t), Se("load", t);
        break;
      case "details":
        Se("toggle", t);
        break;
      case "input":
        Se("invalid", t), Dc(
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
        Se("invalid", t);
        break;
      case "textarea":
        Se("invalid", t), Hc(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Qh(t.textContent, l) ? (a.popover != null && (Se("beforetoggle", t), Se("toggle", t)), a.onScroll != null && Se("scroll", t), a.onScrollEnd != null && Se("scrollend", t), a.onClick != null && (t.onclick = fl), t = !0) : t = !1, t || Kl(e, !0);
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
  function un(e) {
    if (e !== ht) return !1;
    if (!me) return xu(e), me = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Ur(e.type, e.memoizedProps)), l = !l), l && Qe && Kl(e), xu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      Qe = c1(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      Qe = c1(e);
    } else
      t === 27 ? (t = Qe, ra(e.type) ? (e = Qr, Qr = null, Qe = e) : Qe = t) : Qe = ht ? ll(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ea() {
    Qe = ht = null, me = !1;
  }
  function uo() {
    var e = Xl;
    return e !== null && (Rt === null ? Rt = e : Rt.push.apply(
      Rt,
      e
    ), Xl = null), e;
  }
  function si(e) {
    Xl === null ? Xl = [e] : Xl.push(e);
  }
  var so = K(null), Ma = null, Cl = null;
  function Jl(e, t, l) {
    q(so, t._currentValue), t._currentValue = l;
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
        if (s = n.return, s === null) throw Error(d(341));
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
        if (s === null) throw Error(d(387));
        if (s = s.memoizedProps, s !== null) {
          var r = n.type;
          Vt(n.pendingProps.value, s.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (n === El.current) {
        if (s = n.alternate, s === null) throw Error(d(387));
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
      if (!Vt(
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
      if (e === null) throw Error(d(308));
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
  }, gg = o.unstable_scheduleCallback, mg = o.unstable_NormalPriority, it = {
    $$typeof: ke,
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
  var ci = null, co = 0, Aa = 0, sn = null;
  function bg(e, t) {
    if (ci === null) {
      var l = ci = [];
      co = 0, Aa = Tr(), sn = {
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
      sn !== null && (sn.status = "fulfilled");
      var e = ci;
      ci = null, Aa = 0, sn = null;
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
  var Td = J.S;
  J.S = function(e, t) {
    if (vh = Mt(), typeof t == "object" && t !== null && typeof t.then == "function" && bg(e, t), ri !== null)
      for (var l = En; l !== null; )
        Ed(l, ri), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = En; a !== null; )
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
  var ka = K(null);
  function fo() {
    var e = ka.current;
    return e !== null ? e : Ze.pooledCache;
  }
  function ju(e, t) {
    t === null ? q(ka, ka.current) : q(ka, t.pool);
  }
  function Nd() {
    var e = fo();
    return e === null ? null : { parent: it._currentValue, pool: e };
  }
  var on = Error(d(460)), ho = Error(d(474)), Su = Error(d(542)), zu = { then: function() {
  } };
  function Ad(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function kd(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(fl, fl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Od(e), e === void 0 && !("reason" in t) ? Error(d(600)) : e;
      default:
        if (typeof t.status == "string") t.then(fl, fl);
        else {
          if (e = Ze, e !== null && 100 < e.shellSuspendCounter)
            throw Error(d(482));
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
        throw Oa = t, on;
    }
  }
  function _a(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Oa = l, on) : l;
    }
  }
  var Oa = null;
  function _d() {
    if (Oa === null) throw Error(d(459));
    var e = Oa;
    return Oa = null, e;
  }
  function Od(e) {
    if (e === on || e === Su)
      throw Error(d(483));
  }
  var rn = null, di = 0;
  function wu(e) {
    var t = di;
    return di += 1, rn === null && (rn = []), kd(rn, e, t);
  }
  function Wl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Eu(e, t) {
    throw t.$$typeof === oe ? Error(d(525)) : (e = Object.prototype.toString.call(t), Error(
      d(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Cd(e) {
    function t(T, v) {
      if (e) {
        var k = T.deletions;
        k === null ? (T.deletions = [v], T.flags |= 16) : k.push(v);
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
      return T = _l(T, v), T.index = 0, T.sibling = null, T;
    }
    function i(T, v, k) {
      return T.index = k, e ? (k = T.alternate, k !== null ? (k = k.index, k < v ? (T.flags |= 2, v) : k) : (T.flags |= 134217730, v)) : (T.flags |= 1048576, v);
    }
    function s(T) {
      return e && T.alternate === null && (T.flags |= 134217730), T;
    }
    function r(T, v, k, U) {
      return v === null || v.tag !== 6 ? (v = lo(k, T.mode, U), v.return = T, v) : (v = n(v, k), v.return = T, v);
    }
    function p(T, v, k, U) {
      var I = k.type;
      return I === Me ? (T = O(
        T,
        v,
        k.props.children,
        U,
        k.key
      ), Wl(T, k), T) : v !== null && (v.elementType === I || typeof I == "object" && I !== null && I.$$typeof === ve && _a(I) === v.type) ? (v = n(v, k.props), Wl(v, k), v.return = T, v) : (v = pu(
        k.type,
        k.key,
        k.props,
        null,
        T.mode,
        U
      ), Wl(v, k), v.return = T, v);
    }
    function N(T, v, k, U) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== k.containerInfo || v.stateNode.implementation !== k.implementation ? (v = ao(k, T.mode, U), v.return = T, v) : (v = n(v, k.children || []), v.return = T, v);
    }
    function O(T, v, k, U, I) {
      return v === null || v.tag !== 7 ? (v = wa(
        k,
        T.mode,
        U,
        I
      ), v.return = T, v) : (v = n(v, k), v.return = T, v);
    }
    function H(T, v, k) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = lo(
          "" + v,
          T.mode,
          k
        ), v.return = T, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Je:
            return k = pu(
              v.type,
              v.key,
              v.props,
              null,
              T.mode,
              k
            ), Wl(k, v), k.return = T, k;
          case ae:
            return v = ao(
              v,
              T.mode,
              k
            ), v.return = T, v;
          case ve:
            return v = _a(v), H(T, v, k);
        }
        if (ie(v) || te(v))
          return v = wa(
            v,
            T.mode,
            k,
            null
          ), v.return = T, v;
        if (typeof v.then == "function")
          return H(T, wu(v), k);
        if (v.$$typeof === ke)
          return H(
            T,
            vu(T, v),
            k
          );
        Eu(T, v);
      }
      return null;
    }
    function M(T, v, k, U) {
      var I = v !== null ? v.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return I !== null ? null : r(T, v, "" + k, U);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Je:
            return k.key === I ? p(T, v, k, U) : null;
          case ae:
            return k.key === I ? N(T, v, k, U) : null;
          case ve:
            return k = _a(k), M(T, v, k, U);
        }
        if (ie(k) || te(k))
          return I !== null ? null : O(T, v, k, U, null);
        if (typeof k.then == "function")
          return M(
            T,
            v,
            wu(k),
            U
          );
        if (k.$$typeof === ke)
          return M(
            T,
            v,
            vu(T, k),
            U
          );
        Eu(T, k);
      }
      return null;
    }
    function _(T, v, k, U, I) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return T = T.get(k) || null, r(v, T, "" + U, I);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case Je:
            return T = T.get(
              U.key === null ? k : U.key
            ) || null, p(v, T, U, I);
          case ae:
            return T = T.get(
              U.key === null ? k : U.key
            ) || null, N(v, T, U, I);
          case ve:
            return U = _a(U), _(
              T,
              v,
              k,
              U,
              I
            );
        }
        if (ie(U) || te(U))
          return T = T.get(k) || null, O(v, T, U, I, null);
        if (typeof U.then == "function")
          return _(
            T,
            v,
            k,
            wu(U),
            I
          );
        if (U.$$typeof === ke)
          return _(
            T,
            v,
            k,
            vu(v, U),
            I
          );
        Eu(v, U);
      }
      return null;
    }
    function X(T, v, k, U) {
      for (var I = null, Ee = null, le = v, se = v = 0, ot = null; le !== null && se < k.length; se++) {
        le.index > se ? (ot = le, le = null) : ot = le.sibling;
        var Ne = M(
          T,
          le,
          k[se],
          U
        );
        if (Ne === null) {
          le === null && (le = ot);
          break;
        }
        e && le && Ne.alternate === null && t(T, le), v = i(Ne, v, se), Ee === null ? I = Ne : Ee.sibling = Ne, Ee = Ne, le = ot;
      }
      if (se === k.length)
        return l(T, le), me && Ol(T, se), I;
      if (le === null) {
        for (; se < k.length; se++)
          le = H(T, k[se], U), le !== null && (v = i(
            le,
            v,
            se
          ), Ee === null ? I = le : Ee.sibling = le, Ee = le);
        return me && Ol(T, se), I;
      }
      for (le = a(le); se < k.length; se++)
        ot = _(
          le,
          T,
          se,
          k[se],
          U
        ), ot !== null && (e && (Ne = ot.alternate, Ne !== null && le.delete(Ne.key === null ? se : Ne.key)), v = i(
          ot,
          v,
          se
        ), Ee === null ? I = ot : Ee.sibling = ot, Ee = ot);
      return e && le.forEach(function(pa) {
        return t(T, pa);
      }), me && Ol(T, se), I;
    }
    function F(T, v, k, U) {
      if (k == null) throw Error(d(151));
      for (var I = null, Ee = null, le = v, se = v = 0, ot = null, Ne = k.next(); le !== null && !Ne.done; se++, Ne = k.next()) {
        le.index > se ? (ot = le, le = null) : ot = le.sibling;
        var pa = M(T, le, Ne.value, U);
        if (pa === null) {
          le === null && (le = ot);
          break;
        }
        e && le && pa.alternate === null && t(T, le), v = i(pa, v, se), Ee === null ? I = pa : Ee.sibling = pa, Ee = pa, le = ot;
      }
      if (Ne.done)
        return l(T, le), me && Ol(T, se), I;
      if (le === null) {
        for (; !Ne.done; se++, Ne = k.next())
          Ne = H(T, Ne.value, U), Ne !== null && (v = i(Ne, v, se), Ee === null ? I = Ne : Ee.sibling = Ne, Ee = Ne);
        return me && Ol(T, se), I;
      }
      for (le = a(le); !Ne.done; se++, Ne = k.next())
        Ne = _(le, T, se, Ne.value, U), Ne !== null && (e && (ot = Ne.alternate, ot !== null && le.delete(
          ot.key === null ? se : ot.key
        )), v = i(Ne, v, se), Ee === null ? I = Ne : Ee.sibling = Ne, Ee = Ne);
      return e && le.forEach(function(P0) {
        return t(T, P0);
      }), me && Ol(T, se), I;
    }
    function pe(T, v, k, U) {
      if (typeof k == "object" && k !== null && k.type === Me && k.key === null && k.props.ref === void 0 && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Je:
            e: {
              for (var I = k.key; v !== null; ) {
                if (v.key === I) {
                  if (I = k.type, I === Me) {
                    if (v.tag === 7) {
                      l(
                        T,
                        v.sibling
                      ), U = n(
                        v,
                        k.props.children
                      ), Wl(U, k), U.return = T, T = U;
                      break e;
                    }
                  } else if (v.elementType === I || typeof I == "object" && I !== null && I.$$typeof === ve && _a(I) === v.type) {
                    l(
                      T,
                      v.sibling
                    ), U = n(v, k.props), Wl(U, k), U.return = T, T = U;
                    break e;
                  }
                  l(T, v);
                  break;
                } else t(T, v);
                v = v.sibling;
              }
              k.type === Me ? (U = wa(
                k.props.children,
                T.mode,
                U,
                k.key
              ), Wl(U, k), U.return = T, T = U) : (U = pu(
                k.type,
                k.key,
                k.props,
                null,
                T.mode,
                U
              ), Wl(U, k), U.return = T, T = U);
            }
            return s(T);
          case ae:
            e: {
              for (I = k.key; v !== null; ) {
                if (v.key === I)
                  if (v.tag === 4 && v.stateNode.containerInfo === k.containerInfo && v.stateNode.implementation === k.implementation) {
                    l(
                      T,
                      v.sibling
                    ), U = n(v, k.children || []), U.return = T, T = U;
                    break e;
                  } else {
                    l(T, v);
                    break;
                  }
                else t(T, v);
                v = v.sibling;
              }
              U = ao(k, T.mode, U), U.return = T, T = U;
            }
            return s(T);
          case ve:
            return k = _a(k), pe(
              T,
              v,
              k,
              U
            );
        }
        if (ie(k))
          return X(
            T,
            v,
            k,
            U
          );
        if (te(k)) {
          if (I = te(k), typeof I != "function") throw Error(d(150));
          return k = I.call(k), F(
            T,
            v,
            k,
            U
          );
        }
        if (typeof k.then == "function")
          return pe(
            T,
            v,
            wu(k),
            U
          );
        if (k.$$typeof === ke)
          return pe(
            T,
            v,
            vu(T, k),
            U
          );
        Eu(T, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, v !== null && v.tag === 6 ? (l(T, v.sibling), U = n(v, k), U.return = T, T = U) : (l(T, v), U = lo(k, T.mode, U), U.return = T, T = U), s(T)) : l(T, v);
    }
    return function(T, v, k, U) {
      try {
        di = 0;
        var I = pe(
          T,
          v,
          k,
          U
        );
        return rn = null, I;
      } catch (le) {
        if (le === on || le === Su) throw le;
        var Ee = Dt(29, le, null, T.mode);
        return Ee.lanes = U, Ee.return = T, Ee;
      } finally {
      }
    };
  }
  var Ca = Cd(!0), Ld = Cd(!1), $l = !1;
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
  function Fl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (De & 2) !== 0) {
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
      var e = sn;
      if (e !== null) throw e;
    }
  }
  function pi(e, t, l, a) {
    xo = !1;
    var n = e.updateQueue;
    $l = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var p = r, N = p.next;
      p.next = null, s === null ? i = N : s.next = N, s = p;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, r = O.lastBaseUpdate, r !== s && (r === null ? O.firstBaseUpdate = N : r.next = N, O.lastBaseUpdate = p));
    }
    if (i !== null) {
      var H = n.baseState;
      s = 0, O = N = p = null, r = i;
      do {
        var M = r.lane & -536870913, _ = M !== r.lane;
        if (_ ? (we & M) === M : (a & M) === M) {
          M !== 0 && M === Aa && (xo = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          e: {
            var X = e, F = r;
            M = t;
            var pe = l;
            switch (F.tag) {
              case 1:
                if (X = F.payload, typeof X == "function") {
                  H = X.call(pe, H, M);
                  break e;
                }
                H = X;
                break e;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = F.payload, M = typeof X == "function" ? X.call(pe, H, M) : X, M == null) break e;
                H = ue({}, H, M);
                break e;
              case 2:
                $l = !0;
            }
          }
          M = r.callback, M !== null && (e.flags |= 64, _ && (e.flags |= 8192), _ = n.callbacks, _ === null ? n.callbacks = [M] : _.push(M));
        } else
          _ = {
            lane: M,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, O === null ? (N = O = _, p = H) : O = O.next = _, s |= M;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          _ = r, r = _.next, _.next = null, n.lastBaseUpdate = _, n.shared.pending = null;
        }
      } while (!0);
      O === null && (p = H), n.baseState = p, n.firstBaseUpdate = N, n.lastBaseUpdate = O, i === null && (n.shared.lanes = 0), ia |= s, e.lanes = s, e.memoizedState = H;
    }
  }
  function Dd(e, t) {
    if (typeof e != "function")
      throw Error(d(191, e));
    e.call(t);
  }
  function Ud(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Dd(l[e], t);
  }
  var Pl = K(null), Mu = K(0);
  function Hd(e, t) {
    e = Bl, q(Mu, e), q(Pl, t), Bl = e | t.baseLanes;
  }
  function bo() {
    q(Mu, Bl), q(Pl, Pl.current);
  }
  function yo() {
    Bl = Mu.current, Y(Pl), Y(Mu);
  }
  var vt = K(null), Tt = null;
  function ea(e) {
    var t = e.alternate;
    q(jt, jt.current & 1), q(vt, e), Tt === null && (t === null || Pl.current !== null || t.memoizedState !== null) && (Tt = e);
  }
  function vo(e) {
    q(jt, jt.current), q(vt, e), Tt === null && (Tt = e);
  }
  function Rd(e) {
    e.tag === 22 ? (q(jt, jt.current), q(vt, e), Tt === null && (Tt = e)) : ta();
  }
  function ta() {
    q(jt, jt.current), q(vt, vt.current);
  }
  function Yt(e) {
    Y(vt), Tt === e && (Tt = null), Y(jt);
  }
  var jt = K(0);
  function gi(e, t) {
    q(vt, vt.current), q(jt, t);
  }
  function jo(e) {
    Y(jt), Y(vt), Tt === e && (Tt = null);
  }
  function Tu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || qr(l) || Zr(l)))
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
  var Dl = 0, he = null, Ye = null, ut = null, Nu = !1, cn = !1, La = !1, Au = 0, mi = 0, dn = null, vg = 0;
  function et() {
    throw Error(d(321));
  }
  function So(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Vt(e[l], t[l])) return !1;
    return !0;
  }
  function zo(e, t, l, a, n, i) {
    return Dl = i, he = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, J.H = e === null || e.memoizedState === null ? Sf : zf, La = !1, i = l(a, n), La = !1, cn && (i = Gd(
      t,
      l,
      a,
      n
    )), Bd(e), i;
  }
  function Bd(e) {
    J.H = Uu;
    var t = Ye !== null && Ye.next !== null;
    if (Dl = 0, ut = Ye = he = null, Nu = !1, mi = 0, dn = null, t) throw Error(d(300));
    e === null || st || (e = e.dependencies, e !== null && yu(e) && (st = !0));
  }
  function Gd(e, t, l, a) {
    he = e;
    var n = 0;
    do {
      if (cn && (dn = null), mi = 0, cn = !1, 25 <= n) throw Error(d(301));
      if (n += 1, ut = Ye = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      J.H = Ng, i = t(l, a);
    } while (cn);
    return i;
  }
  function jg() {
    var e = J.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? xi(t) : t, e = e.useState()[0], (Ye !== null ? Ye.memoizedState : null) !== e && (he.flags |= 1024), t;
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
    Dl = 0, ut = Ye = he = null, cn = !1, mi = Au = 0, dn = null;
  }
  function _t() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ut === null ? he.memoizedState = ut = e : ut = ut.next = e, ut;
  }
  function at() {
    if (Ye === null) {
      var e = he.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ye.next;
    var t = ut === null ? he.memoizedState : ut.next;
    if (t !== null)
      ut = t, Ye = e;
    else {
      if (e === null)
        throw he.alternate === null ? Error(d(467)) : Error(d(310));
      Ye = e, e = {
        memoizedState: Ye.memoizedState,
        baseState: Ye.baseState,
        baseQueue: Ye.baseQueue,
        queue: Ye.queue,
        next: null
      }, ut === null ? he.memoizedState = ut = e : ut = ut.next = e;
    }
    return ut;
  }
  function ku() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xi(e) {
    var t = mi;
    return mi += 1, dn === null && (dn = []), e = kd(dn, e, t), t = he, (ut === null ? t.memoizedState : ut.next) === null && (t = t.alternate, J.H = t === null || t.memoizedState === null ? Sf : zf), e;
  }
  function _u(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return xi(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === ke) return yt(e);
    }
    throw Error(d(438, String(e)));
  }
  function To(e) {
    var t = null, l = he.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = he.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = ku(), he.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Jt;
    return t.index++, l;
  }
  function Ul(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ou(e) {
    var t = at();
    return No(t, Ye, e);
  }
  function No(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(d(311));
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
        var H = N.lane & -536870913;
        if (H !== N.lane ? (we & H) === H : (Dl & H) === H) {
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
            }), H === Aa && (O = !0);
          else if ((Dl & M) === M) {
            N = N.next, M === Aa && (O = !0);
            continue;
          } else
            H = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, p === null ? (r = p = H, s = i) : p = p.next = H, he.lanes |= M, ia |= M;
          H = N.action, La && l(i, H), i = N.hasEagerState ? N.eagerState : l(i, H);
        } else
          M = {
            lane: H,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, p === null ? (r = p = M, s = i) : p = p.next = M, he.lanes |= H, ia |= H;
        N = N.next;
      } while (N !== null && N !== t);
      if (p === null ? s = i : p.next = r, !Vt(i, e.memoizedState) && (st = !0, O && (l = sn, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = s, e.baseQueue = p, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Ao(e) {
    var t = at(), l = t.queue;
    if (l === null) throw Error(d(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var s = n = n.next;
      do
        i = e(i, s.action), s = s.next;
      while (s !== n);
      Vt(i, t.memoizedState) || (st = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Vd(e, t, l) {
    var a = he, n = at(), i = me;
    if (i) {
      if (l === void 0) throw Error(d(407));
      l = l();
    } else l = t();
    var s = !Vt(
      (Ye || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, st = !0), n = n.queue, Oo(Zd.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || s || ut !== null && (ut.memoizedState.tag & 1) !== 0, fn(
      e ? 9 : 8,
      { destroy: void 0 },
      qd.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, Ze === null) throw Error(d(349));
      i || (Dl & 127) !== 0 || Yd(a, t, l);
    }
    return l;
  }
  function Yd(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = he.updateQueue, t === null ? (t = ku(), he.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function qd(e, t, l, a) {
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
      return !Vt(e, l);
    } catch {
      return !0;
    }
  }
  function Xd(e) {
    var t = za(e, 2);
    t !== null && Bt(t, e, 2);
  }
  function ko(e) {
    var t = _t();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), La) {
        E(!0);
        try {
          l();
        } finally {
          E(!1);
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
      Ye,
      typeof a == "function" ? a : Ul
    );
  }
  function Sg(e, t, l, a, n) {
    if (Du(e)) throw Error(d(485));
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
      J.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Jd(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Jd(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = J.T, s = {};
      s.types = i !== null ? i.types : null, J.T = s;
      try {
        var r = l(n, a), p = J.S;
        p !== null && p(s, r), Wd(e, t, r);
      } catch (N) {
        _o(e, t, N);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), J.T = i;
      }
    } else
      try {
        i = l(n, a), Wd(e, t, i);
      } catch (N) {
        _o(e, t, N);
      }
  }
  function Wd(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        $d(e, t, a);
      },
      function(a) {
        return _o(e, t, a);
      }
    ) : $d(e, t, l);
  }
  function $d(e, t, l) {
    t.status = "fulfilled", t.value = l, Id(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Jd(e, l)));
  }
  function _o(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Id(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Id(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Fd(e, t) {
    return t;
  }
  function Pd(e, t) {
    if (me) {
      var l = Ze.formState;
      if (l !== null) {
        e: {
          var a = he;
          if (me) {
            if (Qe) {
              t: {
                for (var n = Qe, i = el; n.nodeType !== 8; ) {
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
                Qe = ll(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            Kl(a);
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
      he,
      a
    ), a.dispatch = l, a = ko(!1), i = Ho.bind(
      null,
      he,
      !1,
      a.queue
    ), a = _t(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = Sg.bind(
      null,
      he,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function ef(e) {
    var t = at();
    return tf(t, Ye, e);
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
        throw s === on ? Su : s;
      }
    else a = t;
    t = at();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (he.flags |= 2048, fn(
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
    var t = at(), l = Ye;
    if (l !== null)
      return tf(t, l, e);
    at(), t = t.memoizedState, l = at();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function fn(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = he.updateQueue, t === null && (t = ku(), he.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function af() {
    return at().memoizedState;
  }
  function Cu(e, t, l, a) {
    var n = _t();
    he.flags |= e, n.memoizedState = fn(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Lu(e, t, l, a) {
    var n = at();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Ye !== null && a !== null && So(a, Ye.memoizedState.deps) ? n.memoizedState = fn(t, i, l, a) : (he.flags |= e, n.memoizedState = fn(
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
    he.flags |= 4;
    var t = he.updateQueue;
    if (t === null)
      t = ku(), he.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function uf(e) {
    var t = at().memoizedState;
    return wg({ ref: t, nextImpl: e }), function() {
      if ((De & 2) !== 0) throw Error(d(440));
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
    var l = at();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && So(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function ff(e, t) {
    var l = at();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && So(t, a[1]))
      return a[0];
    if (a = e(), La) {
      E(!0);
      try {
        e();
      } finally {
        E(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Lo(e, t, l) {
    return l === void 0 || (Dl & 1073741824) !== 0 && (we & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Sh(), he.lanes |= e, ia |= e, l);
  }
  function hf(e, t, l, a) {
    return Vt(l, t) ? l : Pl.current !== null ? (e = Lo(e, l, a), Vt(e, t) || (st = !0), e) : (Dl & 106) === 0 || (Dl & 1073741824) !== 0 && (we & 261930) === 0 ? (st = !0, e.memoizedState = l) : (e = Sh(), he.lanes |= e, ia |= e, t);
  }
  function pf(e, t, l, a, n) {
    var i = $.p;
    $.p = i !== 0 && 8 > i ? i : 8;
    var s = J.T, r = {};
    r.types = s !== null ? s.types : null, J.T = r, Ho(e, !1, t, l);
    try {
      var p = n(), N = J.S;
      if (N !== null && N(r, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var O = yg(
          p,
          a
        );
        bi(
          e,
          t,
          O,
          Xt(e)
        );
      } else
        bi(
          e,
          t,
          a,
          Xt(e)
        );
    } catch (H) {
      bi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: H },
        Xt()
      );
    } finally {
      $.p = i, s !== null && r.types !== null && (s.types = r.types), J.T = s;
    }
  }
  function Eg() {
  }
  function Do(e, t, l, a) {
    if (e.tag !== 5) throw Error(d(476));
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
      Xt()
    );
  }
  function Uo() {
    return yt(_n);
  }
  function xf() {
    return at().memoizedState;
  }
  function bf() {
    return at().memoizedState;
  }
  function Mg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Xt();
          e = Il(l);
          var a = Fl(t, e, l);
          a !== null && (Bt(a, t, l), fi(a, t, l)), t = { cache: ro() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Tg(e, t, l) {
    var a = Xt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Du(e) ? vf(t, l) : (l = eo(e, t, l, a), l !== null && (Bt(l, e, a), jf(l, t, a)));
  }
  function yf(e, t, l) {
    var a = Xt();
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
          if (n.hasEagerState = !0, n.eagerState = r, Vt(r, s))
            return fu(e, t, n, 0), Ze === null && du(), !1;
        } catch {
        } finally {
        }
      if (l = eo(e, t, n, a), l !== null)
        return Bt(l, e, a), jf(l, t, a), !0;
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
      if (t) throw Error(d(479));
    } else
      t = eo(
        e,
        l,
        a,
        2
      ), t !== null && Bt(t, e, 2);
  }
  function Du(e) {
    var t = e.alternate;
    return e === he || t !== null && t === he;
  }
  function vf(e, t) {
    cn = Nu = !0;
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
    use: _u,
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
    use: _u,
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
        E(!0);
        try {
          e();
        } finally {
          E(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = _t();
      if (l !== void 0) {
        var n = l(t);
        if (La) {
          E(!0);
          try {
            l(t);
          } finally {
            E(!1);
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
        he,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = _t();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = ko(e);
      var t = e.queue, l = yf.bind(null, he, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Co,
    useDeferredValue: function(e, t) {
      var l = _t();
      return Lo(l, e, t);
    },
    useTransition: function() {
      var e = ko(!1);
      return e = pf.bind(
        null,
        he,
        e.queue,
        !0,
        !1
      ), _t().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = he, n = _t();
      if (me) {
        if (l === void 0)
          throw Error(d(407));
        l = l();
      } else {
        if (l = t(), Ze === null)
          throw Error(d(349));
        (we & 127) !== 0 || Yd(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, nf(Zd.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, fn(
        9,
        { destroy: void 0 },
        qd.bind(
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
      var e = _t(), t = Ze.identifierPrefix;
      if (me) {
        var l = pl, a = hl;
        l = (a & ~(1 << 32 - G(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Au++, 0 < l && (t += "H" + l.toString(32)), t += "_";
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
        he,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: To,
    useCacheRefresh: function() {
      return _t().memoizedState = Mg.bind(
        null,
        he
      );
    },
    useEffectEvent: function(e) {
      var t = _t(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((De & 2) !== 0)
          throw Error(d(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, zf = {
    readContext: yt,
    use: _u,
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
      var l = at();
      return hf(
        l,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ou(Ul)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : xi(e),
        t
      ];
    },
    useSyncExternalStore: Vd,
    useId: xf,
    useHostTransitionStatus: Uo,
    useFormState: ef,
    useActionState: ef,
    useOptimistic: function(e, t) {
      var l = at();
      return Kd(l, Ye, e, t);
    },
    useMemoCache: To,
    useCacheRefresh: bf,
    useEffectEvent: uf
  }, Ng = {
    readContext: yt,
    use: _u,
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
      var l = at();
      return Ye === null ? Lo(l, e, t) : hf(
        l,
        Ye.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ao(Ul)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : xi(e),
        t
      ];
    },
    useSyncExternalStore: Vd,
    useId: xf,
    useHostTransitionStatus: Uo,
    useFormState: lf,
    useActionState: lf,
    useOptimistic: function(e, t) {
      var l = at();
      return Ye !== null ? Kd(l, Ye, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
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
      var a = Xt(), n = Il(a);
      n.payload = t, l != null && (n.callback = l), t = Fl(e, n, a), t !== null && (Bt(t, e, a), fi(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Xt(), n = Il(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Fl(e, n, a), t !== null && (Bt(t, e, a), fi(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Xt(), a = Il(l);
      a.tag = 2, t != null && (a.callback = t), t = Fl(e, a, l), t !== null && (Bt(t, e, l), fi(t, e, l));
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
  function kf(e) {
    return e = Il(e), e.tag = 3, e;
  }
  function _f(e, t, l, a) {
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
      Af(t, l, a), typeof n != "function" && (ua === null ? ua = /* @__PURE__ */ new Set([this]) : ua.add(this));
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
        throw Error(d(435, l.tag));
      }
      return wr(e, a, n), ns(), !1;
    }
    if (me)
      return t = vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== io && (e = Error(d(422), { cause: a }), si(It(e, l)))) : (a !== io && (t = Error(d(423), {
        cause: a
      }), si(
        It(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = It(a, l), n = Go(
        e.stateNode,
        a,
        n
      ), mo(e, n), tt !== 4 && (tt = 2)), !1;
    var i = Error(d(520), { cause: a });
    if (i = It(i, l), Mi === null ? Mi = [i] : Mi.push(i), tt !== 4 && (tt = 2), t === null) return !0;
    a = It(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Go(l.stateNode, a, e), mo(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (ua === null || !ua.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = kf(n), _f(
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
  var Vo = Error(d(461)), st = !1;
  function ct(e, t, l, a) {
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
    ), r = wo(), e !== null && !st ? (Eo(e, t, n), Hl(e, t, n)) : (me && r && mu(t), t.flags |= 1, ct(e, t, a, n), t.child);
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
    return t.flags |= 1, e = _l(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Lf(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (ni(i, a) && e.ref === t.ref)
        if (st = !1, t.pendingProps = a = i, Wo(e, n))
          (e.flags & 131072) !== 0 && (st = !0);
        else
          return t.lanes = e.lanes, Hl(e, t, n);
    }
    return Yo(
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
      i !== null ? (ju(t, i.cachePool), Hd(t, i), ta(), t.memoizedState = null) : (e !== null && ju(t, null), bo(), ta());
    return ct(e, t, n, l), t.child;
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
    return i = i === null ? null : { parent: it._currentValue, pool: i }, t.memoizedState = {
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
  function kg(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (me) {
        if (a.mode === "hidden")
          return e = Ru(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, yi(null, e);
        if (vo(t), (e = Qe) ? (e = r1(
          e,
          el
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ql !== null ? { id: hl, overflow: pl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = yd(e), l.return = t, t.child = l, ht = t, Qe = null)) : e = null, e === null) throw Kl(t);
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
        else throw Error(d(558));
      else if (st || Ta(e, t, l, !1), n = (l & e.childLanes) !== 0, st || n) {
        if (Pl.current === null) {
          if (a = Ze, a !== null && (s = Sc(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, za(e, s), Bt(a, e, s), Vo;
          ns();
        }
        t = Hf(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Qe = ll(s.nextSibling), ht = t, me = !0, Xl = null, el = !1, e !== null && Sd(t, e), t = Ru(t, a), t.flags |= 134221824;
      return t;
    }
    return e = _l(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function hn(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(d(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Yo(e, t, l, a, n) {
    return Na(t), l = zo(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = wo(), e !== null && !st ? (Eo(e, t, n), Hl(e, t, n)) : (me && a && mu(t), t.flags |= 1, ct(e, t, l, n), t.child);
  }
  function Rf(e, t, l, a, n, i) {
    return Na(t), t.updateQueue = null, l = Gd(
      t,
      a,
      l,
      n
    ), Bd(e), a = wo(), e !== null && !st ? (Eo(e, t, i), Hl(e, t, i)) : (me && a && mu(t), t.flags |= 1, ct(e, t, l, i), t.child);
  }
  function Bf(e, t, l, a, n) {
    if (Na(t), t.stateNode === null) {
      var i = ln, s = l.contextType;
      typeof s == "object" && s !== null && (i = yt(s)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Bo, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, po(t), s = l.contextType, i.context = typeof s == "object" && s !== null ? yt(s) : ln, i.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Ro(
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
      s = ln, typeof O == "object" && O !== null && (s = yt(O));
      var H = l.getDerivedStateFromProps;
      O = typeof H == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = t.pendingProps !== r, O || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || N !== s) && Ef(
        t,
        i,
        a,
        s
      ), $l = !1;
      var M = t.memoizedState;
      i.state = M, pi(t, a, i, n), hi(), N = t.memoizedState, r || M !== N || $l ? (typeof H == "function" && (Ro(
        t,
        l,
        H,
        a
      ), N = t.memoizedState), (p = $l || wf(
        t,
        l,
        p,
        a,
        M,
        N,
        s
      )) ? (O || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = N), i.props = a, i.state = N, i.context = s, a = p) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, go(e, t), s = t.memoizedProps, O = Da(l, s), i.props = O, H = t.pendingProps, M = i.context, N = l.contextType, p = ln, typeof N == "object" && N !== null && (p = yt(N)), r = l.getDerivedStateFromProps, (N = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== H || M !== p) && Ef(
        t,
        i,
        a,
        p
      ), $l = !1, M = t.memoizedState, i.state = M, pi(t, a, i, n), hi();
      var _ = t.memoizedState;
      s !== H || M !== _ || $l || e !== null && e.dependencies !== null && yu(e.dependencies) ? (typeof r == "function" && (Ro(
        t,
        l,
        r,
        a
      ), _ = t.memoizedState), (O = $l || wf(
        t,
        l,
        O,
        a,
        M,
        _,
        p
      ) || e !== null && e.dependencies !== null && yu(e.dependencies)) ? (N || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, _, p), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        _,
        p
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = _), i.props = a, i.state = _, i.context = p, a = O) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, hn(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = Ca(
      t,
      e.child,
      null,
      n
    ), t.child = Ca(
      t,
      null,
      l,
      n
    )) : ct(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = Hl(
      e,
      t,
      n
    ), e;
  }
  function Gf(e, t, l, a) {
    return Ea(), t.flags |= 256, ct(e, t, l, a), t.child;
  }
  var qo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Zo(e) {
    return { baseLanes: e, cachePool: Nd() };
  }
  function Qo(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Qt), e;
  }
  function Vf(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, s;
    if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (jt.current & 2) !== 0), s && (n = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (me) {
        if (n ? ea(t) : ta(), (e = Qe) ? (e = r1(
          e,
          el
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ql !== null ? { id: hl, overflow: pl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = yd(e), l.return = t, t.child = l, ht = t, Qe = null)) : e = null, e === null) throw Kl(t);
        return Zr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (ta(), n = t.mode, i = Bu(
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
      ), t.memoizedState = qo, yi(null, a)) : (ea(t), Xo(t, i));
    }
    var r = e.memoizedState;
    if (r !== null) {
      var p = r.dehydrated;
      if (p !== null)
        return _g(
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
    return n ? (ta(), n = a.fallback, i = t.mode, r = e.child, p = r.sibling, a = _l(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, p !== null ? n = _l(p, n) : (n = wa(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, yi(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = Zo(l) : (i = n.cachePool, i !== null ? (r = it._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = Nd(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Qo(
      e,
      s,
      l
    ), t.memoizedState = qo, yi(e.child, a)) : (ea(t), l = e.child, e = l.sibling, l = _l(l, {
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
    return e = Dt(22, e, null, t), e.lanes = 0, e;
  }
  function Gu(e, t, l) {
    return Ca(t, e.child, null, l), e = Xo(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function _g(e, t, l, a, n, i, s, r) {
    if (l)
      return t.flags & 256 ? (ea(t), t.flags &= -257, Gu(
        e,
        t,
        r
      )) : t.memoizedState !== null ? (ta(), t.child = e.child, t.flags |= 128, null) : (ta(), i = n.fallback, s = t.mode, n = Bu(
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
      ), t.memoizedState = qo, yi(null, n));
    if (ea(t), Zr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var p = a.dgst;
      return a = p, a !== "" && (n = Error(d(419)), n.stack = "", n.digest = a, si({ value: n, source: null, stack: null })), Gu(
        e,
        t,
        r
      );
    }
    if (st || Ta(e, t, r, !1), a = (r & e.childLanes) !== 0, st || a) {
      if (Pl.current !== null)
        return Gu(
          e,
          t,
          r
        );
      if (a = Ze, a !== null && (n = Sc(
        a,
        r
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, za(e, n), Bt(a, e, n), Vo;
      return qr(i) || ns(), Gu(
        e,
        t,
        r
      );
    }
    return qr(i) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Qe = ll(i.nextSibling), ht = t, me = !0, Xl = null, el = !1, e !== null && Sd(t, e), t = Xo(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Yf(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), bu(e.return, t, l);
  }
  function qf(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Tu(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Vu(e, t, l, a, n, i) {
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
    if (r ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, gi(t, s), n === "backwards" && e !== null ? (Ko(e), ct(e, t, a, l), Ko(e)) : ct(e, t, a, l), a = me ? ui : 0, !r && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Yf(e, l, t);
        else if (e.tag === 19)
          Yf(e, l, t);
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
        l = qf(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, Ko(t)), Vu(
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
        Vu(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        Vu(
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
        l = qf(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Vu(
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
    return Jl(t, t.type, a.value), ct(e, t, a.children, l), t.child;
  }
  function Hl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), ia |= t.lanes, (l & t.childLanes) === 0)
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
      throw Error(d(153));
    if (t.child !== null) {
      for (e = t.child, l = _l(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = _l(e, e.pendingProps), l.return = t;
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
        mt(t, t.stateNode.containerInfo), Jl(t, it, e.memoizedState.cache), Ea();
        break;
      case 27:
      case 5:
        Hn(t);
        break;
      case 4:
        mt(t, t.stateNode.containerInfo);
        break;
      case 10:
        Jl(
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
            return ea(t), t.flags |= 128, null;
          a = Ta(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? Vf(e, t, l) : (ea(t), e = Hl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        ea(t);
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
        Jl(t, it, e.memoizedState.cache);
    }
    return Hl(e, t, l);
  }
  function Qf(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        st = !0;
      else {
        if (!Wo(e, l) && (t.flags & 128) === 0)
          return st = !1, Og(
            e,
            t,
            l
          );
        st = (e.flags & 131072) !== 0;
      }
    else
      st = !1, me && (t.flags & 1048576) !== 0 && jd(t, ui, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = _a(t.elementType), t.type = e, typeof e == "function")
            to(e) ? (a = Da(e, a), t.tag = 1, t = Bf(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Yo(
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
              } else if (n === Te) {
                t.tag = 14, t = Cf(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === ke) {
                t.tag = 10, t.type = e, t = Zf(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = D(e) || e, Error(d(306, t, ""));
          }
        }
        return t;
      case 0:
        return Yo(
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
          if (mt(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(d(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, go(e, t), pi(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, Jl(t, it, a), a !== i.cache && oo(
            t,
            [it],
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
              n = It(
                Error(d(424)),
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
              for (Qe = ll(e.firstChild), ht = t, me = !0, Xl = null, el = !0, l = Ld(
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
            ct(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return hn(e, t), e === null ? (l = m1(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : me || (t.stateNode = Wh(
          t.type,
          t.pendingProps,
          dt.current,
          t
        )) : t.memoizedState = m1(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Hn(t), e === null && me && (a = t.stateNode = f1(
          t.type,
          t.pendingProps,
          dt.current
        ), ht = t, el = !0, n = Qe, ra(t.type) ? (Qr = n, Qe = ll(a.firstChild)) : Qe = n), ct(
          e,
          t,
          t.pendingProps.children,
          l
        ), hn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && me && ((n = a = Qe) && (a = M0(
          a,
          t.type,
          t.pendingProps,
          el
        ), a !== null ? (t.stateNode = a, ht = t, Qe = ll(a.firstChild), el = !1, n = !0) : n = !1), n || Kl(t)), Hn(t), n = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = i.children, Ur(n, i) ? a = null : s !== null && Ur(n, s) && (t.flags |= 32), t.memoizedState !== null && (n = zo(
          e,
          t,
          jg,
          null,
          null,
          l
        ), _n._currentValue = n), hn(e, t), ct(e, t, a, l), t.child;
      case 6:
        return e === null && me && ((e = l = Qe) && (l = T0(
          l,
          t.pendingProps,
          el
        ), l !== null ? (t.stateNode = l, ht = t, Qe = null, e = !0) : e = !1), e || Kl(t)), null;
      case 13:
        return Vf(e, t, l);
      case 4:
        return mt(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ca(
          t,
          null,
          a,
          l
        ) : ct(e, t, a, l), t.child;
      case 11:
        return Of(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, hn(e, t), ct(e, t, a, l), t.child;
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
        return Zf(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, Na(t), n = yt(n), a = a(n), t.flags |= 1, ct(e, t, a, l), t.child;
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
        return kg(e, t, l);
      case 22:
        return Df(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Na(t), a = yt(it), e === null ? (n = fo(), n === null && (n = Ze, i = ro(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, po(t), Jl(t, it, n)) : ((e.lanes & l) !== 0 && (go(e, t), pi(t, null, null, l), hi()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Jl(t, it, a)) : (a = i.cache, Jl(t, it, a), a !== n.cache && oo(
          t,
          [it],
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : me && mu(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : hn(e, t), ct(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(d(156, t.tag));
  }
  function Rl(e) {
    e.flags |= 4;
  }
  function $o(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? v1(t, a) : v1(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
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
    else if (e.flags |= 16777216, !j1(t))
      if (Mh()) e.flags |= 8192;
      else
        throw Oa = zu, ho;
  }
  function Yu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? yc() : 536870912, e.lanes |= t, bn |= t);
  }
  function vi(e, t) {
    if (!me)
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
  function Xe(e) {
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
        return Xe(t), null;
      case 1:
        return Xe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Ll(it), Et(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (un(t) ? Rl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, uo())), Xe(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (Rl(t), i !== null ? (Xe(t), Xf(t, i)) : (Xe(t), $o(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (Rl(t), Xe(t), Xf(t, i)) : (Xe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Rl(t), Xe(t), $o(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (qa(t), l = dt.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Rl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(d(166));
            return Xe(t), t.subtreeFlags &= -33554433, null;
          }
          e = de.current, un(t) ? zd(t) : (e = f1(n, a, l), t.stateNode = e, Rl(t));
        }
        return Xe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (qa(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Rl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(d(166));
            return Xe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = de.current, un(t))
            zd(t);
          else {
            var s = _i(
              dt.current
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
            i[bt] = t, i[Lt] = a;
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
        return Xe(t), t.subtreeFlags &= -33554433, $o(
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
            throw Error(d(166));
          if (e = dt.current, un(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = ht, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[bt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Qh(e.nodeValue, l)), e || Kl(t, !0);
          } else
            e = _i(e).createTextNode(
              a
            ), e[bt] = t, t.stateNode = e;
        }
        return Xe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = un(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(d(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(557));
              e[bt] = t;
            } else
              Ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), e = !1;
          } else
            l = uo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Yt(t), t) : (Yt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(d(558));
        }
        return Xe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = un(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(d(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(d(317));
              n[bt] = t;
            } else
              Ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), n = !1;
          } else
            n = uo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Yt(t), t) : (Yt(t), null);
        }
        return Yt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Yu(t, t.updateQueue), Xe(t), null);
      case 4:
        return Et(), e === null && _r(t.stateNode.containerInfo), t.flags |= 67108864, Xe(t), null;
      case 10:
        return Ll(t.type), Xe(t), null;
      case 19:
        if (jo(t), a = t.memoizedState, a === null) return Xe(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) vi(a, !1);
          else {
            if (tt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = Tu(e), i !== null) {
                  for (t.flags |= 128, vi(a, !1), e = i.updateQueue, t.updateQueue = e, Yu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    bd(l, e), l = l.sibling;
                  return gi(
                    t,
                    jt.current & 1 | 2
                  ), me && Ol(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Mt() > es && (t.flags |= 128, n = !0, vi(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = Tu(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Yu(t, e), vi(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !me)
                return Xe(t), null;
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Mt(), e.sibling = null, i = jt.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || me ? gi(t, i) : (l = i, q(vt, t), q(jt, l), Tt === null && (Tt = t)), me && Ol(t, a.treeForkCount), e;
        }
        return Xe(t), null;
      case 22:
      case 23:
        return Yt(t), yo(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), l = t.updateQueue, l !== null && Yu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && Y(ka), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Ll(it), Xe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Xe(t), null;
    }
    throw Error(d(156, t.tag));
  }
  function Lg(e, t) {
    switch (no(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ll(it), Et(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return qa(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Yt(t), t.alternate === null)
            throw Error(d(340));
          Ea();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Yt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(d(340));
          Ea();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return jo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Et(), null;
      case 10:
        return Ll(t.type), null;
      case 22:
      case 23:
        return Yt(t), yo(), e !== null && Y(ka), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ll(it), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Kf(e, t) {
    switch (no(t), t.tag) {
      case 3:
        Ll(it), Et();
        break;
      case 26:
      case 27:
      case 5:
        qa(t);
        break;
      case 4:
        Et();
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
        Yt(t), yo(), e !== null && Y(ka);
        break;
      case 24:
        Ll(it);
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
      Ge(t, t.return, r);
    }
  }
  function la(e, t, l) {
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
                Ge(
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
      Ge(t, t.return, O);
    }
  }
  function Jf(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Ud(t, l);
      } catch (a) {
        Ge(e, e.return, a);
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
      Ge(e, t, a);
    }
  }
  function gl(e, t) {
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
            (n.ref === null || n.ref.name !== i) && (n.ref = l1(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Kt(e);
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
      Ge(e, t, r);
    }
  }
  function St(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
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
  function qu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        o1(
          e.stateNode,
          t[l]
        );
  }
  function $f(e) {
    for (var t = e.return; t !== null && (Fo(t) && o1(e.stateNode, t.stateNode), !Io(t)); )
      t = t.return;
  }
  function Si(e) {
    for (var t = e.return; t !== null && (Fo(t) && E0(e.stateNode, t.stateNode), !Io(t)); )
      t = t.return;
  }
  function Io(e) {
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
      Ge(e, e.return, n);
    }
  }
  function er(e, t, l) {
    try {
      var a = e.stateNode;
      u0(a, e.type, l, t), a[Lt] = t;
    } catch (n) {
      Ge(e, e.return, n);
    }
  }
  function If(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ra(e.type) || e.tag === 4;
  }
  function tr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || If(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ra(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function lr(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = fl)), qu(e, a), Oe = !0;
    else if (n !== 4 && (n === 27 && (qu(e, a), a = null, ra(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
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
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), qu(e, a), Oe = !0;
    else if (n !== 4 && (n === 27 && (qu(e, a), a = null, ra(e.type) && (l = e.stateNode)), e = e.child, e !== null))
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
      zt(t, a, l), t[bt] = e, t[Lt] = l;
    } catch (i) {
      Ge(e, e.return, i);
    }
  }
  var Qu = !1, qt = null;
  function Pf(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Qu = !0);
  }
  var ml = null;
  function eh() {
    var e = ml;
    return ml = null, e;
  }
  var Ut = 0;
  function pn(e, t, l, a, n) {
    return Ut = 0, th(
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
        Qu = !0, e1(
          s,
          Ut === 0 ? t : t + "_" + Ut,
          l
        ), Ut++;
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
  function xl(e, t) {
    for (; e !== null; )
      e.tag === 5 ? t1(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || xl(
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
            throw Error(d(544));
          var l = t.name;
          t = kl(t.default, t.share), t !== "none" && (pn(
            e,
            l,
            t,
            null,
            !1
          ) || xl(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function ar(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = Al(a, l), i = kl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? pn(e, n, i, null, !1) ? (Xu(e), l.paired || t || Sn(e, a.onEnter)) : xl(e.child, !1) : Xu(e);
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
                  var i = kl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (pn(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, Sn(e, l.onShare)) : xl(e.child, !1)), t.delete(a), t.size === 0) break;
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
      var t = e.memoizedProps, l = Al(t, e.stateNode), a = qt !== null ? qt.get(l) : void 0, n = kl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (pn(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, qt.delete(l), Sn(e, t.onShare)) : Sn(e, t.onExit) : xl(e.child, !1)), qt !== null && nr(e);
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
        t = kl(t.default, t.update), e.flags &= -5, t !== "none" && pn(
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
            t.paired !== null && (t.paired = null, xl(e.child, !1));
          }
          ur(e);
        }
        e = e.sibling;
      }
  }
  function Ku(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, xl(e.child, !1), ur(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ku(e), e = e.sibling;
    else ur(e);
  }
  function ah(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? xl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && ah(e), e = e.sibling;
  }
  function sr(e, t, l, a, n, i, s) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var p = t.stateNode;
        if (i !== null && Ut < i.length) {
          var N = i[Ut], O = Br(p);
          (N.view || O.view) && (r = !0);
          var H;
          if (H = (e.flags & 4) === 0)
            if (O.clip) H = !0;
            else {
              H = N.rect;
              var M = O.rect;
              H = H.y !== M.y || H.x !== M.x || H.height !== M.height || H.width !== M.width;
            }
          H && (e.flags |= 4), O.abs ? O = !N.abs : (N = N.rect, O = O.rect, O = N.height !== O.height || N.width !== O.width), O && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && e1(
          p,
          Ut === 0 ? l : l + "_" + Ut,
          n
        ), r && (e.flags & 4) !== 0 || (ml === null && (ml = []), ml.push(
          p,
          Ut === 0 ? a : a + "_" + Ut,
          t.memoizedProps
        )), Ut++;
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
        var l = e.memoizedProps, a = e.stateNode, n = Al(l, a), i = kl(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var r = e.child;
        Ut = 0, n = sr(
          a,
          r,
          n,
          n,
          i,
          s,
          !1
        ), (e.flags & 4) !== 0 && n && Sn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && nh(e);
      e = e.sibling;
    }
  }
  var pt = !1, He = !1, bl = !1, or = !1, ih = typeof WeakSet == "function" ? WeakSet : Set, gt = null, yl = !1, zi = !1, Ju = !1, rr = !1;
  function Dg(e, t, l) {
    if (e = e.containerInfo, Lr = On, e = od(e), Js(e)) {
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
            var r = 0, p = -1, N = -1, O = 0, H = 0, M = e, _ = null;
            t: for (; ; ) {
              for (var X; M !== a || i !== 0 && M.nodeType !== 3 || (p = r + i), M !== s || n !== 0 && M.nodeType !== 3 || (N = r + n), M.nodeType === 3 && (r += M.nodeValue.length), (X = M.firstChild) !== null; )
                _ = M, M = X;
              for (; ; ) {
                if (M === e) break t;
                if (_ === a && ++O === i && (p = r), _ === s && ++H === n && (N = r), (X = M.nextSibling) !== null) break;
                M = _, _ = M.parentNode;
              }
              M = X;
            }
            a = p === -1 || N === -1 ? null : { start: p, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Dr = { focusedElem: e, selectionRange: a }, On = !1, l = (l & 335544064) === l, gt = t, t = l ? 9270 : 1024; gt !== null; ) {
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
              Ge(t, t.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              Yr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Yr(a);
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
          ), n = t.memoizedProps, n = kl(n.default, n.update), n !== "none" && pn(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(d(163));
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
        vl(e, l), a & 4 && ji(5, l);
        break;
      case 1:
        if (vl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Ge(l, l.return, s);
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
              Ge(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Jf(l), a & 512 && gl(l, l.return);
        break;
      case 3:
        if (vl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            Ge(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Ff(l);
      case 26:
      case 5:
        vl(e, l), t === null && a & 4 && Po(l), a & 512 && gl(l, l.return);
        break;
      case 12:
        vl(e, l);
        break;
      case 31:
        vl(e, l), a & 4 && ch(e, l);
        break;
      case 13:
        vl(e, l), a & 4 && dh(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = Kg.bind(
          null,
          l
        ), N0(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || pt, !a) {
          var i = t !== null && t.memoizedState !== null || He;
          t = pt, n = He, pt = a, (He = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), sl(
            e,
            l,
            a
          )) : vl(e, l), pt = t, He = n;
        }
        break;
      case 30:
        vl(e, l), a & 512 && gl(l, l.return);
        break;
      case 7:
        a & 512 && gl(l, l.return);
      default:
        vl(e, l);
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
          Ge(e, e.return, p);
        }
        dr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Oe = !0;
        } catch (p) {
          Ge(e, e.return, p);
        }
        break;
      case 18:
        try {
          var r = e.stateNode;
          t ? Ph(r, !0) : Ph(e.stateNode, !1);
        } catch (p) {
          Ge(e, e.return, p);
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
  var $e = null, Ht = !1;
  function il(e, t, l) {
    for (l = l.child; l !== null; )
      rh(e, t, l), l = l.sibling;
  }
  function rh(e, t, l) {
    if (m && typeof m.onCommitFiberUnmount == "function")
      try {
        m.onCommitFiberUnmount(c, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        He || St(l, t), il(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !He && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        He || St(l, t), Si(l);
        var a = $e, n = Ht;
        ra(l.type) && ($e = l.stateNode, Ht = !1), il(
          e,
          t,
          l
        ), h1(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), $e = a, Ht = n;
        break;
      case 5:
        He || St(l, t), Si(l);
      case 6:
        if (l.tag === 6 && Si(l), a = $e, n = Ht, $e = null, il(
          e,
          t,
          l
        ), $e = a, Ht = n, $e !== null)
          if (Ht)
            try {
              ($e.nodeType === 9 ? $e.body : $e.nodeName === "HTML" ? $e.ownerDocument.body : $e).removeChild(l.stateNode), Oe = !0;
            } catch (i) {
              Ge(
                l,
                t,
                i
              );
            }
          else
            try {
              $e.removeChild(l.stateNode), Oe = !0;
            } catch (i) {
              Ge(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        $e !== null && (Ht ? (e = $e, Fh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Cn(e)) : Fh($e, l.stateNode));
        break;
      case 4:
        a = $e, n = Ht, $e = l.stateNode.containerInfo, Ht = !0, il(
          e,
          t,
          l
        ), $e = a, Ht = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        la(2, l, t), He || la(4, l, t), il(
          e,
          t,
          l
        );
        break;
      case 1:
        He || (St(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Wf(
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
        He = (a = He) || l.memoizedState !== null, il(
          e,
          t,
          l
        ), He = a;
        break;
      case 30:
        St(l, t), il(
          e,
          t,
          l
        );
        break;
      case 7:
        He || St(l, t), il(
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
        Cn(e);
      } catch (l) {
        Ge(t, t.return, l);
      }
    }
  }
  function dh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Cn(e);
      } catch (l) {
        Ge(t, t.return, l);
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
        throw Error(d(435, e.tag));
    }
  }
  function $u(e, t) {
    var l = Ug(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Jg.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function Ot(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = e, r = t, p = r;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (ra(p.type)) {
                $e = p.stateNode, Ht = !1;
                break e;
              }
              break;
            case 5:
              $e = p.stateNode, Ht = !1;
              break e;
            case 3:
            case 4:
              $e = p.stateNode.containerInfo, Ht = !0;
              break e;
          }
          p = p.return;
        }
        if ($e === null) throw Error(d(160));
        rh(s, r, i), $e = null, Ht = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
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
        Ot(t, e, l), Ct(e), n & 4 && (la(3, e, e.return), ji(3, e), la(5, e, e.return));
        break;
      case 1:
        Ot(t, e, l), Ct(e), n & 512 && (He || a === null || St(a, a.return)), n & 64 && pt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = ul, Ot(t, e, l), Ct(e), n & 512 && (He || a === null || St(a, a.return)), n & 4)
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
                        if (i = y1(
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
                        if (i = y1(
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
                        throw Error(d(468, t));
                    }
                    a[bt] = e, ft(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                pt || Wr(i, e.type, e.stateNode);
            else
              e.stateNode = b1(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || He || t.parentNode.removeChild(t)) : n.count--, l === null ? pt || Wr(i, e.type, e.stateNode) : b1(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && er(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Ot(t, e, l), Ct(e), n & 512 && (He || a === null || St(a, a.return)), a !== null && n & 4 && er(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = bl, bl = !1, Ot(t, e, l), bl = i, Ct(e), n & 512 && (He || a === null || St(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Wa(t, ""), Oe = !0;
          } catch (O) {
            Ge(e, e.return, O);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, er(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (or = !0);
        break;
      case 6:
        if (Ot(t, e, l), Ct(e), n & 4) {
          if (e.stateNode === null)
            throw Error(d(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, Oe = !0;
          } catch (O) {
            Ge(e, e.return, O);
          }
        }
        break;
      case 3:
        if (Oe = !1, ds = null, i = ul, ul = Oi(t.containerInfo), Ot(t, e, l), ul = i, Ct(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Cn(t.containerInfo);
          } catch (O) {
            Ge(e, e.return, O);
          }
        or && (or = !1, hh(e)), Oe = !1;
        break;
      case 4:
        n = bl, bl = pt, a = Oc(), i = ul, ul = Oi(
          e.stateNode.containerInfo
        ), Ot(t, e, l), Ct(e), ul = i, Oe && zi && (Ju = !0), Oe = a, bl = n;
        break;
      case 12:
        Ot(t, e, l), Ct(e);
        break;
      case 31:
        Ot(t, e, l), Ct(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $u(e, t)));
        break;
      case 13:
        Ot(t, e, l), Ct(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Pu = Mt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $u(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var r = pt, p = He, N = bl;
        pt = r || i, bl = N || i, He = p || s, Ot(t, e, l), He = p, bl = N, pt = r, Ct(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || s || pt || He || (t = s || He, l = pt, a = He, pt = i || pt, He = t, aa(e, 2), pt = l, He = a), !i && bl || cr(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, $u(e, l))));
        break;
      case 19:
        Ot(t, e, l), Ct(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $u(e, t)));
        break;
      case 30:
        n & 512 && (He || a === null || St(a, a.return)), n = Oc(), i = zi, s = (l & 335544064) === l, r = e.memoizedProps, zi = s && kl(
          r.default,
          r.update
        ) !== "none", Ot(t, e, l), Ct(e), s && a !== null && Oe && (e.flags |= 4), zi = i, Oe = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (He || a === null || St(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Ot(t, e, l), Ct(e);
    }
  }
  function Ct(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (If(a)) {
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
          if (Io(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(d(160));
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
            l.flags & 32 && (Wa(N, ""), l.flags &= -33);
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
            var H = l.stateNode.containerInfo, M = tr(e);
            lr(
              e,
              M,
              H,
              s
            );
            break;
          default:
            throw Error(d(161));
        }
      } catch (_) {
        Ge(e, e.return, _);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function hh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        hh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, On = !0, t.reset(), On = !1), e = e.sibling;
      }
  }
  function gn(e, t) {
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
          if (rr = yl = !1, eh(), gn(t, e), !yl && !Ju) {
            if (e = ml, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                t1(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
          ml = null;
          break;
        case 5:
          gn(t, e);
          break;
        case 4:
          a = yl, yl = !1, gn(t, e), yl && (Ju = !0), yl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? ar(e, !1) : gn(t, e));
          break;
        case 30:
          a = yl, n = eh(), yl = !1, gn(t, e), yl && (e.flags |= 4);
          var i = e.memoizedProps, s = e.stateNode;
          t = Al(i, s), s = Al(l.memoizedProps, s);
          var r = kl(i.default, i.update);
          r === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, Ut = 0, t = sr(
            e,
            l,
            t,
            s,
            r,
            i,
            !0
          ), Ut !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Sn(
            e,
            e.memoizedProps.onUpdate
          ), ml = n) : n !== null && (n.push.apply(n, ml), ml = n), yl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          gn(t, e);
      }
  }
  function vl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        uh(e, t.alternate, t), t = t.sibling;
  }
  function aa(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          la(4, l, l.return), aa(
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
          ), aa(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && h1(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          St(l, l.return), l.tag !== 5 && l.tag !== 27 || Si(l), aa(
            l,
            a
          );
          break;
        case 6:
          Si(l);
          break;
        case 26:
          St(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || He || n.parentNode.removeChild(n), aa(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && aa(
            l,
            a
          );
          break;
        case 30:
          St(l, l.return), aa(
            l,
            a
          );
          break;
        case 7:
          St(l, l.return);
        default:
          aa(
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
              Ge(a, a.return, O);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var p = a.stateNode;
            try {
              var N = n.shared.hiddenCallbacks;
              if (N !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < N.length; n++)
                  Dd(N[n], p);
            } catch (O) {
              Ge(a, a.return, O);
            }
          }
          r && s & 64 && Jf(i), gl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Ff(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || $f(i), sl(
            n,
            i,
            l
          ), r && a === null && s & 4 && Po(i), gl(i, i.return);
          break;
        case 6:
          $f(i);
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
          ), r && a === null && s & 4 && Po(i), gl(i, i.return);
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
          ), gl(i, i.return);
          break;
        case 30:
          sl(
            n,
            i,
            l
          ), gl(i, i.return);
          break;
        case 7:
          gl(i, i.return);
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
            Ge(t, t.return, N);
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
        ) : (s._visibility |= 2, mn(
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
        n && (i = t.alternate, i !== null && (xl(i.child, !0), xl(t.child, !0))), tl(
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
  function mn(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, s = t, r = l, p = a, N = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          mn(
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
          s.memoizedState !== null ? O._visibility & 2 ? mn(
            i,
            s,
            r,
            p,
            n
          ) : wi(
            i,
            s
          ) : (O._visibility |= 2, mn(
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
          mn(
            i,
            s,
            r,
            p,
            n
          ), n && N & 2048 && hr(s.alternate, s);
          break;
        default:
          mn(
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
        ), e.flags & Ua && (e.memoizedState !== null ? Y0(
          l,
          ul,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && z1(l, e)));
        break;
      case 5:
        Ha(
          e,
          t,
          l
        ), e.flags & Ua && (e = e.stateNode, (t & 335544128) === t && z1(l, e));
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
        Ei(e), e.flags & 2048 && la(9, e, e.return);
        break;
      case 3:
        Ei(e);
        break;
      case 12:
        Ei(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Iu(e)) : Ei(e);
        break;
      default:
        Ei(e);
    }
  }
  function Iu(e) {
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
          la(8, t, t.return), Iu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Iu(t));
          break;
        default:
          Iu(t);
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
          la(8, l, t);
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
      var t = yt(it), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(it).controller.signal;
    }
  }, Rg = typeof WeakMap == "function" ? WeakMap : Map, De = 0, Ze = null, je = null, we = 0, Be = 0, Zt = null, na = !1, xn = !1, pr = !1, Bl = 0, tt = 0, ia = 0, Ra = 0, Fu = 0, Qt = 0, bn = 0, Mi = null, Rt = null, gr = !1, Pu = 0, vh = 0, es = 1 / 0, ts = null, ua = null, Ie = 0, ol = null, Ba = null, jl = 0, mr = 0, xr = null, jh = null, yn = null, vn = null, jn = null, Ti = 0, ls = null;
  function Xt() {
    return (De & 2) !== 0 && we !== 0 ? we & -we : J.T !== null ? Tr() : zc();
  }
  function Sh() {
    if (Qt === 0)
      if ((we & 536870912) === 0 || me) {
        var e = $i;
        $i <<= 1, ($i & 3932160) === 0 && ($i = 262144), Qt = e;
      } else Qt = 536870912;
    return e = vt.current, e !== null && (e.flags |= 32), Qt;
  }
  function Sn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = l1(
        Al(e.memoizedProps, l)
      )), vn === null && (vn = []), vn.push(t.bind(null, a));
    }
  }
  function Bt(e, t, l) {
    (e === Ze && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (zn(e, 0), sa(
      e,
      we,
      Qt,
      !1
    )), Jn(e, l), ((De & 2) === 0 || e !== Ze) && (e === Ze && ((De & 2) === 0 && (Ra |= l), tt === 4 && sa(
      e,
      we,
      Qt,
      !1
    )), Sl(e));
  }
  function zh(e, t, l) {
    if ((De & 6) !== 0) throw Error(d(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Kn(e, t), n = a ? Vg(e, t) : yr(e, t, !0), i = a;
    do {
      if (n === 0) {
        xn && !a && sa(e, t, 0, !1);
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
              if (p && (zn(r, s).flags |= 256), s = yr(
                r,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (pr && !p) {
                  r.errorRecoveryDisabledLanes |= i, Ra |= i, n = 4;
                  break e;
                }
                i = Rt, Rt = n, i !== null && (Rt === null ? Rt = i : Rt.push.apply(
                  Rt,
                  i
                ));
              }
              n = s;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          zn(e, 0), sa(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              sa(
                a,
                t,
                Qt,
                !na
              );
              break e;
            case 2:
              Rt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(d(329));
          }
          if ((t & 62914560) === t && (n = Pu + 300 - Mt(), 10 < n)) {
            if (sa(
              a,
              t,
              Qt,
              !na
            ), Fi(a, 0, !0) !== 0) break e;
            jl = t, a.timeoutHandle = Rr(
              wh.bind(
                null,
                a,
                l,
                Rt,
                ts,
                gr,
                t,
                Qt,
                Ra,
                bn,
                na,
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
            Rt,
            ts,
            gr,
            t,
            Qt,
            Ra,
            bn,
            na,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Sl(e);
  }
  function wh(e, t, l, a, n, i, s, r, p, N, O, H, M, _) {
    e.timeoutHandle = -1;
    var X = t.subtreeFlags, F = (i & 335544064) === i;
    if (H = null, (F || X & 8192 || (X & 16785408) === 16785408) && (H = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: fl
    }, qt = null, mh(
      t,
      i,
      H
    ), F && (X = H, F = e.containerInfo, F = (F.nodeType === 9 ? F : F.ownerDocument).__reactViewTransition, F != null && (X.count++, X.waitingForViewTransition = !0, X = Di.bind(X), F.finished.then(X, X))), X = (i & 62914560) === i ? Pu - Mt() : (i & 4194048) === i ? vh - Mt() : 0, X = q0(
      H,
      X
    ), X !== null)) {
      jl = i, e.cancelPendingCommit = X(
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
          H,
          null,
          M,
          _
        )
      ), sa(e, i, s, !N);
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
      H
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
            if (!Vt(i(), n)) return !1;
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
  function sa(e, t, l, a) {
    t = bc(e, t), t &= ~Fu, t &= ~Ra, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - G(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && vc(e, l, t);
  }
  function as() {
    return (De & 6) === 0 ? (Ni(0), !1) : !0;
  }
  function br() {
    if (je !== null) {
      if (Be === 0)
        var e = je.return;
      else
        e = je, Cl = Ma = null, Mo(e), rn = null, di = 0, e = je;
      for (; e !== null; )
        Kf(e.alternate, e), e = e.return;
      je = null;
    }
  }
  function zn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, r0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), jl = 0, br(), Ze = e, je = l = _l(e.current, null), we = t, Be = 0, Zt = null, na = !1, xn = Kn(e, t), pr = !1, bn = Qt = Fu = Ra = ia = tt = 0, Rt = Mi = null, gr = !1, Bl = bc(e, t), du(), l;
  }
  function Eh(e, t) {
    he = null, J.H = Uu, t === on || t === Su ? (t = _d(), Be = 3) : t === ho ? (t = _d(), Be = 4) : Be = t === Vo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Zt = t, je === null && (tt = 1, Hu(
      e,
      It(t, e.current)
    ));
  }
  function Mh() {
    var e = vt.current;
    return e === null ? !0 : (we & 4194048) === we ? Tt === null : (we & 62914560) === we || (we & 536870912) !== 0 ? e === Tt : !1;
  }
  function Th() {
    var e = J.H;
    return J.H = Uu, e === null ? Uu : e;
  }
  function Nh() {
    var e = J.A;
    return J.A = Hg, e;
  }
  function ns() {
    tt = 4, na || (we & 4194048) !== we && vt.current !== null || (xn = !0), (ia & 134217727) === 0 && (Ra & 134217727) === 0 || Ze === null || sa(
      Ze,
      we,
      Qt,
      !1
    );
  }
  function yr(e, t, l) {
    var a = De;
    De |= 2;
    var n = Th(), i = Nh();
    (Ze !== e || we !== t) && (ts = null, zn(e, t)), t = !1;
    var s = tt;
    e: do
      try {
        if (Be !== 0 && je !== null) {
          var r = je, p = Zt;
          switch (Be) {
            case 8:
              br(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              vt.current === null && (t = !0);
              var N = Be;
              if (Be = 0, Zt = null, wn(e, r, p, N), l && xn) {
                s = 0;
                break e;
              }
              break;
            default:
              N = Be, Be = 0, Zt = null, wn(e, r, p, N);
          }
        }
        Gg(), s = tt;
        break;
      } catch (O) {
        Eh(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Cl = Ma = null, De = a, J.H = n, J.A = i, je === null && (Ze = null, we = 0, du()), s;
  }
  function Gg() {
    for (; je !== null; ) Ah(je);
  }
  function Vg(e, t) {
    var l = De;
    De |= 2;
    var a = Th(), n = Nh();
    Ze !== e || we !== t ? (ts = null, es = Mt() + 500, zn(e, t)) : xn = Kn(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && je !== null) {
          t = je;
          var i = Zt;
          t: switch (Be) {
            case 1:
              Be = 0, Zt = null, wn(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (Ad(i)) {
                Be = 0, Zt = null, kh(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Ze !== e || (Be = 7), Sl(e);
              }, i.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              Ad(i) ? (Be = 0, Zt = null, kh(t)) : (Be = 0, Zt = null, wn(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (je.tag) {
                case 26:
                  s = je.memoizedState;
                case 5:
                case 27:
                  var r = je;
                  if (s ? j1(s) : r.stateNode.complete) {
                    Be = 0, Zt = null;
                    var p = r.sibling;
                    if (p !== null) je = p;
                    else {
                      var N = r.return;
                      N !== null ? (je = N, is(N)) : je = null;
                    }
                    break t;
                  }
              }
              Be = 0, Zt = null, wn(e, t, i, 5);
              break;
            case 6:
              Be = 0, Zt = null, wn(e, t, i, 6);
              break;
            case 8:
              br(), tt = 6;
              break e;
            default:
              throw Error(d(462));
          }
        }
        Yg();
        break;
      } catch (O) {
        Eh(e, O);
      }
    while (!0);
    return Cl = Ma = null, J.H = a, J.A = n, De = l, je !== null ? 0 : (Ze = null, we = 0, du(), tt);
  }
  function Yg() {
    for (; je !== null && !Zi(); )
      Ah(je);
  }
  function Ah(e) {
    var t = Qf(e.alternate, e, Bl);
    e.memoizedProps = e.pendingProps, t === null ? is(e) : je = t;
  }
  function kh(e) {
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
          we
        );
        break;
      case 11:
        t = Rf(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          we
        );
        break;
      case 5:
        Mo(t);
        var a = t;
        a === ht && (me ? (xu(a), a.tag === 5 && a.stateNode != null && (Qe = a.stateNode)) : (xu(a), me = !0));
      default:
        Kf(l, t), t = je = bd(t, Bl), t = Qf(l, t, Bl);
    }
    e.memoizedProps = e.pendingProps, t === null ? is(e) : je = t;
  }
  function wn(e, t, l, a) {
    Cl = Ma = null, Mo(t), rn = null, di = 0;
    var n = t.return;
    try {
      if (Ag(
        e,
        n,
        t,
        l,
        we
      )) {
        tt = 1, Hu(
          e,
          It(l, e.current)
        ), je = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw je = n, i;
      tt = 1, Hu(
        e,
        It(l, e.current)
      ), je = null;
      return;
    }
    t.flags & 32768 ? (me || a === 1 ? e = !0 : xn || (we & 536870912) !== 0 ? e = !1 : (na = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = vt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), _h(t, e)) : is(t);
  }
  function is(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        _h(
          t,
          na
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
        je = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        je = t;
        return;
      }
      je = t = e;
    } while (t !== null);
    tt === 0 && (tt = 5);
  }
  function _h(e, t) {
    do {
      var l = Lg(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, je = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        je = e;
        return;
      }
      je = e = l;
    } while (e !== null);
    tt = 6, je = null;
  }
  function Oh(e, t, l, a, n, i, s, r, p, N, O, H) {
    e.cancelPendingCommit = null;
    do
      us();
    while (Ie !== 0);
    if ((De & 6) !== 0) throw Error(d(327));
    if (t !== null) {
      if (t === e.current) throw Error(d(177));
      e === Ze && (je = Ze = null, we = 0), Ba = t, ol = e, jl = l, xr = n, jh = a, qg(
        e,
        t,
        l,
        s,
        r,
        p,
        H
      );
    }
  }
  function qg(e, t, l, a, n, i, s) {
    var r = t.lanes | t.childLanes;
    if (mr = r, r |= Ps, gp(
      e,
      l,
      r,
      a,
      n,
      i
    ), vn = null, (l & 335544064) === l ? (jn = xg(e), a = 10262) : (jn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Wg(xa, function() {
      return zr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Qu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = J.T, J.T = null, n = $.p, $.p = 2, i = De, De |= 4;
      try {
        Dg(e, t, l);
      } finally {
        De = i, $.p = n, J.T = a;
      }
    }
    Ie = 1, Qu ? yn = g0(
      s,
      e.containerInfo,
      jn,
      vr,
      jr,
      Qg,
      Sr,
      zr,
      Zg
    ) : (vr(), jr(), Sr());
  }
  function Zg(e) {
    if (Ie !== 0) {
      var t = ol.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Qg() {
    Ie === 3 && (Ie = 0, ph(Ba, ol), Ie = 4);
  }
  function vr() {
    if (Ie === 1) {
      Ie = 0;
      var e = ol, t = Ba, l = jl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = J.T, J.T = null;
        var n = $.p;
        $.p = 2;
        var i = De;
        De |= 4;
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
                var H = r.ownerDocument || document, M = H && H.defaultView || window;
                if (M.getSelection) {
                  var _ = M.getSelection(), X = r.textContent.length, F = Math.min(p.start, X), pe = p.end === void 0 ? F : Math.min(p.end, X);
                  !_.extend && F > pe && (s = pe, pe = F, F = s);
                  var T = ud(
                    r,
                    F
                  ), v = ud(
                    r,
                    pe
                  );
                  if (T && v && (_.rangeCount !== 1 || _.anchorNode !== T.node || _.anchorOffset !== T.offset || _.focusNode !== v.node || _.focusOffset !== v.offset)) {
                    var k = H.createRange();
                    k.setStart(T.node, T.offset), _.removeAllRanges(), F > pe ? (_.addRange(k), _.extend(v.node, v.offset)) : (k.setEnd(v.node, v.offset), _.addRange(k));
                  }
                }
              }
            }
            for (H = [], _ = r; _ = _.parentNode; )
              _.nodeType === 1 && H.push({
                element: _,
                left: _.scrollLeft,
                top: _.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < H.length; r++) {
              var U = H[r];
              U.element.scrollLeft = U.left, U.element.scrollTop = U.top;
            }
          }
          On = !!Lr, Dr = Lr = null;
        } finally {
          De = i, $.p = n, J.T = a;
        }
      }
      e.current = t, Ie = 2;
    }
  }
  function jr() {
    if (Ie === 2) {
      Ie = 0;
      var e = ol, t = Ba, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = J.T, J.T = null;
        var a = $.p;
        $.p = 2;
        var n = De;
        De |= 4;
        try {
          uh(e, t.alternate, t);
        } finally {
          De = n, $.p = a, J.T = l;
        }
      }
      Ie = 3;
    }
  }
  function Sr() {
    if (Ie === 4 || Ie === 3) {
      Ie = 0;
      var e = yn;
      yn = null, Qi();
      var t = ol, l = Ba, a = jl, n = jh, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Ie = 5 : (Ie = 0, Ba = ol = null, Ch(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (ua = null), ks(a), l = l.stateNode, m && typeof m.onCommitFiberRoot == "function")
        try {
          m.onCommitFiberRoot(
            c,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = J.T, i = $.p, $.p = 2, J.T = null;
        try {
          for (var s = t.onRecoverableError, r = 0; r < n.length; r++) {
            var p = n[r];
            s(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          J.T = l, $.p = i;
        }
      }
      if (n = vn, s = jn, jn = null, n !== null && (vn = null, s === null && (s = []), e !== null))
        for (p = 0; p < n.length; p++)
          l = (0, n[p])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (jl & 3) !== 0 && us(), Sl(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === ls ? Ti++ : (Ti = 0, ls = t) : (Ti = 0, ls = null), Ni(0);
    }
  }
  function Ch(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, oi(t)));
  }
  function us() {
    return yn !== null && (yn.skipTransition(), yn = null), vr(), jr(), Sr(), zr();
  }
  function zr() {
    if (Ie !== 5) return !1;
    var e = ol, t = mr;
    mr = 0;
    var l = ks(jl), a = J.T, n = $.p;
    try {
      $.p = 32 > l ? 32 : l, J.T = null, l = xr, xr = null;
      var i = ol, s = jl;
      if (Ie = 0, Ba = ol = null, jl = 0, (De & 6) !== 0) throw Error(d(331));
      var r = De;
      if (De |= 4, bh(i.current), gh(
        i,
        i.current,
        s,
        l
      ), De = r, Ni(0, !1), m && typeof m.onPostCommitFiberRoot == "function")
        try {
          m.onPostCommitFiberRoot(c, i);
        } catch {
        }
      return !0;
    } finally {
      $.p = n, J.T = a, Ch(e, t);
    }
  }
  function Lh(e, t, l) {
    t = It(l, t), t = Go(e.stateNode, t, 2), e = Fl(e, t, 2), e !== null && (Jn(e, 2), Sl(e));
  }
  function Ge(e, t, l) {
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ua === null || !ua.has(a))) {
            e = It(l, e), l = kf(2), a = Fl(t, l, 2), a !== null && (_f(
              l,
              a,
              t,
              e
            ), Jn(a, 2), Sl(a));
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
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ze === e && (we & l) === l && ((tt === 4 || tt === 3 && (we & 62914560) === we && 300 > Mt() - Pu) && (De & 2) === 0 ? zn(e, 0) : Fu |= l, bn === we && (bn = 0)), Sl(e);
  }
  function Dh(e, t) {
    t === 0 && (t = yc()), e = za(e, t), e !== null && (Jn(e, t), Sl(e));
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
        throw Error(d(314));
    }
    a !== null && a.delete(t), Dh(e, l);
  }
  function Wg(e, t) {
    return Yn(e, t);
  }
  var En = null, Mn = null, Er = !1, ss = !1, Mr = !1, oa = 0;
  function Sl(e) {
    e !== Mn && e.next === null && (Mn === null ? En = Mn = e : Mn = Mn.next = e), ss = !0, Er || (Er = !0, Ig());
  }
  function Ni(e, t) {
    if (!Mr && ss) {
      Mr = !0;
      do
        for (var l = !1, a = En; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, r = a.pingedLanes;
              i = (1 << 31 - G(42 | e) + 1) - 1, i &= n & ~(s & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Bh(a, i));
          } else
            i = we, i = Fi(
              a,
              a === Ze ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || Kn(a, i) || (l = !0, Bh(a, i));
          a = a.next;
        }
      while (l);
      Mr = !1;
    }
  }
  function $g() {
    Uh();
  }
  function Uh() {
    ss = Er = !1;
    var e = 0;
    oa !== 0 && o0() && (e = oa);
    for (var t = Mt(), l = null, a = En; a !== null; ) {
      var n = a.next, i = Hh(a, t);
      i === 0 ? (a.next = null, l === null ? En = n : l.next = n, n === null && (Mn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (ss = !0)), a = n;
    }
    Ie !== 0 && Ie !== 5 || Ni(e), oa !== 0 && (oa = 0);
  }
  function Hh(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - G(i), r = 1 << s, p = n[s];
      p === -1 ? ((r & l) === 0 || (r & a) !== 0) && (n[s] = pp(r, t)) : p <= t && (e.expiredLanes |= r), i &= ~r;
    }
    if (t = Ze, l = we, l = Fi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && qn(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Kn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && qn(a), ks(l)) {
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
      return a = Rh.bind(null, e), l = Yn(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && qn(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Rh(e, t) {
    if (Ie !== 0 && Ie !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (us() && e.callbackNode !== l)
      return null;
    var a = we;
    return a = Fi(
      e,
      e === Ze ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (zh(e, a, t), Hh(e, Mt()), e.callbackNode != null && e.callbackNode === l ? Rh.bind(null, e) : null);
  }
  function Bh(e, t) {
    if (us()) return null;
    zh(e, t, !0);
  }
  function Ig() {
    c0(function() {
      (De & 6) !== 0 ? Yn(
        Zn,
        $g
      ) : Uh();
    });
  }
  function Tr() {
    if (oa === 0) {
      var e = Aa;
      e === 0 && (e = xt, xt <<= 1, (xt & 261888) === 0 && (xt = 256)), oa = e;
    }
    return oa;
  }
  function Gh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : au(e);
  }
  function Fg(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Gh(
        (n[Lt] || null).action
      ), s = a.submitter;
      s && (t = (t = s[Lt] || null) ? Gh(t.formAction) : s.getAttribute("formAction"), t !== null && (i = t, s = null));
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
                if (oa !== 0) {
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
  nl(dd, "onAnimationEnd"), nl(fd, "onAnimationIteration"), nl(hd, "onAnimationStart"), nl("dblclick", "onDoubleClick"), nl("focusin", "onFocus"), nl("focusout", "onBlur"), nl(rg, "onTransitionRun"), nl(cg, "onTransitionStart"), nl(dg, "onTransitionCancel"), nl(pd, "onTransitionEnd"), Ka("onMouseEnter", ["mouseout", "mouseover"]), Ka("onMouseLeave", ["mouseout", "mouseover"]), Ka("onPointerEnter", ["pointerout", "pointerover"]), Ka("onPointerLeave", ["pointerout", "pointerover"]), va(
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
  function Vh(e, t) {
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
  function Se(e, t) {
    var l = t[Ec];
    l === void 0 && (l = t[Ec] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Yh(t, e, 2, !1), l.add(a));
  }
  function kr(e, t, l) {
    var a = 0;
    t && (a |= 4), Yh(
      l,
      e,
      a,
      t
    );
  }
  var os = "_reactListening" + Math.random().toString(36).slice(2);
  function _r(e) {
    if (!e[os]) {
      e[os] = !0, Nc.forEach(function(l) {
        l !== "selectionchange" && (t0.has(l) || kr(l, !1, e), kr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[os] || (t[os] = !0, kr("selectionchange", !1, t));
    }
  }
  function Yh(e, t, l, a) {
    switch (_1(t)) {
      case 2:
        var n = K0;
        break;
      case 8:
        n = J0;
        break;
      default:
        n = Ir;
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
    Vc(function() {
      var N = i, O = Us(l), H = [];
      e: {
        var M = gd.get(e);
        if (M !== void 0) {
          var _ = su, X = e;
          switch (e) {
            case "keypress":
              if (iu(l) === 0) break e;
            case "keydown":
            case "keyup":
              _ = Bp;
              break;
            case "focusin":
              X = "focus", _ = Ys;
              break;
            case "focusout":
              X = "blur", _ = Ys;
              break;
            case "beforeblur":
            case "afterblur":
              _ = Ys;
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
              _ = Zc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = Tp;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = Zp;
              break;
            case dd:
            case fd:
            case hd:
              _ = kp;
              break;
            case pd:
              _ = Xp;
              break;
            case "scroll":
            case "scrollend":
              _ = Ep;
              break;
            case "wheel":
              _ = Jp;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = Op;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _ = Xc;
              break;
            case "submit":
              _ = Yp;
              break;
            case "toggle":
            case "beforetoggle":
              _ = $p;
          }
          var F = (t & 4) !== 0, pe = !F && (e === "scroll" || e === "scrollend"), T = F ? M !== null ? M + "Capture" : null : M;
          F = [];
          for (var v = N, k; v !== null; ) {
            var U = v;
            if (k = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || k === null || T === null || (U = In(v, T), U != null && F.push(
              ki(v, U, k)
            )), pe) break;
            v = v.return;
          }
          0 < F.length && (M = new _(
            M,
            X,
            null,
            l,
            O
          ), H.push({ event: M, listeners: F }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (_ = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", _ && l !== Ds && (X = l.relatedTarget || l.fromElement) && (ya(X) || X[Za]))
            break e;
          (M || _) && (X = O.window === O ? O : (_ = O.ownerDocument) ? _.defaultView || _.parentWindow : window, M ? (_ = l.relatedTarget || l.toElement, M = N, _ = _ ? ya(_) : null, _ !== null && (pe = g(_), F = _.tag, _ !== pe || F !== 5 && F !== 27 && F !== 6) && (_ = null)) : (M = null, _ = N), M !== _ && (F = Zc, U = "onMouseLeave", T = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (F = Xc, U = "onPointerLeave", T = "onPointerEnter", v = "pointer"), pe = M == null ? X : $n(M), k = _ == null ? X : $n(_), X = new F(
            U,
            v + "leave",
            M,
            l,
            O
          ), X.target = pe, X.relatedTarget = k, U = null, ya(O) === N && (F = new F(
            T,
            v + "enter",
            _,
            l,
            O
          ), F.target = k, F.relatedTarget = pe, U = F), pe = U, F = M && _ ? Ae(
            M,
            _,
            l0
          ) : null, M !== null && qh(
            H,
            X,
            M,
            F,
            !1
          ), _ !== null && pe !== null && qh(
            H,
            pe,
            _,
            F,
            !0
          )));
        }
        e: {
          if (M = N ? $n(N) : window, _ = M.nodeName && M.nodeName.toLowerCase(), _ === "select" || _ === "input" && M.type === "file")
            var I = ed;
          else if (Fc(M))
            if (td)
              I = ug;
            else {
              I = ng;
              var Ee = ag;
            }
          else
            _ = M.nodeName, !_ || _.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? N && Ls(N.elementType) && (I = ed) : I = ig;
          if (I && (I = I(e, N))) {
            Pc(
              H,
              I,
              l,
              O
            );
            break e;
          }
          Ee && Ee(e, M, N);
        }
        switch (Ee = N ? $n(N) : window, e) {
          case "focusin":
            (Fc(Ee) || Ee.contentEditable === "true") && (Pa = Ee, Ws = N, ii = null);
            break;
          case "focusout":
            ii = Ws = Pa = null;
            break;
          case "mousedown":
            $s = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            $s = !1, rd(H, l, O);
            break;
          case "selectionchange":
            if (og) break;
          case "keydown":
          case "keyup":
            rd(H, l, O);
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
          Fa ? $c(e, l) && (se = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (se = "onCompositionStart");
        se && (Kc && l.locale !== "ko" && (Fa || se !== "onCompositionStart" ? se === "onCompositionEnd" && Fa && (le = Yc()) : (ql = O, Bs = "value" in ql ? ql.value : ql.textContent, Fa = !0)), Ee = rs(N, se), 0 < Ee.length && (se = new Qc(
          se,
          e,
          null,
          l,
          O
        ), H.push({ event: se, listeners: Ee }), le ? se.data = le : (le = Ic(l), le !== null && (se.data = le)))), (le = Fp ? Pp(e, l) : eg(e, l)) && (se = rs(N, "onBeforeInput"), 0 < se.length && (Ee = new Qc(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), H.push({
          event: Ee,
          listeners: se
        }), Ee.data = le)), Fg(
          H,
          e,
          N,
          l,
          O
        );
      }
      Vh(H, t);
    });
  }
  function ki(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function rs(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = In(e, l), n != null && a.unshift(
        ki(e, n, i)
      ), n = In(e, t), n != null && a.push(
        ki(e, n, i)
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
  function qh(e, t, l, a, n) {
    for (var i = t._reactName, s = []; l !== null && l !== a; ) {
      var r = l, p = r.alternate, N = r.stateNode;
      if (r = r.tag, p !== null && p === a) break;
      r !== 5 && r !== 26 && r !== 27 || N === null || (p = N, n ? (N = In(l, i), N != null && s.unshift(
        ki(l, N, p)
      )) : n || (N = In(l, i), N != null && s.push(
        ki(l, N, p)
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
  function Ve(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Wa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Wa(e, "" + a);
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
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Ve(e, t, "name", n.name, n, null), Ve(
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
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = au(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = fl);
        return;
      case "onScroll":
        a != null && Se("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Se("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(d(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(d(60));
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
        Se("beforetoggle", e), Se("toggle", e), tu(e, "popover", a);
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
          l = zp.get(l) || l, tu(e, l, a);
        else return;
    }
    Oe = !0;
  }
  function Cr(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        Bc(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(d(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(d(60));
            (i != null ? i.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Wa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Wa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Se("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Se("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = fl);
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
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[Lt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            Oe = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : tu(e, l, a);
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
        Se("error", e), Se("load", e);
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
                  throw Error(d(137, t));
                default:
                  Ve(e, t, i, s, l, null);
              }
          }
        n && Ve(e, t, "srcSet", l.srcSet, l, null), a && Ve(e, t, "src", l.src, l, null);
        return;
      case "input":
        Se("invalid", e);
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
                    throw Error(d(137, t));
                  break;
                default:
                  Ve(e, t, a, O, l, null);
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
        Se("invalid", e), a = s = i = null;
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
                Ve(e, t, n, r, l, null);
            }
        t = i, l = s, e.multiple = !!a, t != null ? Ja(e, !!a, t, !1) : l != null && Ja(e, !!a, l, !0);
        return;
      case "textarea":
        Se("invalid", e), i = n = a = null;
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
                if (r != null) throw Error(d(91));
                break;
              default:
                Ve(e, t, s, r, l, null);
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
                Ve(e, t, p, a, l, null);
            }
        return;
      case "dialog":
        Se("beforetoggle", e), Se("toggle", e), Se("cancel", e), Se("close", e);
        break;
      case "iframe":
      case "object":
        Se("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ai.length; a++)
          Se(Ai[a], e);
        break;
      case "image":
        Se("error", e), Se("load", e);
        break;
      case "details":
        Se("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Se("error", e), Se("load", e);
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
                throw Error(d(137, t));
              default:
                Ve(e, t, N, a, l, null);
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
      l.hasOwnProperty(r) && (a = l[r], a != null && Ve(e, t, r, a, l, null));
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
        for (_ in l) {
          var H = l[_];
          if (l.hasOwnProperty(_) && H != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = H;
              default:
                a.hasOwnProperty(_) || Ve(e, t, _, null, a, H);
            }
        }
        for (var M in a) {
          var _ = a[M];
          if (H = l[M], a.hasOwnProperty(M) && (_ != null || H != null))
            switch (M) {
              case "type":
                _ !== H && (Oe = !0), i = _;
                break;
              case "name":
                _ !== H && (Oe = !0), n = _;
                break;
              case "checked":
                _ !== H && (Oe = !0), N = _;
                break;
              case "defaultChecked":
                _ !== H && (Oe = !0), O = _;
                break;
              case "value":
                _ !== H && (Oe = !0), s = _;
                break;
              case "defaultValue":
                _ !== H && (Oe = !0), r = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(d(137, t));
                break;
              default:
                _ !== H && Ve(
                  e,
                  t,
                  M,
                  _,
                  a,
                  H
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
        _ = s = r = M = null;
        for (i in l)
          if (p = l[i], l.hasOwnProperty(i) && p != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                _ = p;
              default:
                a.hasOwnProperty(i) || Ve(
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
                i !== p && (Oe = !0), M = i;
                break;
              case "defaultValue":
                i !== p && (Oe = !0), r = i;
                break;
              case "multiple":
                i !== p && (Oe = !0), s = i;
              default:
                i !== p && Ve(
                  e,
                  t,
                  n,
                  i,
                  a,
                  p
                );
            }
        t = r, l = s, a = _, M != null ? Ja(e, !!l, M, !1) : !!a != !!l && (t != null ? Ja(e, !!l, t, !0) : Ja(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        _ = M = null;
        for (r in l)
          if (n = l[r], l.hasOwnProperty(r) && n != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ve(e, t, r, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (Oe = !0), M = n;
                break;
              case "defaultValue":
                n !== i && (Oe = !0), _ = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(d(91));
                break;
              default:
                n !== i && Ve(e, t, s, n, a, i);
            }
        Uc(e, M, _);
        return;
      case "option":
        for (var X in l)
          if (M = l[X], l.hasOwnProperty(X) && M != null && !a.hasOwnProperty(X))
            switch (X) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ve(
                  e,
                  t,
                  X,
                  null,
                  a,
                  M
                );
            }
        for (p in a)
          if (M = a[p], _ = l[p], a.hasOwnProperty(p) && M !== _ && (M != null || _ != null))
            switch (p) {
              case "selected":
                M !== _ && (Oe = !0), e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Ve(
                  e,
                  t,
                  p,
                  M,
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
        for (var F in l)
          M = l[F], l.hasOwnProperty(F) && M != null && !a.hasOwnProperty(F) && Ve(e, t, F, null, a, M);
        for (N in a)
          if (M = a[N], _ = l[N], a.hasOwnProperty(N) && M !== _ && (M != null || _ != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(d(137, t));
                break;
              default:
                Ve(
                  e,
                  t,
                  N,
                  M,
                  a,
                  _
                );
            }
        return;
      default:
        if (Ls(t)) {
          for (var pe in l)
            M = l[pe], l.hasOwnProperty(pe) && M !== void 0 && !a.hasOwnProperty(pe) && Cr(
              e,
              t,
              pe,
              void 0,
              a,
              M
            );
          for (O in a)
            M = a[O], _ = l[O], !a.hasOwnProperty(O) || M === _ || M === void 0 && _ === void 0 || Cr(
              e,
              t,
              O,
              M,
              a,
              _
            );
          return;
        }
    }
    for (var T in l)
      M = l[T], l.hasOwnProperty(T) && M != null && !a.hasOwnProperty(T) && Ve(e, t, T, null, a, M);
    for (H in a)
      M = a[H], _ = l[H], !a.hasOwnProperty(H) || M === _ || M == null && _ == null || Ve(e, t, H, M, a, _);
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
            var O = p.transferSize, H = p.initiatorType;
            O && Xh(H) && (p = p.responseEnd, s += O * (p < r ? 1 : (r - N) / (p - N)));
          }
          if (--a, t += 8 * (i + s) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Lr = null, Dr = null;
  function _i(e) {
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
    return l = _i(
      l
    ).createElement(e), l[bt] = a, l[Lt] = t, zt(l, e, t), ft(l), l;
  }
  function Ur(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Hr = null;
  function o0() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Hr ? !1 : (Hr = e, !0) : (Hr = null, !1);
  }
  var Rr = typeof setTimeout == "function" ? setTimeout : void 0, r0 = typeof clearTimeout == "function" ? clearTimeout : void 0, $h = typeof Promise == "function" ? Promise : void 0, Ih = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Rr, c0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof $h < "u" ? function(e) {
    return $h.resolve(null).then(e).catch(d0);
  } : Rr;
  function d0(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ra(e) {
    return e === "head";
  }
  function Fh(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Cn(t);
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
    Cn(t);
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
  function e1(e, t, l) {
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
  function t1(e, t) {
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
          var M = N.defaultView, _ = M.navigation && M.navigation.transition, X = N.fonts.status;
          a();
          var F = [];
          if (X === "loaded" && (h0(N), N.fonts.status === "loading" && F.push(N.fonts.ready)), X = F.length, e !== null)
            for (var pe = e.suspenseyImages, T = 0, v = 0; v < pe.length; v++) {
              var k = pe[v];
              if (!k.complete) {
                var U = k.getBoundingClientRect();
                if (0 < U.bottom && 0 < U.right && U.top < M.innerHeight && U.left < M.innerWidth) {
                  if (T += S1(k), T > fs) {
                    F.length = X;
                    break;
                  }
                  k = new Promise(
                    p0.bind(k)
                  ), F.push(k);
                }
              }
            }
          if (0 < F.length)
            return M = Promise.race([
              Promise.all(F),
              new Promise(function(I) {
                return setTimeout(I, 500);
              })
            ]).then(n, n), (_ ? Promise.allSettled([_.finished, M]) : M).then(i, i);
          if (n(), _)
            return _.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      N.__reactViewTransition = O;
      var H = [];
      return O.ready.then(
        function() {
          for (var M = N.documentElement.getAnimations({
            subtree: !0
          }), _ = 0; _ < M.length; _++) {
            var X = M[_], F = X.effect, pe = F.pseudoElement;
            if (pe != null && pe.startsWith("::view-transition")) {
              H.push(X), X = F.getKeyframes();
              for (var T = pe = void 0, v = !0, k = 0; k < X.length; k++) {
                var U = X[k], I = U.width;
                if (pe === void 0) pe = I;
                else if (pe !== I) {
                  v = !1;
                  break;
                }
                if (I = U.height, T === void 0) T = I;
                else if (T !== I) {
                  v = !1;
                  break;
                }
                delete U.width, delete U.height, U.transform === "none" && delete U.transform;
              }
              v && pe !== void 0 && T !== void 0 && (F.setKeyframes(X), v = getComputedStyle(
                F.target,
                F.pseudoElement
              ), v.width !== pe || v.height !== T) && (v = X[0], v.width = pe, v.height = T, v = X[X.length - 1], v.width = pe, v.height = T, F.setKeyframes(X));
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
        for (var M = 0; M < H.length; M++)
          H[M].cancel();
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
  function l1(e) {
    return {
      name: e,
      group: new Ga("group", e),
      imagePair: new Ga("image-pair", e),
      old: new Ga("old", e),
      new: new Ga("new", e)
    };
  }
  function Kt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Kt.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (n1(i, e, t, l) === -1) {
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
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = Tn(l), i.push({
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
    return P(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Kt.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = n1(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = Tn(n.optionsOrUseCapture), w(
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
    return P(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function Tn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function a1(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function n1(e, t, l, a) {
    if (e.length === 0) return -1;
    a = a1(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && a1(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Kt.prototype.dispatchEvent = function(e) {
    var t = L(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = P(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            Tn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            Tn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Kt.prototype.focus = function(e) {
    w(
      this._fragmentFiber.child,
      !0,
      i1,
      e,
      void 0,
      void 0
    );
  };
  function i1(e, t) {
    return e.tag === 6 ? !1 : (e = P(e), A0(e, t));
  }
  Kt.prototype.focusLast = function(e) {
    var t = [];
    w(
      this._fragmentFiber.child,
      !0,
      Gr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !i1(t[l], e); l--) ;
  };
  function Gr(e, t) {
    return t.push(e), !1;
  }
  Kt.prototype.blur = function() {
    var e = L(
      this._fragmentFiber
    );
    e !== null && (e = P(e), e = _i(e).activeElement, e !== null && w(
      this._fragmentFiber.child,
      !1,
      b0,
      e,
      void 0,
      void 0
    ));
  };
  function b0(e, t) {
    return e.tag === 6 ? !1 : (e = P(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Kt.prototype.observeUsing = function(e) {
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
    return e.tag === 6 || (e = P(e), t.observe(e)), !1;
  }
  Kt.prototype.unobserveUsing = function(e) {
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
    return e.tag === 6 || (e = P(e), t.unobserve(e)), !1;
  }
  var rl = [], Vr = !1;
  function j0(e, t, l) {
    rl.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Vr || (Vr = !0, k0(function() {
      Vr = !1;
      var a = rl;
      rl = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Kt.prototype.getClientRects = function() {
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
      e = P(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Kt.prototype.getRootNode = function(e) {
    var t = L(
      this._fragmentFiber
    );
    return t === null ? this : P(t).getRootNode(e);
  }, Kt.prototype.compareDocumentPosition = function(e) {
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
    var a = P(t);
    if (l.length === 0) {
      if (l = a, Z(this._fragmentFiber)) {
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
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = ge(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = P(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = P(l[0]), n = P(l[l.length - 1]);
    var i = Z(this._fragmentFiber) ? t.parentElement : a;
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = Ae(
      l,
      i,
      Ke
    ), t === null ? t = !1 : (w(
      t,
      !0,
      Le,
      i,
      l
    ), i = fe, fe = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = Ae(
      a,
      i,
      Ke
    ), t === null ? t = !1 : (w(
      t,
      !0,
      qe,
      i,
      a
    ), i = fe, ye = fe = null, t = i !== null)), t) : !1;
  }
  function u1(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Kt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(d(566));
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
      var a = ge(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || L(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = P(a), u1(e, l);
        return;
      }
      if (a = P(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = P(n), u1(n, l)) : P(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function w0(e, t) {
    return e = P(e), s1(e, t), !1;
  }
  function s1(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function o1(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          Tn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var s = 0, r = 0; r < rl.length; r++) {
        var p = rl[r];
        (p.fragmentInstance !== t || p.observer !== i || p.instance !== e) && (rl[s++] = p);
      }
      rl.length = s, i.observe(e);
    }), s1(e, t));
  }
  function E0(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          Tn(n.optionsOrUseCapture)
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
  function Yr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Yr(l), eu(l);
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
  function r1(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = ll(e.nextSibling), e === null)) return null;
    return e;
  }
  function qr(e) {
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
  function c1(e) {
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
  function d1(e) {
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
  function k0(e) {
    Ih(function() {
      Ih(function(t) {
        return e(t);
      });
    });
  }
  function f1(e, t, l) {
    switch (t = _i(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(d(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(d(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(d(454));
        return e;
      default:
        throw Error(d(451));
    }
  }
  function h1(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ve(e, t, a, null, i0, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === fl && (e.onclick = null), eu(e);
  }
  function Xr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    eu(e);
  }
  var al = /* @__PURE__ */ new Map(), p1 = /* @__PURE__ */ new Set();
  function Oi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Gl = $.d;
  $.d = {
    f: _0,
    r: O0,
    D: C0,
    C: L0,
    L: D0,
    m: U0,
    X: R0,
    S: H0,
    M: B0
  };
  function _0() {
    var e = Gl.f(), t = as();
    return e || t;
  }
  function O0(e) {
    var t = Qa(e);
    t !== null && t.tag === 5 && t.type === "form" ? mf(t) : Gl.r(e);
  }
  var Nn = typeof document > "u" ? null : document;
  function g1(e, t, l) {
    var a = Nn;
    if (a && typeof t == "string" && t) {
      var n = Wt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), p1.has(n) || (p1.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), zt(t, "link", e), ft(t), a.head.appendChild(t)));
    }
  }
  function C0(e) {
    Gl.D(e), g1("dns-prefetch", e, null);
  }
  function L0(e, t) {
    Gl.C(e, t), g1("preconnect", e, t);
  }
  function D0(e, t, l) {
    Gl.L(e, t, l);
    var a = Nn;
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
          i = An(e);
          break;
        case "script":
          i = kn(e);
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
    var l = Nn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = kn(e);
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
    var a = Nn;
    if (a && e) {
      var n = Xa(a).hoistableStyles, i = An(e);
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
    var l = Nn;
    if (l && e) {
      var a = Xa(l).hoistableScripts, n = kn(e), i = a.get(n);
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
    var l = Nn;
    if (l && e) {
      var a = Xa(l).hoistableScripts, n = kn(e), i = a.get(n);
      i || (i = l.querySelector(Li(n)), i || (e = ue({ src: e, async: !0, type: "module" }, t), (t = al.get(n)) && Jr(e, t), i = l.createElement("script"), ft(i), zt(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function m1(e, t, l, a) {
    var n = (n = dt.current) ? Oi(n) : null;
    if (!n) throw Error(d(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = An(l.href), t = Xa(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = An(l.href);
          var i = Xa(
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
            throw Error(d(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(d(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = kn(l), t = Xa(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(d(444, e));
    }
  }
  function An(e) {
    return 'href="' + Wt(e) + '"';
  }
  function Ci(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function x1(e) {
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
  function kn(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function Li(e) {
    return "script[async]" + e;
  }
  function b1(e, t, l) {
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
          n = An(l.href);
          var i = e.querySelector(
            Ci(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, ft(i), i;
          a = x1(l), (n = al.get(n)) && Kr(a, n), i = (e.ownerDocument || e).createElement("link"), ft(i);
          var s = i;
          return s._p = new Promise(function(r, p) {
            s.onload = r, s.onerror = p;
          }), zt(i, "link", a), t.state.loading |= 4, cs(i, l.precedence, e), t.instance = i;
        case "script":
          return i = kn(l.src), (n = e.querySelector(
            Li(i)
          )) ? (t.instance = n, ft(n), n) : (a = l, (n = al.get(i)) && (a = ue({}, l), Jr(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), ft(n), zt(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(d(443, t.type));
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
  function y1(e, t, l) {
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
  function V0(e, t, l) {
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
  function v1(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function j1(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function S1(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function z1(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += S1(t), e.suspenseyImages.push(t)), e = Z0.bind(e), t.decode().then(e, e));
  }
  function Y0(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = An(a.href), i = t.querySelector(
          Ci(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Di.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, ft(i);
          return;
        }
        i = t.ownerDocument || t, a = x1(a), (n = al.get(n)) && Kr(a, n), i = i.createElement("link"), ft(i);
        var s = i;
        s._p = new Promise(function(r, p) {
          s.onload = r, s.onerror = p;
        }), zt(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Di.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var fs = 0;
  function q0(e, t) {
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
  function w1(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ps(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Di() {
    this.count--, w1(this);
  }
  function Z0() {
    this.imgCount--, w1(this);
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
    $$typeof: ke,
    Provider: null,
    Consumer: null,
    _currentValue: z,
    _currentValue2: z,
    _threadCount: 0
  };
  function X0(e, t, l, a, n, i, s, r, p) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ns(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ns(0), this.hiddenUpdates = Ns(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function E1(e, t, l, a, n, i, s, r, p, N, O, H) {
    return e = new X0(
      e,
      t,
      l,
      s,
      p,
      N,
      O,
      H,
      r
    ), t = 1, i === !0 && (t |= 24), i = Dt(3, null, null, t), e.current = i, i.stateNode = e, t = ro(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, po(i), e;
  }
  function M1(e) {
    return e ? (e = ln, e) : ln;
  }
  function T1(e, t, l, a, n, i) {
    n = M1(n), a.context === null ? a.context = n : a.pendingContext = n, a = Il(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Fl(e, a, t), l !== null && (Bt(l, e, t), fi(l, e, t));
  }
  function N1(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function $r(e, t) {
    N1(e, t), (e = e.alternate) && N1(e, t);
  }
  function A1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = za(e, 67108864);
      t !== null && Bt(t, e, 67108864), $r(e, 67108864);
    }
  }
  function k1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Xt();
      t = As(t);
      var l = za(e, t);
      l !== null && Bt(l, e, t), $r(e, t);
    }
  }
  var On = !0;
  function K0(e, t, l, a) {
    var n = J.T;
    J.T = null;
    var i = $.p;
    try {
      $.p = 2, Ir(e, t, l, a);
    } finally {
      $.p = i, J.T = n;
    }
  }
  function J0(e, t, l, a) {
    var n = J.T;
    J.T = null;
    var i = $.p;
    try {
      $.p = 8, Ir(e, t, l, a);
    } finally {
      $.p = i, J.T = n;
    }
  }
  function Ir(e, t, l, a) {
    if (On) {
      var n = Fr(a);
      if (n === null)
        Or(
          e,
          t,
          a,
          gs,
          l
        ), O1(e, a);
      else if ($0(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (O1(e, a), t & 4 && -1 < W0.indexOf(e)) {
        for (; n !== null; ) {
          var i = Qa(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = ba(i.pendingLanes);
                  if (s !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; s; ) {
                      var p = 1 << 31 - G(s);
                      r.entanglements[1] |= p, s &= ~p;
                    }
                    Sl(i), (De & 6) === 0 && (es = Mt() + 500, Ni(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = za(i, 2), r !== null && Bt(r, i, 2), as(), $r(i, 2);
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
          if (e = b(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = x(t), e !== null) return e;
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
  function _1(e) {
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
  var ec = !1, ca = null, da = null, fa = null, Ui = /* @__PURE__ */ new Map(), Hi = /* @__PURE__ */ new Map(), ha = [], W0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function O1(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ca = null;
        break;
      case "dragenter":
      case "dragleave":
        da = null;
        break;
      case "mouseover":
      case "mouseout":
        fa = null;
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
    }, t !== null && (t = Qa(t), t !== null && A1(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function $0(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return ca = Ri(
          ca,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return da = Ri(
          da,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return fa = Ri(
          fa,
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
  function C1(e) {
    var t = ya(e.target);
    if (t !== null) {
      var l = g(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = b(l), t !== null) {
            e.blockedOn = t, wc(e.priority, function() {
              k1(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = x(l), t !== null) {
            e.blockedOn = t, wc(e.priority, function() {
              k1(l);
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
        return t = Qa(l), t !== null && A1(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function L1(e, t, l) {
    ms(e) && l.delete(t);
  }
  function I0() {
    ec = !1, ca !== null && ms(ca) && (ca = null), da !== null && ms(da) && (da = null), fa !== null && ms(fa) && (fa = null), Ui.forEach(L1), Hi.forEach(L1);
  }
  function xs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ec || (ec = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      I0
    )));
  }
  var bs = null;
  function D1(e) {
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
          var i = Qa(l);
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
  function Cn(e) {
    function t(p) {
      return xs(p, e);
    }
    ca !== null && xs(ca, e), da !== null && xs(da, e), fa !== null && xs(fa, e), Ui.forEach(t), Hi.forEach(t);
    for (var l = 0; l < ha.length; l++) {
      var a = ha[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ha.length && (l = ha[0], l.blockedOn === null); )
      C1(l), l.blockedOn === null && ha.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[Lt] || null;
        if (typeof i == "function")
          s || D1(l);
        else if (s) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[Lt] || null)
              r = s.formAction;
            else if (Pr(n) !== null) continue;
          } else r = s.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), D1(l);
        }
      }
  }
  function U1() {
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
    if (t === null) throw Error(d(409));
    var l = t.current, a = Xt();
    T1(l, a, e, t, null, null);
  }, ys.prototype.unmount = tc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      T1(e.current, 2, null, e, null, null), as(), t[Za] = null;
    }
  };
  function ys(e) {
    this._internalRoot = e;
  }
  ys.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = zc();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ha.length && t !== 0 && t < ha[l].priority; l++) ;
      ha.splice(l, 0, e), l === 0 && C1(e);
    }
  };
  var H1 = h.version;
  if (H1 !== "19.3.1")
    throw Error(
      d(
        527,
        H1,
        "19.3.1"
      )
    );
  $.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(d(188)) : (e = Object.keys(e).join(","), Error(d(268, e)));
    return e = R(t), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var F0 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: J,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var vs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!vs.isDisabled && vs.supportsFiber)
      try {
        c = vs.inject(
          F0
        ), m = vs;
      } catch {
      }
  }
  return Gi.createRoot = function(e, t) {
    if (!f(e)) throw Error(d(299));
    var l = !1, a = "", n = Mf, i = Tf, s = Nf;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = E1(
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
      U1
    ), e[Za] = t.current, _r(e), new tc(t);
  }, Gi.hydrateRoot = function(e, t, l) {
    if (!f(e)) throw Error(d(299));
    var a = !1, n = "", i = Mf, s = Tf, r = Nf, p = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (p = l.formState)), t = E1(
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
      U1
    ), t.context = M1(null), l = t.current, a = Xt(), a = As(a), n = Il(a), n.callback = null, Fl(l, n, a), l = a, t.current.lanes = l, Jn(t, l), Sl(t), e[Za] = t.current, _r(e), new ys(t);
  }, Gi.version = "19.3.1", Gi;
}
var K1;
function dm() {
  if (K1) return nc.exports;
  K1 = 1;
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
const hm = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ap = (...o) => o.filter((h, y, d) => !!h && h.trim() !== "" && d.indexOf(h) === y).join(" ").trim();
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
const gm = Ce.forwardRef(
  ({
    color: o = "currentColor",
    size: h = 24,
    strokeWidth: y = 2,
    absoluteStrokeWidth: d,
    className: f = "",
    children: g,
    iconNode: b,
    ...x
  }, S) => Ce.createElement(
    "svg",
    {
      ref: S,
      ...pm,
      width: h,
      height: h,
      stroke: o,
      strokeWidth: d ? Number(y) * 24 / Number(h) : y,
      className: ap("lucide", f),
      ...x
    },
    [
      ...b.map(([R, C]) => Ce.createElement(R, C)),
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
  const y = Ce.forwardRef(
    ({ className: d, ...f }, g) => Ce.createElement(gm, {
      ref: g,
      iconNode: h,
      className: ap(`lucide-${hm(o)}`, d),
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
const np = Nt("Clock3", [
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
const J1 = Nt("GitBranch", [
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
const ip = Nt("Thermometer", [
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
  var d, f;
  const y = (d = o == null ? void 0 : o.states) == null ? void 0 : d[h];
  return !y || ["unavailable", "unknown"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
};
function Tm({ data: o, unit: h }) {
  const y = o.map((C) => ({ t: Date.parse(C.last_changed || C.last_updated || ""), v: Number(C.state) })).filter((C) => Number.isFinite(C.t) && Number.isFinite(C.v));
  if (y.length < 2) return /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let d = Math.min(...y.map((C) => C.v)), f = Math.max(...y.map((C) => C.v));
  d === f && (d -= 1, f += 1);
  const g = y[0].t, b = y[y.length - 1].t, x = (C) => 34 + (C - g) / Math.max(1, b - g) * 462, S = (C) => 162 - (C - d) / (f - d) * 139, R = y.map((C) => `${x(C.t)},${S(C.v)}`).join(" ");
  return /* @__PURE__ */ u.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ u.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((C) => /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("line", { x1: "34", y1: 23 + C * 46.3, x2: "496", y2: 23 + C * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ u.jsx("text", { x: "29", y: 27 + C * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (f - (f - d) * C / 3).toFixed(1) })
    ] }, C)),
    /* @__PURE__ */ u.jsx("polygon", { points: `34,162 ${R} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ u.jsx("polyline", { points: R, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(g).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(b).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: h })
  ] }) });
}
function Nm({ sensor: o, hass: h, onClose: y }) {
  var Z, ge, xe, P;
  const [d, f] = Ue.useState(24), [g, b] = Ue.useState([]), [x, S] = Ue.useState(!1), [R, C] = Ue.useState(""), w = (Z = h == null ? void 0 : h.states) == null ? void 0 : Z[o.entityId], L = ((ge = w == null ? void 0 : w.attributes) == null ? void 0 : ge.unit_of_measurement) || "";
  return Ue.useEffect(() => {
    let fe = !1;
    return (async () => {
      if (b([]), C(""), !o.entityId) {
        C("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(h != null && h.callApi)) {
        C("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      S(!0);
      try {
        const Le = /* @__PURE__ */ new Date(), qe = new Date(Le.getTime() - d * 36e5), Ke = "history/period/" + encodeURIComponent(qe.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o.entityId) + "&end_time=" + encodeURIComponent(Le.toISOString()) + "&minimal_response&no_attributes", Ae = await h.callApi("GET", Ke);
        fe || b(Array.isArray(Ae == null ? void 0 : Ae[0]) ? Ae[0] : []);
      } catch (Le) {
        fe || C("Historie konnte nicht geladen werden: " + (Le instanceof Error ? Le.message : "HA Recorder prüfen"));
      } finally {
        fe || S(!1);
      }
    })(), () => {
      fe = !0;
    };
  }, [o.entityId, d, h == null ? void 0 : h.callApi]), /* @__PURE__ */ u.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (fe) => {
    fe.target === fe.currentTarget && y();
  }, children: /* @__PURE__ */ u.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + o.label, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ u.jsx("h3", { children: o.label || ((xe = w == null ? void 0 : w.attributes) == null ? void 0 : xe.friendly_name) || o.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: y, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(gc, { size: 19 }) })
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
        ((P = w == null ? void 0 : w.attributes) == null ? void 0 : P.friendly_name) || o.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(np, { size: 14 }),
        " ",
        w != null && w.last_changed ? new Date(w.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        /* @__PURE__ */ u.jsx(Mm, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ u.jsx("div", { children: [6, 24, 168].map((fe) => /* @__PURE__ */ u.jsx("button", { type: "button", className: d === fe ? "active" : "", onClick: () => f(fe), children: fe === 168 ? "7 Tage" : fe + " h" }, fe)) })
    ] }),
    x ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : R ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: R }) : /* @__PURE__ */ u.jsx(Tm, { data: g, unit: L }),
    /* @__PURE__ */ u.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const ga = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, Dn = (o, h, y) => o + (h - o) * y, js = (o, h) => {
  const y = { x: Dn(ga.tl.x, ga.tr.x, o), y: Dn(ga.tl.y, ga.tr.y, o) }, d = { x: Dn(ga.bl.x, ga.br.x, o), y: Dn(ga.bl.y, ga.br.y, o) };
  return { x: Dn(y.x, d.x, h), y: Dn(y.y, d.y, h) };
}, W1 = (o) => o.map((h) => h.x.toFixed(2) + "," + h.y.toFixed(2)).join(" "), $1 = (o) => Math.max(0, Math.min(1, o));
function cl({ x: o, y: h, w: y = 20, h: d = 28, side: f = !1, lit: g = !0 }) {
  const b = f ? [[o, h], [o + y, h - 8], [o + y, h + d - 8], [o, h + d]] : [[o, h], [o + y, h + 5], [o + y, h + d + 5], [o, h + d]];
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("polygon", { points: b.map((x) => x.join(",")).join(" "), fill: g ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("polygon", { points: b.map((x) => x.join(",")).join(" "), fill: "#f3bd75", opacity: g ? ".15" : "0" }),
    f ? /* @__PURE__ */ u.jsx("path", { d: `M${o + y / 2} ${h - 4}v${d}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ u.jsx("path", { d: `M${o + y / 2} ${h + 2}v${d}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: f ? `M${o + 2} ${h + d - 2}l${y - 4} -7` : `M${o + 2} ${h + d - 2}l${y - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function Am({ a: o }) {
  const h = o.cols || 4, y = o.rows || 2, d = $1(o.x / 100) * 0.7 + 0.08, f = $1(o.y / 100) * 0.55 + 0.09, g = Math.min(h * 0.044, 0.96 - d), b = Math.min(y * 0.1, 0.97 - f), x = (R, C, w, L) => [js(R, C), js(R + w, C), js(R + w, C + L), js(R, C + L)], S = x(d, f, g, b);
  return /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("polygon", { points: W1(S), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: h * y }, (R, C) => {
      const w = C % h, L = Math.floor(C / h), Z = x(d + w * g / h, f + L * b / y, g / h, b / y);
      return /* @__PURE__ */ u.jsx("polygon", { points: W1(Z), fill: (L + w) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, C);
    }),
    /* @__PURE__ */ u.jsx("path", { d: `M${S[0].x} ${S[0].y}L${S[1].x} ${S[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function km({ device: o }) {
  const y = (o.houseAddons || []).filter((L) => L.enabled !== !1).filter((L) => L.kind === "pv"), d = "es-house-" + o.id.replace(/[^\w-]/g, ""), [f, g] = Ue.useState(() => (/* @__PURE__ */ new Date()).getHours());
  Ue.useEffect(() => {
    const L = window.setInterval(() => g((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(L);
  }, []);
  const b = o.houseImages, x = (b == null ? void 0 : b.mode) || "auto", S = (b == null ? void 0 : b.nightFrom) ?? 19, R = (b == null ? void 0 : b.dayFrom) ?? 7, C = S > R ? f >= S || f < R : f >= S && f < R, w = x === "day" ? (b == null ? void 0 : b.day) || (b == null ? void 0 : b.night) : x === "night" || C ? (b == null ? void 0 : b.night) || (b == null ? void 0 : b.day) : (b == null ? void 0 : b.day) || (b == null ? void 0 : b.night);
  return w ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("filter", { id: d + "-edgeblur", x: "-40", y: "-40", width: "560", height: "360", filterUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "13" }) }),
      /* @__PURE__ */ u.jsx("mask", { id: d + "-mask", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "480", height: "280", children: /* @__PURE__ */ u.jsx("rect", { x: "17", y: "16", width: "446", height: "248", rx: "26", fill: "#ffffff", filter: "url(#" + d + "-edgeblur)" }) })
    ] }),
    /* @__PURE__ */ u.jsx("image", { href: w, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + d + "-mask)" })
  ] }) : /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 370 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsxs("linearGradient", { id: d + "-wall", x1: "0", y1: "0", x2: ".35", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#bb7762" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#8c5148" })
      ] }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: d + "-roof", x1: "0", y1: "0", x2: ".45", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#4a6474" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".62", stopColor: "#344c5c" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#263c4b" })
      ] }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: d + "-ground", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#253d48", stopOpacity: ".88" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#1a303d", stopOpacity: ".2" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("path", { d: "M15 197L236 256L357 220L144 164Z", fill: "url(#" + d + "-ground)", stroke: "#3b5560", strokeWidth: ".8", opacity: ".75" }),
    /* @__PURE__ */ u.jsx("path", { d: "M39 218L239 267L351 226", fill: "none", stroke: "#85a6a4", strokeOpacity: ".12", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 135L245 187L245 250L36 199Z", fill: "url(#" + d + "-wall)", stroke: "#d09b80", strokeWidth: "1.25" }),
    /* @__PURE__ */ u.jsx("path", { d: "M245 187L348 143L348 215L245 250Z", fill: "#9c6054", stroke: "#d09b80", strokeWidth: "1.25" }),
    Array.from({ length: 10 }, (L, Z) => /* @__PURE__ */ u.jsx("path", { d: `M36 ${142 + Z * 5.7}L245 ${194 + Z * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, Z)),
    Array.from({ length: 8 }, (L, Z) => /* @__PURE__ */ u.jsx("path", { d: `M245 ${191 + Z * 7.1}L348 ${147 + Z * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, Z)),
    /* @__PURE__ */ u.jsx("polygon", { points: "29,137 96,46 299,97 244,188", fill: "url(#" + d + "-roof)", stroke: "#8599a4", strokeWidth: "1.5", strokeLinejoin: "round" }),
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
    y.map((L) => /* @__PURE__ */ u.jsx(Am, { a: L }, L.id)),
    /* @__PURE__ */ u.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function up({ type: o }) {
  return /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-2)", children: /* @__PURE__ */ u.jsx(_m, { type: o }) });
}
function _m({ type: o }) {
  const h = "#b58068", y = "#8ba4b5", d = "#5c7484", f = /* @__PURE__ */ u.jsx(u.Fragment, { children: /* @__PURE__ */ u.jsx("ellipse", { cx: "71", cy: "107", rx: "44", ry: "7", fill: "#050d15", opacity: ".32" }) }), g = (b, x, S = !1) => /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: S ? "M38 31L60 18H107L86 31Z" : "M30 43L53 30H111L88 43Z", fill: "#a0b1b8", stroke: "#d2dcd9", strokeWidth: "1.1" }),
    /* @__PURE__ */ u.jsx("path", { d: S ? "M86 31L107 18V89L86 102Z" : "M88 43L111 30V93L88 106Z", fill: "#263a4a", stroke: "#637d8b", strokeWidth: "1.3" }),
    /* @__PURE__ */ u.jsx("path", { d: S ? "M38 31H86V102H38Z" : "M30 43H88V106H30Z", fill: b, stroke: y, strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("path", { d: S ? "M38 31V102H43V37L86 37V31Z" : "M30 43V106H35V49L88 49V43Z", fill: "#ffffff", opacity: ".075" }),
    /* @__PURE__ */ u.jsx("path", { d: S ? "M81 32H86V101H81Z" : "M83 44H88V105H83Z", fill: "#0b1d2b", opacity: ".21" }),
    /* @__PURE__ */ u.jsx("path", { d: S ? "M42 37H82" : "M35 48H83", stroke: "#e8f1e8", opacity: ".38", strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("path", { d: S ? "M38 102H86L107 89" : "M30 106H88L111 93", fill: "none", stroke: "#121e2a", strokeWidth: "2", opacity: ".57" }),
    x
  ] });
  if (o === "stromnetz") return /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M67 102L73 12L81 12L86 101L76 105Z", fill: "#536f7e", stroke: "#9bb5be", strokeWidth: "1.3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M73 12L77 10L84 13L81 15Z", fill: "#c6d3d4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M77 12L84 13L86 101L78 104Z", fill: "#263d4d", opacity: ".74" }),
    /* @__PURE__ */ u.jsx("path", { d: "M33 36L40 31L112 32L105 38Z", fill: "#bbc9c8", stroke: "#e1dfd1", strokeWidth: "1" }),
    /* @__PURE__ */ u.jsx("path", { d: "M33 36L105 38V43L33 41Z", fill: "#627f8d", stroke: "#93abb5", strokeWidth: "1" }),
    /* @__PURE__ */ u.jsx("path", { d: "M105 38L112 32V38L105 43Z", fill: "#344c5c" }),
    /* @__PURE__ */ u.jsx("path", { d: "M24 55L32 50L120 52L112 57Z", fill: "#9dadae", stroke: "#d4d9d5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M24 55L112 57V63L24 61Z", fill: "#617989", stroke: "#8ba5b2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M112 57L120 52V59L112 63Z", fill: "#344c5c" }),
    [37, 52, 93, 108].map((b, x) => /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: `M${b} ${x % 2 === 0 ? 36 : 55}v-9`, fill: "none", stroke: "#839baa", strokeWidth: "3", strokeLinecap: "round" }),
      /* @__PURE__ */ u.jsx("ellipse", { cx: b, cy: x % 2 === 0 ? 26 : 45, rx: "4", ry: "2.5", fill: "#d0dbd9", stroke: "#91aaa9", strokeWidth: ".8" }),
      /* @__PURE__ */ u.jsx("path", { d: `M${b} ${x % 2 === 0 ? 26 : 45}v-6`, stroke: "#b9d1d1", strokeWidth: "2" })
    ] }, x)),
    /* @__PURE__ */ u.jsx("path", { d: "M8 28Q23 27 37 26M108 26Q123 28 138 23M4 48Q18 47 28 45M117 45Q127 44 140 43", fill: "none", stroke: "#7696a5", strokeWidth: "1.5", opacity: ".8" }),
    /* @__PURE__ */ u.jsx("path", { d: "M71 42L84 67M84 42L69 67", stroke: "#cad6d8", strokeWidth: "2", opacity: ".54" })
  ] });
  if (o === "pv_anlage" || o === "solarthermie") return /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M36 94V75M105 85V68M69 94V81", stroke: d, strokeWidth: "4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M22 62L90 32L119 62L51 94Z", fill: "#162a3b", stroke: "#91b4ca", strokeWidth: "2.2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M25 61L90 34L116 62L51 90Z", fill: o === "solarthermie" ? "#386977" : "#24475e" }),
    /* @__PURE__ */ u.jsx("path", { d: "M47 52L74 79M69 43L96 71M91 35L114 61M31 70L100 41M41 83L110 52", stroke: "#a0bed1", strokeWidth: "1", opacity: ".85" }),
    /* @__PURE__ */ u.jsx("path", { d: "M27 61L89 36", stroke: "#c3d5d9", strokeWidth: "1.3" })
  ] });
  if (o === "windkraftanlage") return /* @__PURE__ */ u.jsxs("g", { children: [
    f,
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
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M16 79L54 61L111 85L72 104Z", fill: "#275b76", stroke: "#6c9aaf" }),
    /* @__PURE__ */ u.jsx("path", { d: "M29 51L53 40L70 48L47 62Z", fill: "#93a7ae" }),
    /* @__PURE__ */ u.jsx("path", { d: "M29 51L47 62V88L29 78Z", fill: "#466479", stroke: "#a3b8c2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M47 62L70 48V74L47 88Z", fill: "#253e52", stroke: "#768c9e" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "87", cy: "69", r: "22", fill: "#3c596a", stroke: "#acbdc4", strokeWidth: "3" }),
    Array.from({ length: 8 }, (b, x) => /* @__PURE__ */ u.jsx("path", { d: "M87 61L93 44L101 50L92 68Z", fill: "#a2c2cb", stroke: "#446679", strokeWidth: ".8", transform: `rotate(${x * 45} 87 69)` }, x)),
    /* @__PURE__ */ u.jsx("circle", { cx: "87", cy: "69", r: "7", fill: "#d2e0e0" }),
    /* @__PURE__ */ u.jsx("path", { d: "M25 92Q68 77 119 95", stroke: "#4ab7d0", strokeWidth: "2", fill: "none", opacity: ".55" })
  ] });
  if (o === "wassertank") return /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M32 36Q32 29 72 29Q111 29 111 36V88Q111 103 72 104Q32 104 32 88Z", fill: "#345b6c", stroke: "#a3bbc4", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 40Q72 53 106 40V86Q103 99 72 100Q40 100 37 86Z", fill: "#568b96", opacity: ".35" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 68Q72 79 106 68V88Q103 99 72 100Q40 99 37 88Z", fill: "#2c90aa", fillOpacity: ".65" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 68Q72 80 106 68", fill: "none", stroke: "#9cdef0", strokeWidth: "1.7" }),
    [49, 61, 73, 86].map((b) => /* @__PURE__ */ u.jsx("path", { d: `M34 ${b}Q72 ${b + 13} 109 ${b}`, fill: "none", stroke: "#afc7c9", strokeOpacity: ".36", strokeWidth: "1.8" }, b)),
    /* @__PURE__ */ u.jsx("path", { d: "M47 48V87", stroke: "#d4e4e0", opacity: ".3", strokeWidth: "5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M98 46V91", stroke: "#182d42", opacity: ".25", strokeWidth: "5" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "72", cy: "35", rx: "40", ry: "12", fill: "#8aa7ae", stroke: "#d0dedb", strokeWidth: "1.9" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "72", cy: "34", rx: "32", ry: "8", fill: "#334e60", stroke: "#c3d6d5", strokeWidth: "1" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "72", cy: "34", rx: "19", ry: "5", fill: "#223b4b", stroke: "#a1b9c3", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "72", cy: "34", rx: "9", ry: "2.7", fill: "#648b98" }),
    /* @__PURE__ */ u.jsx("path", { d: "M103 73H118V90H130", fill: "none", stroke: "#9ab6c2", strokeWidth: "6", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M105 71H118V90H130", fill: "none", stroke: "#d6e5df", strokeOpacity: ".32", strokeWidth: "2.2" }),
    /* @__PURE__ */ u.jsx("rect", { x: "57", y: "47", width: "30", height: "29", rx: "3", fill: "#1d3d50", fillOpacity: ".71", stroke: "#a0bcc2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M64 68V53L72 61L78 52L82 59V69Z", fill: "#7bd5e6" })
  ] });
  if (o === "waermepumpe") return g("#7d949e", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "36", y: "49", width: "45", height: "49", rx: "3", fill: "#354d5e", stroke: "#a1bbc4", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "72", r: "19", fill: "#172f40", stroke: "#a4bdc4", strokeWidth: "2.5" }),
    Array.from({ length: 5 }, (b, x) => /* @__PURE__ */ u.jsx("path", { d: "M58 67Q66 49 73 60L60 75Z", fill: "#91afbb", transform: `rotate(${x * 72} 58 72)` }, x)),
    /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "72", r: "4", fill: "#d2e1e3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M94 61L103 57M94 67L103 63M94 73L103 69", stroke: "#718e9d" })
  ] }));
  if (o === "batteriespeicher") return g("#536b79", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "39", y: "51", width: "39", height: "43", rx: "4", fill: "#243f4e", stroke: "#8aa7b0", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 79V64H72V79Z", fill: "#68b49f", fillOpacity: ".22", stroke: "#79cbbb" }),
    /* @__PURE__ */ u.jsx("path", { d: "M49 73H65M59 68L65 73L59 78", stroke: "#9ee6bf", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "79", cy: "95", r: "3", fill: "#8cdbc0" })
  ] }), !0);
  if (o === "wechselrichter") return g("#647f89", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "51", width: "42", height: "30", rx: "3", fill: "#1e3949", stroke: "#8da9b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M42 70C49 56 56 80 63 68S75 62 77 66", fill: "none", stroke: "#78d8bf", strokeWidth: "2.6" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "54", cy: "91", r: "3", fill: "#83d3b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M68 90H78", stroke: "#b0c5ca" })
  ] }));
  if (o === "stromzaehler") return g("#6a8191", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "41", y: "48", width: "36", height: "43", rx: "3", fill: "#253c4c", stroke: "#a2b9c3" }),
    /* @__PURE__ */ u.jsx("rect", { x: "45", y: "54", width: "28", height: "16", rx: "2", fill: "#85b5b4", opacity: ".8" }),
    /* @__PURE__ */ u.jsx("text", { x: "59", y: "65", fontSize: "8", textAnchor: "middle", fill: "#142e3a", fontWeight: "700", children: "kWh" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "49", cy: "82", r: "3", fill: "#9ad7c0" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "69", cy: "82", r: "3", fill: "#a2b7c8" })
  ] }));
  if (o === "wallbox") return /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M48 33L61 24L91 24L79 33Z", fill: "#91a8b1" }),
    /* @__PURE__ */ u.jsx("path", { d: "M79 33L91 24V91L79 100Z", fill: "#263f51" }),
    /* @__PURE__ */ u.jsx("rect", { x: "48", y: "33", width: "31", height: "67", rx: "5", fill: "#54707e", stroke: "#9ebbc3", strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("rect", { x: "54", y: "43", width: "19", height: "25", rx: "4", fill: "#263d4c" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "64", cy: "53", r: "7", fill: "#76c4aa", opacity: ".85" }),
    /* @__PURE__ */ u.jsx("path", { d: "M81 63Q103 61 95 92L103 96", stroke: "#25343c", strokeWidth: "4", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M60 81H68", stroke: "#cee1d6", strokeWidth: "2" })
  ] });
  if (o === "verbraucher") return g("#516c7d", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "53", width: "41", height: "31", rx: "3", fill: "#2e4657", stroke: "#9fbdc4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 74L53 62L62 71L71 59", stroke: "#f3c58b", strokeWidth: "2.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 90H75", stroke: "#c3d4d7", opacity: ".6" })
  ] }));
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(o)) {
    const b = o === "pelletheizung" ? "#eac07e" : o === "holzvergaser" ? "#efa46e" : o === "gasheizung" ? "#89cde4" : "#e7b37b";
    return g("#566e7b", /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "36", y: "53", width: "36", height: "43", rx: "3", fill: "#25394b", stroke: "#9eb4bd", strokeWidth: "1.4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M54 91Q36 78 52 62Q49 75 60 72Q73 83 54 91Z", fill: b }),
      /* @__PURE__ */ u.jsx("path", { d: "M74 60H85M74 68H85M74 76H85", stroke: "#8ca4b0", strokeWidth: "2" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "80", cy: "92", r: "3", fill: "#83cfae" }),
      o === "pelletheizung" && /* @__PURE__ */ u.jsx("path", { d: "M92 26V9H102V31", stroke: "#7c909c", strokeWidth: "4", fill: "none" })
    ] }));
  }
  return o === "heizstab" ? /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M42 69L64 56L94 72L72 84Z", fill: "#516879" }),
    /* @__PURE__ */ u.jsx("path", { d: "M48 56V88M61 49V81M74 54V87", stroke: "#b2c9ca", strokeWidth: "6", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 58L57 49L79 60L67 70Z", fill: "#dbb58a", stroke: "#e5cda9" }),
    /* @__PURE__ */ u.jsx("path", { d: "M48 77L71 89", stroke: "#ebbf8a", strokeWidth: "3" })
  ] }) : o === "pumpe" ? /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M24 64H52V79H24M89 64H116V79H89", fill: "#668ba0", stroke: "#a9c1cb", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M46 63L56 52H82L93 63V83L81 96H55L46 83Z", fill: "#3f6977", stroke: "#a5bec7", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "67", cy: "74", r: "23", fill: "#254353", stroke: "#90b5c5", strokeWidth: "3" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "67", cy: "74", r: "16", fill: "#416d7b" }),
    /* @__PURE__ */ u.jsx("path", { d: "M61 64L79 74L61 84Z", fill: "#d3e2e3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M53 54L62 46H81L75 53", fill: "#a2bac5", stroke: "#d5ddde" })
  ] }) : ["mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(o) ? /* @__PURE__ */ u.jsxs("g", { children: [
    f,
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
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M34 56L57 42H107L84 56Z", fill: "#9bb0b8" }),
    /* @__PURE__ */ u.jsx("path", { d: "M84 56L107 42V93L84 105Z", fill: "#29465a" }),
    Array.from({ length: 7 }, (b, x) => /* @__PURE__ */ u.jsx("path", { d: `M${35 + x * 7} 58v45l5 -3V55`, fill: "#537b8c", stroke: "#c4d0d1", strokeWidth: "1.4" }, x)),
    /* @__PURE__ */ u.jsx("path", { d: "M16 71H36M97 86H122", stroke: "#e9a381", strokeWidth: "5" })
  ] }) : o === "heizkreis" ? /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M27 71L72 49L112 70L68 94Z", fill: "#3b596c", stroke: "#8ca7b4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 68L72 53L104 70L68 87Z", fill: "none", stroke: "#e9a17f", strokeWidth: "3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 68L69 80L90 71L60 60L47 64L77 75", stroke: "#f1c098", fill: "none", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "32", cy: "68", r: "4", fill: "#e69a72" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "105", cy: "71", r: "4", fill: "#77bce7" })
  ] }) : o === "temperatursensor" || o === "messwertanzeige" || o === "statusanzeige" || o === "diagramm" || o === "textfeld" ? g("#4c6676", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "51", width: "41", height: "37", rx: "5", fill: "#233d4d", stroke: "#a3bcc3" }),
    o === "diagramm" ? /* @__PURE__ */ u.jsx("path", { d: "M44 76L50 71L57 78L66 59L74 65", stroke: "#7ed8be", strokeWidth: "2.6", fill: "none" }) : o === "textfeld" ? /* @__PURE__ */ u.jsx("path", { d: "M45 60H72M45 67H65M45 74H70", stroke: "#c9d6d8", strokeWidth: "2.4" }) : o === "statusanzeige" ? /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "68", r: "8", fill: "#7acdab" }) : o === "temperatursensor" ? /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M57 58V75", stroke: "#dbad8c", strokeWidth: "6", strokeLinecap: "round" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "57", cy: "77", r: "6", fill: "#eca276" })
    ] }) : /* @__PURE__ */ u.jsx("text", { x: "58", y: "76", fontSize: "13", textAnchor: "middle", fill: "#9be5ca", fontWeight: "700", children: "42" })
  ] })) : g("#556d7b", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("circle", { cx: "59", cy: "73", r: "17", fill: "#2f5468", stroke: "#a4c4ca" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "59", cy: "73", r: "6", fill: h })
  ] }));
}
function ws({ device: o }) {
  const { width: h, height: y, type: d } = o;
  return d === "wohnhaus" ? /* @__PURE__ */ u.jsx(km, { device: o }) : d === "gebaude" ? /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: h - 4, height: y - 4, rx: "13", fill: "#294158", fillOpacity: ".08", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
    /* @__PURE__ */ u.jsx("text", { x: "24", y: "38", fontSize: "16", fontWeight: "700", fill: "#dce8f2", children: o.name }),
    /* @__PURE__ */ u.jsx("text", { x: "24", y: "58", fontSize: "11", fill: "#a2b9c9", children: "Gruppe · Container" })
  ] }) : d === "schichtspeicher" || d === "warmwasserspeicher" ? null : /* @__PURE__ */ u.jsx(up, { type: d });
}
function sp({ width: o, height: h, style: y = "free" }) {
  if (y === "free") return null;
  if (y === "frame") return /* @__PURE__ */ u.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ u.jsx("rect", { x: "1", y: "1", width: o - 2, height: h - 2, rx: "15", fill: "#192839", fillOpacity: ".87", stroke: "#718a9f", strokeOpacity: ".6", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("rect", { x: "6", y: "6", width: o - 12, height: h - 12, rx: "11", fill: "none", stroke: "#d7eff3", strokeOpacity: ".065" }),
    /* @__PURE__ */ u.jsx("path", { d: `M18 7H${Math.max(18, o - 19)}`, stroke: "#bce0e7", strokeOpacity: ".2", strokeWidth: "1.2", strokeLinecap: "round" })
  ] });
  const d = Math.max(48, h - 21), f = 10, g = Math.max(35, o - 10), b = o / 2, x = Math.max(11, Math.min(23, o * 0.15));
  return /* @__PURE__ */ u.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: b, cy: d + x * 0.45, rx: o * 0.43, ry: x * 0.72, fill: "#07101b", opacity: ".3" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f} ${d}L${b} ${d - x * 0.66}L${g} ${d}L${b} ${d + x * 0.62}Z`, fill: "#294458", stroke: "#688799", strokeWidth: "1.3" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f} ${d}L${b} ${d + x * 0.62}L${b} ${d + x * 0.94}L${f} ${d + x * 0.31}Z`, fill: "#203443", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${b} ${d + x * 0.62}L${g} ${d}L${g} ${d + x * 0.31}L${b} ${d + x * 0.94}Z`, fill: "#172c3c", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f + 8} ${d - 2}L${b} ${d - x * 0.66 + 7}L${g - 8} ${d - 2}`, stroke: "#87c3c0", strokeOpacity: ".3", strokeWidth: "1.2", fill: "none" })
  ] });
}
function Om({ addon: o }) {
  const h = "#8fa9b3", y = "#253b4c", d = "#637d89", f = "#91adaf";
  return o.kind === "grid" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12", fill: "none", stroke: "#90a5b5", strokeWidth: "2.2", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13", stroke: "#9bb6c0", strokeWidth: "1.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-29", r: "2", fill: "#a2c9c4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-11 19H11", stroke: "#bdd0cd", strokeOpacity: ".45", strokeWidth: "2" })
  ] }) : o.kind === "wallbox" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "12", rx: "14", ry: "4", fill: "#080d18", fillOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-8 -22L7 -22L11 -17V11L-8 9Z", fill: y, stroke: h, strokeWidth: "1.7", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M7 -22L11 -17V11L7 9Z", fill: d }),
    /* @__PURE__ */ u.jsx("rect", { x: "-5", y: "-17", width: "11", height: "13", rx: "3", fill: "#344e59", stroke: "#718a91", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-11", r: "3", fill: "#77d3b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M10 -4Q21 2 14 12", fill: "none", stroke: "#263b46", strokeWidth: "2.3", strokeLinecap: "round" })
  ] }) : o.kind === "klima" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "14", rx: "24", ry: "5", fill: "#080d18", opacity: ".34" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-23 -17L-15 -22L22 -22L14 -17Z", fill: f }),
    /* @__PURE__ */ u.jsx("path", { d: "M14 -17L22 -22V13L14 17Z", fill: "#4d6671" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-23", y: "-17", width: "37", height: "34", rx: "3", fill: d, stroke: "#b1c2c4", strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-4", cy: "0", r: "14", fill: "#263e4d", stroke: "#96a9b0", strokeWidth: "2.7" }),
    Array.from({ length: 5 }, (g, b) => /* @__PURE__ */ u.jsx("path", { d: "M-4 -1Q3 -15 5 -6L-2 2Z", fill: "#8ca7b1", transform: `rotate(${b * 72} -4 0)` }, b)),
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
    Array.from({ length: 3 }, (g, b) => /* @__PURE__ */ u.jsx("path", { d: `M${-6 + b * 8} -18L${1 + b * 8} 7`, stroke: "#7194a6", strokeWidth: ".65" }, b))
  ] });
}
const Cm = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], Lm = ["Schichtspeicher", "Warmwasserspeicher", "Wassertank", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], Dm = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], Um = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], Hm = (o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), Vl = [
  ["heat", Cm],
  ["hydraulic", Lm],
  ["electric", Dm],
  ["general", Um]
].flatMap(([o, h]) => h.map((y) => ({
  id: y === "Gruppe" ? "gebaude" : Hm(y),
  label: y,
  kind: o,
  inPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0,
  outPort: o === "heat" || o === "hydraulic" ? "thermal" : o === "electric" ? "electric" : void 0
}))), op = { version: 1, name: "Meine Energieanlage", devices: [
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
  const y = /* @__PURE__ */ new Set();
  for (const d of h.devices) {
    if (!d || typeof d.id != "string" || y.has(d.id) || !Vl.some((f) => f.id === d.type) || typeof d.name != "string" || typeof d.x != "number" || typeof d.y != "number" || !Number.isFinite(d.x) || !Number.isFinite(d.y)) throw Error("Ungültiges Gerät");
    y.add(d.id);
  }
  for (const d of h.pipes) if (!d || !y.has(d.source) || !y.has(d.target) || d.source === d.target || !["thermal", "electric"].includes(d.kind) || d.lineType !== void 0 && !["supply", "return", "electric"].includes(d.lineType) || d.bendX !== void 0 && (!Number.isFinite(d.bendX) || typeof d.bendX != "number")) throw Error("Ungültige Leitung");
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
  const h = Vl.find((f) => f.id === o);
  if (!h) return [];
  const y = h.kind === "electric", d = h.kind === "heat" || h.kind === "hydraulic";
  return y ? [
    { id: "electric_in", label: "Eingang", medium: "electric", role: "neutral", side: "left", height: 50 },
    { id: "electric_out", label: "Ausgang", medium: "electric", role: "neutral", side: "right", height: 50 }
  ] : d ? o === "wassertank" ? [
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
function rp(o, h = 120, y = 100, d) {
  const f = Vl.find((R) => R.id === o);
  if (!f) throw Error("Unbekannter Komponententyp");
  const g = o === "schichtspeicher" || o === "warmwasserspeicher", b = o === "wassertank", x = o === "gebaude", S = o === "wohnhaus";
  return {
    id: xc(),
    type: o,
    name: d || f.label,
    x: h,
    y,
    width: S ? 700 : x ? 360 : g ? 118 : b ? 144 : o === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 106 : 140,
    height: S ? 475 : x ? 290 : g ? 190 : b ? 152 : o === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 77 : 130,
    ports: Bm(o),
    temperatures: g ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    visualStyle: "free",
    visualOpacity: 1,
    visualShadow: !0,
    sensorScale: 1,
    houseAddons: S ? [] : void 0,
    houseImages: S ? { mode: "auto", nightFrom: 19, dayFrom: 7 } : void 0,
    volumeLiters: g ? 1e3 : b ? 3e3 : void 0
  };
}
function Es(o, h, y) {
  var d;
  return (d = o.devices.find((f) => f.id === h)) == null ? void 0 : d.ports.find((f) => f.id === y);
}
function Ya(o, h) {
  const y = Math.max(0, Math.min(100, h.height)) / 100;
  return h.x !== void 0 && h.y !== void 0 ? { x: o.x + o.width * h.x / 100, y: o.y + o.height * h.y / 100 } : h.side === "top" ? { x: o.x + o.width * y, y: o.y } : h.side === "bottom" ? { x: o.x + o.width * y, y: o.y + o.height } : { x: o.x + (h.side === "left" ? 0 : o.width), y: o.y + o.height * y };
}
function cp(o, h) {
  return o.medium !== h.medium ? !1 : o.medium === "thermal" ? o.role === "neutral" || h.role === "neutral" ? !0 : o.role === h.role : !0;
}
function I1(o, h, y, d, f) {
  if (h === d) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const g = Es(o, h, y), b = Es(o, d, f);
  if (!g || !b || !cp(g, b)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const x = o.devices.find((L) => L.id === h), S = o.devices.find((L) => L.id === d), R = Ya(x, g), C = Ya(S, b), w = (R.x + C.x) / 2;
  return {
    id: xc(),
    fromId: h,
    fromPort: y,
    toId: d,
    toPort: f,
    medium: g.medium,
    role: g.medium === "electric" ? "neutral" : g.role === "neutral" ? b.role : g.role,
    width: 4,
    waypoints: [{ x: w, y: R.y }, { x: w, y: C.y }],
    sensors: []
  };
}
function Gm(o) {
  return { ...o, sensors: [...o.sensors, { id: xc(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function Vm(o) {
  const h = o.devices.map((f) => {
    var b;
    const g = rp(f.type, f.x, f.y, f.name);
    return g.id = f.id, g.entityId = (b = f.bindings) == null ? void 0 : b.primary, f.id === "central" && (g.volumeLiters = 1500), (f.id === "house" || f.id === "eduard") && (g.volumeLiters = 1e3), g;
  }), y = { schema: 2, name: o.name, devices: h, lines: [] }, d = (f) => h.find((g) => g.id === f);
  for (const f of o.pipes) {
    const g = d(f.source), b = d(f.target);
    if (!g || !b) continue;
    const x = f.kind === "electric" ? "electric" : "thermal", S = g.ports.find((w) => w.medium === x && w.role !== "return" && w.side === "right") || g.ports.find((w) => w.medium === x && w.role !== "return") || g.ports[0], R = b.ports.find((w) => w.medium === x && w.role === (S == null ? void 0 : S.role) && w.side === "left") || b.ports.find((w) => w.medium === x && w.role === (S == null ? void 0 : S.role)) || b.ports.find((w) => w.medium === x) || b.ports[0];
    if (!S || !R) continue;
    const C = {
      id: f.id,
      fromId: g.id,
      fromPort: S.id,
      toId: b.id,
      toPort: R.id,
      medium: x,
      role: x === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    y.lines.push(C);
  }
  return y;
}
const fc = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, Fe = (o) => typeof o == "number" && Number.isFinite(o);
function Yi(o) {
  if (!o || typeof o != "object") throw Error("Ungültige Anlagenkonfiguration");
  const h = o;
  if (h.schema !== 2 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.lines) || h.devices.length > 400 || h.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const y = /* @__PURE__ */ new Set();
  for (const f of h.devices) {
    if (!f || typeof f.id != "string" || y.has(f.id) || !Vl.some((x) => x.id === f.type) || typeof f.name != "string" || !Fe(f.x) || !Fe(f.y) || !Fe(f.width) || !Fe(f.height) || f.width < 60 || f.height < 60 || f.width > 1e3 || f.height > 1e3 || !Array.isArray(f.ports) || !Array.isArray(f.temperatures) || f.ports.length > 30 || f.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (y.add(f.id), f.parentId !== void 0 && typeof f.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (f.views !== void 0 && (!Array.isArray(f.views) || f.views.some((x) => !["overview", "electric", "heat"].includes(x)))) throw Error("Ungültige Seitenzuordnung");
    if (f.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(f.display)) throw Error("Ungültige Sensor-Darstellung");
    if (f.showStatus !== void 0 && typeof f.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (f.sensorScale !== void 0 && (!Fe(f.sensorScale) || f.sensorScale < 0.3 || f.sensorScale > 3)) throw Error("Ungültige Sensorgröße");
    if (f.visualStyle !== void 0 && !["free", "platform", "frame"].includes(f.visualStyle)) throw Error("Ungültiger Objektrahmen");
    if (f.visualOpacity !== void 0 && (!Fe(f.visualOpacity) || f.visualOpacity < 0.1 || f.visualOpacity > 1)) throw Error("Ungültige Transparenz");
    if (f.visualShadow !== void 0 && typeof f.visualShadow != "boolean") throw Error("Ungültiger Schatten");
    if (f.houseImages !== void 0) {
      const x = f.houseImages;
      if (f.type !== "wohnhaus" || typeof x != "object" || x === null || x.day !== void 0 && (typeof x.day != "string" || !x.day.startsWith("data:image/") || x.day.length > 9e5) || x.night !== void 0 && (typeof x.night != "string" || !x.night.startsWith("data:image/") || x.night.length > 9e5) || x.mode !== void 0 && !["auto", "day", "night"].includes(x.mode) || x.dayFrom !== void 0 && (!Number.isInteger(x.dayFrom) || x.dayFrom < 0 || x.dayFrom > 23) || x.nightFrom !== void 0 && (!Number.isInteger(x.nightFrom) || x.nightFrom < 0 || x.nightFrom > 23))
        throw Error("Ungültige Tag-/Nachtbilder");
    }
    if (f.houseAddons !== void 0) {
      if (f.type !== "wohnhaus" || !Array.isArray(f.houseAddons) || f.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const x = /* @__PURE__ */ new Set();
      for (const S of f.houseAddons) {
        if (!S || typeof S.id != "string" || x.has(S.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(S.kind) || typeof S.label != "string" || !Fe(S.x) || !Fe(S.y) || S.x < 0 || S.x > 100 || S.y < 0 || S.y > 100 || S.cols !== void 0 && (!Number.isInteger(S.cols) || S.cols < 1 || S.cols > 12) || S.rows !== void 0 && (!Number.isInteger(S.rows) || S.rows < 1 || S.rows > 8) || S.entityId !== void 0 && typeof S.entityId != "string" || S.enabled !== void 0 && typeof S.enabled != "boolean" || S.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(S.display) || S.size !== void 0 && (!Fe(S.size) || S.size < 0.5 || S.size > 3) || S.visualStyle !== void 0 && !["free", "platform", "frame"].includes(S.visualStyle) || S.visualOpacity !== void 0 && (!Fe(S.visualOpacity) || S.visualOpacity < 0.1 || S.visualOpacity > 1) || S.visualShadow !== void 0 && typeof S.visualShadow != "boolean")
          throw Error("Ungültiges Gebäudeelement");
        x.add(S.id);
      }
    }
    const g = /* @__PURE__ */ new Set();
    for (const x of f.ports) {
      if (!x || typeof x.id != "string" || g.has(x.id) || !Fe(x.height) || x.height < 0 || x.height > 100 || x.x === void 0 != (x.y === void 0) || x.x !== void 0 && (!Fe(x.x) || x.x < 0 || x.x > 100 || !Fe(x.y) || x.y < 0 || x.y > 100) || !["left", "right", "top", "bottom"].includes(x.side) || !["thermal", "electric"].includes(x.medium) || !["supply", "return", "neutral"].includes(x.role) || typeof x.label != "string") throw Error("Ungültiger Anschluss");
      g.add(x.id);
    }
    const b = /* @__PURE__ */ new Set();
    for (const x of f.temperatures) {
      if (!x || typeof x.id != "string" || b.has(x.id) || !Fe(x.height) || x.height < 0 || x.height > 100 || typeof x.entityId != "string" || typeof x.label != "string" || x.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(x.display) || x.size !== void 0 && (!Fe(x.size) || x.size < 0.3 || x.size > 3)) throw Error("Ungültiger Temperatursensor");
      b.add(x.id);
    }
  }
  if (h.freeLines !== void 0) {
    if (!Array.isArray(h.freeLines) || h.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const f = /* @__PURE__ */ new Set();
    for (const g of h.freeLines) {
      if (!g || typeof g.id != "string" || f.has(g.id) || typeof g.name != "string" || !Array.isArray(g.points) || g.points.length < 2 || g.points.length > 40 || g.points.some((b) => !Fe(b == null ? void 0 : b.x) || !Fe(b == null ? void 0 : b.y)) || typeof g.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(g.color) || !Fe(g.width) || g.width < 1 || g.width > 24 || g.glow !== void 0 && typeof g.glow != "boolean") throw Error("Ungültige freie Leitung");
      f.add(g.id);
    }
  }
  if (h.sidebar !== void 0) {
    const f = h.sidebar;
    if (!f || !Fe(f.width) || f.width < 140 || f.width > 450 || !Array.isArray(f.widgets) || f.widgets.length > 40 || f.showAuto !== void 0 && typeof f.showAuto != "boolean") throw Error("Ungültige Sidebar");
    const g = /* @__PURE__ */ new Set();
    for (const b of f.widgets) {
      if (!b || typeof b.id != "string" || g.has(b.id) || !["device", "sensor", "text", "clock"].includes(b.kind) || typeof b.title != "string" || b.title.length > 100 || b.deviceId !== void 0 && typeof b.deviceId != "string" || b.entityId !== void 0 && typeof b.entityId != "string" || b.text !== void 0 && (typeof b.text != "string" || b.text.length > 400) || b.enabled !== void 0 && typeof b.enabled != "boolean") throw Error("Ungültiger Sidebar-Block");
      g.add(b.id);
    }
  }
  for (const f of h.devices)
    if (f.parentId) {
      const g = h.devices.find((b) => b.id === f.parentId);
      if (!g || g.type !== "gebaude" || g.id === f.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const d = /* @__PURE__ */ new Set();
  for (const f of h.lines) {
    const g = Es(h, f == null ? void 0 : f.fromId, f == null ? void 0 : f.fromPort), b = Es(h, f == null ? void 0 : f.toId, f == null ? void 0 : f.toPort);
    if (!f || typeof f.id != "string" || d.has(f.id) || f.fromId === f.toId || !g || !b || !cp(g, b) || !["thermal", "electric"].includes(f.medium) || f.medium !== g.medium || !["supply", "return", "neutral"].includes(f.role) || !Fe(f.width) || f.width < 1 || f.width > 24 || !Array.isArray(f.waypoints) || f.waypoints.length > 40 || !Array.isArray(f.sensors) || f.sensors.length > 20) throw Error("Ungültige Leitung");
    d.add(f.id);
    for (const x of f.waypoints) if (!Fe(x == null ? void 0 : x.x) || !Fe(x == null ? void 0 : x.y)) throw Error("Ungültiger Wegpunkt");
    for (const x of f.sensors) if (!x || typeof x.id != "string" || !Fe(x.position) || x.position < 0 || x.position > 1 || typeof x.entityId != "string" || typeof x.label != "string" || x.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(x.display)) throw Error("Ungültiger Leitungssensor");
  }
  return h;
}
function F1(o, h) {
  const y = o.devices.find((R) => R.id === h.fromId), d = o.devices.find((R) => R.id === h.toId), f = y == null ? void 0 : y.ports.find((R) => R.id === h.fromPort), g = d == null ? void 0 : d.ports.find((R) => R.id === h.toPort);
  if (!y || !d || !f || !g) return [];
  const b = Ya(y, f), x = Ya(d, g);
  if (h.waypoints.length) return [b, ...h.waypoints, x];
  const S = (b.x + x.x) / 2;
  return [b, { x: S, y: b.y }, { x: S, y: x.y }, x];
}
function Ym(o, h) {
  if (!o.length) return { x: 0, y: 0 };
  const y = o.slice(1).map((g, b) => Math.hypot(g.x - o[b].x, g.y - o[b].y)), d = y.reduce((g, b) => g + b, 0);
  if (d < 1e-3) return o[0];
  let f = d * Math.max(0, Math.min(1, h));
  for (let g = 0; g < y.length; g++) {
    if (f <= y[g]) {
      const b = y[g] ? f / y[g] : 0;
      return { x: o[g].x + (o[g + 1].x - o[g].x) * b, y: o[g].y + (o[g + 1].y - o[g].y) * b };
    }
    f -= y[g];
  }
  return o[o.length - 1];
}
function Un(o, h) {
  var f;
  const y = h ? (f = o == null ? void 0 : o[h]) == null ? void 0 : f.state : void 0;
  if (!y || y === "unknown" || y === "unavailable") return null;
  const d = Number(y);
  return Number.isFinite(d) ? d : null;
}
function ma(o) {
  return o < 25 ? "#367ac9" : o < 35 ? "#56a2de" : o < 45 ? "#52b7c8" : o < 55 ? "#d6c36b" : o < 65 ? "#e4aa59" : o < 75 ? "#e98652" : "#ce534b";
}
function Vi({ entityId: o, label: h, display: y = "value", hass: d, onOpen: f, insideTank: g = !1 }) {
  var Z, ge, xe;
  const [b, x] = Ue.useState([]);
  if (Ue.useEffect(() => {
    const P = d == null ? void 0 : d.callApi;
    if (y !== "chart" || !o || !P) return;
    let fe = !1;
    return (async () => {
      try {
        const Le = /* @__PURE__ */ new Date(), qe = new Date(Le.getTime() - 6 * 36e5), Ke = "history/period/" + encodeURIComponent(qe.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o) + "&end_time=" + encodeURIComponent(Le.toISOString()) + "&minimal_response&no_attributes", Ae = await P("GET", Ke), ue = ((Ae == null ? void 0 : Ae[0]) || []).map((oe) => Number(oe.state)).filter(Number.isFinite);
        fe || x(ue.filter((oe, Je) => Je % Math.max(1, Math.floor(ue.length / 30)) === 0).slice(-32));
      } catch {
        fe || x([]);
      }
    })(), () => {
      fe = !0;
    };
  }, [y, o, d == null ? void 0 : d.callApi]), y === "hidden") return null;
  const S = (Z = d == null ? void 0 : d.states) == null ? void 0 : Z[o], R = S && !["unknown", "unavailable"].includes(S.state) ? S.state + (((ge = S.attributes) == null ? void 0 : ge.unit_of_measurement) || "") : "–", C = Un(d == null ? void 0 : d.states, o), w = C === null ? "#9fb5c7" : ma(C), L = h || ((xe = S == null ? void 0 : S.attributes) == null ? void 0 : xe.friendly_name) || o;
  if (y === "dot") return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("circle", { r: g ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ u.jsx("circle", { r: g ? 3 : 5, fill: w })
  ] });
  if (y === "chart") {
    const P = b.length ? Math.min(...b) : 0, fe = b.length ? Math.max(...b) : 1, ye = b.map((Le, qe) => `${-39 + (b.length === 1 ? 0 : qe / (b.length - 1)) * 78},${-1 - (Le - P) / (fe - P || 1) * 20}`).join(" ");
    return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (Le) => {
      Le.stopPropagation(), f == null || f();
    }, role: f ? "button" : void 0, "aria-label": L, children: [
      /* @__PURE__ */ u.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      ye && /* @__PURE__ */ u.jsx("polyline", { points: ye, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ u.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: R })
    ] });
  }
  return g ? /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: R })
  ] }) : /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: w }),
    /* @__PURE__ */ u.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: R }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: L.length > 14 ? L.slice(0, 13) + "…" : L })
  ] });
}
const zl = 1100, wl = 710, rt = (o, h, y) => Math.max(h, Math.min(y, o));
function qm({ device: o, index: h, states: y, hass: d, onOpenSensor: f }) {
  const g = "es-gradient-" + h, b = o.temperatures.map((R) => ({ height: R.height, value: Un(y, R.entityId), id: R.id, label: R.label })).sort((R, C) => R.height - C.height), x = b.filter((R) => R.value !== null), S = o.height - 35;
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("linearGradient", { id: g, x1: "0", x2: "0", y1: "0", y2: "1", children: x.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : x.length === 1 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: ma(x[0].value) }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: ma(x[0].value) })
      ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        x[0].height > 0 && /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: ma(x[0].value) }),
        x.map((R) => /* @__PURE__ */ u.jsx("stop", { offset: R.height + "%", stopColor: ma(R.value) }, R.id)),
        x[x.length - 1].height < 100 && /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: ma(x[x.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-steel-" + h, children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.27, y: "12", width: o.width * 0.46, height: S, rx: "9", fill: "url(#es-steel-" + h + ")" }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.32, y: "16", width: o.width * 0.36, height: S - 8, rx: "4", fill: "url(#" + g + ")" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: "15", rx: o.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: 12 + S, rx: o.width * 0.23, ry: "7", fill: "#425b73" }),
    b.map((R) => {
      var C, w, L;
      return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width * 0.5},${16 + R.height / 100 * (S - 8)})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: `M-${o.width * 0.2} 0H${o.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ u.jsx("g", { transform: `translate(0,-4) scale(${((C = o.temperatures.find((Z) => Z.id === R.id)) == null ? void 0 : C.size) || o.sensorScale || 1})`, children: /* @__PURE__ */ u.jsx(Vi, { entityId: ((w = o.temperatures.find((Z) => Z.id === R.id)) == null ? void 0 : w.entityId) || "", label: R.label, display: ((L = o.temperatures.find((Z) => Z.id === R.id)) == null ? void 0 : L.display) || "value", hass: d, insideTank: !0, onOpen: () => {
          var Z;
          return f == null ? void 0 : f({ entityId: ((Z = o.temperatures.find((ge) => ge.id === R.id)) == null ? void 0 : Z.entityId) || "", label: o.name + " · " + R.label });
        } }) })
      ] }, R.id);
    })
  ] });
}
function Zm({ device: o, states: h, index: y, hass: d, onOpenSensor: f, editing: g = !1 }) {
  var R, C, w, L, Z, ge, xe;
  const b = o.type === "schichtspeicher" || o.type === "warmwasserspeicher", x = o.type === "gebaude" || o.type === "wohnhaus", S = Un(h, o.entityId || "");
  if (x && o.type === "gebaude") return /* @__PURE__ */ u.jsx(ws, { device: o });
  if (x && o.type === "wohnhaus") return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: (R = o.houseImages) != null && R.day || (C = o.houseImages) != null && C.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ u.jsx(ws, { device: { ...o, width: 370, height: 280 } }) }),
    g && /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: o.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o.type)) {
    const P = o.entityId ? (w = h == null ? void 0 : h[o.entityId]) == null ? void 0 : w.state : void 0, fe = P && !["unknown", "unavailable"].includes(P) ? P : "–", ye = S === null ? fe || "–" : S.toFixed(1) + "°C";
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "12", width: o.width - 4, height: o.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ u.jsx("path", { d: `M18 15 H${o.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: o.height * 0.44, r: "4", fill: S === null ? "#9db4c5" : ma(S) }),
      /* @__PURE__ */ u.jsx("text", { x: o.width * 0.57, y: o.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: ye }),
      /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: o.name.length > 18 ? o.name.slice(0, 17) + "…" : o.name })
    ] });
  }
  return /* @__PURE__ */ u.jsxs("g", { children: [
    b ? /* @__PURE__ */ u.jsx(qm, { device: o, states: h, index: y, hass: d, onOpenSensor: f }) : /* @__PURE__ */ u.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: o.width,
        height: Math.max(1, o.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "xMidYMid meet",
        overflow: "visible",
        children: /* @__PURE__ */ u.jsx(ws, { device: { ...o, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: o.name.length > 21 ? o.name.slice(0, 20) + "…" : o.name }),
    o.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(o.type) && /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width - 13},13)`, children: [
      /* @__PURE__ */ u.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ u.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((Z = (L = d == null ? void 0 : d.states) == null ? void 0 : L[o.entityId || ""]) == null ? void 0 : Z.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((xe = (ge = d == null ? void 0 : d.states) == null ? void 0 : ge[o.entityId || ""]) == null ? void 0 : xe.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    o.entityId && /* @__PURE__ */ u.jsx("g", { transform: `translate(${o.width / 2},${o.height - 9}) scale(${o.sensorScale || 1})`, children: /* @__PURE__ */ u.jsx(Vi, { entityId: o.entityId, label: o.name, display: o.display, hass: d, onOpen: () => f == null ? void 0 : f({ entityId: o.entityId || "", label: o.name }) }) })
  ] });
}
function dp({
  plant: o,
  states: h,
  hass: y,
  onOpenSensor: d,
  onOpenDevice: f,
  editing: g = !1,
  selectedDevice: b,
  selectedLine: x,
  onPickDevice: S,
  onPickPort: R,
  onConnectPorts: C,
  portEditing: w = !1,
  onMovePort: L,
  onPickLine: Z,
  onPickLineSensor: ge,
  onMoveDevice: xe,
  onAssignParent: P,
  onResizeDevice: fe,
  onMoveWaypoint: ye,
  onAddWaypoint: Le,
  onMoveHouseAddon: qe,
  onPickHouseAddon: Ke,
  onPickFreeLine: Ae,
  selectedFreeLine: ue,
  onMoveFreePoint: oe,
  onAddPortAt: Je,
  drawing: ae = !1,
  drawingPoints: Me = [],
  onDrawPoint: We,
  onDrawStroke: Pe
}) {
  const lt = Ce.useRef(null), ke = Ce.useRef(null), Q = Ce.useRef(null), [ne, W] = Ce.useState([]), [Te, ve] = Ce.useState(null), At = Ue.useMemo(() => {
    if (g || !o.devices.length) return `0 0 ${zl} ${wl}`;
    const z = [], A = [];
    for (const mt of o.devices)
      z.push(mt.x, mt.x + mt.width), A.push(mt.y, mt.y + mt.height);
    for (const mt of o.lines)
      for (const Et of F1(o, mt))
        z.push(Et.x), A.push(Et.y);
    for (const mt of o.freeLines || [])
      for (const Et of mt.points)
        z.push(Et.x), A.push(Et.y);
    if (!z.length) return `0 0 ${zl} ${wl}`;
    const V = Math.min(...z), K = Math.max(...z), Y = Math.min(...A), q = Math.max(...A), de = Math.max(300, K - V), Re = Math.max(240, q - Y), dt = Math.max(45, de * 0.11), El = Math.max(44, Re * 0.14);
    return `${V - dt} ${Y - El} ${de + dt * 2} ${Re + El * 2}`;
  }, [g, o]);
  function _e(z) {
    var Y;
    const A = (Y = lt.current) == null ? void 0 : Y.getScreenCTM();
    if (!A || !lt.current) return null;
    const V = lt.current.createSVGPoint();
    V.x = z.clientX, V.y = z.clientY;
    const K = V.matrixTransform(A.inverse());
    return { x: K.x, y: K.y };
  }
  function Jt(z) {
    if (!ae || z.button !== 0) return;
    const A = _e(z);
    if (!A) return;
    z.stopPropagation();
    const V = { x: Math.round(rt(A.x, 0, zl)), y: Math.round(rt(A.y, 0, wl)) };
    Q.current = { start: V, points: [V], moved: !1 }, W([V]), z.currentTarget.setPointerCapture(z.pointerId);
  }
  function j(z) {
    const A = Q.current;
    if (!ae || !A) return;
    const V = _e(z);
    if (!V) return;
    const K = { x: Math.round(rt(V.x, 0, zl)), y: Math.round(rt(V.y, 0, wl)) };
    Math.hypot(K.x - A.start.x, K.y - A.start.y) > 8 && (A.moved = !0);
    const Y = A.points[A.points.length - 1];
    Math.hypot(K.x - Y.x, K.y - Y.y) >= 12 && A.points.length < 40 && (A.points.push(K), W([...A.points]));
  }
  function B(z) {
    const A = Q.current;
    if (!A) return;
    z.stopPropagation(), z.currentTarget.hasPointerCapture(z.pointerId) && z.currentTarget.releasePointerCapture(z.pointerId), Q.current = null, W([]);
    const V = _e(z), K = V ? { x: Math.round(rt(V.x, 0, zl)), y: Math.round(rt(V.y, 0, wl)) } : A.start;
    if (A.moved) {
      const Y = A.points[A.points.length - 1];
      Math.hypot(K.x - Y.x, K.y - Y.y) >= 3 && A.points.length < 40 && A.points.push(K), A.points.length >= 2 && (Pe == null || Pe(A.points));
    } else
      We == null || We(A.start);
  }
  function ee(z, A, V, K) {
    var Re;
    if (!g) return;
    z.stopPropagation();
    const Y = _e(z);
    if (!Y) return;
    const q = o.devices.find((dt) => dt.id === A), de = o.lines.find((dt) => dt.id === A);
    V === "device" && (S == null || S(A)), ke.current = {
      type: V,
      id: A,
      index: K,
      start: Y,
      origin: V === "waypoint" ? (de == null ? void 0 : de.waypoints[K || 0]) || Y : { x: (q == null ? void 0 : q.x) || 0, y: (q == null ? void 0 : q.y) || 0 },
      width: q == null ? void 0 : q.width,
      height: q == null ? void 0 : q.height
    }, (Re = lt.current) == null || Re.setPointerCapture(z.pointerId);
  }
  function te(z, A, V) {
    var q, de;
    if (!g) return;
    const K = (q = A.houseAddons) == null ? void 0 : q.find((Re) => Re.id === V);
    if (!K) return;
    z.stopPropagation();
    const Y = _e(z);
    Y && (S == null || S(A.id), Ke == null || Ke(A.id, V), ke.current = { type: "addon", id: A.id, addonId: V, start: Y, origin: { x: K.x, y: K.y } }, (de = lt.current) == null || de.setPointerCapture(z.pointerId));
  }
  function be(z, A, V) {
    var q, de;
    if (!g) return;
    z.stopPropagation();
    const K = _e(z), Y = (q = o.freeLines) == null ? void 0 : q.find((Re) => Re.id === A);
    !K || !Y || (Ae == null || Ae(A), ke.current = { type: "free-point", id: A, index: V, start: K, origin: Y.points[V] }, (de = lt.current) == null || de.setPointerCapture(z.pointerId));
  }
  function D(z, A, V) {
    var q;
    if (!g) return;
    z.stopPropagation();
    const K = _e(z);
    if (!K) return;
    const Y = w && b === A.id;
    ke.current = { type: Y ? "port-adjust" : "port", id: A.id, portId: V.id, start: K, origin: K }, Y || ve({ from: Ya(A, V), to: K }), (q = lt.current) == null || q.setPointerCapture(z.pointerId);
  }
  function ie(z, A) {
    const V = _e(z);
    let K = !1;
    if (V && A.portId)
      for (const Y of o.devices) {
        for (const q of Y.ports) {
          const de = Ya(Y, q);
          if (Y.id !== A.id && Math.hypot(V.x - de.x, V.y - de.y) < 19) {
            C == null || C(A.id, A.portId, Y.id, q.id), K = !0;
            break;
          }
        }
        if (K) break;
      }
    !K && A.portId && Math.hypot(((V == null ? void 0 : V.x) || 0) - A.start.x, ((V == null ? void 0 : V.y) || 0) - A.start.y) < 14 && (R == null || R(A.id, A.portId)), ve(null);
  }
  function J(z) {
    const A = ke.current, V = _e(z);
    if (!A || !V) return;
    if (A.type === "port") {
      ve((q) => q ? { ...q, to: V } : null);
      return;
    }
    if (A.type === "port-adjust" && A.portId) {
      const q = o.devices.find((de) => de.id === A.id);
      if (!q) return;
      L == null || L(
        q.id,
        A.portId,
        Math.round(rt((V.x - q.x) / q.width * 100, 0, 100)),
        Math.round(rt((V.y - q.y) / q.height * 100, 0, 100))
      );
      return;
    }
    const K = V.x - A.start.x, Y = V.y - A.start.y;
    if (A.type === "addon" && A.addonId) {
      const q = o.devices.find((de) => de.id === A.id);
      q && (qe == null || qe(
        q.id,
        A.addonId,
        Math.round(rt(A.origin.x + K / q.width * 100, 0, 100)),
        Math.round(rt(A.origin.y + Y / Math.max(1, q.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (A.type === "free-point" && A.index !== void 0) {
      oe == null || oe(A.id, A.index, { x: Math.round(rt(A.origin.x + K, 0, zl)), y: Math.round(rt(A.origin.y + Y, 0, wl)) });
      return;
    }
    A.type === "device" && (xe == null || xe(A.id, rt(A.origin.x + K, 0, zl - 60), rt(A.origin.y + Y, 0, wl - 60))), A.type === "resize" && (fe == null || fe(A.id, rt((A.width || 120) + K, 65, 850), rt((A.height || 130) + Y, 70, 650))), A.type === "waypoint" && A.index !== void 0 && (ye == null || ye(A.id, A.index, { x: rt(A.origin.x + K, 0, zl), y: rt(A.origin.y + Y, 0, wl) }));
  }
  function $(z) {
    var A, V;
    if (((A = ke.current) == null ? void 0 : A.type) === "port" && ie(z, ke.current), ((V = ke.current) == null ? void 0 : V.type) === "device") {
      const K = o.devices.find((Y) => {
        var q;
        return Y.id === ((q = ke.current) == null ? void 0 : q.id);
      });
      if (K && K.type !== "gebaude") {
        const Y = K.x + K.width / 2, q = K.y + K.height / 2, de = [...o.devices].reverse().find((Re) => Re.type === "gebaude" && Y > Re.x + 12 && Y < Re.x + Re.width - 12 && q > Re.y + 30 && q < Re.y + Re.height - 12);
        P == null || P(K.id, de == null ? void 0 : de.id);
      }
    }
    ke.current = null, z.currentTarget.hasPointerCapture(z.pointerId) && z.currentTarget.releasePointerCapture(z.pointerId);
  }
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      ref: lt,
      viewBox: At,
      preserveAspectRatio: "xMidYMid meet",
      className: "es-studio-svg" + (g ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: J,
      onPointerUp: $,
      onPointerCancel: $,
      children: [
        /* @__PURE__ */ u.jsxs("defs", { children: [
          /* @__PURE__ */ u.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-flow-glow", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "3" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-object-shadow", x: "-35%", y: "-35%", width: "170%", height: "180%", children: /* @__PURE__ */ u.jsx("feDropShadow", { dx: "0", dy: "4", stdDeviation: "4.5", floodColor: "#040b16", floodOpacity: ".42" }) })
        ] }),
        g && /* @__PURE__ */ u.jsx("rect", { width: zl, height: wl, fill: "url(#es-studio-grid)" }),
        Te && /* @__PURE__ */ u.jsx("path", { d: `M${Te.from.x} ${Te.from.y} L${Te.to.x} ${Te.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...o.devices].sort((z, A) => (z.type === "gebaude" ? -1 : 0) - (A.type === "gebaude" ? -1 : 0)).map((z, A) => /* @__PURE__ */ u.jsxs("g", { transform: `translate(${z.x},${z.y})`, className: g ? "es-studio-object-edit" : "es-studio-object-view", opacity: z.visualOpacity ?? 1, onClick: (V) => {
          g || (V.stopPropagation(), f == null || f(z.id));
        }, children: [
          /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: z.width + 6, height: z.height + 6, rx: "14", fill: "none", stroke: b === z.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          z.type !== "gebaude" && /* @__PURE__ */ u.jsx(sp, { width: z.width, height: z.height, style: z.visualStyle || "free" }),
          /* @__PURE__ */ u.jsx("g", { filter: z.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ u.jsx(Zm, { device: z, states: h, index: A, hass: y, editing: g, onOpenSensor: g ? void 0 : d }) }),
          g && /* @__PURE__ */ u.jsx("rect", { x: "0", y: "0", width: z.width, height: z.type === "gebaude" ? 87 : z.height, rx: "12", fill: "transparent", style: { cursor: w && b === z.id ? "crosshair" : "grab" }, onPointerDown: (V) => {
            w && b === z.id || ee(V, z.id, "device");
          }, onDoubleClick: (V) => {
            if (!w || b !== z.id) return;
            V.stopPropagation();
            const K = _e(V);
            K && (Je == null || Je(z.id, Math.round(rt((K.x - z.x) / z.width * 100, 0, 100)), Math.round(rt((K.y - z.y) / z.height * 100, 0, 100))));
          } }),
          g && z.ports.map((V) => {
            const K = Ya(z, V);
            return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${K.x - z.x},${K.y - z.y})`, className: "es-studio-port", style: { cursor: w && b === z.id ? "move" : "crosshair" }, onPointerDown: (Y) => D(Y, z, V), children: [
              /* @__PURE__ */ u.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ u.jsx("circle", { r: "6", fill: V.medium === "electric" ? "#e1ba72" : V.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, V.id);
          }),
          g && b === z.id && /* @__PURE__ */ u.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (V) => ee(V, z.id, "resize"), children: [
            /* @__PURE__ */ u.jsx("rect", { x: z.width - 14, y: z.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ u.jsx("path", { d: `M${z.width - 9} ${z.height + 2}l11 -11 M${z.width - 2} ${z.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, z.id)),
        o.lines.map((z) => {
          const A = F1(o, z);
          if (A.length < 2) return null;
          const V = A.map((Y) => `${Y.x},${Y.y}`).join(" "), K = z.medium === "electric" ? "#69d6fc" : z.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ u.jsxs("g", { className: g ? "es-studio-line-edit" : "", children: [
            g && /* @__PURE__ */ u.jsx("polyline", { points: V, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, z.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (Y) => {
              Y.stopPropagation(), Z == null || Z(z.id);
            }, onDoubleClick: (Y) => {
              if (!Le) return;
              const q = _e(Y);
              q && Le(z.id, q);
            } }),
            /* @__PURE__ */ u.jsx("polyline", { points: V, fill: "none", stroke: K, strokeWidth: z.width * 2.7, strokeOpacity: ".40", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ u.jsx("polyline", { points: V, fill: "none", stroke: K, strokeWidth: z.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            z.sensors.map((Y) => {
              const q = Ym(A, Y.position);
              return Un(h, Y.entityId), /* @__PURE__ */ u.jsx("g", { transform: `translate(${q.x},${q.y})`, onPointerDown: (de) => {
                g && (de.stopPropagation(), Z == null || Z(z.id), ge == null || ge(z.id, Y.id));
              }, className: g ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ u.jsx(Vi, { entityId: Y.entityId, label: Y.label, display: Y.display, hass: y, onOpen: () => d == null ? void 0 : d({ entityId: Y.entityId, label: Y.label, display: Y.display }) }) }, Y.id);
            }),
            g && x === z.id && z.waypoints.map((Y, q) => /* @__PURE__ */ u.jsx("rect", { x: Y.x - 7, y: Y.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (de) => ee(de, z.id, "waypoint", q) }, q))
          ] }, z.id);
        }),
        (o.freeLines || []).map((z) => /* @__PURE__ */ u.jsxs("g", { children: [
          /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((A) => A.x + "," + A.y).join(" "), stroke: z.color, strokeWidth: z.width * 3, strokeOpacity: z.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((A) => A.x + "," + A.y).join(" "), stroke: z.color, strokeWidth: z.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          g && /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((A) => A.x + "," + A.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (A) => {
            A.stopPropagation(), Ae == null || Ae(z.id);
          } }),
          g && z.points.map((A, V) => /* @__PURE__ */ u.jsx("g", { onPointerDown: (K) => be(K, z.id, V), className: "es-studio-sensor-edit", children: /* @__PURE__ */ u.jsx("circle", { cx: A.x, cy: A.y, r: ue === z.id ? 9 : 6, fill: z.color, stroke: "#152336", strokeWidth: "2" }) }, V))
        ] }, z.id)),
        o.devices.filter((z) => z.type === "wohnhaus").flatMap((z) => (z.houseAddons || []).filter((A) => A.enabled !== !1 && A.kind !== "pv").map((A) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            transform: `translate(${z.x + z.width * A.x / 100},${z.y + (z.height - 29) * A.y / 100})`,
            opacity: A.visualOpacity ?? 1,
            onPointerDown: (V) => te(V, z, A.id),
            onClick: (V) => {
              g || (V.stopPropagation(), A.entityId ? d == null || d({ entityId: A.entityId, label: A.label, display: A.display }) : f == null || f(z.id));
            },
            style: { cursor: g ? "move" : "pointer" },
            children: [
              A.kind !== "sensor" && A.visualStyle === "frame" && /* @__PURE__ */ u.jsx("rect", { x: "-31", y: "-43", width: "62", height: "76", rx: "9", fill: "#192d3e", fillOpacity: ".87", stroke: "#7997a5", strokeWidth: "1.5" }),
              A.kind !== "sensor" && A.visualStyle === "platform" && /* @__PURE__ */ u.jsxs("g", { children: [
                /* @__PURE__ */ u.jsx("path", { d: "M-31 16L0 4L31 16L0 33Z", fill: "#385366", stroke: "#96b9bf", strokeWidth: "1.1" }),
                /* @__PURE__ */ u.jsx("path", { d: "M-31 16L0 33V37L-31 20Z", fill: "#1e3344" }),
                /* @__PURE__ */ u.jsx("path", { d: "M0 33L31 16V20L0 37Z", fill: "#1a2e3e" })
              ] }),
              A.kind === "sensor" ? /* @__PURE__ */ u.jsx("g", { transform: `scale(${A.size || 1})`, children: /* @__PURE__ */ u.jsx(Vi, { entityId: A.entityId || "", label: A.label, display: A.display || "value", hass: y, onOpen: () => d == null ? void 0 : d({ entityId: A.entityId || "", label: A.label, display: A.display }) }) }) : /* @__PURE__ */ u.jsx("g", { transform: `scale(${A.size || 1})`, filter: A.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ u.jsx(Om, { addon: A }) }),
              A.kind !== "sensor" && A.entityId && !g && /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ u.jsx(Vi, { entityId: A.entityId, label: A.label, display: A.display || "dot", hass: y, onOpen: () => d == null ? void 0 : d({ entityId: A.entityId || "", label: A.label }) }) }),
              g && /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          z.id + "-" + A.id
        ))),
        g && ae && /* @__PURE__ */ u.jsxs("g", { children: [
          Me.length > 0 && /* @__PURE__ */ u.jsx("polyline", { points: Me.map((z) => z.x + "," + z.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: "7 5", pointerEvents: "none" }),
          Me.map((z, A) => /* @__PURE__ */ u.jsx("circle", { cx: z.x, cy: z.y, r: "5", fill: "#77e2ff", stroke: "#0a1c2a", strokeWidth: "2", pointerEvents: "none" }, A)),
          ne.length > 1 && /* @__PURE__ */ u.jsx("polyline", { points: ne.map((z) => z.x + "," + z.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx(
            "rect",
            {
              x: "0",
              y: "0",
              width: zl,
              height: wl,
              fill: "transparent",
              style: { cursor: "crosshair", touchAction: "none" },
              onPointerDown: Jt,
              onPointerMove: j,
              onPointerUp: B,
              onPointerCancel: () => {
                Q.current = null, W([]);
              }
            }
          )
        ] })
      ]
    }
  );
}
function Qm({ plant: o, device: h, hass: y, onClose: d, onSensor: f }) {
  const g = ["schichtspeicher", "warmwasserspeicher"].includes(h.type), b = o.lines.filter((S) => S.fromId === h.id || S.toId === h.id), x = [...h.temperatures].filter((S) => Un(y == null ? void 0 : y.states, S.entityId) !== null).sort((S, R) => S.height - R.height);
  return /* @__PURE__ */ u.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ u.jsx("h2", { children: h.name }),
        /* @__PURE__ */ u.jsx("span", { children: h.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: d, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(gc, { size: 20 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-object-preview", children: g ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: x.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : x.map((S) => /* @__PURE__ */ u.jsx("stop", { offset: S.height + "%", stopColor: ma(Un(y == null ? void 0 : y.states, S.entityId)) }, S.id)) }) }),
        /* @__PURE__ */ u.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ u.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": h.name, children: /* @__PURE__ */ u.jsx(ws, { device: { ...h, width: 140, height: 130 } }) }) }),
      h.type === "wohnhaus" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(J1, { size: 16 }),
          " Gebäudeausstattung (",
          (h.houseAddons || []).length,
          ")"
        ] }),
        (h.houseAddons || []).filter((S) => S.enabled !== !1).length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (h.houseAddons || []).filter((S) => S.enabled !== !1).map((S) => S.entityId ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: S.entityId, label: h.name + " · " + S.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: S.label }),
          /* @__PURE__ */ u.jsx("strong", { children: zs(y, S.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, S.id) : /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: S.label }),
          /* @__PURE__ */ u.jsx("strong", { children: S.kind === "pv" ? (S.cols || 4) * (S.rows || 2) + " Module" : "–" })
        ] }, S.id))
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
        /* @__PURE__ */ u.jsx("strong", { children: zs(y, h.entityId) }),
        /* @__PURE__ */ u.jsx("span", { children: "›" })
      ] }),
      h.temperatures.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(ip, { size: 16 }),
          " Temperaturen"
        ] }),
        h.temperatures.map((S) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: S.entityId, label: h.name + " · " + S.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: S.label }),
          /* @__PURE__ */ u.jsx("strong", { children: zs(y, S.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, S.id))
      ] }),
      /* @__PURE__ */ u.jsxs("h3", { children: [
        /* @__PURE__ */ u.jsx(J1, { size: 16 }),
        " Verbindungen (",
        b.length,
        ")"
      ] }),
      b.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      b.map((S) => {
        const R = o.devices.find((C) => C.id === (S.fromId === h.id ? S.toId : S.fromId));
        return /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: S.medium === "electric" ? "Strom" : S.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ u.jsx("strong", { children: (R == null ? void 0 : R.name) || "Verbindung" })
        ] }, S.id);
      }),
      /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Ms = (o, h) => {
  var d;
  const y = o == null ? void 0 : o[h];
  return y && !["unknown", "unavailable"].includes(y.state) ? y.state + ((d = y.attributes) != null && d.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "") : "—";
}, Xm = (o) => o === "wohnhaus" ? vm : ["pv_anlage", "wechselrichter"].includes(o) ? Em : o === "batteriespeicher" ? xm : ["schichtspeicher", "warmwasserspeicher"].includes(o) ? ip : mc, Km = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function fp({ d: o, title: h, states: y, onSelect: d }) {
  const f = Xm(o.type), g = o.temperatures.find((b) => b.entityId);
  return /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => d(o.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(f, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      h || o.name,
      /* @__PURE__ */ u.jsx("small", { children: o.type === "wohnhaus" ? "Gebäude" : o.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: o.entityId ? Ms(y, o.entityId) : g ? Ms(y, g.entityId) : "›" })
  ] });
}
function Jm({ w: o, plant: h, states: y, onSelect: d, onSensor: f, time: g }) {
  if (o.enabled === !1) return null;
  const b = h.devices.find((x) => x.id === o.deviceId);
  return o.kind === "device" && b ? /* @__PURE__ */ u.jsx(fp, { d: b, title: o.title || b.name, states: y, onSelect: d }) : o.kind === "clock" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ u.jsx(np, { size: 15 }),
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
    /* @__PURE__ */ u.jsx("strong", { children: Ms(y, o.entityId || "") })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-empty", children: [
    o.title,
    ": Bitte Objekt auswählen."
  ] });
}
function Wm({ plant: o, states: h, onSelect: y, onSensor: d, onClose: f }) {
  var w;
  const [g, b] = Ue.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  Ue.useEffect(() => {
    const L = window.setInterval(() => b((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(L);
  }, []);
  const x = o.sidebar, S = o.devices.filter((L) => Km.includes(L.type)), R = o.devices.filter((L) => L.type === "wohnhaus"), C = (x == null ? void 0 : x.showAuto) !== !1;
  return /* @__PURE__ */ u.jsxs("aside", { className: "es-flow-sidebar", style: { width: (x == null ? void 0 : x.width) || 205 }, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(jm, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: f, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ u.jsx(bm, { size: 17 }) })
    ] }),
    /* @__PURE__ */ u.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    C && S.length === 0 && !((w = x == null ? void 0 : x.widgets) != null && w.length) && /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-list", children: [
      C && S.map((L) => /* @__PURE__ */ u.jsx(fp, { d: L, states: h, onSelect: y }, L.id)),
      ((x == null ? void 0 : x.widgets) || []).map((L) => /* @__PURE__ */ u.jsx(Jm, { w: L, plant: o, states: h, onSelect: y, onSensor: d, time: g }, L.id))
    ] }),
    C && R.some((L) => (L.houseAddons || []).some((Z) => Z.enabled !== !1 && Z.kind !== "pv")) && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ u.jsx("h4", { children: "Gebäude" }),
      R.flatMap((L) => (L.houseAddons || []).filter((Z) => Z.enabled !== !1 && Z.kind !== "pv").map((Z) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => Z.entityId ? d({ entityId: Z.entityId, label: Z.label }) : y(L.id), children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          Z.kind === "wallbox" ? "ϟ" : Z.kind === "klima" ? "❄" : Z.kind === "grid" ? "⌁" : "◉",
          " ",
          Z.label
        ] }),
        /* @__PURE__ */ u.jsx("b", { children: Z.entityId ? Ms(h, Z.entityId) : "›" })
      ] }, Z.id)))
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const $m = [
  { name: "Wasser & Wärmespeicher", ids: ["wassertank", "schichtspeicher", "warmwasserspeicher"] },
  { name: "Wärmeerzeugung", ids: ["pelletheizung", "holzvergaser", "gasheizung", "oelheizung", "waermepumpe", "solarthermie", "heizstab"] },
  { name: "Pumpen, Ventile & Heizkreis", ids: ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermetauscher", "heizkreis", "waermemengenzaehler"] },
  { name: "Strom & Erzeugung", ids: ["stromnetz", "pv_anlage", "wechselrichter", "batteriespeicher", "stromzaehler", "wallbox", "verbraucher", "windkraftanlage", "wasserkraftanlage"] },
  { name: "Sensorik & Anzeige", ids: ["temperatursensor", "messwertanzeige", "statusanzeige", "diagramm", "textfeld"] }
], Im = (o) => /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 140 115", "aria-label": o, children: [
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
function Fm({ template: o, onAdd: h, style: y, opacity: d }) {
  const f = ["schichtspeicher", "warmwasserspeicher"].includes(o.id);
  return /* @__PURE__ */ u.jsxs("div", { className: "studio-graphic-card", children: [
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphic-art", children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 115", role: "img", "aria-label": o.label, children: /* @__PURE__ */ u.jsxs("g", { opacity: d, children: [
      /* @__PURE__ */ u.jsx(sp, { width: 140, height: 115, style: y }),
      f ? Im(o.id) : /* @__PURE__ */ u.jsx(up, { type: o.id })
    ] }) }) }),
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphic-name", children: o.label }),
    /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => h(o.id), title: o.label + " zur Anlage hinzufügen", children: [
      /* @__PURE__ */ u.jsx(wm, { size: 14 }),
      " Einfügen"
    ] })
  ] });
}
function Pm({ onClose: o, onAdd: h }) {
  const [y, d] = Ue.useState("free"), [f, g] = Ue.useState(1);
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
      /* @__PURE__ */ u.jsx("div", { className: "studio-gallery-choices", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([b, x]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: y === b ? "active" : "", onClick: () => d(b), children: x }, b)) }),
      /* @__PURE__ */ u.jsxs("label", { children: [
        "Deckkraft ",
        /* @__PURE__ */ u.jsxs("strong", { children: [
          Math.round(f * 100),
          " %"
        ] }),
        /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round(f * 100), onChange: (b) => g(Number(b.target.value) / 100) })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphics-scroll", children: $m.map((b) => /* @__PURE__ */ u.jsxs("section", { className: "studio-graphics-section", children: [
      /* @__PURE__ */ u.jsx("h3", { children: b.name }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-graphics-grid", children: b.ids.map((x) => {
        const S = Vl.find((R) => R.id === x);
        return S ? /* @__PURE__ */ u.jsx(Fm, { template: S, onAdd: h, style: y, opacity: f }, x) : null;
      }) })
    ] }, b.name)) })
  ] });
}
const Va = () => {
  var o;
  return ((o = crypto.randomUUID) == null ? void 0 : o.call(crypto)) || Math.random().toString(36).slice(2);
}, oc = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, rc = (o, h) => ["wohnhaus", "gebaude"].includes(o) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(o) ? "display" : h, cc = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, dc = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, Ss = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, P1 = (o) => o === "schichtspeicher" || o === "warmwasserspeicher";
function ep({ value: o, min: h, max: y, onCommit: d }) {
  const [f, g] = Ue.useState(String(Math.round(o)));
  Ue.useEffect(() => g(String(Math.round(o))), [o]);
  const b = () => {
    const x = Number(f);
    Number.isFinite(x) ? d(Math.max(h, Math.min(y, x))) : g(String(Math.round(o)));
  };
  return /* @__PURE__ */ u.jsx(
    "input",
    {
      type: "number",
      min: h,
      max: y,
      value: f,
      onChange: (x) => g(x.target.value),
      onBlur: b,
      onKeyDown: (x) => {
        x.key === "Enter" && x.currentTarget.blur();
      }
    }
  );
}
function ex({ plant: o, states: h, onSave: y, onClose: d, forceSave: f = !1 }) {
  var Zi, Qi, Mt, Xi, Zn, Qn, xa, Ki, Xn, Ji, Wi;
  const [g, b] = Ce.useState(() => structuredClone(o)), [x, S] = Ce.useState(null), [R, C] = Ce.useState(null), [w, L] = Ce.useState(null), [Z, ge] = Ce.useState(!1), [xe, P] = Ce.useState([]), [fe, ye] = Ce.useState(!1), [Le, qe] = Ce.useState(!1), [Ke, Ae] = Ce.useState(null), [ue, oe] = Ce.useState(null), [Je, ae] = Ce.useState("all"), [Me, We] = Ce.useState(""), [Pe, lt] = Ce.useState(!1), [ke, Q] = Ce.useState(!1), [ne, W] = Ce.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [Te, ve] = Ce.useState(!0), [At, _e] = Ce.useState(!0), [Jt, j] = Ce.useState(!1), [B, ee] = Ce.useState(!1), te = Ce.useMemo(() => Object.entries(h || {}).filter(([c]) => c.startsWith("sensor.") || c.startsWith("binary_sensor.") || c.startsWith("switch.") || c.startsWith("number.")).slice(0, 2e3), [h]), be = Ce.useMemo(() => Vl.filter((c) => (Je === "all" || rc(c.id, c.kind) === Je) && c.label.toLowerCase().includes(Me.toLowerCase())), [Je, Me]), D = g.devices.find((c) => c.id === x), ie = g.lines.find((c) => c.id === R), J = (g.freeLines || []).find((c) => c.id === w), $ = (c) => {
    b((m) => c(m)), lt(!0);
  }, z = (c) => {
    x && $((m) => ({ ...m, devices: m.devices.map((E) => E.id === x ? { ...E, ...c } : E) }));
  }, A = (c) => {
    R && $((m) => ({ ...m, lines: m.lines.map((E) => E.id === R ? { ...E, ...c } : E) }));
  }, V = (c) => {
    w && $((m) => ({ ...m, freeLines: (m.freeLines || []).map((E) => E.id === w ? { ...E, ...c } : E) }));
  }, K = (c) => $((m) => {
    var E, G, re;
    return { ...m, sidebar: { width: ((E = m.sidebar) == null ? void 0 : E.width) || 205, widgets: ((G = m.sidebar) == null ? void 0 : G.widgets) || [], showAuto: ((re = m.sidebar) == null ? void 0 : re.showAuto) ?? !0, ...c } };
  }), Y = (c, m) => {
    var E;
    return K({ widgets: (((E = g.sidebar) == null ? void 0 : E.widgets) || []).map((G) => G.id === c ? { ...G, ...m } : G) });
  }, q = async (c, m) => {
    if (!(!D || D.type !== "wohnhaus")) {
      if (!m.type.startsWith("image/")) {
        W("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const E = URL.createObjectURL(m), G = new Image();
        try {
          G.src = E, await G.decode();
        } finally {
          URL.revokeObjectURL(E);
        }
        const re = Math.min(1, 1600 / Math.max(G.naturalWidth, G.naturalHeight)), ze = document.createElement("canvas");
        ze.width = Math.round(G.naturalWidth * re), ze.height = Math.round(G.naturalHeight * re);
        const nt = ze.getContext("2d");
        if (!nt) throw Error("Canvas nicht verfügbar");
        nt.drawImage(G, 0, 0, ze.width, ze.height);
        const xt = ze.toDataURL("image/jpeg", 0.84);
        if (xt.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        z({ houseImages: { ...D.houseImages, [c]: xt } }), W((c === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (E) {
        W("Bild konnte nicht geladen werden: " + (E instanceof Error ? E.message : "Dateifehler"));
      }
    }
  }, de = (c, m) => {
    if (!D) return;
    const E = D.ports.map((G) => G.id === c ? { ...G, ...m } : G);
    z({ ports: E });
  }, Re = (c, m) => {
    D && z({ temperatures: D.temperatures.map((E) => E.id === c ? { ...E, ...m } : E) });
  }, dt = (c) => {
    const m = g.devices.length, E = g.devices.find((ze) => ze.id === x && ze.type === "gebaude"), G = c !== "gebaude" && c !== "wohnhaus" ? E : void 0, re = rp(c, G ? G.x + 70 : 55 + m % 5 * 170, G ? G.y + 95 : 65 + Math.floor(m / 5) % 3 * 160);
    G && (re.parentId = G.id), $((ze) => ({ ...ze, devices: [...ze.devices, re] })), S(re.id), C(null), L(null), ye(!1), _e(!0), W("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, El = (c, m) => {
    if (!ue) {
      oe({ device: c, port: m }), W("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const E = I1(g, ue.device, ue.port, c, m);
      $((G) => ({ ...G, lines: [...G.lines, E] })), C(E.id), L(null), S(null), ye(!1), W("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (E) {
      W(E instanceof Error ? E.message : "Verbindung nicht möglich");
    }
    oe(null);
  }, mt = async () => {
    Q(!0);
    try {
      await y(Yi(g)), lt(!1), d();
    } catch (c) {
      W("Speichern fehlgeschlagen: " + (c instanceof Error ? c.message : "Bitte erneut versuchen"));
    } finally {
      Q(!1);
    }
  }, Et = () => {
    D ? ($((c) => ({ ...c, lines: c.lines.filter((m) => m.fromId !== D.id && m.toId !== D.id), devices: c.devices.filter((m) => m.id !== D.id).map((m) => m.parentId === D.id ? { ...m, parentId: void 0 } : m) })), S(null)) : ie ? ($((c) => ({ ...c, lines: c.lines.filter((m) => m.id !== ie.id) })), C(null)) : J && ($((c) => ({ ...c, freeLines: (c.freeLines || []).filter((m) => m.id !== J.id) })), L(null));
  }, Hn = () => {
    const c = new Blob([JSON.stringify(g, null, 2)], { type: "application/json" }), m = URL.createObjectURL(c), E = document.createElement("a");
    E.href = m, E.download = "energy-studio-anlage.json", E.click(), setTimeout(() => URL.revokeObjectURL(m), 2e3);
  }, qa = async (c) => {
    var E;
    const m = (E = c.currentTarget.files) == null ? void 0 : E[0];
    if (m) {
      try {
        const G = Yi(JSON.parse(await m.text()));
        b(G), lt(!0), S(null), C(null), oe(null), W("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (G) {
        W(G instanceof Error ? G.message : "Ungültige JSON-Datei");
      }
      c.currentTarget.value = "";
    }
  }, Yl = (c, m) => {
    ie && A({ sensors: ie.sensors.map((E) => E.id === c ? { ...E, ...m } : E) });
  }, qi = () => {
    var m;
    if (!D) return;
    const c = ((m = Vl.find((E) => E.id === D.type)) == null ? void 0 : m.kind) === "electric" ? "electric" : "thermal";
    z({ ports: [...D.ports, { id: Va(), label: "Neuer Anschluss", medium: c, role: "neutral", side: "right", height: 50, x: 50, y: 50 }] });
  }, dl = (c) => {
    D && (z({ ports: D.ports.filter((m) => m.id !== c) }), $((m) => ({ ...m, lines: m.lines.filter((E) => !(E.fromId === D.id && E.fromPort === c) && !(E.toId === D.id && E.toPort === c)) })));
  }, Rn = (c, m, E, G) => {
    try {
      const re = I1(g, c, m, E, G);
      $((ze) => ({ ...ze, lines: [...ze.lines, re] })), C(re.id), S(null), oe(null), _e(!0), W("Verbindung erstellt");
    } catch (re) {
      W(re instanceof Error ? re.message : "Verbindung nicht möglich");
    }
  }, Bn = (c) => {
    ge(!1), P([]), C(c), L(null), S(null), ye(!1), _e(!0);
  }, Ts = (c) => {
    ge(!1), P([]), L(c), C(null), S(null), ye(!1), _e(!0);
  }, Gn = (c) => {
    if (c.length < 2) return;
    const m = c.slice(0, 40).map((G) => ({ x: Math.round(G.x), y: Math.round(G.y) })), E = { id: Va(), name: "Neonleitung", color: "#6ad9ff", width: 3, glow: !0, points: m };
    $((G) => ({ ...G, freeLines: [...G.freeLines || [], E] })), L(E.id), C(null), S(null), ge(!1), P([]), _e(!0), W("Neonleitung direkt im Hausbild gezeichnet. Farbe und Stärke rechts einstellen. Danach Speichern.");
  }, Vn = () => {
    if (xe.length < 2) {
      W("Mindestens zwei Stellen im Bild anklicken oder mit gedrückter Maus eine Linie zeichnen.");
      return;
    }
    Gn(xe);
  }, Yn = () => {
    ge(!0), P([]), S(null), C(null), L(null), oe(null), ye(!1), W("ZEICHNEN: Auf das Hausbild klicken für Eckpunkte oder mit gedrückter Maustaste eine Linie frei ziehen. Anschließend „Fertig“.");
  }, qn = (c) => {
    ge(!1), P([]), S(c), C(null), L(null), ye(!1), _e(!0);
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
      /* @__PURE__ */ u.jsx("button", { title: "Komponenten", onClick: () => ve((c) => !c), type: "button", children: "＋" }),
      /* @__PURE__ */ u.jsx("button", { type: "button", className: Le ? "studio-active" : "", onClick: () => qe((c) => !c), title: "Alle 3D-Komponentengrafiken ansehen", children: "▦ Grafikübersicht" }),
      /* @__PURE__ */ u.jsx("button", { title: "Eigenschaften", onClick: () => _e((c) => !c), type: "button", children: "⚙" }),
      /* @__PURE__ */ u.jsx("button", { title: "Sidebar bearbeiten", className: fe ? "studio-active" : "", onClick: () => {
        ye(!0), S(null), C(null), L(null), _e(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ u.jsx("button", { title: "Im Hausbild frei zeichnen", className: Z ? "studio-active" : "", onClick: Z ? () => {
        ge(!1), P([]), W("Zeichnen abgebrochen.");
      } : Yn, type: "button", children: Z ? "✕ Zeichnen abbrechen" : "✎ Leitung zeichnen" }),
      Z && /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-save", onClick: Vn, disabled: xe.length < 2, children: "✓ Leitung fertig" }),
      Z && xe.length > 0 && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => P((c) => c.slice(0, -1)), children: "↶ Letzter Punkt" }),
      /* @__PURE__ */ u.jsx("button", { title: "Anlage als JSON sichern", onClick: Hn, type: "button", children: "↓" }),
      /* @__PURE__ */ u.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ u.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (c) => {
          qa(c);
        } })
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (b({ schema: 2, name: g.name, devices: [], lines: [] }), lt(!0), S(null), C(null), oe(null), W("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-save", type: "button", onClick: mt, disabled: !Pe && !f || ke, children: ke ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-close", type: "button", onClick: d, children: "Schließen" })
    ] }),
    Le ? /* @__PURE__ */ u.jsx(Pm, { onClose: () => qe(!1), onAdd: (c) => {
      dt(c), qe(!1);
    } }) : /* @__PURE__ */ u.jsxs("div", { className: "studio-panels", children: [
      Te && /* @__PURE__ */ u.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ u.jsx("span", { className: "studio-palette-count", children: be.length })
        ] }),
        /* @__PURE__ */ u.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: Me, onChange: (c) => We(c.target.value) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-category-nav", children: Object.entries(oc).map(([c, m]) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: Je === c ? "active" : "", onClick: () => ae(c), children: [
          c === "all" ? "▦" : cc[c],
          " ",
          /* @__PURE__ */ u.jsx("span", { children: m })
        ] }, c)) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-catalog", children: (Je === "all" && !Me ? Object.keys(oc).filter((c) => c !== "all") : ["results"]).map((c) => /* @__PURE__ */ u.jsxs("section", { className: "studio-catalog-section", children: [
          c !== "results" && /* @__PURE__ */ u.jsxs("h4", { children: [
            cc[c],
            " ",
            oc[c]
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-catalog-items", children: be.filter((m) => c === "results" || rc(m.id, m.kind) === c).map((m) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => dt(m.id), children: [
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-symbol", children: cc[rc(m.id, m.kind)] }),
            /* @__PURE__ */ u.jsx("span", { children: m.label }),
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, m.id)) })
        ] }, c)) })
      ] }),
      /* @__PURE__ */ u.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ u.jsx("strong", { children: g.name }),
          /* @__PURE__ */ u.jsx("span", { children: Z ? "Zeichnen: klicken = Eckpunkt · Maus ziehen = Freihand" : ue ? "● Zielanschluss wählen" : "Objekte · Neonleitungen · Sensoren ziehen" }),
          ue && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            oe(null), W("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ u.jsx(
          dp,
          {
            plant: g,
            states: h,
            editing: !0,
            selectedDevice: x,
            selectedLine: R,
            selectedFreeLine: w,
            drawing: Z,
            drawingPoints: xe,
            onDrawPoint: (c) => P((m) => m.length < 40 ? [...m, c] : m),
            onDrawStroke: (c) => Gn(c),
            onPickFreeLine: Ts,
            onMoveFreePoint: (c, m, E) => $((G) => ({ ...G, freeLines: (G.freeLines || []).map((re) => re.id === c ? { ...re, points: re.points.map((ze, nt) => nt === m ? E : ze) } : re) })),
            onPickHouseAddon: (c, m) => {
              S(c), Ae(m), ye(!1), _e(!0);
            },
            onMoveHouseAddon: (c, m, E, G) => $((re) => ({ ...re, devices: re.devices.map((ze) => ze.id === c ? { ...ze, houseAddons: (ze.houseAddons || []).map((nt) => nt.id === m ? { ...nt, x: E, y: G } : nt) } : ze) })),
            onPickDevice: qn,
            onPickLine: Bn,
            onPickPort: El,
            onConnectPorts: Rn,
            portEditing: B && !!x,
            onMovePort: (c, m, E, G) => $((re) => ({ ...re, devices: re.devices.map((ze) => ze.id === c ? { ...ze, ports: ze.ports.map((nt) => nt.id === m ? { ...nt, x: E, y: G } : nt) } : ze) })),
            onAddPortAt: (c, m, E) => $((G) => ({ ...G, devices: G.devices.map((re) => {
              var ze;
              return re.id === c ? { ...re, ports: [...re.ports, { id: Va(), label: "Bildanschluss", medium: ((ze = Vl.find((nt) => nt.id === re.type)) == null ? void 0 : ze.kind) === "electric" ? "electric" : "thermal", role: "neutral", side: "left", height: 50, x: m, y: E }] } : re;
            }) })),
            onPickLineSensor: (c, m) => {
              C(c), _e(!0);
            },
            onMoveDevice: (c, m, E) => $((G) => {
              const re = G.devices.find((xt) => xt.id === c);
              if (!re) return G;
              const ze = m - re.x, nt = E - re.y;
              return { ...G, devices: G.devices.map((xt) => xt.id === c ? { ...xt, x: m, y: E } : re.type === "gebaude" && xt.parentId === c ? { ...xt, x: xt.x + ze, y: xt.y + nt } : xt) };
            }),
            onAssignParent: (c, m) => $((E) => ({ ...E, devices: E.devices.map((G) => G.id === c ? { ...G, parentId: m } : G) })),
            onResizeDevice: (c, m, E) => $((G) => ({ ...G, devices: G.devices.map((re) => re.id === c ? { ...re, width: m, height: E } : re) })),
            onMoveWaypoint: (c, m, E) => $((G) => ({ ...G, lines: G.lines.map((re) => re.id === c ? { ...re, waypoints: re.waypoints.map((ze, nt) => nt === m ? E : ze) } : re) })),
            onAddWaypoint: (c, m) => $((E) => ({ ...E, lines: E.lines.map((G) => G.id === c ? { ...G, waypoints: [...G.waypoints, m] } : G) }))
          }
        ) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-message", children: ne })
      ] }),
      At && /* @__PURE__ */ u.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ u.jsx("h3", { children: fe ? "Seitenleiste" : "Eigenschaften" }),
        fe ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form studio-sidebar-editor", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Sidebar · eigene Einstellungen pro Dashboard-Karte" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite: ",
            ((Zi = g.sidebar) == null ? void 0 : Zi.width) || 205,
            " px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((Qi = g.sidebar) == null ? void 0 : Qi.width) || 205, onChange: (c) => K({ width: Number(c.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: ((Mt = g.sidebar) == null ? void 0 : Mt.showAuto) !== !1, onChange: (c) => K({ showAuto: c.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const c = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            K({ showAuto: !1, widgets: g.devices.filter((m) => c.includes(m.type)).map((m) => ({ id: Va(), kind: "device", title: m.name, deviceId: m.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((c) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => {
            var m;
            return K({ widgets: [...((m = g.sidebar) == null ? void 0 : m.widgets) || [], { id: Va(), kind: c, title: c === "device" ? "Gerät" : c === "sensor" ? "Livewert" : c === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            c === "device" ? "Gerät" : c === "sensor" ? "Sensor" : c === "clock" ? "Uhrzeit" : "Text"
          ] }, c)) }),
          (((Xi = g.sidebar) == null ? void 0 : Xi.widgets) || []).map((c, m) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsxs("strong", { children: [
                m + 1,
                ". ",
                c.title
              ] }),
              /* @__PURE__ */ u.jsx("button", { title: "Entfernen", type: "button", onClick: () => K({ widgets: g.sidebar.widgets.filter((E) => E.id !== c.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: c.enabled !== !1, onChange: (E) => Y(c.id, { enabled: E.target.checked }) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ u.jsx("input", { value: c.title, onChange: (E) => Y(c.id, { title: E.target.value }) })
            ] }),
            c.kind === "device" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ u.jsxs("select", { value: c.deviceId || "", onChange: (E) => Y(c.id, { deviceId: E.target.value }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "Bitte auswählen" }),
                g.devices.map((E) => /* @__PURE__ */ u.jsx("option", { value: E.id, children: E.name }, E.id))
              ] })
            ] }),
            c.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: c.entityId || "", onChange: (E) => Y(c.id, { entityId: E.target.value }) })
            ] }),
            c.kind === "text" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ u.jsx("textarea", { rows: 3, value: c.text || "", maxLength: 400, onChange: (E) => Y(c.id, { text: E.target.value }) })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: m === 0, onClick: () => {
                const E = [...g.sidebar.widgets];
                [E[m - 1], E[m]] = [E[m], E[m - 1]], K({ widgets: E });
              }, children: "↑" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: m === g.sidebar.widgets.length - 1, onClick: () => {
                const E = [...g.sidebar.widgets];
                [E[m], E[m + 1]] = [E[m + 1], E[m]], K({ widgets: E });
              }, children: "↓" })
            ] })
          ] }, c.id))
        ] }) : D ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: (Zn = Vl.find((c) => c.id === D.type)) == null ? void 0 : Zn.label }),
          D.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ u.jsxs("select", { value: D.parentId || "", onChange: (c) => z({ parentId: c.target.value || void 0 }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "", children: "Ohne Gruppe" }),
              g.devices.filter((c) => c.type === "gebaude").map((c) => /* @__PURE__ */ u.jsx("option", { value: c.id, children: c.name }, c.id))
            ] })
          ] }),
          D.type === "gebaude" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              g.devices.filter((c) => c.parentId === D.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => ve(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          D.type === "wohnhaus" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "⌂ Tag- und Nachtansicht" }),
            /* @__PURE__ */ u.jsx("small", { children: "Deine Hausbilder bleiben privat in der Anlagenkonfiguration und werden nicht im öffentlichen GitHub-Repository gespeichert. Für Synchronisation die HA-Integration verwenden." }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Helles Tagesbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (c) => {
                var E;
                const m = (E = c.currentTarget.files) == null ? void 0 : E[0];
                m && q("day", m), c.currentTarget.value = "";
              } })
            ] }),
            ((Qn = D.houseImages) == null ? void 0 : Qn.day) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ houseImages: { ...D.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (c) => {
                var E;
                const m = (E = c.currentTarget.files) == null ? void 0 : E[0];
                m && q("night", m), c.currentTarget.value = "";
              } })
            ] }),
            ((xa = D.houseImages) == null ? void 0 : xa.night) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ houseImages: { ...D.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ u.jsxs("select", { value: ((Ki = D.houseImages) == null ? void 0 : Ki.mode) || "auto", onChange: (c) => z({ houseImages: { ...D.houseImages, mode: c.target.value } }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ u.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ u.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((Xn = D.houseImages) == null ? void 0 : Xn.mode) || "auto") === "auto" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Ji = D.houseImages) == null ? void 0 : Ji.dayFrom) ?? 7, onChange: (c) => z({ houseImages: { ...D.houseImages, dayFrom: Math.min(23, Math.max(0, Number(c.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Wi = D.houseImages) == null ? void 0 : Wi.nightFrom) ?? 19, onChange: (c) => z({ houseImages: { ...D.houseImages, nightFrom: Math.min(23, Math.max(0, Number(c.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ u.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ u.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: Object.keys(dc).filter((c) => c !== "pv").map((c) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => z({ houseAddons: [...D.houseAddons || [], { id: Va(), kind: c, label: dc[c] + " " + ((D.houseAddons || []).filter((m) => m.kind === c).length + 1), x: c === "sensor" ? 45 : c === "wallbox" ? 79 : c === "klima" ? 65 : c === "grid" ? 10 : 65, y: c === "sensor" ? 48 : c === "wallbox" ? 70 : c === "klima" ? 74 : c === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              dc[c]
            ] }, c)) }),
            (D.houseAddons || []).map((c) => /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ u.jsxs("summary", { children: [
                Ke === c.id ? "◎ " : c.enabled === !1 ? "○ " : "● ",
                c.label
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: c.label, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, label: m.target.value } : E) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: c.enabled !== !1, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, enabled: m.target.checked } : E) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: c.x, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, x: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : E) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: c.y, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, y: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : E) }) })
                ] })
              ] }),
              c.kind !== "sensor" && c.kind !== "pv" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Symbolgröße ",
                c.size || 1,
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: c.size || 1, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, size: Number(m.target.value) } : E) }) })
              ] }),
              c.kind !== "sensor" && /* @__PURE__ */ u.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "Sockel"], ["frame", "Rahmen"]].map(([m, E]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: (c.visualStyle || "free") === m ? "active" : "", onClick: () => z({ houseAddons: D.houseAddons.map((G) => G.id === c.id ? { ...G, visualStyle: m } : G) }), children: E }, m)) }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Deckkraft: ",
                Math.round((c.visualOpacity ?? 1) * 100),
                " %",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((c.visualOpacity ?? 1) * 100), onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, visualOpacity: Number(m.target.value) / 100 } : E) }) })
              ] }),
              c.kind !== "sensor" && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Objektschatten" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: c.visualShadow !== !1, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, visualShadow: m.target.checked } : E) }) })
              ] }),
              c.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ u.jsx("select", { value: c.display || "value", onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, display: m.target.value } : E) }), children: Object.entries(Ss).map(([m, E]) => /* @__PURE__ */ u.jsx("option", { value: m, children: E }, m)) })
              ] }),
              c.kind === "pv" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "12", value: c.cols || 4, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, cols: Math.min(12, Math.max(1, Number(m.target.value) || 1)) } : E) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "8", value: c.rows || 2, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, rows: Math.min(8, Math.max(1, Number(m.target.value) || 1)) } : E) }) })
                ] })
              ] }),
              c.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensorgröße ",
                (c.size || 1).toFixed(1),
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: c.size || 1, onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, size: Number(m.target.value) } : E) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: c.entityId || "", onChange: (m) => z({ houseAddons: D.houseAddons.map((E) => E.id === c.id ? { ...E, entityId: m.target.value } : E) }) })
              ] }),
              /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: () => z({ houseAddons: D.houseAddons.filter((m) => m.id !== c.id) }), children: "Element entfernen" })
            ] }, c.id))
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Darstellung" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([c, m]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: (D.visualStyle || "free") === c ? "active" : "", onClick: () => z({ visualStyle: c }), children: m }, c)) }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Deckkraft: ",
            Math.round((D.visualOpacity ?? 1) * 100),
            " %",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((D.visualOpacity ?? 1) * 100), onChange: (c) => z({ visualOpacity: Number(c.target.value) / 100 }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Weicher Objektschatten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: D.visualShadow !== !1, onChange: (c) => z({ visualShadow: c.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("small", { children: "Freigestellt: nur das Objekt. Sockel: 3D-Plattform. Rahmen: dunkle Glas-Kachel. Alle Einstellungen gelten nur für dieses Objekt." }),
          /* @__PURE__ */ u.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: D.name, onChange: (c) => z({ name: c.target.value }) })
          ] }),
          D.entityId && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ u.jsx("select", { value: D.display || "value", onChange: (c) => z({ display: c.target.value }), children: Object.entries(Ss).map(([c, m]) => /* @__PURE__ */ u.jsx("option", { value: c, children: m }, c)) })
          ] }),
          D.type === "wohnhaus" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Hausgröße ",
            /* @__PURE__ */ u.jsxs("span", { children: [
              Math.round(D.width),
              " px"
            ] }),
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "300", max: "950", step: "10", value: D.width, onChange: (c) => z({ width: Number(c.target.value), height: Math.round(Number(c.target.value) * 0.68) }) })
          ] }),
          D.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensorgröße: ",
            (D.sensorScale ?? 1).toFixed(1),
            "×",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: ".3", max: "3", step: ".1", value: D.sensorScale ?? 1, onChange: (c) => z({ sensorScale: Number(c.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ u.jsx(ep, { value: D.width, min: 65, max: 950, onCommit: (c) => z({ width: c }) }, D.id + "-w")
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ u.jsx(ep, { value: D.height, min: 70, max: 650, onCommit: (c) => z({ height: c }) }, D.id + "-h")
            ] })
          ] }),
          (P1(D.type) || D.type === "wassertank") && /* @__PURE__ */ u.jsxs("label", { children: [
            D.type === "wassertank" ? "Tankvolumen (L)" : "Speichervolumen (L)",
            /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", value: D.volumeLiters || 0, onChange: (c) => z({ volumeLiters: Number(c.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(D.type) && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: D.showStatus !== !1, onChange: (c) => z({ showStatus: c.target.checked }) })
          ] }),
          D.type === "wassertank" && /* @__PURE__ */ u.jsx("small", { children: "Regenwasser-/Brauchwassertank. Der Hauptsensor kann z. B. sensor.regenwasser_fuellstand (%, L oder m³) sein." }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            D.type === "wassertank" ? "Füllstandsensor" : "Hauptsensor",
            " ",
            /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: D.entityId || "", onChange: (c) => z({ entityId: c.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", className: "studio-section-toggle" + (B ? " active" : ""), onClick: () => ee((c) => !c), children: [
            "◎ Anschlüsse (",
            D.ports.length,
            ") ",
            B ? "· Bild bearbeiten" : "⌄"
          ] }),
          B && /* @__PURE__ */ u.jsxs("div", { className: "studio-collapsible", children: [
            /* @__PURE__ */ u.jsx("small", { children: "Neuen Anschluss: im ausgewählten Bild doppelklicken. Anschlüsse verschieben: Punkt mit der Maus ziehen. Zum Verbinden Bildbearbeitung schließen und von Punkt zu Punkt ziehen." }),
            D.ports.map((c) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: c.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => dl(c.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: c.label, onChange: (m) => de(c.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ u.jsxs("select", { value: c.role, disabled: c.medium === "electric", onChange: (m) => de(c.id, { role: m.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Seite (alte Anschlüsse)",
                  /* @__PURE__ */ u.jsxs("select", { disabled: c.x !== void 0, value: c.side, onChange: (m) => de(c.id, { side: m.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "left", children: "Links" }),
                    /* @__PURE__ */ u.jsx("option", { value: "right", children: "Rechts" }),
                    /* @__PURE__ */ u.jsx("option", { value: "top", children: "Oben" }),
                    /* @__PURE__ */ u.jsx("option", { value: "bottom", children: "Unten" })
                  ] })
                ] })
              ] }),
              c.x !== void 0 && c.y !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Bild X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: c.x, onChange: (m) => de(c.id, { x: Math.min(100, Math.max(0, Number(m.target.value))) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Bild Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: c.y, onChange: (m) => de(c.id, { y: Math.min(100, Math.max(0, Number(m.target.value))) }) })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position ",
                c.height,
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: c.height, onChange: (m) => de(c.id, { height: Number(m.target.value) }) })
              ] })
            ] }, c.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: qi, children: "＋ Anschluss" })
          ] }),
          P1(D.type) && /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              D.temperatures.length,
              ")"
            ] }),
            D.temperatures.map((c) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: c.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ temperatures: D.temperatures.filter((m) => m.id !== c.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ u.jsx("input", { value: c.label, onChange: (m) => Re(c.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: c.entityId, onChange: (m) => Re(c.id, { entityId: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: c.display || "value", onChange: (m) => Re(c.id, { display: m.target.value }), children: Object.entries(Ss).map(([m, E]) => /* @__PURE__ */ u.jsx("option", { value: m, children: E }, m)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensorgröße ",
                (c.size ?? D.sensorScale ?? 1).toFixed(1),
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".3", max: "3", step: ".1", value: c.size ?? D.sensorScale ?? 1, onChange: (m) => Re(c.id, { size: Number(m.target.value) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Messhöhe ",
                c.height,
                "% (0% oben)",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: c.height, onChange: (m) => Re(c.id, { height: Number(m.target.value) }) })
              ] })
            ] }, c.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ temperatures: [...D.temperatures, { id: Va(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: Et, children: "✕ Löschen" })
        ] }) : J ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Freie Neonleitung" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: J.name, onChange: (c) => V({ name: c.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Farbe",
            /* @__PURE__ */ u.jsx("input", { type: "color", value: J.color, onChange: (c) => V({ color: c.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite ",
            J.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "20", value: J.width, onChange: (c) => V({ width: Number(c.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Neon-Leuchten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: J.glow !== !1, onChange: (c) => V({ glow: c.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("strong", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => V({ points: [...J.points, { x: Math.round(J.points.at(-1).x + 40), y: Math.round(J.points.at(-1).y + 25) }] }), children: "＋ Weiteren Punkt hinzufügen" }),
          J.points.map((c, m) => /* @__PURE__ */ u.jsx("div", { className: "studio-subpanel", children: /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              "Punkt ",
              m + 1,
              " (",
              Math.round(c.x),
              " / ",
              Math.round(c.y),
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", disabled: J.points.length <= 2, onClick: () => V({ points: J.points.filter((E, G) => G !== m) }), children: "×" })
          ] }) }, m)),
          /* @__PURE__ */ u.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: Et, children: "Leitung entfernen" })
        ] }) : ie ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            ie.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          ie.medium === "thermal" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ u.jsxs("select", { value: ie.role, onChange: (c) => A({ role: c.target.value }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Dicke der Leitung: ",
            ie.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: ie.width, onChange: (c) => A({ width: Number(c.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const c = g.devices.find((E) => E.id === ie.fromId), m = g.devices.find((E) => E.id === ie.toId);
            A({ waypoints: [...ie.waypoints, { x: (((c == null ? void 0 : c.x) || 0) + ((m == null ? void 0 : m.x) || 400)) / 2, y: (((c == null ? void 0 : c.y) || 0) + ((m == null ? void 0 : m.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          ie.waypoints.map((c, m) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              m + 1,
              ": ",
              Math.round(c.x),
              " / ",
              Math.round(c.y)
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A({ waypoints: ie.waypoints.filter((E, G) => G !== m) }), children: "×" })
          ] }, m)),
          /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "◎ Sensoren (",
              ie.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A(Gm(ie)), children: "＋ Sensor an Leitung" }),
            ie.sensors.map((c) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: c.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A({ sensors: ie.sensors.filter((m) => m.id !== c.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: c.label, onChange: (m) => Yl(c.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", value: c.entityId, placeholder: "sensor.vorlauf", onChange: (m) => Yl(c.id, { entityId: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: c.display || "value", onChange: (m) => Yl(c.id, { display: m.target.value }), children: Object.entries(Ss).map(([m, E]) => /* @__PURE__ */ u.jsx("option", { value: m, children: E }, m)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(c.position * 100),
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(c.position * 100), onChange: (m) => Yl(c.id, { position: Number(m.target.value) / 100 }) })
              ] })
            ] }, c.id))
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: Et, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ u.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ u.jsx("datalist", { id: "studio-entities", children: te.map(([c, m]) => {
          var E;
          return /* @__PURE__ */ u.jsx("option", { value: c, label: ((E = m.attributes) == null ? void 0 : E.friendly_name) || c }, c);
        }) }),
        Jt && /* @__PURE__ */ u.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ u.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ u.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => j((c) => !c), children: Jt ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const hp = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}:host{--es-bg:#151827;--es-panel:#1c2633;--es-border:#303f50}ha-card{background:linear-gradient(140deg,#171927,#141725 65%,#131825);border-color:#292f42}.es-flow-layout{border:none;background:transparent;gap:10px;overflow:visible;margin-top:3px}.es-flow-canvas{border:0;border-radius:12px;min-width:0;background:radial-gradient(ellipse at 48% 51%,#1b2133,#171827 58%,#131725)}.es-flow-canvas .es-diagram{background:transparent;border:0;min-height:320px}.es-flow-sidebar{border:1px solid #293749;border-radius:11px;background:linear-gradient(180deg,#1d2636,#151e2c);box-shadow:0 12px 30px #080f1854}.es-flow-sidebar-time,.es-flow-sidebar-text{border:1px solid #2b4154;border-radius:9px;background:#1a2939;padding:12px;margin:2px 0}.es-flow-sidebar-time{display:flex;align-items:center;gap:7px;color:#a6cad3;font-size:11px}.es-flow-sidebar-time strong{margin-left:auto;color:#f5e1ba;font-size:16px}.es-flow-sidebar-text strong{font-size:11px;color:#e3edf6}.es-flow-sidebar-text p{font-size:11px;color:#b1c3d0;white-space:pre-wrap;line-height:1.55;margin:5px 0 0}.es-studio-svg .es-studio-object-view{transition:filter .15s ease}.es-flow-canvas .es-studio-svg{max-height:620px}@container (max-width:620px){.es-flow-layout{overflow:hidden;gap:0}.es-flow-sidebar{width:100%!important;border-radius:9px 9px 0 0;max-height:270px}.es-flow-canvas .es-diagram{min-height:180px}}:host{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.es-head{padding:18px 23px 15px}.es-brand{font-size:17px;letter-spacing:.2px;font-weight:750;gap:11px}.es-status{font-size:12px}.es-page-name{font-size:12px;letter-spacing:.3px;text-transform:none;font-weight:650;color:#b8c6d5;padding:0 23px 16px}.es-storage-state{font-size:12px}.es-open-editor,.es-flow-sidebar-toggle{min-height:39px;font-size:13px;border-radius:11px;padding:9px 13px;background:#26394d;border-color:#3d566d;gap:8px}.es-open-editor:hover,.es-flow-sidebar-toggle:hover{background:#324e60;border-color:#689c9f}.es-flow-layout{gap:13px;margin:2px 14px 16px}.es-flow-sidebar{padding:17px 12px 14px;border-radius:14px;gap:11px;min-width:0}.es-flow-sidebar-head{font-size:15px;letter-spacing:-.1px}.es-flow-sidebar-subtitle,.es-flow-sidebar-empty{font-size:12px}.es-flow-sidebar-list{gap:7px;max-height:430px}.es-flow-sidebar-item{padding:10px;gap:10px;min-height:60px;border-radius:11px;background:#1e3042}.es-flow-sidebar-icon{padding:8px;border-radius:9px}.es-flow-sidebar-item-title{font-size:13px;font-weight:650;line-height:1.35}.es-flow-sidebar-item-title small{font-size:11px;margin-top:3px;color:#9eb4c6}.es-flow-sidebar-item strong{font-size:12px;max-width:95px}.es-flow-sidebar-block h4{font-size:12px}.es-flow-sidebar-addon{font-size:12px;padding:11px 5px}.es-flow-sidebar-addon b{font-size:12px}.es-flow-sidebar-bottom{font-size:10px}.es-flow-sidebar-time,.es-flow-sidebar-text{padding:14px}.es-flow-sidebar-time{font-size:13px}.es-flow-sidebar-time strong{font-size:20px}.es-flow-sidebar-text strong{font-size:13px}.es-flow-sidebar-text p{font-size:12px}.es-object-sheet{font-size:14px;font-family:inherit}.es-object-head{padding:24px}.es-object-head small{font-size:12px;letter-spacing:.8px}.es-object-head h2{font-size:24px;letter-spacing:-.35px}.es-object-head span{font-size:13px}.es-object-scroll{padding:20px 24px 36px}.es-object-scroll h3{font-size:15px;margin-top:24px}.es-object-stat{font-size:14px;padding:14px 9px}.es-object-stat strong{font-size:14px}.es-object-note{font-size:12px;line-height:1.6}.es-sensor-title h3{font-size:22px}.es-sensor-title small{font-size:12px}.es-sensor-primary span{font-size:13px}.es-sensor-primary strong{font-size:30px}.es-sensor-meta span{font-size:13px}.es-sensor-subtitle button,.es-sensor-foot,.es-sensor-note{font-size:12px}.es-mobile-row{font-size:13px}.es-hint{font-size:12px}.es-start-empty strong{font-size:18px}.es-start-empty span,.es-start-empty button{font-size:14px}.es-editor{font-family:inherit;font-size:14px}.es-editor label{font-size:13px}.es-editor input,.es-editor select{font-size:14px;min-height:42px}.es-editor small{font-size:12px}:host button:focus-visible,:host input:focus-visible,:host select:focus-visible{outline:2px solid #80d5bf;outline-offset:2px}@container (max-width:620px){.es-head{padding:15px 14px 12px}.es-brand{font-size:15px}.es-page-name{padding:0 14px 12px;font-size:12px}.es-flow-layout{margin:0 8px 10px}.es-flow-sidebar{padding:12px}.es-flow-sidebar-item{min-height:52px}}.es-flow-layout{align-items:flex-start;gap:14px}.es-flow-sidebar{align-self:flex-start;min-height:0;height:auto;max-height:min(78vh,650px);overflow-y:auto;box-shadow:0 12px 30px #04091432}.es-flow-sidebar-list{max-height:unset;overflow:visible}.es-flow-sidebar-bottom{padding-top:18px;margin-top:8px}.es-flow-canvas{align-self:stretch;min-height:unset;display:block;background:transparent}.es-flow-canvas .es-diagram{min-height:unset;display:block;padding:0 9px}.es-flow-canvas .es-studio-svg{max-height:min(73vh,740px);width:100%;height:auto;overflow:visible}.es-page-name{padding-bottom:10px}.es-hint{margin:0 16px 10px;padding:8px 11px;background:#1a253125;border-top:1px solid #29384722;border-radius:8px}@container (max-width:620px){.es-flow-layout{display:flex;flex-direction:column;align-items:stretch}.es-flow-sidebar{align-self:stretch;max-height:300px;width:100%!important}.es-flow-canvas{align-self:stretch}.es-flow-canvas .es-studio-svg{max-height:60vh}}", tx = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}.studio-editor{background:#121928}.studio-toolbar{background:#192534}.studio-editor button.studio-active{color:#c8f2e7;border-color:#528d82;background:#24453f}.studio-editor input[type=file]{font-size:10px;min-width:0;padding:7px;background:#172b38;cursor:pointer}.studio-editor input[type=color]{height:38px;cursor:pointer;padding:3px;background:#162737}.studio-editor textarea{min-width:0;width:100%;background:#121f2c;color:#e3edf6;border:1px solid #405b72;border-radius:6px;padding:8px;resize:vertical;font:inherit}.studio-image-loaded{display:flex;gap:6px;align-items:center;justify-content:space-between;font-size:10px;color:#9be0c3}.studio-image-loaded button{font-size:10px;padding:6px}.studio-house-settings{background:#172a38;border-color:#34546a}.studio-sidebar-editor .studio-subpanel{background:#1b2f3e;border:1px solid #395366}.studio-sidebar-editor .studio-subhead{justify-content:space-between}.studio-house-settings>strong{font-size:12px}.studio-house-settings>small{font-size:10px;line-height:1.6}.es-studio-svg.editing{background:radial-gradient(ellipse at center,#1d2333,#141826 75%)}.studio-canvas{background:radial-gradient(ellipse at center,#1c2030,#111522)}.studio-editor{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.45;letter-spacing:0;color:#e7edf5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.studio-toolbar{padding:15px 19px;gap:9px;background:linear-gradient(180deg,#1d2939,#172231);border-bottom:1px solid #29394a}.studio-toolbar-title strong{font-size:16px;letter-spacing:.75px;font-weight:750}.studio-toolbar-title span{font-size:12px;letter-spacing:.4px}.studio-toolbar-count{font-size:12px;color:#a6b9c9}.studio-editor button,.studio-editor .studio-import{font-size:13px;font-weight:550;padding:10px 12px;min-height:40px;border-radius:11px;border:1px solid #385063;background:linear-gradient(180deg,#293b4d,#233344);color:#e5edf5;transition:background .15s ease,border-color .15s ease,transform .15s ease}.studio-editor button:hover,.studio-editor .studio-import:hover{background:#345065;border-color:#5e8190}.studio-editor button:focus-visible,.studio-editor input:focus-visible,.studio-editor select:focus-visible,.studio-editor textarea:focus-visible{outline:2px solid #83c8c0;outline-offset:2px}.studio-editor .studio-save,.studio-editor button.studio-save{background:#477a6d;border-color:#6aab91;color:#f5fff9;font-weight:700}.studio-editor button.studio-save:hover{background:#569281}.studio-editor button.studio-close{border-color:#66515d;background:#332b39}.studio-palette{width:274px;padding:18px 14px;background:#172333}.studio-inspector{width:336px;padding:18px 17px;background:#172333}.studio-palette h3,.studio-inspector h3{font-size:17px;font-weight:725;letter-spacing:-.25px;line-height:1.4;margin-bottom:15px}.studio-palette-count{font-size:12px;padding:3px 8px}.studio-palette .studio-search{min-height:44px;font-size:14px;padding:10px 12px;border-radius:12px}.studio-category-nav{gap:7px;margin-bottom:19px}.studio-category-nav button,.studio-editor .studio-category-nav button{font-size:12px;font-weight:580;min-height:43px;padding:10px 9px;border-radius:10px;background:#203044}.studio-category-nav button.active,.studio-editor .studio-category-nav button.active{background:#23453f;border-color:#538778;color:#d9f9e9}.studio-catalog{gap:20px}.studio-catalog-section h4,.studio-inspector h4{font-size:11px;letter-spacing:.7px;font-weight:750;color:#a4b9c8}.studio-catalog-items{gap:7px}.studio-catalog-items button,.studio-editor .studio-catalog-items button{padding:12px 10px;min-height:48px;font-size:13px;font-weight:570;background:#1e3041;border:1px solid #35485a;border-radius:11px}.studio-item-symbol{font-size:20px;width:28px;color:#a5d4cb}.studio-item-add{font-size:18px}.studio-work-header{padding:13px 17px;background:#182638;gap:12px}.studio-work-header strong{font-size:15px;font-weight:700}.studio-work-header span{font-size:12px}.studio-message{padding:12px 16px;font-size:12px;line-height:1.5;min-height:44px}.studio-inspector-form{gap:13px}.studio-inspector-form>label,.studio-subpanel label,.studio-addon>label,.studio-sidebar-editor label{font-size:13px;color:#c1d0dd;gap:7px;line-height:1.4}.studio-inspector-form input,.studio-inspector-form select,.studio-inspector-form textarea,.studio-subpanel input,.studio-subpanel select,.studio-subpanel textarea{font-size:14px;min-height:43px;padding:10px 11px;background:#111e2c;border:1px solid #43576a;border-radius:10px;color:#edf4fb}.studio-inspector-form input[type=range],.studio-subpanel input[type=range]{min-height:24px;padding:0;accent-color:#79c7af}.studio-inspector-form input[type=checkbox],.studio-subpanel input[type=checkbox]{min-height:20px;width:20px;height:20px;accent-color:#79c7af}.studio-inspector-form input[type=file],.studio-subpanel input[type=file]{font-size:12px}.studio-inspector-form h4,.studio-legend h4{font-size:12px;font-weight:740;margin:16px 0 0}.studio-kind{font-size:13px;font-weight:660;background:#24374a;border:1px solid #354c5d;padding:11px 12px;border-radius:10px}.studio-columns{gap:10px}.studio-subpanel{padding:13px;gap:11px;border-radius:12px;background:#1f3042;border-color:#3b4e60}.studio-subhead strong{font-size:13px}.studio-setting-row{padding:12px 13px;border-radius:11px}.studio-accordion{padding:11px;border-radius:12px;gap:10px;background:#1d3043}.studio-accordion>summary{font-size:13px;padding:10px 6px}.studio-editor .studio-addon-actions button{font-size:12px;min-height:48px;padding:9px}.studio-house-settings>strong{font-size:14px}.studio-house-settings>small,.studio-sidebar-editor small,.studio-palette p{font-size:12px;line-height:1.6;color:#adc0cd}.studio-empty{font-size:13px;line-height:1.7}.studio-image-loaded{font-size:12px}.studio-editor .studio-subhead button{font-size:17px;min-height:32px}@media(max-width:1100px){.studio-palette{width:245px}.studio-inspector{width:300px}}@media(max-width:750px){.studio-toolbar{padding:10px}.studio-palette{position:absolute;width:min(290px,86vw);top:0;bottom:0;z-index:5}.studio-inspector{position:absolute;width:min(332px,90vw);top:0;bottom:0;z-index:5}.studio-toolbar-title strong{font-size:14px}}.studio-graphics-gallery{flex:1;min-height:0;display:flex;flex-direction:column;background:#141e2b;color:#e8f0f7}.studio-graphics-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:20px 25px;border-bottom:1px solid #2d4154;background:linear-gradient(180deg,#1d2b3c,#152131)}.studio-graphics-head small{color:#7ac4b2;letter-spacing:1.2px;font-size:11px;font-weight:700}.studio-graphics-head h2{margin:4px 0;font-size:23px;letter-spacing:-.3px}.studio-graphics-head p{margin:0;color:#a6bbc9;font-size:13px;line-height:1.5}.studio-graphics-head button{display:flex;align-items:center;gap:7px;white-space:nowrap}.studio-graphics-scroll{overflow:auto;flex:1;padding:20px 25px 35px}.studio-graphics-section{margin:0 0 25px}.studio-graphics-section h3{margin:0 0 13px;font-size:15px;font-weight:750;color:#c5d5df}.studio-graphics-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:13px}.studio-graphic-card{min-width:0;background:linear-gradient(160deg,#203247,#1b2939);border:1px solid #344d60;border-radius:15px;padding:14px;display:flex;flex-direction:column;align-items:center;gap:10px;transition:border-color .15s,background .15s}.studio-graphic-card:hover{border-color:#6baca2;background:linear-gradient(160deg,#28445a,#1c3442)}.studio-graphic-art{height:130px;width:100%;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#2c4053 2%,transparent 73%)}.studio-graphic-art svg{width:140px;height:115px;max-width:100%;overflow:visible}.studio-graphic-name{font-size:13px;text-align:center;font-weight:650;min-height:22px}.studio-editor .studio-graphic-card button{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;background:#29483f;border:1px solid #417765;color:#c8f6df;font-size:12px}.studio-editor .studio-graphic-card button:hover{background:#356655}@media(max-width:750px){.studio-graphics-head{padding:14px;flex-direction:column}.studio-graphics-scroll{padding:14px}.studio-graphics-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.studio-graphic-art{height:100px}.studio-graphic-art svg{width:115px;height:94px}}.studio-presentation{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.studio-editor .studio-presentation button{font-size:11px;padding:8px 4px;line-height:1.2;min-height:43px;background:#1a2c3c;border-color:#38536a}.studio-editor .studio-presentation button.active{background:#315c54;border-color:#7bccb6;color:#e5fff2}.studio-gallery-appearance{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:13px 25px;background:#1a2938;border-bottom:1px solid #344757}.studio-gallery-appearance>span{font-size:12px;font-weight:650;color:#c2d6e0}.studio-gallery-choices{display:flex;gap:6px;flex-wrap:wrap}.studio-editor .studio-gallery-choices button{font-size:11px;min-height:33px;padding:7px 10px}.studio-editor .studio-gallery-choices button.active{background:#356158;color:#e1fff5;border-color:#76c0b5}.studio-gallery-appearance label{display:flex;align-items:center;gap:7px;margin-left:auto;font-size:12px}.studio-gallery-appearance input[type=range]{width:130px;accent-color:#79d9be}';
function hc(o) {
  return "energy-studio-project-v2:" + (o.project_id || "main");
}
function lx(o) {
  try {
    if (o.plant) {
      const h = Rm(o.plant);
      return h.devices.length === 7 && h.pipes.length === 5 && h.devices.every((d) => {
        var g;
        const f = op.devices.find((b) => b.id === d.id);
        return f && f.type === d.type && f.name === d.name && f.x === d.x && f.y === d.y && !((g = d.bindings) != null && g.primary);
      }) ? structuredClone(fc) : Vm(h);
    }
  } catch {
  }
  return structuredClone(fc);
}
function tp(o) {
  try {
    const h = localStorage.getItem(hc(o));
    if (h) {
      const y = Yi(JSON.parse(h));
      return y.devices.length === 7 && y.lines.length === 5 && y.devices.every((f) => {
        const g = op.devices.find((b) => b.id === f.id);
        return g && g.name === f.name && g.x === f.x && g.y === f.y && !f.entityId && !f.parentId && f.temperatures.every((b) => !b.entityId);
      }) ? structuredClone(fc) : y;
    }
  } catch (h) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", h);
  }
  return lx(o);
}
function lp(o, h) {
  var d, f;
  if (!h) return "–";
  const y = (d = o == null ? void 0 : o.states) == null ? void 0 : d[h];
  return !y || ["unknown", "unavailable"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
}
function ax({ config: o, hass: h }) {
  var Je;
  const [y, d] = Ue.useState(null), [f, g] = Ue.useState(null), b = Ue.useRef(null), [x, S] = Ue.useState(() => tp(o)), [R, C] = Ue.useState(!1), [w, L] = Ue.useState(!0), [Z, ge] = Ue.useState(""), [xe, P] = Ue.useState("loading"), [fe, ye] = Ue.useState(!1), Le = Ue.useRef(0), qe = Ue.useRef(null), Ke = o.project_id || "main";
  Ue.useEffect(() => {
    let ae = !0;
    const Me = tp(o);
    S(Me), P("loading"), ye(!1), Le.current = 0;
    const We = h == null ? void 0 : h.callWS;
    if (!We) {
      P("local");
      return;
    }
    return We({ type: "energy_studio/get_plant", project_id: Ke }).then((Pe) => {
      ae && (Le.current = Pe.revision, Pe.plant && S(Yi(Pe.plant)), ye(!Pe.plant && Me.devices.length > 0), P("connected"), !Pe.plant && Me.devices.length > 0 ? ge("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : ge(""));
    }).catch(() => {
      ae && (P("local"), ge("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      ae = !1;
    };
  }, [Ke, h == null ? void 0 : h.callWS]), Ue.useEffect(() => {
    const ae = qe.current;
    ae && (R && !ae.open && ae.showModal(), !R && ae.open && ae.close());
  }, [R]), Ue.useEffect(() => {
    const ae = b.current;
    ae && (f && !ae.open && ae.showModal(), !f && ae.open && ae.close());
  }, [f]);
  const Ae = x, ue = async (ae) => {
    const Me = Yi(ae), We = h == null ? void 0 : h.callWS;
    if (We && xe === "connected") {
      const Pe = await We({
        type: "energy_studio/save_plant",
        project_id: Ke,
        plant: Me,
        revision: Le.current
      });
      Le.current = Pe.revision, S(Me), ye(!1);
      try {
        localStorage.setItem(hc(o), JSON.stringify(Me));
      } catch {
      }
      ge("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(hc(o), JSON.stringify(Me)), S(Me), ge("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, oe = ((Je = h == null ? void 0 : h.user) == null ? void 0 : Je.is_admin) !== !1;
  return Ue.createElement("ha-card", null, /* @__PURE__ */ u.jsxs("div", { className: "es-wrap", children: [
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
        x.devices.length > 0 && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => L((ae) => !ae), title: w ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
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
      /* @__PURE__ */ u.jsx("span", { className: "es-storage-state es-storage-" + xe, children: xe === "connected" ? "● HA verbunden" : xe === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    x.devices.length === 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ u.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ u.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => C(!0), children: "Anlage erstellen" })
    ] }),
    x.devices.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-layout", children: [
      w && /* @__PURE__ */ u.jsx(Wm, { plant: x, states: h == null ? void 0 : h.states, onSelect: g, onSensor: d, onClose: () => L(!1) }),
      /* @__PURE__ */ u.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ u.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ u.jsx(dp, { plant: Ae, states: h == null ? void 0 : h.states, hass: h, onOpenSensor: d, onOpenDevice: g }) }) })
    ] }),
    x.devices.length > 0 && /* @__PURE__ */ u.jsx("div", { className: "es-mobile", children: x.devices.map((ae) => /* @__PURE__ */ u.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ u.jsx("span", { children: ae.name }),
      /* @__PURE__ */ u.jsx("small", { children: ae.entityId ? lp(h, ae.entityId) : ae.temperatures.find((Me) => Me.entityId) ? lp(h, ae.temperatures.find((Me) => Me.entityId).entityId) : "–" })
    ] }, ae.id)) }),
    Z && /* @__PURE__ */ u.jsx("div", { className: "es-hint", children: Z }),
    /* @__PURE__ */ u.jsx("dialog", { ref: b, className: "es-object-dialog", onClose: () => g(null), onClick: (ae) => {
      ae.target === ae.currentTarget && g(null);
    }, children: f && x.devices.find((ae) => ae.id === f) && /* @__PURE__ */ u.jsx(
      Qm,
      {
        plant: x,
        device: x.devices.find((ae) => ae.id === f),
        hass: h,
        onClose: () => g(null),
        onSensor: (ae) => {
          g(null), d(ae);
        }
      }
    ) }),
    y && /* @__PURE__ */ u.jsx(Nm, { sensor: y, hass: h, onClose: () => d(null) }),
    /* @__PURE__ */ u.jsx("dialog", { ref: qe, className: "es-modal-dialog", onClose: () => C(!1), children: R && /* @__PURE__ */ u.jsx(ex, { plant: x, states: h == null ? void 0 : h.states, forceSave: fe, onSave: ue, onClose: () => C(!1) }, Ke) })
  ] }));
}
class nx extends HTMLElement {
  constructor() {
    super();
    Ln(this, "root");
    Ln(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    Ln(this, "homeAssistant");
    Ln(this, "container");
    const y = this.attachShadow({ mode: "open" }), d = document.createElement("style");
    d.textContent = hp + `
` + tx, y.append(d), this.container = document.createElement("div"), y.append(this.container), this.root = fm.createRoot(this.container);
  }
  setConfig(y) {
    if (!y || y.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...y }, this.render();
  }
  set hass(y) {
    this.homeAssistant = y, this.render();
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
    y.textContent = hp, this.append(y);
    const d = document.createElement("div");
    d.className = "es-editor";
    const f = document.createElement("strong");
    f.textContent = "Energy Studio – Kartenoptionen", d.append(f);
    const g = (x, S, R, C) => {
      const w = document.createElement("label");
      w.textContent = x, d.append(w);
      const L = document.createElement("input");
      L.value = S, L.addEventListener("change", () => C(L.value)), d.append(L);
    };
    g("Titel", this.config.title || "Energy Studio", void 0, (x) => this.update({ title: x })), g("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (x) => this.update({ project_id: x }));
    const b = document.createElement("small");
    b.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", d.append(b), this.append(d);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", nx);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", ix);
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.9");
