var em = Object.defineProperty;
var tm = (o, h, y) => h in o ? em(o, h, { enumerable: !0, configurable: !0, writable: !0, value: y }) : o[h] = y;
var Oi = (o, h, y) => tm(o, typeof h != "symbol" ? h + "" : h, y);
function lm(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var lc = { exports: {} }, Bn = {};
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
  if (R1) return Bn;
  R1 = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function y(c, f, g) {
    var b = null;
    if (g !== void 0 && (b = "" + g), f.key !== void 0 && (b = "" + f.key), "key" in f) {
      g = {};
      for (var x in f)
        x !== "key" && (g[x] = f[x]);
    } else g = f;
    return f = g.ref, {
      $$typeof: o,
      type: c,
      key: b,
      ref: f !== void 0 ? f : null,
      props: g
    };
  }
  return Bn.Fragment = h, Bn.jsx = y, Bn.jsxs = y, Bn;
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
var B1;
function im() {
  if (B1) return re;
  B1 = 1;
  var o = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), y = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), b = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), B = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), E = Symbol.for("react.activity"), L = Symbol.for("react.view_transition"), K = Symbol.iterator;
  function pe(z) {
    return z === null || typeof z != "object" ? null : (z = K && z[K] || z["@@iterator"], typeof z == "function" ? z : null);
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
  function be(z, R, P) {
    this.props = z, this.context = R, this.refs = ce, this.updater = P || me;
  }
  be.prototype.isReactComponent = {}, be.prototype.setState = function(z, R) {
    if (typeof z != "object" && typeof z != "function" && z != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, z, R, "setState");
  }, be.prototype.forceUpdate = function(z) {
    this.updater.enqueueForceUpdate(this, z, "forceUpdate");
  };
  function Oe() {
  }
  Oe.prototype = be.prototype;
  function Ge(z, R, P) {
    this.props = z, this.context = R, this.refs = ce, this.updater = P || me;
  }
  var Xe = Ge.prototype = new Oe();
  Xe.constructor = Ge, F(Xe, be.prototype), Xe.isPureReactComponent = !0;
  var Te = Array.isArray;
  function ue() {
  }
  var oe = { H: null, A: null, T: null, S: null }, Ke = Object.prototype.hasOwnProperty;
  function ie(z, R, P) {
    var ee = P.ref;
    return {
      $$typeof: o,
      type: z,
      key: R,
      ref: ee !== void 0 ? ee : null,
      props: P
    };
  }
  function we(z, R) {
    return ie(z.type, R, z.props);
  }
  function Je(z) {
    return typeof z == "object" && z !== null && z.$$typeof === o;
  }
  function Ve(z) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + z.replace(/[=:]/g, function(P) {
      return R[P];
    });
  }
  var Ie = /\/+/g;
  function Ye(z, R) {
    return typeof z == "object" && z !== null && z.key != null ? Ve("" + z.key) : R.toString(36);
  }
  function Q(z) {
    switch (z.status) {
      case "fulfilled":
        return z.value;
      case "rejected":
        throw z.reason;
      default:
        switch (typeof z.status == "string" ? z.then(ue, ue) : (z.status = "pending", z.then(
          function(R) {
            z.status === "pending" && (z.status = "fulfilled", z.value = R);
          },
          function(R) {
            z.status === "pending" && (z.status = "rejected", z.reason = R);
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
  function ae(z, R, P, ee, xe) {
    var H = typeof z;
    (H === "undefined" || H === "boolean") && (z = null);
    var ne = !1;
    if (z === null) ne = !0;
    else
      switch (H) {
        case "bigint":
        case "string":
        case "number":
          ne = !0;
          break;
        case "object":
          switch (z.$$typeof) {
            case o:
            case h:
              ne = !0;
              break;
            case C:
              return ne = z._init, ae(
                ne(z._payload),
                R,
                P,
                ee,
                xe
              );
          }
      }
    if (ne)
      return xe = xe(z), ne = ee === "" ? "." + Ye(z, 0) : ee, Te(xe) ? (P = "", ne != null && (P = ne.replace(Ie, "$&/") + "/"), ae(xe, R, P, "", function(S) {
        return S;
      })) : xe != null && (Je(xe) && (xe = we(
        xe,
        P + (xe.key == null || z && z.key === xe.key ? "" : ("" + xe.key).replace(
          Ie,
          "$&/"
        ) + "/") + ne
      )), R.push(xe)), 1;
    ne = 0;
    var X = ee === "" ? "." : ee + ":";
    if (Te(z))
      for (var j = 0; j < z.length; j++)
        ee = z[j], H = X + Ye(ee, j), ne += ae(
          ee,
          R,
          P,
          H,
          xe
        );
    else if (j = pe(z), typeof j == "function")
      for (z = j.call(z), j = 0; !(ee = z.next()).done; )
        ee = ee.value, H = X + Ye(ee, j++), ne += ae(
          ee,
          R,
          P,
          H,
          xe
        );
    else if (H === "object") {
      if (typeof z.then == "function")
        return ae(
          Q(z),
          R,
          P,
          ee,
          xe
        );
      throw R = String(z), Error(
        "Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(z).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ne;
  }
  function J(z, R, P) {
    if (z == null) return z;
    var ee = [], xe = 0;
    return ae(z, ee, "", "", function(H) {
      return R.call(P, H, xe++);
    }), ee;
  }
  function Ne(z) {
    if (z._status === -1) {
      var R = z._result, P = R();
      P.then(
        function(ee) {
          (z._status === 0 || z._status === -1) && (z._status = 1, z._result = ee, P.status === void 0 && (P.status = "fulfilled", P.value = ee));
        },
        function(ee) {
          (z._status === 0 || z._status === -1) && (z._status = 2, z._result = ee, P.status === void 0 && (P.status = "rejected", P.reason = ee));
        }
      ), z._status === -1 && (z._status = 0, z._result = P);
    }
    if (z._status === 1) return z._result.default;
    throw z._result;
  }
  var Ee = typeof reportError == "function" ? reportError : function(z) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var R = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof z == "object" && z !== null && typeof z.message == "string" ? String(z.message) : String(z),
        error: z
      });
      if (!window.dispatchEvent(R)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", z);
      return;
    }
    console.error(z);
  };
  function We(z) {
    var R = oe.T, P = {};
    P.types = R !== null ? R.types : null, oe.T = P;
    try {
      var ee = z(), xe = oe.S;
      xe !== null && xe(P, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(ue, Ee);
    } catch (H) {
      Ee(H);
    } finally {
      R !== null && P.types !== null && (R.types = P.types), oe.T = R;
    }
  }
  function Pe(z) {
    var R = oe.T;
    if (R !== null) {
      var P = R.types;
      P === null ? R.types = [z] : P.indexOf(z) === -1 && P.push(z);
    } else We(Pe.bind(null, z));
  }
  var Kt = {
    map: J,
    forEach: function(z, R, P) {
      J(
        z,
        function() {
          R.apply(this, arguments);
        },
        P
      );
    },
    count: function(z) {
      var R = 0;
      return J(z, function() {
        R++;
      }), R;
    },
    toArray: function(z) {
      return J(z, function(R) {
        return R;
      }) || [];
    },
    only: function(z) {
      if (!Je(z))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return z;
    }
  };
  return re.Activity = E, re.Children = Kt, re.Component = be, re.Fragment = y, re.Profiler = f, re.PureComponent = Ge, re.StrictMode = c, re.Suspense = w, re.ViewTransition = L, re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = oe, re.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(z) {
      return oe.H.useMemoCache(z);
    }
  }, re.addTransitionType = Pe, re.cache = function(z) {
    return function() {
      return z.apply(null, arguments);
    };
  }, re.cacheSignal = function() {
    return null;
  }, re.cloneElement = function(z, R, P) {
    if (z == null)
      throw Error(
        "The argument must be a React element, but you passed " + z + "."
      );
    var ee = F({}, z.props), xe = z.key;
    if (R != null)
      for (H in R.key !== void 0 && (xe = "" + R.key), R)
        !Ke.call(R, H) || H === "key" || H === "__self" || H === "__source" || H === "ref" && R.ref === void 0 || (ee[H] = R[H]);
    var H = arguments.length - 2;
    if (H === 1) ee.children = P;
    else if (1 < H) {
      for (var ne = Array(H), X = 0; X < H; X++)
        ne[X] = arguments[X + 2];
      ee.children = ne;
    }
    return ie(z.type, xe, ee);
  }, re.createContext = function(z) {
    return z = {
      $$typeof: b,
      _currentValue: z,
      _currentValue2: z,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, z.Provider = z, z.Consumer = {
      $$typeof: g,
      _context: z
    }, z;
  }, re.createElement = function(z, R, P) {
    var ee, xe = {}, H = null;
    if (R != null)
      for (ee in R.key !== void 0 && (H = "" + R.key), R)
        Ke.call(R, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (xe[ee] = R[ee]);
    var ne = arguments.length - 2;
    if (ne === 1) xe.children = P;
    else if (1 < ne) {
      for (var X = Array(ne), j = 0; j < ne; j++)
        X[j] = arguments[j + 2];
      xe.children = X;
    }
    if (z && z.defaultProps)
      for (ee in ne = z.defaultProps, ne)
        xe[ee] === void 0 && (xe[ee] = ne[ee]);
    return ie(z, H, xe);
  }, re.createRef = function() {
    return { current: null };
  }, re.forwardRef = function(z) {
    return { $$typeof: x, render: z };
  }, re.isValidElement = Je, re.lazy = function(z) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: z },
      _init: Ne
    };
  }, re.memo = function(z, R) {
    return {
      $$typeof: B,
      type: z,
      compare: R === void 0 ? null : R
    };
  }, re.startTransition = We, re.unstable_useCacheRefresh = function() {
    return oe.H.useCacheRefresh();
  }, re.use = function(z) {
    return oe.H.use(z);
  }, re.useActionState = function(z, R, P) {
    return oe.H.useActionState(z, R, P);
  }, re.useCallback = function(z, R) {
    return oe.H.useCallback(z, R);
  }, re.useContext = function(z) {
    return oe.H.useContext(z);
  }, re.useDebugValue = function() {
  }, re.useDeferredValue = function(z, R) {
    return oe.H.useDeferredValue(z, R);
  }, re.useEffect = function(z, R) {
    return oe.H.useEffect(z, R);
  }, re.useEffectEvent = function(z) {
    return oe.H.useEffectEvent(z);
  }, re.useId = function() {
    return oe.H.useId();
  }, re.useImperativeHandle = function(z, R, P) {
    return oe.H.useImperativeHandle(z, R, P);
  }, re.useInsertionEffect = function(z, R) {
    return oe.H.useInsertionEffect(z, R);
  }, re.useLayoutEffect = function(z, R) {
    return oe.H.useLayoutEffect(z, R);
  }, re.useMemo = function(z, R) {
    return oe.H.useMemo(z, R);
  }, re.useOptimistic = function(z, R) {
    return oe.H.useOptimistic(z, R);
  }, re.useReducer = function(z, R, P) {
    return oe.H.useReducer(z, R, P);
  }, re.useRef = function(z) {
    return oe.H.useRef(z);
  }, re.useState = function(z) {
    return oe.H.useState(z);
  }, re.useSyncExternalStore = function(z, R, P) {
    return oe.H.useSyncExternalStore(
      z,
      R,
      P
    );
  }, re.useTransition = function() {
    return oe.H.useTransition();
  }, re.version = "19.3.1", re;
}
var G1;
function pc() {
  return G1 || (G1 = 1, ac.exports = im()), ac.exports;
}
var V1;
function nm() {
  return V1 || (V1 = 1, lc.exports = am()), lc.exports;
}
var u = nm(), ke = pc();
const Le = /* @__PURE__ */ lm(ke);
var ic = { exports: {} }, Gn = {}, nc = { exports: {} }, uc = {};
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
    function y(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function c(Q) {
      if (Q.length === 0) return null;
      var ae = Q[0], J = Q.pop();
      if (J !== ae) {
        Q[0] = J;
        e: for (var Ne = 0, Ee = Q.length, We = Ee >>> 1; Ne < We; ) {
          var Pe = 2 * (Ne + 1) - 1, Kt = Q[Pe], z = Pe + 1, R = Q[z];
          if (0 > f(Kt, J))
            z < Ee && 0 > f(R, Kt) ? (Q[Ne] = R, Q[z] = J, Ne = z) : (Q[Ne] = Kt, Q[Pe] = J, Ne = Pe);
          else if (z < Ee && 0 > f(R, J))
            Q[Ne] = R, Q[z] = J, Ne = z;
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
      var b = Date, x = b.now();
      o.unstable_now = function() {
        return b.now() - x;
      };
    }
    var w = [], B = [], C = 1, E = null, L = 3, K = !1, pe = !1, me = !1, F = !1, ce = typeof setTimeout == "function" ? setTimeout : null, be = typeof clearTimeout == "function" ? clearTimeout : null, Oe = typeof setImmediate < "u" ? setImmediate : null;
    function Ge(Q) {
      for (var ae = y(B); ae !== null; ) {
        if (ae.callback === null) c(B);
        else if (ae.startTime <= Q)
          c(B), ae.sortIndex = ae.expirationTime, h(w, ae);
        else break;
        ae = y(B);
      }
    }
    function Xe(Q) {
      if (me = !1, Ge(Q), !pe)
        if (y(w) !== null)
          pe = !0, Te || (Te = !0, Je());
        else {
          var ae = y(B);
          ae !== null && Ye(Xe, ae.startTime - Q);
        }
    }
    var Te = !1, ue = -1, oe = 5, Ke = -1;
    function ie() {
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
                for (Ge(Q), E = y(w); E !== null && !(E.expirationTime > Q && ie()); ) {
                  var Ne = E.callback;
                  if (typeof Ne == "function") {
                    E.callback = null, L = E.priorityLevel;
                    var Ee = Ne(
                      E.expirationTime <= Q
                    );
                    if (Q = o.unstable_now(), typeof Ee == "function") {
                      E.callback = Ee, Ge(Q), ae = !0;
                      break t;
                    }
                    E === y(w) && c(w), Ge(Q);
                  } else c(w);
                  E = y(w);
                }
                if (E !== null) ae = !0;
                else {
                  var We = y(B);
                  We !== null && Ye(
                    Xe,
                    We.startTime - Q
                  ), ae = !1;
                }
              }
              break e;
            } finally {
              E = null, L = J, K = !1;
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
      var Ve = new MessageChannel(), Ie = Ve.port2;
      Ve.port1.onmessage = we, Je = function() {
        Ie.postMessage(null);
      };
    } else
      Je = function() {
        ce(we, 0);
      };
    function Ye(Q, ae) {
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
      }, J > Ne ? (Q.sortIndex = J, h(B, Q), y(w) === null && Q === y(B) && (me ? (be(ue), ue = -1) : me = !0, Ye(Xe, J - Ne))) : (Q.sortIndex = Ee, h(w, Q), pe || K || (pe = !0, Te || (Te = !0, Je()))), Q;
    }, o.unstable_shouldYield = ie, o.unstable_wrapCallback = function(Q) {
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
var q1;
function sm() {
  return q1 || (q1 = 1, nc.exports = um()), nc.exports;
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
    var E = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      E += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var L = 2; L < arguments.length; L++)
        E += "&args[]=" + encodeURIComponent(arguments[L]);
    }
    return "Minified React error #" + C + "; visit " + E + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, f = Symbol.for("react.portal"), g = Symbol.for("react.recoverable"), b = Symbol.for("react.optimistic_key");
  function x(C, E, L) {
    var K = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: K == null ? null : K === b ? b : "" + K,
      children: C,
      containerInfo: E,
      implementation: L
    };
  }
  var w = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(C, E) {
    if (C === "font") return "";
    if (typeof E == "string")
      return E === "use-credentials" ? E : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, wt.browser = function(C) {
    return { $$typeof: g, _reason: C };
  }, wt.createPortal = function(C, E) {
    var L = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!E || E.nodeType !== 1 && E.nodeType !== 9 && E.nodeType !== 11)
      throw Error(h(299));
    return x(C, E, null, L);
  }, wt.flushSync = function(C) {
    var E = w.T, L = c.p;
    try {
      if (w.T = null, c.p = 2, C) return C();
    } finally {
      w.T = E, c.p = L, c.d.f();
    }
  }, wt.preconnect = function(C, E) {
    typeof C == "string" && (E ? (E = E.crossOrigin, E = typeof E == "string" ? E === "use-credentials" ? E : "" : void 0) : E = null, c.d.C(C, E));
  }, wt.prefetchDNS = function(C) {
    typeof C == "string" && c.d.D(C);
  }, wt.preinit = function(C, E) {
    if (typeof C == "string" && E && typeof E.as == "string") {
      var L = E.as, K = B(L, E.crossOrigin), pe = typeof E.integrity == "string" ? E.integrity : void 0, me = typeof E.fetchPriority == "string" ? E.fetchPriority : void 0;
      L === "style" ? c.d.S(
        C,
        typeof E.precedence == "string" ? E.precedence : void 0,
        {
          crossOrigin: K,
          integrity: pe,
          fetchPriority: me
        }
      ) : L === "script" && c.d.X(C, {
        crossOrigin: K,
        integrity: pe,
        fetchPriority: me,
        nonce: typeof E.nonce == "string" ? E.nonce : void 0
      });
    }
  }, wt.preinitModule = function(C, E) {
    if (typeof C == "string")
      if (typeof E == "object" && E !== null) {
        if (E.as == null || E.as === "script") {
          var L = B(
            E.as,
            E.crossOrigin
          );
          c.d.M(C, {
            crossOrigin: L,
            integrity: typeof E.integrity == "string" ? E.integrity : void 0,
            nonce: typeof E.nonce == "string" ? E.nonce : void 0,
            fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0
          });
        }
      } else E == null && c.d.M(C);
  }, wt.preload = function(C, E) {
    if (typeof C == "string" && typeof E == "object" && E !== null && typeof E.as == "string") {
      var L = E.as, K = B(L, E.crossOrigin);
      c.d.L(C, L, {
        crossOrigin: K,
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
        var L = B(E.as, E.crossOrigin);
        c.d.m(C, {
          as: typeof E.as == "string" && E.as !== "script" ? E.as : void 0,
          crossOrigin: L,
          integrity: typeof E.integrity == "string" ? E.integrity : void 0,
          nonce: typeof E.nonce == "string" ? E.nonce : void 0,
          fetchPriority: typeof E.fetchPriority == "string" ? E.fetchPriority : void 0
        });
      } else c.d.m(C);
  }, wt.requestFormReset = function(C) {
    c.d.r(C);
  }, wt.unstable_batchedUpdates = function(C, E) {
    return C(E);
  }, wt.useFormState = function(C, E, L) {
    return w.H.useFormState(C, E, L);
  }, wt.useFormStatus = function() {
    return w.H.useHostTransitionStatus();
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
  if (X1) return Gn;
  X1 = 1;
  var o = sm(), h = pc(), y = rm();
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
        throw Error(c(188));
      }
      if (l.return !== a.return) l = i, a = n;
      else {
        for (var s = !1, r = i.child; r; ) {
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
        if (!s) {
          for (r = n.child; r; ) {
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
  var ue = Object.assign, oe = Symbol.for("react.element"), Ke = Symbol.for("react.transitional.element"), ie = Symbol.for("react.portal"), we = Symbol.for("react.fragment"), Je = Symbol.for("react.strict_mode"), Ve = Symbol.for("react.profiler"), Ie = Symbol.for("react.consumer"), Ye = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), ae = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), Ne = Symbol.for("react.memo"), Ee = Symbol.for("react.lazy"), We = Symbol.for("react.activity"), Pe = Symbol.for("react.legacy_hidden"), Kt = Symbol.for("react.memo_cache_sentinel"), z = Symbol.for("react.view_transition"), R = Symbol.for("react.recoverable"), P = Symbol.iterator;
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
      case Ve:
        return "Profiler";
      case Je:
        return "StrictMode";
      case ae:
        return "Suspense";
      case J:
        return "SuspenseList";
      case We:
        return "Activity";
      case z:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ie:
          return "Portal";
        case Ye:
          return e.displayName || "Context";
        case Ie:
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
  var ne = Array.isArray, X = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, S = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, G = [], W = -1;
  function q(e) {
    return { current: e };
  }
  function Y(e) {
    0 > W || (e.current = G[W], G[W] = null, W--);
  }
  function te(e, t) {
    W++, G[W] = e.current, e.current = t;
  }
  var ye = q(null), st = q(null), dt = q(null), ot = q(null);
  function Jt(e, t) {
    switch (te(dt, t), te(st, e), te(ye, null), t.nodeType) {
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
    Y(ye), Y(st), Y(dt);
  }
  function Ui(e) {
    var t = e.memoizedState;
    t !== null && (Ai._currentValue = t.memoizedState, te(ot, e)), t = ye.current;
    var l = Jh(t, e.type);
    t !== l && (te(st, e), te(ye, l));
  }
  function Ya(e) {
    st.current === e && (Y(ye), Y(st)), ot.current === e && (Y(ot), Ai._currentValue = S);
  }
  var Vl, qn;
  function fl(e) {
    if (Vl === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Vl = t && t[1] || "", qn = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Vl + e + qn;
  }
  var Hi = !1;
  function Ri(e, t) {
    if (!e || Hi) return "";
    Hi = !0;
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
      var i = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), s = n[0], r = n[1];
      if (s && r) {
        var p = s.split(`
`), A = r.split(`
`);
        for (i = a = 0; a < p.length && !p[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < A.length && !A[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === p.length || i === A.length)
          for (a = p.length - 1, i = A.length - 1; 1 <= a && 0 <= i && p[a] !== A[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (p[a] !== A[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || p[a] !== A[i]) {
                  var O = `
` + p[a].replace(" at new ", " at ");
                  return e.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", e.displayName)), O;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      Hi = !1, Error.prepareStackTrace = l;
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
        return Ri(e.type, !1);
      case 11:
        return Ri(e.type.render, !1);
      case 1:
        return Ri(e.type, !0);
      case 31:
        return fl("Activity");
      case 30:
        return fl("ViewTransition");
      default:
        return "";
    }
  }
  function Bi(e) {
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
  var Gi = Object.prototype.hasOwnProperty, Vi = o.unstable_scheduleCallback, Yi = o.unstable_cancelCallback, Zn = o.unstable_shouldYield, Qn = o.unstable_requestPaint, Mt = o.unstable_now, Xn = o.unstable_getCurrentPriorityLevel, qi = o.unstable_ImmediatePriority, Zi = o.unstable_UserBlockingPriority, xa = o.unstable_NormalPriority, Kn = o.unstable_LowPriority, Qi = o.unstable_IdlePriority, Jn = o.log, Wn = o.unstable_setDisableYieldValue, d = null, m = null;
  function T(e) {
    if (typeof Jn == "function" && Wn(e), m && typeof m.setStrictMode == "function")
      try {
        m.setStrictMode(d, e);
      } catch {
      }
  }
  var V = Math.clz32 ? Math.clz32 : ft, de = Math.log, Ae = Math.LN2;
  function ft(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (de(e) / Ae | 0) | 0;
  }
  var xt = 256, $n = 262144, In = 4194304;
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
  function Fn(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var i = 0, n = e.suspendedLanes, s = e.pingedLanes;
    e = e.warmLanes;
    var r = a & 134217727;
    return r !== 0 ? (a = r & ~n, a !== 0 ? i = ba(a) : (s &= r, s !== 0 ? i = ba(s) : l || (l = r & ~e, l !== 0 && (i = ba(l))))) : (r = a & ~n, r !== 0 ? i = ba(r) : s !== 0 ? i = ba(s) : l || (l = a & ~e, l !== 0 && (i = ba(l)))), i === 0 ? 0 : t !== 0 && t !== i && (t & n) === 0 && (n = i & -i, l = t & -t, n >= l || n === 32 && (l & 4194048) !== 0) ? t : i;
  }
  function Xi(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function bc(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - V(l), i = 1 << a;
        t |= e[a], l &= ~i;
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
    var e = In;
    return In <<= 1, (In & 62914560) === 0 && (In = 4194304), e;
  }
  function Ns(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Ki(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function gp(e, t, l, a, i, n) {
    var s = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var r = e.entanglements, p = e.expirationTimes, A = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var O = 31 - V(l), U = 1 << O;
      r[O] = 0, p[O] = -1;
      var M = A[O];
      if (M !== null)
        for (A[O] = null, O = 0; O < M.length; O++) {
          var k = M[O];
          k !== null && (k.lane &= -536870913);
        }
      l &= ~U;
    }
    a !== 0 && vc(e, a, 0), n !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= n & ~(s & ~t));
  }
  function vc(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - V(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function jc(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - V(l), i = 1 << a;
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
  function _s(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function zc() {
    var e = j.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : k1(e.type));
  }
  function wc(e, t) {
    var l = j.p;
    try {
      return j.p = e, t();
    } finally {
      j.p = l;
    }
  }
  var Ml = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Ml, Ct = "__reactProps$" + Ml, qa = "__reactContainer$" + Ml, Ec = "__reactEvents$" + Ml, mp = "__reactListeners$" + Ml, xp = "__reactHandles$" + Ml, Mc = "__reactResources$" + Ml, Ji = "__reactMarker$" + Ml, Pn = "__reactLoad$" + Ml;
  function eu(e) {
    delete e[bt], delete e[Ct], delete e[mp], delete e[xp];
  }
  function ya(e) {
    var t;
    if (t = e[bt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[qa] || l[bt]) {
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
  function Za(e) {
    if (e = e[bt] || e[qa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Wi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function Qa(e) {
    var t = e[Mc];
    return t || (t = e[Mc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ht(e) {
    e[Ji] = !0;
  }
  function Tc(e) {
    e[Pn] = void 0;
  }
  var Nc = /* @__PURE__ */ new Set(), Ac = {};
  function va(e, t) {
    Xa(e, t), Xa(e + "Capture", t);
  }
  function Xa(e, t) {
    for (Ac[e] = t, e = 0; e < t.length; e++)
      Nc.add(t[e]);
  }
  var bp = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), _c = {}, kc = {};
  function yp(e) {
    return Gi.call(kc, e) ? !0 : Gi.call(_c, e) ? !1 : bp.test(e) ? kc[e] = !0 : (_c[e] = !0, !1);
  }
  var _e = !1;
  function Oc() {
    var e = _e;
    return _e = !1, e;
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
  function vp(e, t, l) {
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
  function ks(e) {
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
  function Os(e, t, l, a, i, n, s, r) {
    e.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.type = s : e.removeAttribute("type"), t != null ? s === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Bt(t)) : e.value !== "" + Bt(t) && (e.value = "" + Bt(t)) : s !== "submit" && s !== "reset" || e.removeAttribute("value"), t != null ? s === "number" && e.value == t ? Cs(e, Bt(e.value)) : Cs(e, Bt(t)) : l != null ? Cs(e, Bt(l)) : a != null && e.removeAttribute("value"), i == null && n != null && (e.defaultChecked = !!n), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? e.name = "" + Bt(r) : e.removeAttribute("name");
  }
  function Dc(e, t, l, a, i, n, s, r) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (e.type = n), t != null || l != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        ks(e);
        return;
      }
      l = l != null ? "" + Bt(l) : "", t = t != null ? "" + Bt(t) : l, r || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = r ? e.checked : !!a, e.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.name = s), ks(e);
  }
  function Cs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ka(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < l.length; i++)
        t["$" + l[i]] = !0;
      for (l = 0; l < e.length; l++)
        i = t.hasOwnProperty("$" + e[l].value), e[l].selected !== i && (e[l].selected = i), i && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Bt(l), t = null, i = 0; i < e.length; i++) {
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
        if (ne(a)) {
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
      throw Error(c(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", _e = !0);
      for (var i in t)
        a = t[i], t.hasOwnProperty(i) && l[i] !== a && (Rc(e, i, a), _e = !0);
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
  function hl() {
  }
  var Ds = null;
  function Us(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Wa = null, $a = null;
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
                var i = a[Ct] || null;
                if (!i) throw Error(c(90));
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
          t = l.value, t != null && Ka(e, !!l.multiple, t, !1);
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
      if (Hs = !1, (Wa !== null || $a !== null) && (as(), Wa && (t = Wa, e = $a, $a = Wa = null, Gc(t), e)))
        for (t = 0; t < e.length; t++) Gc(e[t]);
    }
  }
  function $i(e, t) {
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
      var Ii = {};
      Object.defineProperty(Ii, "passive", {
        get: function() {
          Rs = !0;
        }
      }), window.addEventListener("test", Ii, Ii), window.removeEventListener("test", Ii, Ii);
    } catch {
      Rs = !1;
    }
  var Yl = null, Bs = null, iu = null;
  function Yc() {
    if (iu) return iu;
    var e, t = Bs, l = t.length, a, i = "value" in Yl ? Yl.value : Yl.textContent, n = i.length;
    for (e = 0; e < l && t[e] === i[e]; e++) ;
    var s = l - e;
    for (a = 1; a <= s && t[l - a] === i[n - a]; a++) ;
    return iu = i.slice(e, 1 < a ? 1 - a : void 0);
  }
  function nu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function uu() {
    return !0;
  }
  function qc() {
    return !1;
  }
  function At(e) {
    function t(l, a, i, n, s) {
      this._reactName = l, this._targetInst = i, this.type = a, this.nativeEvent = n, this.target = s, this.currentTarget = null;
      for (var r in e)
        e.hasOwnProperty(r) && (l = e[r], this[r] = l ? l(n) : n[r]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? uu : qc, this.isPropagationStopped = qc, this;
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
  var ql = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, su = At(ql), Fi = ue({}, ql, { view: 0, detail: 0 }), Ep = At(Fi), Gs, Vs, Pi, ou = ue({}, Fi, {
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
      return "movementX" in e ? e.movementX : (e !== Pi && (Pi && e.type === "mousemove" ? (Gs = e.screenX - Pi.screenX, Vs = e.screenY - Pi.screenY) : Vs = Gs = 0, Pi = e), Gs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Vs;
    }
  }), Zc = At(ou), Mp = ue({}, ou, { dataTransfer: 0 }), Tp = At(Mp), Np = ue({}, Fi, { relatedTarget: 0 }), Ys = At(Np), Ap = ue({}, ql, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _p = At(Ap), kp = ue({}, ql, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Op = At(kp), Cp = ue({}, ql, { data: 0 }), Qc = At(Cp), Lp = {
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
  var Rp = ue({}, Fi, {
    key: function(e) {
      if (e.key) {
        var t = Lp[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = nu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Dp[e.keyCode] || "Unidentified" : "";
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
      return e.type === "keypress" ? nu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? nu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Bp = At(Rp), Gp = ue({}, ou, {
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
  }), Xc = At(Gp), Vp = ue({}, ql, { submitter: 0 }), Yp = At(Vp), qp = ue({}, Fi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: qs
  }), Zp = At(qp), Qp = ue({}, ql, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xp = At(Qp), Kp = ue({}, ou, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Jp = At(Kp), Wp = ue({}, ql, {
    newState: 0,
    oldState: 0,
    source: 0
  }), $p = At(Wp), Ip = [9, 13, 27, 32], Zs = Nl && "CompositionEvent" in window, en = null;
  Nl && "documentMode" in document && (en = document.documentMode);
  var Fp = Nl && "TextEvent" in window && !en, Kc = Nl && (!Zs || en && 8 < en && 11 >= en), Jc = " ", Wc = !1;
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
  var Ia = !1;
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
    if (Ia)
      return e === "compositionend" || !Zs && $c(e, t) ? (e = Yc(), iu = Bs = Yl = null, Ia = !1, e) : null;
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
    Wa ? $a ? $a.push(a) : $a = [a] : Wa = a, t = rs(t, "onChange"), 0 < t.length && (l = new su(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var tn = null, ln = null;
  function lg(e) {
    Vh(e, 0);
  }
  function ru(e) {
    var t = Wi(e);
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
    tn && (tn.detachEvent("onpropertychange", id), ln = tn = null);
  }
  function id(e) {
    if (e.propertyName === "value" && ru(ln)) {
      var t = [];
      Pc(
        t,
        ln,
        e,
        Us(e)
      ), Vc(lg, t);
    }
  }
  function ag(e, t, l) {
    e === "focusin" ? (ad(), tn = t, ln = l, tn.attachEvent("onpropertychange", id)) : e === "focusout" && ad();
  }
  function ig(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ru(ln);
  }
  function ng(e, t) {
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
  function an(e, t) {
    if (Gt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var i = l[a];
      if (!Gi.call(t, i) || !Gt(e[i], t[i]))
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
  var og = Nl && "documentMode" in document && 11 >= document.documentMode, Fa = null, Ws = null, nn = null, $s = !1;
  function rd(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    $s || Fa == null || Fa !== Ks(a) || (a = Fa, "selectionStart" in a && Js(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), nn && an(nn, a) || (nn = a, a = rs(Ws, "onSelect"), 0 < a.length && (t = new su(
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
  }, Is = {}, cd = {};
  Nl && (cd = document.createElement("div").style, "AnimationEvent" in window || (delete Pa.animationend.animation, delete Pa.animationiteration.animation, delete Pa.animationstart.animation), "TransitionEvent" in window || delete Pa.transitionend.transition);
  function Sa(e) {
    if (Is[e]) return Is[e];
    if (!Pa[e]) return e;
    var t = Pa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in cd)
        return Is[e] = t[l];
    return e;
  }
  var dd = Sa("animationend"), fd = Sa("animationiteration"), hd = Sa("animationstart"), rg = Sa("transitionrun"), cg = Sa("transitionstart"), dg = Sa("transitioncancel"), pd = Sa("transitionend"), gd = /* @__PURE__ */ new Map(), Fs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Fs.push("scrollEnd");
  function il(e, t) {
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
    var t = null, l = yi;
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
  }, $t = [], ei = 0, Ps = 0;
  function du() {
    for (var e = ei, t = Ps = ei = 0; t < e; ) {
      var l = $t[t];
      $t[t++] = null;
      var a = $t[t];
      $t[t++] = null;
      var i = $t[t];
      $t[t++] = null;
      var n = $t[t];
      if ($t[t++] = null, a !== null && i !== null) {
        var s = a.pending;
        s === null ? i.next = i : (i.next = s.next, s.next = i), a.pending = i;
      }
      n !== 0 && xd(l, i, n);
    }
  }
  function fu(e, t, l, a) {
    $t[ei++] = e, $t[ei++] = t, $t[ei++] = l, $t[ei++] = a, Ps |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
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
    for (var i = !1, n = e.return; n !== null; )
      n.childLanes |= l, a = n.alternate, a !== null && (a.childLanes |= l), n.tag === 22 && (e = n.stateNode, e === null || e._visibility & 1 || (i = !0)), e = n, n = n.return;
    return e.tag === 3 ? (n = e.stateNode, i && t !== null && (i = 31 - V(l), e = n.hiddenUpdates, a = e[i], a === null ? e[i] = [t] : a.push(t), t.lane = l | 536870912), n) : null;
  }
  function hu(e) {
    if (50 < Tn)
      throw Tn = 0, ls = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ti = {};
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
  function pu(e, t, l, a, i, n) {
    var s = 0;
    if (a = e, typeof a == "function") to(a) && (s = 1);
    else if (typeof a == "string")
      s = V0(
        e,
        l,
        ye.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case We:
          return e = Lt(31, l, t, i), e.elementType = We, e.lanes = n, e;
        case we:
          return wa(l.children, i, n, t);
        case Je:
          s = 8, i |= 24;
          break;
        case Ve:
          return e = Lt(12, l, t, i | 2), e.elementType = Ve, e.lanes = n, e;
        case ae:
          return e = Lt(13, l, t, i), e.elementType = ae, e.lanes = n, e;
        case J:
          return e = Lt(19, l, t, i), e.elementType = J, e.lanes = n, e;
        case Pe:
        case z:
          return e = i | 32, e = Lt(30, l, t, e), e.elementType = z, e.lanes = n, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ye:
                s = 10;
                break e;
              case Ie:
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
    return t = Lt(s, l, t, i), t.elementType = e, t.type = a, t.lanes = n, t;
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
  function It(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = vd.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Bi(t)
      }, vd.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Bi(t)
    };
  }
  var li = [], ai = 0, gu = null, un = 0, Ft = [], Pt = 0, Zl = null, pl = 1, gl = "";
  function Ol(e, t) {
    li[ai++] = un, li[ai++] = gu, gu = e, un = t;
  }
  function jd(e, t, l) {
    Ft[Pt++] = pl, Ft[Pt++] = gl, Ft[Pt++] = Zl, Zl = e;
    var a = pl;
    e = gl;
    var i = 32 - V(a) - 1;
    a &= ~(1 << i), l += 1;
    var n = 32 - V(t) + i;
    if (30 < n) {
      var s = i - i % 5;
      n = (a & (1 << s) - 1).toString(32), a >>= s, i -= s, pl = 1 << 32 - V(t) + i | l << i | a, gl = n + e;
    } else
      pl = 1 << n | l << i | a, gl = e;
  }
  function mu(e) {
    e.return !== null && (Ol(e, 1), jd(e, 1, 0));
  }
  function io(e) {
    for (; e === gu; )
      gu = li[--ai], li[ai] = null, un = li[--ai], li[ai] = null;
    for (; e === Zl; )
      Zl = Ft[--Pt], Ft[Pt] = null, gl = Ft[--Pt], Ft[Pt] = null, pl = Ft[--Pt], Ft[Pt] = null;
  }
  function Sd(e, t) {
    Ft[Pt++] = pl, Ft[Pt++] = gl, Ft[Pt++] = Zl, pl = t.id, gl = t.overflow, Zl = e;
  }
  var pt = null, Ze = null, ge = !1, Ql = null, el = !1, no = Error(c(519));
  function Xl(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw sn(It(t, e)), no;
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
        for (l = 0; l < An.length; l++)
          je(An[l], t);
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
  function ii(e) {
    if (e !== pt) return !1;
    if (!ge) return xu(e), ge = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Ur(e.type, e.memoizedProps)), l = !l), l && Ze && Xl(e), xu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ze = c1(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ze = c1(e);
    } else
      t === 27 ? (t = Ze, oa(e.type) ? (e = Qr, Qr = null, Ze = e) : Ze = t) : Ze = pt ? ll(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ea() {
    Ze = pt = null, ge = !1;
  }
  function uo() {
    var e = Ql;
    return e !== null && (Ht === null ? Ht = e : Ht.push.apply(
      Ht,
      e
    ), Ql = null), e;
  }
  function sn(e) {
    Ql === null ? Ql = [e] : Ql.push(e);
  }
  var so = q(null), Ma = null, Cl = null;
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
    var i = e.child;
    for (i !== null && (i.return = e); i !== null; ) {
      var n = i.dependencies;
      if (n !== null) {
        var s = i.child;
        n = n.firstContext;
        e: for (; n !== null; ) {
          var r = n;
          n = i;
          for (var p = 0; p < t.length; p++)
            if (r.context === t[p]) {
              n.lanes |= l, r = n.alternate, r !== null && (r.lanes |= l), bu(
                n.return,
                l,
                e
              ), a || (s = null);
              break e;
            }
          n = r.next;
        }
      } else if (i.tag === 18) {
        if (s = i.return, s === null) throw Error(c(341));
        s.lanes |= l, n = s.alternate, n !== null && (n.lanes |= l), bu(s, l, e), s = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= l, s = i.alternate, s !== null && (s.lanes |= l), bu(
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
  function Ta(e, t, l, a) {
    e = null;
    for (var i = t, n = !1; i !== null; ) {
      if (!n) {
        if ((i.flags & 524288) !== 0) n = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var s = i.alternate;
        if (s === null) throw Error(c(387));
        if (s = s.memoizedProps, s !== null) {
          var r = i.type;
          Gt(i.pendingProps.value, s.value) || (e !== null ? e.push(r) : e = [r]);
        }
      } else if (i === ot.current) {
        if (s = i.alternate, s === null) throw Error(c(387));
        s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e !== null ? e.push(Ai) : e = [Ai]);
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
    $$typeof: Ye,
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
  function on(e) {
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
  var rn = null;
  function xg(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var cn = null, co = 0, Aa = 0, ni = null;
  function bg(e, t) {
    if (cn === null) {
      var l = cn = [];
      co = 0, Aa = Tr(), ni = {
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
    if (--co === 0 && (rn = null, cn !== null)) {
      ni !== null && (ni.status = "fulfilled");
      var e = cn;
      cn = null, Aa = 0, ni = null;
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
  var Td = X.S;
  X.S = function(e, t) {
    if (vh = Mt(), typeof t == "object" && t !== null && typeof t.then == "function" && bg(e, t), rn !== null)
      for (var l = zi; l !== null; )
        Ed(l, rn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = zi; a !== null; )
        Ed(a, l), a = a.next;
      if (Aa !== 0) {
        a = rn, a === null && (a = rn = []);
        for (var i = 0; i < l.length; i++) {
          var n = l[i];
          a.indexOf(n) === -1 && a.push(n);
        }
      }
    }
    Td !== null && Td(e, t);
  };
  var _a = q(null);
  function fo() {
    var e = _a.current;
    return e !== null ? e : qe.pooledCache;
  }
  function ju(e, t) {
    t === null ? te(_a, _a.current) : te(_a, t.pool);
  }
  function Nd() {
    var e = fo();
    return e === null ? null : { parent: at._currentValue, pool: e };
  }
  var ui = Error(c(460)), ho = Error(c(474)), Su = Error(c(542)), zu = { then: function() {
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
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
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
        throw Oa = t, ui;
    }
  }
  function ka(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Oa = l, ui) : l;
    }
  }
  var Oa = null;
  function kd() {
    if (Oa === null) throw Error(c(459));
    var e = Oa;
    return Oa = null, e;
  }
  function Od(e) {
    if (e === ui || e === Su)
      throw Error(c(483));
  }
  var si = null, dn = 0;
  function wu(e) {
    var t = dn;
    return dn += 1, si === null && (si = []), _d(si, e, t);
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
    function t(N, v) {
      if (e) {
        var _ = N.deletions;
        _ === null ? (N.deletions = [v], N.flags |= 16) : _.push(v);
      }
    }
    function l(N, v) {
      if (!e) return null;
      for (; v !== null; )
        t(N, v), v = v.sibling;
      return null;
    }
    function a(N) {
      for (var v = /* @__PURE__ */ new Map(); N !== null; )
        N.key === null ? v.set(N.index, N) : v.set(N.key, N), N = N.sibling;
      return v;
    }
    function i(N, v) {
      return N = kl(N, v), N.index = 0, N.sibling = null, N;
    }
    function n(N, v, _) {
      return N.index = _, e ? (_ = N.alternate, _ !== null ? (_ = _.index, _ < v ? (N.flags |= 2, v) : _) : (N.flags |= 134217730, v)) : (N.flags |= 1048576, v);
    }
    function s(N) {
      return e && N.alternate === null && (N.flags |= 134217730), N;
    }
    function r(N, v, _, D) {
      return v === null || v.tag !== 6 ? (v = lo(_, N.mode, D), v.return = N, v) : (v = i(v, _), v.return = N, v);
    }
    function p(N, v, _, D) {
      var $ = _.type;
      return $ === we ? (N = O(
        N,
        v,
        _.props.children,
        D,
        _.key
      ), Jl(N, _), N) : v !== null && (v.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === Ee && ka($) === v.type) ? (v = i(v, _.props), Jl(v, _), v.return = N, v) : (v = pu(
        _.type,
        _.key,
        _.props,
        null,
        N.mode,
        D
      ), Jl(v, _), v.return = N, v);
    }
    function A(N, v, _, D) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== _.containerInfo || v.stateNode.implementation !== _.implementation ? (v = ao(_, N.mode, D), v.return = N, v) : (v = i(v, _.children || []), v.return = N, v);
    }
    function O(N, v, _, D, $) {
      return v === null || v.tag !== 7 ? (v = wa(
        _,
        N.mode,
        D,
        $
      ), v.return = N, v) : (v = i(v, _), v.return = N, v);
    }
    function U(N, v, _) {
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return v = lo(
          "" + v,
          N.mode,
          _
        ), v.return = N, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case Ke:
            return _ = pu(
              v.type,
              v.key,
              v.props,
              null,
              N.mode,
              _
            ), Jl(_, v), _.return = N, _;
          case ie:
            return v = ao(
              v,
              N.mode,
              _
            ), v.return = N, v;
          case Ee:
            return v = ka(v), U(N, v, _);
        }
        if (ne(v) || ee(v))
          return v = wa(
            v,
            N.mode,
            _,
            null
          ), v.return = N, v;
        if (typeof v.then == "function")
          return U(N, wu(v), _);
        if (v.$$typeof === Ye)
          return U(
            N,
            vu(N, v),
            _
          );
        Eu(N, v);
      }
      return null;
    }
    function M(N, v, _, D) {
      var $ = v !== null ? v.key : null;
      if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
        return $ !== null ? null : r(N, v, "" + _, D);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Ke:
            return _.key === $ ? p(N, v, _, D) : null;
          case ie:
            return _.key === $ ? A(N, v, _, D) : null;
          case Ee:
            return _ = ka(_), M(N, v, _, D);
        }
        if (ne(_) || ee(_))
          return $ !== null ? null : O(N, v, _, D, null);
        if (typeof _.then == "function")
          return M(
            N,
            v,
            wu(_),
            D
          );
        if (_.$$typeof === Ye)
          return M(
            N,
            v,
            vu(N, _),
            D
          );
        Eu(N, _);
      }
      return null;
    }
    function k(N, v, _, D, $) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return N = N.get(_) || null, r(v, N, "" + D, $);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Ke:
            return N = N.get(
              D.key === null ? _ : D.key
            ) || null, p(v, N, D, $);
          case ie:
            return N = N.get(
              D.key === null ? _ : D.key
            ) || null, A(v, N, D, $);
          case Ee:
            return D = ka(D), k(
              N,
              v,
              _,
              D,
              $
            );
        }
        if (ne(D) || ee(D))
          return N = N.get(_) || null, O(v, N, D, $, null);
        if (typeof D.then == "function")
          return k(
            N,
            v,
            _,
            wu(D),
            $
          );
        if (D.$$typeof === Ye)
          return k(
            N,
            v,
            _,
            vu(v, D),
            $
          );
        Eu(v, D);
      }
      return null;
    }
    function Z(N, v, _, D) {
      for (var $ = null, ze = null, le = v, se = v = 0, ut = null; le !== null && se < _.length; se++) {
        le.index > se ? (ut = le, le = null) : ut = le.sibling;
        var Me = M(
          N,
          le,
          _[se],
          D
        );
        if (Me === null) {
          le === null && (le = ut);
          break;
        }
        e && le && Me.alternate === null && t(N, le), v = n(Me, v, se), ze === null ? $ = Me : ze.sibling = Me, ze = Me, le = ut;
      }
      if (se === _.length)
        return l(N, le), ge && Ol(N, se), $;
      if (le === null) {
        for (; se < _.length; se++)
          le = U(N, _[se], D), le !== null && (v = n(
            le,
            v,
            se
          ), ze === null ? $ = le : ze.sibling = le, ze = le);
        return ge && Ol(N, se), $;
      }
      for (le = a(le); se < _.length; se++)
        ut = k(
          le,
          N,
          se,
          _[se],
          D
        ), ut !== null && (e && (Me = ut.alternate, Me !== null && le.delete(Me.key === null ? se : Me.key)), v = n(
          ut,
          v,
          se
        ), ze === null ? $ = ut : ze.sibling = ut, ze = ut);
      return e && le.forEach(function(ha) {
        return t(N, ha);
      }), ge && Ol(N, se), $;
    }
    function I(N, v, _, D) {
      if (_ == null) throw Error(c(151));
      for (var $ = null, ze = null, le = v, se = v = 0, ut = null, Me = _.next(); le !== null && !Me.done; se++, Me = _.next()) {
        le.index > se ? (ut = le, le = null) : ut = le.sibling;
        var ha = M(N, le, Me.value, D);
        if (ha === null) {
          le === null && (le = ut);
          break;
        }
        e && le && ha.alternate === null && t(N, le), v = n(ha, v, se), ze === null ? $ = ha : ze.sibling = ha, ze = ha, le = ut;
      }
      if (Me.done)
        return l(N, le), ge && Ol(N, se), $;
      if (le === null) {
        for (; !Me.done; se++, Me = _.next())
          Me = U(N, Me.value, D), Me !== null && (v = n(Me, v, se), ze === null ? $ = Me : ze.sibling = Me, ze = Me);
        return ge && Ol(N, se), $;
      }
      for (le = a(le); !Me.done; se++, Me = _.next())
        Me = k(le, N, se, Me.value, D), Me !== null && (e && (ut = Me.alternate, ut !== null && le.delete(
          ut.key === null ? se : ut.key
        )), v = n(Me, v, se), ze === null ? $ = Me : ze.sibling = Me, ze = Me);
      return e && le.forEach(function(P0) {
        return t(N, P0);
      }), ge && Ol(N, se), $;
    }
    function he(N, v, _, D) {
      if (typeof _ == "object" && _ !== null && _.type === we && _.key === null && _.props.ref === void 0 && (_ = _.props.children), typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case Ke:
            e: {
              for (var $ = _.key; v !== null; ) {
                if (v.key === $) {
                  if ($ = _.type, $ === we) {
                    if (v.tag === 7) {
                      l(
                        N,
                        v.sibling
                      ), D = i(
                        v,
                        _.props.children
                      ), Jl(D, _), D.return = N, N = D;
                      break e;
                    }
                  } else if (v.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === Ee && ka($) === v.type) {
                    l(
                      N,
                      v.sibling
                    ), D = i(v, _.props), Jl(D, _), D.return = N, N = D;
                    break e;
                  }
                  l(N, v);
                  break;
                } else t(N, v);
                v = v.sibling;
              }
              _.type === we ? (D = wa(
                _.props.children,
                N.mode,
                D,
                _.key
              ), Jl(D, _), D.return = N, N = D) : (D = pu(
                _.type,
                _.key,
                _.props,
                null,
                N.mode,
                D
              ), Jl(D, _), D.return = N, N = D);
            }
            return s(N);
          case ie:
            e: {
              for ($ = _.key; v !== null; ) {
                if (v.key === $)
                  if (v.tag === 4 && v.stateNode.containerInfo === _.containerInfo && v.stateNode.implementation === _.implementation) {
                    l(
                      N,
                      v.sibling
                    ), D = i(v, _.children || []), D.return = N, N = D;
                    break e;
                  } else {
                    l(N, v);
                    break;
                  }
                else t(N, v);
                v = v.sibling;
              }
              D = ao(_, N.mode, D), D.return = N, N = D;
            }
            return s(N);
          case Ee:
            return _ = ka(_), he(
              N,
              v,
              _,
              D
            );
        }
        if (ne(_))
          return Z(
            N,
            v,
            _,
            D
          );
        if (ee(_)) {
          if ($ = ee(_), typeof $ != "function") throw Error(c(150));
          return _ = $.call(_), I(
            N,
            v,
            _,
            D
          );
        }
        if (typeof _.then == "function")
          return he(
            N,
            v,
            wu(_),
            D
          );
        if (_.$$typeof === Ye)
          return he(
            N,
            v,
            vu(N, _),
            D
          );
        Eu(N, _);
      }
      return typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint" ? (_ = "" + _, v !== null && v.tag === 6 ? (l(N, v.sibling), D = i(v, _), D.return = N, N = D) : (l(N, v), D = lo(_, N.mode, D), D.return = N, N = D), s(N)) : l(N, v);
    }
    return function(N, v, _, D) {
      try {
        dn = 0;
        var $ = he(
          N,
          v,
          _,
          D
        );
        return si = null, $;
      } catch (le) {
        if (le === ui || le === Su) throw le;
        var ze = Lt(29, le, null, N.mode);
        return ze.lanes = D, ze.return = N, ze;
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
  function $l(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Il(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ce & 2) !== 0) {
      var i = a.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), a.pending = t, t = hu(e), xd(e, null, l), t;
    }
    return fu(e, a, t, l), hu(e);
  }
  function fn(e, t, l) {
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
  function hn() {
    if (xo) {
      var e = ni;
      if (e !== null) throw e;
    }
  }
  function pn(e, t, l, a) {
    xo = !1;
    var i = e.updateQueue;
    Wl = !1;
    var n = i.firstBaseUpdate, s = i.lastBaseUpdate, r = i.shared.pending;
    if (r !== null) {
      i.shared.pending = null;
      var p = r, A = p.next;
      p.next = null, s === null ? n = A : s.next = A, s = p;
      var O = e.alternate;
      O !== null && (O = O.updateQueue, r = O.lastBaseUpdate, r !== s && (r === null ? O.firstBaseUpdate = A : r.next = A, O.lastBaseUpdate = p));
    }
    if (n !== null) {
      var U = i.baseState;
      s = 0, O = A = p = null, r = n;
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
            var Z = e, I = r;
            M = t;
            var he = l;
            switch (I.tag) {
              case 1:
                if (Z = I.payload, typeof Z == "function") {
                  U = Z.call(he, U, M);
                  break e;
                }
                U = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = I.payload, M = typeof Z == "function" ? Z.call(he, U, M) : Z, M == null) break e;
                U = ue({}, U, M);
                break e;
              case 2:
                Wl = !0;
            }
          }
          M = r.callback, M !== null && (e.flags |= 64, k && (e.flags |= 8192), k = i.callbacks, k === null ? i.callbacks = [M] : k.push(M));
        } else
          k = {
            lane: M,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, O === null ? (A = O = k, p = U) : O = O.next = k, s |= M;
        if (r = r.next, r === null) {
          if (r = i.shared.pending, r === null)
            break;
          k = r, r = k.next, k.next = null, i.lastBaseUpdate = k, i.shared.pending = null;
        }
      } while (!0);
      O === null && (p = U), i.baseState = p, i.firstBaseUpdate = A, i.lastBaseUpdate = O, n === null && (i.shared.lanes = 0), ia |= s, e.lanes = s, e.memoizedState = U;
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
  var Fl = q(null), Mu = q(0);
  function Hd(e, t) {
    e = Bl, te(Mu, e), te(Fl, t), Bl = e | t.baseLanes;
  }
  function bo() {
    te(Mu, Bl), te(Fl, Fl.current);
  }
  function yo() {
    Bl = Mu.current, Y(Fl), Y(Mu);
  }
  var vt = q(null), Tt = null;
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
  function Vt(e) {
    Y(vt), Tt === e && (Tt = null), Y(jt);
  }
  var jt = q(0);
  function gn(e, t) {
    te(vt, vt.current), te(jt, t);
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
  var Dl = 0, fe = null, Be = null, it = null, Nu = !1, oi = !1, La = !1, Au = 0, mn = 0, ri = null, vg = 0;
  function et() {
    throw Error(c(321));
  }
  function So(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Gt(e[l], t[l])) return !1;
    return !0;
  }
  function zo(e, t, l, a, i, n) {
    return Dl = n, fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, X.H = e === null || e.memoizedState === null ? Sf : zf, La = !1, n = l(a, i), La = !1, oi && (n = Gd(
      t,
      l,
      a,
      i
    )), Bd(e), n;
  }
  function Bd(e) {
    X.H = Uu;
    var t = Be !== null && Be.next !== null;
    if (Dl = 0, it = Be = fe = null, Nu = !1, mn = 0, ri = null, t) throw Error(c(300));
    e === null || nt || (e = e.dependencies, e !== null && yu(e) && (nt = !0));
  }
  function Gd(e, t, l, a) {
    fe = e;
    var i = 0;
    do {
      if (oi && (ri = null), mn = 0, oi = !1, 25 <= i) throw Error(c(301));
      if (i += 1, it = Be = null, e.updateQueue != null) {
        var n = e.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      X.H = Ng, n = t(l, a);
    } while (oi);
    return n;
  }
  function jg() {
    var e = X.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? xn(t) : t, e = e.useState()[0], (Be !== null ? Be.memoizedState : null) !== e && (fe.flags |= 1024), t;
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
    Dl = 0, it = Be = fe = null, oi = !1, mn = Au = 0, ri = null;
  }
  function _t() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return it === null ? fe.memoizedState = it = e : it = it.next = e, it;
  }
  function lt() {
    if (Be === null) {
      var e = fe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Be.next;
    var t = it === null ? fe.memoizedState : it.next;
    if (t !== null)
      it = t, Be = e;
    else {
      if (e === null)
        throw fe.alternate === null ? Error(c(467)) : Error(c(310));
      Be = e, e = {
        memoizedState: Be.memoizedState,
        baseState: Be.baseState,
        baseQueue: Be.baseQueue,
        queue: Be.queue,
        next: null
      }, it === null ? fe.memoizedState = it = e : it = it.next = e;
    }
    return it;
  }
  function _u() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xn(e) {
    var t = mn;
    return mn += 1, ri === null && (ri = []), e = _d(ri, e, t), t = fe, (it === null ? t.memoizedState : it.next) === null && (t = t.alternate, X.H = t === null || t.memoizedState === null ? Sf : zf), e;
  }
  function ku(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return xn(e);
      if (e.$$typeof === R) return;
      if (e.$$typeof === Ye) return yt(e);
    }
    throw Error(c(438, String(e)));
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
      var r = s = null, p = null, A = t, O = !1;
      do {
        var U = A.lane & -536870913;
        if (U !== A.lane ? (Se & U) === U : (Dl & U) === U) {
          var M = A.revertLane;
          if (M === 0)
            p !== null && (p = p.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }), U === Aa && (O = !0);
          else if ((Dl & M) === M) {
            A = A.next, M === Aa && (O = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: A.revertLane,
              gesture: null,
              action: A.action,
              hasEagerState: A.hasEagerState,
              eagerState: A.eagerState,
              next: null
            }, p === null ? (r = p = U, s = n) : p = p.next = U, fe.lanes |= M, ia |= M;
          U = A.action, La && l(n, U), n = A.hasEagerState ? A.eagerState : l(n, U);
        } else
          M = {
            lane: U,
            revertLane: A.revertLane,
            gesture: A.gesture,
            action: A.action,
            hasEagerState: A.hasEagerState,
            eagerState: A.eagerState,
            next: null
          }, p === null ? (r = p = M, s = n) : p = p.next = M, fe.lanes |= U, ia |= U;
        A = A.next;
      } while (A !== null && A !== t);
      if (p === null ? s = n : p.next = r, !Gt(n, e.memoizedState) && (nt = !0, O && (l = ni, l !== null)))
        throw l;
      e.memoizedState = n, e.baseState = s, e.baseQueue = p, a.lastRenderedState = n;
    }
    return i === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Ao(e) {
    var t = lt(), l = t.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, i = l.pending, n = t.memoizedState;
    if (i !== null) {
      l.pending = null;
      var s = i = i.next;
      do
        n = e(n, s.action), s = s.next;
      while (s !== i);
      Gt(n, t.memoizedState) || (nt = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), l.lastRenderedState = n;
    }
    return [n, a];
  }
  function Vd(e, t, l) {
    var a = fe, i = lt(), n = ge;
    if (n) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = t();
    var s = !Gt(
      (Be || i).memoizedState,
      l
    );
    if (s && (i.memoizedState = l, nt = !0), i = i.queue, Oo(Zd.bind(null, a, i, e), [
      e
    ]), e = i.getSnapshot !== t || s || it !== null && (it.memoizedState.tag & 1) !== 0, ci(
      e ? 9 : 8,
      { destroy: void 0 },
      qd.bind(null, a, i, l, t),
      null
    ), e) {
      if (a.flags |= 2048, qe === null) throw Error(c(349));
      n || (Dl & 127) !== 0 || Yd(a, t, l);
    }
    return l;
  }
  function Yd(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = fe.updateQueue, t === null ? (t = _u(), fe.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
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
        T(!0);
        try {
          l();
        } finally {
          T(!1);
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
  function Sg(e, t, l, a, i) {
    if (Du(e)) throw Error(c(485));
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
      X.T !== null ? l(!0) : n.isTransition = !1, a(n), l = t.pending, l === null ? (n.next = t.pending = n, Jd(t, n)) : (n.next = l.next, t.pending = l.next = n);
    }
  }
  function Jd(e, t) {
    var l = t.action, a = t.payload, i = e.state;
    if (t.isTransition) {
      var n = X.T, s = {};
      s.types = n !== null ? n.types : null, X.T = s;
      try {
        var r = l(i, a), p = X.S;
        p !== null && p(s, r), Wd(e, t, r);
      } catch (A) {
        ko(e, t, A);
      } finally {
        n !== null && s.types !== null && (n.types = s.types), X.T = n;
      }
    } else
      try {
        n = l(i, a), Wd(e, t, n);
      } catch (A) {
        ko(e, t, A);
      }
  }
  function Wd(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        $d(e, t, a);
      },
      function(a) {
        return ko(e, t, a);
      }
    ) : $d(e, t, l);
  }
  function $d(e, t, l) {
    t.status = "fulfilled", t.value = l, Id(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Jd(e, l)));
  }
  function ko(e, t, l) {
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
    if (ge) {
      var l = qe.formState;
      if (l !== null) {
        e: {
          var a = fe;
          if (ge) {
            if (Ze) {
              t: {
                for (var i = Ze, n = el; i.nodeType !== 8; ) {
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
                Ze = ll(
                  i.nextSibling
                ), a = i.data === "F!";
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
    ), a.dispatch = l, a = _o(!1), n = Ho.bind(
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
        var a = xn(t);
      } catch (s) {
        throw s === ui ? Su : s;
      }
    else a = t;
    t = lt();
    var i = t.queue, n = i.dispatch;
    return l !== t.memoizedState && (fe.flags |= 2048, ci(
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
    var t = lt(), l = Be;
    if (l !== null)
      return tf(t, l, e);
    lt(), t = t.memoizedState, l = lt();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function ci(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = fe.updateQueue, t === null && (t = _u(), fe.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function af() {
    return lt().memoizedState;
  }
  function Cu(e, t, l, a) {
    var i = _t();
    fe.flags |= e, i.memoizedState = ci(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Lu(e, t, l, a) {
    var i = lt();
    a = a === void 0 ? null : a;
    var n = i.memoizedState.inst;
    Be !== null && a !== null && So(a, Be.memoizedState.deps) ? i.memoizedState = ci(t, n, l, a) : (fe.flags |= e, i.memoizedState = ci(
      1 | t,
      n,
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
      T(!0);
      try {
        e();
      } finally {
        T(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Lo(e, t, l) {
    return l === void 0 || (Dl & 1073741824) !== 0 && (Se & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Sh(), fe.lanes |= e, ia |= e, l);
  }
  function hf(e, t, l, a) {
    return Gt(l, t) ? l : Fl.current !== null ? (e = Lo(e, l, a), Gt(e, t) || (nt = !0), e) : (Dl & 106) === 0 || (Dl & 1073741824) !== 0 && (Se & 261930) === 0 ? (nt = !0, e.memoizedState = l) : (e = Sh(), fe.lanes |= e, ia |= e, t);
  }
  function pf(e, t, l, a, i) {
    var n = j.p;
    j.p = n !== 0 && 8 > n ? n : 8;
    var s = X.T, r = {};
    r.types = s !== null ? s.types : null, X.T = r, Ho(e, !1, t, l);
    try {
      var p = i(), A = X.S;
      if (A !== null && A(r, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var O = yg(
          p,
          a
        );
        bn(
          e,
          t,
          O,
          Qt(e)
        );
      } else
        bn(
          e,
          t,
          a,
          Qt(e)
        );
    } catch (U) {
      bn(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: U },
        Qt()
      );
    } finally {
      j.p = n, s !== null && r.types !== null && (s.types = r.types), X.T = s;
    }
  }
  function Eg() {
  }
  function Do(e, t, l, a) {
    if (e.tag !== 5) throw Error(c(476));
    var i = gf(e).queue;
    pf(
      e,
      i,
      t,
      S,
      l === null ? Eg : function() {
        return mf(e), l(a);
      }
    );
  }
  function gf(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: S,
      baseState: S,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ul,
        lastRenderedState: S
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
    t.next === null && (t = e.alternate.memoizedState), bn(
      e,
      t.next.queue,
      {},
      Qt()
    );
  }
  function Uo() {
    return yt(Ai);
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
          e = $l(l);
          var a = Il(t, e, l);
          a !== null && (Rt(a, t, l), fn(a, t, l)), t = { cache: ro() }, e.payload = t;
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
    bn(e, t, l, a);
  }
  function bn(e, t, l, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Du(e)) vf(t, i);
    else {
      var n = e.alternate;
      if (e.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var s = t.lastRenderedState, r = n(s, l);
          if (i.hasEagerState = !0, i.eagerState = r, Gt(r, s))
            return fu(e, t, i, 0), qe === null && du(), !1;
        } catch {
        } finally {
        }
      if (l = eo(e, t, i, a), l !== null)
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
    oi = Nu = !0;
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
        T(!0);
        try {
          e();
        } finally {
          T(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = _t();
      if (l !== void 0) {
        var i = l(t);
        if (La) {
          T(!0);
          try {
            l(t);
          } finally {
            T(!1);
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
      var a = fe, i = _t();
      if (ge) {
        if (l === void 0)
          throw Error(c(407));
        l = l();
      } else {
        if (l = t(), qe === null)
          throw Error(c(349));
        (Se & 127) !== 0 || Yd(a, t, l);
      }
      i.memoizedState = l;
      var n = { value: l, getSnapshot: t };
      return i.queue = n, nf(Zd.bind(null, a, n, e), [
        e
      ]), a.flags |= 2048, ci(
        9,
        { destroy: void 0 },
        qd.bind(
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
      if (ge) {
        var l = gl, a = pl;
        l = (a & ~(1 << 32 - V(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Au++, 0 < l && (t += "H" + l.toString(32)), t += "_";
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
        typeof e == "boolean" ? e : xn(e),
        t
      ];
    },
    useSyncExternalStore: Vd,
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
        typeof e == "boolean" ? e : xn(e),
        t
      ];
    },
    useSyncExternalStore: Vd,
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
      var a = Qt(), i = $l(a);
      i.payload = t, l != null && (i.callback = l), t = Il(e, i, a), t !== null && (Rt(t, e, a), fn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Qt(), i = $l(a);
      i.tag = 1, i.payload = t, l != null && (i.callback = l), t = Il(e, i, a), t !== null && (Rt(t, e, a), fn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Qt(), a = $l(l);
      a.tag = 2, t != null && (a.callback = t), t = Il(e, a, l), t !== null && (Rt(t, e, l), fn(t, e, l));
    }
  };
  function wf(e, t, l, a, i, n, s) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, n, s) : t.prototype && t.prototype.isPureReactComponent ? !an(l, a) || !an(i, n) : !0;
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
      for (var i in e)
        l[i] === void 0 && (l[i] = e[i]);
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
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Go(e, t, l) {
    return l = $l(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Hu(e, t);
    }, l;
  }
  function _f(e) {
    return e = $l(e), e.tag = 3, e;
  }
  function kf(e, t, l, a) {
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
      Af(t, l, a), typeof i != "function" && (na === null ? na = /* @__PURE__ */ new Set([this]) : na.add(this));
      var r = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function Ag(e, t, l, a, i) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && Ta(
        t,
        l,
        i,
        !0
      ), l = vt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Tt === null ? is() : l.alternate === null && tt === 0 && (tt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = i, a === zu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), wr(e, a, i)), !1;
          case 22:
            return l.flags |= 65536, a === zu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), wr(e, a, i)), !1;
        }
        throw Error(c(435, l.tag));
      }
      return wr(e, a, i), is(), !1;
    }
    if (ge)
      return t = vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = i, a !== no && (e = Error(c(422), { cause: a }), sn(It(e, l)))) : (a !== no && (t = Error(c(423), {
        cause: a
      }), sn(
        It(t, l)
      )), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, a = It(a, l), i = Go(
        e.stateNode,
        a,
        i
      ), mo(e, i), tt !== 4 && (tt = 2)), !1;
    var n = Error(c(520), { cause: a });
    if (n = It(n, l), Mn === null ? Mn = [n] : Mn.push(n), tt !== 4 && (tt = 2), t === null) return !0;
    a = It(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = i & -i, l.lanes |= e, e = Go(l.stateNode, a, e), mo(l, e), !1;
        case 1:
          if (t = l.type, n = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (na === null || !na.has(n))))
            return l.flags |= 65536, i &= -i, l.lanes |= i, i = _f(i), kf(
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
  var Vo = Error(c(461)), nt = !1;
  function rt(e, t, l, a) {
    t.child = e === null ? Ld(t, null, l, a) : Ca(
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
      for (var r in a)
        r !== "ref" && (s[r] = a[r]);
    } else s = a;
    return Na(t), a = zo(
      e,
      t,
      l,
      s,
      n,
      i
    ), r = wo(), e !== null && !nt ? (Eo(e, t, i), Hl(e, t, i)) : (ge && r && mu(t), t.flags |= 1, rt(e, t, a, i), t.child);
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
      )) : (e = pu(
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
      if (l = l.compare, l = l !== null ? l : an, l(s, a) && e.ref === t.ref)
        return Hl(e, t, i);
    }
    return t.flags |= 1, e = kl(n, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Lf(e, t, l, a, i) {
    if (e !== null) {
      var n = e.memoizedProps;
      if (an(n, a) && e.ref === t.ref)
        if (nt = !1, t.pendingProps = a = n, Wo(e, i))
          (e.flags & 131072) !== 0 && (nt = !0);
        else
          return t.lanes = e.lanes, Hl(e, t, i);
    }
    return Yo(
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
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ju(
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
      n !== null ? (ju(t, n.cachePool), Hd(t, n), ea(), t.memoizedState = null) : (e !== null && ju(t, null), bo(), ea());
    return rt(e, t, i, l), t.child;
  }
  function yn(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Uf(e, t, l, a, i) {
    var n = fo();
    return n = n === null ? null : { parent: at._currentValue, pool: n }, t.memoizedState = {
      baseLanes: l,
      cachePool: n
    }, e !== null && ju(t, null), bo(), Rd(t), e !== null && Ta(e, t, a, !0), t.childLanes = i, null;
  }
  function Ru(e, t) {
    return t = Bu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Hf(e, t, l) {
    return Ca(t, e.child, null, l), e = Ru(t, t.pendingProps), e.flags |= 2, Vt(t), t.memoizedState = null, e;
  }
  function _g(e, t, l) {
    var a = t.pendingProps, i = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ge) {
        if (a.mode === "hidden")
          return e = Ru(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, yn(null, e);
        if (vo(t), (e = Ze) ? (e = r1(
          e,
          el
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Zl !== null ? { id: pl, overflow: gl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = yd(e), l.return = t, t.child = l, pt = t, Ze = null)) : e = null, e === null) throw Xl(t);
        return t.lanes = 536870912, null;
      }
      return Ru(t, a);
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
        else throw Error(c(558));
      else if (nt || Ta(e, t, l, !1), i = (l & e.childLanes) !== 0, nt || i) {
        if (Fl.current === null) {
          if (a = qe, a !== null && (s = Sc(a, l), s !== 0 && s !== n.retryLane))
            throw n.retryLane = s, za(e, s), Rt(a, e, s), Vo;
          is();
        }
        t = Hf(
          e,
          t,
          l
        );
      } else
        e = n.treeContext, Ze = ll(s.nextSibling), pt = t, ge = !0, Ql = null, el = !1, e !== null && Sd(t, e), t = Ru(t, a), t.flags |= 134221824;
      return t;
    }
    return e = kl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function di(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(c(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Yo(e, t, l, a, i) {
    return Na(t), l = zo(
      e,
      t,
      l,
      a,
      void 0,
      i
    ), a = wo(), e !== null && !nt ? (Eo(e, t, i), Hl(e, t, i)) : (ge && a && mu(t), t.flags |= 1, rt(e, t, l, i), t.child);
  }
  function Rf(e, t, l, a, i, n) {
    return Na(t), t.updateQueue = null, l = Gd(
      t,
      a,
      l,
      i
    ), Bd(e), a = wo(), e !== null && !nt ? (Eo(e, t, n), Hl(e, t, n)) : (ge && a && mu(t), t.flags |= 1, rt(e, t, l, n), t.child);
  }
  function Bf(e, t, l, a, i) {
    if (Na(t), t.stateNode === null) {
      var n = ti, s = l.contextType;
      typeof s == "object" && s !== null && (n = yt(s)), n = new l(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Bo, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, po(t), s = l.contextType, n.context = typeof s == "object" && s !== null ? yt(s) : ti, n.state = t.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Ro(
        t,
        l,
        s,
        a
      ), n.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (s = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), s !== n.state && Bo.enqueueReplaceState(n, n.state, null), pn(t, a, n, i), hn(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      n = t.stateNode;
      var r = t.memoizedProps, p = Da(l, r);
      n.props = p;
      var A = n.context, O = l.contextType;
      s = ti, typeof O == "object" && O !== null && (s = yt(O));
      var U = l.getDerivedStateFromProps;
      O = typeof U == "function" || typeof n.getSnapshotBeforeUpdate == "function", r = t.pendingProps !== r, O || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (r || A !== s) && Ef(
        t,
        n,
        a,
        s
      ), Wl = !1;
      var M = t.memoizedState;
      n.state = M, pn(t, a, n, i), hn(), A = t.memoizedState, r || M !== A || Wl ? (typeof U == "function" && (Ro(
        t,
        l,
        U,
        a
      ), A = t.memoizedState), (p = Wl || wf(
        t,
        l,
        p,
        a,
        M,
        A,
        s
      )) ? (O || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = A), n.props = a, n.state = A, n.context = s, a = p) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, go(e, t), s = t.memoizedProps, O = Da(l, s), n.props = O, U = t.pendingProps, M = n.context, A = l.contextType, p = ti, typeof A == "object" && A !== null && (p = yt(A)), r = l.getDerivedStateFromProps, (A = typeof r == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (s !== U || M !== p) && Ef(
        t,
        n,
        a,
        p
      ), Wl = !1, M = t.memoizedState, n.state = M, pn(t, a, n, i), hn();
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
      ) || e !== null && e.dependencies !== null && yu(e.dependencies)) ? (A || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, k, p), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        k,
        p
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = k), n.props = a, n.state = k, n.context = p, a = O) : (typeof n.componentDidUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, di(e, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, e !== null && a ? (t.child = Ca(
      t,
      e.child,
      null,
      i
    ), t.child = Ca(
      t,
      null,
      l,
      i
    )) : rt(e, t, l, i), t.memoizedState = n.state, e = t.child) : e = Hl(
      e,
      t,
      i
    ), e;
  }
  function Gf(e, t, l, a) {
    return Ea(), t.flags |= 256, rt(e, t, l, a), t.child;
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
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Zt), e;
  }
  function Vf(e, t, l) {
    var a = t.pendingProps, i = !1, n = (t.flags & 128) !== 0, s;
    if ((s = n) || (s = e !== null && e.memoizedState === null ? !1 : (jt.current & 2) !== 0), s && (i = !0, t.flags &= -129), s = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ge) {
        if (i ? Pl(t) : ea(), (e = Ze) ? (e = r1(
          e,
          el
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Zl !== null ? { id: pl, overflow: gl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = yd(e), l.return = t, t.child = l, pt = t, Ze = null)) : e = null, e === null) throw Xl(t);
        return Zr(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return n = a.children, a = a.fallback, i ? (ea(), i = t.mode, n = Bu(
        { mode: "hidden", children: n },
        i
      ), a = wa(
        a,
        i,
        l,
        null
      ), n.return = t, a.return = t, n.sibling = a, t.child = n, a = t.child, a.memoizedState = Zo(l), a.childLanes = Qo(
        e,
        s,
        l
      ), t.memoizedState = qo, yn(null, a)) : (Pl(t), Xo(t, n));
    }
    var r = e.memoizedState;
    if (r !== null) {
      var p = r.dehydrated;
      if (p !== null)
        return kg(
          e,
          t,
          n,
          s,
          a,
          p,
          r,
          l
        );
    }
    return i ? (ea(), i = a.fallback, n = t.mode, r = e.child, p = r.sibling, a = kl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, p !== null ? i = kl(p, i) : (i = wa(
      i,
      n,
      l,
      null
    ), i.flags |= 2), i.return = t, a.return = t, a.sibling = i, t.child = a, yn(null, a), a = t.child, i = e.child.memoizedState, i === null ? i = Zo(l) : (n = i.cachePool, n !== null ? (r = at._currentValue, n = n.parent !== r ? { parent: r, pool: r } : n) : n = Nd(), i = {
      baseLanes: i.baseLanes | l,
      cachePool: n
    }), a.memoizedState = i, a.childLanes = Qo(
      e,
      s,
      l
    ), t.memoizedState = qo, yn(e.child, a)) : (Pl(t), l = e.child, e = l.sibling, l = kl(l, {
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
  function kg(e, t, l, a, i, n, s, r) {
    if (l)
      return t.flags & 256 ? (Pl(t), t.flags &= -257, Gu(
        e,
        t,
        r
      )) : t.memoizedState !== null ? (ea(), t.child = e.child, t.flags |= 128, null) : (ea(), n = i.fallback, s = t.mode, i = Bu(
        { mode: "visible", children: i.children },
        s
      ), n = wa(
        n,
        s,
        r,
        null
      ), n.flags |= 2, i.return = t, n.return = t, i.sibling = n, t.child = i, Ca(t, e.child, null, r), i = t.child, i.memoizedState = Zo(r), i.childLanes = Qo(
        e,
        a,
        r
      ), t.memoizedState = qo, yn(null, i));
    if (Pl(t), Zr(n)) {
      if (a = n.nextSibling && n.nextSibling.dataset, a) var p = a.dgst;
      return a = p, a !== "" && (i = Error(c(419)), i.stack = "", i.digest = a, sn({ value: i, source: null, stack: null })), Gu(
        e,
        t,
        r
      );
    }
    if (nt || Ta(e, t, r, !1), a = (r & e.childLanes) !== 0, nt || a) {
      if (Fl.current !== null)
        return Gu(
          e,
          t,
          r
        );
      if (a = qe, a !== null && (i = Sc(
        a,
        r
      ), i !== 0 && i !== s.retryLane))
        throw s.retryLane = i, za(e, i), Rt(a, e, i), Vo;
      return qr(n) || is(), Gu(
        e,
        t,
        r
      );
    }
    return qr(n) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Ze = ll(n.nextSibling), pt = t, ge = !0, Ql = null, el = !1, e !== null && Sd(t, e), t = Xo(
      t,
      i.children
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
  function Vu(e, t, l, a, i, n) {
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
      return gn(t, s), null;
    var r = (s & 2) !== 0;
    if (r ? (s = s & 1 | 2, t.flags |= 128) : s &= 1, gn(t, s), i === "backwards" && e !== null ? (Ko(e), rt(e, t, a, l), Ko(e)) : rt(e, t, a, l), a = ge ? un : 0, !r && e !== null && (e.flags & 128) !== 0)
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
    switch (i) {
      case "backwards":
        l = qf(t.child), l === null ? (i = t.child, t.child = null) : (i = l.sibling, l.sibling = null, Ko(t)), Vu(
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
          if (e = i.alternate, e !== null && Tu(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = l, l = i, i = e;
        }
        Vu(
          t,
          !0,
          l,
          null,
          n,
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
        l = qf(t.child), l === null ? (i = t.child, t.child = null) : (i = l.sibling, l.sibling = null), Vu(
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
  function Zf(e, t, l) {
    var a = t.pendingProps;
    return Kl(t, t.type, a.value), rt(e, t, a.children, l), t.child;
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
        Ui(t);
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
          var i = t.child.childLanes;
          return a || (l & i) !== 0 ? Vf(e, t, l) : (Pl(t), e = Hl(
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
        if (i = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (Ta(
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
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), gn(t, jt.current), a) break;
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
        nt = !0;
      else {
        if (!Wo(e, l) && (t.flags & 128) === 0)
          return nt = !1, Og(
            e,
            t,
            l
          );
        nt = (e.flags & 131072) !== 0;
      }
    else
      nt = !1, ge && (t.flags & 1048576) !== 0 && jd(t, un, t.index);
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
            )) : (t.tag = 0, t = Yo(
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
              } else if (i === Ne) {
                t.tag = 14, t = Cf(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (i === Ye) {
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
        return Yo(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, i = Da(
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
          if (Jt(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          i = n.element, go(e, t), pn(t, a, null, l);
          var s = t.memoizedState;
          if (a = s.cache, Kl(t, at, a), a !== n.cache && oo(
            t,
            [at],
            l,
            !0
          ), hn(), a = s.element, n.isDehydrated)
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
              i = It(
                Error(c(424)),
                t
              ), sn(i), t = Gf(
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
              for (Ze = ll(e.firstChild), pt = t, ge = !0, Ql = null, el = !0, l = Ld(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Ea(), a === i) {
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
        return di(e, t), e === null ? (l = m1(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : ge || (t.stateNode = Wh(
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
        return Ui(t), e === null && ge && (a = t.stateNode = f1(
          t.type,
          t.pendingProps,
          dt.current
        ), pt = t, el = !0, i = Ze, oa(t.type) ? (Qr = i, Ze = ll(a.firstChild)) : Ze = i), rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), di(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ge && ((i = a = Ze) && (a = M0(
          a,
          t.type,
          t.pendingProps,
          el
        ), a !== null ? (t.stateNode = a, pt = t, Ze = ll(a.firstChild), el = !1, i = !0) : i = !1), i || Xl(t)), Ui(t), i = t.type, n = t.pendingProps, s = e !== null ? e.memoizedProps : null, a = n.children, Ur(i, n) ? a = null : s !== null && Ur(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = zo(
          e,
          t,
          jg,
          null,
          null,
          l
        ), Ai._currentValue = i), di(e, t), rt(e, t, a, l), t.child;
      case 6:
        return e === null && ge && ((e = l = Ze) && (l = T0(
          l,
          t.pendingProps,
          el
        ), l !== null ? (t.stateNode = l, pt = t, Ze = null, e = !0) : e = !1), e || Xl(t)), null;
      case 13:
        return Vf(e, t, l);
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
        return a = t.pendingProps, di(e, t), rt(e, t, a, l), t.child;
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
        return i = t.type._context, a = t.pendingProps.children, Na(t), i = yt(i), a = a(i), t.flags |= 1, rt(e, t, a, l), t.child;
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
        return Na(t), a = yt(at), e === null ? (i = fo(), i === null && (i = qe, n = ro(), i.pooledCache = n, n.refCount++, n !== null && (i.pooledCacheLanes |= l), i = n), t.memoizedState = { parent: a, cache: i }, po(t), Kl(t, at, i)) : ((e.lanes & l) !== 0 && (go(e, t), pn(t, null, null, l), hn()), i = e.memoizedState, n = t.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Kl(t, at, a)) : (a = n.cache, Kl(t, at, a), a !== i.cache && oo(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ge && mu(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : di(e, t), rt(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Rl(e) {
    e.flags |= 4;
  }
  function $o(e, t, l, a, i) {
    var n;
    if ((n = (e.mode & 32) !== 0) && (n = l === null ? v1(t, a) : v1(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), n) {
      if (e.flags |= 16777216, (i & 335544128) === i)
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
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? yc() : 536870912, e.lanes |= t, mi |= t);
  }
  function vn(e, t) {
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
        return Qe(t), null;
      case 1:
        return Qe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Ll(at), dl(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (ii(t) ? Rl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, uo())), Qe(t), null;
      case 26:
        var i = t.type, n = t.memoizedState;
        return e === null ? (Rl(t), n !== null ? (Qe(t), Xf(t, n)) : (Qe(t), $o(
          t,
          i,
          null,
          a,
          l
        ))) : n ? n !== e.memoizedState ? (Rl(t), Qe(t), Xf(t, n)) : (Qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Rl(t), Qe(t), $o(
          t,
          i,
          e,
          a,
          l
        )), null;
      case 27:
        if (Ya(t), l = dt.current, i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Rl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = ye.current, ii(t) ? zd(t) : (e = f1(i, a, l), t.stateNode = e, Rl(t));
        }
        return Qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ya(t), i = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Rl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (n = ye.current, ii(t))
            zd(t);
          else {
            var s = kn(
              dt.current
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
            n[bt] = t, n[Ct] = a;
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
            a && Rl(t);
          }
        }
        return Qe(t), t.subtreeFlags &= -33554433, $o(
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
          if (e = dt.current, ii(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, i = pt, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            e[bt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Qh(e.nodeValue, l)), e || Xl(t, !0);
          } else
            e = kn(e).createTextNode(
              a
            ), e[bt] = t, t.stateNode = e;
        }
        return Qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = ii(t), l !== null) {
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
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Qe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (i = ii(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(c(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(c(317));
              i[bt] = t;
            } else
              Ea(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), i = !1;
          } else
            i = uo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return t.flags & 256 ? (Vt(t), t) : (Vt(t), null);
        }
        return Vt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== i && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Yu(t, t.updateQueue), Qe(t), null);
      case 4:
        return dl(), e === null && kr(t.stateNode.containerInfo), t.flags |= 67108864, Qe(t), null;
      case 10:
        return Ll(t.type), Qe(t), null;
      case 19:
        if (jo(t), a = t.memoizedState, a === null) return Qe(t), null;
        if (i = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (i) vn(a, !1);
          else {
            if (tt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (n = Tu(e), n !== null) {
                  for (t.flags |= 128, vn(a, !1), e = n.updateQueue, t.updateQueue = e, Yu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    bd(l, e), l = l.sibling;
                  return gn(
                    t,
                    jt.current & 1 | 2
                  ), ge && Ol(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Mt() > es && (t.flags |= 128, i = !0, vn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!i)
            if (e = Tu(n), e !== null) {
              if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Yu(t, e), vn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !n.alternate && !ge)
                return Qe(t), null;
            } else
              2 * Mt() - a.renderingStartTime > es && l !== 536870912 && (t.flags |= 128, i = !0, vn(a, !1), t.lanes = 4194304);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Mt(), e.sibling = null, n = jt.current, n = i ? n & 1 | 2 : n & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || ge ? gn(t, n) : (l = n, te(vt, t), te(jt, l), Tt === null && (Tt = t)), ge && Ol(t, a.treeForkCount), e;
        }
        return Qe(t), null;
      case 22:
      case 23:
        return Vt(t), yo(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), l = t.updateQueue, l !== null && Yu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && Y(_a), null;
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
    switch (io(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ll(at), dl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ya(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Vt(t), t.alternate === null)
            throw Error(c(340));
          Ea();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Vt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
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
        return Vt(t), yo(), e !== null && Y(_a), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Ll(at), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Kf(e, t) {
    switch (io(t), t.tag) {
      case 3:
        Ll(at), dl();
        break;
      case 26:
      case 27:
      case 5:
        Ya(t);
        break;
      case 4:
        dl();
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
        Ll(t.type);
        break;
      case 22:
      case 23:
        Vt(t), yo(), e !== null && Y(_a);
        break;
      case 24:
        Ll(at);
    }
  }
  function jn(e, t) {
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
    } catch (r) {
      He(t, t.return, r);
    }
  }
  function ta(e, t, l) {
    try {
      var a = t.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var n = i.next;
        a = n;
        do {
          if ((a.tag & e) === e) {
            var s = a.inst, r = s.destroy;
            if (r !== void 0) {
              s.destroy = void 0, i = t;
              var p = l, A = r;
              try {
                A();
              } catch (O) {
                He(
                  i,
                  p,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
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
            var i = e.stateNode, n = Al(e.memoizedProps, i);
            (i.ref === null || i.ref.name !== n) && (i.ref = l1(n)), a = i.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var s = new Xt(e);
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
        } catch (i) {
          He(e, t, i);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (i) {
          He(e, t, i);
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
  function Sn(e) {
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
    } catch (i) {
      He(e, e.return, i);
    }
  }
  function er(e, t, l) {
    try {
      var a = e.stateNode;
      u0(a, e.type, l, t), a[Ct] = t;
    } catch (i) {
      He(e, e.return, i);
    }
  }
  function If(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && oa(e.type) || e.tag === 4;
  }
  function tr(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || If(e.return)) return null;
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
    var i = e.tag;
    if (i === 5 || i === 6)
      i = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(i, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(i), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = hl)), qu(e, a), _e = !0;
    else if (i !== 4 && (i === 27 && (qu(e, a), a = null, oa(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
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
      i = e.stateNode, t ? l.insertBefore(i, t) : l.appendChild(i), qu(e, a), _e = !0;
    else if (i !== 4 && (i === 27 && (qu(e, a), a = null, oa(e.type) && (l = e.stateNode)), e = e.child, e !== null))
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
      zt(t, a, l), t[bt] = e, t[Ct] = l;
    } catch (n) {
      He(e, e.return, n);
    }
  }
  var Qu = !1, Yt = null;
  function Pf(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Qu = !0);
  }
  var xl = null;
  function eh() {
    var e = xl;
    return xl = null, e;
  }
  var Dt = 0;
  function fi(e, t, l, a, i) {
    return Dt = 0, th(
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
          var r = Br(s);
          a.push(r), r.view && (n = !0);
        } else
          n || Br(s).view && (n = !0);
        Qu = !0, e1(
          s,
          Dt === 0 ? t : t + "_" + Dt,
          l
        ), Dt++;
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
      e.tag === 5 ? t1(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || bl(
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
          t = _l(t.default, t.share), t !== "none" && (fi(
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
      var l = e.stateNode, a = e.memoizedProps, i = Al(a, l), n = _l(
        a.default,
        l.paired ? a.share : a.enter
      );
      n !== "none" ? fi(e, i, n, null, !1) ? (Xu(e), l.paired || t || vi(e, a.onEnter)) : bl(e.child, !1) : Xu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ar(e, t), e = e.sibling;
    else Xu(e);
  }
  function ir(e) {
    if (Yt !== null && Yt.size !== 0) {
      var t = Yt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var i = t.get(a);
                if (i !== void 0) {
                  var n = _l(
                    l.default,
                    l.share
                  );
                  if (n !== "none" && (fi(
                    e,
                    a,
                    n,
                    null,
                    !1
                  ) ? (n = e.stateNode, i.paired = n, n.paired = i, vi(e, l.onShare)) : bl(e.child, !1)), t.delete(a), t.size === 0) break;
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
      var t = e.memoizedProps, l = Al(t, e.stateNode), a = Yt !== null ? Yt.get(l) : void 0, i = _l(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      i !== "none" && (fi(e, l, i, null, !1) ? a !== void 0 ? (i = e.stateNode, a.paired = i, i.paired = a, Yt.delete(l), vi(e, t.onShare)) : vi(e, t.onExit) : bl(e.child, !1)), Yt !== null && ir(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        nr(e), e = e.sibling;
    else
      Yt !== null && ir(e);
  }
  function lh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = Al(t, e.stateNode);
        t = _l(t.default, t.update), e.flags &= -5, t !== "none" && fi(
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
  function sr(e, t, l, a, i, n, s) {
    for (var r = !1; t !== null; ) {
      if (t.tag === 5) {
        var p = t.stateNode;
        if (n !== null && Dt < n.length) {
          var A = n[Dt], O = Br(p);
          (A.view || O.view) && (r = !0);
          var U;
          if (U = (e.flags & 4) === 0)
            if (O.clip) U = !0;
            else {
              U = A.rect;
              var M = O.rect;
              U = U.y !== M.y || U.x !== M.x || U.height !== M.height || U.width !== M.width;
            }
          U && (e.flags |= 4), O.abs ? O = !A.abs : (A = A.rect, O = O.rect, O = A.height !== O.height || A.width !== O.width), O && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && e1(
          p,
          Dt === 0 ? l : l + "_" + Dt,
          i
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
        i,
        n,
        s
      ) && (r = !0));
      t = t.sibling;
    }
    return r;
  }
  function ih(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, i = Al(l, a), n = _l(l.default, l.update), s;
        s = e.memoizedState, e.memoizedState = null, a = e;
        var r = e.child;
        Dt = 0, i = sr(
          a,
          r,
          i,
          i,
          n,
          s,
          !1
        ), (e.flags & 4) !== 0 && i && vi(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ih(e);
      e = e.sibling;
    }
  }
  var gt = !1, De = !1, yl = !1, or = !1, nh = typeof WeakSet == "function" ? WeakSet : Set, mt = null, vl = !1, zn = !1, Ju = !1, rr = !1;
  function Dg(e, t, l) {
    if (e = e.containerInfo, Lr = _i, e = od(e), Js(e)) {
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
            var r = 0, p = -1, A = -1, O = 0, U = 0, M = e, k = null;
            t: for (; ; ) {
              for (var Z; M !== a || n !== 0 && M.nodeType !== 3 || (p = r + n), M !== s || i !== 0 && M.nodeType !== 3 || (A = r + i), M.nodeType === 3 && (r += M.nodeValue.length), (Z = M.firstChild) !== null; )
                k = M, M = Z;
              for (; ; ) {
                if (M === e) break t;
                if (k === a && ++O === n && (p = r), k === s && ++U === i && (A = r), (Z = M.nextSibling) !== null) break;
                M = k, k = M.parentNode;
              }
              M = Z;
            }
            a = p === -1 || A === -1 ? null : { start: p, end: A };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Dr = { focusedElem: e, selectionRange: a }, _i = !1, l = (l & 335544064) === l, mt = t, t = l ? 9270 : 1024; mt !== null; ) {
      if (e = mt, l && (a = e.deletions, a !== null))
        for (n = 0; n < a.length; n++)
          l && nr(a[n]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Pf(e), Wu(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && nr(a), Wu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Pf(e), Wu(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, mt = a) : (l && lh(e), Wu(l));
      }
    }
    Yt = null;
  }
  function Wu(e) {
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
              var s = Da(
                t.type,
                i
              );
              l = n.getSnapshotBeforeUpdate(
                s,
                a
              ), n.__reactInternalSnapshotBeforeUpdate = l;
            } catch (r) {
              He(t, t.return, r);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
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
          ), i = t.memoizedProps, i = _l(i.default, i.update), i !== "none" && fi(
            a,
            l,
            i,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(c(163));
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
        jl(e, l), a & 4 && jn(5, l);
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
            var i = Da(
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
        if (a = l.memoizedState !== null || gt, !a) {
          var n = t !== null && t.memoizedState !== null || De;
          t = gt, i = De, gt = a, (De = n) && !i ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), sl(
            e,
            l,
            a
          )) : jl(e, l), gt = t, De = i;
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
  var $e = null, Ut = !1;
  function nl(e, t, l) {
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
        De || St(l, t), nl(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !De && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        De || St(l, t), Sn(l);
        var a = $e, i = Ut;
        oa(l.type) && ($e = l.stateNode, Ut = !1), nl(
          e,
          t,
          l
        ), h1(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), $e = a, Ut = i;
        break;
      case 5:
        De || St(l, t), Sn(l);
      case 6:
        if (l.tag === 6 && Sn(l), a = $e, i = Ut, $e = null, nl(
          e,
          t,
          l
        ), $e = a, Ut = i, $e !== null)
          if (Ut)
            try {
              ($e.nodeType === 9 ? $e.body : $e.nodeName === "HTML" ? $e.ownerDocument.body : $e).removeChild(l.stateNode), _e = !0;
            } catch (n) {
              He(
                l,
                t,
                n
              );
            }
          else
            try {
              $e.removeChild(l.stateNode), _e = !0;
            } catch (n) {
              He(
                l,
                t,
                n
              );
            }
        break;
      case 18:
        $e !== null && (Ut ? (e = $e, Fh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), ki(e)) : Fh($e, l.stateNode));
        break;
      case 4:
        a = $e, i = Ut, $e = l.stateNode.containerInfo, Ut = !0, nl(
          e,
          t,
          l
        ), $e = a, Ut = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ta(2, l, t), De || ta(4, l, t), nl(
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
        )), nl(
          e,
          t,
          l
        );
        break;
      case 21:
        nl(
          e,
          t,
          l
        );
        break;
      case 22:
        De = (a = De) || l.memoizedState !== null, nl(
          e,
          t,
          l
        ), De = a;
        break;
      case 30:
        St(l, t), nl(
          e,
          t,
          l
        );
        break;
      case 7:
        De || St(l, t), nl(
          e,
          t,
          l
        );
        break;
      default:
        nl(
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
        ki(e);
      } catch (l) {
        He(t, t.return, l);
      }
    }
  }
  function dh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ki(e);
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
        return t === null && (t = e.stateNode = new nh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nh()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function $u(e, t) {
    var l = Ug(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var i = Jg.bind(null, e, a);
        a.then(i, i);
      }
    });
  }
  function kt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var n = a[i], s = e, r = t, p = r;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (oa(p.type)) {
                $e = p.stateNode, Ut = !1;
                break e;
              }
              break;
            case 5:
              $e = p.stateNode, Ut = !1;
              break e;
            case 3:
            case 4:
              $e = p.stateNode.containerInfo, Ut = !0;
              break e;
          }
          p = p.return;
        }
        if ($e === null) throw Error(c(160));
        rh(s, r, n), $e = null, Ut = !1, s = n.alternate, s !== null && (s.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        fh(t, e, l), t = t.sibling;
  }
  var ul = null;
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
        kt(t, e, l), Ot(e), i & 4 && (ta(3, e, e.return), jn(3, e), ta(5, e, e.return));
        break;
      case 1:
        kt(t, e, l), Ot(e), i & 512 && (De || a === null || St(a, a.return)), i & 64 && gt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (n = ul, kt(t, e, l), Ot(e), i & 512 && (De || a === null || St(a, a.return)), i & 4)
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
                        a = i.getElementsByTagName("title")[0], (!a || a[Ji] || a[bt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(t), i.head.insertBefore(
                          a,
                          i.querySelector("head > title")
                        )), zt(a, t, l), a[bt] = e, ht(a), t = a;
                        break e;
                      case "link":
                        if (n = y1(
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
                        if (n = y1(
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
                        throw Error(c(468, t));
                    }
                    a[bt] = e, ht(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                gt || Wr(n, e.type, e.stateNode);
            else
              e.stateNode = b1(
                n,
                l,
                e.memoizedProps
              );
          else
            i !== l ? (i === null ? (t = a.stateNode, t === null || De || t.parentNode.removeChild(t)) : i.count--, l === null ? gt || Wr(n, e.type, e.stateNode) : b1(n, l, e.memoizedProps)) : l === null && e.stateNode !== null && er(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        kt(t, e, l), Ot(e), i & 512 && (De || a === null || St(a, a.return)), a !== null && i & 4 && er(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (n = yl, yl = !1, kt(t, e, l), yl = n, Ot(e), i & 512 && (De || a === null || St(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Ja(t, ""), _e = !0;
          } catch (O) {
            He(e, e.return, O);
          }
        }
        i & 4 && e.stateNode != null && (t = e.memoizedProps, er(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), i & 1024 && (or = !0);
        break;
      case 6:
        if (kt(t, e, l), Ot(e), i & 4) {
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
        if (_e = !1, ds = null, n = ul, ul = On(t.containerInfo), kt(t, e, l), ul = n, Ot(e), i & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ki(t.containerInfo);
          } catch (O) {
            He(e, e.return, O);
          }
        or && (or = !1, hh(e)), _e = !1;
        break;
      case 4:
        i = yl, yl = gt, a = Oc(), n = ul, ul = On(
          e.stateNode.containerInfo
        ), kt(t, e, l), Ot(e), ul = n, _e && zn && (Ju = !0), _e = a, yl = i;
        break;
      case 12:
        kt(t, e, l), Ot(e);
        break;
      case 31:
        kt(t, e, l), Ot(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $u(e, t)));
        break;
      case 13:
        kt(t, e, l), Ot(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Pu = Mt()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $u(e, t)));
        break;
      case 22:
        n = e.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var r = gt, p = De, A = yl;
        gt = r || n, yl = A || n, De = p || s, kt(t, e, l), De = p, yl = A, gt = r, Ot(e), i & 8192 && (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, !n || a === null || s || gt || De || (t = s || De, l = gt, a = De, gt = n || gt, De = t, la(e, 2), gt = l, De = a), !n && yl || cr(e, n)), i & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, $u(e, l))));
        break;
      case 19:
        kt(t, e, l), Ot(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, $u(e, t)));
        break;
      case 30:
        i & 512 && (De || a === null || St(a, a.return)), i = Oc(), n = zn, s = (l & 335544064) === l, r = e.memoizedProps, zn = s && _l(
          r.default,
          r.update
        ) !== "none", kt(t, e, l), Ot(e), s && a !== null && _e && (e.flags |= 4), zn = n, _e = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (De || a === null || St(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        kt(t, e, l), Ot(e);
    }
  }
  function Ot(e) {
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
        for (var i = e.return; i !== null; ) {
          if (Fo(i)) {
            var n = i.stateNode;
            a === null ? a = [n] : a.push(n);
          }
          if (Io(i)) break;
          i = i.return;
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
            var A = l.stateNode;
            l.flags & 32 && (Ja(A, ""), l.flags &= -33);
            var O = tr(e);
            Zu(
              e,
              O,
              A,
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
        hh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, _i = !0, t.reset(), _i = !1), e = e.sibling;
      }
  }
  function hi(e, t) {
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
          if (rr = vl = !1, eh(), hi(t, e), !vl && !Ju) {
            if (e = xl, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var i = e[a + 1];
                t1(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
          hi(t, e);
          break;
        case 4:
          a = vl, vl = !1, hi(t, e), vl && (Ju = !0), vl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? ar(e, !1) : hi(t, e));
          break;
        case 30:
          a = vl, i = eh(), vl = !1, hi(t, e), vl && (e.flags |= 4);
          var n = e.memoizedProps, s = e.stateNode;
          t = Al(n, s), s = Al(l.memoizedProps, s);
          var r = _l(n.default, n.update);
          r === "none" ? t = !1 : (n = l.memoizedState, l.memoizedState = null, l = e.child, Dt = 0, t = sr(
            e,
            l,
            t,
            s,
            r,
            n,
            !0
          ), Dt !== (n === null ? 0 : n.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (vi(
            e,
            e.memoizedProps.onUpdate
          ), xl = i) : i !== null && (i.push.apply(i, xl), xl = i), vl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          hi(t, e);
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
          var i = l.stateNode;
          typeof i.componentWillUnmount == "function" && Wf(
            l,
            l.return,
            i
          ), la(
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
          St(l, l.return), l.tag !== 5 && l.tag !== 27 || Sn(l), la(
            l,
            a
          );
          break;
        case 6:
          Sn(l);
          break;
        case 26:
          St(l, l.return), i = l.stateNode, l.memoizedState !== null || i === null || De || i.parentNode.removeChild(i), la(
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
      var a = t.alternate, i = e, n = t, s = n.flags, r = (l & 1) !== 0;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          sl(
            i,
            n,
            l
          ), jn(4, n);
          break;
        case 1:
          if (sl(
            i,
            n,
            l
          ), a = n, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (O) {
              He(a, a.return, O);
            }
          if (a = n, i = a.updateQueue, i !== null) {
            var p = a.stateNode;
            try {
              var A = i.shared.hiddenCallbacks;
              if (A !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < A.length; i++)
                  Dd(A[i], p);
            } catch (O) {
              He(a, a.return, O);
            }
          }
          r && s & 64 && Jf(n), ml(n, n.return);
          break;
        case 27:
          (l & 2) !== 0 && Ff(n);
        case 5:
          n.tag !== 5 && n.tag !== 27 || $f(n), sl(
            i,
            n,
            l
          ), r && a === null && s & 4 && Po(n), ml(n, n.return);
          break;
        case 6:
          $f(n);
          break;
        case 26:
          p = n.stateNode, n.memoizedState !== null || p === null || gt || Wr(
            On(p.ownerDocument),
            n.type,
            p
          ), sl(
            i,
            n,
            l
          ), r && a === null && s & 4 && Po(n), ml(n, n.return);
          break;
        case 12:
          sl(
            i,
            n,
            l
          );
          break;
        case 31:
          sl(
            i,
            n,
            l
          ), r && s & 4 && ch(i, n);
          break;
        case 13:
          sl(
            i,
            n,
            l
          ), r && s & 4 && dh(i, n);
          break;
        case 22:
          n.memoizedState === null && sl(
            i,
            n,
            l
          ), ml(n, n.return);
          break;
        case 30:
          sl(
            i,
            n,
            l
          ), ml(n, n.return);
          break;
        case 7:
          ml(n, n.return);
        default:
          sl(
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
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && on(l));
  }
  function hr(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && on(e));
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
    i && t.alternate === null && t.return !== null && t.return.alternate !== null && Ku(t);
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
        ), n & 2048 && jn(9, t);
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
        ), i && rr && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), n & 2048 && (n = null, t.alternate !== null && (n = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== n && (t.refCount++, n != null && on(n)));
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
            var s = t.memoizedProps, r = s.id, p = s.onPostCommit;
            typeof p == "function" && p(
              r,
              t.alternate === null ? "mount" : "update",
              n.passiveEffectDuration,
              -0
            );
          } catch (A) {
            He(t, t.return, A);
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
        s = t.stateNode, r = t.alternate, t.memoizedState !== null ? (i && r !== null && r.memoizedState === null && Ku(r), s._visibility & 2 ? tl(
          e,
          t,
          l,
          a
        ) : wn(
          e,
          t
        )) : (i && r !== null && r.memoizedState !== null && Ku(t), s._visibility & 2 ? tl(
          e,
          t,
          l,
          a
        ) : (s._visibility |= 2, pi(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), n & 2048 && fr(r, t);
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
  function pi(e, t, l, a, i) {
    for (i = i && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = e, s = t, r = l, p = a, A = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          pi(
            n,
            s,
            r,
            p,
            i
          ), jn(8, s);
          break;
        case 23:
          break;
        case 22:
          var O = s.stateNode;
          s.memoizedState !== null ? O._visibility & 2 ? pi(
            n,
            s,
            r,
            p,
            i
          ) : wn(
            n,
            s
          ) : (O._visibility |= 2, pi(
            n,
            s,
            r,
            p,
            i
          )), i && A & 2048 && fr(
            s.alternate,
            s
          );
          break;
        case 24:
          pi(
            n,
            s,
            r,
            p,
            i
          ), i && A & 2048 && hr(s.alternate, s);
          break;
        default:
          pi(
            n,
            s,
            r,
            p,
            i
          );
      }
      t = t.sibling;
    }
  }
  function wn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, i = a.flags;
        switch (a.tag) {
          case 22:
            wn(l, a), i & 2048 && fr(
              a.alternate,
              a
            );
            break;
          case 24:
            wn(l, a), i & 2048 && hr(a.alternate, a);
            break;
          default:
            wn(l, a);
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
        ul = On(e.stateNode.containerInfo), Ha(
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
          var i = e.stateNode;
          i.paired = null, Yt === null && (Yt = /* @__PURE__ */ new Map()), Yt.set(a, i);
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
  function En(e) {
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
        En(e), e.flags & 2048 && ta(9, e, e.return);
        break;
      case 3:
        En(e);
        break;
      case 12:
        En(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Iu(e)) : En(e);
        break;
      default:
        En(e);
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
          ta(8, t, t.return), Iu(t);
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
          on(l.memoizedState.cache);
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
      var t = yt(at), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(at).controller.signal;
    }
  }, Rg = typeof WeakMap == "function" ? WeakMap : Map, Ce = 0, qe = null, ve = null, Se = 0, Ue = 0, qt = null, aa = !1, gi = !1, pr = !1, Bl = 0, tt = 0, ia = 0, Ra = 0, Fu = 0, Zt = 0, mi = 0, Mn = null, Ht = null, gr = !1, Pu = 0, vh = 0, es = 1 / 0, ts = null, na = null, Fe = 0, ol = null, Ba = null, Sl = 0, mr = 0, xr = null, jh = null, xi = null, bi = null, yi = null, Tn = 0, ls = null;
  function Qt() {
    return (Ce & 2) !== 0 && Se !== 0 ? Se & -Se : X.T !== null ? Tr() : zc();
  }
  function Sh() {
    if (Zt === 0)
      if ((Se & 536870912) === 0 || ge) {
        var e = $n;
        $n <<= 1, ($n & 3932160) === 0 && ($n = 262144), Zt = e;
      } else Zt = 536870912;
    return e = vt.current, e !== null && (e.flags |= 32), Zt;
  }
  function vi(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = l1(
        Al(e.memoizedProps, l)
      )), bi === null && (bi = []), bi.push(t.bind(null, a));
    }
  }
  function Rt(e, t, l) {
    (e === qe && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (ji(e, 0), ua(
      e,
      Se,
      Zt,
      !1
    )), Ki(e, l), ((Ce & 2) === 0 || e !== qe) && (e === qe && ((Ce & 2) === 0 && (Ra |= l), tt === 4 && ua(
      e,
      Se,
      Zt,
      !1
    )), zl(e));
  }
  function zh(e, t, l) {
    if ((Ce & 6) !== 0) throw Error(c(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Xi(e, t), i = a ? Vg(e, t) : yr(e, t, !0), n = a;
    do {
      if (i === 0) {
        gi && !a && ua(e, t, 0, !1);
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
              var r = e;
              i = Mn;
              var p = r.current.memoizedState.isDehydrated;
              if (p && (ji(r, s).flags |= 256), s = yr(
                r,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (pr && !p) {
                  r.errorRecoveryDisabledLanes |= n, Ra |= n, i = 4;
                  break e;
                }
                n = Ht, Ht = i, n !== null && (Ht === null ? Ht = n : Ht.push.apply(
                  Ht,
                  n
                ));
              }
              i = s;
            }
            if (n = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          ji(e, 0), ua(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, n = i, n) {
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
          if ((t & 62914560) === t && (i = Pu + 300 - Mt(), 10 < i)) {
            if (ua(
              a,
              t,
              Zt,
              !aa
            ), Fn(a, 0, !0) !== 0) break e;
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
                mi,
                aa,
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
            Ht,
            ts,
            gr,
            t,
            Zt,
            Ra,
            mi,
            aa,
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
  function wh(e, t, l, a, i, n, s, r, p, A, O, U, M, k) {
    e.timeoutHandle = -1;
    var Z = t.subtreeFlags, I = (n & 335544064) === n;
    if (U = null, (I || Z & 8192 || (Z & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: hl
    }, Yt = null, mh(
      t,
      n,
      U
    ), I && (Z = U, I = e.containerInfo, I = (I.nodeType === 9 ? I : I.ownerDocument).__reactViewTransition, I != null && (Z.count++, Z.waitingForViewTransition = !0, Z = Dn.bind(Z), I.finished.then(Z, Z))), Z = (n & 62914560) === n ? Pu - Mt() : (n & 4194048) === n ? vh - Mt() : 0, Z = q0(
      U,
      Z
    ), Z !== null)) {
      Sl = n, e.cancelPendingCommit = Z(
        Oh.bind(
          null,
          e,
          t,
          n,
          l,
          a,
          i,
          s,
          r,
          p,
          A,
          O,
          U,
          null,
          M,
          k
        )
      ), ua(e, n, s, !A);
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
      r,
      p,
      A,
      O,
      U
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
            if (!Gt(n(), i)) return !1;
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
    for (var i = t; 0 < i; ) {
      var n = 31 - V(i), s = 1 << n;
      a[n] = -1, i &= ~s;
    }
    l !== 0 && vc(e, l, t);
  }
  function as() {
    return (Ce & 6) === 0 ? (Nn(0), !1) : !0;
  }
  function br() {
    if (ve !== null) {
      if (Ue === 0)
        var e = ve.return;
      else
        e = ve, Cl = Ma = null, Mo(e), si = null, dn = 0, e = ve;
      for (; e !== null; )
        Kf(e.alternate, e), e = e.return;
      ve = null;
    }
  }
  function ji(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, r0(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Sl = 0, br(), qe = e, ve = l = kl(e.current, null), Se = t, Ue = 0, qt = null, aa = !1, gi = Xi(e, t), pr = !1, mi = Zt = Fu = Ra = ia = tt = 0, Ht = Mn = null, gr = !1, Bl = bc(e, t), du(), l;
  }
  function Eh(e, t) {
    fe = null, X.H = Uu, t === ui || t === Su ? (t = kd(), Ue = 3) : t === ho ? (t = kd(), Ue = 4) : Ue = t === Vo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, qt = t, ve === null && (tt = 1, Hu(
      e,
      It(t, e.current)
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
  function is() {
    tt = 4, aa || (Se & 4194048) !== Se && vt.current !== null || (gi = !0), (ia & 134217727) === 0 && (Ra & 134217727) === 0 || qe === null || ua(
      qe,
      Se,
      Zt,
      !1
    );
  }
  function yr(e, t, l) {
    var a = Ce;
    Ce |= 2;
    var i = Th(), n = Nh();
    (qe !== e || Se !== t) && (ts = null, ji(e, t)), t = !1;
    var s = tt;
    e: do
      try {
        if (Ue !== 0 && ve !== null) {
          var r = ve, p = qt;
          switch (Ue) {
            case 8:
              br(), s = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              vt.current === null && (t = !0);
              var A = Ue;
              if (Ue = 0, qt = null, Si(e, r, p, A), l && gi) {
                s = 0;
                break e;
              }
              break;
            default:
              A = Ue, Ue = 0, qt = null, Si(e, r, p, A);
          }
        }
        Gg(), s = tt;
        break;
      } catch (O) {
        Eh(e, O);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Cl = Ma = null, Ce = a, X.H = i, X.A = n, ve === null && (qe = null, Se = 0, du()), s;
  }
  function Gg() {
    for (; ve !== null; ) Ah(ve);
  }
  function Vg(e, t) {
    var l = Ce;
    Ce |= 2;
    var a = Th(), i = Nh();
    qe !== e || Se !== t ? (ts = null, es = Mt() + 500, ji(e, t)) : gi = Xi(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && ve !== null) {
          t = ve;
          var n = qt;
          t: switch (Ue) {
            case 1:
              Ue = 0, qt = null, Si(e, t, n, 1);
              break;
            case 2:
            case 9:
              if (Ad(n)) {
                Ue = 0, qt = null, _h(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || qe !== e || (Ue = 7), zl(e);
              }, n.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              Ad(n) ? (Ue = 0, qt = null, _h(t)) : (Ue = 0, qt = null, Si(e, t, n, 7));
              break;
            case 5:
              var s = null;
              switch (ve.tag) {
                case 26:
                  s = ve.memoizedState;
                case 5:
                case 27:
                  var r = ve;
                  if (s ? j1(s) : r.stateNode.complete) {
                    Ue = 0, qt = null;
                    var p = r.sibling;
                    if (p !== null) ve = p;
                    else {
                      var A = r.return;
                      A !== null ? (ve = A, ns(A)) : ve = null;
                    }
                    break t;
                  }
              }
              Ue = 0, qt = null, Si(e, t, n, 5);
              break;
            case 6:
              Ue = 0, qt = null, Si(e, t, n, 6);
              break;
            case 8:
              br(), tt = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        Yg();
        break;
      } catch (O) {
        Eh(e, O);
      }
    while (!0);
    return Cl = Ma = null, X.H = a, X.A = i, Ce = l, ve !== null ? 0 : (qe = null, Se = 0, du(), tt);
  }
  function Yg() {
    for (; ve !== null && !Zn(); )
      Ah(ve);
  }
  function Ah(e) {
    var t = Qf(e.alternate, e, Bl);
    e.memoizedProps = e.pendingProps, t === null ? ns(e) : ve = t;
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
        a === pt && (ge ? (xu(a), a.tag === 5 && a.stateNode != null && (Ze = a.stateNode)) : (xu(a), ge = !0));
      default:
        Kf(l, t), t = ve = bd(t, Bl), t = Qf(l, t, Bl);
    }
    e.memoizedProps = e.pendingProps, t === null ? ns(e) : ve = t;
  }
  function Si(e, t, l, a) {
    Cl = Ma = null, Mo(t), si = null, dn = 0;
    var i = t.return;
    try {
      if (Ag(
        e,
        i,
        t,
        l,
        Se
      )) {
        tt = 1, Hu(
          e,
          It(l, e.current)
        ), ve = null;
        return;
      }
    } catch (n) {
      if (i !== null) throw ve = i, n;
      tt = 1, Hu(
        e,
        It(l, e.current)
      ), ve = null;
      return;
    }
    t.flags & 32768 ? (ge || a === 1 ? e = !0 : gi || (Se & 536870912) !== 0 ? e = !1 : (aa = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = vt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), kh(t, e)) : ns(t);
  }
  function ns(e) {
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
  function Oh(e, t, l, a, i, n, s, r, p, A, O, U) {
    e.cancelPendingCommit = null;
    do
      us();
    while (Fe !== 0);
    if ((Ce & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === qe && (ve = qe = null, Se = 0), Ba = t, ol = e, Sl = l, xr = i, jh = a, qg(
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
  function qg(e, t, l, a, i, n, s) {
    var r = t.lanes | t.childLanes;
    if (mr = r, r |= Ps, gp(
      e,
      l,
      r,
      a,
      i,
      n
    ), bi = null, (l & 335544064) === l ? (yi = xg(e), a = 10262) : (yi = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Wg(xa, function() {
      return zr(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Qu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = X.T, X.T = null, i = j.p, j.p = 2, n = Ce, Ce |= 4;
      try {
        Dg(e, t, l);
      } finally {
        Ce = n, j.p = i, X.T = a;
      }
    }
    Fe = 1, Qu ? xi = g0(
      s,
      e.containerInfo,
      yi,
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
        var i = j.p;
        j.p = 2;
        var n = Ce;
        Ce |= 4;
        try {
          zn = Ju = !1, fh(t, e, l), l = Dr;
          var s = od(e.containerInfo), r = l.focusedElem, p = l.selectionRange;
          if (s !== r && r && r.ownerDocument && sd(
            r.ownerDocument.documentElement,
            r
          )) {
            if (p !== null && Js(r)) {
              var A = p.start, O = p.end;
              if (O === void 0 && (O = A), "selectionStart" in r)
                r.selectionStart = A, r.selectionEnd = Math.min(
                  O,
                  r.value.length
                );
              else {
                var U = r.ownerDocument || document, M = U && U.defaultView || window;
                if (M.getSelection) {
                  var k = M.getSelection(), Z = r.textContent.length, I = Math.min(p.start, Z), he = p.end === void 0 ? I : Math.min(p.end, Z);
                  !k.extend && I > he && (s = he, he = I, I = s);
                  var N = ud(
                    r,
                    I
                  ), v = ud(
                    r,
                    he
                  );
                  if (N && v && (k.rangeCount !== 1 || k.anchorNode !== N.node || k.anchorOffset !== N.offset || k.focusNode !== v.node || k.focusOffset !== v.offset)) {
                    var _ = U.createRange();
                    _.setStart(N.node, N.offset), k.removeAllRanges(), I > he ? (k.addRange(_), k.extend(v.node, v.offset)) : (_.setEnd(v.node, v.offset), k.addRange(_));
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
          _i = !!Lr, Dr = Lr = null;
        } finally {
          Ce = n, j.p = i, X.T = a;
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
        var i = Ce;
        Ce |= 4;
        try {
          uh(e, t.alternate, t);
        } finally {
          Ce = i, j.p = a, X.T = l;
        }
      }
      Fe = 3;
    }
  }
  function Sr() {
    if (Fe === 4 || Fe === 3) {
      Fe = 0;
      var e = xi;
      xi = null, Qn();
      var t = ol, l = Ba, a = Sl, i = jh, n = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & n) !== 0 || (l.flags & n) !== 0 ? Fe = 5 : (Fe = 0, Ba = ol = null, Ch(t, t.pendingLanes)), n = t.pendingLanes, n === 0 && (na = null), _s(a), l = l.stateNode, m && typeof m.onCommitFiberRoot == "function")
        try {
          m.onCommitFiberRoot(
            d,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        l = X.T, n = j.p, j.p = 2, X.T = null;
        try {
          for (var s = t.onRecoverableError, r = 0; r < i.length; r++) {
            var p = i[r];
            s(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          X.T = l, j.p = n;
        }
      }
      if (i = bi, s = yi, yi = null, i !== null && (bi = null, s === null && (s = []), e !== null))
        for (p = 0; p < i.length; p++)
          l = (0, i[p])(
            s
          ), l !== void 0 && e.finished.finally(l);
      (Sl & 3) !== 0 && us(), zl(t), n = t.pendingLanes, (a & 261930) !== 0 && (n & 42) !== 0 ? t === ls ? Tn++ : (Tn = 0, ls = t) : (Tn = 0, ls = null), Nn(0);
    }
  }
  function Ch(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, on(t)));
  }
  function us() {
    return xi !== null && (xi.skipTransition(), xi = null), vr(), jr(), Sr(), zr();
  }
  function zr() {
    if (Fe !== 5) return !1;
    var e = ol, t = mr;
    mr = 0;
    var l = _s(Sl), a = X.T, i = j.p;
    try {
      j.p = 32 > l ? 32 : l, X.T = null, l = xr, xr = null;
      var n = ol, s = Sl;
      if (Fe = 0, Ba = ol = null, Sl = 0, (Ce & 6) !== 0) throw Error(c(331));
      var r = Ce;
      if (Ce |= 4, bh(n.current), gh(
        n,
        n.current,
        s,
        l
      ), Ce = r, Nn(0, !1), m && typeof m.onPostCommitFiberRoot == "function")
        try {
          m.onPostCommitFiberRoot(d, n);
        } catch {
        }
      return !0;
    } finally {
      j.p = i, X.T = a, Ch(e, t);
    }
  }
  function Lh(e, t, l) {
    t = It(l, t), t = Go(e.stateNode, t, 2), e = Il(e, t, 2), e !== null && (Ki(e, 2), zl(e));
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (na === null || !na.has(a))) {
            e = It(l, e), l = _f(2), a = Il(t, l, 2), a !== null && (kf(
              l,
              a,
              t,
              e
            ), Ki(a, 2), zl(a));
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
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, qe === e && (Se & l) === l && ((tt === 4 || tt === 3 && (Se & 62914560) === Se && 300 > Mt() - Pu) && (Ce & 2) === 0 ? ji(e, 0) : Fu |= l, mi === Se && (mi = 0)), zl(e);
  }
  function Dh(e, t) {
    t === 0 && (t = yc()), e = za(e, t), e !== null && (Ki(e, t), zl(e));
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
        throw Error(c(314));
    }
    a !== null && a.delete(t), Dh(e, l);
  }
  function Wg(e, t) {
    return Vi(e, t);
  }
  var zi = null, wi = null, Er = !1, ss = !1, Mr = !1, sa = 0;
  function zl(e) {
    e !== wi && e.next === null && (wi === null ? zi = wi = e : wi = wi.next = e), ss = !0, Er || (Er = !0, Ig());
  }
  function Nn(e, t) {
    if (!Mr && ss) {
      Mr = !0;
      do
        for (var l = !1, a = zi; a !== null; ) {
          if (e !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var n = 0;
            else {
              var s = a.suspendedLanes, r = a.pingedLanes;
              n = (1 << 31 - V(42 | e) + 1) - 1, n &= i & ~(s & ~r), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (l = !0, Bh(a, n));
          } else
            n = Se, n = Fn(
              a,
              a === qe ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || Xi(a, n) || (l = !0, Bh(a, n));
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
    sa !== 0 && o0() && (e = sa);
    for (var t = Mt(), l = null, a = zi; a !== null; ) {
      var i = a.next, n = Hh(a, t);
      n === 0 ? (a.next = null, l === null ? zi = i : l.next = i, i === null && (wi = l)) : (l = a, (e !== 0 || (n & 3) !== 0) && (ss = !0)), a = i;
    }
    Fe !== 0 && Fe !== 5 || Nn(e), sa !== 0 && (sa = 0);
  }
  function Hh(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, i = e.expirationTimes, n = e.pendingLanes & -62914561; 0 < n; ) {
      var s = 31 - V(n), r = 1 << s, p = i[s];
      p === -1 ? ((r & l) === 0 || (r & a) !== 0) && (i[s] = pp(r, t)) : p <= t && (e.expiredLanes |= r), n &= ~r;
    }
    if (t = qe, l = Se, l = Fn(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Yi(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Xi(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && Yi(a), _s(l)) {
        case 2:
        case 8:
          l = Zi;
          break;
        case 32:
          l = xa;
          break;
        case 268435456:
          l = Qi;
          break;
        default:
          l = xa;
      }
      return a = Rh.bind(null, e), l = Vi(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && Yi(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Rh(e, t) {
    if (Fe !== 0 && Fe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (us() && e.callbackNode !== l)
      return null;
    var a = Se;
    return a = Fn(
      e,
      e === qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (zh(e, a, t), Hh(e, Mt()), e.callbackNode != null && e.callbackNode === l ? Rh.bind(null, e) : null);
  }
  function Bh(e, t) {
    if (us()) return null;
    zh(e, t, !0);
  }
  function Ig() {
    c0(function() {
      (Ce & 6) !== 0 ? Vi(
        qi,
        $g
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
  function Fg(e, t, l, a, i) {
    if (t === "submit" && l && l.stateNode === i) {
      var n = Gh(
        (i[Ct] || null).action
      ), s = a.submitter;
      s && (t = (t = s[Ct] || null) ? Gh(t.formAction) : s.getAttribute("formAction"), t !== null && (n = t, s = null));
      var r = new su(
        "action",
        "action",
        null,
        a,
        i
      );
      e.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (sa !== 0) {
                  var p = new FormData(i, s);
                  Do(
                    l,
                    {
                      pending: !0,
                      data: p,
                      method: i.method,
                      action: n
                    },
                    null,
                    p
                  );
                }
              } else
                typeof n == "function" && (r.preventDefault(), p = new FormData(i, s), Do(
                  l,
                  {
                    pending: !0,
                    data: p,
                    method: i.method,
                    action: n
                  },
                  n,
                  p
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
    il(
      Pg,
      "on" + e0
    );
  }
  il(dd, "onAnimationEnd"), il(fd, "onAnimationIteration"), il(hd, "onAnimationStart"), il("dblclick", "onDoubleClick"), il("focusin", "onFocus"), il("focusout", "onBlur"), il(rg, "onTransitionRun"), il(cg, "onTransitionStart"), il(dg, "onTransitionCancel"), il(pd, "onTransitionEnd"), Xa("onMouseEnter", ["mouseout", "mouseover"]), Xa("onMouseLeave", ["mouseout", "mouseover"]), Xa("onPointerEnter", ["pointerout", "pointerover"]), Xa("onPointerLeave", ["pointerout", "pointerover"]), va(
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
  var An = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), t0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(An)
  );
  function Vh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], i = a.event;
      a = a.listeners;
      e: {
        var n = void 0;
        if (t)
          for (var s = a.length - 1; 0 <= s; s--) {
            var r = a[s], p = r.instance, A = r.currentTarget;
            if (r = r.listener, p !== n && i.isPropagationStopped())
              break e;
            n = r, i.currentTarget = A;
            try {
              n(i);
            } catch (O) {
              cu(O);
            }
            i.currentTarget = null, n = p;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (r = a[s], p = r.instance, A = r.currentTarget, r = r.listener, p !== n && i.isPropagationStopped())
              break e;
            n = r, i.currentTarget = A;
            try {
              n(i);
            } catch (O) {
              cu(O);
            }
            i.currentTarget = null, n = p;
          }
      }
    }
  }
  function je(e, t) {
    var l = t[Ec];
    l === void 0 && (l = t[Ec] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Yh(t, e, 2, !1), l.add(a));
  }
  function _r(e, t, l) {
    var a = 0;
    t && (a |= 4), Yh(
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
  function Yh(e, t, l, a) {
    switch (k1(t)) {
      case 2:
        var i = K0;
        break;
      case 8:
        i = J0;
        break;
      default:
        i = Ir;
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
          var r = a.stateNode.containerInfo;
          if (r === i) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var p = s.tag;
              if ((p === 3 || p === 4) && s.stateNode.containerInfo === i)
                return;
              s = s.return;
            }
          for (; r !== null; ) {
            if (s = ya(r), s === null) return;
            if (p = s.tag, p === 5 || p === 6 || p === 26 || p === 27) {
              a = n = s;
              continue e;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    Vc(function() {
      var A = n, O = Us(l), U = [];
      e: {
        var M = gd.get(e);
        if (M !== void 0) {
          var k = su, Z = e;
          switch (e) {
            case "keypress":
              if (nu(l) === 0) break e;
            case "keydown":
            case "keyup":
              k = Bp;
              break;
            case "focusin":
              Z = "focus", k = Ys;
              break;
            case "focusout":
              Z = "blur", k = Ys;
              break;
            case "beforeblur":
            case "afterblur":
              k = Ys;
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
              k = Tp;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              k = Zp;
              break;
            case dd:
            case fd:
            case hd:
              k = _p;
              break;
            case pd:
              k = Xp;
              break;
            case "scroll":
            case "scrollend":
              k = Ep;
              break;
            case "wheel":
              k = Jp;
              break;
            case "copy":
            case "cut":
            case "paste":
              k = Op;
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
              k = Yp;
              break;
            case "toggle":
            case "beforetoggle":
              k = $p;
          }
          var I = (t & 4) !== 0, he = !I && (e === "scroll" || e === "scrollend"), N = I ? M !== null ? M + "Capture" : null : M;
          I = [];
          for (var v = A, _; v !== null; ) {
            var D = v;
            if (_ = D.stateNode, D = D.tag, D !== 5 && D !== 26 && D !== 27 || _ === null || N === null || (D = $i(v, N), D != null && I.push(
              _n(v, D, _)
            )), he) break;
            v = v.return;
          }
          0 < I.length && (M = new k(
            M,
            Z,
            null,
            l,
            O
          ), U.push({ event: M, listeners: I }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (k = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", k && l !== Ds && (Z = l.relatedTarget || l.fromElement) && (ya(Z) || Z[qa]))
            break e;
          (M || k) && (Z = O.window === O ? O : (k = O.ownerDocument) ? k.defaultView || k.parentWindow : window, M ? (k = l.relatedTarget || l.toElement, M = A, k = k ? ya(k) : null, k !== null && (he = g(k), I = k.tag, k !== he || I !== 5 && I !== 27 && I !== 6) && (k = null)) : (M = null, k = A), M !== k && (I = Zc, D = "onMouseLeave", N = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (I = Xc, D = "onPointerLeave", N = "onPointerEnter", v = "pointer"), he = M == null ? Z : Wi(M), _ = k == null ? Z : Wi(k), Z = new I(
            D,
            v + "leave",
            M,
            l,
            O
          ), Z.target = he, Z.relatedTarget = _, D = null, ya(O) === A && (I = new I(
            N,
            v + "enter",
            k,
            l,
            O
          ), I.target = _, I.relatedTarget = he, D = I), he = D, I = M && k ? Te(
            M,
            k,
            l0
          ) : null, M !== null && qh(
            U,
            Z,
            M,
            I,
            !1
          ), k !== null && he !== null && qh(
            U,
            he,
            k,
            I,
            !0
          )));
        }
        e: {
          if (M = A ? Wi(A) : window, k = M.nodeName && M.nodeName.toLowerCase(), k === "select" || k === "input" && M.type === "file")
            var $ = ed;
          else if (Fc(M))
            if (td)
              $ = ug;
            else {
              $ = ig;
              var ze = ag;
            }
          else
            k = M.nodeName, !k || k.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? A && Ls(A.elementType) && ($ = ed) : $ = ng;
          if ($ && ($ = $(e, A))) {
            Pc(
              U,
              $,
              l,
              O
            );
            break e;
          }
          ze && ze(e, M, A);
        }
        switch (ze = A ? Wi(A) : window, e) {
          case "focusin":
            (Fc(ze) || ze.contentEditable === "true") && (Fa = ze, Ws = A, nn = null);
            break;
          case "focusout":
            nn = Ws = Fa = null;
            break;
          case "mousedown":
            $s = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            $s = !1, rd(U, l, O);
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
          Ia ? $c(e, l) && (se = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (se = "onCompositionStart");
        se && (Kc && l.locale !== "ko" && (Ia || se !== "onCompositionStart" ? se === "onCompositionEnd" && Ia && (le = Yc()) : (Yl = O, Bs = "value" in Yl ? Yl.value : Yl.textContent, Ia = !0)), ze = rs(A, se), 0 < ze.length && (se = new Qc(
          se,
          e,
          null,
          l,
          O
        ), U.push({ event: se, listeners: ze }), le ? se.data = le : (le = Ic(l), le !== null && (se.data = le)))), (le = Fp ? Pp(e, l) : eg(e, l)) && (se = rs(A, "onBeforeInput"), 0 < se.length && (ze = new Qc(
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
          A,
          l,
          O
        );
      }
      Vh(U, t);
    });
  }
  function _n(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function rs(e, t) {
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
  function qh(e, t, l, a, i) {
    for (var n = t._reactName, s = []; l !== null && l !== a; ) {
      var r = l, p = r.alternate, A = r.stateNode;
      if (r = r.tag, p !== null && p === a) break;
      r !== 5 && r !== 26 && r !== 27 || A === null || (p = A, i ? (A = $i(l, n), A != null && s.unshift(
        _n(l, A, p)
      )) : i || (A = $i(l, n), A != null && s.push(
        _n(l, A, p)
      ))), l = l.return;
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var a0 = /\r\n?/g, i0 = /\u0000|\uFFFD/g;
  function Zh(e) {
    return (typeof e == "string" ? e : "" + e).replace(a0, `
`).replace(i0, "");
  }
  function Qh(e, t) {
    return t = Zh(t), Zh(e) === t;
  }
  function Re(e, t, l, a, i, n) {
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
        Bc(e, a, n);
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
          typeof n == "function" && (l === "formAction" ? (t !== "input" && Re(e, t, "name", i.name, i, null), Re(
            e,
            t,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Re(
            e,
            t,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Re(
            e,
            t,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Re(e, t, "encType", i.encType, i, null), Re(e, t, "method", i.method, i, null), Re(e, t, "target", i.target, i, null)));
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
            if (i.children != null) throw Error(c(60));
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
          l = zp.get(l) || l, tu(e, l, a);
        else return;
    }
    _e = !0;
  }
  function Cr(e, t, l, a, i, n) {
    switch (l) {
      case "style":
        Bc(e, a, n);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (l = a.__html, l != null) {
            if (i.children != null) throw Error(c(60));
            (n != null ? n.__html : void 0) !== l && (e.innerHTML = l);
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
            if (l[0] === "o" && l[1] === "n" && (i = l.endsWith("Capture"), n = l.slice(2, i ? l.length - 7 : void 0), t = e[Ct] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(n, t, i), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(n, a, i);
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
                  throw Error(c(137, t));
                default:
                  Re(e, t, n, s, l, null);
              }
          }
        i && Re(e, t, "srcSet", l.srcSet, l, null), a && Re(e, t, "src", l.src, l, null);
        return;
      case "input":
        je("invalid", e);
        var r = n = s = i = null, p = null, A = null;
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
                  p = O;
                  break;
                case "defaultChecked":
                  A = O;
                  break;
                case "value":
                  n = O;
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
          n,
          r,
          p,
          A,
          s,
          i,
          !1
        );
        return;
      case "select":
        je("invalid", e), a = s = n = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (r = l[i], r != null))
            switch (i) {
              case "value":
                n = r;
                break;
              case "defaultValue":
                s = r;
                break;
              case "multiple":
                a = r;
              default:
                Re(e, t, i, r, l, null);
            }
        t = n, l = s, e.multiple = !!a, t != null ? Ka(e, !!a, t, !1) : l != null && Ka(e, !!a, l, !0);
        return;
      case "textarea":
        je("invalid", e), n = i = a = null;
        for (s in l)
          if (l.hasOwnProperty(s) && (r = l[s], r != null))
            switch (s) {
              case "value":
                a = r;
                break;
              case "defaultValue":
                i = r;
                break;
              case "children":
                n = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(c(91));
                break;
              default:
                Re(e, t, s, r, l, null);
            }
        Hc(e, a, i, n);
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
        for (a = 0; a < An.length; a++)
          je(An[a], e);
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
        for (A in l)
          if (l.hasOwnProperty(A) && (a = l[A], a != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Re(e, t, A, a, l, null);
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
        var i = null, n = null, s = null, r = null, p = null, A = null, O = null;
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
                k !== U && (_e = !0), n = k;
                break;
              case "name":
                k !== U && (_e = !0), i = k;
                break;
              case "checked":
                k !== U && (_e = !0), A = k;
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
          A,
          O,
          n,
          i
        );
        return;
      case "select":
        k = s = r = M = null;
        for (n in l)
          if (p = l[n], l.hasOwnProperty(n) && p != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                k = p;
              default:
                a.hasOwnProperty(n) || Re(
                  e,
                  t,
                  n,
                  null,
                  a,
                  p
                );
            }
        for (i in a)
          if (n = a[i], p = l[i], a.hasOwnProperty(i) && (n != null || p != null))
            switch (i) {
              case "value":
                n !== p && (_e = !0), M = n;
                break;
              case "defaultValue":
                n !== p && (_e = !0), r = n;
                break;
              case "multiple":
                n !== p && (_e = !0), s = n;
              default:
                n !== p && Re(
                  e,
                  t,
                  i,
                  n,
                  a,
                  p
                );
            }
        t = r, l = s, a = k, M != null ? Ka(e, !!l, M, !1) : !!a != !!l && (t != null ? Ka(e, !!l, t, !0) : Ka(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        k = M = null;
        for (r in l)
          if (i = l[r], l.hasOwnProperty(r) && i != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Re(e, t, r, null, a, i);
            }
        for (s in a)
          if (i = a[s], n = l[s], a.hasOwnProperty(s) && (i != null || n != null))
            switch (s) {
              case "value":
                i !== n && (_e = !0), M = i;
                break;
              case "defaultValue":
                i !== n && (_e = !0), k = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(c(91));
                break;
              default:
                i !== n && Re(e, t, s, i, a, n);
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
        for (var I in l)
          M = l[I], l.hasOwnProperty(I) && M != null && !a.hasOwnProperty(I) && Re(e, t, I, null, a, M);
        for (A in a)
          if (M = a[A], k = l[A], a.hasOwnProperty(A) && M !== k && (M != null || k != null))
            switch (A) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(c(137, t));
                break;
              default:
                Re(
                  e,
                  t,
                  A,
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
    for (var N in l)
      M = l[N], l.hasOwnProperty(N) && M != null && !a.hasOwnProperty(N) && Re(e, t, N, null, a, M);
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
        var i = l[a], n = i.transferSize, s = i.initiatorType, r = i.duration;
        if (n && r && Xh(s)) {
          for (s = 0, r = i.responseEnd, a += 1; a < l.length; a++) {
            var p = l[a], A = p.startTime;
            if (A > r) break;
            var O = p.transferSize, U = p.initiatorType;
            O && Xh(U) && (p = p.responseEnd, s += O * (p < r ? 1 : (r - A) / (p - A)));
          }
          if (--a, t += 8 * (n + s) / (i.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Lr = null, Dr = null;
  function kn(e) {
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
    return l = kn(
      l
    ).createElement(e), l[bt] = a, l[Ct] = t, zt(l, e, t), ht(l), l;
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
  function oa(e) {
    return e === "head";
  }
  function Fh(e, t) {
    var l = t, a = 0;
    do {
      var i = l.nextSibling;
      if (e.removeChild(l), i && i.nodeType === 8)
        if (l = i.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(i), ki(t);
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
            var s = n.nextSibling, r = n.nodeName;
            n[Ji] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && n.rel.toLowerCase() === "stylesheet" || l.removeChild(n), n = s;
          }
        } else
          l === "body" && Xr(e.ownerDocument.body);
      l = i;
    } while (l);
    ki(t);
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
        for (var i = a = 0; i < t.length; i++) {
          var n = t[i];
          0 < n.width && 0 < n.height && a++;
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
  function g0(e, t, l, a, i, n, s, r, p) {
    var A = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var O = A.startViewTransition({
        update: function() {
          var M = A.defaultView, k = M.navigation && M.navigation.transition, Z = A.fonts.status;
          a();
          var I = [];
          if (Z === "loaded" && (h0(A), A.fonts.status === "loading" && I.push(A.fonts.ready)), Z = I.length, e !== null)
            for (var he = e.suspenseyImages, N = 0, v = 0; v < he.length; v++) {
              var _ = he[v];
              if (!_.complete) {
                var D = _.getBoundingClientRect();
                if (0 < D.bottom && 0 < D.right && D.top < M.innerHeight && D.left < M.innerWidth) {
                  if (N += S1(_), N > fs) {
                    I.length = Z;
                    break;
                  }
                  _ = new Promise(
                    p0.bind(_)
                  ), I.push(_);
                }
              }
            }
          if (0 < I.length)
            return M = Promise.race([
              Promise.all(I),
              new Promise(function($) {
                return setTimeout($, 500);
              })
            ]).then(i, i), (k ? Promise.allSettled([k.finished, M]) : M).then(n, n);
          if (i(), k)
            return k.finished.then(
              n,
              n
            );
          n();
        },
        types: l
      });
      A.__reactViewTransition = O;
      var U = [];
      return O.ready.then(
        function() {
          for (var M = A.documentElement.getAnimations({
            subtree: !0
          }), k = 0; k < M.length; k++) {
            var Z = M[k], I = Z.effect, he = I.pseudoElement;
            if (he != null && he.startsWith("::view-transition")) {
              U.push(Z), Z = I.getKeyframes();
              for (var N = he = void 0, v = !0, _ = 0; _ < Z.length; _++) {
                var D = Z[_], $ = D.width;
                if (he === void 0) he = $;
                else if (he !== $) {
                  v = !1;
                  break;
                }
                if ($ = D.height, N === void 0) N = $;
                else if (N !== $) {
                  v = !1;
                  break;
                }
                delete D.width, delete D.height, D.transform === "none" && delete D.transform;
              }
              v && he !== void 0 && N !== void 0 && (I.setKeyframes(Z), v = getComputedStyle(
                I.target,
                I.pseudoElement
              ), v.width !== he || v.height !== N) && (v = Z[0], v.width = he, v.height = N, v = Z[Z.length - 1], v.width = he, v.height = N, I.setKeyframes(Z));
            }
          }
          s();
        },
        function(M) {
          A.__reactViewTransition === O && (A.__reactViewTransition = null);
          try {
            if (typeof M == "object" && M !== null)
              switch (M.name) {
                case "InvalidStateError":
                  (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null);
              }
            M !== null && p(M);
          } finally {
            a(), i(), s();
          }
        }
      ), O.finished.finally(function() {
        for (var M = 0; M < U.length; M++)
          U[M].cancel();
        A.__reactViewTransition === O && (A.__reactViewTransition = null), r();
      }), O;
    } catch {
      return a(), i(), s(), null;
    }
  }
  function Ga(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ga.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : ue({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ga.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], i = 0; i < l.length; i++) {
      var n = l[i].effect;
      n !== null && n.target === e && n.pseudoElement === t && a.push(l[i]);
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
  function Xt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Xt.prototype.addEventListener = function(e, t, l) {
    var a = null, i = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var n = this._eventListeners;
      if (i1(n, e, t, l) === -1) {
        var s = this, r = t;
        l != null && typeof l != "boolean" && l.once === !0 && (r = function(p) {
          s.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, p) : t.handleEvent(p);
        }), a !== null && (i = s.removeEventListener.bind(
          s,
          e,
          t,
          l
        ), a.addEventListener("abort", i, { once: !0 }), i = a.removeEventListener.bind(a, "abort", i)), a = Ei(l), n.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: r,
          cleanup: i
        }), E(
          this._fragmentFiber.child,
          !1,
          m0,
          e,
          r,
          a
        );
      }
      this._eventListeners = n;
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
    if (a !== null && (t = i1(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var i = a[t];
      l = i.attachedListener;
      var n = i.cleanup;
      i = Ei(i.optionsOrUseCapture), E(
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
    return F(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function Ei(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function a1(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function i1(e, t, l, a) {
    if (e.length === 0) return -1;
    a = a1(a);
    for (var i = 0; i < e.length; i++) {
      var n = e[i];
      if (n.type === t && n.listener === l && a1(n.optionsOrUseCapture) === a)
        return i;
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
        for (var i = 0; i < l.length; i++) {
          var n = l[i];
          a.addEventListener(
            n.type,
            n.attachedListener,
            Ei(n.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (i = 0; i < l.length; i++)
          n = l[i], a.removeEventListener(
            n.type,
            n.attachedListener,
            Ei(n.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Xt.prototype.focus = function(e) {
    E(
      this._fragmentFiber.child,
      !0,
      n1,
      e,
      void 0,
      void 0
    );
  };
  function n1(e, t) {
    return e.tag === 6 ? !1 : (e = F(e), A0(e, t));
  }
  Xt.prototype.focusLast = function(e) {
    var t = [];
    E(
      this._fragmentFiber.child,
      !0,
      Gr,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !n1(t[l], e); l--) ;
  };
  function Gr(e, t) {
    return t.push(e), !1;
  }
  Xt.prototype.blur = function() {
    var e = L(
      this._fragmentFiber
    );
    e !== null && (e = F(e), e = kn(e).activeElement, e !== null && E(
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
    return e.tag === 6 || (e = F(e), t.observe(e)), !1;
  }
  Xt.prototype.unobserveUsing = function(e) {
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
  var rl = [], Vr = !1;
  function j0(e, t, l) {
    rl.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Vr || (Vr = !0, _0(function() {
      Vr = !1;
      var a = rl;
      rl = [];
      for (var i = 0; i < a.length; i++) {
        var n = a[i];
        n.observer.unobserve(n.instance);
      }
    }));
  }
  Xt.prototype.getClientRects = function() {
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
    E(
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
      var i = a = l.compareDocumentPosition(e);
      return l === e ? i = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = pe(t)[1], l === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = F(l).compareDocumentPosition(
        e
      ), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = F(l[0]), i = F(l[l.length - 1]);
    var n = K(this._fragmentFiber) ? t.parentElement : a;
    if (n == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, n = n.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = t.compareDocumentPosition(e), r = i.compareDocumentPosition(e), p = s & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = a && n && s & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || n && i === e || p || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !n && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || z0(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function z0(e, t, l, a, i) {
    var n = ya(i);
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
        for (n = t, t = L(t); n !== null; ) {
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
    ), t === null ? t = !1 : (E(
      t,
      !0,
      Oe,
      n,
      l
    ), n = ce, ce = null, t = n !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!n) && !(t = n === a) && (t = Te(
      a,
      n,
      Xe
    ), t === null ? t = !1 : (E(
      t,
      !0,
      Ge,
      n,
      a
    ), n = ce, be = ce = null, t = n !== null)), t) : !1;
  }
  function u1(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Xt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(c(566));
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
      if (a = l ? a[1] || a[0] || L(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = F(a), u1(e, l);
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
      var i = t[a];
      i.tag === 6 ? (i = F(i), u1(i, l)) : F(i).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function w0(e, t) {
    return e = F(e), s1(e, t), !1;
  }
  function s1(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function o1(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var i = l[a];
        e.addEventListener(
          i.type,
          i.attachedListener,
          Ei(i.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(n) {
      for (var s = 0, r = 0; r < rl.length; r++) {
        var p = rl[r];
        (p.fragmentInstance !== t || p.observer !== n || p.instance !== e) && (rl[s++] = p);
      }
      rl.length = s, n.observe(e);
    }), s1(e, t));
  }
  function E0(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var i = l[a];
        e.removeEventListener(
          i.type,
          i.attachedListener,
          Ei(i.optionsOrUseCapture)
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
      var i = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Ji])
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
  function _0(e) {
    Ih(function() {
      Ih(function(t) {
        return e(t);
      });
    });
  }
  function f1(e, t, l) {
    switch (t = kn(l), e) {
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
  function h1(e, t, l) {
    for (var a in l) {
      var i = l[a];
      l.hasOwnProperty(a) && i != null && Re(e, t, a, null, n0, i);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === hl && (e.onclick = null), eu(e);
  }
  function Xr(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    eu(e);
  }
  var al = /* @__PURE__ */ new Map(), p1 = /* @__PURE__ */ new Set();
  function On(e) {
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
  var Mi = typeof document > "u" ? null : document;
  function g1(e, t, l) {
    var a = Mi;
    if (a && typeof t == "string" && t) {
      var i = Wt(t);
      i = 'link[rel="' + e + '"][href="' + i + '"]', typeof l == "string" && (i += '[crossorigin="' + l + '"]'), p1.has(i) || (p1.add(i), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(i) === null && (t = a.createElement("link"), zt(t, "link", e), ht(t), a.head.appendChild(t)));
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
    var a = Mi;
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
          n = Ti(e);
          break;
        case "script":
          n = Ni(e);
      }
      if (!(al.has(n) || (e = ue(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), al.set(n, e), a.querySelector(i) !== null || t === "style" && a.querySelector(Cn(n)) || t === "script" && a.querySelector(Ln(n))))) {
        var s = a.createElement("link");
        zt(s, "link", e), t === "style" && (s[Pn] = !0, s.onload = s.onerror = function() {
          Tc(s);
        }), ht(s), a.head.appendChild(s);
      }
    }
  }
  function U0(e, t) {
    Gl.m(e, t);
    var l = Mi;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", i = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', n = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = Ni(e);
      }
      if (!al.has(n) && (e = ue({ rel: "modulepreload", href: e }, t), al.set(n, e), l.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ln(n)))
              return;
        }
        a = l.createElement("link"), zt(a, "link", e), ht(a), l.head.appendChild(a);
      }
    }
  }
  function H0(e, t, l) {
    Gl.S(e, t, l);
    var a = Mi;
    if (a && e) {
      var i = Qa(a).hoistableStyles, n = Ti(e);
      t = t || "default";
      var s = i.get(n);
      if (!s) {
        var r = { loading: 0, preload: null };
        if (s = a.querySelector(
          Cn(n)
        ))
          r.loading = 5;
        else {
          e = ue(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = al.get(n)) && Kr(e, l);
          var p = s = a.createElement("link");
          ht(p), zt(p, "link", e), p._p = new Promise(function(A, O) {
            p.onload = A, p.onerror = O;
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
        }, i.set(n, s);
      }
    }
  }
  function R0(e, t) {
    Gl.X(e, t);
    var l = Mi;
    if (l && e) {
      var a = Qa(l).hoistableScripts, i = Ni(e), n = a.get(i);
      n || (n = l.querySelector(Ln(i)), n || (e = ue({ src: e, async: !0 }, t), (t = al.get(i)) && Jr(e, t), n = l.createElement("script"), ht(n), zt(n, "link", e), l.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(i, n));
    }
  }
  function B0(e, t) {
    Gl.M(e, t);
    var l = Mi;
    if (l && e) {
      var a = Qa(l).hoistableScripts, i = Ni(e), n = a.get(i);
      n || (n = l.querySelector(Ln(i)), n || (e = ue({ src: e, async: !0, type: "module" }, t), (t = al.get(i)) && Jr(e, t), n = l.createElement("script"), ht(n), zt(n, "link", e), l.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(i, n));
    }
  }
  function m1(e, t, l, a) {
    var i = (i = dt.current) ? On(i) : null;
    if (!i) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Ti(l.href), t = Qa(
          i
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Ti(l.href);
          var n = Qa(
            i
          ).hoistableStyles, s = n.get(e);
          if (s || (i = i.ownerDocument || i, s = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(e, s), (n = i.querySelector(
            Cn(e)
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
            throw Error(c(528, ""));
          return s;
        }
        if (t && a !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Ni(l), t = Qa(
          i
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
  function Ti(e) {
    return 'href="' + Wt(e) + '"';
  }
  function Cn(e) {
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
      if (t[Pn] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Pn] = !0, t.onload = t.onerror = Tc.bind(null, t), zt(t, "link", l), ht(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Ni(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function Ln(e) {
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
            return t.instance = a, ht(a), a;
          var i = ue({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ht(a), zt(a, "style", i), cs(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          i = Ti(l.href);
          var n = e.querySelector(
            Cn(i)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, ht(n), n;
          a = x1(l), (i = al.get(i)) && Kr(a, i), n = (e.ownerDocument || e).createElement("link"), ht(n);
          var s = n;
          return s._p = new Promise(function(r, p) {
            s.onload = r, s.onerror = p;
          }), zt(n, "link", a), t.state.loading |= 4, cs(n, l.precedence, e), t.instance = n;
        case "script":
          return n = Ni(l.src), (i = e.querySelector(
            Ln(n)
          )) ? (t.instance = i, ht(i), i) : (a = l, (i = al.get(n)) && (a = ue({}, l), Jr(a, i)), e = e.ownerDocument || e, i = e.createElement("script"), ht(i), zt(i, "link", a), e.head.appendChild(i), t.instance = i);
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
    ), i = a.length ? a[a.length - 1] : null, n = i, s = 0; s < a.length; s++) {
      var r = a[s];
      if (r.dataset.precedence === t) n = r;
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
  var ds = null;
  function y1(e, t, l) {
    if (ds === null) {
      var a = /* @__PURE__ */ new Map(), i = ds = /* @__PURE__ */ new Map();
      i.set(l, a);
    } else
      i = ds, a = i.get(l), a || (a = /* @__PURE__ */ new Map(), i.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), i = 0; i < l.length; i++) {
      var n = l[i];
      if (!(n[Ji] || n[bt] || e === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = n.getAttribute(t) || "";
        s = e + s;
        var r = a.get(s);
        r ? r.push(n) : a.set(s, [n]);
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
        var i = Ti(a.href), n = t.querySelector(
          Cn(i)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Dn.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = n, ht(n);
          return;
        }
        n = t.ownerDocument || t, a = x1(a), (i = al.get(i)) && Kr(a, i), n = n.createElement("link"), ht(n);
        var s = n;
        s._p = new Promise(function(r, p) {
          s.onload = r, s.onerror = p;
        }), zt(n, "link", a), l.instance = n;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Dn.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var fs = 0;
  function q0(e, t) {
    return e.stylesheets && e.count === 0 && ps(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && ps(e, e.stylesheets), e.unsuspend) {
          var n = e.unsuspend;
          e.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < e.imgBytes && fs === 0 && (fs = 62500 * s0());
      var i = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ps(e, e.stylesheets), e.unsuspend)) {
            var n = e.unsuspend;
            e.unsuspend = null, n();
          }
        },
        (e.imgBytes > fs ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(i);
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
  function Dn() {
    this.count--, w1(this);
  }
  function Z0() {
    this.imgCount--, w1(this);
  }
  var hs = null;
  function ps(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, hs = /* @__PURE__ */ new Map(), t.forEach(Q0, e), hs = null, Dn.call(e));
  }
  function Q0(e, t) {
    if (!(t.state.loading & 4)) {
      var l = hs.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), hs.set(e, l);
        for (var i = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < i.length; n++) {
          var s = i[n];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      i = t.instance, s = i.getAttribute("data-precedence"), n = l.get(s) || a, n === a && l.set(null, i), l.set(s, i), this.count++, a = Dn.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), n ? n.parentNode.insertBefore(i, n.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ai = {
    $$typeof: Ye,
    Provider: null,
    Consumer: null,
    _currentValue: S,
    _currentValue2: S,
    _threadCount: 0
  };
  function X0(e, t, l, a, i, n, s, r, p) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ns(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ns(0), this.hiddenUpdates = Ns(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = n, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function E1(e, t, l, a, i, n, s, r, p, A, O, U) {
    return e = new X0(
      e,
      t,
      l,
      s,
      p,
      A,
      O,
      U,
      r
    ), t = 1, n === !0 && (t |= 24), n = Lt(3, null, null, t), e.current = n, n.stateNode = e, t = ro(), t.refCount++, e.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, po(n), e;
  }
  function M1(e) {
    return e ? (e = ti, e) : ti;
  }
  function T1(e, t, l, a, i, n) {
    i = M1(i), a.context === null ? a.context = i : a.pendingContext = i, a = $l(t), a.payload = { element: l }, n = n === void 0 ? null : n, n !== null && (a.callback = n), l = Il(e, a, t), l !== null && (Rt(l, e, t), fn(l, e, t));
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
      t !== null && Rt(t, e, 67108864), $r(e, 67108864);
    }
  }
  function _1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qt();
      t = As(t);
      var l = za(e, t);
      l !== null && Rt(l, e, t), $r(e, t);
    }
  }
  var _i = !0;
  function K0(e, t, l, a) {
    var i = X.T;
    X.T = null;
    var n = j.p;
    try {
      j.p = 2, Ir(e, t, l, a);
    } finally {
      j.p = n, X.T = i;
    }
  }
  function J0(e, t, l, a) {
    var i = X.T;
    X.T = null;
    var n = j.p;
    try {
      j.p = 8, Ir(e, t, l, a);
    } finally {
      j.p = n, X.T = i;
    }
  }
  function Ir(e, t, l, a) {
    if (_i) {
      var i = Fr(a);
      if (i === null)
        Or(
          e,
          t,
          a,
          gs,
          l
        ), O1(e, a);
      else if ($0(
        i,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (O1(e, a), t & 4 && -1 < W0.indexOf(e)) {
        for (; i !== null; ) {
          var n = Za(i);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var s = ba(n.pendingLanes);
                  if (s !== 0) {
                    var r = n;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; s; ) {
                      var p = 1 << 31 - V(s);
                      r.entanglements[1] |= p, s &= ~p;
                    }
                    zl(n), (Ce & 6) === 0 && (es = Mt() + 500, Nn(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = za(n, 2), r !== null && Rt(r, n, 2), as(), $r(n, 2);
            }
          if (n = Fr(a), n === null && Or(
            e,
            t,
            a,
            gs,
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
  function k1(e) {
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
          case Zi:
            return 8;
          case xa:
          case Kn:
            return 32;
          case Qi:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ec = !1, ra = null, ca = null, da = null, Un = /* @__PURE__ */ new Map(), Hn = /* @__PURE__ */ new Map(), fa = [], W0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function O1(e, t) {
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
        Un.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Hn.delete(t.pointerId);
    }
  }
  function Rn(e, t, l, a, i, n) {
    return e === null || e.nativeEvent !== n ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [i]
    }, t !== null && (t = Za(t), t !== null && A1(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function $0(e, t, l, a, i) {
    switch (t) {
      case "focusin":
        return ra = Rn(
          ra,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "dragenter":
        return ca = Rn(
          ca,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "mouseover":
        return da = Rn(
          da,
          e,
          t,
          l,
          a,
          i
        ), !0;
      case "pointerover":
        var n = i.pointerId;
        return Un.set(
          n,
          Rn(
            Un.get(n) || null,
            e,
            t,
            l,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return n = i.pointerId, Hn.set(
          n,
          Rn(
            Hn.get(n) || null,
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
  function C1(e) {
    var t = ya(e.target);
    if (t !== null) {
      var l = g(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = b(l), t !== null) {
            e.blockedOn = t, wc(e.priority, function() {
              _1(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = x(l), t !== null) {
            e.blockedOn = t, wc(e.priority, function() {
              _1(l);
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
        return t = Za(l), t !== null && A1(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function L1(e, t, l) {
    ms(e) && l.delete(t);
  }
  function I0() {
    ec = !1, ra !== null && ms(ra) && (ra = null), ca !== null && ms(ca) && (ca = null), da !== null && ms(da) && (da = null), Un.forEach(L1), Hn.forEach(L1);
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
          var l = e[t], a = e[t + 1], i = e[t + 2];
          if (typeof a != "function") {
            if (Pr(a || l) === null)
              continue;
            break;
          }
          var n = Za(l);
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
  function ki(e) {
    function t(p) {
      return xs(p, e);
    }
    ra !== null && xs(ra, e), ca !== null && xs(ca, e), da !== null && xs(da, e), Un.forEach(t), Hn.forEach(t);
    for (var l = 0; l < fa.length; l++) {
      var a = fa[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < fa.length && (l = fa[0], l.blockedOn === null); )
      C1(l), l.blockedOn === null && fa.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var i = l[a], n = l[a + 1], s = i[Ct] || null;
        if (typeof n == "function")
          s || D1(l);
        else if (s) {
          var r = null;
          if (n && n.hasAttribute("formAction")) {
            if (i = n, s = n[Ct] || null)
              r = s.formAction;
            else if (Pr(i) !== null) continue;
          } else r = s.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), D1(l);
        }
      }
  }
  function U1() {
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
  ys.prototype.render = tc.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var l = t.current, a = Qt();
    T1(l, a, e, t, null, null);
  }, ys.prototype.unmount = tc.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      T1(e.current, 2, null, e, null, null), as(), t[qa] = null;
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
      fa.splice(l, 0, e), l === 0 && C1(e);
    }
  };
  var H1 = h.version;
  if (H1 !== "19.3.1")
    throw Error(
      c(
        527,
        H1,
        "19.3.1"
      )
    );
  j.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = B(t), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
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
  return Gn.createRoot = function(e, t) {
    if (!f(e)) throw Error(c(299));
    var l = !1, a = "", i = Mf, n = Tf, s = Nf;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = E1(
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
      U1
    ), e[qa] = t.current, kr(e), new tc(t);
  }, Gn.hydrateRoot = function(e, t, l) {
    if (!f(e)) throw Error(c(299));
    var a = !1, i = "", n = Mf, s = Tf, r = Nf, p = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (i = l.identifierPrefix), l.onUncaughtError !== void 0 && (n = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (p = l.formState)), t = E1(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      i,
      p,
      n,
      s,
      r,
      U1
    ), t.context = M1(null), l = t.current, a = Qt(), a = As(a), i = $l(a), i.callback = null, Il(l, i, a), l = a, t.current.lanes = l, Ki(t, l), zl(t), e[qa] = t.current, kr(e), new ys(t);
  }, Gn.version = "19.3.1", Gn;
}
var K1;
function dm() {
  if (K1) return ic.exports;
  K1 = 1;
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
const hm = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ap = (...o) => o.filter((h, y, c) => !!h && h.trim() !== "" && c.indexOf(h) === y).join(" ").trim();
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
    strokeWidth: y = 2,
    absoluteStrokeWidth: c,
    className: f = "",
    children: g,
    iconNode: b,
    ...x
  }, w) => ke.createElement(
    "svg",
    {
      ref: w,
      ...pm,
      width: h,
      height: h,
      stroke: o,
      strokeWidth: c ? Number(y) * 24 / Number(h) : y,
      className: ap("lucide", f),
      ...x
    },
    [
      ...b.map(([B, C]) => ke.createElement(B, C)),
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
  const y = ke.forwardRef(
    ({ className: c, ...f }, g) => ke.createElement(gm, {
      ref: g,
      iconNode: h,
      className: ap(`lucide-${hm(o)}`, c),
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
const ip = Nt("Clock3", [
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
const np = Nt("Thermometer", [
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
  const y = (c = o == null ? void 0 : o.states) == null ? void 0 : c[h];
  return !y || ["unavailable", "unknown"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
};
function Tm({ data: o, unit: h }) {
  const y = o.map((C) => ({ t: Date.parse(C.last_changed || C.last_updated || ""), v: Number(C.state) })).filter((C) => Number.isFinite(C.t) && Number.isFinite(C.v));
  if (y.length < 2) return /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let c = Math.min(...y.map((C) => C.v)), f = Math.max(...y.map((C) => C.v));
  c === f && (c -= 1, f += 1);
  const g = y[0].t, b = y[y.length - 1].t, x = (C) => 34 + (C - g) / Math.max(1, b - g) * 462, w = (C) => 162 - (C - c) / (f - c) * 139, B = y.map((C) => `${x(C.t)},${w(C.v)}`).join(" ");
  return /* @__PURE__ */ u.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ u.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((C) => /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("line", { x1: "34", y1: 23 + C * 46.3, x2: "496", y2: 23 + C * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ u.jsx("text", { x: "29", y: 27 + C * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (f - (f - c) * C / 3).toFixed(1) })
    ] }, C)),
    /* @__PURE__ */ u.jsx("polygon", { points: `34,162 ${B} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ u.jsx("polyline", { points: B, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(g).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(b).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: h })
  ] }) });
}
function Nm({ sensor: o, hass: h, onClose: y }) {
  var K, pe, me, F;
  const [c, f] = Le.useState(24), [g, b] = Le.useState([]), [x, w] = Le.useState(!1), [B, C] = Le.useState(""), E = (K = h == null ? void 0 : h.states) == null ? void 0 : K[o.entityId], L = ((pe = E == null ? void 0 : E.attributes) == null ? void 0 : pe.unit_of_measurement) || "";
  return Le.useEffect(() => {
    let ce = !1;
    return (async () => {
      if (b([]), C(""), !o.entityId) {
        C("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(h != null && h.callApi)) {
        C("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      w(!0);
      try {
        const Oe = /* @__PURE__ */ new Date(), Ge = new Date(Oe.getTime() - c * 36e5), Xe = "history/period/" + encodeURIComponent(Ge.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o.entityId) + "&end_time=" + encodeURIComponent(Oe.toISOString()) + "&minimal_response&no_attributes", Te = await h.callApi("GET", Xe);
        ce || b(Array.isArray(Te == null ? void 0 : Te[0]) ? Te[0] : []);
      } catch (Oe) {
        ce || C("Historie konnte nicht geladen werden: " + (Oe instanceof Error ? Oe.message : "HA Recorder prüfen"));
      } finally {
        ce || w(!1);
      }
    })(), () => {
      ce = !0;
    };
  }, [o.entityId, c, h == null ? void 0 : h.callApi]), /* @__PURE__ */ u.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (ce) => {
    ce.target === ce.currentTarget && y();
  }, children: /* @__PURE__ */ u.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + o.label, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ u.jsx("h3", { children: o.label || ((me = E == null ? void 0 : E.attributes) == null ? void 0 : me.friendly_name) || o.entityId || "Sensor" })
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
        ((F = E == null ? void 0 : E.attributes) == null ? void 0 : F.friendly_name) || o.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(ip, { size: 14 }),
        " ",
        E != null && E.last_changed ? new Date(E.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        /* @__PURE__ */ u.jsx(Mm, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ u.jsx("div", { children: [6, 24, 168].map((ce) => /* @__PURE__ */ u.jsx("button", { type: "button", className: c === ce ? "active" : "", onClick: () => f(ce), children: ce === 168 ? "7 Tage" : ce + " h" }, ce)) })
    ] }),
    x ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : B ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: B }) : /* @__PURE__ */ u.jsx(Tm, { data: g, unit: L }),
    /* @__PURE__ */ u.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const pa = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, Ci = (o, h, y) => o + (h - o) * y, js = (o, h) => {
  const y = { x: Ci(pa.tl.x, pa.tr.x, o), y: Ci(pa.tl.y, pa.tr.y, o) }, c = { x: Ci(pa.bl.x, pa.br.x, o), y: Ci(pa.bl.y, pa.br.y, o) };
  return { x: Ci(y.x, c.x, h), y: Ci(y.y, c.y, h) };
}, W1 = (o) => o.map((h) => h.x.toFixed(2) + "," + h.y.toFixed(2)).join(" "), $1 = (o) => Math.max(0, Math.min(1, o));
function cl({ x: o, y: h, w: y = 20, h: c = 28, side: f = !1, lit: g = !0 }) {
  const b = f ? [[o, h], [o + y, h - 8], [o + y, h + c - 8], [o, h + c]] : [[o, h], [o + y, h + 5], [o + y, h + c + 5], [o, h + c]];
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("polygon", { points: b.map((x) => x.join(",")).join(" "), fill: g ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("polygon", { points: b.map((x) => x.join(",")).join(" "), fill: "#f3bd75", opacity: g ? ".15" : "0" }),
    f ? /* @__PURE__ */ u.jsx("path", { d: `M${o + y / 2} ${h - 4}v${c}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ u.jsx("path", { d: `M${o + y / 2} ${h + 2}v${c}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: f ? `M${o + 2} ${h + c - 2}l${y - 4} -7` : `M${o + 2} ${h + c - 2}l${y - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function Am({ a: o }) {
  const h = o.cols || 4, y = o.rows || 2, c = $1(o.x / 100) * 0.7 + 0.08, f = $1(o.y / 100) * 0.55 + 0.09, g = Math.min(h * 0.044, 0.96 - c), b = Math.min(y * 0.1, 0.97 - f), x = (B, C, E, L) => [js(B, C), js(B + E, C), js(B + E, C + L), js(B, C + L)], w = x(c, f, g, b);
  return /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("polygon", { points: W1(w), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: h * y }, (B, C) => {
      const E = C % h, L = Math.floor(C / h), K = x(c + E * g / h, f + L * b / y, g / h, b / y);
      return /* @__PURE__ */ u.jsx("polygon", { points: W1(K), fill: (L + E) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, C);
    }),
    /* @__PURE__ */ u.jsx("path", { d: `M${w[0].x} ${w[0].y}L${w[1].x} ${w[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function _m({ device: o }) {
  const y = (o.houseAddons || []).filter((L) => L.enabled !== !1).filter((L) => L.kind === "pv"), c = "es-house-" + o.id.replace(/[^\w-]/g, ""), [f, g] = Le.useState(() => (/* @__PURE__ */ new Date()).getHours());
  Le.useEffect(() => {
    const L = window.setInterval(() => g((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(L);
  }, []);
  const b = o.houseImages, x = (b == null ? void 0 : b.mode) || "auto", w = (b == null ? void 0 : b.nightFrom) ?? 19, B = (b == null ? void 0 : b.dayFrom) ?? 7, C = w > B ? f >= w || f < B : f >= w && f < B, E = x === "day" ? (b == null ? void 0 : b.day) || (b == null ? void 0 : b.night) : x === "night" || C ? (b == null ? void 0 : b.night) || (b == null ? void 0 : b.day) : (b == null ? void 0 : b.day) || (b == null ? void 0 : b.night);
  return E ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + o.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("filter", { id: c + "-edgeblur", x: "-40", y: "-40", width: "560", height: "360", filterUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "13" }) }),
      /* @__PURE__ */ u.jsx("mask", { id: c + "-mask", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "480", height: "280", children: /* @__PURE__ */ u.jsx("rect", { x: "17", y: "16", width: "446", height: "248", rx: "26", fill: "#ffffff", filter: "url(#" + c + "-edgeblur)" }) })
    ] }),
    /* @__PURE__ */ u.jsx("image", { href: E, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + c + "-mask)" })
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
    y.map((L) => /* @__PURE__ */ u.jsx(Am, { a: L }, L.id)),
    /* @__PURE__ */ u.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function up({ type: o }) {
  return /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-2)", children: /* @__PURE__ */ u.jsx(km, { type: o }) });
}
function km({ type: o }) {
  const h = "#b58068", y = "#8ba4b5", c = "#5c7484", f = /* @__PURE__ */ u.jsx(u.Fragment, { children: /* @__PURE__ */ u.jsx("ellipse", { cx: "71", cy: "107", rx: "44", ry: "7", fill: "#050d15", opacity: ".32" }) }), g = (b, x, w = !1) => /* @__PURE__ */ u.jsxs("g", { children: [
    f,
    /* @__PURE__ */ u.jsx("path", { d: w ? "M38 31L60 18H107L86 31Z" : "M30 43L53 30H111L88 43Z", fill: "#a0b1b8", stroke: "#d2dcd9", strokeWidth: "1.1" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M86 31L107 18V89L86 102Z" : "M88 43L111 30V93L88 106Z", fill: "#263a4a", stroke: "#637d8b", strokeWidth: "1.3" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M38 31H86V102H38Z" : "M30 43H88V106H30Z", fill: b, stroke: y, strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M38 31V102H43V37L86 37V31Z" : "M30 43V106H35V49L88 49V43Z", fill: "#ffffff", opacity: ".075" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M81 32H86V101H81Z" : "M83 44H88V105H83Z", fill: "#0b1d2b", opacity: ".21" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M42 37H82" : "M35 48H83", stroke: "#e8f1e8", opacity: ".38", strokeWidth: "1.6" }),
    /* @__PURE__ */ u.jsx("path", { d: w ? "M38 102H86L107 89" : "M30 106H88L111 93", fill: "none", stroke: "#121e2a", strokeWidth: "2", opacity: ".57" }),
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
    /* @__PURE__ */ u.jsx("path", { d: "M36 94V75M105 85V68M69 94V81", stroke: c, strokeWidth: "4" }),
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
  const { width: h, height: y, type: c } = o;
  return c === "wohnhaus" ? /* @__PURE__ */ u.jsx(_m, { device: o }) : c === "gebaude" ? /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: h - 4, height: y - 4, rx: "13", fill: "#294158", fillOpacity: ".08", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
    /* @__PURE__ */ u.jsx("text", { x: "24", y: "38", fontSize: "16", fontWeight: "700", fill: "#dce8f2", children: o.name }),
    /* @__PURE__ */ u.jsx("text", { x: "24", y: "58", fontSize: "11", fill: "#a2b9c9", children: "Gruppe · Container" })
  ] }) : c === "schichtspeicher" || c === "warmwasserspeicher" ? null : /* @__PURE__ */ u.jsx(up, { type: c });
}
function sp({ width: o, height: h, style: y = "free" }) {
  if (y === "free") return null;
  if (y === "frame") return /* @__PURE__ */ u.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ u.jsx("rect", { x: "1", y: "1", width: o - 2, height: h - 2, rx: "15", fill: "#192839", fillOpacity: ".87", stroke: "#718a9f", strokeOpacity: ".6", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("rect", { x: "6", y: "6", width: o - 12, height: h - 12, rx: "11", fill: "none", stroke: "#d7eff3", strokeOpacity: ".065" }),
    /* @__PURE__ */ u.jsx("path", { d: `M18 7H${Math.max(18, o - 19)}`, stroke: "#bce0e7", strokeOpacity: ".2", strokeWidth: "1.2", strokeLinecap: "round" })
  ] });
  const c = Math.max(48, h - 21), f = 10, g = Math.max(35, o - 10), b = o / 2, x = Math.max(11, Math.min(23, o * 0.15));
  return /* @__PURE__ */ u.jsxs("g", { pointerEvents: "none", children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: b, cy: c + x * 0.45, rx: o * 0.43, ry: x * 0.72, fill: "#07101b", opacity: ".3" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f} ${c}L${b} ${c - x * 0.66}L${g} ${c}L${b} ${c + x * 0.62}Z`, fill: "#294458", stroke: "#688799", strokeWidth: "1.3" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f} ${c}L${b} ${c + x * 0.62}L${b} ${c + x * 0.94}L${f} ${c + x * 0.31}Z`, fill: "#203443", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${b} ${c + x * 0.62}L${g} ${c}L${g} ${c + x * 0.31}L${b} ${c + x * 0.94}Z`, fill: "#172c3c", stroke: "#56758b", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: `M${f + 8} ${c - 2}L${b} ${c - x * 0.66 + 7}L${g - 8} ${c - 2}`, stroke: "#87c3c0", strokeOpacity: ".3", strokeWidth: "1.2", fill: "none" })
  ] });
}
function Om({ addon: o }) {
  const h = "#8fa9b3", y = "#253b4c", c = "#637d89", f = "#91adaf";
  return o.kind === "grid" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12", fill: "none", stroke: "#90a5b5", strokeWidth: "2.2", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13", stroke: "#9bb6c0", strokeWidth: "1.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-29", r: "2", fill: "#a2c9c4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-11 19H11", stroke: "#bdd0cd", strokeOpacity: ".45", strokeWidth: "2" })
  ] }) : o.kind === "wallbox" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": o.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "12", rx: "14", ry: "4", fill: "#080d18", fillOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-8 -22L7 -22L11 -17V11L-8 9Z", fill: y, stroke: h, strokeWidth: "1.7", strokeLinejoin: "round" }),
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
const Cm = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], Lm = ["Schichtspeicher", "Warmwasserspeicher", "Wassertank", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], Dm = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], Um = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], Hm = (o) => o.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), ma = [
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
  for (const c of h.devices) {
    if (!c || typeof c.id != "string" || y.has(c.id) || !ma.some((f) => f.id === c.type) || typeof c.name != "string" || typeof c.x != "number" || typeof c.y != "number" || !Number.isFinite(c.x) || !Number.isFinite(c.y)) throw Error("Ungültiges Gerät");
    y.add(c.id);
  }
  for (const c of h.pipes) if (!c || !y.has(c.source) || !y.has(c.target) || c.source === c.target || !["thermal", "electric"].includes(c.kind) || c.lineType !== void 0 && !["supply", "return", "electric"].includes(c.lineType) || c.bendX !== void 0 && (!Number.isFinite(c.bendX) || typeof c.bendX != "number")) throw Error("Ungültige Leitung");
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
function rp(o, h = 120, y = 100, c) {
  const f = ma.find((B) => B.id === o);
  if (!f) throw Error("Unbekannter Komponententyp");
  const g = o === "schichtspeicher" || o === "warmwasserspeicher", b = o === "wassertank", x = o === "gebaude", w = o === "wohnhaus";
  return {
    id: xc(),
    type: o,
    name: c || f.label,
    x: h,
    y,
    width: w ? 440 : x ? 360 : g ? 118 : b ? 144 : o === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 106 : 140,
    height: w ? 315 : x ? 290 : g ? 190 : b ? 152 : o === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o) ? 77 : 130,
    ports: Bm(o),
    temperatures: g ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    visualStyle: "free",
    visualOpacity: 1,
    visualShadow: !0,
    houseAddons: w ? [] : void 0,
    houseImages: w ? { mode: "auto", nightFrom: 19, dayFrom: 7 } : void 0,
    volumeLiters: g ? 1e3 : b ? 3e3 : void 0
  };
}
function Es(o, h, y) {
  var c;
  return (c = o.devices.find((f) => f.id === h)) == null ? void 0 : c.ports.find((f) => f.id === y);
}
function Va(o, h) {
  const y = Math.max(0, Math.min(100, h.height)) / 100;
  return h.side === "top" ? { x: o.x + o.width * y, y: o.y } : h.side === "bottom" ? { x: o.x + o.width * y, y: o.y + o.height } : { x: o.x + (h.side === "left" ? 0 : o.width), y: o.y + o.height * y };
}
function cp(o, h) {
  return o.medium !== h.medium ? !1 : o.medium === "thermal" ? o.role === "neutral" || h.role === "neutral" ? !0 : o.role === h.role : !0;
}
function I1(o, h, y, c, f) {
  if (h === c) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const g = Es(o, h, y), b = Es(o, c, f);
  if (!g || !b || !cp(g, b)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const x = o.devices.find((L) => L.id === h), w = o.devices.find((L) => L.id === c), B = Va(x, g), C = Va(w, b), E = (B.x + C.x) / 2;
  return {
    id: xc(),
    fromId: h,
    fromPort: y,
    toId: c,
    toPort: f,
    medium: g.medium,
    role: g.medium === "electric" ? "neutral" : g.role === "neutral" ? b.role : g.role,
    width: 4,
    waypoints: [{ x: E, y: B.y }, { x: E, y: C.y }],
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
  }), y = { schema: 2, name: o.name, devices: h, lines: [] }, c = (f) => h.find((g) => g.id === f);
  for (const f of o.pipes) {
    const g = c(f.source), b = c(f.target);
    if (!g || !b) continue;
    const x = f.kind === "electric" ? "electric" : "thermal", w = g.ports.find((E) => E.medium === x && E.role !== "return" && E.side === "right") || g.ports.find((E) => E.medium === x && E.role !== "return") || g.ports[0], B = b.ports.find((E) => E.medium === x && E.role === (w == null ? void 0 : w.role) && E.side === "left") || b.ports.find((E) => E.medium === x && E.role === (w == null ? void 0 : w.role)) || b.ports.find((E) => E.medium === x) || b.ports[0];
    if (!w || !B) continue;
    const C = {
      id: f.id,
      fromId: g.id,
      fromPort: w.id,
      toId: b.id,
      toPort: B.id,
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
const fc = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, ct = (o) => typeof o == "number" && Number.isFinite(o);
function Yn(o) {
  if (!o || typeof o != "object") throw Error("Ungültige Anlagenkonfiguration");
  const h = o;
  if (h.schema !== 2 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.lines) || h.devices.length > 400 || h.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const y = /* @__PURE__ */ new Set();
  for (const f of h.devices) {
    if (!f || typeof f.id != "string" || y.has(f.id) || !ma.some((x) => x.id === f.type) || typeof f.name != "string" || !ct(f.x) || !ct(f.y) || !ct(f.width) || !ct(f.height) || f.width < 60 || f.height < 60 || f.width > 1e3 || f.height > 1e3 || !Array.isArray(f.ports) || !Array.isArray(f.temperatures) || f.ports.length > 30 || f.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (y.add(f.id), f.parentId !== void 0 && typeof f.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (f.views !== void 0 && (!Array.isArray(f.views) || f.views.some((x) => !["overview", "electric", "heat"].includes(x)))) throw Error("Ungültige Seitenzuordnung");
    if (f.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(f.display)) throw Error("Ungültige Sensor-Darstellung");
    if (f.showStatus !== void 0 && typeof f.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (f.visualStyle !== void 0 && !["free", "platform", "frame"].includes(f.visualStyle)) throw Error("Ungültiger Objektrahmen");
    if (f.visualOpacity !== void 0 && (!ct(f.visualOpacity) || f.visualOpacity < 0.1 || f.visualOpacity > 1)) throw Error("Ungültige Transparenz");
    if (f.visualShadow !== void 0 && typeof f.visualShadow != "boolean") throw Error("Ungültiger Schatten");
    if (f.houseImages !== void 0) {
      const x = f.houseImages;
      if (f.type !== "wohnhaus" || typeof x != "object" || x === null || x.day !== void 0 && (typeof x.day != "string" || !x.day.startsWith("data:image/") || x.day.length > 9e5) || x.night !== void 0 && (typeof x.night != "string" || !x.night.startsWith("data:image/") || x.night.length > 9e5) || x.mode !== void 0 && !["auto", "day", "night"].includes(x.mode) || x.dayFrom !== void 0 && (!Number.isInteger(x.dayFrom) || x.dayFrom < 0 || x.dayFrom > 23) || x.nightFrom !== void 0 && (!Number.isInteger(x.nightFrom) || x.nightFrom < 0 || x.nightFrom > 23))
        throw Error("Ungültige Tag-/Nachtbilder");
    }
    if (f.houseAddons !== void 0) {
      if (f.type !== "wohnhaus" || !Array.isArray(f.houseAddons) || f.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const x = /* @__PURE__ */ new Set();
      for (const w of f.houseAddons) {
        if (!w || typeof w.id != "string" || x.has(w.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(w.kind) || typeof w.label != "string" || !ct(w.x) || !ct(w.y) || w.x < 0 || w.x > 100 || w.y < 0 || w.y > 100 || w.cols !== void 0 && (!Number.isInteger(w.cols) || w.cols < 1 || w.cols > 12) || w.rows !== void 0 && (!Number.isInteger(w.rows) || w.rows < 1 || w.rows > 8) || w.entityId !== void 0 && typeof w.entityId != "string" || w.enabled !== void 0 && typeof w.enabled != "boolean" || w.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(w.display) || w.size !== void 0 && (!ct(w.size) || w.size < 0.5 || w.size > 3) || w.visualStyle !== void 0 && !["free", "platform", "frame"].includes(w.visualStyle) || w.visualOpacity !== void 0 && (!ct(w.visualOpacity) || w.visualOpacity < 0.1 || w.visualOpacity > 1) || w.visualShadow !== void 0 && typeof w.visualShadow != "boolean")
          throw Error("Ungültiges Gebäudeelement");
        x.add(w.id);
      }
    }
    const g = /* @__PURE__ */ new Set();
    for (const x of f.ports) {
      if (!x || typeof x.id != "string" || g.has(x.id) || !ct(x.height) || x.height < 0 || x.height > 100 || !["left", "right", "top", "bottom"].includes(x.side) || !["thermal", "electric"].includes(x.medium) || !["supply", "return", "neutral"].includes(x.role) || typeof x.label != "string") throw Error("Ungültiger Anschluss");
      g.add(x.id);
    }
    const b = /* @__PURE__ */ new Set();
    for (const x of f.temperatures) {
      if (!x || typeof x.id != "string" || b.has(x.id) || !ct(x.height) || x.height < 0 || x.height > 100 || typeof x.entityId != "string" || typeof x.label != "string" || x.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(x.display)) throw Error("Ungültiger Temperatursensor");
      b.add(x.id);
    }
  }
  if (h.freeLines !== void 0) {
    if (!Array.isArray(h.freeLines) || h.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const f = /* @__PURE__ */ new Set();
    for (const g of h.freeLines) {
      if (!g || typeof g.id != "string" || f.has(g.id) || typeof g.name != "string" || !Array.isArray(g.points) || g.points.length < 2 || g.points.length > 40 || g.points.some((b) => !ct(b == null ? void 0 : b.x) || !ct(b == null ? void 0 : b.y)) || typeof g.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(g.color) || !ct(g.width) || g.width < 1 || g.width > 24 || g.glow !== void 0 && typeof g.glow != "boolean") throw Error("Ungültige freie Leitung");
      f.add(g.id);
    }
  }
  if (h.sidebar !== void 0) {
    const f = h.sidebar;
    if (!f || !ct(f.width) || f.width < 140 || f.width > 450 || !Array.isArray(f.widgets) || f.widgets.length > 40 || f.showAuto !== void 0 && typeof f.showAuto != "boolean") throw Error("Ungültige Sidebar");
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
  const c = /* @__PURE__ */ new Set();
  for (const f of h.lines) {
    const g = Es(h, f == null ? void 0 : f.fromId, f == null ? void 0 : f.fromPort), b = Es(h, f == null ? void 0 : f.toId, f == null ? void 0 : f.toPort);
    if (!f || typeof f.id != "string" || c.has(f.id) || f.fromId === f.toId || !g || !b || !cp(g, b) || !["thermal", "electric"].includes(f.medium) || f.medium !== g.medium || !["supply", "return", "neutral"].includes(f.role) || !ct(f.width) || f.width < 1 || f.width > 24 || !Array.isArray(f.waypoints) || f.waypoints.length > 40 || !Array.isArray(f.sensors) || f.sensors.length > 20) throw Error("Ungültige Leitung");
    c.add(f.id);
    for (const x of f.waypoints) if (!ct(x == null ? void 0 : x.x) || !ct(x == null ? void 0 : x.y)) throw Error("Ungültiger Wegpunkt");
    for (const x of f.sensors) if (!x || typeof x.id != "string" || !ct(x.position) || x.position < 0 || x.position > 1 || typeof x.entityId != "string" || typeof x.label != "string" || x.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(x.display)) throw Error("Ungültiger Leitungssensor");
  }
  return h;
}
function F1(o, h) {
  const y = o.devices.find((B) => B.id === h.fromId), c = o.devices.find((B) => B.id === h.toId), f = y == null ? void 0 : y.ports.find((B) => B.id === h.fromPort), g = c == null ? void 0 : c.ports.find((B) => B.id === h.toPort);
  if (!y || !c || !f || !g) return [];
  const b = Va(y, f), x = Va(c, g);
  if (h.waypoints.length) return [b, ...h.waypoints, x];
  const w = (b.x + x.x) / 2;
  return [b, { x: w, y: b.y }, { x: w, y: x.y }, x];
}
function Ym(o, h) {
  if (!o.length) return { x: 0, y: 0 };
  const y = o.slice(1).map((g, b) => Math.hypot(g.x - o[b].x, g.y - o[b].y)), c = y.reduce((g, b) => g + b, 0);
  if (c < 1e-3) return o[0];
  let f = c * Math.max(0, Math.min(1, h));
  for (let g = 0; g < y.length; g++) {
    if (f <= y[g]) {
      const b = y[g] ? f / y[g] : 0;
      return { x: o[g].x + (o[g + 1].x - o[g].x) * b, y: o[g].y + (o[g + 1].y - o[g].y) * b };
    }
    f -= y[g];
  }
  return o[o.length - 1];
}
function Di(o, h) {
  var f;
  const y = h ? (f = o == null ? void 0 : o[h]) == null ? void 0 : f.state : void 0;
  if (!y || y === "unknown" || y === "unavailable") return null;
  const c = Number(y);
  return Number.isFinite(c) ? c : null;
}
function ga(o) {
  return o < 25 ? "#367ac9" : o < 35 ? "#56a2de" : o < 45 ? "#52b7c8" : o < 55 ? "#d6c36b" : o < 65 ? "#e4aa59" : o < 75 ? "#e98652" : "#ce534b";
}
function Vn({ entityId: o, label: h, display: y = "value", hass: c, onOpen: f, insideTank: g = !1 }) {
  var K, pe, me;
  const [b, x] = Le.useState([]);
  if (Le.useEffect(() => {
    const F = c == null ? void 0 : c.callApi;
    if (y !== "chart" || !o || !F) return;
    let ce = !1;
    return (async () => {
      try {
        const Oe = /* @__PURE__ */ new Date(), Ge = new Date(Oe.getTime() - 6 * 36e5), Xe = "history/period/" + encodeURIComponent(Ge.toISOString()) + "?filter_entity_id=" + encodeURIComponent(o) + "&end_time=" + encodeURIComponent(Oe.toISOString()) + "&minimal_response&no_attributes", Te = await F("GET", Xe), ue = ((Te == null ? void 0 : Te[0]) || []).map((oe) => Number(oe.state)).filter(Number.isFinite);
        ce || x(ue.filter((oe, Ke) => Ke % Math.max(1, Math.floor(ue.length / 30)) === 0).slice(-32));
      } catch {
        ce || x([]);
      }
    })(), () => {
      ce = !0;
    };
  }, [y, o, c == null ? void 0 : c.callApi]), y === "hidden") return null;
  const w = (K = c == null ? void 0 : c.states) == null ? void 0 : K[o], B = w && !["unknown", "unavailable"].includes(w.state) ? w.state + (((pe = w.attributes) == null ? void 0 : pe.unit_of_measurement) || "") : "–", C = Di(c == null ? void 0 : c.states, o), E = C === null ? "#9fb5c7" : ga(C), L = h || ((me = w == null ? void 0 : w.attributes) == null ? void 0 : me.friendly_name) || o;
  if (y === "dot") return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("circle", { r: g ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ u.jsx("circle", { r: g ? 3 : 5, fill: E })
  ] });
  if (y === "chart") {
    const F = b.length ? Math.min(...b) : 0, ce = b.length ? Math.max(...b) : 1, be = b.map((Oe, Ge) => `${-39 + (b.length === 1 ? 0 : Ge / (b.length - 1)) * 78},${-1 - (Oe - F) / (ce - F || 1) * 20}`).join(" ");
    return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (Oe) => {
      Oe.stopPropagation(), f == null || f();
    }, role: f ? "button" : void 0, "aria-label": L, children: [
      /* @__PURE__ */ u.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      be && /* @__PURE__ */ u.jsx("polyline", { points: be, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ u.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: B })
    ] });
  }
  return g ? /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: B })
  ] }) : /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), f == null || f();
  }, role: f ? "button" : void 0, "aria-label": L, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: E }),
    /* @__PURE__ */ u.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: B }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: L.length > 14 ? L.slice(0, 13) + "…" : L })
  ] });
}
const wl = 1100, El = 710, Et = (o, h, y) => Math.max(h, Math.min(y, o));
function qm({ device: o, index: h, states: y, hass: c, onOpenSensor: f }) {
  const g = "es-gradient-" + h, b = o.temperatures.map((B) => ({ height: B.height, value: Di(y, B.entityId), id: B.id, label: B.label })).sort((B, C) => B.height - C.height), x = b.filter((B) => B.value !== null), w = o.height - 35;
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("linearGradient", { id: g, x1: "0", x2: "0", y1: "0", y2: "1", children: x.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : x.length === 1 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: ga(x[0].value) }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: ga(x[0].value) })
      ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        x[0].height > 0 && /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: ga(x[0].value) }),
        x.map((B) => /* @__PURE__ */ u.jsx("stop", { offset: B.height + "%", stopColor: ga(B.value) }, B.id)),
        x[x.length - 1].height < 100 && /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: ga(x[x.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-steel-" + h, children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.27, y: "12", width: o.width * 0.46, height: w, rx: "9", fill: "url(#es-steel-" + h + ")" }),
    /* @__PURE__ */ u.jsx("rect", { x: o.width * 0.32, y: "16", width: o.width * 0.36, height: w - 8, rx: "4", fill: "url(#" + g + ")" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: "15", rx: o.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: o.width * 0.5, cy: 12 + w, rx: o.width * 0.23, ry: "7", fill: "#425b73" }),
    b.map((B) => {
      var C, E;
      return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${o.width * 0.5},${16 + B.height / 100 * (w - 8)})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: `M-${o.width * 0.2} 0H${o.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ u.jsx(Vn, { entityId: ((C = o.temperatures.find((L) => L.id === B.id)) == null ? void 0 : C.entityId) || "", label: B.label, display: ((E = o.temperatures.find((L) => L.id === B.id)) == null ? void 0 : E.display) || "value", hass: c, insideTank: !0, onOpen: () => {
          var L;
          return f == null ? void 0 : f({ entityId: ((L = o.temperatures.find((K) => K.id === B.id)) == null ? void 0 : L.entityId) || "", label: o.name + " · " + B.label });
        } }) })
      ] }, B.id);
    })
  ] });
}
function Zm({ device: o, states: h, index: y, hass: c, onOpenSensor: f, editing: g = !1 }) {
  var B, C, E, L, K, pe, me;
  const b = o.type === "schichtspeicher" || o.type === "warmwasserspeicher", x = o.type === "gebaude" || o.type === "wohnhaus", w = Di(h, o.entityId || "");
  if (x && o.type === "gebaude") return /* @__PURE__ */ u.jsx(ws, { device: o });
  if (x && o.type === "wohnhaus") return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("svg", { x: "0", y: "0", width: o.width, height: Math.max(1, o.height - 29), viewBox: (B = o.houseImages) != null && B.day || (C = o.houseImages) != null && C.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ u.jsx(ws, { device: { ...o, width: 370, height: 280 } }) }),
    g && /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: o.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(o.type)) {
    const F = o.entityId ? (E = h == null ? void 0 : h[o.entityId]) == null ? void 0 : E.state : void 0, ce = F && !["unknown", "unavailable"].includes(F) ? F : "–", be = w === null ? ce || "–" : w.toFixed(1) + "°C";
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "12", width: o.width - 4, height: o.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ u.jsx("path", { d: `M18 15 H${o.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: o.height * 0.44, r: "4", fill: w === null ? "#9db4c5" : ga(w) }),
      /* @__PURE__ */ u.jsx("text", { x: o.width * 0.57, y: o.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: be }),
      /* @__PURE__ */ u.jsx("text", { x: o.width / 2, y: o.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: o.name.length > 18 ? o.name.slice(0, 17) + "…" : o.name })
    ] });
  }
  return /* @__PURE__ */ u.jsxs("g", { children: [
    b ? /* @__PURE__ */ u.jsx(qm, { device: o, states: h, index: y, hass: c, onOpenSensor: f }) : /* @__PURE__ */ u.jsx(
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
      /* @__PURE__ */ u.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((K = (L = c == null ? void 0 : c.states) == null ? void 0 : L[o.entityId || ""]) == null ? void 0 : K.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((me = (pe = c == null ? void 0 : c.states) == null ? void 0 : pe[o.entityId || ""]) == null ? void 0 : me.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    o.entityId && /* @__PURE__ */ u.jsx("g", { transform: `translate(${o.width / 2},${o.height - 9})`, children: /* @__PURE__ */ u.jsx(Vn, { entityId: o.entityId, label: o.name, display: o.display, hass: c, onOpen: () => f == null ? void 0 : f({ entityId: o.entityId || "", label: o.name }) }) })
  ] });
}
function dp({
  plant: o,
  states: h,
  hass: y,
  onOpenSensor: c,
  onOpenDevice: f,
  editing: g = !1,
  selectedDevice: b,
  selectedLine: x,
  onPickDevice: w,
  onPickPort: B,
  onConnectPorts: C,
  portEditing: E = !1,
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
  drawingPoints: ie = [],
  onDrawPoint: we,
  onDrawStroke: Je
}) {
  const Ve = ke.useRef(null), Ie = ke.useRef(null), Ye = ke.useRef(null), [Q, ae] = ke.useState([]), [J, Ne] = ke.useState(null), Ee = Le.useMemo(() => {
    if (g || !o.devices.length) return `0 0 ${wl} ${El}`;
    const j = [], S = [];
    for (const ot of o.devices)
      j.push(ot.x, ot.x + ot.width), S.push(ot.y, ot.y + ot.height);
    for (const ot of o.lines)
      for (const Jt of F1(o, ot))
        j.push(Jt.x), S.push(Jt.y);
    for (const ot of o.freeLines || [])
      for (const Jt of ot.points)
        j.push(Jt.x), S.push(Jt.y);
    if (!j.length) return `0 0 ${wl} ${El}`;
    const G = Math.min(...j), W = Math.max(...j), q = Math.min(...S), Y = Math.max(...S), te = Math.max(300, W - G), ye = Math.max(240, Y - q), st = Math.max(45, te * 0.11), dt = Math.max(44, ye * 0.14);
    return `${G - st} ${q - dt} ${te + st * 2} ${ye + dt * 2}`;
  }, [g, o]);
  function We(j) {
    var q;
    const S = (q = Ve.current) == null ? void 0 : q.getScreenCTM();
    if (!S || !Ve.current) return null;
    const G = Ve.current.createSVGPoint();
    G.x = j.clientX, G.y = j.clientY;
    const W = G.matrixTransform(S.inverse());
    return { x: W.x, y: W.y };
  }
  function Pe(j) {
    if (!Ke || j.button !== 0) return;
    const S = We(j);
    if (!S) return;
    j.stopPropagation();
    const G = { x: Math.round(Et(S.x, 0, wl)), y: Math.round(Et(S.y, 0, El)) };
    Ye.current = { start: G, points: [G], moved: !1 }, ae([G]), j.currentTarget.setPointerCapture(j.pointerId);
  }
  function Kt(j) {
    const S = Ye.current;
    if (!Ke || !S) return;
    const G = We(j);
    if (!G) return;
    const W = { x: Math.round(Et(G.x, 0, wl)), y: Math.round(Et(G.y, 0, El)) };
    Math.hypot(W.x - S.start.x, W.y - S.start.y) > 8 && (S.moved = !0);
    const q = S.points[S.points.length - 1];
    Math.hypot(W.x - q.x, W.y - q.y) >= 12 && S.points.length < 40 && (S.points.push(W), ae([...S.points]));
  }
  function z(j) {
    const S = Ye.current;
    if (!S) return;
    j.stopPropagation(), j.currentTarget.hasPointerCapture(j.pointerId) && j.currentTarget.releasePointerCapture(j.pointerId), Ye.current = null, ae([]);
    const G = We(j), W = G ? { x: Math.round(Et(G.x, 0, wl)), y: Math.round(Et(G.y, 0, El)) } : S.start;
    if (S.moved) {
      const q = S.points[S.points.length - 1];
      Math.hypot(W.x - q.x, W.y - q.y) >= 3 && S.points.length < 40 && S.points.push(W), S.points.length >= 2 && (Je == null || Je(S.points));
    } else
      we == null || we(S.start);
  }
  function R(j, S, G, W) {
    var ye;
    if (!g) return;
    j.stopPropagation();
    const q = We(j);
    if (!q) return;
    const Y = o.devices.find((st) => st.id === S), te = o.lines.find((st) => st.id === S);
    G === "device" && (w == null || w(S)), Ie.current = {
      type: G,
      id: S,
      index: W,
      start: q,
      origin: G === "waypoint" ? (te == null ? void 0 : te.waypoints[W || 0]) || q : { x: (Y == null ? void 0 : Y.x) || 0, y: (Y == null ? void 0 : Y.y) || 0 },
      width: Y == null ? void 0 : Y.width,
      height: Y == null ? void 0 : Y.height
    }, (ye = Ve.current) == null || ye.setPointerCapture(j.pointerId);
  }
  function P(j, S, G) {
    var Y, te;
    if (!g) return;
    const W = (Y = S.houseAddons) == null ? void 0 : Y.find((ye) => ye.id === G);
    if (!W) return;
    j.stopPropagation();
    const q = We(j);
    q && (w == null || w(S.id), Xe == null || Xe(S.id, G), Ie.current = { type: "addon", id: S.id, addonId: G, start: q, origin: { x: W.x, y: W.y } }, (te = Ve.current) == null || te.setPointerCapture(j.pointerId));
  }
  function ee(j, S, G) {
    var Y, te;
    if (!g) return;
    j.stopPropagation();
    const W = We(j), q = (Y = o.freeLines) == null ? void 0 : Y.find((ye) => ye.id === S);
    !W || !q || (Te == null || Te(S), Ie.current = { type: "free-point", id: S, index: G, start: W, origin: q.points[G] }, (te = Ve.current) == null || te.setPointerCapture(j.pointerId));
  }
  function xe(j, S, G) {
    var Y;
    if (!g) return;
    j.stopPropagation();
    const W = We(j);
    if (!W) return;
    const q = E && b === S.id;
    Ie.current = { type: q ? "port-adjust" : "port", id: S.id, portId: G.id, start: W, origin: W }, q || Ne({ from: Va(S, G), to: W }), (Y = Ve.current) == null || Y.setPointerCapture(j.pointerId);
  }
  function H(j, S) {
    const G = We(j);
    let W = !1;
    if (G && S.portId)
      for (const q of o.devices) {
        for (const Y of q.ports) {
          const te = Va(q, Y);
          if (q.id !== S.id && Math.hypot(G.x - te.x, G.y - te.y) < 19) {
            C == null || C(S.id, S.portId, q.id, Y.id), W = !0;
            break;
          }
        }
        if (W) break;
      }
    !W && S.portId && Math.hypot(((G == null ? void 0 : G.x) || 0) - S.start.x, ((G == null ? void 0 : G.y) || 0) - S.start.y) < 14 && (B == null || B(S.id, S.portId)), Ne(null);
  }
  function ne(j) {
    const S = Ie.current, G = We(j);
    if (!S || !G) return;
    if (S.type === "port") {
      Ne((Y) => Y ? { ...Y, to: G } : null);
      return;
    }
    if (S.type === "port-adjust" && S.portId) {
      const Y = o.devices.find((dt) => dt.id === S.id);
      if (!Y) return;
      const te = [
        { side: "left", v: Math.abs(G.x - Y.x) },
        { side: "right", v: Math.abs(G.x - (Y.x + Y.width)) },
        { side: "top", v: Math.abs(G.y - Y.y) },
        { side: "bottom", v: Math.abs(G.y - (Y.y + Y.height)) }
      ];
      te.sort((dt, ot) => dt.v - ot.v);
      const ye = te[0].side, st = ye === "left" || ye === "right" ? (G.y - Y.y) / Y.height : (G.x - Y.x) / Y.width;
      L == null || L(Y.id, S.portId, ye, Math.round(Et(st * 100, 0, 100)));
      return;
    }
    const W = G.x - S.start.x, q = G.y - S.start.y;
    if (S.type === "addon" && S.addonId) {
      const Y = o.devices.find((te) => te.id === S.id);
      Y && (Ge == null || Ge(
        Y.id,
        S.addonId,
        Math.round(Et(S.origin.x + W / Y.width * 100, 0, 100)),
        Math.round(Et(S.origin.y + q / Math.max(1, Y.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (S.type === "free-point" && S.index !== void 0) {
      oe == null || oe(S.id, S.index, { x: Math.round(Et(S.origin.x + W, 0, wl)), y: Math.round(Et(S.origin.y + q, 0, El)) });
      return;
    }
    S.type === "device" && (me == null || me(S.id, Et(S.origin.x + W, 0, wl - 60), Et(S.origin.y + q, 0, El - 60))), S.type === "resize" && (ce == null || ce(S.id, Et((S.width || 120) + W, 65, 850), Et((S.height || 130) + q, 70, 650))), S.type === "waypoint" && S.index !== void 0 && (be == null || be(S.id, S.index, { x: Et(S.origin.x + W, 0, wl), y: Et(S.origin.y + q, 0, El) }));
  }
  function X(j) {
    var S, G;
    if (((S = Ie.current) == null ? void 0 : S.type) === "port" && H(j, Ie.current), ((G = Ie.current) == null ? void 0 : G.type) === "device") {
      const W = o.devices.find((q) => {
        var Y;
        return q.id === ((Y = Ie.current) == null ? void 0 : Y.id);
      });
      if (W && W.type !== "gebaude") {
        const q = W.x + W.width / 2, Y = W.y + W.height / 2, te = [...o.devices].reverse().find((ye) => ye.type === "gebaude" && q > ye.x + 12 && q < ye.x + ye.width - 12 && Y > ye.y + 30 && Y < ye.y + ye.height - 12);
        F == null || F(W.id, te == null ? void 0 : te.id);
      }
    }
    Ie.current = null, j.currentTarget.hasPointerCapture(j.pointerId) && j.currentTarget.releasePointerCapture(j.pointerId);
  }
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      ref: Ve,
      viewBox: Ee,
      preserveAspectRatio: "xMidYMid meet",
      className: "es-studio-svg" + (g ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: ne,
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
        [...o.devices].sort((j, S) => (j.type === "gebaude" ? -1 : 0) - (S.type === "gebaude" ? -1 : 0)).map((j, S) => /* @__PURE__ */ u.jsxs("g", { transform: `translate(${j.x},${j.y})`, className: g ? "es-studio-object-edit" : "es-studio-object-view", opacity: j.visualOpacity ?? 1, onClick: (G) => {
          g || (G.stopPropagation(), f == null || f(j.id));
        }, children: [
          /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: j.width + 6, height: j.height + 6, rx: "14", fill: "none", stroke: b === j.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          j.type !== "gebaude" && /* @__PURE__ */ u.jsx(sp, { width: j.width, height: j.height, style: j.visualStyle || "free" }),
          /* @__PURE__ */ u.jsx("g", { filter: j.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ u.jsx(Zm, { device: j, states: h, index: S, hass: y, editing: g, onOpenSensor: g ? void 0 : c }) }),
          g && /* @__PURE__ */ u.jsx("rect", { x: "0", y: "0", width: j.width, height: j.type === "gebaude" ? 87 : (j.type === "wohnhaus", j.height), rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (G) => R(G, j.id, "device") }),
          g && j.ports.map((G) => {
            const W = Va(j, G);
            return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${W.x - j.x},${W.y - j.y})`, className: "es-studio-port", style: { cursor: E && b === j.id ? "move" : "crosshair" }, onPointerDown: (q) => xe(q, j, G), children: [
              /* @__PURE__ */ u.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ u.jsx("circle", { r: "6", fill: G.medium === "electric" ? "#e1ba72" : G.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, G.id);
          }),
          g && b === j.id && /* @__PURE__ */ u.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (G) => R(G, j.id, "resize"), children: [
            /* @__PURE__ */ u.jsx("rect", { x: j.width - 14, y: j.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ u.jsx("path", { d: `M${j.width - 9} ${j.height + 2}l11 -11 M${j.width - 2} ${j.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, j.id)),
        o.lines.map((j) => {
          const S = F1(o, j);
          if (S.length < 2) return null;
          const G = S.map((q) => `${q.x},${q.y}`).join(" "), W = j.medium === "electric" ? "#69d6fc" : j.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ u.jsxs("g", { className: g ? "es-studio-line-edit" : "", children: [
            g && /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, j.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (q) => {
              q.stopPropagation(), K == null || K(j.id);
            }, onDoubleClick: (q) => {
              if (!Oe) return;
              const Y = We(q);
              Y && Oe(j.id, Y);
            } }),
            /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: W, strokeWidth: j.width * 2.7, strokeOpacity: ".40", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ u.jsx("polyline", { points: G, fill: "none", stroke: W, strokeWidth: j.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            j.sensors.map((q) => {
              const Y = Ym(S, q.position);
              return Di(h, q.entityId), /* @__PURE__ */ u.jsx("g", { transform: `translate(${Y.x},${Y.y})`, onPointerDown: (te) => {
                g && (te.stopPropagation(), K == null || K(j.id), pe == null || pe(j.id, q.id));
              }, className: g ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ u.jsx(Vn, { entityId: q.entityId, label: q.label, display: q.display, hass: y, onOpen: () => c == null ? void 0 : c({ entityId: q.entityId, label: q.label, display: q.display }) }) }, q.id);
            }),
            g && x === j.id && j.waypoints.map((q, Y) => /* @__PURE__ */ u.jsx("rect", { x: q.x - 7, y: q.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (te) => R(te, j.id, "waypoint", Y) }, Y))
          ] }, j.id);
        }),
        (o.freeLines || []).map((j) => /* @__PURE__ */ u.jsxs("g", { children: [
          /* @__PURE__ */ u.jsx("polyline", { points: j.points.map((S) => S.x + "," + S.y).join(" "), stroke: j.color, strokeWidth: j.width * 3, strokeOpacity: j.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx("polyline", { points: j.points.map((S) => S.x + "," + S.y).join(" "), stroke: j.color, strokeWidth: j.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          g && /* @__PURE__ */ u.jsx("polyline", { points: j.points.map((S) => S.x + "," + S.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (S) => {
            S.stopPropagation(), Te == null || Te(j.id);
          } }),
          g && j.points.map((S, G) => /* @__PURE__ */ u.jsx("g", { onPointerDown: (W) => ee(W, j.id, G), className: "es-studio-sensor-edit", children: /* @__PURE__ */ u.jsx("circle", { cx: S.x, cy: S.y, r: ue === j.id ? 9 : 6, fill: j.color, stroke: "#152336", strokeWidth: "2" }) }, G))
        ] }, j.id)),
        o.devices.filter((j) => j.type === "wohnhaus").flatMap((j) => (j.houseAddons || []).filter((S) => S.enabled !== !1 && S.kind !== "pv").map((S) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            transform: `translate(${j.x + j.width * S.x / 100},${j.y + (j.height - 29) * S.y / 100})`,
            opacity: S.visualOpacity ?? 1,
            onPointerDown: (G) => P(G, j, S.id),
            onClick: (G) => {
              g || (G.stopPropagation(), S.entityId ? c == null || c({ entityId: S.entityId, label: S.label, display: S.display }) : f == null || f(j.id));
            },
            style: { cursor: g ? "move" : "pointer" },
            children: [
              S.kind !== "sensor" && S.visualStyle === "frame" && /* @__PURE__ */ u.jsx("rect", { x: "-31", y: "-43", width: "62", height: "76", rx: "9", fill: "#192d3e", fillOpacity: ".87", stroke: "#7997a5", strokeWidth: "1.5" }),
              S.kind !== "sensor" && S.visualStyle === "platform" && /* @__PURE__ */ u.jsxs("g", { children: [
                /* @__PURE__ */ u.jsx("path", { d: "M-31 16L0 4L31 16L0 33Z", fill: "#385366", stroke: "#96b9bf", strokeWidth: "1.1" }),
                /* @__PURE__ */ u.jsx("path", { d: "M-31 16L0 33V37L-31 20Z", fill: "#1e3344" }),
                /* @__PURE__ */ u.jsx("path", { d: "M0 33L31 16V20L0 37Z", fill: "#1a2e3e" })
              ] }),
              S.kind === "sensor" ? /* @__PURE__ */ u.jsx(Vn, { entityId: S.entityId || "", label: S.label, display: S.display || "value", hass: y, onOpen: () => c == null ? void 0 : c({ entityId: S.entityId || "", label: S.label, display: S.display }) }) : /* @__PURE__ */ u.jsx("g", { transform: `scale(${S.size || 1})`, filter: S.visualShadow !== !1 ? "url(#es-object-shadow)" : void 0, children: /* @__PURE__ */ u.jsx(Om, { addon: S }) }),
              S.kind !== "sensor" && S.entityId && !g && /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ u.jsx(Vn, { entityId: S.entityId, label: S.label, display: S.display || "dot", hass: y, onOpen: () => c == null ? void 0 : c({ entityId: S.entityId || "", label: S.label }) }) }),
              g && /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          j.id + "-" + S.id
        ))),
        g && Ke && /* @__PURE__ */ u.jsxs("g", { children: [
          ie.length > 0 && /* @__PURE__ */ u.jsx("polyline", { points: ie.map((j) => j.x + "," + j.y).join(" "), fill: "none", stroke: "#67dcff", strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", strokeDasharray: "7 5", pointerEvents: "none" }),
          ie.map((j, S) => /* @__PURE__ */ u.jsx("circle", { cx: j.x, cy: j.y, r: "5", fill: "#77e2ff", stroke: "#0a1c2a", strokeWidth: "2", pointerEvents: "none" }, S)),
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
              onPointerUp: z,
              onPointerCancel: () => {
                Ye.current = null, ae([]);
              }
            }
          )
        ] })
      ]
    }
  );
}
function Qm({ plant: o, device: h, hass: y, onClose: c, onSensor: f }) {
  const g = ["schichtspeicher", "warmwasserspeicher"].includes(h.type), b = o.lines.filter((w) => w.fromId === h.id || w.toId === h.id), x = [...h.temperatures].filter((w) => Di(y == null ? void 0 : y.states, w.entityId) !== null).sort((w, B) => w.height - B.height);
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
        /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: x.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : x.map((w) => /* @__PURE__ */ u.jsx("stop", { offset: w.height + "%", stopColor: ga(Di(y == null ? void 0 : y.states, w.entityId)) }, w.id)) }) }),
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
        (h.houseAddons || []).filter((w) => w.enabled !== !1).length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (h.houseAddons || []).filter((w) => w.enabled !== !1).map((w) => w.entityId ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: w.entityId, label: h.name + " · " + w.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: w.label }),
          /* @__PURE__ */ u.jsx("strong", { children: zs(y, w.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, w.id) : /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: w.label }),
          /* @__PURE__ */ u.jsx("strong", { children: w.kind === "pv" ? (w.cols || 4) * (w.rows || 2) + " Module" : "–" })
        ] }, w.id))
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
          /* @__PURE__ */ u.jsx(np, { size: 16 }),
          " Temperaturen"
        ] }),
        h.temperatures.map((w) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => f({ entityId: w.entityId, label: h.name + " · " + w.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: w.label }),
          /* @__PURE__ */ u.jsx("strong", { children: zs(y, w.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, w.id))
      ] }),
      /* @__PURE__ */ u.jsxs("h3", { children: [
        /* @__PURE__ */ u.jsx(J1, { size: 16 }),
        " Verbindungen (",
        b.length,
        ")"
      ] }),
      b.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      b.map((w) => {
        const B = o.devices.find((C) => C.id === (w.fromId === h.id ? w.toId : w.fromId));
        return /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: w.medium === "electric" ? "Strom" : w.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ u.jsx("strong", { children: (B == null ? void 0 : B.name) || "Verbindung" })
        ] }, w.id);
      }),
      /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Ms = (o, h) => {
  var c;
  const y = o == null ? void 0 : o[h];
  return y && !["unknown", "unavailable"].includes(y.state) ? y.state + ((c = y.attributes) != null && c.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "") : "—";
}, Xm = (o) => o === "wohnhaus" ? vm : ["pv_anlage", "wechselrichter"].includes(o) ? Em : o === "batteriespeicher" ? xm : ["schichtspeicher", "warmwasserspeicher"].includes(o) ? np : mc, Km = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function fp({ d: o, title: h, states: y, onSelect: c }) {
  const f = Xm(o.type), g = o.temperatures.find((b) => b.entityId);
  return /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => c(o.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(f, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      h || o.name,
      /* @__PURE__ */ u.jsx("small", { children: o.type === "wohnhaus" ? "Gebäude" : o.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: o.entityId ? Ms(y, o.entityId) : g ? Ms(y, g.entityId) : "›" })
  ] });
}
function Jm({ w: o, plant: h, states: y, onSelect: c, onSensor: f, time: g }) {
  if (o.enabled === !1) return null;
  const b = h.devices.find((x) => x.id === o.deviceId);
  return o.kind === "device" && b ? /* @__PURE__ */ u.jsx(fp, { d: b, title: o.title || b.name, states: y, onSelect: c }) : o.kind === "clock" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ u.jsx(ip, { size: 15 }),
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
function Wm({ plant: o, states: h, onSelect: y, onSensor: c, onClose: f }) {
  var E;
  const [g, b] = Le.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  Le.useEffect(() => {
    const L = window.setInterval(() => b((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(L);
  }, []);
  const x = o.sidebar, w = o.devices.filter((L) => Km.includes(L.type)), B = o.devices.filter((L) => L.type === "wohnhaus"), C = (x == null ? void 0 : x.showAuto) !== !1;
  return /* @__PURE__ */ u.jsxs("aside", { className: "es-flow-sidebar", style: { width: (x == null ? void 0 : x.width) || 205 }, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(jm, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: f, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ u.jsx(bm, { size: 17 }) })
    ] }),
    /* @__PURE__ */ u.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    C && w.length === 0 && !((E = x == null ? void 0 : x.widgets) != null && E.length) && /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-list", children: [
      C && w.map((L) => /* @__PURE__ */ u.jsx(fp, { d: L, states: h, onSelect: y }, L.id)),
      ((x == null ? void 0 : x.widgets) || []).map((L) => /* @__PURE__ */ u.jsx(Jm, { w: L, plant: o, states: h, onSelect: y, onSensor: c, time: g }, L.id))
    ] }),
    C && B.some((L) => (L.houseAddons || []).some((K) => K.enabled !== !1 && K.kind !== "pv")) && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ u.jsx("h4", { children: "Gebäude" }),
      B.flatMap((L) => (L.houseAddons || []).filter((K) => K.enabled !== !1 && K.kind !== "pv").map((K) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => K.entityId ? c({ entityId: K.entityId, label: K.label }) : y(L.id), children: [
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
function Fm({ template: o, onAdd: h, style: y, opacity: c }) {
  const f = ["schichtspeicher", "warmwasserspeicher"].includes(o.id);
  return /* @__PURE__ */ u.jsxs("div", { className: "studio-graphic-card", children: [
    /* @__PURE__ */ u.jsx("div", { className: "studio-graphic-art", children: /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 115", role: "img", "aria-label": o.label, children: /* @__PURE__ */ u.jsxs("g", { opacity: c, children: [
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
  const [y, c] = Le.useState("free"), [f, g] = Le.useState(1);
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
      /* @__PURE__ */ u.jsx("div", { className: "studio-gallery-choices", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([b, x]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: y === b ? "active" : "", onClick: () => c(b), children: x }, b)) }),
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
        const w = ma.find((B) => B.id === x);
        return w ? /* @__PURE__ */ u.jsx(Fm, { template: w, onAdd: h, style: y, opacity: f }, x) : null;
      }) })
    ] }, b.name)) })
  ] });
}
const Li = () => {
  var o;
  return ((o = crypto.randomUUID) == null ? void 0 : o.call(crypto)) || Math.random().toString(36).slice(2);
}, oc = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, rc = (o, h) => ["wohnhaus", "gebaude"].includes(o) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(o) ? "display" : h, cc = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, dc = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, Ss = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, P1 = (o) => o === "schichtspeicher" || o === "warmwasserspeicher";
function ep({ value: o, min: h, max: y, onCommit: c }) {
  const [f, g] = Le.useState(String(Math.round(o)));
  Le.useEffect(() => g(String(Math.round(o))), [o]);
  const b = () => {
    const x = Number(f);
    Number.isFinite(x) ? c(Math.max(h, Math.min(y, x))) : g(String(Math.round(o)));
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
function ex({ plant: o, states: h, onSave: y, onClose: c, forceSave: f = !1 }) {
  var Zn, Qn, Mt, Xn, qi, Zi, xa, Kn, Qi, Jn, Wn;
  const [g, b] = ke.useState(() => structuredClone(o)), [x, w] = ke.useState(null), [B, C] = ke.useState(null), [E, L] = ke.useState(null), [K, pe] = ke.useState(!1), [me, F] = ke.useState([]), [ce, be] = ke.useState(!1), [Oe, Ge] = ke.useState(!1), [Xe, Te] = ke.useState(null), [ue, oe] = ke.useState(null), [Ke, ie] = ke.useState("all"), [we, Je] = ke.useState(""), [Ve, Ie] = ke.useState(!1), [Ye, Q] = ke.useState(!1), [ae, J] = ke.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [Ne, Ee] = ke.useState(!0), [We, Pe] = ke.useState(!0), [Kt, z] = ke.useState(!1), [R, P] = ke.useState(!1), ee = ke.useMemo(() => Object.entries(h || {}).filter(([d]) => d.startsWith("sensor.") || d.startsWith("binary_sensor.") || d.startsWith("switch.") || d.startsWith("number.")).slice(0, 2e3), [h]), xe = ke.useMemo(() => ma.filter((d) => (Ke === "all" || rc(d.id, d.kind) === Ke) && d.label.toLowerCase().includes(we.toLowerCase())), [Ke, we]), H = g.devices.find((d) => d.id === x), ne = g.lines.find((d) => d.id === B), X = (g.freeLines || []).find((d) => d.id === E), j = (d) => {
    b((m) => d(m)), Ie(!0);
  }, S = (d) => {
    x && j((m) => ({ ...m, devices: m.devices.map((T) => T.id === x ? { ...T, ...d } : T) }));
  }, G = (d) => {
    B && j((m) => ({ ...m, lines: m.lines.map((T) => T.id === B ? { ...T, ...d } : T) }));
  }, W = (d) => {
    E && j((m) => ({ ...m, freeLines: (m.freeLines || []).map((T) => T.id === E ? { ...T, ...d } : T) }));
  }, q = (d) => j((m) => {
    var T, V, de;
    return { ...m, sidebar: { width: ((T = m.sidebar) == null ? void 0 : T.width) || 205, widgets: ((V = m.sidebar) == null ? void 0 : V.widgets) || [], showAuto: ((de = m.sidebar) == null ? void 0 : de.showAuto) ?? !0, ...d } };
  }), Y = (d, m) => {
    var T;
    return q({ widgets: (((T = g.sidebar) == null ? void 0 : T.widgets) || []).map((V) => V.id === d ? { ...V, ...m } : V) });
  }, te = async (d, m) => {
    if (!(!H || H.type !== "wohnhaus")) {
      if (!m.type.startsWith("image/")) {
        J("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const T = URL.createObjectURL(m), V = new Image();
        try {
          V.src = T, await V.decode();
        } finally {
          URL.revokeObjectURL(T);
        }
        const de = Math.min(1, 1600 / Math.max(V.naturalWidth, V.naturalHeight)), Ae = document.createElement("canvas");
        Ae.width = Math.round(V.naturalWidth * de), Ae.height = Math.round(V.naturalHeight * de);
        const ft = Ae.getContext("2d");
        if (!ft) throw Error("Canvas nicht verfügbar");
        ft.drawImage(V, 0, 0, Ae.width, Ae.height);
        const xt = Ae.toDataURL("image/jpeg", 0.84);
        if (xt.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        S({ houseImages: { ...H.houseImages, [d]: xt } }), J((d === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (T) {
        J("Bild konnte nicht geladen werden: " + (T instanceof Error ? T.message : "Dateifehler"));
      }
    }
  }, ye = (d, m) => {
    if (!H) return;
    const T = H.ports.map((V) => V.id === d ? { ...V, ...m } : V);
    S({ ports: T });
  }, st = (d, m) => {
    H && S({ temperatures: H.temperatures.map((T) => T.id === d ? { ...T, ...m } : T) });
  }, dt = (d) => {
    const m = g.devices.length, T = g.devices.find((Ae) => Ae.id === x && Ae.type === "gebaude"), V = d !== "gebaude" && d !== "wohnhaus" ? T : void 0, de = rp(d, V ? V.x + 70 : 55 + m % 5 * 170, V ? V.y + 95 : 65 + Math.floor(m / 5) % 3 * 160);
    V && (de.parentId = V.id), j((Ae) => ({ ...Ae, devices: [...Ae.devices, de] })), w(de.id), C(null), L(null), be(!1), Pe(!0), J("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, ot = (d, m) => {
    if (!ue) {
      oe({ device: d, port: m }), J("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const T = I1(g, ue.device, ue.port, d, m);
      j((V) => ({ ...V, lines: [...V.lines, T] })), C(T.id), L(null), w(null), be(!1), J("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (T) {
      J(T instanceof Error ? T.message : "Verbindung nicht möglich");
    }
    oe(null);
  }, Jt = async () => {
    Q(!0);
    try {
      await y(Yn(g)), Ie(!1), c();
    } catch (d) {
      J("Speichern fehlgeschlagen: " + (d instanceof Error ? d.message : "Bitte erneut versuchen"));
    } finally {
      Q(!1);
    }
  }, dl = () => {
    H ? (j((d) => ({ ...d, lines: d.lines.filter((m) => m.fromId !== H.id && m.toId !== H.id), devices: d.devices.filter((m) => m.id !== H.id).map((m) => m.parentId === H.id ? { ...m, parentId: void 0 } : m) })), w(null)) : ne ? (j((d) => ({ ...d, lines: d.lines.filter((m) => m.id !== ne.id) })), C(null)) : X && (j((d) => ({ ...d, freeLines: (d.freeLines || []).filter((m) => m.id !== X.id) })), L(null));
  }, Ui = () => {
    const d = new Blob([JSON.stringify(g, null, 2)], { type: "application/json" }), m = URL.createObjectURL(d), T = document.createElement("a");
    T.href = m, T.download = "energy-studio-anlage.json", T.click(), setTimeout(() => URL.revokeObjectURL(m), 2e3);
  }, Ya = async (d) => {
    var T;
    const m = (T = d.currentTarget.files) == null ? void 0 : T[0];
    if (m) {
      try {
        const V = Yn(JSON.parse(await m.text()));
        b(V), Ie(!0), w(null), C(null), oe(null), J("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (V) {
        J(V instanceof Error ? V.message : "Ungültige JSON-Datei");
      }
      d.currentTarget.value = "";
    }
  }, Vl = (d, m) => {
    ne && G({ sensors: ne.sensors.map((T) => T.id === d ? { ...T, ...m } : T) });
  }, qn = () => {
    var m;
    if (!H) return;
    const d = ((m = ma.find((T) => T.id === H.type)) == null ? void 0 : m.kind) === "electric" ? "electric" : "thermal";
    S({ ports: [...H.ports, { id: Li(), label: "Neuer Anschluss", medium: d, role: "neutral", side: "right", height: 50 }] });
  }, fl = (d) => {
    H && (S({ ports: H.ports.filter((m) => m.id !== d) }), j((m) => ({ ...m, lines: m.lines.filter((T) => !(T.fromId === H.id && T.fromPort === d) && !(T.toId === H.id && T.toPort === d)) })));
  }, Hi = (d, m, T, V) => {
    try {
      const de = I1(g, d, m, T, V);
      j((Ae) => ({ ...Ae, lines: [...Ae.lines, de] })), C(de.id), w(null), oe(null), Pe(!0), J("Verbindung erstellt");
    } catch (de) {
      J(de instanceof Error ? de.message : "Verbindung nicht möglich");
    }
  }, Ri = (d) => {
    pe(!1), F([]), C(d), L(null), w(null), be(!1), Pe(!0);
  }, Ts = (d) => {
    pe(!1), F([]), L(d), C(null), w(null), be(!1), Pe(!0);
  }, Bi = (d) => {
    if (d.length < 2) return;
    const m = d.slice(0, 40).map((V) => ({ x: Math.round(V.x), y: Math.round(V.y) })), T = { id: Li(), name: "Neonleitung", color: "#6ad9ff", width: 3, glow: !0, points: m };
    j((V) => ({ ...V, freeLines: [...V.freeLines || [], T] })), L(T.id), C(null), w(null), pe(!1), F([]), Pe(!0), J("Neonleitung direkt im Hausbild gezeichnet. Farbe und Stärke rechts einstellen. Danach Speichern.");
  }, Gi = () => {
    if (me.length < 2) {
      J("Mindestens zwei Stellen im Bild anklicken oder mit gedrückter Maus eine Linie zeichnen.");
      return;
    }
    Bi(me);
  }, Vi = () => {
    pe(!0), F([]), w(null), C(null), L(null), oe(null), be(!1), J("ZEICHNEN: Auf das Hausbild klicken für Eckpunkte oder mit gedrückter Maustaste eine Linie frei ziehen. Anschließend „Fertig“.");
  }, Yi = (d) => {
    pe(!1), F([]), w(d), C(null), L(null), be(!1), Pe(!0);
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
        be(!0), w(null), C(null), L(null), Pe(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ u.jsx("button", { title: "Im Hausbild frei zeichnen", className: K ? "studio-active" : "", onClick: K ? () => {
        pe(!1), F([]), J("Zeichnen abgebrochen.");
      } : Vi, type: "button", children: K ? "✕ Zeichnen abbrechen" : "✎ Leitung zeichnen" }),
      K && /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-save", onClick: Gi, disabled: me.length < 2, children: "✓ Leitung fertig" }),
      K && me.length > 0 && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => F((d) => d.slice(0, -1)), children: "↶ Letzter Punkt" }),
      /* @__PURE__ */ u.jsx("button", { title: "Anlage als JSON sichern", onClick: Ui, type: "button", children: "↓" }),
      /* @__PURE__ */ u.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ u.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (d) => {
          Ya(d);
        } })
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (b({ schema: 2, name: g.name, devices: [], lines: [] }), Ie(!0), w(null), C(null), oe(null), J("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-save", type: "button", onClick: Jt, disabled: !Ve && !f || Ye, children: Ye ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-close", type: "button", onClick: c, children: "Schließen" })
    ] }),
    Oe ? /* @__PURE__ */ u.jsx(Pm, { onClose: () => Ge(!1), onAdd: (d) => {
      dt(d), Ge(!1);
    } }) : /* @__PURE__ */ u.jsxs("div", { className: "studio-panels", children: [
      Ne && /* @__PURE__ */ u.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ u.jsx("span", { className: "studio-palette-count", children: xe.length })
        ] }),
        /* @__PURE__ */ u.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: we, onChange: (d) => Je(d.target.value) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-category-nav", children: Object.entries(oc).map(([d, m]) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: Ke === d ? "active" : "", onClick: () => ie(d), children: [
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
          /* @__PURE__ */ u.jsx("div", { className: "studio-catalog-items", children: xe.filter((m) => d === "results" || rc(m.id, m.kind) === d).map((m) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => dt(m.id), children: [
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
          dp,
          {
            plant: g,
            states: h,
            editing: !0,
            selectedDevice: x,
            selectedLine: B,
            selectedFreeLine: E,
            drawing: K,
            drawingPoints: me,
            onDrawPoint: (d) => F((m) => m.length < 40 ? [...m, d] : m),
            onDrawStroke: (d) => Bi(d),
            onPickFreeLine: Ts,
            onMoveFreePoint: (d, m, T) => j((V) => ({ ...V, freeLines: (V.freeLines || []).map((de) => de.id === d ? { ...de, points: de.points.map((Ae, ft) => ft === m ? T : Ae) } : de) })),
            onPickHouseAddon: (d, m) => {
              w(d), Te(m), be(!1), Pe(!0);
            },
            onMoveHouseAddon: (d, m, T, V) => j((de) => ({ ...de, devices: de.devices.map((Ae) => Ae.id === d ? { ...Ae, houseAddons: (Ae.houseAddons || []).map((ft) => ft.id === m ? { ...ft, x: T, y: V } : ft) } : Ae) })),
            onPickDevice: Yi,
            onPickLine: Ri,
            onPickPort: ot,
            onConnectPorts: Hi,
            portEditing: R && !!x,
            onMovePort: (d, m, T, V) => j((de) => ({ ...de, devices: de.devices.map((Ae) => Ae.id === d ? { ...Ae, ports: Ae.ports.map((ft) => ft.id === m ? { ...ft, side: T, height: V } : ft) } : Ae) })),
            onPickLineSensor: (d, m) => {
              C(d), Pe(!0);
            },
            onMoveDevice: (d, m, T) => j((V) => {
              const de = V.devices.find((xt) => xt.id === d);
              if (!de) return V;
              const Ae = m - de.x, ft = T - de.y;
              return { ...V, devices: V.devices.map((xt) => xt.id === d ? { ...xt, x: m, y: T } : de.type === "gebaude" && xt.parentId === d ? { ...xt, x: xt.x + Ae, y: xt.y + ft } : xt) };
            }),
            onAssignParent: (d, m) => j((T) => ({ ...T, devices: T.devices.map((V) => V.id === d ? { ...V, parentId: m } : V) })),
            onResizeDevice: (d, m, T) => j((V) => ({ ...V, devices: V.devices.map((de) => de.id === d ? { ...de, width: m, height: T } : de) })),
            onMoveWaypoint: (d, m, T) => j((V) => ({ ...V, lines: V.lines.map((de) => de.id === d ? { ...de, waypoints: de.waypoints.map((Ae, ft) => ft === m ? T : Ae) } : de) })),
            onAddWaypoint: (d, m) => j((T) => ({ ...T, lines: T.lines.map((V) => V.id === d ? { ...V, waypoints: [...V.waypoints, m] } : V) }))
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
            ((Zn = g.sidebar) == null ? void 0 : Zn.width) || 205,
            " px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((Qn = g.sidebar) == null ? void 0 : Qn.width) || 205, onChange: (d) => q({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: ((Mt = g.sidebar) == null ? void 0 : Mt.showAuto) !== !1, onChange: (d) => q({ showAuto: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const d = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            q({ showAuto: !1, widgets: g.devices.filter((m) => d.includes(m.type)).map((m) => ({ id: Li(), kind: "device", title: m.name, deviceId: m.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((d) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => {
            var m;
            return q({ widgets: [...((m = g.sidebar) == null ? void 0 : m.widgets) || [], { id: Li(), kind: d, title: d === "device" ? "Gerät" : d === "sensor" ? "Livewert" : d === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            d === "device" ? "Gerät" : d === "sensor" ? "Sensor" : d === "clock" ? "Uhrzeit" : "Text"
          ] }, d)) }),
          (((Xn = g.sidebar) == null ? void 0 : Xn.widgets) || []).map((d, m) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsxs("strong", { children: [
                m + 1,
                ". ",
                d.title
              ] }),
              /* @__PURE__ */ u.jsx("button", { title: "Entfernen", type: "button", onClick: () => q({ widgets: g.sidebar.widgets.filter((T) => T.id !== d.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (T) => Y(d.id, { enabled: T.target.checked }) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ u.jsx("input", { value: d.title, onChange: (T) => Y(d.id, { title: T.target.value }) })
            ] }),
            d.kind === "device" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ u.jsxs("select", { value: d.deviceId || "", onChange: (T) => Y(d.id, { deviceId: T.target.value }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "Bitte auswählen" }),
                g.devices.map((T) => /* @__PURE__ */ u.jsx("option", { value: T.id, children: T.name }, T.id))
              ] })
            ] }),
            d.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (T) => Y(d.id, { entityId: T.target.value }) })
            ] }),
            d.kind === "text" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ u.jsx("textarea", { rows: 3, value: d.text || "", maxLength: 400, onChange: (T) => Y(d.id, { text: T.target.value }) })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: m === 0, onClick: () => {
                const T = [...g.sidebar.widgets];
                [T[m - 1], T[m]] = [T[m], T[m - 1]], q({ widgets: T });
              }, children: "↑" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: m === g.sidebar.widgets.length - 1, onClick: () => {
                const T = [...g.sidebar.widgets];
                [T[m], T[m + 1]] = [T[m + 1], T[m]], q({ widgets: T });
              }, children: "↓" })
            ] })
          ] }, d.id))
        ] }) : H ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: (qi = ma.find((d) => d.id === H.type)) == null ? void 0 : qi.label }),
          H.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ u.jsxs("select", { value: H.parentId || "", onChange: (d) => S({ parentId: d.target.value || void 0 }), children: [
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
                var T;
                const m = (T = d.currentTarget.files) == null ? void 0 : T[0];
                m && te("day", m), d.currentTarget.value = "";
              } })
            ] }),
            ((Zi = H.houseImages) == null ? void 0 : Zi.day) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => S({ houseImages: { ...H.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (d) => {
                var T;
                const m = (T = d.currentTarget.files) == null ? void 0 : T[0];
                m && te("night", m), d.currentTarget.value = "";
              } })
            ] }),
            ((xa = H.houseImages) == null ? void 0 : xa.night) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => S({ houseImages: { ...H.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ u.jsxs("select", { value: ((Kn = H.houseImages) == null ? void 0 : Kn.mode) || "auto", onChange: (d) => S({ houseImages: { ...H.houseImages, mode: d.target.value } }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ u.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ u.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((Qi = H.houseImages) == null ? void 0 : Qi.mode) || "auto") === "auto" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Jn = H.houseImages) == null ? void 0 : Jn.dayFrom) ?? 7, onChange: (d) => S({ houseImages: { ...H.houseImages, dayFrom: Math.min(23, Math.max(0, Number(d.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Wn = H.houseImages) == null ? void 0 : Wn.nightFrom) ?? 19, onChange: (d) => S({ houseImages: { ...H.houseImages, nightFrom: Math.min(23, Math.max(0, Number(d.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ u.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ u.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: Object.keys(dc).filter((d) => d !== "pv").map((d) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => S({ houseAddons: [...H.houseAddons || [], { id: Li(), kind: d, label: dc[d] + " " + ((H.houseAddons || []).filter((m) => m.kind === d).length + 1), x: d === "sensor" ? 45 : d === "wallbox" ? 79 : d === "klima" ? 65 : d === "grid" ? 10 : 65, y: d === "sensor" ? 48 : d === "wallbox" ? 70 : d === "klima" ? 74 : d === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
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
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, label: m.target.value } : T) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.enabled !== !1, onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, enabled: m.target.checked } : T) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: d.x, onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, x: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : T) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: d.y, onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, y: Math.min(100, Math.max(0, Number(m.target.value) || 0)) } : T) }) })
                ] })
              ] }),
              d.kind !== "sensor" && d.kind !== "pv" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Symbolgröße ",
                d.size || 1,
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: d.size || 1, onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, size: Number(m.target.value) } : T) }) })
              ] }),
              d.kind !== "sensor" && /* @__PURE__ */ u.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "Sockel"], ["frame", "Rahmen"]].map(([m, T]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: (d.visualStyle || "free") === m ? "active" : "", onClick: () => S({ houseAddons: H.houseAddons.map((V) => V.id === d.id ? { ...V, visualStyle: m } : V) }), children: T }, m)) }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Deckkraft: ",
                Math.round((d.visualOpacity ?? 1) * 100),
                " %",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((d.visualOpacity ?? 1) * 100), onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, visualOpacity: Number(m.target.value) / 100 } : T) }) })
              ] }),
              d.kind !== "sensor" && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Objektschatten" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: d.visualShadow !== !1, onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, visualShadow: m.target.checked } : T) }) })
              ] }),
              d.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, display: m.target.value } : T) }), children: Object.entries(Ss).map(([m, T]) => /* @__PURE__ */ u.jsx("option", { value: m, children: T }, m)) })
              ] }),
              d.kind === "pv" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "12", value: d.cols || 4, onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, cols: Math.min(12, Math.max(1, Number(m.target.value) || 1)) } : T) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "8", value: d.rows || 2, onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, rows: Math.min(8, Math.max(1, Number(m.target.value) || 1)) } : T) }) })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: d.entityId || "", onChange: (m) => S({ houseAddons: H.houseAddons.map((T) => T.id === d.id ? { ...T, entityId: m.target.value } : T) }) })
              ] }),
              /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: () => S({ houseAddons: H.houseAddons.filter((m) => m.id !== d.id) }), children: "Element entfernen" })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Darstellung" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-presentation", children: [["free", "Freigestellt"], ["platform", "3D-Sockel"], ["frame", "Rahmen"]].map(([d, m]) => /* @__PURE__ */ u.jsx("button", { type: "button", className: (H.visualStyle || "free") === d ? "active" : "", onClick: () => S({ visualStyle: d }), children: m }, d)) }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Deckkraft: ",
            Math.round((H.visualOpacity ?? 1) * 100),
            " %",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "10", max: "100", step: "5", value: Math.round((H.visualOpacity ?? 1) * 100), onChange: (d) => S({ visualOpacity: Number(d.target.value) / 100 }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Weicher Objektschatten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: H.visualShadow !== !1, onChange: (d) => S({ visualShadow: d.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("small", { children: "Freigestellt: nur das Objekt. Sockel: 3D-Plattform. Rahmen: dunkle Glas-Kachel. Alle Einstellungen gelten nur für dieses Objekt." }),
          /* @__PURE__ */ u.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: H.name, onChange: (d) => S({ name: d.target.value }) })
          ] }),
          H.entityId && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ u.jsx("select", { value: H.display || "value", onChange: (d) => S({ display: d.target.value }), children: Object.entries(Ss).map(([d, m]) => /* @__PURE__ */ u.jsx("option", { value: d, children: m }, d)) })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ u.jsx(ep, { value: H.width, min: 65, max: 800, onCommit: (d) => S({ width: d }) }, H.id + "-w")
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ u.jsx(ep, { value: H.height, min: 70, max: 650, onCommit: (d) => S({ height: d }) }, H.id + "-h")
            ] })
          ] }),
          (P1(H.type) || H.type === "wassertank") && /* @__PURE__ */ u.jsxs("label", { children: [
            H.type === "wassertank" ? "Tankvolumen (L)" : "Speichervolumen (L)",
            /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", value: H.volumeLiters || 0, onChange: (d) => S({ volumeLiters: Number(d.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(H.type) && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: H.showStatus !== !1, onChange: (d) => S({ showStatus: d.target.checked }) })
          ] }),
          H.type === "wassertank" && /* @__PURE__ */ u.jsx("small", { children: "Regenwasser-/Brauchwassertank. Der Hauptsensor kann z. B. sensor.regenwasser_fuellstand (%, L oder m³) sein." }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            H.type === "wassertank" ? "Füllstandsensor" : "Hauptsensor",
            " ",
            /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: H.entityId || "", onChange: (d) => S({ entityId: d.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", className: "studio-section-toggle" + (R ? " active" : ""), onClick: () => P((d) => !d), children: [
            "◎ Anschlüsse (",
            H.ports.length,
            ") ",
            R ? "· Ziehen aktiv" : "⌄"
          ] }),
          R && /* @__PURE__ */ u.jsxs("div", { className: "studio-collapsible", children: [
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
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: qn, children: "＋ Anschluss" })
          ] }),
          P1(H.type) && /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              H.temperatures.length,
              ")"
            ] }),
            H.temperatures.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => S({ temperatures: H.temperatures.filter((m) => m.id !== d.id) }), title: "Messpunkt entfernen", children: "×" })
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
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (m) => st(d.id, { display: m.target.value }), children: Object.entries(Ss).map(([m, T]) => /* @__PURE__ */ u.jsx("option", { value: m, children: T }, m)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Messhöhe ",
                d.height,
                "% (0% oben)",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: d.height, onChange: (m) => st(d.id, { height: Number(m.target.value) }) })
              ] })
            ] }, d.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => S({ temperatures: [...H.temperatures, { id: Li(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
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
            /* @__PURE__ */ u.jsx("button", { type: "button", disabled: X.points.length <= 2, onClick: () => W({ points: X.points.filter((T, V) => V !== m) }), children: "×" })
          ] }) }, m)),
          /* @__PURE__ */ u.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: dl, children: "Leitung entfernen" })
        ] }) : ne ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            ne.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          ne.medium === "thermal" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ u.jsxs("select", { value: ne.role, onChange: (d) => G({ role: d.target.value }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Dicke der Leitung: ",
            ne.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: ne.width, onChange: (d) => G({ width: Number(d.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const d = g.devices.find((T) => T.id === ne.fromId), m = g.devices.find((T) => T.id === ne.toId);
            G({ waypoints: [...ne.waypoints, { x: (((d == null ? void 0 : d.x) || 0) + ((m == null ? void 0 : m.x) || 400)) / 2, y: (((d == null ? void 0 : d.y) || 0) + ((m == null ? void 0 : m.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          ne.waypoints.map((d, m) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              m + 1,
              ": ",
              Math.round(d.x),
              " / ",
              Math.round(d.y)
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ waypoints: ne.waypoints.filter((T, V) => V !== m) }), children: "×" })
          ] }, m)),
          /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "◎ Sensoren (",
              ne.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G(Gm(ne)), children: "＋ Sensor an Leitung" }),
            ne.sensors.map((d) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: d.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ sensors: ne.sensors.filter((m) => m.id !== d.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: d.label, onChange: (m) => Vl(d.id, { label: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", value: d.entityId, placeholder: "sensor.vorlauf", onChange: (m) => Vl(d.id, { entityId: m.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: d.display || "value", onChange: (m) => Vl(d.id, { display: m.target.value }), children: Object.entries(Ss).map(([m, T]) => /* @__PURE__ */ u.jsx("option", { value: m, children: T }, m)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(d.position * 100),
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(d.position * 100), onChange: (m) => Vl(d.id, { position: Number(m.target.value) / 100 }) })
              ] })
            ] }, d.id))
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: dl, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ u.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ u.jsx("datalist", { id: "studio-entities", children: ee.map(([d, m]) => {
          var T;
          return /* @__PURE__ */ u.jsx("option", { value: d, label: ((T = m.attributes) == null ? void 0 : T.friendly_name) || d }, d);
        }) }),
        Kt && /* @__PURE__ */ u.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ u.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ u.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => z((d) => !d), children: Kt ? "Legende ausblenden" : "Legende zeigen" })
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
      return h.devices.length === 7 && h.pipes.length === 5 && h.devices.every((c) => {
        var g;
        const f = op.devices.find((b) => b.id === c.id);
        return f && f.type === c.type && f.name === c.name && f.x === c.x && f.y === c.y && !((g = c.bindings) != null && g.primary);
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
      const y = Yn(JSON.parse(h));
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
  var c, f;
  if (!h) return "–";
  const y = (c = o == null ? void 0 : o.states) == null ? void 0 : c[h];
  return !y || ["unknown", "unavailable"].includes(y.state) ? "–" : y.state + ((f = y.attributes) != null && f.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
}
function ax({ config: o, hass: h }) {
  var Ke;
  const [y, c] = Le.useState(null), [f, g] = Le.useState(null), b = Le.useRef(null), [x, w] = Le.useState(() => tp(o)), [B, C] = Le.useState(!1), [E, L] = Le.useState(!0), [K, pe] = Le.useState(""), [me, F] = Le.useState("loading"), [ce, be] = Le.useState(!1), Oe = Le.useRef(0), Ge = Le.useRef(null), Xe = o.project_id || "main";
  Le.useEffect(() => {
    let ie = !0;
    const we = tp(o);
    w(we), F("loading"), be(!1), Oe.current = 0;
    const Je = h == null ? void 0 : h.callWS;
    if (!Je) {
      F("local");
      return;
    }
    return Je({ type: "energy_studio/get_plant", project_id: Xe }).then((Ve) => {
      ie && (Oe.current = Ve.revision, Ve.plant && w(Yn(Ve.plant)), be(!Ve.plant && we.devices.length > 0), F("connected"), !Ve.plant && we.devices.length > 0 ? pe("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : pe(""));
    }).catch(() => {
      ie && (F("local"), pe("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      ie = !1;
    };
  }, [Xe, h == null ? void 0 : h.callWS]), Le.useEffect(() => {
    const ie = Ge.current;
    ie && (B && !ie.open && ie.showModal(), !B && ie.open && ie.close());
  }, [B]), Le.useEffect(() => {
    const ie = b.current;
    ie && (f && !ie.open && ie.showModal(), !f && ie.open && ie.close());
  }, [f]);
  const Te = x, ue = async (ie) => {
    const we = Yn(ie), Je = h == null ? void 0 : h.callWS;
    if (Je && me === "connected") {
      const Ve = await Je({
        type: "energy_studio/save_plant",
        project_id: Xe,
        plant: we,
        revision: Oe.current
      });
      Oe.current = Ve.revision, w(we), be(!1);
      try {
        localStorage.setItem(hc(o), JSON.stringify(we));
      } catch {
      }
      pe("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(hc(o), JSON.stringify(we)), w(we), pe("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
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
        x.devices.length > 0 && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => L((ie) => !ie), title: E ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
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
    x.devices.length === 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ u.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ u.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => C(!0), children: "Anlage erstellen" })
    ] }),
    x.devices.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-layout", children: [
      E && /* @__PURE__ */ u.jsx(Wm, { plant: x, states: h == null ? void 0 : h.states, onSelect: g, onSensor: c, onClose: () => L(!1) }),
      /* @__PURE__ */ u.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ u.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ u.jsx(dp, { plant: Te, states: h == null ? void 0 : h.states, hass: h, onOpenSensor: c, onOpenDevice: g }) }) })
    ] }),
    x.devices.length > 0 && /* @__PURE__ */ u.jsx("div", { className: "es-mobile", children: x.devices.map((ie) => /* @__PURE__ */ u.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ u.jsx("span", { children: ie.name }),
      /* @__PURE__ */ u.jsx("small", { children: ie.entityId ? lp(h, ie.entityId) : ie.temperatures.find((we) => we.entityId) ? lp(h, ie.temperatures.find((we) => we.entityId).entityId) : "–" })
    ] }, ie.id)) }),
    K && /* @__PURE__ */ u.jsx("div", { className: "es-hint", children: K }),
    /* @__PURE__ */ u.jsx("dialog", { ref: b, className: "es-object-dialog", onClose: () => g(null), onClick: (ie) => {
      ie.target === ie.currentTarget && g(null);
    }, children: f && x.devices.find((ie) => ie.id === f) && /* @__PURE__ */ u.jsx(
      Qm,
      {
        plant: x,
        device: x.devices.find((ie) => ie.id === f),
        hass: h,
        onClose: () => g(null),
        onSensor: (ie) => {
          g(null), c(ie);
        }
      }
    ) }),
    y && /* @__PURE__ */ u.jsx(Nm, { sensor: y, hass: h, onClose: () => c(null) }),
    /* @__PURE__ */ u.jsx("dialog", { ref: Ge, className: "es-modal-dialog", onClose: () => C(!1), children: B && /* @__PURE__ */ u.jsx(ex, { plant: x, states: h == null ? void 0 : h.states, forceSave: ce, onSave: ue, onClose: () => C(!1) }, Xe) })
  ] }));
}
class ix extends HTMLElement {
  constructor() {
    super();
    Oi(this, "root");
    Oi(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    Oi(this, "homeAssistant");
    Oi(this, "container");
    const y = this.attachShadow({ mode: "open" }), c = document.createElement("style");
    c.textContent = hp + `
` + tx, y.append(c), this.container = document.createElement("div"), y.append(this.container), this.root = fm.createRoot(this.container);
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
    Oi(this, "config", { type: "custom:energy-studio-card", view: "overview" });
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
    const c = document.createElement("div");
    c.className = "es-editor";
    const f = document.createElement("strong");
    f.textContent = "Energy Studio – Kartenoptionen", c.append(f);
    const g = (x, w, B, C) => {
      const E = document.createElement("label");
      E.textContent = x, c.append(E);
      const L = document.createElement("input");
      L.value = w, L.addEventListener("change", () => C(L.value)), c.append(L);
    };
    g("Titel", this.config.title || "Energy Studio", void 0, (x) => this.update({ title: x })), g("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (x) => this.update({ project_id: x }));
    const b = document.createElement("small");
    b.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", c.append(b), this.append(c);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", ix);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", nx);
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.9");
