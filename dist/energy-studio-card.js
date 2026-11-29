var em = Object.defineProperty;
var tm = (o, h, y) => h in o ? em(o, h, { enumerable: !0, configurable: !0, writable: !0, value: y }) : o[h] = y;
var Hi = (o, h, y) => tm(o, typeof h != "symbol" ? h + "" : h, y);
function lm(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var lc = { exports: {} }, Gn = {};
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
  if (Rp) return Gn;
  Rp = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function y(d, f, m) {
    var p = null;
    if (m !== void 0 && (p = "" + m), f.key !== void 0 && (p = "" + f.key), "key" in f) {
      m = {};
      for (var b in f)
        b !== "key" && (m[b] = f[b]);
    } else m = f;
    return f = m.ref, {
      $$typeof: o,
      type: d,
      key: p,
      ref: f !== void 0 ? f : null,
      props: m
    };
  }
  return Gn.Fragment = h, Gn.jsx = y, Gn.jsxs = y, Gn;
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
var Bp;
function im() {
  if (Bp) return ce;
  Bp = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), d = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), m = Symbol.for("react.consumer"), p = Symbol.for("react.context"), b = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), R = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), E = Symbol.for("react.activity"), D = Symbol.for("react.view_transition"), q = Symbol.iterator;
  function pe(S) {
    return S === null || typeof S != "object" ? null : (S = q && S[q] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var be = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, P = Object.assign, de = {};
  function ve(S, B, ee) {
    this.props = S, this.context = B, this.refs = de, this.updater = ee || be;
  }
  ve.prototype.isReactComponent = {}, ve.prototype.setState = function(S, B) {
    if (typeof S != "object" && typeof S != "function" && S != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, S, B, "setState");
  }, ve.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function Le() {
  }
  Le.prototype = ve.prototype;
  function Ze(S, B, ee) {
    this.props = S, this.context = B, this.refs = de, this.updater = ee || be;
  }
  var Je = Ze.prototype = new Le();
  Je.constructor = Ze, P(Je, ve.prototype), Je.isPureReactComponent = !0;
  var Ae = Array.isArray;
  function se() {
  }
  var re = { H: null, A: null, T: null, S: null }, We = Object.prototype.hasOwnProperty;
  function ae(S, B, ee) {
    var te = ee.ref;
    return {
      $$typeof: o,
      type: S,
      key: B,
      ref: te !== void 0 ? te : null,
      props: ee
    };
  }
  function Me(S, B) {
    return ae(S.type, B, S.props);
  }
  function Ie(S) {
    return typeof S == "object" && S !== null && S.$$typeof === o;
  }
  function et(S) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(ee) {
      return B[ee];
    });
  }
  var at = /\/+/g;
  function ke(S, B) {
    return typeof S == "object" && S !== null && S.key != null ? et("" + S.key) : B.toString(36);
  }
  function Q(S) {
    switch (S.status) {
      case "fulfilled":
        return S.value;
      case "rejected":
        throw S.reason;
      default:
        switch (typeof S.status == "string" ? S.then(se, se) : (S.status = "pending", S.then(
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
  function ne(S, B, ee, te, ye) {
    var L = typeof S;
    (L === "undefined" || L === "boolean") && (S = null);
    var ue = !1;
    if (S === null) ue = !0;
    else
      switch (L) {
        case "bigint":
        case "string":
        case "number":
          ue = !0;
          break;
        case "object":
          switch (S.$$typeof) {
            case o:
            case h:
              ue = !0;
              break;
            case C:
              return ue = S._init, ne(
                ue(S._payload),
                B,
                ee,
                te,
                ye
              );
          }
      }
    if (ue)
      return ye = ye(S), ue = te === "" ? "." + ke(S, 0) : te, Ae(ye) ? (ee = "", ue != null && (ee = ue.replace(at, "$&/") + "/"), ne(ye, B, ee, "", function(z) {
        return z;
      })) : ye != null && (Ie(ye) && (ye = Me(
        ye,
        ee + (ye.key == null || S && S.key === ye.key ? "" : ("" + ye.key).replace(
          at,
          "$&/"
        ) + "/") + ue
      )), B.push(ye)), 1;
    ue = 0;
    var J = te === "" ? "." : te + ":";
    if (Ae(S))
      for (var W = 0; W < S.length; W++)
        te = S[W], L = J + ke(te, W), ue += ne(
          te,
          B,
          ee,
          L,
          ye
        );
    else if (W = pe(S), typeof W == "function")
      for (S = W.call(S), W = 0; !(te = S.next()).done; )
        te = te.value, L = J + ke(te, W++), ue += ne(
          te,
          B,
          ee,
          L,
          ye
        );
    else if (L === "object") {
      if (typeof S.then == "function")
        return ne(
          Q(S),
          B,
          ee,
          te,
          ye
        );
      throw B = String(S), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ue;
  }
  function I(S, B, ee) {
    if (S == null) return S;
    var te = [], ye = 0;
    return ne(S, te, "", "", function(L) {
      return B.call(ee, L, ye++);
    }), te;
  }
  function Te(S) {
    if (S._status === -1) {
      var B = S._result, ee = B();
      ee.then(
        function(te) {
          (S._status === 0 || S._status === -1) && (S._status = 1, S._result = te, ee.status === void 0 && (ee.status = "fulfilled", ee.value = te));
        },
        function(te) {
          (S._status === 0 || S._status === -1) && (S._status = 2, S._result = te, ee.status === void 0 && (ee.status = "rejected", ee.reason = te));
        }
      ), S._status === -1 && (S._status = 0, S._result = ee);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var je = typeof reportError == "function" ? reportError : function(S) {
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
  function At(S) {
    var B = re.T, ee = {};
    ee.types = B !== null ? B.types : null, re.T = ee;
    try {
      var te = S(), ye = re.S;
      ye !== null && ye(ee, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(se, je);
    } catch (L) {
      je(L);
    } finally {
      B !== null && ee.types !== null && (B.types = ee.types), re.T = B;
    }
  }
  function _e(S) {
    var B = re.T;
    if (B !== null) {
      var ee = B.types;
      ee === null ? B.types = [S] : ee.indexOf(S) === -1 && ee.push(S);
    } else At(_e.bind(null, S));
  }
  var Jt = {
    map: I,
    forEach: function(S, B, ee) {
      I(
        S,
        function() {
          B.apply(this, arguments);
        },
        ee
      );
    },
    count: function(S) {
      var B = 0;
      return I(S, function() {
        B++;
      }), B;
    },
    toArray: function(S) {
      return I(S, function(B) {
        return B;
      }) || [];
    },
    only: function(S) {
      if (!Ie(S))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return S;
    }
  };
  return ce.Activity = E, ce.Children = Jt, ce.Component = ve, ce.Fragment = y, ce.Profiler = f, ce.PureComponent = Ze, ce.StrictMode = d, ce.Suspense = w, ce.ViewTransition = D, ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = re, ce.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(S) {
      return re.H.useMemoCache(S);
    }
  }, ce.addTransitionType = _e, ce.cache = function(S) {
    return function() {
      return S.apply(null, arguments);
    };
  }, ce.cacheSignal = function() {
    return null;
  }, ce.cloneElement = function(S, B, ee) {
    if (S == null)
      throw Error(
        "The argument must be a React element, but you passed " + S + "."
      );
    var te = P({}, S.props), ye = S.key;
    if (B != null)
      for (L in B.key !== void 0 && (ye = "" + B.key), B)
        !We.call(B, L) || L === "key" || L === "__self" || L === "__source" || L === "ref" && B.ref === void 0 || (te[L] = B[L]);
    var L = arguments.length - 2;
    if (L === 1) te.children = ee;
    else if (1 < L) {
      for (var ue = Array(L), J = 0; J < L; J++)
        ue[J] = arguments[J + 2];
      te.children = ue;
    }
    return ae(S.type, ye, te);
  }, ce.createContext = function(S) {
    return S = {
      $$typeof: p,
      _currentValue: S,
      _currentValue2: S,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, S.Provider = S, S.Consumer = {
      $$typeof: m,
      _context: S
    }, S;
  }, ce.createElement = function(S, B, ee) {
    var te, ye = {}, L = null;
    if (B != null)
      for (te in B.key !== void 0 && (L = "" + B.key), B)
        We.call(B, te) && te !== "key" && te !== "__self" && te !== "__source" && (ye[te] = B[te]);
    var ue = arguments.length - 2;
    if (ue === 1) ye.children = ee;
    else if (1 < ue) {
      for (var J = Array(ue), W = 0; W < ue; W++)
        J[W] = arguments[W + 2];
      ye.children = J;
    }
    if (S && S.defaultProps)
      for (te in ue = S.defaultProps, ue)
        ye[te] === void 0 && (ye[te] = ue[te]);
    return ae(S, L, ye);
  }, ce.createRef = function() {
    return { current: null };
  }, ce.forwardRef = function(S) {
    return { $$typeof: b, render: S };
  }, ce.isValidElement = Ie, ce.lazy = function(S) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: S },
      _init: Te
    };
  }, ce.memo = function(S, B) {
    return {
      $$typeof: R,
      type: S,
      compare: B === void 0 ? null : B
    };
  }, ce.startTransition = At, ce.unstable_useCacheRefresh = function() {
    return re.H.useCacheRefresh();
  }, ce.use = function(S) {
    return re.H.use(S);
  }, ce.useActionState = function(S, B, ee) {
    return re.H.useActionState(S, B, ee);
  }, ce.useCallback = function(S, B) {
    return re.H.useCallback(S, B);
  }, ce.useContext = function(S) {
    return re.H.useContext(S);
  }, ce.useDebugValue = function() {
  }, ce.useDeferredValue = function(S, B) {
    return re.H.useDeferredValue(S, B);
  }, ce.useEffect = function(S, B) {
    return re.H.useEffect(S, B);
  }, ce.useEffectEvent = function(S) {
    return re.H.useEffectEvent(S);
  }, ce.useId = function() {
    return re.H.useId();
  }, ce.useImperativeHandle = function(S, B, ee) {
    return re.H.useImperativeHandle(S, B, ee);
  }, ce.useInsertionEffect = function(S, B) {
    return re.H.useInsertionEffect(S, B);
  }, ce.useLayoutEffect = function(S, B) {
    return re.H.useLayoutEffect(S, B);
  }, ce.useMemo = function(S, B) {
    return re.H.useMemo(S, B);
  }, ce.useOptimistic = function(S, B) {
    return re.H.useOptimistic(S, B);
  }, ce.useReducer = function(S, B, ee) {
    return re.H.useReducer(S, B, ee);
  }, ce.useRef = function(S) {
    return re.H.useRef(S);
  }, ce.useState = function(S) {
    return re.H.useState(S);
  }, ce.useSyncExternalStore = function(S, B, ee) {
    return re.H.useSyncExternalStore(
      S,
      B,
      ee
    );
  }, ce.useTransition = function() {
    return re.H.useTransition();
  }, ce.version = "19.3.1", ce;
}
var Gp;
function pc() {
  return Gp || (Gp = 1, ac.exports = im()), ac.exports;
}
var Yp;
function nm() {
  return Yp || (Yp = 1, lc.exports = am()), lc.exports;
}
var u = nm(), Ce = pc();
const He = /* @__PURE__ */ lm(Ce);
var ic = { exports: {} }, Yn = {}, nc = { exports: {} }, uc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Vp;
function um() {
  return Vp || (Vp = 1, (function(o) {
    function h(Q, ne) {
      var I = Q.length;
      Q.push(ne);
      e: for (; 0 < I; ) {
        var Te = I - 1 >>> 1, je = Q[Te];
        if (0 < f(je, ne))
          Q[Te] = ne, Q[I] = je, I = Te;
        else break e;
      }
    }
    function y(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function d(Q) {
      if (Q.length === 0) return null;
      var ne = Q[0], I = Q.pop();
      if (I !== ne) {
        Q[0] = I;
        e: for (var Te = 0, je = Q.length, At = je >>> 1; Te < At; ) {
          var _e = 2 * (Te + 1) - 1, Jt = Q[_e], S = _e + 1, B = Q[S];
          if (0 > f(Jt, I))
            S < je && 0 > f(B, Jt) ? (Q[Te] = B, Q[S] = I, Te = S) : (Q[Te] = Jt, Q[_e] = I, Te = _e);
          else if (S < je && 0 > f(B, I))
            Q[Te] = B, Q[S] = I, Te = S;
          else break e;
        }
      }
      return ne;
    }
    function f(Q, ne) {
      var I = Q.sortIndex - ne.sortIndex;
      return I !== 0 ? I : Q.id - ne.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      o.unstable_now = function() {
        return m.now();
      };
    } else {
      var p = Date, b = p.now();
      o.unstable_now = function() {
        return p.now() - b;
      };
    }
    var w = [], R = [], C = 1, E = null, D = 3, q = !1, pe = !1, be = !1, P = !1, de = typeof setTimeout == "function" ? setTimeout : null, ve = typeof clearTimeout == "function" ? clearTimeout : null, Le = typeof setImmediate < "u" ? setImmediate : null;
    function Ze(Q) {
      for (var ne = y(R); ne !== null; ) {
        if (ne.callback === null) d(R);
        else if (ne.startTime <= Q)
          d(R), ne.sortIndex = ne.expirationTime, h(w, ne);
        else break;
        ne = y(R);
      }
    }
    function Je(Q) {
      if (be = !1, Ze(Q), !pe)
        if (y(w) !== null)
          pe = !0, Ae || (Ae = !0, Ie());
        else {
          var ne = y(R);
          ne !== null && ke(Je, ne.startTime - Q);
        }
    }
    var Ae = !1, se = -1, re = 5, We = -1;
    function ae() {
      return P ? !0 : !(o.unstable_now() - We < re);
    }
    function Me() {
      if (P = !1, Ae) {
        var Q = o.unstable_now();
        We = Q;
        var ne = !0;
        try {
          e: {
            pe = !1, be && (be = !1, ve(se), se = -1), q = !0;
            var I = D;
            try {
              t: {
                for (Ze(Q), E = y(w); E !== null && !(E.expirationTime > Q && ae()); ) {
                  var Te = E.callback;
                  if (typeof Te == "function") {
                    E.callback = null, D = E.priorityLevel;
                    var je = Te(
                      E.expirationTime <= Q
                    );
                    if (Q = o.unstable_now(), typeof je == "function") {
                      E.callback = je, Ze(Q), ne = !0;
                      break t;
                    }
                    E === y(w) && d(w), Ze(Q);
                  } else d(w);
                  E = y(w);
                }
                if (E !== null) ne = !0;
                else {
                  var At = y(R);
                  At !== null && ke(
                    Je,
                    At.startTime - Q
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              E = null, D = I, q = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? Ie() : Ae = !1;
        }
      }
    }
    var Ie;
    if (typeof Le == "function")
      Ie = function() {
        Le(Me);
      };
    else if (typeof MessageChannel < "u") {
      var et = new MessageChannel(), at = et.port2;
      et.port1.onmessage = Me, Ie = function() {
        at.postMessage(null);
      };
    } else
      Ie = function() {
        de(Me, 0);
      };
    function ke(Q, ne) {
      se = de(function() {
        Q(o.unstable_now());
      }, ne);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, o.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : re = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return D;
    }, o.unstable_next = function(Q) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var ne = 3;
          break;
        default:
          ne = D;
      }
      var I = D;
      D = ne;
      try {
        return Q();
      } finally {
        D = I;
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
      var I = D;
      D = Q;
      try {
        return ne();
      } finally {
        D = I;
      }
    }, o.unstable_scheduleCallback = function(Q, ne, I) {
      var Te = o.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? Te + I : Te) : I = Te, Q) {
        case 1:
          var je = -1;
          break;
        case 2:
          je = 250;
          break;
        case 5:
          je = 1073741823;
          break;
        case 4:
          je = 1e4;
          break;
        default:
          je = 5e3;
      }
      return je = I + je, Q = {
        id: C++,
        callback: ne,
        priorityLevel: Q,
        startTime: I,
        expirationTime: je,
        sortIndex: -1
      }, I > Te ? (Q.sortIndex = I, h(R, Q), y(w) === null && Q === y(R) && (be ? (ve(se), se = -1) : be = !0, ke(Je, I - Te))) : (Q.sortIndex = je, h(w, Q), pe || q || (pe = !0, Ae || (Ae = !0, Ie()))), Q;
    }, o.unstable_shouldYield = ae, o.unstable_wrapCallback = function(Q) {
      var ne = D;
      return function() {
        var I = D;
        D = ne;
        try {
          return Q.apply(this, arguments);
        } finally {
          D = I;
        }
      };
    };
  })(uc)), uc;
}
var Zp;
function sm() {
  return Zp || (Zp = 1, nc.exports = um()), nc.exports;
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
var qp;
function om() {
  if (qp) return wt;
  qp = 1;
  var o = pc();
  function h(C) {
    var E = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      E += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var D = 2; D < arguments.length; D++)
        E += "&args[]=" + encodeURIComponent(arguments[D]);
    }
    return "Minified React error #" + C + "; visit " + E + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, f = Symbol.for("react.portal"), m = Symbol.for("react.recoverable"), p = Symbol.for("react.optimistic_key");
  function b(C, E, D) {
    var q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: q == null ? null : q === p ? p : "" + q,
      children: C,
      containerInfo: E,
      implementation: D
    };
  }
  var w = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function R(C, E) {
    if (C === "font") return "";
    if (typeof E == "string")
      return E === "use-credentials" ? E : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d, wt.browser = function(C) {
    return { $$typeof: m, _reason: C };
  }, wt.createPortal = function(C, E) {
    var D = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!E || E.nodeType !== 1 && E.nodeType !== 9 && E.nodeType !== 11)
      throw Error(h(299));
    return b(C, E, null, D);
  }, wt.flushSync = function(C) {
    var E = w.T, D = d.p;
    try {
      if (w.T = null, d.p = 2, C) return C();
    } finally {
      w.T = E, d.p = D, d.d.f();
    }
  }, wt.preconnect = function(C, E) {
    typeof C == "string" && (E ? (E = E.crossOrigin, E = typeof E == "string" ? E === "use-credentials" ? E : "" : void 0) : E = null, d.d.C(C, E));
  }, wt.prefetchDNS = function(C) {
    typeof C == "string" && d.d.D(C);
  }, wt.preinit = function(C, E) {
    if (typeof C == "string" && E && typeof E.as == "string") {
      var D = E.as, q = R(D, E.crossOrigin), pe = typeof E.integrity == "string" ? E.integrity : void 0, be = typeof E.fetchPriority == "string" ? E.fetchPriority : void 0;
      D === "style" ? d.d.S(
        C,
        typeof E.precedence == "string" ? E.precedence : void 0,
        {
          crossOrigin: q,
          integrity: pe,
          fetchPriority: be
        }
      ) : D === "script" && d.d.X(C, {
        crossOrigin: q,
        integrity: pe,
        fetchPriority: be,
        nonce: typeof E.nonce == "string" ? E.nonce : void 0
      });
    }
  }, wt.preinitModule = function(C, E) {
    if (typeof C == "string")
      if (typeof E == "object" && E !== null) {
        if (E.as == null || E.as === "script") {
          var D = R(
            E.as,
            E.crossOrigin
          );
          d.d.M(C, {
            crossOrigin: D,
            integrity: typeof E.integrity == "string" ? E.integrity : void 0,
            nonce: typeof E.nonce == "string" ? E.nonce : void 0,
            fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0
          });
        }
      } else E == null && d.d.M(C);
  }, wt.preload = function(C, E) {
    if (typeof C == "string" && typeof E == "object" && E !== null && typeof E.as == "string") {
      var D = E.as, q = R(D, E.crossOrigin);
      d.d.L(C, D, {
        crossOrigin: q,
        integrity: typeof E.integrity == "string" ? E.integrity : void 0,
        nonce: typeof E.nonce == "string" ? E.nonce : void 0,
        type: typeof E.type == "string" ? E.type : void 0,
        fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0,
        referrerPolicy: typeof E.referrerPolicy == "string" ? E.referrerPolicy : void 0,
        imageSrcSet: typeof E.imageSrcSet == "string" ? E.imageSrcSet : void 0,
        imageSizes: typeof E.imageSizes == "string" ? E.imageSizes : void 0,
        media: typeof E.media == "string" ? E.media : void 0
      });
    }
  }, wt.preloadModule = function(C, E) {
    if (typeof C == "string")
      if (E) {
        var D = R(E.as, E.crossOrigin);
        d.d.m(C, {
          as: typeof E.as == "string" && E.as !== "script" ? E.as : void 0,
          crossOrigin: D,
          integrity: typeof E.integrity == "string" ? E.integrity : void 0,
          nonce: typeof E.nonce == "string" ? E.nonce : void 0,
          fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0
        });
      } else d.d.m(C);
  }, wt.requestFormReset = function(C) {
    d.d.r(C);
  }, wt.unstable_batchedUpdates = function(C, E) {
    return C(E);
  }, wt.useFormState = function(C, E, D) {
    return w.H.useFormState(C, E, D);
  }, wt.useFormStatus = function() {
    return w.H.useHostTransitionStatus();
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
  if (Xp) return Yn;
  Xp = 1;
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
  function m(e) {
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
    if (m(e) !== e)
      throw Error(d(188));
  }
  function R(e) {
    var t = e.alternate;
    if (!t) {
      if (t = m(e), t === null) throw Error(d(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var i = l.return;
      if (i === null) break;
      var n = i.alternate;
      if (n === null) {
        if (a = i.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (i.child === n.child) {
        for (n = i.child; n; ) {
          if (n === l) return w(i), e;
          if (n === a) return w(i), t;
          n = n.sibling;
        }
        throw Error(d(188));
      }
      if (l.return !== a.return) l = i, a = n;
      else {
        for (var s = !1, c = i.child; c; ) {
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
        if (!s) {
          for (c = n.child; c; ) {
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
  function E(e, t, l, a, i, n) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, i, n) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && E(
        e.child,
        t,
        l,
        a,
        i,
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
  function pe(e) {
    var t = [null, null], l = D(e);
    return l === null || be(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function be(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && be(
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
  var de = null, ve = null;
  function Le(e, t, l) {
    return e === l ? !0 : e === t ? (de = e, !0) : !1;
  }
  function Ze(e, t, l) {
    return e === l ? (ve = e, !1) : e === t ? (ve !== null && (de = e), !0) : !1;
  }
  function Je(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ae(e, t, l) {
    for (var a = 0, i = e; i; i = l(i)) a++;
    i = 0;
    for (var n = t; n; n = l(n)) i++;
    for (; 0 < a - i; ) e = l(e), a--;
    for (; 0 < i - a; ) t = l(t), i--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var se = Object.assign, re = Symbol.for("react.element"), We = Symbol.for("react.transitional.element"), ae = Symbol.for("react.portal"), Me = Symbol.for("react.fragment"), Ie = Symbol.for("react.strict_mode"), et = Symbol.for("react.profiler"), at = Symbol.for("react.consumer"), ke = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), Te = Symbol.for("react.memo"), je = Symbol.for("react.lazy"), At = Symbol.for("react.activity"), _e = Symbol.for("react.legacy_hidden"), Jt = Symbol.for("react.memo_cache_sentinel"), S = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), ee = Symbol.iterator;
  function te(e) {
    return e === null || typeof e != "object" ? null : (e = ee && e[ee] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ye = Symbol.for("react.client.reference");
  function L(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ye ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Me:
        return "Fragment";
      case et:
        return "Profiler";
      case Ie:
        return "StrictMode";
      case ne:
        return "Suspense";
      case I:
        return "SuspenseList";
      case At:
        return "Activity";
      case S:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ae:
          return "Portal";
        case ke:
          return e.displayName || "Context";
        case at:
          return (e._context.displayName || "Context") + ".Consumer";
        case Q:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Te:
          return t = e.displayName || null, t !== null ? t : L(e.type) || "Memo";
        case je:
          t = e._payload, e = e._init;
          try {
            return L(e(t));
          } catch {
          }
      }
    return null;
  }
  var ue = Array.isArray, J = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, z = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, A = [], G = -1;
  function X(e) {
    return { current: e };
  }
  function Y(e) {
    0 > G || (e.current = A[G], A[G] = null, G--);
  }
  function V(e, t) {
    G++, A[G] = e.current, e.current = t;
  }
  var me = X(null), De = X(null), nt = X(null), Ml = X(null);
  function Tl(e, t) {
    switch (V(nt, t), V(De, e), V(me, null), t.nodeType) {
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
    Y(me), V(me, e);
  }
  function il() {
    Y(me), Y(De), Y(nt);
  }
  function fl(e) {
    var t = e.memoizedState;
    t !== null && (Li._currentValue = t.memoizedState, V(Ml, e)), t = me.current;
    var l = Jh(t, e.type);
    t !== l && (V(De, e), V(me, l));
  }
  function ql(e) {
    De.current === e && (Y(me), Y(De)), Ml.current === e && (Y(Ml), Li._currentValue = z);
  }
  var va, ft;
  function Et(e) {
    if (va === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        va = t && t[1] || "", ft = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + va + e + ft;
  }
  var Gi = !1;
  function Yi(e, t) {
    if (!e || Gi) return "";
    Gi = !0;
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
                } catch (K) {
                  var M = K;
                }
                Reflect.construct(e, [], H);
              } else {
                try {
                  H.call();
                } catch (K) {
                  M = K;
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
              } catch (K) {
                M = K;
              }
              (H = e()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (K) {
            if (K && M && typeof K.stack == "string")
              return [K.stack, M.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), s = n[0], c = n[1];
      if (s && c) {
        var g = s.split(`
`), N = c.split(`
`);
        for (i = a = 0; a < g.length && !g[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < N.length && !N[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === g.length || i === N.length)
          for (a = g.length - 1, i = N.length - 1; 1 <= a && 0 <= i && g[a] !== N[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (g[a] !== N[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || g[a] !== N[i]) {
                  var O = `
` + g[a].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      Gi = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Et(l) : "";
  }
  function Ms(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Et(e.type);
      case 16:
        return Et("Lazy");
      case 13:
        return e.child !== t && t !== null ? Et("Suspense Fallback") : Et("Suspense");
      case 19:
        return Et("SuspenseList");
      case 0:
      case 15:
        return Yi(e.type, !1);
      case 11:
        return Yi(e.type.render, !1);
      case 1:
        return Yi(e.type, !0);
      case 31:
        return Et("Activity");
      case 30:
        return Et("ViewTransition");
      default:
        return "";
    }
  }
  function qn(e) {
    try {
      var t = "", l = null;
      do
        t += Ms(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Ka = Object.prototype.hasOwnProperty, Vi = o.unstable_scheduleCallback, Zi = o.unstable_cancelCallback, Ts = o.unstable_shouldYield, Qn = o.unstable_requestPaint, Mt = o.unstable_now, Xn = o.unstable_getCurrentPriorityLevel, qi = o.unstable_ImmediatePriority, Qi = o.unstable_UserBlockingPriority, ja = o.unstable_NormalPriority, Kn = o.unstable_LowPriority, Xi = o.unstable_IdlePriority, Jn = o.log, Wn = o.unstable_setDisableYieldValue, Ql = null, r = null;
  function x(e) {
    if (typeof Jn == "function" && Wn(e), r && typeof r.setStrictMode == "function")
      try {
        r.setStrictMode(Ql, e);
      } catch {
      }
  }
  var j = Math.clz32 ? Math.clz32 : ge, Z = Math.log, ie = Math.LN2;
  function ge(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Z(e) / ie | 0) | 0;
  }
  var Fe = 256, xt = 262144, In = 4194304;
  function Sa(e) {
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
  function $n(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var i = 0, n = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? i = Sa(a) : (s &= c, s !== 0 ? i = Sa(s) : l || (l = c & ~e, l !== 0 && (i = Sa(l))))) : (c = a & ~n, c !== 0 ? i = Sa(c) : s !== 0 ? i = Sa(s) : l || (l = a & ~e, l !== 0 && (i = Sa(l)))), i === 0 ? 0 : t !== 0 && t !== i && (t & n) === 0 && (n = i & -i, l = t & -t, n >= l || n === 32 && (l & 4194048) !== 0) ? t : i;
  }
  function Ki(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function bc(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - j(l), i = 1 << a;
        t |= e[a], l &= ~i;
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
    var e = In;
    return In <<= 1, (In & 62914560) === 0 && (In = 4194304), e;
  }
  function Ns(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Ji(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function g1(e, t, l, a, i, n) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, g = e.expirationTimes, N = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var O = 31 - j(l), H = 1 << O;
      c[O] = 0, g[O] = -1;
      var M = N[O];
      if (M !== null)
        for (N[O] = null, O = 0; O < M.length; O++) {
          var _ = M[O];
          _ !== null && (_.lane &= -536870913);
        }
      l &= ~H;
    }
    a !== 0 && vc(e, a, 0), n !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= n & ~(s & ~t));
  }
  function vc(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - j(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function jc(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - j(l), i = 1 << a;
      i & t | e[a] & t && (e[a] |= t), l &= ~i;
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
    var e = W.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : _p(e.type));
  }
  function wc(e, t) {
    var l = W.p;
    try {
      return W.p = e, t();
    } finally {
      W.p = l;
    }
  }
  var Nl = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Nl, Lt = "__reactProps$" + Nl, Ja = "__reactContainer$" + Nl, Ec = "__reactEvents$" + Nl, m1 = "__reactListeners$" + Nl, x1 = "__reactHandles$" + Nl, Mc = "__reactResources$" + Nl, Wi = "__reactMarker$" + Nl, Fn = "__reactLoad$" + Nl;
  function Pn(e) {
    delete e[bt], delete e[Lt], delete e[m1], delete e[x1];
  }
  function za(e) {
    var t;
    if (t = e[bt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Ja] || l[bt]) {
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
  function Wa(e) {
    if (e = e[bt] || e[Ja]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Ii(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(d(33));
  }
  function Ia(e) {
    var t = e[Mc];
    return t || (t = e[Mc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ht(e) {
    e[Wi] = !0;
  }
  function Tc(e) {
    e[Fn] = void 0;
  }
  var Nc = /* @__PURE__ */ new Set(), Ac = {};
  function wa(e, t) {
    $a(e, t), $a(e + "Capture", t);
  }
  function $a(e, t) {
    for (Ac[e] = t, e = 0; e < t.length; e++)
      Nc.add(t[e]);
  }
  var b1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), kc = {}, _c = {};
  function y1(e) {
    return Ka.call(_c, e) ? !0 : Ka.call(kc, e) ? !1 : b1.test(e) ? _c[e] = !0 : (kc[e] = !0, !1);
  }
  var Oe = !1;
  function Oc() {
    var e = Oe;
    return Oe = !1, e;
  }
  function eu(e, t, l) {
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
  function tu(e, t, l) {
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
  function Al(e, t, l, a) {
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
  function v1(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, n = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(s) {
          l = "" + s, n.call(this, s);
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
  function Os(e, t, l, a, i, n, s, c) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Cs(e, Gt(e.value)) : Cs(e, Gt(t)) : l != null ? Cs(e, Gt(l)) : a != null && e.removeAttribute("value"), i == null && n != null && (e.defaultChecked = !!n), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + Gt(c) : e.removeAttribute("name");
  }
  function Dc(e, t, l, a, i, n, s, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (e.type = n), t != null || l != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        _s(e);
        return;
      }
      l = l != null ? "" + Gt(l) : "", t = t != null ? "" + Gt(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), _s(e);
  }
  function Cs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Fa(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < l.length; i++)
        t["$" + l[i]] = !0;
      for (l = 0; l < e.length; l++)
        i = t.hasOwnProperty("$" + e[l].value), e[l].selected !== i && (e[l].selected = i), i && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Gt(l), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === l) {
          e[i].selected = !0, a && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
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
        if (ue(a)) {
          if (1 < a.length) throw Error(d(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Gt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), _s(e);
  }
  function Pa(e, t) {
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
      throw Error(d(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Oe = !0);
      for (var i in t)
        a = t[i], t.hasOwnProperty(i) && l[i] !== a && (Rc(e, i, a), Oe = !0);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Rc(e, n, t[n]);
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
  function lu(e) {
    return w1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function hl() {
  }
  var Ds = null;
  function Us(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ei = null, ti = null;
  function Gc(e) {
    var t = Wa(e);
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
                var i = a[Lt] || null;
                if (!i) throw Error(d(90));
                Os(
                  a,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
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
          t = l.value, t != null && Fa(e, !!l.multiple, t, !1);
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
      if (Hs = !1, (ei !== null || ti !== null) && (ls(), ei && (t = ei, e = ti, ti = ei = null, Gc(t), e)))
        for (t = 0; t < e.length; t++) Gc(e[t]);
    }
  }
  function $i(e, t) {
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
  var kl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Rs = !1;
  if (kl)
    try {
      var Fi = {};
      Object.defineProperty(Fi, "passive", {
        get: function() {
          Rs = !0;
        }
      }), window.addEventListener("test", Fi, Fi), window.removeEventListener("test", Fi, Fi);
    } catch {
      Rs = !1;
    }
  var Xl = null, Bs = null, au = null;
  function Vc() {
    if (au) return au;
    var e, t = Bs, l = t.length, a, i = "value" in Xl ? Xl.value : Xl.textContent, n = i.length;
    for (e = 0; e < l && t[e] === i[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === i[n - a]; a++) ;
    return au = i.slice(e, 1 < a ? 1 - a : void 0);
  }
  function iu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function nu() {
    return !0;
  }
  function Zc() {
    return !1;
  }
  function kt(e) {
    function t(l, a, i, n, s) {
      this._reactName = l, this._targetInst = i, this.type = a, this.nativeEvent = n, this.target = s, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? nu : Zc, this.isPropagationStopped = Zc, this;
    }
    return se(t.prototype, {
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
    }), t;
  }
  var Kl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, uu = kt(Kl), Pi = se({}, Kl, { view: 0, detail: 0 }), E1 = kt(Pi), Gs, Ys, en, su = se({}, Pi, {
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
    getModifierState: Zs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== en && (en && e.type === "mousemove" ? (Gs = e.screenX - en.screenX, Ys = e.screenY - en.screenY) : Ys = Gs = 0, en = e), Gs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ys;
    }
  }), qc = kt(su), M1 = se({}, su, { dataTransfer: 0 }), T1 = kt(M1), N1 = se({}, Pi, { relatedTarget: 0 }), Vs = kt(N1), A1 = se({}, Kl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), k1 = kt(A1), _1 = se({}, Kl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), O1 = kt(_1), C1 = se({}, Kl, { data: 0 }), Qc = kt(C1), L1 = {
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
  function Zs() {
    return H1;
  }
  var R1 = se({}, Pi, {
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
    getModifierState: Zs,
    charCode: function(e) {
      return e.type === "keypress" ? iu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? iu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), B1 = kt(R1), G1 = se({}, su, {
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
  }), Xc = kt(G1), Y1 = se({}, Kl, { submitter: 0 }), V1 = kt(Y1), Z1 = se({}, Pi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Zs
  }), q1 = kt(Z1), Q1 = se({}, Kl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), X1 = kt(Q1), K1 = se({}, su, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), J1 = kt(K1), W1 = se({}, Kl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), I1 = kt(W1), $1 = [9, 13, 27, 32], qs = kl && "CompositionEvent" in window, tn = null;
  kl && "documentMode" in document && (tn = document.documentMode);
  var F1 = kl && "TextEvent" in window && !tn, Kc = kl && (!qs || tn && 8 < tn && 11 >= tn), Jc = " ", Wc = !1;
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
  var li = !1;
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
    if (li)
      return e === "compositionend" || !qs && Ic(e, t) ? (e = Vc(), au = Bs = Xl = null, li = !1, e) : null;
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
    ei ? ti ? ti.push(a) : ti = [a] : ei = a, t = os(t, "onChange"), 0 < t.length && (l = new uu(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var ln = null, an = null;
  function lg(e) {
    Yh(e, 0);
  }
  function ou(e) {
    var t = Ii(e);
    if (Lc(t)) return e;
  }
  function ed(e, t) {
    if (e === "change") return t;
  }
  var td = !1;
  if (kl) {
    var Qs;
    if (kl) {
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
    ln && (ln.detachEvent("onpropertychange", id), an = ln = null);
  }
  function id(e) {
    if (e.propertyName === "value" && ou(an)) {
      var t = [];
      Pc(
        t,
        an,
        e,
        Us(e)
      ), Yc(lg, t);
    }
  }
  function ag(e, t, l) {
    e === "focusin" ? (ad(), ln = t, an = l, ln.attachEvent("onpropertychange", id)) : e === "focusout" && ad();
  }
  function ig(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ou(an);
  }
  function ng(e, t) {
    if (e === "click") return ou(t);
  }
  function ug(e, t) {
    if (e === "input" || e === "change")
      return ou(t);
  }
  function sg(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : sg;
  function nn(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var i = l[a];
      if (!Ka.call(t, i) || !Yt(e[i], t[i]))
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
  function nd(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ud(e, t) {
    var l = nd(e);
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
      l = nd(l);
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
  var og = kl && "documentMode" in document && 11 >= document.documentMode, ai = null, Ws = null, un = null, Is = !1;
  function rd(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Is || ai == null || ai !== Ks(a) || (a = ai, "selectionStart" in a && Js(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), un && nn(un, a) || (un = a, a = os(Ws, "onSelect"), 0 < a.length && (t = new uu(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = ai)));
  }
  function Ea(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var ii = {
    animationend: Ea("Animation", "AnimationEnd"),
    animationiteration: Ea("Animation", "AnimationIteration"),
    animationstart: Ea("Animation", "AnimationStart"),
    transitionrun: Ea("Transition", "TransitionRun"),
    transitionstart: Ea("Transition", "TransitionStart"),
    transitioncancel: Ea("Transition", "TransitionCancel"),
    transitionend: Ea("Transition", "TransitionEnd")
  }, $s = {}, cd = {};
  kl && (cd = document.createElement("div").style, "AnimationEvent" in window || (delete ii.animationend.animation, delete ii.animationiteration.animation, delete ii.animationstart.animation), "TransitionEvent" in window || delete ii.transitionend.transition);
  function Ma(e) {
    if ($s[e]) return $s[e];
    if (!ii[e]) return e;
    var t = ii[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in cd)
        return $s[e] = t[l];
    return e;
  }
  var dd = Ma("animationend"), fd = Ma("animationiteration"), hd = Ma("animationstart"), rg = Ma("transitionrun"), cg = Ma("transitionstart"), dg = Ma("transitioncancel"), pd = Ma("transitionend"), gd = /* @__PURE__ */ new Map(), Fs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Fs.push("scrollEnd");
  function nl(e, t) {
    gd.set(e, t), wa(t, [e]);
  }
  var fg = 0;
  function _l(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = rl.identifierPrefix;
    var l = fg++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function md(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = wi;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var i = e[l[a]];
        if (i != null) {
          if (i === "none") return "none";
          t = t == null ? i : t + (" " + i);
        }
      }
    return t ?? e.default;
  }
  function Ol(e, t) {
    return e = md(e), t = md(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ru = typeof reportError == "function" ? reportError : function(e) {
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
  }, It = [], ni = 0, Ps = 0;
  function cu() {
    for (var e = ni, t = Ps = ni = 0; t < e; ) {
      var l = It[t];
      It[t++] = null;
      var a = It[t];
      It[t++] = null;
      var i = It[t];
      It[t++] = null;
      var n = It[t];
      if (It[t++] = null, a !== null && i !== null) {
        var s = a.pending;
        s === null ? i.next = i : (i.next = s.next, s.next = i), a.pending = i;
      }
      n !== 0 && xd(l, i, n);
    }
  }
  function du(e, t, l, a) {
    It[ni++] = e, It[ni++] = t, It[ni++] = l, It[ni++] = a, Ps |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function eo(e, t, l, a) {
    return du(e, t, l, a), fu(e);
  }
  function Ta(e, t) {
    return du(e, null, null, t), fu(e);
  }
  function xd(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var i = !1, n = e.return; n !== null; )
      n.childLanes |= l, a = n.alternate, a !== null && (a.childLanes |= l), n.tag === 22 && (e = n.stateNode, e === null || e._visibility & 1 || (i = !0)), e = n, n = n.return;
    return e.tag === 3 ? (n = e.stateNode, i && t !== null && (i = 31 - j(l), e = n.hiddenUpdates, a = e[i], a === null ? e[i] = [t] : a.push(t), t.lane = l | 536870912), n) : null;
  }
  function fu(e) {
    if (50 < Nn)
      throw Nn = 0, ts = null, Error(d(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ui = {};
  function hg(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Dt(e, t, l, a) {
    return new hg(e, t, l, a);
  }
  function to(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Cl(e, t) {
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
  function hu(e, t, l, a, i, n) {
    var s = 0;
    if (a = e, typeof a == "function") to(a) && (s = 1);
    else if (typeof a == "string")
      s = Y0(
        e,
        l,
        me.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case At:
          return e = Dt(31, l, t, i), e.elementType = At, e.lanes = n, e;
        case Me:
          return Na(l.children, i, n, t);
        case Ie:
          s = 8, i |= 24;
          break;
        case et:
          return e = Dt(12, l, t, i | 2), e.elementType = et, e.lanes = n, e;
        case ne:
          return e = Dt(13, l, t, i), e.elementType = ne, e.lanes = n, e;
        case I:
          return e = Dt(19, l, t, i), e.elementType = I, e.lanes = n, e;
        case _e:
        case S:
          return e = i | 32, e = Dt(30, l, t, e), e.elementType = S, e.lanes = n, e.stateNode = {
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
              case at:
                s = 9;
                break e;
              case Q:
                s = 11;
                break e;
              case Te:
                s = 14;
                break e;
              case je:
                s = 16, a = null;
                break e;
            }
          s = 29, l = Error(
            d(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Dt(s, l, t, i), t.elementType = e, t.type = a, t.lanes = n, t;
  }
  function Na(e, t, l, a) {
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
  function $t(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = vd.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: qn(t)
      }, vd.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: qn(t)
    };
  }
  var si = [], oi = 0, pu = null, sn = 0, Ft = [], Pt = 0, Jl = null, pl = 1, gl = "";
  function Ll(e, t) {
    si[oi++] = sn, si[oi++] = pu, pu = e, sn = t;
  }
  function jd(e, t, l) {
    Ft[Pt++] = pl, Ft[Pt++] = gl, Ft[Pt++] = Jl, Jl = e;
    var a = pl;
    e = gl;
    var i = 32 - j(a) - 1;
    a &= ~(1 << i), l += 1;
    var n = 32 - j(t) + i;
    if (30 < n) {
      var s = i - i % 5;
      n = (a & (1 << s) - 1).toString(32), a >>= s, i -= s, pl = 1 << 32 - j(t) + i | l << i | a, gl = n + e;
    } else
      pl = 1 << n | l << i | a, gl = e;
  }
  function gu(e) {
    e.return !== null && (Ll(e, 1), jd(e, 1, 0));
  }
  function io(e) {
    for (; e === pu; )
      pu = si[--oi], si[oi] = null, sn = si[--oi], si[oi] = null;
    for (; e === Jl; )
      Jl = Ft[--Pt], Ft[Pt] = null, gl = Ft[--Pt], Ft[Pt] = null, pl = Ft[--Pt], Ft[Pt] = null;
  }
  function Sd(e, t) {
    Ft[Pt++] = pl, Ft[Pt++] = gl, Ft[Pt++] = Jl, pl = t.id, gl = t.overflow, Jl = e;
  }
  var pt = null, Qe = null, xe = !1, Wl = null, el = !1, no = Error(d(519));
  function Il(e) {
    var t = Error(
      d(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw on($t(t, e)), no;
  }
  function zd(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[bt] = e, t[Lt] = a, l) {
      case "dialog":
        ze("cancel", t), ze("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ze("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < kn.length; l++)
          ze(kn[l], t);
        break;
      case "source":
        ze("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ze("error", t), ze("load", t);
        break;
      case "details":
        ze("toggle", t);
        break;
      case "input":
        ze("invalid", t), Dc(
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
        ze("invalid", t);
        break;
      case "textarea":
        ze("invalid", t), Hc(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Qh(t.textContent, l) ? (a.popover != null && (ze("beforetoggle", t), ze("toggle", t)), a.onScroll != null && ze("scroll", t), a.onScrollEnd != null && ze("scrollend", t), a.onClick != null && (t.onclick = hl), t = !0) : t = !1, t || Il(e, !0);
  }
  function mu(e) {
    for (pt = e.return; pt; )
      switch (pt.tag) {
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
          pt = pt.return;
      }
  }
  function ri(e) {
    if (e !== pt) return !1;
    if (!xe) return mu(e), xe = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Ur(e.type, e.memoizedProps)), l = !l), l && Qe && Il(e), mu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      Qe = cp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(317));
      Qe = cp(e);
    } else
      t === 27 ? (t = Qe, fa(e.type) ? (e = Qr, Qr = null, Qe = e) : Qe = t) : Qe = pt ? ll(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Aa() {
    Qe = pt = null, xe = !1;
  }
  function uo() {
    var e = Wl;
    return e !== null && (Rt === null ? Rt = e : Rt.push.apply(
      Rt,
      e
    ), Wl = null), e;
  }
  function on(e) {
    Wl === null ? Wl = [e] : Wl.push(e);
  }
  var so = X(null), ka = null, Dl = null;
  function $l(e, t, l) {
    V(so, t._currentValue), t._currentValue = l;
  }
  function Ul(e) {
    e._currentValue = so.current, Y(so);
  }
  function xu(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function oo(e, t, l, a) {
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var n = i.dependencies;
      if (n !== null) {
        var s = i.child;
        n = n.firstContext;
        e: for (; n !== null; ) {
          var c = n;
          n = i;
          for (var g = 0; g < t.length; g++)
            if (c.context === t[g]) {
              n.lanes |= l, c = n.alternate, c !== null && (c.lanes |= l), xu(
                n.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          n = c.next;
        }
      } else if (i.tag === 18) {
        if (s = i.return, s === null) throw Error(d(341));
        s.lanes |= l, n = s.alternate, n !== null && (n.lanes |= l), xu(s, l, e), s = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= l, s = i.alternate, s !== null && (s.lanes |= l), xu(
          i.return,
          l,
          e
        ), s = i.child, s = s !== null ? s.sibling : null) : s = i.child;
      if (s !== null) s.return = i;
      else
        for (s = i; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (i = s.sibling, i !== null) {
            i.return = s.return, s = i;
            break;
          }
          s = s.return;
        }
      i = s;
    }
  }
  function _a(e, t, l, a) {
    e = null;
    for (var i = t, n = !1; i !== null; ) {
      if (!n) {
        if ((i.flags & 524288) !== 0) n = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var s = i.alternate;
        if (s === null) throw Error(d(387));
        if (s = s.memoizedProps, s !== null) {
          var c = i.type;
          Yt(i.pendingProps.value, s.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (i === Ml.current) {
        if (s = i.alternate, s === null) throw Error(d(387));
        s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(Li) : e = [Li]);
      }
      i = i.return;
    }
    return e !== null && oo(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function bu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Yt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Oa(e) {
    ka = e, Dl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return wd(ka, e);
  }
  function yu(e, t) {
    return ka === null && Oa(e), wd(e, t);
  }
  function wd(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Dl === null) {
      if (e === null) throw Error(d(308));
      Dl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Dl = Dl.next = t;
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
  }, gg = o.unstable_scheduleCallback, mg = o.unstable_NormalPriority, ut = {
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
  function rn(e) {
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
  var cn = null;
  function xg(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var dn = null, co = 0, Ca = 0, ci = null;
  function bg(e, t) {
    if (dn === null) {
      var l = dn = [];
      co = 0, Ca = Tr(), ci = {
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
    if (--co === 0 && (cn = null, dn !== null)) {
      ci !== null && (ci.status = "fulfilled");
      var e = dn;
      dn = null, Ca = 0, ci = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function yg(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        l.push(i);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var i = 0; i < l.length; i++) (0, l[i])(t);
      },
      function(i) {
        for (a.status = "rejected", a.reason = i, i = 0; i < l.length; i++)
          (0, l[i])(void 0);
      }
    ), a;
  }
  var Td = J.S;
  J.S = function(e, t) {
    if (vh = Mt(), typeof t == "object" && t !== null && typeof t.then == "function" && bg(e, t), cn !== null)
      for (var l = Ni; l !== null; )
        Ed(l, cn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = Ni; a !== null; )
        Ed(a, l), a = a.next;
      if (Ca !== 0) {
        a = cn, a === null && (a = cn = []);
        for (var i = 0; i < l.length; i++) {
          var n = l[i];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Td !== null && Td(e, t);
  };
  var La = X(null);
  function fo() {
    var e = La.current;
    return e !== null ? e : qe.pooledCache;
  }
  function vu(e, t) {
    t === null ? V(La, La.current) : V(La, t.pool);
  }
  function Nd() {
    var e = fo();
    return e === null ? null : { parent: ut._currentValue, pool: e };
  }
  var di = Error(d(460)), ho = Error(d(474)), ju = Error(d(542)), Su = { then: function() {
  } };
  function Ad(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function kd(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(hl, hl), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Od(e), e === void 0 && !("reason" in t) ? Error(d(600)) : e;
      default:
        if (typeof t.status == "string") t.then(hl, hl);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(d(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "fulfilled", i.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var i = t;
                i.status = "rejected", i.reason = a;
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
        throw Ua = t, di;
    }
  }
  function Da(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ua = l, di) : l;
    }
  }
  var Ua = null;
  function _d() {
    if (Ua === null) throw Error(d(459));
    var e = Ua;
    return Ua = null, e;
  }
  function Od(e) {
    if (e === di || e === ju)
      throw Error(d(483));
  }
  var fi = null, fn = 0;
  function zu(e) {
    var t = fn;
    return fn += 1, fi === null && (fi = []), kd(fi, e, t);
  }
  function Fl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function wu(e, t) {
    throw t.$$typeof === re ? Error(d(525)) : (e = Object.prototype.toString.call(t), Error(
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
    function i(T, v) {
      return T = Cl(T, v), T.index = 0, T.sibling = null, T;
    }
    function n(T, v, k) {
      return T.index = k, e ? (k = T.alternate, k !== null ? (k = k.index, k < v ? (T.flags |= 2, v) : k) : (T.flags |= 134217730, v)) : (T.flags |= 1048576, v);
    }
    function s(T) {
      return e && T.alternate === null && (T.flags |= 134217730), T;
    }
    function c(T, v, k, U) {
      return v === null || v.tag !== 6 ? (v = lo(k, T.mode, U), v.return = T, v) : (v = i(v, k), v.return = T, v);
    }
    function g(T, v, k, U) {
      var $ = k.type;
      return $ === Me ? (T = O(
        T,
        v,
        k.props.children,
        U,
        k.key
      ), Fl(T, k), T) : v !== null && (v.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === je && Da($) === v.type) ? (v = i(v, k.props), Fl(v, k), v.return = T, v) : (v = hu(
        k.type,
        k.key,
        k.props,
        null,
        T.mode,
        U
      ), Fl(v, k), v.return = T, v);
    }
    function N(T, v, k, U) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== k.containerInfo || v.stateNode.implementation !== k.implementation ? (v = ao(k, T.mode, U), v.return = T, v) : (v = i(v, k.children || []), v.return = T, v);
    }
    function O(T, v, k, U, $) {
      return v === null || v.tag !== 7 ? (v = Na(
        k,
        T.mode,
        U,
        $
      ), v.return = T, v) : (v = i(v, k), v.return = T, v);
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
          case We:
            return k = hu(
              v.type,
              v.key,
              v.props,
              null,
              T.mode,
              k
            ), Fl(k, v), k.return = T, k;
          case ae:
            return v = ao(
              v,
              T.mode,
              k
            ), v.return = T, v;
          case je:
            return v = Da(v), H(T, v, k);
        }
        if (ue(v) || te(v))
          return v = Na(
            v,
            T.mode,
            k,
            null
          ), v.return = T, v;
        if (typeof v.then == "function")
          return H(T, zu(v), k);
        if (v.$$typeof === ke)
          return H(
            T,
            yu(T, v),
            k
          );
        wu(T, v);
      }
      return null;
    }
    function M(T, v, k, U) {
      var $ = v !== null ? v.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return $ !== null ? null : c(T, v, "" + k, U);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case We:
            return k.key === $ ? g(T, v, k, U) : null;
          case ae:
            return k.key === $ ? N(T, v, k, U) : null;
          case je:
            return k = Da(k), M(T, v, k, U);
        }
        if (ue(k) || te(k))
          return $ !== null ? null : O(T, v, k, U, null);
        if (typeof k.then == "function")
          return M(
            T,
            v,
            zu(k),
            U
          );
        if (k.$$typeof === ke)
          return M(
            T,
            v,
            yu(T, k),
            U
          );
        wu(T, k);
      }
      return null;
    }
    function _(T, v, k, U, $) {
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return T = T.get(k) || null, c(v, T, "" + U, $);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case We:
            return T = T.get(
              U.key === null ? k : U.key
            ) || null, g(v, T, U, $);
          case ae:
            return T = T.get(
              U.key === null ? k : U.key
            ) || null, N(v, T, U, $);
          case je:
            return U = Da(U), _(
              T,
              v,
              k,
              U,
              $
            );
        }
        if (ue(U) || te(U))
          return T = T.get(k) || null, O(v, T, U, $, null);
        if (typeof U.then == "function")
          return _(
            T,
            v,
            k,
            zu(U),
            $
          );
        if (U.$$typeof === ke)
          return _(
            T,
            v,
            k,
            yu(v, U),
            $
          );
        wu(v, U);
      }
      return null;
    }
    function K(T, v, k, U) {
      for (var $ = null, Ee = null, le = v, oe = v = 0, rt = null; le !== null && oe < k.length; oe++) {
        le.index > oe ? (rt = le, le = null) : rt = le.sibling;
        var Ne = M(
          T,
          le,
          k[oe],
          U
        );
        if (Ne === null) {
          le === null && (le = rt);
          break;
        }
        e && le && Ne.alternate === null && t(T, le), v = n(Ne, v, oe), Ee === null ? $ = Ne : Ee.sibling = Ne, Ee = Ne, le = rt;
      }
      if (oe === k.length)
        return l(T, le), xe && Ll(T, oe), $;
      if (le === null) {
        for (; oe < k.length; oe++)
          le = H(T, k[oe], U), le !== null && (v = n(
            le,
            v,
            oe
          ), Ee === null ? $ = le : Ee.sibling = le, Ee = le);
        return xe && Ll(T, oe), $;
      }
      for (le = a(le); oe < k.length; oe++)
        rt = _(
          le,
          T,
          oe,
          k[oe],
          U
        ), rt !== null && (e && (Ne = rt.alternate, Ne !== null && le.delete(Ne.key === null ? oe : Ne.key)), v = n(
          rt,
          v,
          oe
        ), Ee === null ? $ = rt : Ee.sibling = rt, Ee = rt);
      return e && le.forEach(function(xa) {
        return t(T, xa);
      }), xe && Ll(T, oe), $;
    }
    function F(T, v, k, U) {
      if (k == null) throw Error(d(151));
      for (var $ = null, Ee = null, le = v, oe = v = 0, rt = null, Ne = k.next(); le !== null && !Ne.done; oe++, Ne = k.next()) {
        le.index > oe ? (rt = le, le = null) : rt = le.sibling;
        var xa = M(T, le, Ne.value, U);
        if (xa === null) {
          le === null && (le = rt);
          break;
        }
        e && le && xa.alternate === null && t(T, le), v = n(xa, v, oe), Ee === null ? $ = xa : Ee.sibling = xa, Ee = xa, le = rt;
      }
      if (Ne.done)
        return l(T, le), xe && Ll(T, oe), $;
      if (le === null) {
        for (; !Ne.done; oe++, Ne = k.next())
          Ne = H(T, Ne.value, U), Ne !== null && (v = n(Ne, v, oe), Ee === null ? $ = Ne : Ee.sibling = Ne, Ee = Ne);
        return xe && Ll(T, oe), $;
      }
      for (le = a(le); !Ne.done; oe++, Ne = k.next())
        Ne = _(le, T, oe, Ne.value, U), Ne !== null && (e && (rt = Ne.alternate, rt !== null && le.delete(
          rt.key === null ? oe : rt.key
        )), v = n(Ne, v, oe), Ee === null ? $ = Ne : Ee.sibling = Ne, Ee = Ne);
      return e && le.forEach(function(P0) {
        return t(T, P0);
      }), xe && Ll(T, oe), $;
    }
    function he(T, v, k, U) {
      if (typeof k == "object" && k !== null && k.type === Me && k.key === null && k.props.ref === void 0 && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case We:
            e: {
              for (var $ = k.key; v !== null; ) {
                if (v.key === $) {
                  if ($ = k.type, $ === Me) {
                    if (v.tag === 7) {
                      l(
                        T,
                        v.sibling
                      ), U = i(
                        v,
                        k.props.children
                      ), Fl(U, k), U.return = T, T = U;
                      break e;
                    }
                  } else if (v.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === je && Da($) === v.type) {
                    l(
                      T,
                      v.sibling
                    ), U = i(v, k.props), Fl(U, k), U.return = T, T = U;
                    break e;
                  }
                  l(T, v);
                  break;
                } else t(T, v);
                v = v.sibling;
              }
              k.type === Me ? (U = Na(
                k.props.children,
                T.mode,
                U,
                k.key
              ), Fl(U, k), U.return = T, T = U) : (U = hu(
                k.type,
                k.key,
                k.props,
                null,
                T.mode,
                U
              ), Fl(U, k), U.return = T, T = U);
            }
            return s(T);
          case ae:
            e: {
              for ($ = k.key; v !== null; ) {
                if (v.key === $)
                  if (v.tag === 4 && v.stateNode.containerInfo === k.containerInfo && v.stateNode.implementation === k.implementation) {
                    l(
                      T,
                      v.sibling
                    ), U = i(v, k.children || []), U.return = T, T = U;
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
          case je:
            return k = Da(k), he(
              T,
              v,
              k,
              U
            );
        }
        if (ue(k))
          return K(
            T,
            v,
            k,
            U
          );
        if (te(k)) {
          if ($ = te(k), typeof $ != "function") throw Error(d(150));
          return k = $.call(k), F(
            T,
            v,
            k,
            U
          );
        }
        if (typeof k.then == "function")
          return he(
            T,
            v,
            zu(k),
            U
          );
        if (k.$$typeof === ke)
          return he(
            T,
            v,
            yu(T, k),
            U
          );
        wu(T, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, v !== null && v.tag === 6 ? (l(T, v.sibling), U = i(v, k), U.return = T, T = U) : (l(T, v), U = lo(k, T.mode, U), U.return = T, T = U), s(T)) : l(T, v);
    }
    return function(T, v, k, U) {
      try {
        fn = 0;
        var $ = he(
          T,
          v,
          k,
          U
        );
        return fi = null, $;
      } catch (le) {
        if (le === di || le === ju) throw le;
        var Ee = Dt(29, le, null, T.mode);
        return Ee.lanes = U, Ee.return = T, Ee;
      } finally {
      }
    };
  }
  var Ha = Cd(!0), Ld = Cd(!1), Pl = !1;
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
  function ea(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ta(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ue & 2) !== 0) {
      var i = a.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), a.pending = t, t = fu(e), xd(e, null, l), t;
    }
    return du(e, a, t, l), fu(e);
  }
  function hn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, jc(e, l);
    }
  }
  function mo(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var i = null, n = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          n === null ? i = n = s : n = n.next = s, l = l.next;
        } while (l !== null);
        n === null ? i = n = t : n = n.next = t;
      } else i = n = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var xo = !1;
  function pn() {
    if (xo) {
      var e = ci;
      if (e !== null) throw e;
    }
  }
  function gn(e, t, l, a) {
    xo = !1;
    var i = e.updateQueue;
    Pl = !1;
    var n = i.firstBaseUpdate, s = i.lastBaseUpdate, c = i.shared.pending;
    if (c !== null) {
      i.shared.pending = null;
      var g = c, N = g.next;
      g.next = null, s === null ? n = N : s.next = N, s = g;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, c = O.lastBaseUpdate, c !== s && (c === null ? O.firstBaseUpdate = N : c.next = N, O.lastBaseUpdate = g));
    }
    if (n !== null) {
      var H = i.baseState;
      s = 0, O = N = g = null, c = n;
      do {
        var M = c.lane & -536870913, _ = M !== c.lane;
        if (_ ? (we & M) === M : (a & M) === M) {
          M !== 0 && M === Ca && (xo = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var K = e, F = c;
            M = t;
            var he = l;
            switch (F.tag) {
              case 1:
                if (K = F.payload, typeof K == "function") {
                  H = K.call(he, H, M);
                  break e;
                }
                H = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = F.payload, M = typeof K == "function" ? K.call(he, H, M) : K, M == null) break e;
                H = se({}, H, M);
                break e;
              case 2:
                Pl = !0;
            }
          }
          M = c.callback, M !== null && (e.flags |= 64, _ && (e.flags |= 8192), _ = i.callbacks, _ === null ? i.callbacks = [M] : _.push(M));
        } else
          _ = {
            lane: M,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, O === null ? (N = O = _, g = H) : O = O.next = _, s |= M;
        if (c = c.next, c === null) {
          if (c = i.shared.pending, c === null)
            break;
          _ = c, c = _.next, _.next = null, i.lastBaseUpdate = _, i.shared.pending = null;
        }
      } while (!0);
      O === null && (g = H), i.baseState = g, i.firstBaseUpdate = N, i.lastBaseUpdate = O, n === null && (i.shared.lanes = 0), oa |= s, e.lanes = s, e.memoizedState = H;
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
  var la = X(null), Eu = X(0);
  function Hd(e, t) {
    e = Yl, V(Eu, e), V(la, t), Yl = e | t.baseLanes;
  }
  function bo() {
    V(Eu, Yl), V(la, la.current);
  }
  function yo() {
    Yl = Eu.current, Y(la), Y(Eu);
  }
  var vt = X(null), Tt = null;
  function aa(e) {
    var t = e.alternate;
    V(jt, jt.current & 1), V(vt, e), Tt === null && (t === null || la.current !== null || t.memoizedState !== null) && (Tt = e);
  }
  function vo(e) {
    V(jt, jt.current), V(vt, e), Tt === null && (Tt = e);
  }
  function Rd(e) {
    e.tag === 22 ? (V(jt, jt.current), V(vt, e), Tt === null && (Tt = e)) : ia();
  }
  function ia() {
    V(jt, jt.current), V(vt, vt.current);
  }
  function Vt(e) {
    Y(vt), Tt === e && (Tt = null), Y(jt);
  }
  var jt = X(0);
  function mn(e, t) {
    V(vt, vt.current), V(jt, t);
  }
  function jo(e) {
    Y(jt), Y(vt), Tt === e && (Tt = null);
  }
  function Mu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Zr(l) || qr(l)))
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
  var Hl = 0, fe = null, Ve = null, st = null, Tu = !1, hi = !1, Ra = !1, Nu = 0, xn = 0, pi = null, vg = 0;
  function tt() {
    throw Error(d(321));
  }
  function So(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Yt(e[l], t[l])) return !1;
    return !0;
  }
  function zo(e, t, l, a, i, n) {
    return Hl = n, fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, J.H = e === null || e.memoizedState === null ? Sf : zf, Ra = !1, n = l(a, i), Ra = !1, hi && (n = Gd(
      t,
      l,
      a,
      i
    )), Bd(e), n;
  }
  function Bd(e) {
    J.H = Du;
    var t = Ve !== null && Ve.next !== null;
    if (Hl = 0, st = Ve = fe = null, Tu = !1, xn = 0, pi = null, t) throw Error(d(300));
    e === null || ot || (e = e.dependencies, e !== null && bu(e) && (ot = !0));
  }
  function Gd(e, t, l, a) {
    fe = e;
    var i = 0;
    do {
      if (hi && (pi = null), xn = 0, hi = !1, 25 <= i) throw Error(d(301));
      if (i += 1, st = Ve = null, e.updateQueue != null) {
        var n = e.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      J.H = Ng, n = t(l, a);
    } while (hi);
    return n;
  }
  function jg() {
    var e = J.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? bn(t) : t, e = e.useState()[0], (Ve !== null ? Ve.memoizedState : null) !== e && (fe.flags |= 1024), t;
  }
  function wo() {
    var e = Nu !== 0;
    return Nu = 0, e;
  }
  function Eo(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Mo(e) {
    if (Tu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Tu = !1;
    }
    Hl = 0, st = Ve = fe = null, hi = !1, xn = Nu = 0, pi = null;
  }
  function _t() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return st === null ? fe.memoizedState = st = e : st = st.next = e, st;
  }
  function it() {
    if (Ve === null) {
      var e = fe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ve.next;
    var t = st === null ? fe.memoizedState : st.next;
    if (t !== null)
      st = t, Ve = e;
    else {
      if (e === null)
        throw fe.alternate === null ? Error(d(467)) : Error(d(310));
      Ve = e, e = {
        memoizedState: Ve.memoizedState,
        baseState: Ve.baseState,
        baseQueue: Ve.baseQueue,
        queue: Ve.queue,
        next: null
      }, st === null ? fe.memoizedState = st = e : st = st.next = e;
    }
    return st;
  }
  function Au() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function bn(e) {
    var t = xn;
    return xn += 1, pi === null && (pi = []), e = kd(pi, e, t), t = fe, (st === null ? t.memoizedState : st.next) === null && (t = t.alternate, J.H = t === null || t.memoizedState === null ? Sf : zf), e;
  }
  function ku(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return bn(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === ke) return yt(e);
    }
    throw Error(d(438, String(e)));
  }
  function To(e) {
    var t = null, l = fe.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = fe.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Au(), fe.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Jt;
    return t.index++, l;
  }
  function Rl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function _u(e) {
    var t = it();
    return No(t, Ve, e);
  }
  function No(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(d(311));
    a.lastRenderedReducer = l;
    var i = e.baseQueue, n = a.pending;
    if (n !== null) {
      if (i !== null) {
        var s = i.next;
        i.next = n.next, n.next = s;
      }
      t.baseQueue = i = n, a.pending = null;
    }
    if (n = e.baseState, i === null) e.memoizedState = n;
    else {
      t = i.next;
      var c = s = null, g = null, N = t, O = !1;
      do {
        var H = N.lane & -536870913;
        if (H !== N.lane ? (we & H) === H : (Hl & H) === H) {
          var M = N.revertLane;
          if (M === 0)
            g !== null && (g = g.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), H === Ca && (O = !0);
          else if ((Hl & M) === M) {
            N = N.next, M === Ca && (O = !0);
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
            }, g === null ? (c = g = H, s = n) : g = g.next = H, fe.lanes |= M, oa |= M;
          H = N.action, Ra && l(n, H), n = N.hasEagerState ? N.eagerState : l(n, H);
        } else
          M = {
            lane: H,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, g === null ? (c = g = M, s = n) : g = g.next = M, fe.lanes |= H, oa |= H;
        N = N.next;
      } while (N !== null && N !== t);
      if (g === null ? s = n : g.next = c, !Yt(n, e.memoizedState) && (ot = !0, O && (l = ci, l !== null)))
        throw l;
      e.memoizedState = n, e.baseState = s, e.baseQueue = g, a.lastRenderedState = n;
    }
    return i === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Ao(e) {
    var t = it(), l = t.queue;
    if (l === null) throw Error(d(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, i = l.pending, n = t.memoizedState;
    if (i !== null) {
      l.pending = null;
      var s = i = i.next;
      do
        n = e(n, s.action), s = s.next;
      while (s !== i);
      Yt(n, t.memoizedState) || (ot = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), l.lastRenderedState = n;
    }
    return [n, a];
  }
  function Yd(e, t, l) {
    var a = fe, i = it(), n = xe;
    if (n) {
      if (l === void 0) throw Error(d(407));
      l = l();
    } else l = t();
    var s = !Yt(
      (Ve || i).memoizedState,
      l
    );
    if (s && (i.memoizedState = l, ot = !0), i = i.queue, Oo(qd.bind(null, a, i, e), [
      e
    ]), e = i.getSnapshot !== t || s || st !== null && (st.memoizedState.tag & 1) !== 0, gi(
      e ? 9 : 8,
      { destroy: void 0 },
      Zd.bind(null, a, i, l, t),
      null
    ), e) {
      if (a.flags |= 2048, qe === null) throw Error(d(349));
      n || (Hl & 127) !== 0 || Vd(a, t, l);
    }
    return l;
  }
  function Vd(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = fe.updateQueue, t === null ? (t = Au(), fe.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Zd(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Qd(t) && Xd(e);
  }
  function qd(e, t, l) {
    return l(function() {
      Qd(t) && Xd(e);
    });
  }
  function Qd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Yt(e, l);
    } catch {
      return !0;
    }
  }
  function Xd(e) {
    var t = Ta(e, 2);
    t !== null && Bt(t, e, 2);
  }
  function ko(e) {
    var t = _t();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Ra) {
        x(!0);
        try {
          l();
        } finally {
          x(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Rl,
      lastRenderedState: e
    }, t;
  }
  function Kd(e, t, l, a) {
    return e.baseState = l, No(
      e,
      Ve,
      typeof a == "function" ? a : Rl
    );
  }
  function Sg(e, t, l, a, i) {
    if (Lu(e)) throw Error(d(485));
    if (e = t.action, e !== null) {
      var n = {
        payload: i,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(s) {
          n.listeners.push(s);
        }
      };
      J.T !== null ? l(!0) : n.isTransition = !1, a(n), l = t.pending, l === null ? (n.next = t.pending = n, Jd(t, n)) : (n.next = l.next, t.pending = l.next = n);
    }
  }
  function Jd(e, t) {
    var l = t.action, a = t.payload, i = e.state;
    if (t.isTransition) {
      var n = J.T, s = {};
      s.types = n !== null ? n.types : null, J.T = s;
      try {
        var c = l(i, a), g = J.S;
        g !== null && g(s, c), Wd(e, t, c);
      } catch (N) {
        _o(e, t, N);
      } finally {
        n !== null && s.types !== null && (n.types = s.types), J.T = n;
      }
    } else
      try {
        n = l(i, a), Wd(e, t, n);
      } catch (N) {
        _o(e, t, N);
      }
  }
  function Wd(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Id(e, t, a);
      },
      function(a) {
        return _o(e, t, a);
      }
    ) : Id(e, t, l);
  }
  function Id(e, t, l) {
    t.status = "fulfilled", t.value = l, $d(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Jd(e, l)));
  }
  function _o(e, t, l) {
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
    if (xe) {
      var l = qe.formState;
      if (l !== null) {
        e: {
          var a = fe;
          if (xe) {
            if (Qe) {
              t: {
                for (var i = Qe, n = el; i.nodeType !== 8; ) {
                  if (!n) {
                    i = null;
                    break t;
                  }
                  if (i = ll(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break t;
                  }
                }
                n = i.data, i = n === "F!" || n === "F" ? i : null;
              }
              if (i) {
                Qe = ll(
                  i.nextSibling
                ), a = i.data === "F!";
                break e;
              }
            }
            Il(a);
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
    ), a.dispatch = l, a = ko(!1), n = Ho.bind(
      null,
      fe,
      !1,
      a.queue
    ), a = _t(), i = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = i, l = Sg.bind(
      null,
      fe,
      i,
      n,
      l
    ), i.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function ef(e) {
    var t = it();
    return tf(t, Ve, e);
  }
  function tf(e, t, l) {
    if (t = No(
      e,
      t,
      Fd
    )[0], e = _u(Rl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = bn(t);
      } catch (s) {
        throw s === di ? ju : s;
      }
    else a = t;
    t = it();
    var i = t.queue, n = i.dispatch;
    return l !== t.memoizedState && (fe.flags |= 2048, gi(
      9,
      { destroy: void 0 },
      zg.bind(null, i, l),
      null
    )), [a, n, e];
  }
  function zg(e, t) {
    e.action = t;
  }
  function lf(e) {
    var t = it(), l = Ve;
    if (l !== null)
      return tf(t, l, e);
    it(), t = t.memoizedState, l = it();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function gi(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = fe.updateQueue, t === null && (t = Au(), fe.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function af() {
    return it().memoizedState;
  }
  function Ou(e, t, l, a) {
    var i = _t();
    fe.flags |= e, i.memoizedState = gi(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Cu(e, t, l, a) {
    var i = it();
    a = a === void 0 ? null : a;
    var n = i.memoizedState.inst;
    Ve !== null && a !== null && So(a, Ve.memoizedState.deps) ? i.memoizedState = gi(t, n, l, a) : (fe.flags |= e, i.memoizedState = gi(
      1 | t,
      n,
      l,
      a
    ));
  }
  function nf(e, t) {
    Ou(8390656, 8, e, t);
  }
  function Oo(e, t) {
    Cu(2048, 8, e, t);
  }
  function wg(e) {
    fe.flags |= 4;
    var t = fe.updateQueue;
    if (t === null)
      t = Au(), fe.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function uf(e) {
    var t = it().memoizedState;
    return wg({ ref: t, nextImpl: e }), function() {
      if ((Ue & 2) !== 0) throw Error(d(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function sf(e, t) {
    return Cu(4, 2, e, t);
  }
  function of(e, t) {
    return Cu(4, 4, e, t);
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
    l = l != null ? l.concat([e]) : null, Cu(4, 4, rf.bind(null, t, e), l);
  }
  function Co() {
  }
  function df(e, t) {
    var l = it();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && So(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function ff(e, t) {
    var l = it();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && So(t, a[1]))
      return a[0];
    if (a = e(), Ra) {
      x(!0);
      try {
        e();
      } finally {
        x(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Lo(e, t, l) {
    return l === void 0 || (Hl & 1073741824) !== 0 && (we & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Sh(), fe.lanes |= e, oa |= e, l);
  }
  function hf(e, t, l, a) {
    return Yt(l, t) ? l : la.current !== null ? (e = Lo(e, l, a), Yt(e, t) || (ot = !0), e) : (Hl & 106) === 0 || (Hl & 1073741824) !== 0 && (we & 261930) === 0 ? (ot = !0, e.memoizedState = l) : (e = Sh(), fe.lanes |= e, oa |= e, t);
  }
  function pf(e, t, l, a, i) {
    var n = W.p;
    W.p = n !== 0 && 8 > n ? n : 8;
    var s = J.T, c = {};
    c.types = s !== null ? s.types : null, J.T = c, Ho(e, !1, t, l);
    try {
      var g = i(), N = J.S;
      if (N !== null && N(c, g), g !== null && typeof g == "object" && typeof g.then == "function") {
        var O = yg(
          g,
          a
        );
        yn(
          e,
          t,
          O,
          Xt(e)
        );
      } else
        yn(
          e,
          t,
          a,
          Xt(e)
        );
    } catch (H) {
      yn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: H },
        Xt()
      );
    } finally {
      W.p = n, s !== null && c.types !== null && (s.types = c.types), J.T = s;
    }
  }
  function Eg() {
  }
  function Do(e, t, l, a) {
    if (e.tag !== 5) throw Error(d(476));
    var i = gf(e).queue;
    pf(
      e,
      i,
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
        lastRenderedReducer: Rl,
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
        lastRenderedReducer: Rl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function mf(e) {
    var t = gf(e);
    t.next === null && (t = e.alternate.memoizedState), yn(
      e,
      t.next.queue,
      {},
      Xt()
    );
  }
  function Uo() {
    return yt(Li);
  }
  function xf() {
    return it().memoizedState;
  }
  function bf() {
    return it().memoizedState;
  }
  function Mg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Xt();
          e = ea(l);
          var a = ta(t, e, l);
          a !== null && (Bt(a, t, l), hn(a, t, l)), t = { cache: ro() }, e.payload = t;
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
    }, Lu(e) ? vf(t, l) : (l = eo(e, t, l, a), l !== null && (Bt(l, e, a), jf(l, t, a)));
  }
  function yf(e, t, l) {
    var a = Xt();
    yn(e, t, l, a);
  }
  function yn(e, t, l, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Lu(e)) vf(t, i);
    else {
      var n = e.alternate;
      if (e.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var s = t.lastRenderedState, c = n(s, l);
          if (i.hasEagerState = !0, i.eagerState = c, Yt(c, s))
            return du(e, t, i, 0), qe === null && cu(), !1;
        } catch {
        } finally {
        }
      if (l = eo(e, t, i, a), l !== null)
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
    }, Lu(e)) {
      if (t) throw Error(d(479));
    } else
      t = eo(
        e,
        l,
        a,
        2
      ), t !== null && Bt(t, e, 2);
  }
  function Lu(e) {
    var t = e.alternate;
    return e === fe || t !== null && t === fe;
  }
  function vf(e, t) {
    hi = Tu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function jf(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, jc(e, l);
    }
  }
  var Du = {
    readContext: yt,
    use: ku,
    useCallback: tt,
    useContext: tt,
    useEffect: tt,
    useImperativeHandle: tt,
    useLayoutEffect: tt,
    useInsertionEffect: tt,
    useMemo: tt,
    useReducer: tt,
    useRef: tt,
    useState: tt,
    useDebugValue: tt,
    useDeferredValue: tt,
    useTransition: tt,
    useSyncExternalStore: tt,
    useId: tt,
    useHostTransitionStatus: tt,
    useFormState: tt,
    useActionState: tt,
    useOptimistic: tt,
    useMemoCache: tt,
    useCacheRefresh: tt,
    useEffectEvent: tt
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
      l = l != null ? l.concat([e]) : null, Ou(
        4194308,
        4,
        rf.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Ou(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ou(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = _t();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ra) {
        x(!0);
        try {
          e();
        } finally {
          x(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = _t();
      if (l !== void 0) {
        var i = l(t);
        if (Ra) {
          x(!0);
          try {
            l(t);
          } finally {
            x(!1);
          }
        }
      } else i = t;
      return a.memoizedState = a.baseState = i, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: i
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
      e = ko(e);
      var t = e.queue, l = yf.bind(null, fe, t);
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
        fe,
        e.queue,
        !0,
        !1
      ), _t().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = fe, i = _t();
      if (xe) {
        if (l === void 0)
          throw Error(d(407));
        l = l();
      } else {
        if (l = t(), qe === null)
          throw Error(d(349));
        (we & 127) !== 0 || Vd(a, t, l);
      }
      i.memoizedState = l;
      var n = { value: l, getSnapshot: t };
      return i.queue = n, nf(qd.bind(null, a, n, e), [
        e
      ]), a.flags |= 2048, gi(
        9,
        { destroy: void 0 },
        Zd.bind(
          null,
          a,
          n,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = _t(), t = qe.identifierPrefix;
      if (xe) {
        var l = gl, a = pl;
        l = (a & ~(1 << 32 - j(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Nu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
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
        if ((Ue & 2) !== 0)
          throw Error(d(440));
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
    useReducer: _u,
    useRef: af,
    useState: function() {
      return _u(Rl);
    },
    useDebugValue: Co,
    useDeferredValue: function(e, t) {
      var l = it();
      return hf(
        l,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = _u(Rl)[0], t = it().memoizedState;
      return [
        typeof e == "boolean" ? e : bn(e),
        t
      ];
    },
    useSyncExternalStore: Yd,
    useId: xf,
    useHostTransitionStatus: Uo,
    useFormState: ef,
    useActionState: ef,
    useOptimistic: function(e, t) {
      var l = it();
      return Kd(l, Ve, e, t);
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
      return Ao(Rl);
    },
    useDebugValue: Co,
    useDeferredValue: function(e, t) {
      var l = it();
      return Ve === null ? Lo(l, e, t) : hf(
        l,
        Ve.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ao(Rl)[0], t = it().memoizedState;
      return [
        typeof e == "boolean" ? e : bn(e),
        t
      ];
    },
    useSyncExternalStore: Yd,
    useId: xf,
    useHostTransitionStatus: Uo,
    useFormState: lf,
    useActionState: lf,
    useOptimistic: function(e, t) {
      var l = it();
      return Ve !== null ? Kd(l, Ve, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: To,
    useCacheRefresh: bf,
    useEffectEvent: uf
  };
  function Ro(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : se({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Bo = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Xt(), i = ea(a);
      i.payload = t, l != null && (i.callback = l), t = ta(e, i, a), t !== null && (Bt(t, e, a), hn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Xt(), i = ea(a);
      i.tag = 1, i.payload = t, l != null && (i.callback = l), t = ta(e, i, a), t !== null && (Bt(t, e, a), hn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Xt(), a = ea(l);
      a.tag = 2, t != null && (a.callback = t), t = ta(e, a, l), t !== null && (Bt(t, e, l), hn(t, e, l));
    }
  };
  function wf(e, t, l, a, i, n, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, n, s) : t.prototype && t.prototype.isPureReactComponent ? !nn(l, a) || !nn(i, n) : !0;
  }
  function Ef(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Bo.enqueueReplaceState(t, t.state, null);
  }
  function Ba(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = se({}, l));
      for (var i in e)
        l[i] === void 0 && (l[i] = e[i]);
    }
    return l;
  }
  function Mf(e) {
    ru(e);
  }
  function Tf(e) {
    console.error(e);
  }
  function Nf(e) {
    ru(e);
  }
  function Uu(e, t) {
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
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Go(e, t, l) {
    return l = ea(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Uu(e, t);
    }, l;
  }
  function kf(e) {
    return e = ea(e), e.tag = 3, e;
  }
  function _f(e, t, l, a) {
    var i = l.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var n = a.value;
      e.payload = function() {
        return i(n);
      }, e.callback = function() {
        Af(t, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (e.callback = function() {
      Af(t, l, a), typeof i != "function" && (ra === null ? ra = /* @__PURE__ */ new Set([this]) : ra.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Ag(e, t, l, a, i) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && _a(
        t,
        l,
        i,
        !0
      ), l = vt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Tt === null ? as() : l.alternate === null && lt === 0 && (lt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = i, a === Su ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), wr(e, a, i)), !1;
          case 22:
            return l.flags |= 65536, a === Su ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), wr(e, a, i)), !1;
        }
        throw Error(d(435, l.tag));
      }
      return wr(e, a, i), as(), !1;
    }
    if (xe)
      return t = vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, a !== no && (e = Error(d(422), { cause: a }), on($t(e, l)))) : (a !== no && (t = Error(d(423), {
        cause: a
      }), on(
        $t(t, l)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, a = $t(a, l), i = Go(
        e.stateNode,
        a,
        i
      ), mo(e, i), lt !== 4 && (lt = 2)), !1;
    var n = Error(d(520), { cause: a });
    if (n = $t(n, l), Tn === null ? Tn = [n] : Tn.push(n), lt !== 4 && (lt = 2), t === null) return !0;
    a = $t(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = i & -i, l.lanes |= e, e = Go(l.stateNode, a, e), mo(l, e), !1;
        case 1:
          if (t = l.type, n = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (ra === null || !ra.has(n))))
            return l.flags |= 65536, i &= -i, l.lanes |= i, i = kf(i), _f(
              i,
              e,
              l,
              a
            ), mo(l, i), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Yo = Error(d(461)), ot = !1;
  function dt(e, t, l, a) {
    t.child = e === null ? Ld(t, null, l, a) : Ha(
      t,
      e.child,
      l,
      a
    );
  }
  function Of(e, t, l, a, i) {
    l = l.render;
    var n = t.ref;
    if ("ref" in a) {
      var s = {};
      for (var c in a)
        c !== "ref" && (s[c] = a[c]);
    } else s = a;
    return Oa(t), a = zo(
      e,
      t,
      l,
      s,
      n,
      i
    ), c = wo(), e !== null && !ot ? (Eo(e, t, i), Bl(e, t, i)) : (xe && c && gu(t), t.flags |= 1, dt(e, t, a, i), t.child);
  }
  function Cf(e, t, l, a, i) {
    if (e === null) {
      var n = l.type;
      return typeof n == "function" && !to(n) && n.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = n, Lf(
        e,
        t,
        n,
        a,
        i
      )) : (e = hu(
        l.type,
        null,
        a,
        t,
        t.mode,
        i
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (n = e.child, !Wo(e, i)) {
      var s = n.memoizedProps;
      if (l = l.compare, l = l !== null ? l : nn, l(s, a) && e.ref === t.ref)
        return Bl(e, t, i);
    }
    return t.flags |= 1, e = Cl(n, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Lf(e, t, l, a, i) {
    if (e !== null) {
      var n = e.memoizedProps;
      if (nn(n, a) && e.ref === t.ref)
        if (ot = !1, t.pendingProps = a = n, Wo(e, i))
          (e.flags & 131072) !== 0 && (ot = !0);
        else
          return t.lanes = e.lanes, Bl(e, t, i);
    }
    return Vo(
      e,
      t,
      l,
      a,
      i
    );
  }
  function Df(e, t, l, a) {
    var i = a.children, n = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, i = 0; a !== null; )
            i = i | a.lanes | a.childLanes, a = a.sibling;
          a = i & ~n;
        } else a = 0, t.child = null;
        return Uf(
          e,
          t,
          n,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && vu(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? Hd(t, n) : bo(), Rd(t);
      else
        return a = t.lanes = 536870912, Uf(
          e,
          t,
          n !== null ? n.baseLanes | l : l,
          l,
          a
        );
    } else
      n !== null ? (vu(t, n.cachePool), Hd(t, n), ia(), t.memoizedState = null) : (e !== null && vu(t, null), bo(), ia());
    return dt(e, t, i, l), t.child;
  }
  function vn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Uf(e, t, l, a, i) {
    var n = fo();
    return n = n === null ? null : { parent: ut._currentValue, pool: n }, t.memoizedState = {
      baseLanes: l,
      cachePool: n
    }, e !== null && vu(t, null), bo(), Rd(t), e !== null && _a(e, t, a, !0), t.childLanes = i, null;
  }
  function Hu(e, t) {
    return t = Ru(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Hf(e, t, l) {
    return Ha(t, e.child, null, l), e = Hu(t, t.pendingProps), e.flags |= 2, Vt(t), t.memoizedState = null, e;
  }
  function kg(e, t, l) {
    var a = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (xe) {
        if (a.mode === "hidden")
          return e = Hu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, vn(null, e);
        if (vo(t), (e = Qe) ? (e = rp(
          e,
          el
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Jl !== null ? { id: pl, overflow: gl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = yd(e), l.return = t, t.child = l, pt = t, Qe = null)) : e = null, e === null) throw Il(t);
        return t.lanes = 536870912, null;
      }
      return Hu(t, a);
    }
    var n = e.memoizedState;
    if (n !== null) {
      var s = n.dehydrated;
      if (vo(t), i)
        if (t.flags & 256)
          t.flags &= -257, t = Hf(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(d(558));
      else if (ot || _a(e, t, l, !1), i = (l & e.childLanes) !== 0, ot || i) {
        if (la.current === null) {
          if (a = qe, a !== null && (s = Sc(a, l), s !== 0 && s !== n.retryLane))
            throw n.retryLane = s, Ta(e, s), Bt(a, e, s), Yo;
          as();
        }
        t = Hf(
          e,
          t,
          l
        );
      } else
        e = n.treeContext, Qe = ll(s.nextSibling), pt = t, xe = !0, Wl = null, el = !1, e !== null && Sd(t, e), t = Hu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Cl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function mi(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(d(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Vo(e, t, l, a, i) {
    return Oa(t), l = zo(
      e,
      t,
      l,
      a,
      void 0,
      i
    ), a = wo(), e !== null && !ot ? (Eo(e, t, i), Bl(e, t, i)) : (xe && a && gu(t), t.flags |= 1, dt(e, t, l, i), t.child);
  }
  function Rf(e, t, l, a, i, n) {
    return Oa(t), t.updateQueue = null, l = Gd(
      t,
      a,
      l,
      i
    ), Bd(e), a = wo(), e !== null && !ot ? (Eo(e, t, n), Bl(e, t, n)) : (xe && a && gu(t), t.flags |= 1, dt(e, t, l, n), t.child);
  }
  function Bf(e, t, l, a, i) {
    if (Oa(t), t.stateNode === null) {
      var n = ui, s = l.contextType;
      typeof s == "object" && s !== null && (n = yt(s)), n = new l(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Bo, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, po(t), s = l.contextType, n.context = typeof s == "object" && s !== null ? yt(s) : ui, n.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Ro(
        t,
        l,
        s,
        a
      ), n.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (s = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), s !== n.state && Bo.enqueueReplaceState(n, n.state, null), gn(t, a, n, i), pn(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      n = t.stateNode;
      var c = t.memoizedProps, g = Ba(l, c);
      n.props = g;
      var N = n.context, O = l.contextType;
      s = ui, typeof O == "object" && O !== null && (s = yt(O));
      var H = l.getDerivedStateFromProps;
      O = typeof H == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, O || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || N !== s) && Ef(
        t,
        n,
        a,
        s
      ), Pl = !1;
      var M = t.memoizedState;
      n.state = M, gn(t, a, n, i), pn(), N = t.memoizedState, c || M !== N || Pl ? (typeof H == "function" && (Ro(
        t,
        l,
        H,
        a
      ), N = t.memoizedState), (g = Pl || wf(
        t,
        l,
        g,
        a,
        M,
        N,
        s
      )) ? (O || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = N), n.props = a, n.state = N, n.context = s, a = g) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, go(e, t), s = t.memoizedProps, O = Ba(l, s), n.props = O, H = t.pendingProps, M = n.context, N = l.contextType, g = ui, typeof N == "object" && N !== null && (g = yt(N)), c = l.getDerivedStateFromProps, (N = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (s !== H || M !== g) && Ef(
        t,
        n,
        a,
        g
      ), Pl = !1, M = t.memoizedState, n.state = M, gn(t, a, n, i), pn();
      var _ = t.memoizedState;
      s !== H || M !== _ || Pl || e !== null && e.dependencies !== null && bu(e.dependencies) ? (typeof c == "function" && (Ro(
        t,
        l,
        c,
        a
      ), _ = t.memoizedState), (O = Pl || wf(
        t,
        l,
        O,
        a,
        M,
        _,
        g
      ) || e !== null && e.dependencies !== null && bu(e.dependencies)) ? (N || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, _, g), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        _,
        g
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = _), n.props = a, n.state = _, n.context = g, a = O) : (typeof n.componentDidUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, mi(e, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, e !== null && a ? (t.child = Ha(
      t,
      e.child,
      null,
      i
    ), t.child = Ha(
      t,
      null,
      l,
      i
    )) : dt(e, t, l, i), t.memoizedState = n.state, e = t.child) : e = Bl(
      e,
      t,
      i
    ), e;
  }
  function Gf(e, t, l, a) {
    return Aa(), t.flags |= 256, dt(e, t, l, a), t.child;
  }
  var Zo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function qo(e) {
    return { baseLanes: e, cachePool: Nd() };
  }
  function Qo(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Qt), e;
  }
  function Yf(e, t, l) {
    var a = t.pendingProps, i = !1, n = (t.flags & 128) !== 0, s;
    if ((s = n) || (s = e !== null && e.memoizedState === null ? !1 : (jt.current & 2) !== 0), s && (i = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (xe) {
        if (i ? aa(t) : ia(), (e = Qe) ? (e = rp(
          e,
          el
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Jl !== null ? { id: pl, overflow: gl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = yd(e), l.return = t, t.child = l, pt = t, Qe = null)) : e = null, e === null) throw Il(t);
        return qr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, i ? (ia(), i = t.mode, n = Ru(
        { mode: "hidden", children: n },
        i
      ), a = Na(
        a,
        i,
        l,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = qo(l), a.childLanes = Qo(
        e,
        s,
        l
      ), t.memoizedState = Zo, vn(null, a)) : (aa(t), Xo(t, n));
    }
    var c = e.memoizedState;
    if (c !== null) {
      var g = c.dehydrated;
      if (g !== null)
        return _g(
          e,
          t,
          n,
          s,
          a,
          g,
          c,
          l
        );
    }
    return i ? (ia(), i = a.fallback, n = t.mode, c = e.child, g = c.sibling, a = Cl(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, g !== null ? i = Cl(g, i) : (i = Na(
      i,
      n,
      l,
      null
    ), i.flags |= 2), i.return = t, a.return = t, a.sibling = i, t.child = a, vn(null, a), a = t.child, i = e.child.memoizedState, i === null ? i = qo(l) : (n = i.cachePool, n !== null ? (c = ut._currentValue, n = n.parent !== c ? { parent: c, pool: c } : n) : n = Nd(), i = {
      baseLanes: i.baseLanes | l,
      cachePool: n
    }), a.memoizedState = i, a.childLanes = Qo(
      e,
      s,
      l
    ), t.memoizedState = Zo, vn(e.child, a)) : (aa(t), l = e.child, e = l.sibling, l = Cl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Xo(e, t) {
    return t = Ru(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ru(e, t) {
    return e = Dt(22, e, null, t), e.lanes = 0, e;
  }
  function Bu(e, t, l) {
    return Ha(t, e.child, null, l), e = Xo(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function _g(e, t, l, a, i, n, s, c) {
    if (l)
      return t.flags & 256 ? (aa(t), t.flags &= -257, Bu(
        e,
        t,
        c
      )) : t.memoizedState !== null ? (ia(), t.child = e.child, t.flags |= 128, null) : (ia(), n = i.fallback, s = t.mode, i = Ru(
        { mode: "visible", children: i.children },
        s
      ), n = Na(
        n,
        s,
        c,
        null
      ), n.flags |= 2, i.return = t, n.return = t, i.sibling = n, t.child = i, Ha(t, e.child, null, c), i = t.child, i.memoizedState = qo(c), i.childLanes = Qo(
        e,
        a,
        c
      ), t.memoizedState = Zo, vn(null, i));
    if (aa(t), qr(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var g = a.dgst;
      return a = g, a !== "" && (i = Error(d(419)), i.stack = "", i.digest = a, on({ value: i, source: null, stack: null })), Bu(
        e,
        t,
        c
      );
    }
    if (ot || _a(e, t, c, !1), a = (c & e.childLanes) !== 0, ot || a) {
      if (la.current !== null)
        return Bu(
          e,
          t,
          c
        );
      if (a = qe, a !== null && (i = Sc(
        a,
        c
      ), i !== 0 && i !== s.retryLane))
        throw s.retryLane = i, Ta(e, i), Bt(a, e, i), Yo;
      return Zr(n) || as(), Bu(
        e,
        t,
        c
      );
    }
    return Zr(n) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Qe = ll(n.nextSibling), pt = t, xe = !0, Wl = null, el = !1, e !== null && Sd(t, e), t = Xo(
      t,
      i.children
    ), t.flags |= 134221824, t);
  }
  function Vf(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), xu(e.return, t, l);
  }
  function Zf(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Mu(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Gu(e, t, l, a, i, n) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: i,
      treeForkCount: n
    } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = a, s.tail = l, s.tailMode = i, s.treeForkCount = n);
  }
  function Ko(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Jo(e, t, l) {
    var a = t.pendingProps, i = a.revealOrder, n = a.tail;
    a = a.children;
    var s = jt.current;
    if (t.flags & 128)
      return mn(t, s), null;
    var c = (s & 2) !== 0;
    if (c ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, mn(t, s), i === "backwards" && e !== null ? (Ko(e), dt(e, t, a, l), Ko(e)) : dt(e, t, a, l), a = xe ? sn : 0, !c && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Vf(e, l, t);
        else if (e.tag === 19)
          Vf(e, l, t);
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
    switch (i) {
      case "backwards":
        l = Zf(t.child), l === null ? (i = t.child, t.child = null) : (i = l.sibling, l.sibling = null, Ko(t)), Gu(
          t,
          !0,
          i,
          null,
          n,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && Mu(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = l, l = i, i = e;
        }
        Gu(
          t,
          !0,
          l,
          null,
          n,
          a
        );
        break;
      case "together":
        Gu(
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
        l = Zf(t.child), l === null ? (i = t.child, t.child = null) : (i = l.sibling, l.sibling = null), Gu(
          t,
          !1,
          i,
          l,
          n,
          a
        );
    }
    return t.child;
  }
  function qf(e, t, l) {
    var a = t.pendingProps;
    return $l(t, t.type, a.value), dt(e, t, a.children, l), t.child;
  }
  function Bl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), oa |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (_a(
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
      for (e = t.child, l = Cl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Cl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Wo(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && bu(e)));
  }
  function Og(e, t, l) {
    switch (t.tag) {
      case 3:
        Tl(t, t.stateNode.containerInfo), $l(t, ut, e.memoizedState.cache), Aa();
        break;
      case 27:
      case 5:
        fl(t);
        break;
      case 4:
        Tl(t, t.stateNode.containerInfo);
        break;
      case 10:
        $l(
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
            return aa(t), t.flags |= 128, null;
          a = _a(
            e,
            t,
            l,
            !1
          );
          var i = t.child.childLanes;
          return a || (l & i) !== 0 ? Yf(e, t, l) : (aa(t), e = Bl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        aa(t);
        break;
      case 19:
        if (t.flags & 128)
          return Jo(
            e,
            t,
            l
          );
        if (i = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (_a(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), i) {
          if (a)
            return Jo(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), mn(t, jt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Df(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        $l(t, ut, e.memoizedState.cache);
    }
    return Bl(e, t, l);
  }
  function Qf(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ot = !0;
      else {
        if (!Wo(e, l) && (t.flags & 128) === 0)
          return ot = !1, Og(
            e,
            t,
            l
          );
        ot = (e.flags & 131072) !== 0;
      }
    else
      ot = !1, xe && (t.flags & 1048576) !== 0 && jd(t, sn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Da(t.elementType), t.type = e, typeof e == "function")
            to(e) ? (a = Ba(e, a), t.tag = 1, t = Bf(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Vo(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var i = e.$$typeof;
              if (i === Q) {
                t.tag = 11, t = Of(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (i === Te) {
                t.tag = 14, t = Cf(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (i === ke) {
                t.tag = 10, t.type = e, t = qf(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = L(e) || e, Error(d(306, t, ""));
          }
        }
        return t;
      case 0:
        return Vo(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, i = Ba(
          a,
          t.pendingProps
        ), Bf(
          e,
          t,
          a,
          i,
          l
        );
      case 3:
        e: {
          if (Tl(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(d(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          i = n.element, go(e, t), gn(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, $l(t, ut, a), a !== n.cache && oo(
            t,
            [ut],
            l,
            !0
          ), pn(), a = s.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Gf(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== i) {
              i = $t(
                Error(d(424)),
                t
              ), on(i), t = Gf(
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
              for (Qe = ll(e.firstChild), pt = t, xe = !0, Wl = null, el = !0, l = Ld(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Aa(), a === i) {
              t = Bl(
                e,
                t,
                l
              );
              break e;
            }
            dt(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return mi(e, t), e === null ? (l = mp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : xe || (t.stateNode = Wh(
          t.type,
          t.pendingProps,
          nt.current,
          t
        )) : t.memoizedState = mp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return fl(t), e === null && xe && (a = t.stateNode = fp(
          t.type,
          t.pendingProps,
          nt.current
        ), pt = t, el = !0, i = Qe, fa(t.type) ? (Qr = i, Qe = ll(a.firstChild)) : Qe = i), dt(
          e,
          t,
          t.pendingProps.children,
          l
        ), mi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && xe && ((i = a = Qe) && (a = M0(
          a,
          t.type,
          t.pendingProps,
          el
        ), a !== null ? (t.stateNode = a, pt = t, Qe = ll(a.firstChild), el = !1, i = !0) : i = !1), i || Il(t)), fl(t), i = t.type, n = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = n.children, Ur(i, n) ? a = null : s !== null && Ur(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = zo(
          e,
          t,
          jg,
          null,
          null,
          l
        ), Li._currentValue = i), mi(e, t), dt(e, t, a, l), t.child;
      case 6:
        return e === null && xe && ((e = l = Qe) && (l = T0(
          l,
          t.pendingProps,
          el
        ), l !== null ? (t.stateNode = l, pt = t, Qe = null, e = !0) : e = !1), e || Il(t)), null;
      case 13:
        return Yf(e, t, l);
      case 4:
        return Tl(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ha(
          t,
          null,
          a,
          l
        ) : dt(e, t, a, l), t.child;
      case 11:
        return Of(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, mi(e, t), dt(e, t, a, l), t.child;
      case 8:
        return dt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return dt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return qf(e, t, l);
      case 9:
        return i = t.type._context, a = t.pendingProps.children, Oa(t), i = yt(i), a = a(i), t.flags |= 1, dt(e, t, a, l), t.child;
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
        return Oa(t), a = yt(ut), e === null ? (i = fo(), i === null && (i = qe, n = ro(), i.pooledCache = n, n.refCount++, n !== null && (i.pooledCacheLanes |= l), i = n), t.memoizedState = { parent: a, cache: i }, po(t), $l(t, ut, i)) : ((e.lanes & l) !== 0 && (go(e, t), gn(t, null, null, l), pn()), i = e.memoizedState, n = t.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), $l(t, ut, a)) : (a = n.cache, $l(t, ut, a), a !== i.cache && oo(
          t,
          [ut],
          l,
          !0
        ))), dt(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : xe && gu(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : mi(e, t), dt(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(d(156, t.tag));
  }
  function Gl(e) {
    e.flags |= 4;
  }
  function Io(e, t, l, a, i) {
    var n;
    if ((n = (e.mode & 32) !== 0) && (n = l === null ? vp(t, a) : vp(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), n) {
      if (e.flags |= 16777216, (i & 335544128) === i)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Mh()) e.flags |= 8192;
        else
          throw Ua = Su, ho;
    } else e.flags &= -16777217;
  }
  function Xf(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !jp(t))
      if (Mh()) e.flags |= 8192;
      else
        throw Ua = Su, ho;
  }
  function Yu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? yc() : 536870912, e.lanes |= t, ji |= t);
  }
  function jn(e, t) {
    if (!xe)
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
      for (var i = e.child; i !== null; )
        l |= i.lanes | i.childLanes, a |= i.subtreeFlags & 1206910976, a |= i.flags & 1206910976, i.return = e, i = i.sibling;
    else
      for (i = e.child; i !== null; )
        l |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function Cg(e, t, l) {
    var a = t.pendingProps;
    switch (io(t), t.tag) {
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
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Ul(ut), il(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (ri(t) ? Gl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, uo())), Xe(t), null;
      case 26:
        var i = t.type, n = t.memoizedState;
        return e === null ? (Gl(t), n !== null ? (Xe(t), Xf(t, n)) : (Xe(t), Io(
          t,
          i,
          null,
          a,
          l
        ))) : n ? n !== e.memoizedState ? (Gl(t), Xe(t), Xf(t, n)) : (Xe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Gl(t), Xe(t), Io(
          t,
          i,
          e,
          a,
          l
        )), null;
      case 27:
        if (ql(t), l = nt.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Gl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(d(166));
            return Xe(t), t.subtreeFlags &= -33554433, null;
          }
          e = me.current, ri(t) ? zd(t) : (e = fp(i, a, l), t.stateNode = e, Gl(t));
        }
        return Xe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ql(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Gl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(d(166));
            return Xe(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = me.current, ri(t))
            zd(t);
          else {
            var s = On(
              nt.current
            );
            switch (n) {
              case 1:
                n = s.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                n = s.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    n = s.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    n = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    n = s.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? s.createElement("select", {
                      is: a.is
                    }) : s.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? s.createElement(i, { is: a.is }) : s.createElement(i);
                }
            }
            n[bt] = t, n[Lt] = a;
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6)
                n.appendChild(s.stateNode);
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
            t.stateNode = n;
            e: switch (zt(n, i, a), i) {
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
            a && Gl(t);
          }
        }
        return Xe(t), t.subtreeFlags &= -33554433, Io(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Gl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(d(166));
          if (e = nt.current, ri(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, i = pt, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            e[bt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Qh(e.nodeValue, l)), e || Il(t, !0);
          } else
            e = On(e).createTextNode(
              a
            ), e[bt] = t, t.stateNode = e;
        }
        return Xe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = ri(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(d(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(d(557));
              e[bt] = t;
            } else
              Aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), e = !1;
          } else
            l = uo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(d(558));
        }
        return Xe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = ri(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(d(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(d(317));
              i[bt] = t;
            } else
              Aa(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), i = !1;
          } else
            i = uo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
        }
        return Vt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== i && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Yu(t, t.updateQueue), Xe(t), null);
      case 4:
        return il(), e === null && _r(t.stateNode.containerInfo), t.flags |= 67108864, Xe(t), null;
      case 10:
        return Ul(t.type), Xe(t), null;
      case 19:
        if (jo(t), a = t.memoizedState, a === null) return Xe(t), null;
        if (i = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (i) jn(a, !1);
          else {
            if (lt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (n = Mu(e), n !== null) {
                  for (t.flags |= 128, jn(a, !1), e = n.updateQueue, t.updateQueue = e, Yu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    bd(l, e), l = l.sibling;
                  return mn(
                    t,
                    jt.current & 1 | 2
                  ), xe && Ll(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Mt() > Pu && (t.flags |= 128, i = !0, jn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = Mu(n), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Yu(t, e), jn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !xe)
                return Xe(t), null;
            } else
              2 * Mt() - a.renderingStartTime > Pu && l !== 536870912 && (t.flags |= 128, i = !0, jn(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (e = a.last, e !== null ? e.sibling = n : t.child = n, a.last = n);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Mt(), e.sibling = null, n = jt.current, n = i ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || xe ? mn(t, n) : (l = n, V(vt, t), V(jt, l), Tt === null && (Tt = t)), xe && Ll(t, a.treeForkCount), e;
        }
        return Xe(t), null;
      case 22:
      case 23:
        return Vt(t), yo(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), l = t.updateQueue, l !== null && Yu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && Y(La), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Ul(ut), Xe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Xe(t), null;
    }
    throw Error(d(156, t.tag));
  }
  function Lg(e, t) {
    switch (io(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ul(ut), il(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ql(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Vt(t), t.alternate === null)
            throw Error(d(340));
          Aa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Vt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(d(340));
          Aa();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return jo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return il(), null;
      case 10:
        return Ul(t.type), null;
      case 22:
      case 23:
        return Vt(t), yo(), e !== null && Y(La), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ul(ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Kf(e, t) {
    switch (io(t), t.tag) {
      case 3:
        Ul(ut), il();
        break;
      case 26:
      case 27:
      case 5:
        ql(t);
        break;
      case 4:
        il();
        break;
      case 31:
        t.memoizedState !== null && Vt(t);
        break;
      case 13:
        Vt(t);
        break;
      case 19:
        jo(t);
        break;
      case 10:
        Ul(t.type);
        break;
      case 22:
      case 23:
        Vt(t), yo(), e !== null && Y(La);
        break;
      case 24:
        Ul(ut);
    }
  }
  function Sn(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        l = i;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var n = l.create, s = l.inst;
            a = n(), s.destroy = a;
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (c) {
      Ge(t, t.return, c);
    }
  }
  function na(e, t, l) {
    try {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var n = i.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, c = s.destroy;
            if (c !== void 0) {
              s.destroy = void 0, i = t;
              var g = l, N = c;
              try {
                N();
              } catch (O) {
                Ge(
                  i,
                  g,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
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
    l.props = Ba(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Ge(e, t, a);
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
            var i = e.stateNode, n = _l(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== n) && (i.ref = lp(n)), a = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Kt(e);
              E(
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
    } catch (c) {
      Ge(e, t, c);
    }
  }
  function St(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (i) {
          Ge(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (i) {
          Ge(e, t, i);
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
  function zn(e) {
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
    } catch (i) {
      Ge(e, e.return, i);
    }
  }
  function er(e, t, l) {
    try {
      var a = e.stateNode;
      u0(a, e.type, l, t), a[Lt] = t;
    } catch (i) {
      Ge(e, e.return, i);
    }
  }
  function $f(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && fa(e.type) || e.tag === 4;
  }
  function tr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || $f(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && fa(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function lr(e, t, l, a) {
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(i, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(i), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = hl)), Vu(e, a), Oe = !0;
    else if (i !== 4 && (i === 27 && (Vu(e, a), a = null, fa(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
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
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? l.insertBefore(i, t) : l.appendChild(i), Vu(e, a), Oe = !0;
    else if (i !== 4 && (i === 27 && (Vu(e, a), a = null, fa(e.type) && (l = e.stateNode)), e = e.child, e !== null))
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
      for (var a = e.type, i = t.attributes; i.length; )
        t.removeAttributeNode(i[0]);
      zt(t, a, l), t[bt] = e, t[Lt] = l;
    } catch (n) {
      Ge(e, e.return, n);
    }
  }
  var qu = !1, Zt = null;
  function Pf(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (qu = !0);
  }
  var xl = null;
  function eh() {
    var e = xl;
    return xl = null, e;
  }
  var Ut = 0;
  function xi(e, t, l, a, i) {
    return Ut = 0, th(
      e.child,
      t,
      l,
      a,
      i
    );
  }
  function th(e, t, l, a, i) {
    for (var n = !1; e !== null; ) {
      if (e.tag === 5) {
        var s = e.stateNode;
        if (a !== null) {
          var c = Br(s);
          a.push(c), c.view && (n = !0);
        } else
          n || Br(s).view && (n = !0);
        qu = !0, ep(
          s,
          Ut === 0 ? t : t + "_" + Ut,
          l
        ), Ut++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || th(
        e.child,
        t,
        l,
        a,
        i
      ) && (n = !0));
      e = e.sibling;
    }
    return n;
  }
  function bl(e, t) {
    for (; e !== null; )
      e.tag === 5 ? tp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || bl(
        e.child,
        t
      )), e = e.sibling;
  }
  function Qu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Qu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(d(544));
          var l = t.name;
          t = Ol(t.default, t.share), t !== "none" && (xi(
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
      var l = e.stateNode, a = e.memoizedProps, i = _l(a, l), n = Ol(
        a.default,
        l.paired ? a.share : a.enter
      );
      n !== "none" ? xi(e, i, n, null, !1) ? (Qu(e), l.paired || t || Ei(e, a.onEnter)) : bl(e.child, !1) : Qu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ar(e, t), e = e.sibling;
    else Qu(e);
  }
  function ir(e) {
    if (Zt !== null && Zt.size !== 0) {
      var t = Zt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var i = t.get(a);
                if (i !== void 0) {
                  var n = Ol(
                    l.default,
                    l.share
                  );
                  if (n !== "none" && (xi(
                    e,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = e.stateNode, i.paired = n, n.paired = i, Ei(e, l.onShare)) : bl(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            ir(e);
          }
          e = e.sibling;
        }
    }
  }
  function nr(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = _l(t, e.stateNode), a = Zt !== null ? Zt.get(l) : void 0, i = Ol(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      i !== "none" && (xi(e, l, i, null, !1) ? a !== void 0 ? (i = e.stateNode, a.paired = i, i.paired = a, Zt.delete(l), Ei(e, t.onShare)) : Ei(e, t.onExit) : bl(e.child, !1)), Zt !== null && ir(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        nr(e), e = e.sibling;
    else
      Zt !== null && ir(e);
  }
  function lh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = _l(t, e.stateNode);
        t = Ol(t.default, t.update), e.flags &= -5, t !== "none" && xi(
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
  function Xu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, bl(e.child, !1), ur(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Xu(e), e = e.sibling;
    else ur(e);
  }
  function ah(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? bl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && ah(e), e = e.sibling;
  }
  function sr(e, t, l, a, i, n, s) {
    for (var c = !1; t !== null; ) {
      if (t.tag === 5) {
        var g = t.stateNode;
        if (n !== null && Ut < n.length) {
          var N = n[Ut], O = Br(g);
          (N.view || O.view) && (c = !0);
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
        (e.flags & 4) !== 0 && ep(
          g,
          Ut === 0 ? l : l + "_" + Ut,
          i
        ), c && (e.flags & 4) !== 0 || (xl === null && (xl = []), xl.push(
          g,
          Ut === 0 ? a : a + "_" + Ut,
          t.memoizedProps
        )), Ut++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && s ? e.flags |= t.flags & 32 : sr(
        e,
        t.child,
        l,
        a,
        i,
        n,
        s
      ) && (c = !0));
      t = t.sibling;
    }
    return c;
  }
  function ih(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, i = _l(l, a), n = Ol(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var c = e.child;
        Ut = 0, i = sr(
          a,
          c,
          i,
          i,
          n,
          s,
          !1
        ), (e.flags & 4) !== 0 && i && Ei(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ih(e);
      e = e.sibling;
    }
  }
  var gt = !1, Re = !1, yl = !1, or = !1, nh = typeof WeakSet == "function" ? WeakSet : Set, mt = null, vl = !1, wn = !1, Ku = !1, rr = !1;
  function Dg(e, t, l) {
    if (e = e.containerInfo, Lr = Di, e = od(e), Js(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var i = a.getSelection && a.getSelection();
          if (i && i.rangeCount !== 0) {
            a = i.anchorNode;
            var n = i.anchorOffset, s = i.focusNode;
            i = i.focusOffset;
            try {
              a.nodeType, s.nodeType;
            } catch {
              a = null;
              break e;
            }
            var c = 0, g = -1, N = -1, O = 0, H = 0, M = e, _ = null;
            t: for (; ; ) {
              for (var K; M !== a || n !== 0 && M.nodeType !== 3 || (g = c + n), M !== s || i !== 0 && M.nodeType !== 3 || (N = c + i), M.nodeType === 3 && (c += M.nodeValue.length), (K = M.firstChild) !== null; )
                _ = M, M = K;
              for (; ; ) {
                if (M === e) break t;
                if (_ === a && ++O === n && (g = c), _ === s && ++H === i && (N = c), (K = M.nextSibling) !== null) break;
                M = _, _ = M.parentNode;
              }
              M = K;
            }
            a = g === -1 || N === -1 ? null : { start: g, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Dr = { focusedElem: e, selectionRange: a }, Di = !1, l = (l & 335544064) === l, mt = t, t = l ? 9270 : 1024; mt !== null; ) {
      if (e = mt, l && (a = e.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          l && nr(a[n]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Pf(e), Ju(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && nr(a), Ju(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Pf(e), Ju(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, mt = a) : (l && lh(e), Ju(l));
      }
    }
    Zt = null;
  }
  function Ju(e) {
    for (; mt !== null; ) {
      var t = mt, l = e, a = t.alternate, i = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && a !== null) {
            l = void 0, i = a.memoizedProps, a = a.memoizedState;
            var n = t.stateNode;
            try {
              var s = Ba(
                t.type,
                i
              );
              l = n.getSnapshotBeforeUpdate(
                s,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              Ge(t, t.return, c);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              Vr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Vr(a);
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
          l && a !== null && (l = _l(
            a.memoizedProps,
            a.stateNode
          ), i = t.memoizedProps, i = Ol(i.default, i.update), i !== "none" && xi(
            a,
            l,
            i,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(d(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, mt = a;
        break;
      }
      mt = t.return;
    }
  }
  function uh(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        jl(e, l), a & 4 && Sn(5, l);
        break;
      case 1:
        if (jl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (s) {
              Ge(l, l.return, s);
            }
          else {
            var i = Ba(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                i,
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
            Ge(l, l.return, s);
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
        if (a = l.memoizedState !== null || gt, !a) {
          var n = t !== null && t.memoizedState !== null || Re;
          t = gt, i = Re, gt = a, (Re = n) && !i ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), ol(
            e,
            l,
            a
          )) : jl(e, l), gt = t, Re = i;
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
            var i = e.stateNode, n = e.memoizedProps.style, s = n != null && n.hasOwnProperty("display") ? n.display : null;
            i.style.display = s == null || typeof s == "boolean" ? "" : ("" + s).trim();
          }
        } catch (g) {
          Ge(e, e.return, g);
        }
        dr(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Oe = !0;
        } catch (g) {
          Ge(e, e.return, g);
        }
        break;
      case 18:
        try {
          var c = e.stateNode;
          t ? Ph(c, !0) : Ph(e.stateNode, !1);
        } catch (g) {
          Ge(e, e.return, g);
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
    t !== null && (e.alternate = null, oh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Pn(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var $e = null, Ht = !1;
  function ul(e, t, l) {
    for (l = l.child; l !== null; )
      rh(e, t, l), l = l.sibling;
  }
  function rh(e, t, l) {
    if (r && typeof r.onCommitFiberUnmount == "function")
      try {
        r.onCommitFiberUnmount(Ql, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Re || St(l, t), ul(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Re && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Re || St(l, t), zn(l);
        var a = $e, i = Ht;
        fa(l.type) && ($e = l.stateNode, Ht = !1), ul(
          e,
          t,
          l
        ), hp(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), $e = a, Ht = i;
        break;
      case 5:
        Re || St(l, t), zn(l);
      case 6:
        if (l.tag === 6 && zn(l), a = $e, i = Ht, $e = null, ul(
          e,
          t,
          l
        ), $e = a, Ht = i, $e !== null)
          if (Ht)
            try {
              ($e.nodeType === 9 ? $e.body : $e.nodeName === "HTML" ? $e.ownerDocument.body : $e).removeChild(l.stateNode), Oe = !0;
            } catch (n) {
              Ge(
                l,
                t,
                n
              );
            }
          else
            try {
              $e.removeChild(l.stateNode), Oe = !0;
            } catch (n) {
              Ge(
                l,
                t,
                n
              );
            }
        break;
      case 18:
        $e !== null && (Ht ? (e = $e, Fh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Ui(e)) : Fh($e, l.stateNode));
        break;
      case 4:
        a = $e, i = Ht, $e = l.stateNode.containerInfo, Ht = !0, ul(
          e,
          t,
          l
        ), $e = a, Ht = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        na(2, l, t), Re || na(4, l, t), ul(
          e,
          t,
          l
        );
        break;
      case 1:
        Re || (St(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Wf(
          l,
          t,
          a
        )), ul(
          e,
          t,
          l
        );
        break;
      case 21:
        ul(
          e,
          t,
          l
        );
        break;
      case 22:
        Re = (a = Re) || l.memoizedState !== null, ul(
          e,
          t,
          l
        ), Re = a;
        break;
      case 30:
        St(l, t), ul(
          e,
          t,
          l
        );
        break;
      case 7:
        Re || St(l, t), ul(
          e,
          t,
          l
        );
        break;
      default:
        ul(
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
        Ui(e);
      } catch (l) {
        Ge(t, t.return, l);
      }
    }
  }
  function dh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ui(e);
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
        return t === null && (t = e.stateNode = new nh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nh()), t;
      default:
        throw Error(d(435, e.tag));
    }
  }
  function Wu(e, t) {
    var l = Ug(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var i = Jg.bind(null, e, a);
        a.then(i, i);
      }
    });
  }
  function Ot(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var n = a[i], s = e, c = t, g = c;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 27:
              if (fa(g.type)) {
                $e = g.stateNode, Ht = !1;
                break e;
              }
              break;
            case 5:
              $e = g.stateNode, Ht = !1;
              break e;
            case 3:
            case 4:
              $e = g.stateNode.containerInfo, Ht = !0;
              break e;
          }
          g = g.return;
        }
        if ($e === null) throw Error(d(160));
        rh(s, c, n), $e = null, Ht = !1, s = n.alternate, s !== null && (s.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        fh(t, e, l), t = t.sibling;
  }
  var sl = null;
  function fh(e, t, l) {
    var a = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var n = 0; n < a.length; n++) {
            var s = a[n];
            s.ref.impl = s.nextImpl;
          }
        Ot(t, e, l), Ct(e), i & 4 && (na(3, e, e.return), Sn(3, e), na(5, e, e.return));
        break;
      case 1:
        Ot(t, e, l), Ct(e), i & 512 && (Re || a === null || St(a, a.return)), i & 64 && gt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (n = sl, Ot(t, e, l), Ct(e), i & 512 && (Re || a === null || St(a, a.return)), i & 4)
          if (i = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (gt)
                  e.stateNode = Wh(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, i = n.ownerDocument || n;
                    t: switch (t) {
                      case "title":
                        a = i.getElementsByTagName("title")[0], (!a || a[Wi] || a[bt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(t), i.head.insertBefore(
                          a,
                          i.querySelector("head > title")
                        )), zt(a, t, l), a[bt] = e, ht(a), t = a;
                        break e;
                      case "link":
                        if (n = yp(
                          "link",
                          "href",
                          i
                        ).get(t + (l.href || ""))) {
                          for (s = 0; s < n.length; s++)
                            if (a = n[s], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              n.splice(s, 1);
                              break t;
                            }
                        }
                        a = i.createElement(t), zt(a, t, l), i.head.appendChild(a);
                        break;
                      case "meta":
                        if (n = yp(
                          "meta",
                          "content",
                          i
                        ).get(t + (l.content || ""))) {
                          for (s = 0; s < n.length; s++)
                            if (a = n[s], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              n.splice(s, 1);
                              break t;
                            }
                        }
                        a = i.createElement(t), zt(a, t, l), i.head.appendChild(a);
                        break;
                      default:
                        throw Error(d(468, t));
                    }
                    a[bt] = e, ht(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                gt || Wr(n, e.type, e.stateNode);
            else
              e.stateNode = bp(
                n,
                l,
                e.memoizedProps
              );
          else
            i !== l ? (i === null ? (t = a.stateNode, t === null || Re || t.parentNode.removeChild(t)) : i.count--, l === null ? gt || Wr(n, e.type, e.stateNode) : bp(n, l, e.memoizedProps)) : l === null && e.stateNode !== null && er(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Ot(t, e, l), Ct(e), i & 512 && (Re || a === null || St(a, a.return)), a !== null && i & 4 && er(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = yl, yl = !1, Ot(t, e, l), yl = n, Ct(e), i & 512 && (Re || a === null || St(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Pa(t, ""), Oe = !0;
          } catch (O) {
            Ge(e, e.return, O);
          }
        }
        i & 4 && e.stateNode != null && (t = e.memoizedProps, er(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), i & 1024 && (or = !0);
        break;
      case 6:
        if (Ot(t, e, l), Ct(e), i & 4) {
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
        if (Oe = !1, cs = null, n = sl, sl = Cn(t.containerInfo), Ot(t, e, l), sl = n, Ct(e), i & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Ui(t.containerInfo);
          } catch (O) {
            Ge(e, e.return, O);
          }
        or && (or = !1, hh(e)), Oe = !1;
        break;
      case 4:
        i = yl, yl = gt, a = Oc(), n = sl, sl = Cn(
          e.stateNode.containerInfo
        ), Ot(t, e, l), Ct(e), sl = n, Oe && wn && (Ku = !0), Oe = a, yl = i;
        break;
      case 12:
        Ot(t, e, l), Ct(e);
        break;
      case 31:
        Ot(t, e, l), Ct(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Wu(e, t)));
        break;
      case 13:
        Ot(t, e, l), Ct(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Fu = Mt()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Wu(e, t)));
        break;
      case 22:
        n = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var c = gt, g = Re, N = yl;
        gt = c || n, yl = N || n, Re = g || s, Ot(t, e, l), Re = g, yl = N, gt = c, Ct(e), i & 8192 && (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || s || gt || Re || (t = s || Re, l = gt, a = Re, gt = n || gt, Re = t, ua(e, 2), gt = l, Re = a), !n && yl || cr(e, n)), i & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Wu(e, l))));
        break;
      case 19:
        Ot(t, e, l), Ct(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Wu(e, t)));
        break;
      case 30:
        i & 512 && (Re || a === null || St(a, a.return)), i = Oc(), n = wn, s = (l & 335544064) === l, c = e.memoizedProps, wn = s && Ol(
          c.default,
          c.update
        ) !== "none", Ot(t, e, l), Ct(e), s && a !== null && Oe && (e.flags |= 4), wn = n, Oe = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Re || a === null || St(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Ot(t, e, l), Ct(e);
    }
  }
  function Ct(e) {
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
        for (var i = e.return; i !== null; ) {
          if (Fo(i)) {
            var n = i.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if ($o(i)) break;
          i = i.return;
        }
        var s = a;
        if (l == null) throw Error(d(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, g = tr(e);
            Zu(
              e,
              g,
              c,
              s
            );
            break;
          case 5:
            var N = l.stateNode;
            l.flags & 32 && (Pa(N, ""), l.flags &= -33);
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
        hh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Di = !0, t.reset(), Di = !1), e = e.sibling;
      }
  }
  function bi(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        ph(t, e), t = t.sibling;
    else ih(t);
  }
  function ph(e, t) {
    var l = e.alternate;
    if (l === null) ar(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (rr = vl = !1, eh(), bi(t, e), !vl && !Ku) {
            if (e = xl, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var i = e[a + 1];
                tp(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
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
          bi(t, e);
          break;
        case 4:
          a = vl, vl = !1, bi(t, e), vl && (Ku = !0), vl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? ar(e, !1) : bi(t, e));
          break;
        case 30:
          a = vl, i = eh(), vl = !1, bi(t, e), vl && (e.flags |= 4);
          var n = e.memoizedProps, s = e.stateNode;
          t = _l(n, s), s = _l(l.memoizedProps, s);
          var c = Ol(n.default, n.update);
          c === "none" ? t = !1 : (n = l.memoizedState, l.memoizedState = null, l = e.child, Ut = 0, t = sr(
            e,
            l,
            t,
            s,
            c,
            n,
            !0
          ), Ut !== (n === null ? 0 : n.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ei(
            e,
            e.memoizedProps.onUpdate
          ), xl = i) : i !== null && (i.push.apply(i, xl), xl = i), vl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          bi(t, e);
      }
  }
  function jl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        uh(e, t.alternate, t), t = t.sibling;
  }
  function ua(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          na(4, l, l.return), ua(
            l,
            a
          );
          break;
        case 1:
          St(l, l.return);
          var i = l.stateNode;
          typeof i.componentWillUnmount == "function" && Wf(
            l,
            l.return,
            i
          ), ua(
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
          St(l, l.return), l.tag !== 5 && l.tag !== 27 || zn(l), ua(
            l,
            a
          );
          break;
        case 6:
          zn(l);
          break;
        case 26:
          St(l, l.return), i = l.stateNode, l.memoizedState !== null || i === null || Re || i.parentNode.removeChild(i), ua(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && ua(
            l,
            a
          );
          break;
        case 30:
          St(l, l.return), ua(
            l,
            a
          );
          break;
        case 7:
          St(l, l.return);
        default:
          ua(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function ol(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, i = e, n = t, s = n.flags, c = (l & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ol(
            i,
            n,
            l
          ), Sn(4, n);
          break;
        case 1:
          if (ol(
            i,
            n,
            l
          ), a = n, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (O) {
              Ge(a, a.return, O);
            }
          if (a = n, i = a.updateQueue, i !== null) {
            var g = a.stateNode;
            try {
              var N = i.shared.hiddenCallbacks;
              if (N !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < N.length; i++)
                  Dd(N[i], g);
            } catch (O) {
              Ge(a, a.return, O);
            }
          }
          c && s & 64 && Jf(n), ml(n, n.return);
          break;
        case 27:
          (l & 2) !== 0 && Ff(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || If(n), ol(
            i,
            n,
            l
          ), c && a === null && s & 4 && Po(n), ml(n, n.return);
          break;
        case 6:
          If(n);
          break;
        case 26:
          g = n.stateNode, n.memoizedState !== null || g === null || gt || Wr(
            Cn(g.ownerDocument),
            n.type,
            g
          ), ol(
            i,
            n,
            l
          ), c && a === null && s & 4 && Po(n), ml(n, n.return);
          break;
        case 12:
          ol(
            i,
            n,
            l
          );
          break;
        case 31:
          ol(
            i,
            n,
            l
          ), c && s & 4 && ch(i, n);
          break;
        case 13:
          ol(
            i,
            n,
            l
          ), c && s & 4 && dh(i, n);
          break;
        case 22:
          n.memoizedState === null && ol(
            i,
            n,
            l
          ), ml(n, n.return);
          break;
        case 30:
          ol(
            i,
            n,
            l
          ), ml(n, n.return);
          break;
        case 7:
          ml(n, n.return);
        default:
          ol(
            i,
            n,
            l
          );
      }
      t = t.sibling;
    }
  }
  function fr(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && rn(l));
  }
  function hr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && rn(e));
  }
  function tl(e, t, l, a) {
    var i = (l & 335544064) === l;
    if (t.subtreeFlags & (i ? 10262 : 10256))
      for (t = t.child; t !== null; )
        gh(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else i && ah(t);
  }
  function gh(e, t, l, a) {
    var i = (l & 335544064) === l;
    i && t.alternate === null && t.return !== null && t.return.alternate !== null && Xu(t);
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        tl(
          e,
          t,
          l,
          a
        ), n & 2048 && Sn(9, t);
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
        ), i && rr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && rn(n)));
        break;
      case 12:
        if (n & 2048) {
          tl(
            e,
            t,
            l,
            a
          ), n = t.stateNode;
          try {
            var s = t.memoizedProps, c = s.id, g = s.onPostCommit;
            typeof g == "function" && g(
              c,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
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
        s = t.stateNode, c = t.alternate, t.memoizedState !== null ? (i && c !== null && c.memoizedState === null && Xu(c), s._visibility & 2 ? tl(
          e,
          t,
          l,
          a
        ) : En(
          e,
          t
        )) : (i && c !== null && c.memoizedState !== null && Xu(t), s._visibility & 2 ? tl(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, yi(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && fr(c, t);
        break;
      case 24:
        tl(
          e,
          t,
          l,
          a
        ), n & 2048 && hr(t.alternate, t);
        break;
      case 30:
        i && (n = t.alternate, n !== null && (bl(n.child, !0), bl(t.child, !0))), tl(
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
  function yi(e, t, l, a, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = e, s = t, c = l, g = a, N = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          yi(
            n,
            s,
            c,
            g,
            i
          ), Sn(8, s);
          break;
        case 23:
          break;
        case 22:
          var O = s.stateNode;
          s.memoizedState !== null ? O._visibility & 2 ? yi(
            n,
            s,
            c,
            g,
            i
          ) : En(
            n,
            s
          ) : (O._visibility |= 2, yi(
            n,
            s,
            c,
            g,
            i
          )), i && N & 2048 && fr(
            s.alternate,
            s
          );
          break;
        case 24:
          yi(
            n,
            s,
            c,
            g,
            i
          ), i && N & 2048 && hr(s.alternate, s);
          break;
        default:
          yi(
            n,
            s,
            c,
            g,
            i
          );
      }
      t = t.sibling;
    }
  }
  function En(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, i = a.flags;
        switch (a.tag) {
          case 22:
            En(l, a), i & 2048 && fr(
              a.alternate,
              a
            );
            break;
          case 24:
            En(l, a), i & 2048 && hr(a.alternate, a);
            break;
          default:
            En(l, a);
        }
        t = t.sibling;
      }
  }
  var Ga = 8192;
  function Ya(e, t, l) {
    if (e.subtreeFlags & Ga)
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
        Ya(
          e,
          t,
          l
        ), e.flags & Ga && (e.memoizedState !== null ? V0(
          l,
          sl,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && zp(l, e)));
        break;
      case 5:
        Ya(
          e,
          t,
          l
        ), e.flags & Ga && (e = e.stateNode, (t & 335544128) === t && zp(l, e));
        break;
      case 3:
      case 4:
        var a = sl;
        sl = Cn(e.stateNode.containerInfo), Ya(
          e,
          t,
          l
        ), sl = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Ga, Ga = 16777216, Ya(
          e,
          t,
          l
        ), Ga = a) : Ya(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Ga) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var i = e.stateNode;
          i.paired = null, Zt === null && (Zt = /* @__PURE__ */ new Map()), Zt.set(a, i);
        }
        Ya(
          e,
          t,
          l
        );
        break;
      default:
        Ya(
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
  function Mn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          mt = a, yh(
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
        Mn(e), e.flags & 2048 && na(9, e, e.return);
        break;
      case 3:
        Mn(e);
        break;
      case 12:
        Mn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Iu(e)) : Mn(e);
        break;
      default:
        Mn(e);
    }
  }
  function Iu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          mt = a, yh(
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
          na(8, t, t.return), Iu(t);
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
    for (; mt !== null; ) {
      var l = mt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          na(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          rn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, mt = a;
      else
        e: for (l = e; mt !== null; ) {
          a = mt;
          var i = a.sibling, n = a.return;
          if (oh(a), a === l) {
            mt = null;
            break e;
          }
          if (i !== null) {
            i.return = n, mt = i;
            break e;
          }
          mt = n;
        }
    }
  }
  var Hg = {
    getCacheForType: function(e) {
      var t = yt(ut), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(ut).controller.signal;
    }
  }, Rg = typeof WeakMap == "function" ? WeakMap : Map, Ue = 0, qe = null, Se = null, we = 0, Be = 0, qt = null, sa = !1, vi = !1, pr = !1, Yl = 0, lt = 0, oa = 0, Va = 0, $u = 0, Qt = 0, ji = 0, Tn = null, Rt = null, gr = !1, Fu = 0, vh = 0, Pu = 1 / 0, es = null, ra = null, Pe = 0, rl = null, Za = null, Sl = 0, mr = 0, xr = null, jh = null, Si = null, zi = null, wi = null, Nn = 0, ts = null;
  function Xt() {
    return (Ue & 2) !== 0 && we !== 0 ? we & -we : J.T !== null ? Tr() : zc();
  }
  function Sh() {
    if (Qt === 0)
      if ((we & 536870912) === 0 || xe) {
        var e = xt;
        xt <<= 1, (xt & 3932160) === 0 && (xt = 262144), Qt = e;
      } else Qt = 536870912;
    return e = vt.current, e !== null && (e.flags |= 32), Qt;
  }
  function Ei(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = lp(
        _l(e.memoizedProps, l)
      )), zi === null && (zi = []), zi.push(t.bind(null, a));
    }
  }
  function Bt(e, t, l) {
    (e === qe && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (Mi(e, 0), ca(
      e,
      we,
      Qt,
      !1
    )), Ji(e, l), ((Ue & 2) === 0 || e !== qe) && (e === qe && ((Ue & 2) === 0 && (Va |= l), lt === 4 && ca(
      e,
      we,
      Qt,
      !1
    )), zl(e));
  }
  function zh(e, t, l) {
    if ((Ue & 6) !== 0) throw Error(d(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ki(e, t), i = a ? Yg(e, t) : yr(e, t, !0), n = a;
    do {
      if (i === 0) {
        vi && !a && ca(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, n && !Bg(l)) {
          i = yr(e, t, !1), n = !1;
          continue;
        }
        if (i === 2) {
          if (n = t, e.errorRecoveryDisabledLanes & n)
            var s = 0;
          else
            s = e.pendingLanes & -536870913, s = s !== 0 ? s : s & 536870912 ? 536870912 : 0;
          if (s !== 0) {
            t = s;
            e: {
              var c = e;
              i = Tn;
              var g = c.current.memoizedState.isDehydrated;
              if (g && (Mi(c, s).flags |= 256), s = yr(
                c,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (pr && !g) {
                  c.errorRecoveryDisabledLanes |= n, Va |= n, i = 4;
                  break e;
                }
                n = Rt, Rt = i, n !== null && (Rt === null ? Rt = n : Rt.push.apply(
                  Rt,
                  n
                ));
              }
              i = s;
            }
            if (n = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          Mi(e, 0), ca(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, n = i, n) {
            case 0:
            case 1:
              throw Error(d(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ca(
                a,
                t,
                Qt,
                !sa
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
          if ((t & 62914560) === t && (i = Fu + 300 - Mt(), 10 < i)) {
            if (ca(
              a,
              t,
              Qt,
              !sa
            ), $n(a, 0, !0) !== 0) break e;
            Sl = t, a.timeoutHandle = Rr(
              wh.bind(
                null,
                a,
                l,
                Rt,
                es,
                gr,
                t,
                Qt,
                Va,
                ji,
                sa,
                n,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break e;
          }
          wh(
            a,
            l,
            Rt,
            es,
            gr,
            t,
            Qt,
            Va,
            ji,
            sa,
            n,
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
  function wh(e, t, l, a, i, n, s, c, g, N, O, H, M, _) {
    e.timeoutHandle = -1;
    var K = t.subtreeFlags, F = (n & 335544064) === n;
    if (H = null, (F || K & 8192 || (K & 16785408) === 16785408) && (H = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: hl
    }, Zt = null, mh(
      t,
      n,
      H
    ), F && (K = H, F = e.containerInfo, F = (F.nodeType === 9 ? F : F.ownerDocument).__reactViewTransition, F != null && (K.count++, K.waitingForViewTransition = !0, K = Un.bind(K), F.finished.then(K, K))), K = (n & 62914560) === n ? Fu - Mt() : (n & 4194048) === n ? vh - Mt() : 0, K = Z0(
      H,
      K
    ), K !== null)) {
      Sl = n, e.cancelPendingCommit = K(
        Oh.bind(
          null,
          e,
          t,
          n,
          l,
          a,
          i,
          s,
          c,
          g,
          N,
          O,
          H,
          null,
          M,
          _
        )
      ), ca(e, n, s, !N);
      return;
    }
    Oh(
      e,
      t,
      n,
      l,
      a,
      i,
      s,
      c,
      g,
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
          var i = l[a], n = i.getSnapshot;
          i = i.value;
          try {
            if (!Yt(n(), i)) return !1;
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
  function ca(e, t, l, a) {
    t = bc(e, t), t &= ~$u, t &= ~Va, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var i = t; 0 < i; ) {
      var n = 31 - j(i), s = 1 << n;
      a[n] = -1, i &= ~s;
    }
    l !== 0 && vc(e, l, t);
  }
  function ls() {
    return (Ue & 6) === 0 ? (An(0), !1) : !0;
  }
  function br() {
    if (Se !== null) {
      if (Be === 0)
        var e = Se.return;
      else
        e = Se, Dl = ka = null, Mo(e), fi = null, fn = 0, e = Se;
      for (; e !== null; )
        Kf(e.alternate, e), e = e.return;
      Se = null;
    }
  }
  function Mi(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, r0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Sl = 0, br(), qe = e, Se = l = Cl(e.current, null), we = t, Be = 0, qt = null, sa = !1, vi = Ki(e, t), pr = !1, ji = Qt = $u = Va = oa = lt = 0, Rt = Tn = null, gr = !1, Yl = bc(e, t), cu(), l;
  }
  function Eh(e, t) {
    fe = null, J.H = Du, t === di || t === ju ? (t = _d(), Be = 3) : t === ho ? (t = _d(), Be = 4) : Be = t === Yo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, qt = t, Se === null && (lt = 1, Uu(
      e,
      $t(t, e.current)
    ));
  }
  function Mh() {
    var e = vt.current;
    return e === null ? !0 : (we & 4194048) === we ? Tt === null : (we & 62914560) === we || (we & 536870912) !== 0 ? e === Tt : !1;
  }
  function Th() {
    var e = J.H;
    return J.H = Du, e === null ? Du : e;
  }
  function Nh() {
    var e = J.A;
    return J.A = Hg, e;
  }
  function as() {
    lt = 4, sa || (we & 4194048) !== we && vt.current !== null || (vi = !0), (oa & 134217727) === 0 && (Va & 134217727) === 0 || qe === null || ca(
      qe,
      we,
      Qt,
      !1
    );
  }
  function yr(e, t, l) {
    var a = Ue;
    Ue |= 2;
    var i = Th(), n = Nh();
    (qe !== e || we !== t) && (es = null, Mi(e, t)), t = !1;
    var s = lt;
    e: do
      try {
        if (Be !== 0 && Se !== null) {
          var c = Se, g = qt;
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
              if (Be = 0, qt = null, Ti(e, c, g, N), l && vi) {
                s = 0;
                break e;
              }
              break;
            default:
              N = Be, Be = 0, qt = null, Ti(e, c, g, N);
          }
        }
        Gg(), s = lt;
        break;
      } catch (O) {
        Eh(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Dl = ka = null, Ue = a, J.H = i, J.A = n, Se === null && (qe = null, we = 0, cu()), s;
  }
  function Gg() {
    for (; Se !== null; ) Ah(Se);
  }
  function Yg(e, t) {
    var l = Ue;
    Ue |= 2;
    var a = Th(), i = Nh();
    qe !== e || we !== t ? (es = null, Pu = Mt() + 500, Mi(e, t)) : vi = Ki(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && Se !== null) {
          t = Se;
          var n = qt;
          t: switch (Be) {
            case 1:
              Be = 0, qt = null, Ti(e, t, n, 1);
              break;
            case 2:
            case 9:
              if (Ad(n)) {
                Be = 0, qt = null, kh(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || qe !== e || (Be = 7), zl(e);
              }, n.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              Ad(n) ? (Be = 0, qt = null, kh(t)) : (Be = 0, qt = null, Ti(e, t, n, 7));
              break;
            case 5:
              var s = null;
              switch (Se.tag) {
                case 26:
                  s = Se.memoizedState;
                case 5:
                case 27:
                  var c = Se;
                  if (s ? jp(s) : c.stateNode.complete) {
                    Be = 0, qt = null;
                    var g = c.sibling;
                    if (g !== null) Se = g;
                    else {
                      var N = c.return;
                      N !== null ? (Se = N, is(N)) : Se = null;
                    }
                    break t;
                  }
              }
              Be = 0, qt = null, Ti(e, t, n, 5);
              break;
            case 6:
              Be = 0, qt = null, Ti(e, t, n, 6);
              break;
            case 8:
              br(), lt = 6;
              break e;
            default:
              throw Error(d(462));
          }
        }
        Vg();
        break;
      } catch (O) {
        Eh(e, O);
      }
    while (!0);
    return Dl = ka = null, J.H = a, J.A = i, Ue = l, Se !== null ? 0 : (qe = null, we = 0, cu(), lt);
  }
  function Vg() {
    for (; Se !== null && !Ts(); )
      Ah(Se);
  }
  function Ah(e) {
    var t = Qf(e.alternate, e, Yl);
    e.memoizedProps = e.pendingProps, t === null ? is(e) : Se = t;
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
        a === pt && (xe ? (mu(a), a.tag === 5 && a.stateNode != null && (Qe = a.stateNode)) : (mu(a), xe = !0));
      default:
        Kf(l, t), t = Se = bd(t, Yl), t = Qf(l, t, Yl);
    }
    e.memoizedProps = e.pendingProps, t === null ? is(e) : Se = t;
  }
  function Ti(e, t, l, a) {
    Dl = ka = null, Mo(t), fi = null, fn = 0;
    var i = t.return;
    try {
      if (Ag(
        e,
        i,
        t,
        l,
        we
      )) {
        lt = 1, Uu(
          e,
          $t(l, e.current)
        ), Se = null;
        return;
      }
    } catch (n) {
      if (i !== null) throw Se = i, n;
      lt = 1, Uu(
        e,
        $t(l, e.current)
      ), Se = null;
      return;
    }
    t.flags & 32768 ? (xe || a === 1 ? e = !0 : vi || (we & 536870912) !== 0 ? e = !1 : (sa = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = vt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), _h(t, e)) : is(t);
  }
  function is(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        _h(
          t,
          sa
        );
        return;
      }
      e = t.return;
      var l = Cg(
        t.alternate,
        t,
        Yl
      );
      if (l !== null) {
        Se = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Se = t;
        return;
      }
      Se = t = e;
    } while (t !== null);
    lt === 0 && (lt = 5);
  }
  function _h(e, t) {
    do {
      var l = Lg(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Se = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Se = e;
        return;
      }
      Se = e = l;
    } while (e !== null);
    lt = 6, Se = null;
  }
  function Oh(e, t, l, a, i, n, s, c, g, N, O, H) {
    e.cancelPendingCommit = null;
    do
      ns();
    while (Pe !== 0);
    if ((Ue & 6) !== 0) throw Error(d(327));
    if (t !== null) {
      if (t === e.current) throw Error(d(177));
      e === qe && (Se = qe = null, we = 0), Za = t, rl = e, Sl = l, xr = i, jh = a, Zg(
        e,
        t,
        l,
        s,
        c,
        g,
        H
      );
    }
  }
  function Zg(e, t, l, a, i, n, s) {
    var c = t.lanes | t.childLanes;
    if (mr = c, c |= Ps, g1(
      e,
      l,
      c,
      a,
      i,
      n
    ), zi = null, (l & 335544064) === l ? (wi = xg(e), a = 10262) : (wi = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Wg(ja, function() {
      return zr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), qu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = J.T, J.T = null, i = W.p, W.p = 2, n = Ue, Ue |= 4;
      try {
        Dg(e, t, l);
      } finally {
        Ue = n, W.p = i, J.T = a;
      }
    }
    Pe = 1, qu ? Si = g0(
      s,
      e.containerInfo,
      wi,
      vr,
      jr,
      Qg,
      Sr,
      zr,
      qg
    ) : (vr(), jr(), Sr());
  }
  function qg(e) {
    if (Pe !== 0) {
      var t = rl.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Qg() {
    Pe === 3 && (Pe = 0, ph(Za, rl), Pe = 4);
  }
  function vr() {
    if (Pe === 1) {
      Pe = 0;
      var e = rl, t = Za, l = Sl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = J.T, J.T = null;
        var i = W.p;
        W.p = 2;
        var n = Ue;
        Ue |= 4;
        try {
          wn = Ku = !1, fh(t, e, l), l = Dr;
          var s = od(e.containerInfo), c = l.focusedElem, g = l.selectionRange;
          if (s !== c && c && c.ownerDocument && sd(
            c.ownerDocument.documentElement,
            c
          )) {
            if (g !== null && Js(c)) {
              var N = g.start, O = g.end;
              if (O === void 0 && (O = N), "selectionStart" in c)
                c.selectionStart = N, c.selectionEnd = Math.min(
                  O,
                  c.value.length
                );
              else {
                var H = c.ownerDocument || document, M = H && H.defaultView || window;
                if (M.getSelection) {
                  var _ = M.getSelection(), K = c.textContent.length, F = Math.min(g.start, K), he = g.end === void 0 ? F : Math.min(g.end, K);
                  !_.extend && F > he && (s = he, he = F, F = s);
                  var T = ud(
                    c,
                    F
                  ), v = ud(
                    c,
                    he
                  );
                  if (T && v && (_.rangeCount !== 1 || _.anchorNode !== T.node || _.anchorOffset !== T.offset || _.focusNode !== v.node || _.focusOffset !== v.offset)) {
                    var k = H.createRange();
                    k.setStart(T.node, T.offset), _.removeAllRanges(), F > he ? (_.addRange(k), _.extend(v.node, v.offset)) : (k.setEnd(v.node, v.offset), _.addRange(k));
                  }
                }
              }
            }
            for (H = [], _ = c; _ = _.parentNode; )
              _.nodeType === 1 && H.push({
                element: _,
                left: _.scrollLeft,
                top: _.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < H.length; c++) {
              var U = H[c];
              U.element.scrollLeft = U.left, U.element.scrollTop = U.top;
            }
          }
          Di = !!Lr, Dr = Lr = null;
        } finally {
          Ue = n, W.p = i, J.T = a;
        }
      }
      e.current = t, Pe = 2;
    }
  }
  function jr() {
    if (Pe === 2) {
      Pe = 0;
      var e = rl, t = Za, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = J.T, J.T = null;
        var a = W.p;
        W.p = 2;
        var i = Ue;
        Ue |= 4;
        try {
          uh(e, t.alternate, t);
        } finally {
          Ue = i, W.p = a, J.T = l;
        }
      }
      Pe = 3;
    }
  }
  function Sr() {
    if (Pe === 4 || Pe === 3) {
      Pe = 0;
      var e = Si;
      Si = null, Qn();
      var t = rl, l = Za, a = Sl, i = jh, n = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & n) !== 0 || (l.flags & n) !== 0 ? Pe = 5 : (Pe = 0, Za = rl = null, Ch(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (ra = null), ks(a), l = l.stateNode, r && typeof r.onCommitFiberRoot == "function")
        try {
          r.onCommitFiberRoot(
            Ql,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        l = J.T, n = W.p, W.p = 2, J.T = null;
        try {
          for (var s = t.onRecoverableError, c = 0; c < i.length; c++) {
            var g = i[c];
            s(g.value, {
              componentStack: g.stack
            });
          }
        } finally {
          J.T = l, W.p = n;
        }
      }
      if (i = zi, s = wi, wi = null, i !== null && (zi = null, s === null && (s = []), e !== null))
        for (g = 0; g < i.length; g++)
          l = (0, i[g])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (Sl & 3) !== 0 && ns(), zl(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === ts ? Nn++ : (Nn = 0, ts = t) : (Nn = 0, ts = null), An(0);
    }
  }
  function Ch(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, rn(t)));
  }
  function ns() {
    return Si !== null && (Si.skipTransition(), Si = null), vr(), jr(), Sr(), zr();
  }
  function zr() {
    if (Pe !== 5) return !1;
    var e = rl, t = mr;
    mr = 0;
    var l = ks(Sl), a = J.T, i = W.p;
    try {
      W.p = 32 > l ? 32 : l, J.T = null, l = xr, xr = null;
      var n = rl, s = Sl;
      if (Pe = 0, Za = rl = null, Sl = 0, (Ue & 6) !== 0) throw Error(d(331));
      var c = Ue;
      if (Ue |= 4, bh(n.current), gh(
        n,
        n.current,
        s,
        l
      ), Ue = c, An(0, !1), r && typeof r.onPostCommitFiberRoot == "function")
        try {
          r.onPostCommitFiberRoot(Ql, n);
        } catch {
        }
      return !0;
    } finally {
      W.p = i, J.T = a, Ch(e, t);
    }
  }
  function Lh(e, t, l) {
    t = $t(l, t), t = Go(e.stateNode, t, 2), e = ta(e, t, 2), e !== null && (Ji(e, 2), zl(e));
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ra === null || !ra.has(a))) {
            e = $t(l, e), l = kf(2), a = ta(t, l, 2), a !== null && (_f(
              l,
              a,
              t,
              e
            ), Ji(a, 2), zl(a));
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
      var i = /* @__PURE__ */ new Set();
      a.set(t, i);
    } else
      i = a.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(t, i));
    i.has(l) || (pr = !0, i.add(l), e = Xg.bind(null, e, t, l), t.then(e, e));
  }
  function Xg(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, qe === e && (we & l) === l && ((lt === 4 || lt === 3 && (we & 62914560) === we && 300 > Mt() - Fu) && (Ue & 2) === 0 ? Mi(e, 0) : $u |= l, ji === we && (ji = 0)), zl(e);
  }
  function Dh(e, t) {
    t === 0 && (t = yc()), e = Ta(e, t), e !== null && (Ji(e, t), zl(e));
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
        var a = e.stateNode, i = e.memoizedState;
        i !== null && (l = i.retryLane);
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
    return Vi(e, t);
  }
  var Ni = null, Ai = null, Er = !1, us = !1, Mr = !1, da = 0;
  function zl(e) {
    e !== Ai && e.next === null && (Ai === null ? Ni = Ai = e : Ai = Ai.next = e), us = !0, Er || (Er = !0, $g());
  }
  function An(e, t) {
    if (!Mr && us) {
      Mr = !0;
      do
        for (var l = !1, a = Ni; a !== null; ) {
          if (e !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var n = 0;
            else {
              var s = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - j(42 | e) + 1) - 1, n &= i & ~(s & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (l = !0, Bh(a, n));
          } else
            n = we, n = $n(
              a,
              a === qe ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || Ki(a, n) || (l = !0, Bh(a, n));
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
    us = Er = !1;
    var e = 0;
    da !== 0 && o0() && (e = da);
    for (var t = Mt(), l = null, a = Ni; a !== null; ) {
      var i = a.next, n = Hh(a, t);
      n === 0 ? (a.next = null, l === null ? Ni = i : l.next = i, i === null && (Ai = l)) : (l = a, (e !== 0 || (n & 3) !== 0) && (us = !0)), a = i;
    }
    Pe !== 0 && Pe !== 5 || An(e), da !== 0 && (da = 0);
  }
  function Hh(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, i = e.expirationTimes, n = e.pendingLanes & -62914561; 0 < n; ) {
      var s = 31 - j(n), c = 1 << s, g = i[s];
      g === -1 ? ((c & l) === 0 || (c & a) !== 0) && (i[s] = p1(c, t)) : g <= t && (e.expiredLanes |= c), n &= ~c;
    }
    if (t = qe, l = we, l = $n(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Zi(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Ki(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && Zi(a), ks(l)) {
        case 2:
        case 8:
          l = Qi;
          break;
        case 32:
          l = ja;
          break;
        case 268435456:
          l = Xi;
          break;
        default:
          l = ja;
      }
      return a = Rh.bind(null, e), l = Vi(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && Zi(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Rh(e, t) {
    if (Pe !== 0 && Pe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (ns() && e.callbackNode !== l)
      return null;
    var a = we;
    return a = $n(
      e,
      e === qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (zh(e, a, t), Hh(e, Mt()), e.callbackNode != null && e.callbackNode === l ? Rh.bind(null, e) : null);
  }
  function Bh(e, t) {
    if (ns()) return null;
    zh(e, t, !0);
  }
  function $g() {
    c0(function() {
      (Ue & 6) !== 0 ? Vi(
        qi,
        Ig
      ) : Uh();
    });
  }
  function Tr() {
    if (da === 0) {
      var e = Ca;
      e === 0 && (e = Fe, Fe <<= 1, (Fe & 261888) === 0 && (Fe = 256)), da = e;
    }
    return da;
  }
  function Gh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : lu(e);
  }
  function Fg(e, t, l, a, i) {
    if (t === "submit" && l && l.stateNode === i) {
      var n = Gh(
        (i[Lt] || null).action
      ), s = a.submitter;
      s && (t = (t = s[Lt] || null) ? Gh(t.formAction) : s.getAttribute("formAction"), t !== null && (n = t, s = null));
      var c = new uu(
        "action",
        "action",
        null,
        a,
        i
      );
      e.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (da !== 0) {
                  var g = new FormData(i, s);
                  Do(
                    l,
                    {
                      pending: !0,
                      data: g,
                      method: i.method,
                      action: n
                    },
                    null,
                    g
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), g = new FormData(i, s), Do(
                  l,
                  {
                    pending: !0,
                    data: g,
                    method: i.method,
                    action: n
                  },
                  n,
                  g
                ));
            },
            currentTarget: i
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
  nl(dd, "onAnimationEnd"), nl(fd, "onAnimationIteration"), nl(hd, "onAnimationStart"), nl("dblclick", "onDoubleClick"), nl("focusin", "onFocus"), nl("focusout", "onBlur"), nl(rg, "onTransitionRun"), nl(cg, "onTransitionStart"), nl(dg, "onTransitionCancel"), nl(pd, "onTransitionEnd"), $a("onMouseEnter", ["mouseout", "mouseover"]), $a("onMouseLeave", ["mouseout", "mouseover"]), $a("onPointerEnter", ["pointerout", "pointerover"]), $a("onPointerLeave", ["pointerout", "pointerover"]), wa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), wa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), wa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), wa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), wa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), wa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var kn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), t0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(kn)
  );
  function Yh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], i = a.event;
      a = a.listeners;
      e: {
        var n = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var c = a[s], g = c.instance, N = c.currentTarget;
            if (c = c.listener, g !== n && i.isPropagationStopped())
              break e;
            n = c, i.currentTarget = N;
            try {
              n(i);
            } catch (O) {
              ru(O);
            }
            i.currentTarget = null, n = g;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (c = a[s], g = c.instance, N = c.currentTarget, c = c.listener, g !== n && i.isPropagationStopped())
              break e;
            n = c, i.currentTarget = N;
            try {
              n(i);
            } catch (O) {
              ru(O);
            }
            i.currentTarget = null, n = g;
          }
      }
    }
  }
  function ze(e, t) {
    var l = t[Ec];
    l === void 0 && (l = t[Ec] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Vh(t, e, 2, !1), l.add(a));
  }
  function kr(e, t, l) {
    var a = 0;
    t && (a |= 4), Vh(
      l,
      e,
      a,
      t
    );
  }
  var ss = "_reactListening" + Math.random().toString(36).slice(2);
  function _r(e) {
    if (!e[ss]) {
      e[ss] = !0, Nc.forEach(function(l) {
        l !== "selectionchange" && (t0.has(l) || kr(l, !1, e), kr(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[ss] || (t[ss] = !0, kr("selectionchange", !1, t));
    }
  }
  function Vh(e, t, l, a) {
    switch (_p(t)) {
      case 2:
        var i = K0;
        break;
      case 8:
        i = J0;
        break;
      default:
        i = $r;
    }
    l = i.bind(
      null,
      t,
      l,
      e
    ), i = void 0, !Rs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), a ? i !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: i
    }) : e.addEventListener(t, l, !0) : i !== void 0 ? e.addEventListener(t, l, {
      passive: i
    }) : e.addEventListener(t, l, !1);
  }
  function Or(e, t, l, a, i) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var c = a.stateNode.containerInfo;
          if (c === i) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var g = s.tag;
              if ((g === 3 || g === 4) && s.stateNode.containerInfo === i)
                return;
              s = s.return;
            }
          for (; c !== null; ) {
            if (s = za(c), s === null) return;
            if (g = s.tag, g === 5 || g === 6 || g === 26 || g === 27) {
              a = n = s;
              continue e;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    Yc(function() {
      var N = n, O = Us(l), H = [];
      e: {
        var M = gd.get(e);
        if (M !== void 0) {
          var _ = uu, K = e;
          switch (e) {
            case "keypress":
              if (iu(l) === 0) break e;
            case "keydown":
            case "keyup":
              _ = B1;
              break;
            case "focusin":
              K = "focus", _ = Vs;
              break;
            case "focusout":
              K = "blur", _ = Vs;
              break;
            case "beforeblur":
            case "afterblur":
              _ = Vs;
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
              _ = qc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = T1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = q1;
              break;
            case dd:
            case fd:
            case hd:
              _ = k1;
              break;
            case pd:
              _ = X1;
              break;
            case "scroll":
            case "scrollend":
              _ = E1;
              break;
            case "wheel":
              _ = J1;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = O1;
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
              _ = V1;
              break;
            case "toggle":
            case "beforetoggle":
              _ = I1;
          }
          var F = (t & 4) !== 0, he = !F && (e === "scroll" || e === "scrollend"), T = F ? M !== null ? M + "Capture" : null : M;
          F = [];
          for (var v = N, k; v !== null; ) {
            var U = v;
            if (k = U.stateNode, U = U.tag, U !== 5 && U !== 26 && U !== 27 || k === null || T === null || (U = $i(v, T), U != null && F.push(
              _n(v, U, k)
            )), he) break;
            v = v.return;
          }
          0 < F.length && (M = new _(
            M,
            K,
            null,
            l,
            O
          ), H.push({ event: M, listeners: F }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (_ = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", _ && l !== Ds && (K = l.relatedTarget || l.fromElement) && (za(K) || K[Ja]))
            break e;
          (M || _) && (K = O.window === O ? O : (_ = O.ownerDocument) ? _.defaultView || _.parentWindow : window, M ? (_ = l.relatedTarget || l.toElement, M = N, _ = _ ? za(_) : null, _ !== null && (he = m(_), F = _.tag, _ !== he || F !== 5 && F !== 27 && F !== 6) && (_ = null)) : (M = null, _ = N), M !== _ && (F = qc, U = "onMouseLeave", T = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (F = Xc, U = "onPointerLeave", T = "onPointerEnter", v = "pointer"), he = M == null ? K : Ii(M), k = _ == null ? K : Ii(_), K = new F(
            U,
            v + "leave",
            M,
            l,
            O
          ), K.target = he, K.relatedTarget = k, U = null, za(O) === N && (F = new F(
            T,
            v + "enter",
            _,
            l,
            O
          ), F.target = k, F.relatedTarget = he, U = F), he = U, F = M && _ ? Ae(
            M,
            _,
            l0
          ) : null, M !== null && Zh(
            H,
            K,
            M,
            F,
            !1
          ), _ !== null && he !== null && Zh(
            H,
            he,
            _,
            F,
            !0
          )));
        }
        e: {
          if (M = N ? Ii(N) : window, _ = M.nodeName && M.nodeName.toLowerCase(), _ === "select" || _ === "input" && M.type === "file")
            var $ = ed;
          else if (Fc(M))
            if (td)
              $ = ug;
            else {
              $ = ig;
              var Ee = ag;
            }
          else
            _ = M.nodeName, !_ || _.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? N && Ls(N.elementType) && ($ = ed) : $ = ng;
          if ($ && ($ = $(e, N))) {
            Pc(
              H,
              $,
              l,
              O
            );
            break e;
          }
          Ee && Ee(e, M, N);
        }
        switch (Ee = N ? Ii(N) : window, e) {
          case "focusin":
            (Fc(Ee) || Ee.contentEditable === "true") && (ai = Ee, Ws = N, un = null);
            break;
          case "focusout":
            un = Ws = ai = null;
            break;
          case "mousedown":
            Is = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Is = !1, rd(H, l, O);
            break;
          case "selectionchange":
            if (og) break;
          case "keydown":
          case "keyup":
            rd(H, l, O);
        }
        var le;
        if (qs)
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
          li ? Ic(e, l) && (oe = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (oe = "onCompositionStart");
        oe && (Kc && l.locale !== "ko" && (li || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && li && (le = Vc()) : (Xl = O, Bs = "value" in Xl ? Xl.value : Xl.textContent, li = !0)), Ee = os(N, oe), 0 < Ee.length && (oe = new Qc(
          oe,
          e,
          null,
          l,
          O
        ), H.push({ event: oe, listeners: Ee }), le ? oe.data = le : (le = $c(l), le !== null && (oe.data = le)))), (le = F1 ? P1(e, l) : eg(e, l)) && (oe = os(N, "onBeforeInput"), 0 < oe.length && (Ee = new Qc(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), H.push({
          event: Ee,
          listeners: oe
        }), Ee.data = le)), Fg(
          H,
          e,
          N,
          l,
          O
        );
      }
      Yh(H, t);
    });
  }
  function _n(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function os(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var i = e, n = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || n === null || (i = $i(e, l), i != null && a.unshift(
        _n(e, i, n)
      ), i = $i(e, t), i != null && a.push(
        _n(e, i, n)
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
  function Zh(e, t, l, a, i) {
    for (var n = t._reactName, s = []; l !== null && l !== a; ) {
      var c = l, g = c.alternate, N = c.stateNode;
      if (c = c.tag, g !== null && g === a) break;
      c !== 5 && c !== 26 && c !== 27 || N === null || (g = N, i ? (N = $i(l, n), N != null && s.unshift(
        _n(l, N, g)
      )) : i || (N = $i(l, n), N != null && s.push(
        _n(l, N, g)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var a0 = /\r\n?/g, i0 = /\u0000|\uFFFD/g;
  function qh(e) {
    return (typeof e == "string" ? e : "" + e).replace(a0, `
`).replace(i0, "");
  }
  function Qh(e, t) {
    return t = qh(t), qh(e) === t;
  }
  function Ye(e, t, l, a, i, n) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Pa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Pa(e, "" + a);
        else return;
        break;
      case "className":
        tu(e, "class", a);
        break;
      case "tabIndex":
        tu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        tu(e, l, a);
        break;
      case "style":
        Bc(e, a, n);
        return;
      case "data":
        if (t !== "object") {
          tu(e, "data", a);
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
        a = lu(a), e.setAttribute(l, a);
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
          typeof n == "function" && (l === "formAction" ? (t !== "input" && Ye(e, t, "name", i.name, i, null), Ye(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Ye(e, t, "encType", i.encType, i, null), Ye(e, t, "method", i.method, i, null), Ye(e, t, "target", i.target, i, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = lu(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = hl);
        return;
      case "onScroll":
        a != null && ze("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ze("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(d(61));
          if (l = a.__html, l != null) {
            if (i.children != null) throw Error(d(60));
            (n != null ? n.__html : void 0) !== l && (e.innerHTML = l);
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
        l = lu(a), e.setAttributeNS(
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
        ze("beforetoggle", e), ze("toggle", e), eu(e, "popover", a);
        break;
      case "xlinkActuate":
        Al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Al(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Al(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Al(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        eu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = z1.get(l) || l, eu(e, l, a);
        else return;
    }
    Oe = !0;
  }
  function Cr(e, t, l, a, i, n) {
    switch (l) {
      case "style":
        Bc(e, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(d(61));
          if (l = a.__html, l != null) {
            if (i.children != null) throw Error(d(60));
            (n != null ? n.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Pa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Pa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ze("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ze("scrollend", e);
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
            if (l[0] === "o" && l[1] === "n" && (i = l.endsWith("Capture"), n = l.slice(2, i ? l.length - 7 : void 0), t = e[Lt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(n, t, i), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(n, a, i);
              break e;
            }
            Oe = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : eu(e, l, a);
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
        ze("error", e), ze("load", e);
        var a = !1, i = !1, n;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var s = l[n];
            if (s != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, t));
                default:
                  Ye(e, t, n, s, l, null);
              }
          }
        i && Ye(e, t, "srcSet", l.srcSet, l, null), a && Ye(e, t, "src", l.src, l, null);
        return;
      case "input":
        ze("invalid", e);
        var c = n = s = i = null, g = null, N = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var O = l[a];
            if (O != null)
              switch (a) {
                case "name":
                  i = O;
                  break;
                case "type":
                  s = O;
                  break;
                case "checked":
                  g = O;
                  break;
                case "defaultChecked":
                  N = O;
                  break;
                case "value":
                  n = O;
                  break;
                case "defaultValue":
                  c = O;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (O != null)
                    throw Error(d(137, t));
                  break;
                default:
                  Ye(e, t, a, O, l, null);
              }
          }
        Dc(
          e,
          n,
          c,
          g,
          N,
          s,
          i,
          !1
        );
        return;
      case "select":
        ze("invalid", e), a = s = n = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (c = l[i], c != null))
            switch (i) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                s = c;
                break;
              case "multiple":
                a = c;
              default:
                Ye(e, t, i, c, l, null);
            }
        t = n, l = s, e.multiple = !!a, t != null ? Fa(e, !!a, t, !1) : l != null && Fa(e, !!a, l, !0);
        return;
      case "textarea":
        ze("invalid", e), n = i = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (c = l[s], c != null))
            switch (s) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(d(91));
                break;
              default:
                Ye(e, t, s, c, l, null);
            }
        Hc(e, a, i, n);
        return;
      case "option":
        for (g in l)
          if (l.hasOwnProperty(g) && (a = l[g], a != null))
            switch (g) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ye(e, t, g, a, l, null);
            }
        return;
      case "dialog":
        ze("beforetoggle", e), ze("toggle", e), ze("cancel", e), ze("close", e);
        break;
      case "iframe":
      case "object":
        ze("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < kn.length; a++)
          ze(kn[a], e);
        break;
      case "image":
        ze("error", e), ze("load", e);
        break;
      case "details":
        ze("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        ze("error", e), ze("load", e);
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
                Ye(e, t, N, a, l, null);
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
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && Ye(e, t, c, a, l, null));
  }
  var n0 = {};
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
        var i = null, n = null, s = null, c = null, g = null, N = null, O = null;
        for (_ in l) {
          var H = l[_];
          if (l.hasOwnProperty(_) && H != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                g = H;
              default:
                a.hasOwnProperty(_) || Ye(e, t, _, null, a, H);
            }
        }
        for (var M in a) {
          var _ = a[M];
          if (H = l[M], a.hasOwnProperty(M) && (_ != null || H != null))
            switch (M) {
              case "type":
                _ !== H && (Oe = !0), n = _;
                break;
              case "name":
                _ !== H && (Oe = !0), i = _;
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
                _ !== H && (Oe = !0), c = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(d(137, t));
                break;
              default:
                _ !== H && Ye(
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
          c,
          g,
          N,
          O,
          n,
          i
        );
        return;
      case "select":
        _ = s = c = M = null;
        for (n in l)
          if (g = l[n], l.hasOwnProperty(n) && g != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                _ = g;
              default:
                a.hasOwnProperty(n) || Ye(
                  e,
                  t,
                  n,
                  null,
                  a,
                  g
                );
            }
        for (i in a)
          if (n = a[i], g = l[i], a.hasOwnProperty(i) && (n != null || g != null))
            switch (i) {
              case "value":
                n !== g && (Oe = !0), M = n;
                break;
              case "defaultValue":
                n !== g && (Oe = !0), c = n;
                break;
              case "multiple":
                n !== g && (Oe = !0), s = n;
              default:
                n !== g && Ye(
                  e,
                  t,
                  i,
                  n,
                  a,
                  g
                );
            }
        t = c, l = s, a = _, M != null ? Fa(e, !!l, M, !1) : !!a != !!l && (t != null ? Fa(e, !!l, t, !0) : Fa(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        _ = M = null;
        for (c in l)
          if (i = l[c], l.hasOwnProperty(c) && i != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, c, null, a, i);
            }
        for (s in a)
          if (i = a[s], n = l[s], a.hasOwnProperty(s) && (i != null || n != null))
            switch (s) {
              case "value":
                i !== n && (Oe = !0), M = i;
                break;
              case "defaultValue":
                i !== n && (Oe = !0), _ = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(d(91));
                break;
              default:
                i !== n && Ye(e, t, s, i, a, n);
            }
        Uc(e, M, _);
        return;
      case "option":
        for (var K in l)
          if (M = l[K], l.hasOwnProperty(K) && M != null && !a.hasOwnProperty(K))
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
                  a,
                  M
                );
            }
        for (g in a)
          if (M = a[g], _ = l[g], a.hasOwnProperty(g) && M !== _ && (M != null || _ != null))
            switch (g) {
              case "selected":
                M !== _ && (Oe = !0), e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Ye(
                  e,
                  t,
                  g,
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
          M = l[F], l.hasOwnProperty(F) && M != null && !a.hasOwnProperty(F) && Ye(e, t, F, null, a, M);
        for (N in a)
          if (M = a[N], _ = l[N], a.hasOwnProperty(N) && M !== _ && (M != null || _ != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(d(137, t));
                break;
              default:
                Ye(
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
      M = l[T], l.hasOwnProperty(T) && M != null && !a.hasOwnProperty(T) && Ye(e, t, T, null, a, M);
    for (H in a)
      M = a[H], _ = l[H], !a.hasOwnProperty(H) || M === _ || M == null && _ == null || Ye(e, t, H, M, a, _);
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
        var i = l[a], n = i.transferSize, s = i.initiatorType, c = i.duration;
        if (n && c && Xh(s)) {
          for (s = 0, c = i.responseEnd, a += 1; a < l.length; a++) {
            var g = l[a], N = g.startTime;
            if (N > c) break;
            var O = g.transferSize, H = g.initiatorType;
            O && Xh(H) && (g = g.responseEnd, s += O * (g < c ? 1 : (c - N) / (g - N)));
          }
          if (--a, t += 8 * (n + s) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Lr = null, Dr = null;
  function On(e) {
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
    return l = On(
      l
    ).createElement(e), l[bt] = a, l[Lt] = t, zt(l, e, t), ht(l), l;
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
  function fa(e) {
    return e === "head";
  }
  function Fh(e, t) {
    var l = t, a = 0;
    do {
      var i = l.nextSibling;
      if (e.removeChild(l), i && i.nodeType === 8)
        if (l = i.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(i), Ui(t);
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
          for (var n = l.firstChild; n; ) {
            var s = n.nextSibling, c = n.nodeName;
            n[Wi] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || l.removeChild(n), n = s;
          }
        } else
          l === "body" && Xr(e.ownerDocument.body);
      l = i;
    } while (l);
    Ui(t);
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
        for (var i = a = 0; i < t.length; i++) {
          var n = t[i];
          0 < n.width && 0 < n.height && a++;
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
  function g0(e, t, l, a, i, n, s, c, g) {
    var N = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var O = N.startViewTransition({
        update: function() {
          var M = N.defaultView, _ = M.navigation && M.navigation.transition, K = N.fonts.status;
          a();
          var F = [];
          if (K === "loaded" && (h0(N), N.fonts.status === "loading" && F.push(N.fonts.ready)), K = F.length, e !== null)
            for (var he = e.suspenseyImages, T = 0, v = 0; v < he.length; v++) {
              var k = he[v];
              if (!k.complete) {
                var U = k.getBoundingClientRect();
                if (0 < U.bottom && 0 < U.right && U.top < M.innerHeight && U.left < M.innerWidth) {
                  if (T += Sp(k), T > ds) {
                    F.length = K;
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
              new Promise(function($) {
                return setTimeout($, 500);
              })
            ]).then(i, i), (_ ? Promise.allSettled([_.finished, M]) : M).then(n, n);
          if (i(), _)
            return _.finished.then(
              n,
              n
            );
          n();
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
            var K = M[_], F = K.effect, he = F.pseudoElement;
            if (he != null && he.startsWith("::view-transition")) {
              H.push(K), K = F.getKeyframes();
              for (var T = he = void 0, v = !0, k = 0; k < K.length; k++) {
                var U = K[k], $ = U.width;
                if (he === void 0) he = $;
                else if (he !== $) {
                  v = !1;
                  break;
                }
                if ($ = U.height, T === void 0) T = $;
                else if (T !== $) {
                  v = !1;
                  break;
                }
                delete U.width, delete U.height, U.transform === "none" && delete U.transform;
              }
              v && he !== void 0 && T !== void 0 && (F.setKeyframes(K), v = getComputedStyle(
                F.target,
                F.pseudoElement
              ), v.width !== he || v.height !== T) && (v = K[0], v.width = he, v.height = T, v = K[K.length - 1], v.width = he, v.height = T, F.setKeyframes(K));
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
            M !== null && g(M);
          } finally {
            a(), i(), s();
          }
        }
      ), O.finished.finally(function() {
        for (var M = 0; M < H.length; M++)
          H[M].cancel();
        N.__reactViewTransition === O && (N.__reactViewTransition = null), c();
      }), O;
    } catch {
      return a(), i(), s(), null;
    }
  }
  function qa(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  qa.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : se({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, qa.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], i = 0; i < l.length; i++) {
      var n = l[i].effect;
      n !== null && n.target === e && n.pseudoElement === t && a.push(l[i]);
    }
    return a;
  }, qa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function lp(e) {
    return {
      name: e,
      group: new qa("group", e),
      imagePair: new qa("image-pair", e),
      old: new qa("old", e),
      new: new qa("new", e)
    };
  }
  function Kt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Kt.prototype.addEventListener = function(e, t, l) {
    var a = null, i = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (ip(n, e, t, l) === -1) {
        var s = this, c = t;
        l != null && typeof l != "boolean" && l.once === !0 && (c = function(g) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, g) : t.handleEvent(g);
        }), a !== null && (i = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", i, { once: !0 }), i = a.removeEventListener.bind(a, "abort", i)), a = ki(l), n.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: c,
          cleanup: i
        }), E(
          this._fragmentFiber.child,
          !1,
          m0,
          e,
          c,
          a
        );
      }
      this._eventListeners = n;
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
    if (a !== null && (t = ip(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var i = a[t];
      l = i.attachedListener;
      var n = i.cleanup;
      i = ki(i.optionsOrUseCapture), E(
        this._fragmentFiber.child,
        !1,
        x0,
        e,
        l,
        i
      ), a.splice(t, 1), n !== null && n();
    }
  };
  function x0(e, t, l, a) {
    return P(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function ki(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function ap(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function ip(e, t, l, a) {
    if (e.length === 0) return -1;
    a = ap(a);
    for (var i = 0; i < e.length; i++) {
      var n = e[i];
      if (n.type === t && n.listener === l && ap(n.optionsOrUseCapture) === a)
        return i;
    }
    return -1;
  }
  Kt.prototype.dispatchEvent = function(e) {
    var t = D(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = P(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var i = 0; i < l.length; i++) {
          var n = l[i];
          a.addEventListener(
            n.type,
            n.attachedListener,
            ki(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (i = 0; i < l.length; i++)
          n = l[i], a.removeEventListener(
            n.type,
            n.attachedListener,
            ki(n.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Kt.prototype.focus = function(e) {
    E(
      this._fragmentFiber.child,
      !0,
      np,
      e,
      void 0,
      void 0
    );
  };
  function np(e, t) {
    return e.tag === 6 ? !1 : (e = P(e), A0(e, t));
  }
  Kt.prototype.focusLast = function(e) {
    var t = [];
    E(
      this._fragmentFiber.child,
      !0,
      Gr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !np(t[l], e); l--) ;
  };
  function Gr(e, t) {
    return t.push(e), !1;
  }
  Kt.prototype.blur = function() {
    var e = D(
      this._fragmentFiber
    );
    e !== null && (e = P(e), e = On(e).activeElement, e !== null && E(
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
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), E(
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
      t.delete(e), E(
        this._fragmentFiber.child,
        !1,
        v0,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < cl.length; l++) {
        var a = cl[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : cl[t++] = a;
      }
      cl.length = t;
    }
  };
  function v0(e, t) {
    return e.tag === 6 || (e = P(e), t.unobserve(e)), !1;
  }
  var cl = [], Yr = !1;
  function j0(e, t, l) {
    cl.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Yr || (Yr = !0, k0(function() {
      Yr = !1;
      var a = cl;
      cl = [];
      for (var i = 0; i < a.length; i++) {
        var n = a[i];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Kt.prototype.getClientRects = function() {
    var e = [];
    return E(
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
    var t = D(
      this._fragmentFiber
    );
    return t === null ? this : P(t).getRootNode(e);
  }, Kt.prototype.compareDocumentPosition = function(e) {
    var t = D(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    E(
      this._fragmentFiber.child,
      !1,
      Gr,
      l,
      void 0,
      void 0
    );
    var a = P(t);
    if (l.length === 0) {
      if (l = a, q(this._fragmentFiber)) {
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
      var i = a = l.compareDocumentPosition(e);
      return l === e ? i = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = pe(t)[1], l === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = P(l).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = P(l[0]), i = P(l[l.length - 1]);
    var n = q(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), c = i.compareDocumentPosition(e), g = s & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && n && s & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || n && i === e || g || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !n && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || z0(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function z0(e, t, l, a, i) {
    var n = za(i);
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
        return n = i.ownerDocument, i === n || i === n.documentElement || i === n.body;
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!n) && !(t = n === l) && (t = Ae(
      l,
      n,
      Je
    ), t === null ? t = !1 : (E(
      t,
      !0,
      Le,
      n,
      l
    ), n = de, de = null, t = n !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = Ae(
      a,
      n,
      Je
    ), t === null ? t = !1 : (E(
      t,
      !0,
      Ze,
      n,
      a
    ), n = de, ve = de = null, t = n !== null)), t) : !1;
  }
  function up(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Kt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(d(566));
    var t = [];
    E(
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
      if (a = l ? a[1] || a[0] || D(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = P(a), up(e, l);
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
      var i = t[a];
      i.tag === 6 ? (i = P(i), up(i, l)) : P(i).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function w0(e, t) {
    return e = P(e), sp(e, t), !1;
  }
  function sp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function op(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var i = l[a];
        e.addEventListener(
          i.type,
          i.attachedListener,
          ki(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(n) {
      for (var s = 0, c = 0; c < cl.length; c++) {
        var g = cl[c];
        (g.fragmentInstance !== t || g.observer !== n || g.instance !== e) && (cl[s++] = g);
      }
      cl.length = s, n.observe(e);
    }), sp(e, t));
  }
  function E0(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var i = l[a];
        e.removeEventListener(
          i.type,
          i.attachedListener,
          ki(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(n) {
      typeof n.rootMargin == "string" ? j0(
        t,
        n,
        e
      ) : n.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Vr(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Vr(l), Pn(l);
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
      var i = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Wi])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (n = e.getAttribute("rel"), n === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (n !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (n = e.getAttribute("src"), (n !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && n && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var n = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && e.getAttribute("name") === n)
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
  function Zr(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function qr(e) {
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
  function k0(e) {
    $h(function() {
      $h(function(t) {
        return e(t);
      });
    });
  }
  function fp(e, t, l) {
    switch (t = On(l), e) {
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
  function hp(e, t, l) {
    for (var a in l) {
      var i = l[a];
      l.hasOwnProperty(a) && i != null && Ye(e, t, a, null, n0, i);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === hl && (e.onclick = null), Pn(e);
  }
  function Xr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Pn(e);
  }
  var al = /* @__PURE__ */ new Map(), pp = /* @__PURE__ */ new Set();
  function Cn(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Vl = W.d;
  W.d = {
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
    var e = Vl.f(), t = ls();
    return e || t;
  }
  function O0(e) {
    var t = Wa(e);
    t !== null && t.tag === 5 && t.type === "form" ? mf(t) : Vl.r(e);
  }
  var _i = typeof document > "u" ? null : document;
  function gp(e, t, l) {
    var a = _i;
    if (a && typeof t == "string" && t) {
      var i = Wt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof l == "string" && (i += '[crossorigin="' + l + '"]'), pp.has(i) || (pp.add(i), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(i) === null && (t = a.createElement("link"), zt(t, "link", e), ht(t), a.head.appendChild(t)));
    }
  }
  function C0(e) {
    Vl.D(e), gp("dns-prefetch", e, null);
  }
  function L0(e, t) {
    Vl.C(e, t), gp("preconnect", e, t);
  }
  function D0(e, t, l) {
    Vl.L(e, t, l);
    var a = _i;
    if (a && e && t) {
      var i = 'link[rel="preload"][as="' + Wt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (i += '[imagesrcset="' + Wt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (i += '[imagesizes="' + Wt(
        l.imageSizes
      ) + '"]')) : i += '[href="' + Wt(e) + '"]';
      var n = i;
      switch (t) {
        case "style":
          n = Oi(e);
          break;
        case "script":
          n = Ci(e);
      }
      if (!(al.has(n) || (e = se(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), al.set(n, e), a.querySelector(i) !== null || t === "style" && a.querySelector(Ln(n)) || t === "script" && a.querySelector(Dn(n))))) {
        var s = a.createElement("link");
        zt(s, "link", e), t === "style" && (s[Fn] = !0, s.onload = s.onerror = function() {
          Tc(s);
        }), ht(s), a.head.appendChild(s);
      }
    }
  }
  function U0(e, t) {
    Vl.m(e, t);
    var l = _i;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', n = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = Ci(e);
      }
      if (!al.has(n) && (e = se({ rel: "modulepreload", href: e }, t), al.set(n, e), l.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Dn(n)))
              return;
        }
        a = l.createElement("link"), zt(a, "link", e), ht(a), l.head.appendChild(a);
      }
    }
  }
  function H0(e, t, l) {
    Vl.S(e, t, l);
    var a = _i;
    if (a && e) {
      var i = Ia(a).hoistableStyles, n = Oi(e);
      t = t || "default";
      var s = i.get(n);
      if (!s) {
        var c = { loading: 0, preload: null };
        if (s = a.querySelector(
          Ln(n)
        ))
          c.loading = 5;
        else {
          e = se(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = al.get(n)) && Kr(e, l);
          var g = s = a.createElement("link");
          ht(g), zt(g, "link", e), g._p = new Promise(function(N, O) {
            g.onload = N, g.onerror = O;
          }), g.addEventListener("load", function() {
            c.loading |= 1;
          }), g.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, rs(s, t, a);
        }
        s = {
          type: "stylesheet",
          instance: s,
          count: 1,
          state: c
        }, i.set(n, s);
      }
    }
  }
  function R0(e, t) {
    Vl.X(e, t);
    var l = _i;
    if (l && e) {
      var a = Ia(l).hoistableScripts, i = Ci(e), n = a.get(i);
      n || (n = l.querySelector(Dn(i)), n || (e = se({ src: e, async: !0 }, t), (t = al.get(i)) && Jr(e, t), n = l.createElement("script"), ht(n), zt(n, "link", e), l.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(i, n));
    }
  }
  function B0(e, t) {
    Vl.M(e, t);
    var l = _i;
    if (l && e) {
      var a = Ia(l).hoistableScripts, i = Ci(e), n = a.get(i);
      n || (n = l.querySelector(Dn(i)), n || (e = se({ src: e, async: !0, type: "module" }, t), (t = al.get(i)) && Jr(e, t), n = l.createElement("script"), ht(n), zt(n, "link", e), l.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(i, n));
    }
  }
  function mp(e, t, l, a) {
    var i = (i = nt.current) ? Cn(i) : null;
    if (!i) throw Error(d(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Oi(l.href), t = Ia(
          i
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Oi(l.href);
          var n = Ia(
            i
          ).hoistableStyles, s = n.get(e);
          if (s || (i = i.ownerDocument || i, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(e, s), (n = i.querySelector(
            Ln(e)
          )) ? n._p || (s.instance = n, s.state.loading = 5) : (n = al.get(e), n || (n = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, al.set(e, n)), G0(
            i,
            e,
            n,
            s.state
          ))), t && a === null)
            throw Error(d(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(d(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Ci(l), t = Ia(
          i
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
  function Oi(e) {
    return 'href="' + Wt(e) + '"';
  }
  function Ln(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function xp(e) {
    return se({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function G0(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Fn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Fn] = !0, t.onload = t.onerror = Tc.bind(null, t), zt(t, "link", l), ht(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Ci(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function Dn(e) {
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
            return t.instance = a, ht(a), a;
          var i = se({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ht(a), zt(a, "style", i), rs(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          i = Oi(l.href);
          var n = e.querySelector(
            Ln(i)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, ht(n), n;
          a = xp(l), (i = al.get(i)) && Kr(a, i), n = (e.ownerDocument || e).createElement("link"), ht(n);
          var s = n;
          return s._p = new Promise(function(c, g) {
            s.onload = c, s.onerror = g;
          }), zt(n, "link", a), t.state.loading |= 4, rs(n, l.precedence, e), t.instance = n;
        case "script":
          return n = Ci(l.src), (i = e.querySelector(
            Dn(n)
          )) ? (t.instance = i, ht(i), i) : (a = l, (i = al.get(n)) && (a = se({}, l), Jr(a, i)), e = e.ownerDocument || e, i = e.createElement("script"), ht(i), zt(i, "link", a), e.head.appendChild(i), t.instance = i);
        case "void":
          return null;
        default:
          throw Error(d(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, rs(a, l.precedence, e));
    return t.instance;
  }
  function rs(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = a.length ? a[a.length - 1] : null, n = i, s = 0; s < a.length; s++) {
      var c = a[s];
      if (c.dataset.precedence === t) n = c;
      else if (n !== i) break;
    }
    n ? n.parentNode.insertBefore(e, n.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Kr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Jr(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var cs = null;
  function yp(e, t, l) {
    if (cs === null) {
      var a = /* @__PURE__ */ new Map(), i = cs = /* @__PURE__ */ new Map();
      i.set(l, a);
    } else
      i = cs, a = i.get(l), a || (a = /* @__PURE__ */ new Map(), i.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), i = 0; i < l.length; i++) {
      var n = l[i];
      if (!(n[Wi] || n[bt] || e === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = n.getAttribute(t) || "";
        s = e + s;
        var c = a.get(s);
        c ? c.push(n) : a.set(s, [n]);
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
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Sp(t), e.suspenseyImages.push(t)), e = q0.bind(e), t.decode().then(e, e));
  }
  function V0(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var i = Oi(a.href), n = t.querySelector(
          Ln(i)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Un.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = n, ht(n);
          return;
        }
        n = t.ownerDocument || t, a = xp(a), (i = al.get(i)) && Kr(a, i), n = n.createElement("link"), ht(n);
        var s = n;
        s._p = new Promise(function(c, g) {
          s.onload = c, s.onerror = g;
        }), zt(n, "link", a), l.instance = n;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Un.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var ds = 0;
  function Z0(e, t) {
    return e.stylesheets && e.count === 0 && hs(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && hs(e, e.stylesheets), e.unsuspend) {
          var n = e.unsuspend;
          e.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ds === 0 && (ds = 62500 * s0());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && hs(e, e.stylesheets), e.unsuspend)) {
            var n = e.unsuspend;
            e.unsuspend = null, n();
          }
        },
        (e.imgBytes > ds ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(i);
      };
    } : null;
  }
  function wp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) hs(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Un() {
    this.count--, wp(this);
  }
  function q0() {
    this.imgCount--, wp(this);
  }
  var fs = null;
  function hs(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, fs = /* @__PURE__ */ new Map(), t.forEach(Q0, e), fs = null, Un.call(e));
  }
  function Q0(e, t) {
    if (!(t.state.loading & 4)) {
      var l = fs.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), fs.set(e, l);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < i.length; n++) {
          var s = i[n];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      i = t.instance, s = i.getAttribute("data-precedence"), n = l.get(s) || a, n === a && l.set(null, i), l.set(s, i), this.count++, a = Un.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), n ? n.parentNode.insertBefore(i, n.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Li = {
    $$typeof: ke,
    Provider: null,
    Consumer: null,
    _currentValue: z,
    _currentValue2: z,
    _threadCount: 0
  };
  function X0(e, t, l, a, i, n, s, c, g) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ns(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ns(0), this.hiddenUpdates = Ns(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = n, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = g, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ep(e, t, l, a, i, n, s, c, g, N, O, H) {
    return e = new X0(
      e,
      t,
      l,
      s,
      g,
      N,
      O,
      H,
      c
    ), t = 1, n === !0 && (t |= 24), n = Dt(3, null, null, t), e.current = n, n.stateNode = e, t = ro(), t.refCount++, e.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, po(n), e;
  }
  function Mp(e) {
    return e ? (e = ui, e) : ui;
  }
  function Tp(e, t, l, a, i, n) {
    i = Mp(i), a.context === null ? a.context = i : a.pendingContext = i, a = ea(t), a.payload = { element: l }, n = n === void 0 ? null : n, n !== null && (a.callback = n), l = ta(e, a, t), l !== null && (Bt(l, e, t), hn(l, e, t));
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
      var t = Ta(e, 67108864);
      t !== null && Bt(t, e, 67108864), Ir(e, 67108864);
    }
  }
  function kp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Xt();
      t = As(t);
      var l = Ta(e, t);
      l !== null && Bt(l, e, t), Ir(e, t);
    }
  }
  var Di = !0;
  function K0(e, t, l, a) {
    var i = J.T;
    J.T = null;
    var n = W.p;
    try {
      W.p = 2, $r(e, t, l, a);
    } finally {
      W.p = n, J.T = i;
    }
  }
  function J0(e, t, l, a) {
    var i = J.T;
    J.T = null;
    var n = W.p;
    try {
      W.p = 8, $r(e, t, l, a);
    } finally {
      W.p = n, J.T = i;
    }
  }
  function $r(e, t, l, a) {
    if (Di) {
      var i = Fr(a);
      if (i === null)
        Or(
          e,
          t,
          a,
          ps,
          l
        ), Op(e, a);
      else if (I0(
        i,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Op(e, a), t & 4 && -1 < W0.indexOf(e)) {
        for (; i !== null; ) {
          var n = Wa(i);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var s = Sa(n.pendingLanes);
                  if (s !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; s; ) {
                      var g = 1 << 31 - j(s);
                      c.entanglements[1] |= g, s &= ~g;
                    }
                    zl(n), (Ue & 6) === 0 && (Pu = Mt() + 500, An(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Ta(n, 2), c !== null && Bt(c, n, 2), ls(), Ir(n, 2);
            }
          if (n = Fr(a), n === null && Or(
            e,
            t,
            a,
            ps,
            l
          ), n === i) break;
          i = n;
        }
        i !== null && a.stopPropagation();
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
  var ps = null;
  function Pr(e) {
    if (ps = null, e = za(e), e !== null) {
      var t = m(e);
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
    return ps = e, null;
  }
  function _p(e) {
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
        switch (Xn()) {
          case qi:
            return 2;
          case Qi:
            return 8;
          case ja:
          case Kn:
            return 32;
          case Xi:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ec = !1, ha = null, pa = null, ga = null, Hn = /* @__PURE__ */ new Map(), Rn = /* @__PURE__ */ new Map(), ma = [], W0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Op(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ha = null;
        break;
      case "dragenter":
      case "dragleave":
        pa = null;
        break;
      case "mouseover":
      case "mouseout":
        ga = null;
        break;
      case "pointerover":
      case "pointerout":
        Hn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Rn.delete(t.pointerId);
    }
  }
  function Bn(e, t, l, a, i, n) {
    return e === null || e.nativeEvent !== n ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [i]
    }, t !== null && (t = Wa(t), t !== null && Ap(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function I0(e, t, l, a, i) {
    switch (t) {
      case "focusin":
        return ha = Bn(
          ha,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "dragenter":
        return pa = Bn(
          pa,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "mouseover":
        return ga = Bn(
          ga,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "pointerover":
        var n = i.pointerId;
        return Hn.set(
          n,
          Bn(
            Hn.get(n) || null,
            e,
            t,
            l,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return n = i.pointerId, Rn.set(
          n,
          Bn(
            Rn.get(n) || null,
            e,
            t,
            l,
            a,
            i
          )
        ), !0;
    }
    return !1;
  }
  function Cp(e) {
    var t = za(e.target);
    if (t !== null) {
      var l = m(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = p(l), t !== null) {
            e.blockedOn = t, wc(e.priority, function() {
              kp(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = b(l), t !== null) {
            e.blockedOn = t, wc(e.priority, function() {
              kp(l);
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
  function gs(e) {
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
        return t = Wa(l), t !== null && Ap(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Lp(e, t, l) {
    gs(e) && l.delete(t);
  }
  function $0() {
    ec = !1, ha !== null && gs(ha) && (ha = null), pa !== null && gs(pa) && (pa = null), ga !== null && gs(ga) && (ga = null), Hn.forEach(Lp), Rn.forEach(Lp);
  }
  function ms(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ec || (ec = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      $0
    )));
  }
  var xs = null;
  function Dp(e) {
    xs !== e && (xs = e, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        xs === e && (xs = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], i = e[t + 2];
          if (typeof a != "function") {
            if (Pr(a || l) === null)
              continue;
            break;
          }
          var n = Wa(l);
          n !== null && (e.splice(t, 3), t -= 3, Do(
            n,
            {
              pending: !0,
              data: i,
              method: l.method,
              action: a
            },
            a,
            i
          ));
        }
      }
    ));
  }
  function Ui(e) {
    function t(g) {
      return ms(g, e);
    }
    ha !== null && ms(ha, e), pa !== null && ms(pa, e), ga !== null && ms(ga, e), Hn.forEach(t), Rn.forEach(t);
    for (var l = 0; l < ma.length; l++) {
      var a = ma[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ma.length && (l = ma[0], l.blockedOn === null); )
      Cp(l), l.blockedOn === null && ma.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var i = l[a], n = l[a + 1], s = i[Lt] || null;
        if (typeof n == "function")
          s || Dp(l);
        else if (s) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (i = n, s = n[Lt] || null)
              c = s.formAction;
            else if (Pr(i) !== null) continue;
          } else c = s.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), Dp(l);
        }
      }
  }
  function Up() {
    function e(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(s) {
            return i = s;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      i !== null && (i(), i = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, i = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
      };
    }
  }
  function tc(e) {
    this._internalRoot = e;
  }
  bs.prototype.render = tc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(d(409));
    var l = t.current, a = Xt();
    Tp(l, a, e, t, null, null);
  }, bs.prototype.unmount = tc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Tp(e.current, 2, null, e, null, null), ls(), t[Ja] = null;
    }
  };
  function bs(e) {
    this._internalRoot = e;
  }
  bs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = zc();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ma.length && t !== 0 && t < ma[l].priority; l++) ;
      ma.splice(l, 0, e), l === 0 && Cp(e);
    }
  };
  var Hp = h.version;
  if (Hp !== "19.3.1")
    throw Error(
      d(
        527,
        Hp,
        "19.3.1"
      )
    );
  W.findDOMNode = function(e) {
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
    var ys = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ys.isDisabled && ys.supportsFiber)
      try {
        Ql = ys.inject(
          F0
        ), r = ys;
      } catch {
      }
  }
  return Yn.createRoot = function(e, t) {
    if (!f(e)) throw Error(d(299));
    var l = !1, a = "", i = Mf, n = Tf, s = Nf;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = Ep(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      i,
      n,
      s,
      Up
    ), e[Ja] = t.current, _r(e), new tc(t);
  }, Yn.hydrateRoot = function(e, t, l) {
    if (!f(e)) throw Error(d(299));
    var a = !1, i = "", n = Mf, s = Tf, c = Nf, g = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (i = l.identifierPrefix), l.onUncaughtError !== void 0 && (n = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (g = l.formState)), t = Ep(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      i,
      g,
      n,
      s,
      c,
      Up
    ), t.context = Mp(null), l = t.current, a = Xt(), a = As(a), i = ea(a), i.callback = null, ta(l, i, a), l = a, t.current.lanes = l, Ji(t, l), zl(t), e[Ja] = t.current, _r(e), new bs(t);
  }, Yn.version = "19.3.1", Yn;
}
var Kp;
function dm() {
  if (Kp) return ic.exports;
  Kp = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (h) {
        console.error(h);
      }
  }
  return o(), ic.exports = cm(), ic.exports;
}
var fm = dm();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hm = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), a1 = (...o) => o.filter((h, y, d) => !!h && h.trim() !== "" && d.indexOf(h) === y).join(" ").trim();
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
    children: m,
    iconNode: p,
    ...b
  }, w) => Ce.createElement(
    "svg",
    {
      ref: w,
      ...pm,
      width: h,
      height: h,
      stroke: o,
      strokeWidth: d ? Number(y) * 24 / Number(h) : y,
      className: a1("lucide", f),
      ...b
    },
    [
      ...p.map(([R, C]) => Ce.createElement(R, C)),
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
const Nt = (o, h) => {
  const y = Ce.forwardRef(
    ({ className: d, ...f }, m) => Ce.createElement(gm, {
      ref: m,
      iconNode: h,
      className: a1(`lucide-${hm(o)}`, d),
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
const i1 = Nt("Clock3", [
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
const n1 = Nt("Thermometer", [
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
]), Ss = (o, h) => {
  var d, f;
  const y = (d = o == null ? void 0 : o.states) == null ? void 0 : d[h];
  return !y || ["unavailable", "unknown"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
};
function Tm({ data: o, unit: h }) {
  const y = o.map((C) => ({ t: Date.parse(C.last_changed || C.last_updated || ""), v: Number(C.state) })).filter((C) => Number.isFinite(C.t) && Number.isFinite(C.v));
  if (y.length < 2) return /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let d = Math.min(...y.map((C) => C.v)), f = Math.max(...y.map((C) => C.v));
  d === f && (d -= 1, f += 1);
  const m = y[0].t, p = y[y.length - 1].t, b = (C) => 34 + (C - m) / Math.max(1, p - m) * 462, w = (C) => 162 - (C - d) / (f - d) * 139, R = y.map((C) => `${b(C.t)},${w(C.v)}`).join(" ");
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
    /* @__PURE__ */ u.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(m).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(p).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: h })
  ] }) });
}
function Nm({ sensor: o, hass: h, onClose: y }) {
  var q, pe, be, P;
  const [d, f] = He.useState(24), [m, p] = He.useState([]), [b, w] = He.useState(!1), [R, C] = He.useState(""), E = (q = h == null ? void 0 : h.states) == null ? void 0 : q[o.entityId], D = ((pe = E == null ? void 0 : E.attributes) == null ? void 0 : pe.unit_of_measurement) || "";
  return He.useEffect(() => {
    let de = !1;
    return (async () => {
      if (p([]), C(""), !o.entityId) {
        C("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(h != null && h.callApi)) {
        C("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      w(!0);
      try {
        const Le = /* @__PURE__ */ new Date(), Ze = new Date(Le.getTime() - d * 36e5), Je = "history/period/" + encodeURIComponent(Ze.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o.entityId) + "&end_time=" + encodeURIComponent(Le.toISOString()) + "&minimal_response&no_attributes", Ae = await h.callApi("GET", Je);
        de || p(Array.isArray(Ae == null ? void 0 : Ae[0]) ? Ae[0] : []);
      } catch (Le) {
        de || C("Historie konnte nicht geladen werden: " + (Le instanceof Error ? Le.message : "HA Recorder prüfen"));
      } finally {
        de || w(!1);
      }
    })(), () => {
      de = !0;
    };
  }, [o.entityId, d, h == null ? void 0 : h.callApi]), /* @__PURE__ */ u.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (de) => {
    de.target === de.currentTarget && y();
  }, children: /* @__PURE__ */ u.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + o.label, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ u.jsx("h3", { children: o.label || ((be = E == null ? void 0 : E.attributes) == null ? void 0 : be.friendly_name) || o.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: y, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(gc, { size: 19 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ u.jsx("strong", { children: Ss(h, o.entityId) })
      ] }),
      /* @__PURE__ */ u.jsx(ym, { size: 33 })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(mm, { size: 14 }),
        " ",
        ((P = E == null ? void 0 : E.attributes) == null ? void 0 : P.friendly_name) || o.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(i1, { size: 14 }),
        " ",
        E != null && E.last_changed ? new Date(E.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        /* @__PURE__ */ u.jsx(Mm, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ u.jsx("div", { children: [6, 24, 168].map((de) => /* @__PURE__ */ u.jsx("button", { type: "button", className: d === de ? "active" : "", onClick: () => f(de), children: de === 168 ? "7 Tage" : de + " h" }, de)) })
    ] }),
    b ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : R ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: R }) : /* @__PURE__ */ u.jsx(Tm, { data: m, unit: D }),
    /* @__PURE__ */ u.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const ba = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, Ri = (o, h, y) => o + (h - o) * y, vs = (o, h) => {
  const y = { x: Ri(ba.tl.x, ba.tr.x, o), y: Ri(ba.tl.y, ba.tr.y, o) }, d = { x: Ri(ba.bl.x, ba.br.x, o), y: Ri(ba.bl.y, ba.br.y, o) };
  return { x: Ri(y.x, d.x, h), y: Ri(y.y, d.y, h) };
}, Wp = (o) => o.map((h) => h.x.toFixed(2) + "," + h.y.toFixed(2)).join(" "), Ip = (o) => Math.max(0, Math.min(1, o));
function dl({ x: o, y: h, w: y = 20, h: d = 28, side: f = !1, lit: m = !0 }) {
  const p = f ? [[o, h], [o + y, h - 8], [o + y, h + d - 8], [o, h + d]] : [[o, h], [o + y, h + 5], [o + y, h + d + 5], [o, h + d]];
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("polygon", { points: p.map((b) => b.join(",")).join(" "), fill: m ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("polygon", { points: p.map((b) => b.join(",")).join(" "), fill: "#f3bd75", opacity: m ? ".15" : "0" }),
    f ? /* @__PURE__ */ u.jsx("path", { d: `M${o + y / 2} ${h - 4}v${d}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ u.jsx("path", { d: `M${o + y / 2} ${h + 2}v${d}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: f ? `M${o + 2} ${h + d - 2}l${y - 4} -7` : `M${o + 2} ${h + d - 2}l${y - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function Am({ a: o }) {
  const h = o.cols || 4, y = o.rows || 2, d = Ip(o.x / 100) * 0.7 + 0.08, f = Ip(o.y / 100) * 0.55 + 0.09, m = Math.min(h * 0.044, 0.96 - d), p = Math.min(y * 0.1, 0.97 - f), b = (R, C, E, D) => [vs(R, C), vs(R + E, C), vs(R + E, C + D), vs(R, C + D)], w = b(d, f, m, p);
  return /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("polygon", { points: Wp(w), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: h * y }, (R, C) => {
      const E = C % h, D = Math.floor(C / h), q = b(d + E * m / h, f + D * p / y, m / h, p / y);
      return /* @__PURE__ */ u.jsx("polygon", { points: Wp(q), fill: (D + E) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, C);
    }),
    /* @__PURE__ */ u.jsx("path", { d: `M${w[0].x} ${w[0].y}L${w[1].x} ${w[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function km({ device: o }) {
  const y = (o.houseAddons || []).filter((D) => D.enabled !== !1).filter((D) => D.kind === "pv"), d = "es-house-" + o.id.replace(/[^\w-]/g, ""), [f, m] = He.useState(() => (/* @__PURE__ */ new Date()).getHours());
  He.useEffect(() => {
    const D = window.setInterval(() => m((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(D);
  }, []);
  const p = o.houseImages, b = (p == null ? void 0 : p.mode) || "auto", w = (p == null ? void 0 : p.nightFrom) ?? 19, R = (p == null ? void 0 : p.dayFrom) ?? 7, C = w > R ? f >= w || f < R : f >= w && f < R, E = b === "day" ? (p == null ? void 0 : p.day) || (p == null ? void 0 : p.night) : b === "night" || C ? (p == null ? void 0 : p.night) || (p == null ? void 0 : p.day) : (p == null ? void 0 : p.day) || (p == null ? void 0 : p.night);
  return E ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("filter", { id: d + "-edgeblur", x: "-40", y: "-40", width: "560", height: "360", filterUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "13" }) }),
      /* @__PURE__ */ u.jsx("mask", { id: d + "-mask", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "480", height: "280", children: /* @__PURE__ */ u.jsx("rect", { x: "17", y: "16", width: "446", height: "248", rx: "26", fill: "#ffffff", filter: "url(#" + d + "-edgeblur)" }) })
    ] }),
    /* @__PURE__ */ u.jsx("image", { href: E, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + d + "-mask)" })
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
    Array.from({ length: 10 }, (D, q) => /* @__PURE__ */ u.jsx("path", { d: `M36 ${142 + q * 5.7}L245 ${194 + q * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, q)),
    Array.from({ length: 8 }, (D, q) => /* @__PURE__ */ u.jsx("path", { d: `M245 ${191 + q * 7.1}L348 ${147 + q * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, q)),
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
      /* @__PURE__ */ u.jsx(dl, { x: 98, y: 104, w: 13, h: 20 }),
      /* @__PURE__ */ u.jsx(dl, { x: 112, y: 108, w: 11, h: 19 })
    ] }),
    /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M179 145L179 111L201 96L222 119L222 156Z", fill: "#334a59", stroke: "#8da2aa", strokeWidth: "1.2" }),
      /* @__PURE__ */ u.jsx("path", { d: "M175 114L200 91L226 115L221 121L201 101L180 119Z", fill: "#576f79", stroke: "#a4b9bf", strokeWidth: "1.2" }),
      /* @__PURE__ */ u.jsx(dl, { x: 184, y: 120, w: 16, h: 22 }),
      /* @__PURE__ */ u.jsx(dl, { x: 202, y: 125, w: 14, h: 22 })
    ] }),
    /* @__PURE__ */ u.jsx("polygon", { points: "145,111 157,100 168,103 156,116", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx("polygon", { points: "158,115 170,104 180,107 168,119", fill: "#6d909e", stroke: "#c2d3d5", strokeWidth: ".9" }),
    /* @__PURE__ */ u.jsx(dl, { x: 54, y: 156, w: 21, h: 28 }),
    /* @__PURE__ */ u.jsx(dl, { x: 84, y: 164, w: 20, h: 28 }),
    /* @__PURE__ */ u.jsx(dl, { x: 132, y: 176, w: 21, h: 30 }),
    /* @__PURE__ */ u.jsx(dl, { x: 186, y: 189, w: 21, h: 30 }),
    /* @__PURE__ */ u.jsx("path", { d: "M159 182L175 187V232L159 228Z", fill: "#243845", stroke: "#dcab8b", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M160 182Q168 178 175 187", stroke: "#d7a07b", strokeWidth: "1.3", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "171", cy: "209", r: "1.6", fill: "#eacb9b" }),
    /* @__PURE__ */ u.jsx(dl, { x: 260, y: 191, w: 20, h: 29, side: !0 }),
    /* @__PURE__ */ u.jsx(dl, { x: 310, y: 170, w: 18, h: 29, side: !0 }),
    /* @__PURE__ */ u.jsx(dl, { x: 292, y: 123, w: 12, h: 19, side: !0, lit: !1 }),
    /* @__PURE__ */ u.jsx("polygon", { points: "27,174 81,157 115,171 61,190", fill: "#537b85", fillOpacity: ".38", stroke: "#7e9ba2", strokeWidth: "1" }),
    /* @__PURE__ */ u.jsx("path", { d: "M27 174V220M61 190V229M115 171V211", stroke: "#879a9d", strokeWidth: "2", opacity: ".85" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 168L81 183M63 162L99 176", stroke: "#a3bdbe", strokeOpacity: ".35" }),
    y.map((D) => /* @__PURE__ */ u.jsx(Am, { a: D }, D.id)),
    /* @__PURE__ */ u.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function u1({ type: o }) {
  return /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-2)", children: /* @__PURE__ */ u.jsx(_m, { type: o }) });
}
function _m({ type: o }) {
  const h = "#b58068", y = "#8ba4b5", d = "#5c7484", f = /* @__PURE__ */ u.jsx(u.Fragment, { children: /* @__PURE__ */ u.jsx("ellipse", { cx: "71", cy: "107", rx: "44", ry: "7", fill: "#050d15", opacity: ".32" }) }), m = (p, b, w = !1) => /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: w ? "M38 31L60 18H107L86 31Z" : "M30 43L53 30H111L88 43Z", fill: "#a0b1b8", stroke: "#d2dcd9", strokeWidth: "1.1" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M86 31L107 18V89L86 102Z" : "M88 43L111 30V93L88 106Z", fill: "#263a4a", stroke: "#637d8b", strokeWidth: "1.3" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M38 31H86V102H38Z" : "M30 43H88V106H30Z", fill: p, stroke: y, strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M38 31V102H43V37L86 37V31Z" : "M30 43V106H35V49L88 49V43Z", fill: "#ffffff", opacity: ".075" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M81 32H86V101H81Z" : "M83 44H88V105H83Z", fill: "#0b1d2b", opacity: ".21" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M42 37H82" : "M35 48H83", stroke: "#e8f1e8", opacity: ".38", strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M38 102H86L107 89" : "M30 106H88L111 93", fill: "none", stroke: "#121e2a", strokeWidth: "2", opacity: ".57" }),
    b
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
    [37, 52, 93, 108].map((p, b) => /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: `M${p} ${b % 2 === 0 ? 36 : 55}v-9`, fill: "none", stroke: "#839baa", strokeWidth: "3", strokeLinecap: "round" }),
      /* @__PURE__ */ u.jsx("ellipse", { cx: p, cy: b % 2 === 0 ? 26 : 45, rx: "4", ry: "2.5", fill: "#d0dbd9", stroke: "#91aaa9", strokeWidth: ".8" }),
      /* @__PURE__ */ u.jsx("path", { d: `M${p} ${b % 2 === 0 ? 26 : 45}v-6`, stroke: "#b9d1d1", strokeWidth: "2" })
    ] }, b)),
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
    Array.from({ length: 8 }, (p, b) => /* @__PURE__ */ u.jsx("path", { d: "M87 61L93 44L101 50L92 68Z", fill: "#a2c2cb", stroke: "#446679", strokeWidth: ".8", transform: `rotate(${b * 45} 87 69)` }, b)),
    /* @__PURE__ */ u.jsx("circle", { cx: "87", cy: "69", r: "7", fill: "#d2e0e0" }),
    /* @__PURE__ */ u.jsx("path", { d: "M25 92Q68 77 119 95", stroke: "#4ab7d0", strokeWidth: "2", fill: "none", opacity: ".55" })
  ] });
  if (o === "wassertank") return /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M32 36Q32 29 72 29Q111 29 111 36V88Q111 103 72 104Q32 104 32 88Z", fill: "#345b6c", stroke: "#a3bbc4", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 40Q72 53 106 40V86Q103 99 72 100Q40 100 37 86Z", fill: "#568b96", opacity: ".35" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 68Q72 79 106 68V88Q103 99 72 100Q40 99 37 88Z", fill: "#2c90aa", fillOpacity: ".65" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 68Q72 80 106 68", fill: "none", stroke: "#9cdef0", strokeWidth: "1.7" }),
    [49, 61, 73, 86].map((p) => /* @__PURE__ */ u.jsx("path", { d: `M34 ${p}Q72 ${p + 13} 109 ${p}`, fill: "none", stroke: "#afc7c9", strokeOpacity: ".36", strokeWidth: "1.8" }, p)),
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
  if (o === "waermepumpe") return m("#7d949e", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "36", y: "49", width: "45", height: "49", rx: "3", fill: "#354d5e", stroke: "#a1bbc4", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "72", r: "19", fill: "#172f40", stroke: "#a4bdc4", strokeWidth: "2.5" }),
    Array.from({ length: 5 }, (p, b) => /* @__PURE__ */ u.jsx("path", { d: "M58 67Q66 49 73 60L60 75Z", fill: "#91afbb", transform: `rotate(${b * 72} 58 72)` }, b)),
    /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "72", r: "4", fill: "#d2e1e3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M94 61L103 57M94 67L103 63M94 73L103 69", stroke: "#718e9d" })
  ] }));
  if (o === "batteriespeicher") return m("#536b79", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "39", y: "51", width: "39", height: "43", rx: "4", fill: "#243f4e", stroke: "#8aa7b0", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 79V64H72V79Z", fill: "#68b49f", fillOpacity: ".22", stroke: "#79cbbb" }),
    /* @__PURE__ */ u.jsx("path", { d: "M49 73H65M59 68L65 73L59 78", stroke: "#9ee6bf", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "79", cy: "95", r: "3", fill: "#8cdbc0" })
  ] }), !0);
  if (o === "wechselrichter") return m("#647f89", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "51", width: "42", height: "30", rx: "3", fill: "#1e3949", stroke: "#8da9b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M42 70C49 56 56 80 63 68S75 62 77 66", fill: "none", stroke: "#78d8bf", strokeWidth: "2.6" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "54", cy: "91", r: "3", fill: "#83d3b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M68 90H78", stroke: "#b0c5ca" })
  ] }));
  if (o === "stromzaehler") return m("#6a8191", /* @__PURE__ */ u.jsxs("g", { children: [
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
  if (o === "verbraucher") return m("#516c7d", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "53", width: "41", height: "31", rx: "3", fill: "#2e4657", stroke: "#9fbdc4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 74L53 62L62 71L71 59", stroke: "#f3c58b", strokeWidth: "2.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("path", { d: "M45 90H75", stroke: "#c3d4d7", opacity: ".6" })
  ] }));
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(o)) {
    const p = o === "pelletheizung" ? "#eac07e" : o === "holzvergaser" ? "#efa46e" : o === "gasheizung" ? "#89cde4" : "#e7b37b";
    return m("#566e7b", /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "36", y: "53", width: "36", height: "43", rx: "3", fill: "#25394b", stroke: "#9eb4bd", strokeWidth: "1.4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M54 91Q36 78 52 62Q49 75 60 72Q73 83 54 91Z", fill: p }),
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
    Array.from({ length: 7 }, (p, b) => /* @__PURE__ */ u.jsx("path", { d: `M${35 + b * 7} 58v45l5 -3V55`, fill: "#537b8c", stroke: "#c4d0d1", strokeWidth: "1.4" }, b)),
    /* @__PURE__ */ u.jsx("path", { d: "M16 71H36M97 86H122", stroke: "#e9a381", strokeWidth: "5" })
  ] }) : o === "heizkreis" ? /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: "M27 71L72 49L112 70L68 94Z", fill: "#3b596c", stroke: "#8ca7b4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 68L72 53L104 70L68 87Z", fill: "none", stroke: "#e9a17f", strokeWidth: "3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M37 68L69 80L90 71L60 60L47 64L77 75", stroke: "#f1c098", fill: "none", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "32", cy: "68", r: "4", fill: "#e69a72" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "105", cy: "71", r: "4", fill: "#77bce7" })
  ] }) : o === "temperatursensor" || o === "messwertanzeige" || o === "statusanzeige" || o === "diagramm" || o === "textfeld" ? m("#4c6676", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "38", y: "51", width: "41", height: "37", rx: "5", fill: "#233d4d", stroke: "#a3bcc3" }),
    o === "diagramm" ? /* @__PURE__ */ u.jsx("path", { d: "M44 76L50 71L57 78L66 59L74 65", stroke: "#7ed8be", strokeWidth: "2.6", fill: "none" }) : o === "textfeld" ? /* @__PURE__ */ u.jsx("path", { d: "M45 60H72M45 67H65M45 74H70", stroke: "#c9d6d8", strokeWidth: "2.4" }) : o === "statusanzeige" ? /* @__PURE__ */ u.jsx("circle", { cx: "58", cy: "68", r: "8", fill: "#7acdab" }) : o === "temperatursensor" ? /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M57 58V75", stroke: "#dbad8c", strokeWidth: "6", strokeLinecap: "round" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "57", cy: "77", r: "6", fill: "#eca276" })
    ] }) : /* @__PURE__ */ u.jsx("text", { x: "58", y: "76", fontSize: "13", textAnchor: "middle", fill: "#9be5ca", fontWeight: "700", children: "42" })
  ] })) : m("#556d7b", /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("circle", { cx: "59", cy: "73", r: "17", fill: "#2f5468", stroke: "#a4c4ca" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "59", cy: "73", r: "6", fill: h })
  ] }));
}
function zs({ device: o }) {
  const { width: h, height: y, type: d } = o;
  return d === "wohnhaus" ? /* @__PURE__ */ u.jsx(km, { device: o }) : d === "gebaude" ? /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: h - 4, height: y - 4, rx: "13", fill: "#294158", fillOpacity: ".08", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
    /* @__PURE__ */ u.jsx("text", { x: "24", y: "38", fontSize: "16", fontWeight: "700", fill: "#dce8f2", children: o.name }),
    /* @__PURE__ */ u.jsx("text", { x: "24", y: "58", fontSize: "11", fill: "#a2b9c9", children: "Gruppe · Container" })
  ] }) : d === "schichtspeicher" || d === "warmwasserspeicher" ? null : /* @__PURE__ */ u.jsx(u1, { type: d });
}
function s1({ width: o, height: h, style: y = "free" }) {
  if (y === "free") return null;
  if (y === "frame") return /* @__PURE__ */ u.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ u.jsx("rect", { x: "1", y: "1", width: o - 2, height: h - 2, rx: "15", fill: "#192839", fillOpacity: ".87", stroke: "#718a9f", strokeOpacity: ".6", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("rect", { x: "6", y: "6", width: o - 12, height: h - 12, rx: "11", fill: "none", stroke: "#d7eff3", strokeOpacity: ".065" }),
    /* @__PURE__ */ u.jsx("path", { d: `M18 7H${Math.max(18, o - 19)}`, stroke: "#bce0e7", strokeOpacity: ".2", strokeWidth: "1.2", strokeLinecap: "round" })
  ] });
  const d = Math.max(48, h - 21), f = 10, m = Math.max(35, o - 10), p = o / 2, b = Math.max(11, Math.min(23, o * 0.15));
  return /* @__PURE__ */ u.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: p, cy: d + b * 0.45, rx: o * 0.43, ry: b * 0.72, fill: "#07101b", opacity: ".3" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f} ${d}L${p} ${d - b * 0.66}L${m} ${d}L${p} ${d + b * 0.62}Z`, fill: "#294458", stroke: "#688799", strokeWidth: "1.3" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f} ${d}L${p} ${d + b * 0.62}L${p} ${d + b * 0.94}L${f} ${d + b * 0.31}Z`, fill: "#203443", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${p} ${d + b * 0.62}L${m} ${d}L${m} ${d + b * 0.31}L${p} ${d + b * 0.94}Z`, fill: "#172c3c", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f + 8} ${d - 2}L${p} ${d - b * 0.66 + 7}L${m - 8} ${d - 2}`, stroke: "#87c3c0", strokeOpacity: ".3", strokeWidth: "1.2", fill: "none" })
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
    Array.from({ length: 5 }, (m, p) => /* @__PURE__ */ u.jsx("path", { d: "M-4 -1Q3 -15 5 -6L-2 2Z", fill: "#8ca7b1", transform: `rotate(${p * 72} -4 0)` }, p)),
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
    Array.from({ length: 3 }, (m, p) => /* @__PURE__ */ u.jsx("path", { d: `M${-6 + p * 8} -18L${1 + p * 8} 7`, stroke: "#7194a6", strokeWidth: ".65" }, p))
  ] });
}
const Cm = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], Lm = ["Schichtspeicher", "Warmwasserspeicher", "Wassertank", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], Dm = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], Um = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], Hm = (o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), Zl = [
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
  const y = /* @__PURE__ */ new Set();
  for (const d of h.devices) {
    if (!d || typeof d.id != "string" || y.has(d.id) || !Zl.some((f) => f.id === d.type) || typeof d.name != "string" || typeof d.x != "number" || typeof d.y != "number" || !Number.isFinite(d.x) || !Number.isFinite(d.y)) throw Error("Ungültiges Gerät");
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
  const h = Zl.find((f) => f.id === o);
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
function r1(o, h = 120, y = 100, d) {
  const f = Zl.find((R) => R.id === o);
  if (!f) throw Error("Unbekannter Komponententyp");
  const m = o === "schichtspeicher" || o === "warmwasserspeicher", p = o === "wassertank", b = o === "gebaude", w = o === "wohnhaus";
  return {
    id: xc(),
    type: o,
    name: d || f.label,
    x: h,
    y,
    width: w ? 700 : b ? 360 : m ? 118 : p ? 144 : o === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 106 : 140,
    height: w ? 475 : b ? 290 : m ? 190 : p ? 152 : o === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 77 : 130,
    ports: Bm(o),
    temperatures: m ? [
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
    volumeLiters: m ? 1e3 : p ? 3e3 : void 0
  };
}
function ws(o, h, y) {
  var d;
  return (d = o.devices.find((f) => f.id === h)) == null ? void 0 : d.ports.find((f) => f.id === y);
}
function Xa(o, h) {
  const y = Math.max(0, Math.min(100, h.height)) / 100;
  return h.x !== void 0 && h.y !== void 0 ? { x: o.x + o.width * h.x / 100, y: o.y + o.height * h.y / 100 } : h.side === "top" ? { x: o.x + o.width * y, y: o.y } : h.side === "bottom" ? { x: o.x + o.width * y, y: o.y + o.height } : { x: o.x + (h.side === "left" ? 0 : o.width), y: o.y + o.height * y };
}
function c1(o, h) {
  return o.medium !== h.medium ? !1 : o.medium === "thermal" ? o.role === "neutral" || h.role === "neutral" ? !0 : o.role === h.role : !0;
}
function $p(o, h, y, d, f) {
  if (h === d) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const m = ws(o, h, y), p = ws(o, d, f);
  if (!m || !p || !c1(m, p)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const b = o.devices.find((D) => D.id === h), w = o.devices.find((D) => D.id === d), R = Xa(b, m), C = Xa(w, p), E = (R.x + C.x) / 2;
  return {
    id: xc(),
    fromId: h,
    fromPort: y,
    toId: d,
    toPort: f,
    medium: m.medium,
    role: m.medium === "electric" ? "neutral" : m.role === "neutral" ? p.role : m.role,
    width: 4,
    waypoints: [{ x: E, y: R.y }, { x: E, y: C.y }],
    sensors: []
  };
}
function Gm(o) {
  return { ...o, sensors: [...o.sensors, { id: xc(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function Ym(o) {
  const h = o.devices.map((f) => {
    var p;
    const m = r1(f.type, f.x, f.y, f.name);
    return m.id = f.id, m.entityId = (p = f.bindings) == null ? void 0 : p.primary, f.id === "central" && (m.volumeLiters = 1500), (f.id === "house" || f.id === "eduard") && (m.volumeLiters = 1e3), m;
  }), y = { schema: 2, name: o.name, devices: h, lines: [] }, d = (f) => h.find((m) => m.id === f);
  for (const f of o.pipes) {
    const m = d(f.source), p = d(f.target);
    if (!m || !p) continue;
    const b = f.kind === "electric" ? "electric" : "thermal", w = m.ports.find((E) => E.medium === b && E.role !== "return" && E.side === "right") || m.ports.find((E) => E.medium === b && E.role !== "return") || m.ports[0], R = p.ports.find((E) => E.medium === b && E.role === (w == null ? void 0 : w.role) && E.side === "left") || p.ports.find((E) => E.medium === b && E.role === (w == null ? void 0 : w.role)) || p.ports.find((E) => E.medium === b) || p.ports[0];
    if (!w || !R) continue;
    const C = {
      id: f.id,
      fromId: m.id,
      fromPort: w.id,
      toId: p.id,
      toPort: R.id,
      medium: b,
      role: b === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    y.lines.push(C);
  }
  return y;
}
const fc = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, Ke = (o) => typeof o == "number" && Number.isFinite(o);
function Zn(o) {
  if (!o || typeof o != "object") throw Error("Ungültige Anlagenkonfiguration");
  const h = o;
  if (h.schema !== 2 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.lines) || h.devices.length > 400 || h.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const y = /* @__PURE__ */ new Set();
  for (const f of h.devices) {
    if (!f || typeof f.id != "string" || y.has(f.id) || !Zl.some((b) => b.id === f.type) || typeof f.name != "string" || !Ke(f.x) || !Ke(f.y) || !Ke(f.width) || !Ke(f.height) || f.width < 60 || f.height < 60 || f.width > 1e3 || f.height > 1e3 || !Array.isArray(f.ports) || !Array.isArray(f.temperatures) || f.ports.length > 30 || f.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (y.add(f.id), f.parentId !== void 0 && typeof f.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (f.views !== void 0 && (!Array.isArray(f.views) || f.views.some((b) => !["overview", "electric", "heat"].includes(b)))) throw Error("Ungültige Seitenzuordnung");
    if (f.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(f.display)) throw Error("Ungültige Sensor-Darstellung");
    if (f.showStatus !== void 0 && typeof f.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (f.sensorScale !== void 0 && (!Ke(f.sensorScale) || f.sensorScale < 0.3 || f.sensorScale > 3)) throw Error("Ungültige Sensorgröße");
    if (f.artImage !== void 0 && (!/^data:image\/(?:png|webp|jpeg);base64,/.test(f.artImage) || f.artImage.length > 18e5))
      throw Error("Ungültige Objektgrafik");
    if (f.visualStyle !== void 0 && !["free", "platform", "frame"].includes(f.visualStyle)) throw Error("Ungültiger Objektrahmen");
    if (f.visualOpacity !== void 0 && (!Ke(f.visualOpacity) || f.visualOpacity < 0.1 || f.visualOpacity > 1)) throw Error("Ungültige Transparenz");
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
        if (!w || typeof w.id != "string" || b.has(w.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(w.kind) || typeof w.label != "string" || !Ke(w.x) || !Ke(w.y) || w.x < 0 || w.x > 100 || w.y < 0 || w.y > 100 || w.cols !== void 0 && (!Number.isInteger(w.cols) || w.cols < 1 || w.cols > 12) || w.rows !== void 0 && (!Number.isInteger(w.rows) || w.rows < 1 || w.rows > 8) || w.entityId !== void 0 && typeof w.entityId != "string" || w.enabled !== void 0 && typeof w.enabled != "boolean" || w.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(w.display) || w.size !== void 0 && (!Ke(w.size) || w.size < 0.5 || w.size > 3) || w.visualStyle !== void 0 && !["free", "platform", "frame"].includes(w.visualStyle) || w.visualOpacity !== void 0 && (!Ke(w.visualOpacity) || w.visualOpacity < 0.1 || w.visualOpacity > 1) || w.visualShadow !== void 0 && typeof w.visualShadow != "boolean")
          throw Error("Ungültiges Gebäudeelement");
        b.add(w.id);
      }
    }
    const m = /* @__PURE__ */ new Set();
    for (const b of f.ports) {
      if (!b || typeof b.id != "string" || m.has(b.id) || !Ke(b.height) || b.height < 0 || b.height > 100 || b.x === void 0 != (b.y === void 0) || b.x !== void 0 && (!Ke(b.x) || b.x < 0 || b.x > 100 || !Ke(b.y) || b.y < 0 || b.y > 100) || !["left", "right", "top", "bottom"].includes(b.side) || !["thermal", "electric"].includes(b.medium) || !["supply", "return", "neutral"].includes(b.role) || typeof b.label != "string") throw Error("Ungültiger Anschluss");
      m.add(b.id);
    }
    const p = /* @__PURE__ */ new Set();
    for (const b of f.temperatures) {
      if (!b || typeof b.id != "string" || p.has(b.id) || !Ke(b.height) || b.height < 0 || b.height > 100 || typeof b.entityId != "string" || typeof b.label != "string" || b.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(b.display) || b.size !== void 0 && (!Ke(b.size) || b.size < 0.3 || b.size > 3)) throw Error("Ungültiger Temperatursensor");
      p.add(b.id);
    }
  }
  if (h.canvasZoom !== void 0 && (!Ke(h.canvasZoom) || h.canvasZoom < 0.5 || h.canvasZoom > 3)) throw Error("Ungültiger Ansichtszoom");
  if (h.canvasShiftX !== void 0 && (!Ke(h.canvasShiftX) || Math.abs(h.canvasShiftX) > 1e3) || h.canvasShiftY !== void 0 && (!Ke(h.canvasShiftY) || Math.abs(h.canvasShiftY) > 1e3)) throw Error("Ungültige Ansichtsverschiebung");
  if (h.freeLines !== void 0) {
    if (!Array.isArray(h.freeLines) || h.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const f = /* @__PURE__ */ new Set();
    for (const m of h.freeLines) {
      if (!m || typeof m.id != "string" || f.has(m.id) || typeof m.name != "string" || !Array.isArray(m.points) || m.points.length < 2 || m.points.length > 40 || m.points.some((p) => !Ke(p == null ? void 0 : p.x) || !Ke(p == null ? void 0 : p.y)) || typeof m.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(m.color) || !Ke(m.width) || m.width < 1 || m.width > 24 || m.glow !== void 0 && typeof m.glow != "boolean") throw Error("Ungültige freie Leitung");
      f.add(m.id);
    }
  }
  if (h.bottomPanel !== void 0) {
    const f = h.bottomPanel;
    if (!f || typeof f != "object" || !Array.isArray(f.tiles) || f.tiles.length > 60 || f.showHeading !== void 0 && typeof f.showHeading != "boolean" || f.heading !== void 0 && (typeof f.heading != "string" || f.heading.length > 80))
      throw Error("Ungültige untere Glas-Kacheln");
    const m = /* @__PURE__ */ new Set();
    for (const p of f.tiles) {
      if (!p || typeof p.id != "string" || m.has(p.id) || !["sensor", "chart", "group", "text", "link"].includes(p.kind) || typeof p.title != "string" || p.title.length > 100 || p.category !== void 0 && !["energie", "heizung", "wasser", "gebaeude", "sonstiges"].includes(p.category) || p.size !== void 0 && !["small", "medium", "wide"].includes(p.size) || p.enabled !== void 0 && typeof p.enabled != "boolean" || p.entityId !== void 0 && (typeof p.entityId != "string" || p.entityId.length > 200) || p.entityIds !== void 0 && (!Array.isArray(p.entityIds) || p.entityIds.length > 6 || p.entityIds.some((b) => typeof b != "string" || b.length > 200)) || p.text !== void 0 && (typeof p.text != "string" || p.text.length > 1e3) || p.path !== void 0 && (typeof p.path != "string" || p.path.length > 300 || !p.path.startsWith("/") || p.path.startsWith("//") || p.path.includes("\\") || /\s/.test(p.path)) || p.unit !== void 0 && (typeof p.unit != "string" || p.unit.length > 20) || p.icon !== void 0 && (typeof p.icon != "string" || p.icon.length > 30) || p.color !== void 0 && (typeof p.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(p.color)) || p.hours !== void 0 && ![6, 24, 168].includes(p.hours))
        throw Error("Ungültige Glas-Kachel");
      m.add(p.id);
    }
  }
  if (h.sidebar !== void 0) {
    const f = h.sidebar;
    if (!f || !Ke(f.width) || f.width < 140 || f.width > 450 || !Array.isArray(f.widgets) || f.widgets.length > 40 || f.showAuto !== void 0 && typeof f.showAuto != "boolean") throw Error("Ungültige Sidebar");
    const m = /* @__PURE__ */ new Set();
    for (const p of f.widgets) {
      if (!p || typeof p.id != "string" || m.has(p.id) || !["device", "sensor", "text", "clock"].includes(p.kind) || typeof p.title != "string" || p.title.length > 100 || p.deviceId !== void 0 && typeof p.deviceId != "string" || p.entityId !== void 0 && typeof p.entityId != "string" || p.text !== void 0 && (typeof p.text != "string" || p.text.length > 400) || p.enabled !== void 0 && typeof p.enabled != "boolean") throw Error("Ungültiger Sidebar-Block");
      m.add(p.id);
    }
  }
  for (const f of h.devices)
    if (f.parentId) {
      const m = h.devices.find((p) => p.id === f.parentId);
      if (!m || m.type !== "gebaude" || m.id === f.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const d = /* @__PURE__ */ new Set();
  for (const f of h.lines) {
    const m = ws(h, f == null ? void 0 : f.fromId, f == null ? void 0 : f.fromPort), p = ws(h, f == null ? void 0 : f.toId, f == null ? void 0 : f.toPort);
    if (!f || typeof f.id != "string" || d.has(f.id) || f.fromId === f.toId || !m || !p || !c1(m, p) || !["thermal", "electric"].includes(f.medium) || f.medium !== m.medium || !["supply", "return", "neutral"].includes(f.role) || !Ke(f.width) || f.width < 1 || f.width > 24 || !Array.isArray(f.waypoints) || f.waypoints.length > 40 || !Array.isArray(f.sensors) || f.sensors.length > 20) throw Error("Ungültige Leitung");
    d.add(f.id);
    for (const b of f.waypoints) if (!Ke(b == null ? void 0 : b.x) || !Ke(b == null ? void 0 : b.y)) throw Error("Ungültiger Wegpunkt");
    for (const b of f.sensors) if (!b || typeof b.id != "string" || !Ke(b.position) || b.position < 0 || b.position > 1 || typeof b.entityId != "string" || typeof b.label != "string" || b.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(b.display)) throw Error("Ungültiger Leitungssensor");
  }
  return h;
}
function Fp(o, h) {
  const y = o.devices.find((R) => R.id === h.fromId), d = o.devices.find((R) => R.id === h.toId), f = y == null ? void 0 : y.ports.find((R) => R.id === h.fromPort), m = d == null ? void 0 : d.ports.find((R) => R.id === h.toPort);
  if (!y || !d || !f || !m) return [];
  const p = Xa(y, f), b = Xa(d, m);
  if (h.waypoints.length) return [p, ...h.waypoints, b];
  const w = (p.x + b.x) / 2;
  return [p, { x: w, y: p.y }, { x: w, y: b.y }, b];
}
function Vm(o, h) {
  if (!o.length) return { x: 0, y: 0 };
  const y = o.slice(1).map((m, p) => Math.hypot(m.x - o[p].x, m.y - o[p].y)), d = y.reduce((m, p) => m + p, 0);
  if (d < 1e-3) return o[0];
  let f = d * Math.max(0, Math.min(1, h));
  for (let m = 0; m < y.length; m++) {
    if (f <= y[m]) {
      const p = y[m] ? f / y[m] : 0;
      return { x: o[m].x + (o[m + 1].x - o[m].x) * p, y: o[m].y + (o[m + 1].y - o[m].y) * p };
    }
    f -= y[m];
  }
  return o[o.length - 1];
}
function Bi(o, h) {
  var f;
  const y = h ? (f = o == null ? void 0 : o[h]) == null ? void 0 : f.state : void 0;
  if (!y || y === "unknown" || y === "unavailable") return null;
  const d = Number(y);
  return Number.isFinite(d) ? d : null;
}
function ya(o) {
  return o < 25 ? "#367ac9" : o < 35 ? "#56a2de" : o < 45 ? "#52b7c8" : o < 55 ? "#d6c36b" : o < 65 ? "#e4aa59" : o < 75 ? "#e98652" : "#ce534b";
}
function Vn({ entityId: o, label: h, display: y = "value", hass: d, onOpen: f, insideTank: m = !1 }) {
  var q, pe, be;
  const [p, b] = He.useState([]);
  if (He.useEffect(() => {
    const P = d == null ? void 0 : d.callApi;
    if (y !== "chart" || !o || !P) return;
    let de = !1;
    return (async () => {
      try {
        const Le = /* @__PURE__ */ new Date(), Ze = new Date(Le.getTime() - 6 * 36e5), Je = "history/period/" + encodeURIComponent(Ze.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o) + "&end_time=" + encodeURIComponent(Le.toISOString()) + "&minimal_response&no_attributes", Ae = await P("GET", Je), se = ((Ae == null ? void 0 : Ae[0]) || []).map((re) => Number(re.state)).filter(Number.isFinite);
        de || b(se.filter((re, We) => We % Math.max(1, Math.floor(se.length / 30)) === 0).slice(-32));
      } catch {
        de || b([]);
      }
    })(), () => {
      de = !0;
    };
  }, [y, o, d == null ? void 0 : d.callApi]), y === "hidden") return null;
  const w = (q = d == null ? void 0 : d.states) == null ? void 0 : q[o], R = w && !["unknown", "unavailable"].includes(w.state) ? w.state + (((pe = w.attributes) == null ? void 0 : pe.unit_of_measurement) || "") : "–", C = Bi(d == null ? void 0 : d.states, o), E = C === null ? "#9fb5c7" : ya(C), D = h || ((be = w == null ? void 0 : w.attributes) == null ? void 0 : be.friendly_name) || o;
  if (y === "dot") return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": D, children: [
    /* @__PURE__ */ u.jsx("circle", { r: m ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ u.jsx("circle", { r: m ? 3 : 5, fill: E })
  ] });
  if (y === "chart") {
    const P = p.length ? Math.min(...p) : 0, de = p.length ? Math.max(...p) : 1, ve = p.map((Le, Ze) => `${-39 + (p.length === 1 ? 0 : Ze / (p.length - 1)) * 78},${-1 - (Le - P) / (de - P || 1) * 20}`).join(" ");
    return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (Le) => {
      Le.stopPropagation(), f == null || f();
    }, role: f ? "button" : void 0, "aria-label": D, children: [
      /* @__PURE__ */ u.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      ve && /* @__PURE__ */ u.jsx("polyline", { points: ve, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ u.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: R })
    ] });
  }
  return m ? /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": D, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: R })
  ] }) : /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (P) => {
    P.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": D, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: E }),
    /* @__PURE__ */ u.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: R }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: D.length > 14 ? D.slice(0, 13) + "…" : D })
  ] });
}
const wl = 1100, El = 710, ct = (o, h, y) => Math.max(h, Math.min(y, o));
function Zm({ device: o, index: h, states: y, hass: d, onOpenSensor: f }) {
  const m = "es-gradient-" + h, p = o.temperatures.map((R) => ({ height: R.height, value: Bi(y, R.entityId), id: R.id, label: R.label })).sort((R, C) => R.height - C.height), b = p.filter((R) => R.value !== null), w = o.height - 35;
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("linearGradient", { id: m, x1: "0", x2: "0", y1: "0", y2: "1", children: b.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : b.length === 1 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: ya(b[0].value) }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: ya(b[0].value) })
      ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        b[0].height > 0 && /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: ya(b[0].value) }),
        b.map((R) => /* @__PURE__ */ u.jsx("stop", { offset: R.height + "%", stopColor: ya(R.value) }, R.id)),
        b[b.length - 1].height < 100 && /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: ya(b[b.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-steel-" + h, children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.27, y: "12", width: o.width * 0.46, height: w, rx: "9", fill: "url(#es-steel-" + h + ")" }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.32, y: "16", width: o.width * 0.36, height: w - 8, rx: "4", fill: "url(#" + m + ")" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: "15", rx: o.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: 12 + w, rx: o.width * 0.23, ry: "7", fill: "#425b73" }),
    p.map((R) => {
      var C, E, D;
      return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width * 0.5},${16 + R.height / 100 * (w - 8)})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: `M-${o.width * 0.2} 0H${o.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ u.jsx("g", { transform: `translate(0,-4) scale(${((C = o.temperatures.find((q) => q.id === R.id)) == null ? void 0 : C.size) || o.sensorScale || 1})`, children: /* @__PURE__ */ u.jsx(Vn, { entityId: ((E = o.temperatures.find((q) => q.id === R.id)) == null ? void 0 : E.entityId) || "", label: R.label, display: ((D = o.temperatures.find((q) => q.id === R.id)) == null ? void 0 : D.display) || "value", hass: d, insideTank: !0, onOpen: () => {
          var q;
          return f == null ? void 0 : f({ entityId: ((q = o.temperatures.find((pe) => pe.id === R.id)) == null ? void 0 : q.entityId) || "", label: o.name + " · " + R.label });
        } }) })
      ] }, R.id);
    })
  ] });
}
function qm({ device: o, states: h, index: y, hass: d, onOpenSensor: f, editing: m = !1 }) {
  var R, C, E, D, q, pe, be;
  const p = o.type === "schichtspeicher" || o.type === "warmwasserspeicher", b = o.type === "gebaude" || o.type === "wohnhaus", w = Bi(h, o.entityId || "");
  if (b && o.type === "gebaude") return /* @__PURE__ */ u.jsx(zs, { device: o });
  if (b && o.type === "wohnhaus") return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: (R = o.houseImages) != null && R.day || (C = o.houseImages) != null && C.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ u.jsx(zs, { device: { ...o, width: 370, height: 280 } }) }),
    m && /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: o.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o.type)) {
    const P = o.entityId ? (E = h == null ? void 0 : h[o.entityId]) == null ? void 0 : E.state : void 0, de = P && !["unknown", "unavailable"].includes(P) ? P : "–", ve = w === null ? de || "–" : w.toFixed(1) + "°C";
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "12", width: o.width - 4, height: o.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ u.jsx("path", { d: `M18 15 H${o.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: o.height * 0.44, r: "4", fill: w === null ? "#9db4c5" : ya(w) }),
      /* @__PURE__ */ u.jsx("text", { x: o.width * 0.57, y: o.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: ve }),
      /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: o.name.length > 18 ? o.name.slice(0, 17) + "…" : o.name })
    ] });
  }
  return /* @__PURE__ */ u.jsxs("g", { children: [
    o.artImage ? /* @__PURE__ */ u.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: "0 0 140 115", preserveAspectRatio: "xMidYMid meet", overflow: "visible", children: /* @__PURE__ */ u.jsx("image", { href: o.artImage, x: "0", y: "0", width: "140", height: "115", preserveAspectRatio: "xMidYMid meet" }) }) : p ? /* @__PURE__ */ u.jsx(Zm, { device: o, states: h, index: y, hass: d, onOpenSensor: f }) : /* @__PURE__ */ u.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: o.width,
        height: Math.max(1, o.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "xMidYMid meet",
        overflow: "visible",
        children: /* @__PURE__ */ u.jsx(zs, { device: { ...o, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: o.name.length > 21 ? o.name.slice(0, 20) + "…" : o.name }),
    o.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(o.type) && /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width - 13},13)`, children: [
      /* @__PURE__ */ u.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ u.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((q = (D = d == null ? void 0 : d.states) == null ? void 0 : D[o.entityId || ""]) == null ? void 0 : q.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((be = (pe = d == null ? void 0 : d.states) == null ? void 0 : pe[o.entityId || ""]) == null ? void 0 : be.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    o.entityId && /* @__PURE__ */ u.jsx("g", { transform: `translate(${o.width / 2},${o.height - 9}) scale(${o.sensorScale || 1})`, children: /* @__PURE__ */ u.jsx(Vn, { entityId: o.entityId, label: o.name, display: o.display, hass: d, onOpen: () => f == null ? void 0 : f({ entityId: o.entityId || "", label: o.name }) }) })
  ] });
}
function d1({
  plant: o,
  states: h,
  hass: y,
  onOpenSensor: d,
  onOpenDevice: f,
  editing: m = !1,
  selectedDevice: p,
  selectedLine: b,
  onPickDevice: w,
  onPickPort: R,
  onConnectPorts: C,
  portEditing: E = !1,
  onMovePort: D,
  onPickLine: q,
  onPickLineSensor: pe,
  onMoveDevice: be,
  onAssignParent: P,
  onResizeDevice: de,
  onMoveWaypoint: ve,
  onAddWaypoint: Le,
  onMoveHouseAddon: Ze,
  onPickHouseAddon: Je,
  onPickFreeLine: Ae,
  selectedFreeLine: se,
  onMoveFreePoint: re,
  onAddPortAt: We,
  drawing: ae = !1,
  drawingPoints: Me = [],
  onDrawPoint: Ie,
  onDrawStroke: et
}) {
  const at = Ce.useRef(null), ke = Ce.useRef(null), Q = Ce.useRef(null), [ne, I] = Ce.useState([]), [Te, je] = Ce.useState(null), At = He.useMemo(() => {
    if (m || !o.devices.length) return `0 0 ${wl} ${El}`;
    const z = [], A = [];
    for (const ft of o.devices)
      z.push(ft.x, ft.x + ft.width), A.push(ft.y, ft.y + ft.height);
    for (const ft of o.lines)
      for (const Et of Fp(o, ft))
        z.push(Et.x), A.push(Et.y);
    for (const ft of o.freeLines || [])
      for (const Et of ft.points)
        z.push(Et.x), A.push(Et.y);
    if (!z.length) return `0 0 ${wl} ${El}`;
    const G = Math.min(...z), X = Math.max(...z), Y = Math.min(...A), V = Math.max(...A), me = Math.max(300, X - G), De = Math.max(240, V - Y), nt = Math.max(45, me * 0.11), Ml = Math.max(44, De * 0.14), Tl = o.canvasZoom || 1, il = (me + nt * 2) / Tl, fl = (De + Ml * 2) / Tl, ql = (G + X) / 2 + (o.canvasShiftX || 0), va = (Y + V) / 2 + (o.canvasShiftY || 0);
    return `${ql - il / 2} ${va - fl / 2} ${il} ${fl}`;
  }, [m, o]);
  function _e(z) {
    var Y;
    const A = (Y = at.current) == null ? void 0 : Y.getScreenCTM();
    if (!A || !at.current) return null;
    const G = at.current.createSVGPoint();
    G.x = z.clientX, G.y = z.clientY;
    const X = G.matrixTransform(A.inverse());
    return { x: X.x, y: X.y };
  }
  function Jt(z) {
    if (!ae || z.button !== 0) return;
    const A = _e(z);
    if (!A) return;
    z.stopPropagation();
    const G = { x: Math.round(ct(A.x, 0, wl)), y: Math.round(ct(A.y, 0, El)) };
    Q.current = { start: G, points: [G], moved: !1 }, I([G]), z.currentTarget.setPointerCapture(z.pointerId);
  }
  function S(z) {
    const A = Q.current;
    if (!ae || !A) return;
    const G = _e(z);
    if (!G) return;
    const X = { x: Math.round(ct(G.x, 0, wl)), y: Math.round(ct(G.y, 0, El)) };
    Math.hypot(X.x - A.start.x, X.y - A.start.y) > 8 && (A.moved = !0);
    const Y = A.points[A.points.length - 1];
    Math.hypot(X.x - Y.x, X.y - Y.y) >= 12 && A.points.length < 40 && (A.points.push(X), I([...A.points]));
  }
  function B(z) {
    const A = Q.current;
    if (!A) return;
    z.stopPropagation(), z.currentTarget.hasPointerCapture(z.pointerId) && z.currentTarget.releasePointerCapture(z.pointerId), Q.current = null, I([]);
    const G = _e(z), X = G ? { x: Math.round(ct(G.x, 0, wl)), y: Math.round(ct(G.y, 0, El)) } : A.start;
    if (A.moved) {
      const Y = A.points[A.points.length - 1];
      Math.hypot(X.x - Y.x, X.y - Y.y) >= 3 && A.points.length < 40 && A.points.push(X), A.points.length >= 2 && (et == null || et(A.points));
    } else
      Ie == null || Ie(A.start);
  }
  function ee(z, A, G, X) {
    var De;
    if (!m) return;
    z.stopPropagation();
    const Y = _e(z);
    if (!Y) return;
    const V = o.devices.find((nt) => nt.id === A), me = o.lines.find((nt) => nt.id === A);
    G === "device" && (w == null || w(A)), ke.current = {
      type: G,
      id: A,
      index: X,
      start: Y,
      origin: G === "waypoint" ? (me == null ? void 0 : me.waypoints[X || 0]) || Y : { x: (V == null ? void 0 : V.x) || 0, y: (V == null ? void 0 : V.y) || 0 },
      width: V == null ? void 0 : V.width,
      height: V == null ? void 0 : V.height
    }, (De = at.current) == null || De.setPointerCapture(z.pointerId);
  }
  function te(z, A, G) {
    var V, me;
    if (!m) return;
    const X = (V = A.houseAddons) == null ? void 0 : V.find((De) => De.id === G);
    if (!X) return;
    z.stopPropagation();
    const Y = _e(z);
    Y && (w == null || w(A.id), Je == null || Je(A.id, G), ke.current = { type: "addon", id: A.id, addonId: G, start: Y, origin: { x: X.x, y: X.y } }, (me = at.current) == null || me.setPointerCapture(z.pointerId));
  }
  function ye(z, A, G) {
    var V, me;
    if (!m) return;
    z.stopPropagation();
    const X = _e(z), Y = (V = o.freeLines) == null ? void 0 : V.find((De) => De.id === A);
    !X || !Y || (Ae == null || Ae(A), ke.current = { type: "free-point", id: A, index: G, start: X, origin: Y.points[G] }, (me = at.current) == null || me.setPointerCapture(z.pointerId));
  }
  function L(z, A, G) {
    var V;
    if (!m) return;
    z.stopPropagation();
    const X = _e(z);
    if (!X) return;
    const Y = E && p === A.id;
    ke.current = { type: Y ? "port-adjust" : "port", id: A.id, portId: G.id, start: X, origin: X }, Y || je({ from: Xa(A, G), to: X }), (V = at.current) == null || V.setPointerCapture(z.pointerId);
  }
  function ue(z, A) {
    const G = _e(z);
    let X = !1;
    if (G && A.portId)
      for (const Y of o.devices) {
        for (const V of Y.ports) {
          const me = Xa(Y, V);
          if (Y.id !== A.id && Math.hypot(G.x - me.x, G.y - me.y) < 19) {
            C == null || C(A.id, A.portId, Y.id, V.id), X = !0;
            break;
          }
        }
        if (X) break;
      }
    !X && A.portId && Math.hypot(((G == null ? void 0 : G.x) || 0) - A.start.x, ((G == null ? void 0 : G.y) || 0) - A.start.y) < 14 && (R == null || R(A.id, A.portId)), je(null);
  }
  function J(z) {
    const A = ke.current, G = _e(z);
    if (!A || !G) return;
    if (A.type === "port") {
      je((V) => V ? { ...V, to: G } : null);
      return;
    }
    if (A.type === "port-adjust" && A.portId) {
      const V = o.devices.find((me) => me.id === A.id);
      if (!V) return;
      D == null || D(
        V.id,
        A.portId,
        Math.round(ct((G.x - V.x) / V.width * 100, 0, 100)),
        Math.round(ct((G.y - V.y) / V.height * 100, 0, 100))
      );
      return;
    }
    const X = G.x - A.start.x, Y = G.y - A.start.y;
    if (A.type === "addon" && A.addonId) {
      const V = o.devices.find((me) => me.id === A.id);
      V && (Ze == null || Ze(
        V.id,
        A.addonId,
        Math.round(ct(A.origin.x + X / V.width * 100, 0, 100)),
        Math.round(ct(A.origin.y + Y / Math.max(1, V.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (A.type === "free-point" && A.index !== void 0) {
      re == null || re(A.id, A.index, { x: Math.round(ct(A.origin.x + X, 0, wl)), y: Math.round(ct(A.origin.y + Y, 0, El)) });
      return;
    }
    A.type === "device" && (be == null || be(A.id, ct(A.origin.x + X, 0, wl - 60), ct(A.origin.y + Y, 0, El - 60))), A.type === "resize" && (de == null || de(A.id, ct((A.width || 120) + X, 65, 850), ct((A.height || 130) + Y, 70, 650))), A.type === "waypoint" && A.index !== void 0 && (ve == null || ve(A.id, A.index, { x: ct(A.origin.x + X, 0, wl), y: ct(A.origin.y + Y, 0, El) }));
  }
  function W(z) {
    var A, G;
    if (((A = ke.current) == null ? void 0 : A.type) === "port" && ue(z, ke.current), ((G = ke.current) == null ? void 0 : G.type) === "device") {
      const X = o.devices.find((Y) => {
        var V;
        return Y.id === ((V = ke.current) == null ? void 0 : V.id);
      });
      if (X && X.type !== "gebaude") {
        const Y = X.x + X.width / 2, V = X.y + X.height / 2, me = [...o.devices].reverse().find((De) => De.type === "gebaude" && Y > De.x + 12 && Y < De.x + De.width - 12 && V > De.y + 30 && V < De.y + De.height - 12);
        P == null || P(X.id, me == null ? void 0 : me.id);
      }
    }
    ke.current = null, z.currentTarget.hasPointerCapture(z.pointerId) && z.currentTarget.releasePointerCapture(z.pointerId);
  }
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      ref: at,
      viewBox: At,
      preserveAspectRatio: "xMidYMid meet",
      className: "es-studio-svg" + (m ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: J,
      onPointerUp: W,
      onPointerCancel: W,
      children: [
        /* @__PURE__ */ u.jsxs("defs", { children: [
          /* @__PURE__ */ u.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-flow-glow", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "3" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-object-shadow", x: "-35%", y: "-35%", width: "170%", height: "180%", children: /* @__PURE__ */ u.jsx("feDropShadow", { dx: "0", dy: "4", stdDeviation: "4.5", floodColor: "#040b16", floodOpacity: ".42" }) })
        ] }),
        m && /* @__PURE__ */ u.jsx("rect", { width: wl, height: El, fill: "url(#es-studio-grid)" }),
        Te && /* @__PURE__ */ u.jsx("path", { d: `M${Te.from.x} ${Te.from.y} L${Te.to.x} ${Te.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...o.devices].sort((z, A) => (z.type === "gebaude" ? -1 : 0) - (A.type === "gebaude" ? -1 : 0)).map((z, A) => /* @__PURE__ */ u.jsxs("g", { transform: `translate(${z.x},${z.y})`, className: m ? "es-studio-object-edit" : "es-studio-object-view", opacity: z.visualOpacity ?? 1, onClick: (G) => {
          m || (G.stopPropagation(), f == null || f(z.id));
        }, children: [
          /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: z.width + 6, height: z.height + 6, rx: "14", fill: "none", stroke: p === z.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          z.type !== "gebaude" && /* @__PURE__ */ u.jsx(s1, { width: z.width, height: z.height, style: z.visualStyle || "free" }),
          /* @__PURE__ */ u.jsx("g", { filter: z.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ u.jsx(qm, { device: z, states: h, index: A, hass: y, editing: m, onOpenSensor: m ? void 0 : d }) }),
          m && /* @__PURE__ */ u.jsx("rect", { x: "0", y: "0", width: z.width, height: z.type === "gebaude" ? 87 : z.height, rx: "12", fill: "transparent", style: { cursor: E && p === z.id ? "crosshair" : "grab" }, onPointerDown: (G) => {
            E && p === z.id || ee(G, z.id, "device");
          }, onDoubleClick: (G) => {
            if (!E || p !== z.id) return;
            G.stopPropagation();
            const X = _e(G);
            X && (We == null || We(z.id, Math.round(ct((X.x - z.x) / z.width * 100, 0, 100)), Math.round(ct((X.y - z.y) / z.height * 100, 0, 100))));
          } }),
          m && z.ports.map((G) => {
            const X = Xa(z, G);
            return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${X.x - z.x},${X.y - z.y})`, className: "es-studio-port", style: { cursor: E && p === z.id ? "move" : "crosshair" }, onPointerDown: (Y) => L(Y, z, G), children: [
              /* @__PURE__ */ u.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ u.jsx("circle", { r: "6", fill: G.medium === "electric" ? "#e1ba72" : G.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, G.id);
          }),
          m && p === z.id && /* @__PURE__ */ u.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (G) => ee(G, z.id, "resize"), children: [
            /* @__PURE__ */ u.jsx("rect", { x: z.width - 14, y: z.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ u.jsx("path", { d: `M${z.width - 9} ${z.height + 2}l11 -11 M${z.width - 2} ${z.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, z.id)),
        o.lines.map((z) => {
          const A = Fp(o, z);
          if (A.length < 2) return null;
          const G = A.map((Y) => `${Y.x},${Y.y}`).join(" "), X = z.medium === "electric" ? "#69d6fc" : z.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ u.jsxs("g", { className: m ? "es-studio-line-edit" : "", children: [
            m && /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, z.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (Y) => {
              Y.stopPropagation(), q == null || q(z.id);
            }, onDoubleClick: (Y) => {
              if (!Le) return;
              const V = _e(Y);
              V && Le(z.id, V);
            } }),
            /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: X, strokeWidth: z.width * 2.7, strokeOpacity: ".40", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: X, strokeWidth: z.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            z.sensors.map((Y) => {
              const V = Vm(A, Y.position);
              return Bi(h, Y.entityId), /* @__PURE__ */ u.jsx("g", { transform: `translate(${V.x},${V.y})`, onPointerDown: (me) => {
                m && (me.stopPropagation(), q == null || q(z.id), pe == null || pe(z.id, Y.id));
              }, className: m ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ u.jsx(Vn, { entityId: Y.entityId, label: Y.label, display: Y.display, hass: y, onOpen: () => d == null ? void 0 : d({ entityId: Y.entityId, label: Y.label, display: Y.display }) }) }, Y.id);
            }),
            m && b === z.id && z.waypoints.map((Y, V) => /* @__PURE__ */ u.jsx("rect", { x: Y.x - 7, y: Y.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (me) => ee(me, z.id, "waypoint", V) }, V))
          ] }, z.id);
        }),
        (o.freeLines || []).map((z) => /* @__PURE__ */ u.jsxs("g", { children: [
          /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((A) => A.x + "," + A.y).join(" "), stroke: z.color, strokeWidth: z.width * 3, strokeOpacity: z.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((A) => A.x + "," + A.y).join(" "), stroke: z.color, strokeWidth: z.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          m && /* @__PURE__ */ u.jsx("polyline", { points: z.points.map((A) => A.x + "," + A.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (A) => {
            A.stopPropagation(), Ae == null || Ae(z.id);
          } }),
          m && z.points.map((A, G) => /* @__PURE__ */ u.jsx("g", { onPointerDown: (X) => ye(X, z.id, G), className: "es-studio-sensor-edit", children: /* @__PURE__ */ u.jsx("circle", { cx: A.x, cy: A.y, r: se === z.id ? 9 : 6, fill: z.color, stroke: "#152336", strokeWidth: "2" }) }, G))
        ] }, z.id)),
        o.devices.filter((z) => z.type === "wohnhaus").flatMap((z) => (z.houseAddons || []).filter((A) => A.enabled !== !1 && A.kind !== "pv").map((A) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            transform: `translate(${z.x + z.width * A.x / 100},${z.y + (z.height - 29) * A.y / 100})`,
            opacity: A.visualOpacity ?? 1,
            onPointerDown: (G) => te(G, z, A.id),
            onClick: (G) => {
              m || (G.stopPropagation(), A.entityId ? d == null || d({ entityId: A.entityId, label: A.label, display: A.display }) : f == null || f(z.id));
            },
            style: { cursor: m ? "move" : "pointer" },
            children: [
              A.kind !== "sensor" && A.visualStyle === "frame" && /* @__PURE__ */ u.jsx("rect", { x: "-31", y: "-43", width: "62", height: "76", rx: "9", fill: "#192d3e", fillOpacity: ".87", stroke: "#7997a5", strokeWidth: "1.5" }),
              A.kind !== "sensor" && A.visualStyle === "platform" && /* @__PURE__ */ u.jsxs("g", { children: [
                /* @__PURE__ */ u.jsx("path", { d: "M-31 16L0 4L31 16L0 33Z", fill: "#385366", stroke: "#96b9bf", strokeWidth: "1.1" }),
                /* @__PURE__ */ u.jsx("path", { d: "M-31 16L0 33V37L-31 20Z", fill: "#1e3344" }),
                /* @__PURE__ */ u.jsx("path", { d: "M0 33L31 16V20L0 37Z", fill: "#1a2e3e" })
              ] }),
              A.kind === "sensor" ? /* @__PURE__ */ u.jsx("g", { transform: `scale(${A.size || 1})`, children: /* @__PURE__ */ u.jsx(Vn, { entityId: A.entityId || "", label: A.label, display: A.display || "value", hass: y, onOpen: () => d == null ? void 0 : d({ entityId: A.entityId || "", label: A.label, display: A.display }) }) }) : /* @__PURE__ */ u.jsx("g", { transform: `scale(${A.size || 1})`, filter: A.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ u.jsx(Om, { addon: A }) }),
              A.kind !== "sensor" && A.entityId && !m && /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ u.jsx(Vn, { entityId: A.entityId, label: A.label, display: A.display || "dot", hass: y, onOpen: () => d == null ? void 0 : d({ entityId: A.entityId || "", label: A.label }) }) }),
              m && /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          z.id + "-" + A.id
        ))),
        m && ae && /* @__PURE__ */ u.jsxs("g", { children: [
          Me.length > 0 && /* @__PURE__ */ u.jsx("polyline", { points: Me.map((z) => z.x + "," + z.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: "7 5", pointerEvents: "none" }),
          Me.map((z, A) => /* @__PURE__ */ u.jsx("circle", { cx: z.x, cy: z.y, r: "5", fill: "#77e2ff", stroke: "#0a1c2a", strokeWidth: "2", pointerEvents: "none" }, A)),
          ne.length > 1 && /* @__PURE__ */ u.jsx("polyline", { points: ne.map((z) => z.x + "," + z.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx(
            "rect",
            {
              x: "0",
              y: "0",
              width: wl,
              height: El,
              fill: "transparent",
              style: { cursor: "crosshair", touchAction: "none" },
              onPointerDown: Jt,
              onPointerMove: S,
              onPointerUp: B,
              onPointerCancel: () => {
                Q.current = null, I([]);
              }
            }
          )
        ] })
      ]
    }
  );
}
function Qm({ plant: o, device: h, hass: y, onClose: d, onSensor: f }) {
  const m = ["schichtspeicher", "warmwasserspeicher"].includes(h.type), p = o.lines.filter((w) => w.fromId === h.id || w.toId === h.id), b = [...h.temperatures].filter((w) => Bi(y == null ? void 0 : y.states, w.entityId) !== null).sort((w, R) => w.height - R.height);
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
      /* @__PURE__ */ u.jsx("div", { className: "es-object-preview", children: m ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: b.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : b.map((w) => /* @__PURE__ */ u.jsx("stop", { offset: w.height + "%", stopColor: ya(Bi(y == null ? void 0 : y.states, w.entityId)) }, w.id)) }) }),
        /* @__PURE__ */ u.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ u.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": h.name, children: /* @__PURE__ */ u.jsx(zs, { device: { ...h, width: 140, height: 130 } }) }) }),
      h.type === "wohnhaus" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(Jp, { size: 16 }),
          " Gebäudeausstattung (",
          (h.houseAddons || []).length,
          ")"
        ] }),
        (h.houseAddons || []).filter((w) => w.enabled !== !1).length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (h.houseAddons || []).filter((w) => w.enabled !== !1).map((w) => w.entityId ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: w.entityId, label: h.name + " · " + w.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: w.label }),
          /* @__PURE__ */ u.jsx("strong", { children: Ss(y, w.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, w.id) : /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: w.label }),
          /* @__PURE__ */ u.jsx("strong", { children: w.kind === "pv" ? (w.cols || 4) * (w.rows || 2) + " Module" : "–" })
        ] }, w.id))
      ] }),
      (m || h.type === "wassertank") && h.volumeLiters !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ u.jsx("span", { children: h.type === "wassertank" ? "Tankvolumen" : "Speichervolumen" }),
        /* @__PURE__ */ u.jsxs("strong", { children: [
          h.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      h.entityId && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: h.entityId, label: h.name }), children: [
        /* @__PURE__ */ u.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ u.jsx("strong", { children: Ss(y, h.entityId) }),
        /* @__PURE__ */ u.jsx("span", { children: "›" })
      ] }),
      h.temperatures.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(n1, { size: 16 }),
          " Temperaturen"
        ] }),
        h.temperatures.map((w) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: w.entityId, label: h.name + " · " + w.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: w.label }),
          /* @__PURE__ */ u.jsx("strong", { children: Ss(y, w.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, w.id))
      ] }),
      /* @__PURE__ */ u.jsxs("h3", { children: [
        /* @__PURE__ */ u.jsx(Jp, { size: 16 }),
        " Verbindungen (",
        p.length,
        ")"
      ] }),
      p.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      p.map((w) => {
        const R = o.devices.find((C) => C.id === (w.fromId === h.id ? w.toId : w.fromId));
        return /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: w.medium === "electric" ? "Strom" : w.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ u.jsx("strong", { children: (R == null ? void 0 : R.name) || "Verbindung" })
        ] }, w.id);
      }),
      /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Es = (o, h) => {
  var d;
  const y = o == null ? void 0 : o[h];
  return y && !["unknown", "unavailable"].includes(y.state) ? y.state + ((d = y.attributes) != null && d.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "") : "—";
}, Xm = (o) => o === "wohnhaus" ? vm : ["pv_anlage", "wechselrichter"].includes(o) ? Em : o === "batteriespeicher" ? xm : ["schichtspeicher", "warmwasserspeicher"].includes(o) ? n1 : mc, Km = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function f1({ d: o, title: h, states: y, onSelect: d }) {
  const f = Xm(o.type), m = o.temperatures.find((p) => p.entityId);
  return /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => d(o.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(f, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      h || o.name,
      /* @__PURE__ */ u.jsx("small", { children: o.type === "wohnhaus" ? "Gebäude" : o.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: o.entityId ? Es(y, o.entityId) : m ? Es(y, m.entityId) : "›" })
  ] });
}
function Jm({ w: o, plant: h, states: y, onSelect: d, onSensor: f, time: m }) {
  if (o.enabled === !1) return null;
  const p = h.devices.find((b) => b.id === o.deviceId);
  return o.kind === "device" && p ? /* @__PURE__ */ u.jsx(f1, { d: p, title: o.title || p.name, states: y, onSelect: d }) : o.kind === "clock" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ u.jsx(i1, { size: 15 }),
    /* @__PURE__ */ u.jsx("span", { children: o.title || "Uhrzeit" }),
    /* @__PURE__ */ u.jsx("strong", { children: m })
  ] }) : o.kind === "text" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-text", children: [
    /* @__PURE__ */ u.jsx("strong", { children: o.title }),
    /* @__PURE__ */ u.jsx("p", { children: o.text || "Notiz" })
  ] }) : o.kind === "sensor" ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-item", onClick: () => o.entityId && f({ entityId: o.entityId, label: o.title }), children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(mc, { size: 16 }) }),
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
function Wm({ plant: o, states: h, onSelect: y, onSensor: d, onClose: f }) {
  var E;
  const [m, p] = He.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  He.useEffect(() => {
    const D = window.setInterval(() => p((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(D);
  }, []);
  const b = o.sidebar, w = o.devices.filter((D) => Km.includes(D.type)), R = o.devices.filter((D) => D.type === "wohnhaus"), C = (b == null ? void 0 : b.showAuto) !== !1;
  return /* @__PURE__ */ u.jsxs("aside", { className: "es-flow-sidebar", style: { width: (b == null ? void 0 : b.width) || 205 }, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(jm, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: f, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ u.jsx(bm, { size: 17 }) })
    ] }),
    /* @__PURE__ */ u.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    C && w.length === 0 && !((E = b == null ? void 0 : b.widgets) != null && E.length) && /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-list", children: [
      C && w.map((D) => /* @__PURE__ */ u.jsx(f1, { d: D, states: h, onSelect: y }, D.id)),
      ((b == null ? void 0 : b.widgets) || []).map((D) => /* @__PURE__ */ u.jsx(Jm, { w: D, plant: o, states: h, onSelect: y, onSensor: d, time: m }, D.id))
    ] }),
    C && R.some((D) => (D.houseAddons || []).some((q) => q.enabled !== !1 && q.kind !== "pv")) && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ u.jsx("h4", { children: "Gebäude" }),
      R.flatMap((D) => (D.houseAddons || []).filter((q) => q.enabled !== !1 && q.kind !== "pv").map((q) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => q.entityId ? d({ entityId: q.entityId, label: q.label }) : y(D.id), children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          q.kind === "wallbox" ? "ϟ" : q.kind === "klima" ? "❄" : q.kind === "grid" ? "⌁" : "◉",
          " ",
          q.label
        ] }),
        /* @__PURE__ */ u.jsx("b", { children: q.entityId ? Es(h, q.entityId) : "›" })
      ] }, q.id)))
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
function Fm({ template: o, onAdd: h, style: y, opacity: d }) {
  const f = ["schichtspeicher", "warmwasserspeicher"].includes(o.id);
  return /* @__PURE__ */ u.jsxs("div", { className: "studio-graphic-card", children: [
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphic-art", children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 115", role: "img", "aria-label": o.label, children: /* @__PURE__ */ u.jsxs("g", { opacity: d, children: [
      /* @__PURE__ */ u.jsx(s1, { width: 140, height: 115, style: y }),
      f ? $m(o.id) : /* @__PURE__ */ u.jsx(u1, { type: o.id })
    ] }) }) }),
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphic-name", children: o.label }),
    /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => h(o.id), title: o.label + " zur Anlage hinzufügen", children: [
      /* @__PURE__ */ u.jsx(wm, { size: 14 }),
      " Einfügen"
    ] })
  ] });
}
function Pm({ onClose: o, onAdd: h }) {
  const [y, d] = He.useState("free"), [f, m] = He.useState(1);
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
      /* @__PURE__ */ u.jsx("div", { className: "studio-gallery-choices", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([p, b]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: y === p ? "active" : "", onClick: () => d(p), children: b }, p)) }),
      /* @__PURE__ */ u.jsxs("label", { children: [
        "Deckkraft ",
        /* @__PURE__ */ u.jsxs("strong", { children: [
          Math.round(f * 100),
          " %"
        ] }),
        /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round(f * 100), onChange: (p) => m(Number(p.target.value) / 100) })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphics-scroll", children: Im.map((p) => /* @__PURE__ */ u.jsxs("section", { className: "studio-graphics-section", children: [
      /* @__PURE__ */ u.jsx("h3", { children: p.name }),
      /* @__PURE__ */ u.jsx("div", { className: "studio-graphics-grid", children: p.ids.map((b) => {
        const w = Zl.find((R) => R.id === b);
        return w ? /* @__PURE__ */ u.jsx(Fm, { template: w, onAdd: h, style: y, opacity: f }, b) : null;
      }) })
    ] }, p.name)) })
  ] });
}
const Qa = () => {
  var o;
  return ((o = crypto.randomUUID) == null ? void 0 : o.call(crypto)) || Math.random().toString(36).slice(2);
}, oc = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, rc = (o, h) => ["wohnhaus", "gebaude"].includes(o) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(o) ? "display" : h, cc = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, dc = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, js = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, Pp = (o) => o === "schichtspeicher" || o === "warmwasserspeicher";
function e1({ value: o, min: h, max: y, onCommit: d }) {
  const [f, m] = He.useState(String(Math.round(o)));
  He.useEffect(() => m(String(Math.round(o))), [o]);
  const p = () => {
    const b = Number(f);
    Number.isFinite(b) ? d(Math.max(h, Math.min(y, b))) : m(String(Math.round(o)));
  };
  return /* @__PURE__ */ u.jsx(
    "input",
    {
      type: "number",
      min: h,
      max: y,
      value: f,
      onChange: (b) => m(b.target.value),
      onBlur: p,
      onKeyDown: (b) => {
        b.key === "Enter" && b.currentTarget.blur();
      }
    }
  );
}
function ex({ plant: o, states: h, onSave: y, onClose: d, forceSave: f = !1 }) {
  var Qn, Mt, Xn, qi, Qi, ja, Kn, Xi, Jn, Wn, Ql;
  const [m, p] = Ce.useState(() => structuredClone(o)), [b, w] = Ce.useState(null), [R, C] = Ce.useState(null), [E, D] = Ce.useState(null), [q, pe] = Ce.useState(!1), [be, P] = Ce.useState([]), [de, ve] = Ce.useState(!1), [Le, Ze] = Ce.useState(!1), [Je, Ae] = Ce.useState(null), [se, re] = Ce.useState(null), [We, ae] = Ce.useState("all"), [Me, Ie] = Ce.useState(""), [et, at] = Ce.useState(!1), [ke, Q] = Ce.useState(!1), [ne, I] = Ce.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [Te, je] = Ce.useState(!0), [At, _e] = Ce.useState(!0), [Jt, S] = Ce.useState(!1), [B, ee] = Ce.useState(!1), te = Ce.useMemo(() => Object.entries(h || {}).filter(([r]) => r.startsWith("sensor.") || r.startsWith("binary_sensor.") || r.startsWith("switch.") || r.startsWith("number.")).slice(0, 2e3), [h]), ye = Ce.useMemo(() => Zl.filter((r) => (We === "all" || rc(r.id, r.kind) === We) && r.label.toLowerCase().includes(Me.toLowerCase())), [We, Me]), L = m.devices.find((r) => r.id === b), ue = m.lines.find((r) => r.id === R), J = (m.freeLines || []).find((r) => r.id === E), W = (r) => {
    p((x) => r(x)), at(!0);
  }, z = (r) => {
    b && W((x) => ({ ...x, devices: x.devices.map((j) => j.id === b ? { ...j, ...r } : j) }));
  }, A = (r) => {
    R && W((x) => ({ ...x, lines: x.lines.map((j) => j.id === R ? { ...j, ...r } : j) }));
  }, G = (r) => {
    E && W((x) => ({ ...x, freeLines: (x.freeLines || []).map((j) => j.id === E ? { ...j, ...r } : j) }));
  }, X = (r) => W((x) => {
    var j, Z, ie;
    return { ...x, sidebar: { width: ((j = x.sidebar) == null ? void 0 : j.width) || 205, widgets: ((Z = x.sidebar) == null ? void 0 : Z.widgets) || [], showAuto: ((ie = x.sidebar) == null ? void 0 : ie.showAuto) ?? !0, ...r } };
  }), Y = (r, x) => {
    var j;
    return X({ widgets: (((j = m.sidebar) == null ? void 0 : j.widgets) || []).map((Z) => Z.id === r ? { ...Z, ...x } : Z) });
  }, V = async (r, x) => {
    if (!(!L || L.type !== "wohnhaus")) {
      if (!x.type.startsWith("image/")) {
        I("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const j = URL.createObjectURL(x), Z = new Image();
        try {
          Z.src = j, await Z.decode();
        } finally {
          URL.revokeObjectURL(j);
        }
        const ie = Math.min(1, 1600 / Math.max(Z.naturalWidth, Z.naturalHeight)), ge = document.createElement("canvas");
        ge.width = Math.round(Z.naturalWidth * ie), ge.height = Math.round(Z.naturalHeight * ie);
        const Fe = ge.getContext("2d");
        if (!Fe) throw Error("Canvas nicht verfügbar");
        Fe.drawImage(Z, 0, 0, ge.width, ge.height);
        const xt = ge.toDataURL("image/jpeg", 0.84);
        if (xt.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        z({ houseImages: { ...L.houseImages, [r]: xt } }), I((r === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (j) {
        I("Bild konnte nicht geladen werden: " + (j instanceof Error ? j.message : "Dateifehler"));
      }
    }
  }, me = async (r) => {
    if (!L) return;
    const x = L.id;
    if (!["image/png", "image/webp", "image/jpeg"].includes(r.type)) {
      I("Bitte ein PNG, WebP oder JPG verwenden. Transparenz bleibt bei PNG/WebP erhalten.");
      return;
    }
    try {
      const j = await new Promise((Z, ie) => {
        const ge = new FileReader();
        ge.onerror = () => ie(Error("Lesefehler")), ge.onload = () => Z(String(ge.result || "")), ge.readAsDataURL(r);
      });
      if (j.length > 18e5) throw Error("Maximal 1,3 MB. Bitte als komprimiertes WebP speichern.");
      W((Z) => ({ ...Z, devices: Z.devices.map((ie) => ie.id === x ? { ...ie, artImage: j } : ie) })), I("3D-Objektbild übernommen. Transparenz und Perspektive bleiben erhalten. Bitte speichern.");
    } catch (j) {
      I("Objektbild konnte nicht übernommen werden: " + (j instanceof Error ? j.message : "Dateifehler"));
    }
  }, De = (r, x) => {
    if (!L) return;
    const j = L.ports.map((Z) => Z.id === r ? { ...Z, ...x } : Z);
    z({ ports: j });
  }, nt = (r, x) => {
    L && z({ temperatures: L.temperatures.map((j) => j.id === r ? { ...j, ...x } : j) });
  }, Ml = (r) => {
    const x = m.devices.length, j = m.devices.find((ge) => ge.id === b && ge.type === "gebaude"), Z = r !== "gebaude" && r !== "wohnhaus" ? j : void 0, ie = r1(r, Z ? Z.x + 70 : 55 + x % 5 * 170, Z ? Z.y + 95 : 65 + Math.floor(x / 5) % 3 * 160);
    Z && (ie.parentId = Z.id), W((ge) => ({ ...ge, devices: [...ge.devices, ie] })), w(ie.id), C(null), D(null), ve(!1), _e(!0), I("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, Tl = (r, x) => {
    if (!se) {
      re({ device: r, port: x }), I("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const j = $p(m, se.device, se.port, r, x);
      W((Z) => ({ ...Z, lines: [...Z.lines, j] })), C(j.id), D(null), w(null), ve(!1), I("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (j) {
      I(j instanceof Error ? j.message : "Verbindung nicht möglich");
    }
    re(null);
  }, il = async () => {
    Q(!0);
    try {
      await y(Zn(m)), at(!1), d();
    } catch (r) {
      I("Speichern fehlgeschlagen: " + (r instanceof Error ? r.message : "Bitte erneut versuchen"));
    } finally {
      Q(!1);
    }
  }, fl = () => {
    L ? (W((r) => ({ ...r, lines: r.lines.filter((x) => x.fromId !== L.id && x.toId !== L.id), devices: r.devices.filter((x) => x.id !== L.id).map((x) => x.parentId === L.id ? { ...x, parentId: void 0 } : x) })), w(null)) : ue ? (W((r) => ({ ...r, lines: r.lines.filter((x) => x.id !== ue.id) })), C(null)) : J && (W((r) => ({ ...r, freeLines: (r.freeLines || []).filter((x) => x.id !== J.id) })), D(null));
  }, ql = () => {
    const r = new Blob([JSON.stringify(m, null, 2)], { type: "application/json" }), x = URL.createObjectURL(r), j = document.createElement("a");
    j.href = x, j.download = "energy-studio-anlage.json", j.click(), setTimeout(() => URL.revokeObjectURL(x), 2e3);
  }, va = async (r) => {
    var j;
    const x = (j = r.currentTarget.files) == null ? void 0 : j[0];
    if (x) {
      try {
        const Z = Zn(JSON.parse(await x.text()));
        p(Z), at(!0), w(null), C(null), re(null), I("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (Z) {
        I(Z instanceof Error ? Z.message : "Ungültige JSON-Datei");
      }
      r.currentTarget.value = "";
    }
  }, ft = (r, x) => {
    ue && A({ sensors: ue.sensors.map((j) => j.id === r ? { ...j, ...x } : j) });
  }, Et = () => {
    var x;
    if (!L) return;
    const r = ((x = Zl.find((j) => j.id === L.type)) == null ? void 0 : x.kind) === "electric" ? "electric" : "thermal";
    z({ ports: [...L.ports, { id: Qa(), label: "Neuer Anschluss", medium: r, role: "neutral", side: "right", height: 50, x: 50, y: 50 }] });
  }, Gi = (r) => {
    L && (z({ ports: L.ports.filter((x) => x.id !== r) }), W((x) => ({ ...x, lines: x.lines.filter((j) => !(j.fromId === L.id && j.fromPort === r) && !(j.toId === L.id && j.toPort === r)) })));
  }, Yi = (r, x, j, Z) => {
    try {
      const ie = $p(m, r, x, j, Z);
      W((ge) => ({ ...ge, lines: [...ge.lines, ie] })), C(ie.id), w(null), re(null), _e(!0), I("Verbindung erstellt");
    } catch (ie) {
      I(ie instanceof Error ? ie.message : "Verbindung nicht möglich");
    }
  }, Ms = (r) => {
    pe(!1), P([]), C(r), D(null), w(null), ve(!1), _e(!0);
  }, qn = (r) => {
    pe(!1), P([]), D(r), C(null), w(null), ve(!1), _e(!0);
  }, Ka = (r) => {
    if (r.length < 2) return;
    const x = r.slice(0, 40).map((Z) => ({ x: Math.round(Z.x), y: Math.round(Z.y) })), j = { id: Qa(), name: "Neonleitung", color: "#6ad9ff", width: 3, glow: !0, points: x };
    W((Z) => ({ ...Z, freeLines: [...Z.freeLines || [], j] })), D(j.id), C(null), w(null), pe(!1), P([]), _e(!0), I("Neonleitung direkt im Hausbild gezeichnet. Farbe und Stärke rechts einstellen. Danach Speichern.");
  }, Vi = () => {
    if (be.length < 2) {
      I("Mindestens zwei Stellen im Bild anklicken oder mit gedrückter Maus eine Linie zeichnen.");
      return;
    }
    Ka(be);
  }, Zi = () => {
    pe(!0), P([]), w(null), C(null), D(null), re(null), ve(!1), I("ZEICHNEN: Auf das Hausbild klicken für Eckpunkte oder mit gedrückter Maustaste eine Linie frei ziehen. Anschließend „Fertig“.");
  }, Ts = (r) => {
    pe(!1), P([]), w(r), C(null), D(null), ve(!1), _e(!0);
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
      /* @__PURE__ */ u.jsx("button", { title: "Komponenten", onClick: () => je((r) => !r), type: "button", children: "＋" }),
      /* @__PURE__ */ u.jsx("button", { type: "button", className: Le ? "studio-active" : "", onClick: () => Ze((r) => !r), title: "Alle 3D-Komponentengrafiken ansehen", children: "▦ Grafikübersicht" }),
      /* @__PURE__ */ u.jsx("button", { title: "Eigenschaften", onClick: () => _e((r) => !r), type: "button", children: "⚙" }),
      /* @__PURE__ */ u.jsx("button", { title: "Sidebar bearbeiten", className: de ? "studio-active" : "", onClick: () => {
        ve(!0), w(null), C(null), D(null), _e(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ u.jsx("button", { title: "Im Hausbild frei zeichnen", className: q ? "studio-active" : "", onClick: q ? () => {
        pe(!1), P([]), I("Zeichnen abgebrochen.");
      } : Zi, type: "button", children: q ? "✕ Zeichnen abbrechen" : "✎ Leitung zeichnen" }),
      q && /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-save", onClick: Vi, disabled: be.length < 2, children: "✓ Leitung fertig" }),
      q && be.length > 0 && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => P((r) => r.slice(0, -1)), children: "↶ Letzter Punkt" }),
      /* @__PURE__ */ u.jsx("button", { title: "Anlage als JSON sichern", onClick: ql, type: "button", children: "↓" }),
      /* @__PURE__ */ u.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ u.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (r) => {
          va(r);
        } })
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (p({ schema: 2, name: m.name, devices: [], lines: [] }), at(!0), w(null), C(null), re(null), I("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-save", type: "button", onClick: il, disabled: !et && !f || ke, children: ke ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-close", type: "button", onClick: d, children: "Schließen" })
    ] }),
    Le ? /* @__PURE__ */ u.jsx(Pm, { onClose: () => Ze(!1), onAdd: (r) => {
      Ml(r), Ze(!1);
    } }) : /* @__PURE__ */ u.jsxs("div", { className: "studio-panels", children: [
      Te && /* @__PURE__ */ u.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ u.jsx("span", { className: "studio-palette-count", children: ye.length })
        ] }),
        /* @__PURE__ */ u.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: Me, onChange: (r) => Ie(r.target.value) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-category-nav", children: Object.entries(oc).map(([r, x]) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: We === r ? "active" : "", onClick: () => ae(r), children: [
          r === "all" ? "▦" : cc[r],
          " ",
          /* @__PURE__ */ u.jsx("span", { children: x })
        ] }, r)) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-catalog", children: (We === "all" && !Me ? Object.keys(oc).filter((r) => r !== "all") : ["results"]).map((r) => /* @__PURE__ */ u.jsxs("section", { className: "studio-catalog-section", children: [
          r !== "results" && /* @__PURE__ */ u.jsxs("h4", { children: [
            cc[r],
            " ",
            oc[r]
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-catalog-items", children: ye.filter((x) => r === "results" || rc(x.id, x.kind) === r).map((x) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => Ml(x.id), children: [
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-symbol", children: cc[rc(x.id, x.kind)] }),
            /* @__PURE__ */ u.jsx("span", { children: x.label }),
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, x.id)) })
        ] }, r)) })
      ] }),
      /* @__PURE__ */ u.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ u.jsx("strong", { children: m.name }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-zoom-control", title: "Darstellungszoom in Home Assistant", children: [
            "HA-Zoom ",
            (m.canvasZoom ?? 1).toFixed(1),
            "×",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "2.5", step: ".1", value: m.canvasZoom ?? 1, onChange: (r) => W((x) => ({ ...x, canvasZoom: Number(r.target.value) })) })
          ] }),
          /* @__PURE__ */ u.jsx("span", { children: q ? "Zeichnen: klicken = Eckpunkt · Maus ziehen = Freihand" : se ? "● Zielanschluss wählen" : "Objekte · Neonleitungen · Sensoren ziehen" }),
          /* @__PURE__ */ u.jsxs("div", { className: "studio-view-shift", children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Bild X ",
              /* @__PURE__ */ u.jsx("input", { type: "number", step: "10", value: m.canvasShiftX ?? 0, onChange: (r) => W((x) => ({ ...x, canvasShiftX: Number(r.target.value) || 0 })) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Bild Y ",
              /* @__PURE__ */ u.jsx("input", { type: "number", step: "10", value: m.canvasShiftY ?? 0, onChange: (r) => W((x) => ({ ...x, canvasShiftY: Number(r.target.value) || 0 })) })
            ] })
          ] }),
          se && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            re(null), I("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ u.jsx(
          d1,
          {
            plant: m,
            states: h,
            editing: !0,
            selectedDevice: b,
            selectedLine: R,
            selectedFreeLine: E,
            drawing: q,
            drawingPoints: be,
            onDrawPoint: (r) => P((x) => x.length < 40 ? [...x, r] : x),
            onDrawStroke: (r) => Ka(r),
            onPickFreeLine: qn,
            onMoveFreePoint: (r, x, j) => W((Z) => ({ ...Z, freeLines: (Z.freeLines || []).map((ie) => ie.id === r ? { ...ie, points: ie.points.map((ge, Fe) => Fe === x ? j : ge) } : ie) })),
            onPickHouseAddon: (r, x) => {
              w(r), Ae(x), ve(!1), _e(!0);
            },
            onMoveHouseAddon: (r, x, j, Z) => W((ie) => ({ ...ie, devices: ie.devices.map((ge) => ge.id === r ? { ...ge, houseAddons: (ge.houseAddons || []).map((Fe) => Fe.id === x ? { ...Fe, x: j, y: Z } : Fe) } : ge) })),
            onPickDevice: Ts,
            onPickLine: Ms,
            onPickPort: Tl,
            onConnectPorts: Yi,
            portEditing: B && !!b,
            onMovePort: (r, x, j, Z) => W((ie) => ({ ...ie, devices: ie.devices.map((ge) => ge.id === r ? { ...ge, ports: ge.ports.map((Fe) => Fe.id === x ? { ...Fe, x: j, y: Z } : Fe) } : ge) })),
            onAddPortAt: (r, x, j) => W((Z) => ({ ...Z, devices: Z.devices.map((ie) => {
              var ge;
              return ie.id === r ? { ...ie, ports: [...ie.ports, { id: Qa(), label: "Bildanschluss", medium: ((ge = Zl.find((Fe) => Fe.id === ie.type)) == null ? void 0 : ge.kind) === "electric" ? "electric" : "thermal", role: "neutral", side: "left", height: 50, x, y: j }] } : ie;
            }) })),
            onPickLineSensor: (r, x) => {
              C(r), _e(!0);
            },
            onMoveDevice: (r, x, j) => W((Z) => {
              const ie = Z.devices.find((xt) => xt.id === r);
              if (!ie) return Z;
              const ge = x - ie.x, Fe = j - ie.y;
              return { ...Z, devices: Z.devices.map((xt) => xt.id === r ? { ...xt, x, y: j } : ie.type === "gebaude" && xt.parentId === r ? { ...xt, x: xt.x + ge, y: xt.y + Fe } : xt) };
            }),
            onAssignParent: (r, x) => W((j) => ({ ...j, devices: j.devices.map((Z) => Z.id === r ? { ...Z, parentId: x } : Z) })),
            onResizeDevice: (r, x, j) => W((Z) => ({ ...Z, devices: Z.devices.map((ie) => ie.id === r ? { ...ie, width: x, height: j } : ie) })),
            onMoveWaypoint: (r, x, j) => W((Z) => ({ ...Z, lines: Z.lines.map((ie) => ie.id === r ? { ...ie, waypoints: ie.waypoints.map((ge, Fe) => Fe === x ? j : ge) } : ie) })),
            onAddWaypoint: (r, x) => W((j) => ({ ...j, lines: j.lines.map((Z) => Z.id === r ? { ...Z, waypoints: [...Z.waypoints, x] } : Z) }))
          }
        ) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-message", children: ne })
      ] }),
      At && /* @__PURE__ */ u.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ u.jsx("h3", { children: de ? "Seitenleiste" : "Eigenschaften" }),
        de ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form studio-sidebar-editor", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Sidebar · eigene Einstellungen pro Dashboard-Karte" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite: ",
            ((Qn = m.sidebar) == null ? void 0 : Qn.width) || 205,
            " px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((Mt = m.sidebar) == null ? void 0 : Mt.width) || 205, onChange: (r) => X({ width: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: ((Xn = m.sidebar) == null ? void 0 : Xn.showAuto) !== !1, onChange: (r) => X({ showAuto: r.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const r = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            X({ showAuto: !1, widgets: m.devices.filter((x) => r.includes(x.type)).map((x) => ({ id: Qa(), kind: "device", title: x.name, deviceId: x.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((r) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => {
            var x;
            return X({ widgets: [...((x = m.sidebar) == null ? void 0 : x.widgets) || [], { id: Qa(), kind: r, title: r === "device" ? "Gerät" : r === "sensor" ? "Livewert" : r === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            r === "device" ? "Gerät" : r === "sensor" ? "Sensor" : r === "clock" ? "Uhrzeit" : "Text"
          ] }, r)) }),
          (((qi = m.sidebar) == null ? void 0 : qi.widgets) || []).map((r, x) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsxs("strong", { children: [
                x + 1,
                ". ",
                r.title
              ] }),
              /* @__PURE__ */ u.jsx("button", { title: "Entfernen", type: "button", onClick: () => X({ widgets: m.sidebar.widgets.filter((j) => j.id !== r.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: r.enabled !== !1, onChange: (j) => Y(r.id, { enabled: j.target.checked }) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ u.jsx("input", { value: r.title, onChange: (j) => Y(r.id, { title: j.target.value }) })
            ] }),
            r.kind === "device" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ u.jsxs("select", { value: r.deviceId || "", onChange: (j) => Y(r.id, { deviceId: j.target.value }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "Bitte auswählen" }),
                m.devices.map((j) => /* @__PURE__ */ u.jsx("option", { value: j.id, children: j.name }, j.id))
              ] })
            ] }),
            r.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: r.entityId || "", onChange: (j) => Y(r.id, { entityId: j.target.value }) })
            ] }),
            r.kind === "text" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ u.jsx("textarea", { rows: 3, value: r.text || "", maxLength: 400, onChange: (j) => Y(r.id, { text: j.target.value }) })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: x === 0, onClick: () => {
                const j = [...m.sidebar.widgets];
                [j[x - 1], j[x]] = [j[x], j[x - 1]], X({ widgets: j });
              }, children: "↑" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: x === m.sidebar.widgets.length - 1, onClick: () => {
                const j = [...m.sidebar.widgets];
                [j[x], j[x + 1]] = [j[x + 1], j[x]], X({ widgets: j });
              }, children: "↓" })
            ] })
          ] }, r.id))
        ] }) : L ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: (Qi = Zl.find((r) => r.id === L.type)) == null ? void 0 : Qi.label }),
          L.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ u.jsxs("select", { value: L.parentId || "", onChange: (r) => z({ parentId: r.target.value || void 0 }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "", children: "Ohne Gruppe" }),
              m.devices.filter((r) => r.type === "gebaude").map((r) => /* @__PURE__ */ u.jsx("option", { value: r.id, children: r.name }, r.id))
            ] })
          ] }),
          L.type === "gebaude" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              m.devices.filter((r) => r.parentId === L.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => je(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          L.type === "wohnhaus" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "⌂ Tag- und Nachtansicht" }),
            /* @__PURE__ */ u.jsx("small", { children: "Deine Hausbilder bleiben privat in der Anlagenkonfiguration und werden nicht im öffentlichen GitHub-Repository gespeichert. Für Synchronisation die HA-Integration verwenden." }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Helles Tagesbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (r) => {
                var j;
                const x = (j = r.currentTarget.files) == null ? void 0 : j[0];
                x && V("day", x), r.currentTarget.value = "";
              } })
            ] }),
            ((ja = L.houseImages) == null ? void 0 : ja.day) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ houseImages: { ...L.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (r) => {
                var j;
                const x = (j = r.currentTarget.files) == null ? void 0 : j[0];
                x && V("night", x), r.currentTarget.value = "";
              } })
            ] }),
            ((Kn = L.houseImages) == null ? void 0 : Kn.night) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ houseImages: { ...L.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ u.jsxs("select", { value: ((Xi = L.houseImages) == null ? void 0 : Xi.mode) || "auto", onChange: (r) => z({ houseImages: { ...L.houseImages, mode: r.target.value } }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ u.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ u.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((Jn = L.houseImages) == null ? void 0 : Jn.mode) || "auto") === "auto" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Wn = L.houseImages) == null ? void 0 : Wn.dayFrom) ?? 7, onChange: (r) => z({ houseImages: { ...L.houseImages, dayFrom: Math.min(23, Math.max(0, Number(r.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Ql = L.houseImages) == null ? void 0 : Ql.nightFrom) ?? 19, onChange: (r) => z({ houseImages: { ...L.houseImages, nightFrom: Math.min(23, Math.max(0, Number(r.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ u.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ u.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: Object.keys(dc).filter((r) => r !== "pv").map((r) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => z({ houseAddons: [...L.houseAddons || [], { id: Qa(), kind: r, label: dc[r] + " " + ((L.houseAddons || []).filter((x) => x.kind === r).length + 1), x: r === "sensor" ? 45 : r === "wallbox" ? 79 : r === "klima" ? 65 : r === "grid" ? 10 : 65, y: r === "sensor" ? 48 : r === "wallbox" ? 70 : r === "klima" ? 74 : r === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              dc[r]
            ] }, r)) }),
            (L.houseAddons || []).map((r) => /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ u.jsxs("summary", { children: [
                Je === r.id ? "◎ " : r.enabled === !1 ? "○ " : "● ",
                r.label
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: r.label, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, label: x.target.value } : j) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: r.enabled !== !1, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, enabled: x.target.checked } : j) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: r.x, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, x: Math.min(100, Math.max(0, Number(x.target.value) || 0)) } : j) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: r.y, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, y: Math.min(100, Math.max(0, Number(x.target.value) || 0)) } : j) }) })
                ] })
              ] }),
              r.kind !== "sensor" && r.kind !== "pv" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Symbolgröße ",
                r.size || 1,
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: r.size || 1, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, size: Number(x.target.value) } : j) }) })
              ] }),
              r.kind !== "sensor" && /* @__PURE__ */ u.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "Sockel"], ["frame", "Rahmen"]].map(([x, j]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: (r.visualStyle || "free") === x ? "active" : "", onClick: () => z({ houseAddons: L.houseAddons.map((Z) => Z.id === r.id ? { ...Z, visualStyle: x } : Z) }), children: j }, x)) }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Deckkraft: ",
                Math.round((r.visualOpacity ?? 1) * 100),
                " %",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((r.visualOpacity ?? 1) * 100), onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, visualOpacity: Number(x.target.value) / 100 } : j) }) })
              ] }),
              r.kind !== "sensor" && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Objektschatten" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: r.visualShadow !== !1, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, visualShadow: x.target.checked } : j) }) })
              ] }),
              r.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ u.jsx("select", { value: r.display || "value", onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, display: x.target.value } : j) }), children: Object.entries(js).map(([x, j]) => /* @__PURE__ */ u.jsx("option", { value: x, children: j }, x)) })
              ] }),
              r.kind === "pv" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "12", value: r.cols || 4, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, cols: Math.min(12, Math.max(1, Number(x.target.value) || 1)) } : j) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "8", value: r.rows || 2, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, rows: Math.min(8, Math.max(1, Number(x.target.value) || 1)) } : j) }) })
                ] })
              ] }),
              r.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensorgröße ",
                (r.size || 1).toFixed(1),
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: r.size || 1, onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, size: Number(x.target.value) } : j) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: r.entityId || "", onChange: (x) => z({ houseAddons: L.houseAddons.map((j) => j.id === r.id ? { ...j, entityId: x.target.value } : j) }) })
              ] }),
              /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: () => z({ houseAddons: L.houseAddons.filter((x) => x.id !== r.id) }), children: "Element entfernen" })
            ] }, r.id))
          ] }),
          L.type !== "wohnhaus" && L.type !== "gebaude" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Gerendertes 3D-Objekt" }),
            /* @__PURE__ */ u.jsx("small", { children: "Hier kannst du eine freigestellte PNG- oder WebP-Grafik nutzen. Sie ersetzt die bisherige SVG-Zeichnung und bleibt zusammen mit der Anlage gespeichert." }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Eigene 3D-Grafik hochladen",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/png,image/webp,image/jpeg", onChange: (r) => {
                var j;
                const x = (j = r.currentTarget.files) == null ? void 0 : j[0];
                x && me(x), r.currentTarget.value = "";
              } })
            ] }),
            L.artImage && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Gerenderte Grafik aktiv" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ artImage: void 0 }), children: "SVG verwenden" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Darstellung" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([r, x]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: (L.visualStyle || "free") === r ? "active" : "", onClick: () => z({ visualStyle: r }), children: x }, r)) }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Deckkraft: ",
            Math.round((L.visualOpacity ?? 1) * 100),
            " %",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((L.visualOpacity ?? 1) * 100), onChange: (r) => z({ visualOpacity: Number(r.target.value) / 100 }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Weicher Objektschatten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: L.visualShadow !== !1, onChange: (r) => z({ visualShadow: r.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("small", { children: "Freigestellt: nur das Objekt. Sockel: 3D-Plattform. Rahmen: dunkle Glas-Kachel. Alle Einstellungen gelten nur für dieses Objekt." }),
          /* @__PURE__ */ u.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: L.name, onChange: (r) => z({ name: r.target.value }) })
          ] }),
          L.entityId && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ u.jsx("select", { value: L.display || "value", onChange: (r) => z({ display: r.target.value }), children: Object.entries(js).map(([r, x]) => /* @__PURE__ */ u.jsx("option", { value: r, children: x }, r)) })
          ] }),
          L.type === "wohnhaus" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Hausgröße ",
            /* @__PURE__ */ u.jsxs("span", { children: [
              Math.round(L.width),
              " px"
            ] }),
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "300", max: "950", step: "10", value: L.width, onChange: (r) => z({ width: Number(r.target.value), height: Math.round(Number(r.target.value) * 0.68) }) })
          ] }),
          L.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensorgröße: ",
            (L.sensorScale ?? 1).toFixed(1),
            "×",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: ".3", max: "3", step: ".1", value: L.sensorScale ?? 1, onChange: (r) => z({ sensorScale: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ u.jsx(e1, { value: L.width, min: 65, max: 950, onCommit: (r) => z({ width: r }) }, L.id + "-w")
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ u.jsx(e1, { value: L.height, min: 70, max: 650, onCommit: (r) => z({ height: r }) }, L.id + "-h")
            ] })
          ] }),
          (Pp(L.type) || L.type === "wassertank") && /* @__PURE__ */ u.jsxs("label", { children: [
            L.type === "wassertank" ? "Tankvolumen (L)" : "Speichervolumen (L)",
            /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", value: L.volumeLiters || 0, onChange: (r) => z({ volumeLiters: Number(r.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(L.type) && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: L.showStatus !== !1, onChange: (r) => z({ showStatus: r.target.checked }) })
          ] }),
          L.type === "wassertank" && /* @__PURE__ */ u.jsx("small", { children: "Regenwasser-/Brauchwassertank. Der Hauptsensor kann z. B. sensor.regenwasser_fuellstand (%, L oder m³) sein." }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            L.type === "wassertank" ? "Füllstandsensor" : "Hauptsensor",
            " ",
            /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: L.entityId || "", onChange: (r) => z({ entityId: r.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", className: "studio-section-toggle" + (B ? " active" : ""), onClick: () => ee((r) => !r), children: [
            "◎ Anschlüsse (",
            L.ports.length,
            ") ",
            B ? "· Bild bearbeiten" : "⌄"
          ] }),
          B && /* @__PURE__ */ u.jsxs("div", { className: "studio-collapsible", children: [
            /* @__PURE__ */ u.jsx("small", { children: "Neuen Anschluss: im ausgewählten Bild doppelklicken. Anschlüsse verschieben: Punkt mit der Maus ziehen. Zum Verbinden Bildbearbeitung schließen und von Punkt zu Punkt ziehen." }),
            L.ports.map((r) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: r.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Gi(r.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: r.label, onChange: (x) => De(r.id, { label: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ u.jsxs("select", { value: r.role, disabled: r.medium === "electric", onChange: (x) => De(r.id, { role: x.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Seite (alte Anschlüsse)",
                  /* @__PURE__ */ u.jsxs("select", { disabled: r.x !== void 0, value: r.side, onChange: (x) => De(r.id, { side: x.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "left", children: "Links" }),
                    /* @__PURE__ */ u.jsx("option", { value: "right", children: "Rechts" }),
                    /* @__PURE__ */ u.jsx("option", { value: "top", children: "Oben" }),
                    /* @__PURE__ */ u.jsx("option", { value: "bottom", children: "Unten" })
                  ] })
                ] })
              ] }),
              r.x !== void 0 && r.y !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Bild X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: r.x, onChange: (x) => De(r.id, { x: Math.min(100, Math.max(0, Number(x.target.value))) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Bild Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: r.y, onChange: (x) => De(r.id, { y: Math.min(100, Math.max(0, Number(x.target.value))) }) })
                ] })
              ] }),
              r.x === void 0 && /* @__PURE__ */ u.jsxs("label", { children: [
                "Randposition ",
                r.height,
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: r.height, onChange: (x) => De(r.id, { height: Number(x.target.value) }) })
              ] }),
              r.x === void 0 && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => De(r.id, { x: 50, y: 50 }), children: "Im Bild positionieren" })
            ] }, r.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: Et, children: "＋ Anschluss" })
          ] }),
          Pp(L.type) && /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              L.temperatures.length,
              ")"
            ] }),
            L.temperatures.map((r) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: r.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ temperatures: L.temperatures.filter((x) => x.id !== r.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ u.jsx("input", { value: r.label, onChange: (x) => nt(r.id, { label: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: r.entityId, onChange: (x) => nt(r.id, { entityId: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: r.display || "value", onChange: (x) => nt(r.id, { display: x.target.value }), children: Object.entries(js).map(([x, j]) => /* @__PURE__ */ u.jsx("option", { value: x, children: j }, x)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensorgröße ",
                (r.size ?? L.sensorScale ?? 1).toFixed(1),
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".3", max: "3", step: ".1", value: r.size ?? L.sensorScale ?? 1, onChange: (x) => nt(r.id, { size: Number(x.target.value) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Messhöhe ",
                r.height,
                "% (0% oben)",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: r.height, onChange: (x) => nt(r.id, { height: Number(x.target.value) }) })
              ] })
            ] }, r.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => z({ temperatures: [...L.temperatures, { id: Qa(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: fl, children: "✕ Löschen" })
        ] }) : J ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Freie Neonleitung" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: J.name, onChange: (r) => G({ name: r.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Farbe",
            /* @__PURE__ */ u.jsx("input", { type: "color", value: J.color, onChange: (r) => G({ color: r.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite ",
            J.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "20", value: J.width, onChange: (r) => G({ width: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Neon-Leuchten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: J.glow !== !1, onChange: (r) => G({ glow: r.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("strong", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ points: [...J.points, { x: Math.round(J.points.at(-1).x + 40), y: Math.round(J.points.at(-1).y + 25) }] }), children: "＋ Weiteren Punkt hinzufügen" }),
          J.points.map((r, x) => /* @__PURE__ */ u.jsx("div", { className: "studio-subpanel", children: /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              "Punkt ",
              x + 1,
              " (",
              Math.round(r.x),
              " / ",
              Math.round(r.y),
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", disabled: J.points.length <= 2, onClick: () => G({ points: J.points.filter((j, Z) => Z !== x) }), children: "×" })
          ] }) }, x)),
          /* @__PURE__ */ u.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: fl, children: "Leitung entfernen" })
        ] }) : ue ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            ue.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          ue.medium === "thermal" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ u.jsxs("select", { value: ue.role, onChange: (r) => A({ role: r.target.value }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Dicke der Leitung: ",
            ue.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: ue.width, onChange: (r) => A({ width: Number(r.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const r = m.devices.find((j) => j.id === ue.fromId), x = m.devices.find((j) => j.id === ue.toId);
            A({ waypoints: [...ue.waypoints, { x: (((r == null ? void 0 : r.x) || 0) + ((x == null ? void 0 : x.x) || 400)) / 2, y: (((r == null ? void 0 : r.y) || 0) + ((x == null ? void 0 : x.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          ue.waypoints.map((r, x) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              x + 1,
              ": ",
              Math.round(r.x),
              " / ",
              Math.round(r.y)
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A({ waypoints: ue.waypoints.filter((j, Z) => Z !== x) }), children: "×" })
          ] }, x)),
          /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "◎ Sensoren (",
              ue.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A(Gm(ue)), children: "＋ Sensor an Leitung" }),
            ue.sensors.map((r) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: r.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => A({ sensors: ue.sensors.filter((x) => x.id !== r.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: r.label, onChange: (x) => ft(r.id, { label: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", value: r.entityId, placeholder: "sensor.vorlauf", onChange: (x) => ft(r.id, { entityId: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: r.display || "value", onChange: (x) => ft(r.id, { display: x.target.value }), children: Object.entries(js).map(([x, j]) => /* @__PURE__ */ u.jsx("option", { value: x, children: j }, x)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(r.position * 100),
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(r.position * 100), onChange: (x) => ft(r.id, { position: Number(x.target.value) / 100 }) })
              ] })
            ] }, r.id))
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: fl, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ u.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ u.jsx("datalist", { id: "studio-entities", children: te.map(([r, x]) => {
          var j;
          return /* @__PURE__ */ u.jsx("option", { value: r, label: ((j = x.attributes) == null ? void 0 : j.friendly_name) || r }, r);
        }) }),
        Jt && /* @__PURE__ */ u.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ u.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ u.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => S((r) => !r), children: Jt ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const h1 = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}:host{--es-bg:#151827;--es-panel:#1c2633;--es-border:#303f50}ha-card{background:linear-gradient(140deg,#171927,#141725 65%,#131825);border-color:#292f42}.es-flow-layout{border:none;background:transparent;gap:10px;overflow:visible;margin-top:3px}.es-flow-canvas{border:0;border-radius:12px;min-width:0;background:radial-gradient(ellipse at 48% 51%,#1b2133,#171827 58%,#131725)}.es-flow-canvas .es-diagram{background:transparent;border:0;min-height:320px}.es-flow-sidebar{border:1px solid #293749;border-radius:11px;background:linear-gradient(180deg,#1d2636,#151e2c);box-shadow:0 12px 30px #080f1854}.es-flow-sidebar-time,.es-flow-sidebar-text{border:1px solid #2b4154;border-radius:9px;background:#1a2939;padding:12px;margin:2px 0}.es-flow-sidebar-time{display:flex;align-items:center;gap:7px;color:#a6cad3;font-size:11px}.es-flow-sidebar-time strong{margin-left:auto;color:#f5e1ba;font-size:16px}.es-flow-sidebar-text strong{font-size:11px;color:#e3edf6}.es-flow-sidebar-text p{font-size:11px;color:#b1c3d0;white-space:pre-wrap;line-height:1.55;margin:5px 0 0}.es-studio-svg .es-studio-object-view{transition:filter .15s ease}.es-flow-canvas .es-studio-svg{max-height:620px}@container (max-width:620px){.es-flow-layout{overflow:hidden;gap:0}.es-flow-sidebar{width:100%!important;border-radius:9px 9px 0 0;max-height:270px}.es-flow-canvas .es-diagram{min-height:180px}}:host{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.es-head{padding:18px 23px 15px}.es-brand{font-size:17px;letter-spacing:.2px;font-weight:750;gap:11px}.es-status{font-size:12px}.es-page-name{font-size:12px;letter-spacing:.3px;text-transform:none;font-weight:650;color:#b8c6d5;padding:0 23px 16px}.es-storage-state{font-size:12px}.es-open-editor,.es-flow-sidebar-toggle{min-height:39px;font-size:13px;border-radius:11px;padding:9px 13px;background:#26394d;border-color:#3d566d;gap:8px}.es-open-editor:hover,.es-flow-sidebar-toggle:hover{background:#324e60;border-color:#689c9f}.es-flow-layout{gap:13px;margin:2px 14px 16px}.es-flow-sidebar{padding:17px 12px 14px;border-radius:14px;gap:11px;min-width:0}.es-flow-sidebar-head{font-size:15px;letter-spacing:-.1px}.es-flow-sidebar-subtitle,.es-flow-sidebar-empty{font-size:12px}.es-flow-sidebar-list{gap:7px;max-height:430px}.es-flow-sidebar-item{padding:10px;gap:10px;min-height:60px;border-radius:11px;background:#1e3042}.es-flow-sidebar-icon{padding:8px;border-radius:9px}.es-flow-sidebar-item-title{font-size:13px;font-weight:650;line-height:1.35}.es-flow-sidebar-item-title small{font-size:11px;margin-top:3px;color:#9eb4c6}.es-flow-sidebar-item strong{font-size:12px;max-width:95px}.es-flow-sidebar-block h4{font-size:12px}.es-flow-sidebar-addon{font-size:12px;padding:11px 5px}.es-flow-sidebar-addon b{font-size:12px}.es-flow-sidebar-bottom{font-size:10px}.es-flow-sidebar-time,.es-flow-sidebar-text{padding:14px}.es-flow-sidebar-time{font-size:13px}.es-flow-sidebar-time strong{font-size:20px}.es-flow-sidebar-text strong{font-size:13px}.es-flow-sidebar-text p{font-size:12px}.es-object-sheet{font-size:14px;font-family:inherit}.es-object-head{padding:24px}.es-object-head small{font-size:12px;letter-spacing:.8px}.es-object-head h2{font-size:24px;letter-spacing:-.35px}.es-object-head span{font-size:13px}.es-object-scroll{padding:20px 24px 36px}.es-object-scroll h3{font-size:15px;margin-top:24px}.es-object-stat{font-size:14px;padding:14px 9px}.es-object-stat strong{font-size:14px}.es-object-note{font-size:12px;line-height:1.6}.es-sensor-title h3{font-size:22px}.es-sensor-title small{font-size:12px}.es-sensor-primary span{font-size:13px}.es-sensor-primary strong{font-size:30px}.es-sensor-meta span{font-size:13px}.es-sensor-subtitle button,.es-sensor-foot,.es-sensor-note{font-size:12px}.es-mobile-row{font-size:13px}.es-hint{font-size:12px}.es-start-empty strong{font-size:18px}.es-start-empty span,.es-start-empty button{font-size:14px}.es-editor{font-family:inherit;font-size:14px}.es-editor label{font-size:13px}.es-editor input,.es-editor select{font-size:14px;min-height:42px}.es-editor small{font-size:12px}:host button:focus-visible,:host input:focus-visible,:host select:focus-visible{outline:2px solid #80d5bf;outline-offset:2px}@container (max-width:620px){.es-head{padding:15px 14px 12px}.es-brand{font-size:15px}.es-page-name{padding:0 14px 12px;font-size:12px}.es-flow-layout{margin:0 8px 10px}.es-flow-sidebar{padding:12px}.es-flow-sidebar-item{min-height:52px}}.es-flow-layout{align-items:flex-start;gap:14px}.es-flow-sidebar{align-self:flex-start;min-height:0;height:auto;max-height:min(78vh,650px);overflow-y:auto;box-shadow:0 12px 30px #04091432}.es-flow-sidebar-list{max-height:unset;overflow:visible}.es-flow-sidebar-bottom{padding-top:18px;margin-top:8px}.es-flow-canvas{align-self:stretch;min-height:unset;display:block;background:transparent}.es-flow-canvas .es-diagram{min-height:unset;display:block;padding:0 9px}.es-flow-canvas .es-studio-svg{max-height:min(73vh,740px);width:100%;height:auto;overflow:visible}.es-page-name{padding-bottom:10px}.es-hint{margin:0 16px 10px;padding:8px 11px;background:#1a253125;border-top:1px solid #29384722;border-radius:8px}@container (max-width:620px){.es-flow-layout{display:flex;flex-direction:column;align-items:stretch}.es-flow-sidebar{align-self:stretch;max-height:300px;width:100%!important}.es-flow-canvas{align-self:stretch}.es-flow-canvas .es-studio-svg{max-height:60vh}}", tx = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}.studio-editor{background:#121928}.studio-toolbar{background:#192534}.studio-editor button.studio-active{color:#c8f2e7;border-color:#528d82;background:#24453f}.studio-editor input[type=file]{font-size:10px;min-width:0;padding:7px;background:#172b38;cursor:pointer}.studio-editor input[type=color]{height:38px;cursor:pointer;padding:3px;background:#162737}.studio-editor textarea{min-width:0;width:100%;background:#121f2c;color:#e3edf6;border:1px solid #405b72;border-radius:6px;padding:8px;resize:vertical;font:inherit}.studio-image-loaded{display:flex;gap:6px;align-items:center;justify-content:space-between;font-size:10px;color:#9be0c3}.studio-image-loaded button{font-size:10px;padding:6px}.studio-house-settings{background:#172a38;border-color:#34546a}.studio-sidebar-editor .studio-subpanel{background:#1b2f3e;border:1px solid #395366}.studio-sidebar-editor .studio-subhead{justify-content:space-between}.studio-house-settings>strong{font-size:12px}.studio-house-settings>small{font-size:10px;line-height:1.6}.es-studio-svg.editing{background:radial-gradient(ellipse at center,#1d2333,#141826 75%)}.studio-canvas{background:radial-gradient(ellipse at center,#1c2030,#111522)}.studio-editor{font-family:Inter,Segoe UI Variable,Segoe UI,Roboto,system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.45;letter-spacing:0;color:#e7edf5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.studio-toolbar{padding:15px 19px;gap:9px;background:linear-gradient(180deg,#1d2939,#172231);border-bottom:1px solid #29394a}.studio-toolbar-title strong{font-size:16px;letter-spacing:.75px;font-weight:750}.studio-toolbar-title span{font-size:12px;letter-spacing:.4px}.studio-toolbar-count{font-size:12px;color:#a6b9c9}.studio-editor button,.studio-editor .studio-import{font-size:13px;font-weight:550;padding:10px 12px;min-height:40px;border-radius:11px;border:1px solid #385063;background:linear-gradient(180deg,#293b4d,#233344);color:#e5edf5;transition:background .15s ease,border-color .15s ease,transform .15s ease}.studio-editor button:hover,.studio-editor .studio-import:hover{background:#345065;border-color:#5e8190}.studio-editor button:focus-visible,.studio-editor input:focus-visible,.studio-editor select:focus-visible,.studio-editor textarea:focus-visible{outline:2px solid #83c8c0;outline-offset:2px}.studio-editor .studio-save,.studio-editor button.studio-save{background:#477a6d;border-color:#6aab91;color:#f5fff9;font-weight:700}.studio-editor button.studio-save:hover{background:#569281}.studio-editor button.studio-close{border-color:#66515d;background:#332b39}.studio-palette{width:274px;padding:18px 14px;background:#172333}.studio-inspector{width:336px;padding:18px 17px;background:#172333}.studio-palette h3,.studio-inspector h3{font-size:17px;font-weight:725;letter-spacing:-.25px;line-height:1.4;margin-bottom:15px}.studio-palette-count{font-size:12px;padding:3px 8px}.studio-palette .studio-search{min-height:44px;font-size:14px;padding:10px 12px;border-radius:12px}.studio-category-nav{gap:7px;margin-bottom:19px}.studio-category-nav button,.studio-editor .studio-category-nav button{font-size:12px;font-weight:580;min-height:43px;padding:10px 9px;border-radius:10px;background:#203044}.studio-category-nav button.active,.studio-editor .studio-category-nav button.active{background:#23453f;border-color:#538778;color:#d9f9e9}.studio-catalog{gap:20px}.studio-catalog-section h4,.studio-inspector h4{font-size:11px;letter-spacing:.7px;font-weight:750;color:#a4b9c8}.studio-catalog-items{gap:7px}.studio-catalog-items button,.studio-editor .studio-catalog-items button{padding:12px 10px;min-height:48px;font-size:13px;font-weight:570;background:#1e3041;border:1px solid #35485a;border-radius:11px}.studio-item-symbol{font-size:20px;width:28px;color:#a5d4cb}.studio-item-add{font-size:18px}.studio-work-header{padding:13px 17px;background:#182638;gap:12px}.studio-work-header strong{font-size:15px;font-weight:700}.studio-work-header span{font-size:12px}.studio-message{padding:12px 16px;font-size:12px;line-height:1.5;min-height:44px}.studio-inspector-form{gap:13px}.studio-inspector-form>label,.studio-subpanel label,.studio-addon>label,.studio-sidebar-editor label{font-size:13px;color:#c1d0dd;gap:7px;line-height:1.4}.studio-inspector-form input,.studio-inspector-form select,.studio-inspector-form textarea,.studio-subpanel input,.studio-subpanel select,.studio-subpanel textarea{font-size:14px;min-height:43px;padding:10px 11px;background:#111e2c;border:1px solid #43576a;border-radius:10px;color:#edf4fb}.studio-inspector-form input[type=range],.studio-subpanel input[type=range]{min-height:24px;padding:0;accent-color:#79c7af}.studio-inspector-form input[type=checkbox],.studio-subpanel input[type=checkbox]{min-height:20px;width:20px;height:20px;accent-color:#79c7af}.studio-inspector-form input[type=file],.studio-subpanel input[type=file]{font-size:12px}.studio-inspector-form h4,.studio-legend h4{font-size:12px;font-weight:740;margin:16px 0 0}.studio-kind{font-size:13px;font-weight:660;background:#24374a;border:1px solid #354c5d;padding:11px 12px;border-radius:10px}.studio-columns{gap:10px}.studio-subpanel{padding:13px;gap:11px;border-radius:12px;background:#1f3042;border-color:#3b4e60}.studio-subhead strong{font-size:13px}.studio-setting-row{padding:12px 13px;border-radius:11px}.studio-accordion{padding:11px;border-radius:12px;gap:10px;background:#1d3043}.studio-accordion>summary{font-size:13px;padding:10px 6px}.studio-editor .studio-addon-actions button{font-size:12px;min-height:48px;padding:9px}.studio-house-settings>strong{font-size:14px}.studio-house-settings>small,.studio-sidebar-editor small,.studio-palette p{font-size:12px;line-height:1.6;color:#adc0cd}.studio-empty{font-size:13px;line-height:1.7}.studio-image-loaded{font-size:12px}.studio-editor .studio-subhead button{font-size:17px;min-height:32px}@media(max-width:1100px){.studio-palette{width:245px}.studio-inspector{width:300px}}@media(max-width:750px){.studio-toolbar{padding:10px}.studio-palette{position:absolute;width:min(290px,86vw);top:0;bottom:0;z-index:5}.studio-inspector{position:absolute;width:min(332px,90vw);top:0;bottom:0;z-index:5}.studio-toolbar-title strong{font-size:14px}}.studio-graphics-gallery{flex:1;min-height:0;display:flex;flex-direction:column;background:#141e2b;color:#e8f0f7}.studio-graphics-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:20px 25px;border-bottom:1px solid #2d4154;background:linear-gradient(180deg,#1d2b3c,#152131)}.studio-graphics-head small{color:#7ac4b2;letter-spacing:1.2px;font-size:11px;font-weight:700}.studio-graphics-head h2{margin:4px 0;font-size:23px;letter-spacing:-.3px}.studio-graphics-head p{margin:0;color:#a6bbc9;font-size:13px;line-height:1.5}.studio-graphics-head button{display:flex;align-items:center;gap:7px;white-space:nowrap}.studio-graphics-scroll{overflow:auto;flex:1;padding:20px 25px 35px}.studio-graphics-section{margin:0 0 25px}.studio-graphics-section h3{margin:0 0 13px;font-size:15px;font-weight:750;color:#c5d5df}.studio-graphics-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:13px}.studio-graphic-card{min-width:0;background:linear-gradient(160deg,#203247,#1b2939);border:1px solid #344d60;border-radius:15px;padding:14px;display:flex;flex-direction:column;align-items:center;gap:10px;transition:border-color .15s,background .15s}.studio-graphic-card:hover{border-color:#6baca2;background:linear-gradient(160deg,#28445a,#1c3442)}.studio-graphic-art{height:130px;width:100%;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#2c4053 2%,transparent 73%)}.studio-graphic-art svg{width:140px;height:115px;max-width:100%;overflow:visible}.studio-graphic-name{font-size:13px;text-align:center;font-weight:650;min-height:22px}.studio-editor .studio-graphic-card button{display:flex;align-items:center;justify-content:center;gap:5px;width:100%;background:#29483f;border:1px solid #417765;color:#c8f6df;font-size:12px}.studio-editor .studio-graphic-card button:hover{background:#356655}@media(max-width:750px){.studio-graphics-head{padding:14px;flex-direction:column}.studio-graphics-scroll{padding:14px}.studio-graphics-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.studio-graphic-art{height:100px}.studio-graphic-art svg{width:115px;height:94px}}.studio-presentation{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.studio-editor .studio-presentation button{font-size:11px;padding:8px 4px;line-height:1.2;min-height:43px;background:#1a2c3c;border-color:#38536a}.studio-editor .studio-presentation button.active{background:#315c54;border-color:#7bccb6;color:#e5fff2}.studio-gallery-appearance{display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:13px 25px;background:#1a2938;border-bottom:1px solid #344757}.studio-gallery-appearance>span{font-size:12px;font-weight:650;color:#c2d6e0}.studio-gallery-choices{display:flex;gap:6px;flex-wrap:wrap}.studio-editor .studio-gallery-choices button{font-size:11px;min-height:33px;padding:7px 10px}.studio-editor .studio-gallery-choices button.active{background:#356158;color:#e1fff5;border-color:#76c0b5}.studio-gallery-appearance label{display:flex;align-items:center;gap:7px;margin-left:auto;font-size:12px}.studio-gallery-appearance input[type=range]{width:130px;accent-color:#79d9be}.studio-zoom-control{display:flex;align-items:center;gap:8px;font-size:12px;color:#b9d1db;white-space:nowrap;margin-left:auto}.studio-zoom-control input[type=range]{width:105px;accent-color:#74c9b8}.studio-view-shift{display:flex;align-items:center;gap:7px}.studio-view-shift label{display:flex;align-items:center;gap:4px;color:#b6c8d7;font-size:11px}.studio-view-shift input{width:63px;height:30px;font-size:12px;padding:4px 5px;background:#1a2939;border:1px solid #435b6d;color:#e8f4f9;border-radius:6px}@media(max-width:1100px){.studio-view-shift{display:none}}';
function hc(o) {
  return "energy-studio-project-v2:" + (o.project_id || "main");
}
function lx(o) {
  try {
    if (o.plant) {
      const h = Rm(o.plant);
      return h.devices.length === 7 && h.pipes.length === 5 && h.devices.every((d) => {
        var m;
        const f = o1.devices.find((p) => p.id === d.id);
        return f && f.type === d.type && f.name === d.name && f.x === d.x && f.y === d.y && !((m = d.bindings) != null && m.primary);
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
      const y = Zn(JSON.parse(h));
      return y.devices.length === 7 && y.lines.length === 5 && y.devices.every((f) => {
        const m = o1.devices.find((p) => p.id === f.id);
        return m && m.name === f.name && m.x === f.x && m.y === f.y && !f.entityId && !f.parentId && f.temperatures.every((p) => !p.entityId);
      }) ? structuredClone(fc) : y;
    }
  } catch (h) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", h);
  }
  return lx(o);
}
function l1(o, h) {
  var d, f;
  if (!h) return "–";
  const y = (d = o == null ? void 0 : o.states) == null ? void 0 : d[h];
  return !y || ["unknown", "unavailable"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
}
function ax({ config: o, hass: h }) {
  var We;
  const [y, d] = He.useState(null), [f, m] = He.useState(null), p = He.useRef(null), [b, w] = He.useState(() => t1(o)), [R, C] = He.useState(!1), [E, D] = He.useState(!0), [q, pe] = He.useState(""), [be, P] = He.useState("loading"), [de, ve] = He.useState(!1), Le = He.useRef(0), Ze = He.useRef(null), Je = o.project_id || "main";
  He.useEffect(() => {
    let ae = !0;
    const Me = t1(o);
    w(Me), P("loading"), ve(!1), Le.current = 0;
    const Ie = h == null ? void 0 : h.callWS;
    if (!Ie) {
      P("local");
      return;
    }
    return Ie({ type: "energy_studio/get_plant", project_id: Je }).then((et) => {
      ae && (Le.current = et.revision, et.plant && w(Zn(et.plant)), ve(!et.plant && Me.devices.length > 0), P("connected"), !et.plant && Me.devices.length > 0 ? pe("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : pe(""));
    }).catch(() => {
      ae && (P("local"), pe("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      ae = !1;
    };
  }, [Je, h == null ? void 0 : h.callWS]), He.useEffect(() => {
    const ae = Ze.current;
    ae && (R && !ae.open && ae.showModal(), !R && ae.open && ae.close());
  }, [R]), He.useEffect(() => {
    const ae = p.current;
    ae && (f && !ae.open && ae.showModal(), !f && ae.open && ae.close());
  }, [f]);
  const Ae = b, se = async (ae) => {
    const Me = Zn(ae), Ie = h == null ? void 0 : h.callWS;
    if (Ie && be === "connected") {
      const et = await Ie({
        type: "energy_studio/save_plant",
        project_id: Je,
        plant: Me,
        revision: Le.current
      });
      Le.current = et.revision, w(Me), ve(!1);
      try {
        localStorage.setItem(hc(o), JSON.stringify(Me));
      } catch {
      }
      pe("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(hc(o), JSON.stringify(Me)), w(Me), pe("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, re = ((We = h == null ? void 0 : h.user) == null ? void 0 : We.is_admin) !== !1;
  return He.createElement("ha-card", null, /* @__PURE__ */ u.jsxs("div", { className: "es-wrap", children: [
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
        b.devices.length > 0 && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => D((ae) => !ae), title: E ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ u.jsx(Sm, { size: 15 }),
          /* @__PURE__ */ u.jsx("span", { children: "Übersicht" })
        ] }),
        re && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => C(!0), children: [
          /* @__PURE__ */ u.jsx(zm, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ u.jsx("span", { className: "es-storage-state es-storage-" + be, children: be === "connected" ? "● HA verbunden" : be === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    b.devices.length === 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ u.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ u.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => C(!0), children: "Anlage erstellen" })
    ] }),
    b.devices.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-layout", children: [
      E && /* @__PURE__ */ u.jsx(Wm, { plant: b, states: h == null ? void 0 : h.states, onSelect: m, onSensor: d, onClose: () => D(!1) }),
      /* @__PURE__ */ u.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ u.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ u.jsx(d1, { plant: Ae, states: h == null ? void 0 : h.states, hass: h, onOpenSensor: d, onOpenDevice: m }) }) })
    ] }),
    b.devices.length > 0 && /* @__PURE__ */ u.jsx("div", { className: "es-mobile", children: b.devices.map((ae) => /* @__PURE__ */ u.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ u.jsx("span", { children: ae.name }),
      /* @__PURE__ */ u.jsx("small", { children: ae.entityId ? l1(h, ae.entityId) : ae.temperatures.find((Me) => Me.entityId) ? l1(h, ae.temperatures.find((Me) => Me.entityId).entityId) : "–" })
    ] }, ae.id)) }),
    q && /* @__PURE__ */ u.jsx("div", { className: "es-hint", children: q }),
    /* @__PURE__ */ u.jsx("dialog", { ref: p, className: "es-object-dialog", onClose: () => m(null), onClick: (ae) => {
      ae.target === ae.currentTarget && m(null);
    }, children: f && b.devices.find((ae) => ae.id === f) && /* @__PURE__ */ u.jsx(
      Qm,
      {
        plant: b,
        device: b.devices.find((ae) => ae.id === f),
        hass: h,
        onClose: () => m(null),
        onSensor: (ae) => {
          m(null), d(ae);
        }
      }
    ) }),
    y && /* @__PURE__ */ u.jsx(Nm, { sensor: y, hass: h, onClose: () => d(null) }),
    /* @__PURE__ */ u.jsx("dialog", { ref: Ze, className: "es-modal-dialog", onClose: () => C(!1), children: R && /* @__PURE__ */ u.jsx(ex, { plant: b, states: h == null ? void 0 : h.states, forceSave: de, onSave: se, onClose: () => C(!1) }, Je) })
  ] }));
}
class ix extends HTMLElement {
  constructor() {
    super();
    Hi(this, "root");
    Hi(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    Hi(this, "homeAssistant");
    Hi(this, "container");
    const y = this.attachShadow({ mode: "open" }), d = document.createElement("style");
    d.textContent = h1 + `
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
class nx extends HTMLElement {
  constructor() {
    super(...arguments);
    Hi(this, "config", { type: "custom:energy-studio-card", view: "overview" });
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
    y.textContent = h1, this.append(y);
    const d = document.createElement("div");
    d.className = "es-editor";
    const f = document.createElement("strong");
    f.textContent = "Energy Studio – Kartenoptionen", d.append(f);
    const m = (b, w, R, C) => {
      const E = document.createElement("label");
      E.textContent = b, d.append(E);
      const D = document.createElement("input");
      D.value = w, D.addEventListener("change", () => C(D.value)), d.append(D);
    };
    m("Titel", this.config.title || "Energy Studio", void 0, (b) => this.update({ title: b })), m("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (b) => this.update({ project_id: b }));
    const p = document.createElement("small");
    p.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", d.append(p), this.append(d);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", ix);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", nx);
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.9");
