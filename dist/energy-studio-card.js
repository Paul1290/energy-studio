var $1 = Object.defineProperty;
var F1 = (c, h, b) => h in c ? $1(c, h, { enumerable: !0, configurable: !0, writable: !0, value: b }) : c[h] = b;
var Ln = (c, h, b) => F1(c, typeof h != "symbol" ? h + "" : h, b);
function P1(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var Fr = { exports: {} }, Li = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var U0;
function tp() {
  if (U0) return Li;
  U0 = 1;
  var c = Symbol.for("react.transitional.element"), h = Symbol.for("react.fragment");
  function b(o, d, p) {
    var z = null;
    if (p !== void 0 && (z = "" + p), d.key !== void 0 && (z = "" + d.key), "key" in d) {
      p = {};
      for (var v in d)
        v !== "key" && (p[v] = d[v]);
    } else p = d;
    return d = p.ref, {
      $$typeof: c,
      type: o,
      key: z,
      ref: d !== void 0 ? d : null,
      props: p
    };
  }
  return Li.Fragment = h, Li.jsx = b, Li.jsxs = b, Li;
}
var Pr = { exports: {} }, ut = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var H0;
function ep() {
  if (H0) return ut;
  H0 = 1;
  var c = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), b = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), p = Symbol.for("react.consumer"), z = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), N = Symbol.for("react.suspense"), Y = Symbol.for("react.memo"), U = Symbol.for("react.lazy"), j = Symbol.for("react.activity"), R = Symbol.for("react.view_transition"), Q = Symbol.iterator;
  function dt(g) {
    return g === null || typeof g != "object" ? null : (g = Q && g[Q] || g["@@iterator"], typeof g == "function" ? g : null);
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
  }, F = Object.assign, nt = {};
  function Nt(g, w, D) {
    this.props = g, this.context = w, this.refs = nt, this.updater = D || xt;
  }
  Nt.prototype.isReactComponent = {}, Nt.prototype.setState = function(g, w) {
    if (typeof g != "object" && typeof g != "function" && g != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, g, w, "setState");
  }, Nt.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function jt() {
  }
  jt.prototype = Nt.prototype;
  function Zt(g, w, D) {
    this.props = g, this.context = w, this.refs = nt, this.updater = D || xt;
  }
  var Ht = Zt.prototype = new jt();
  Ht.constructor = Zt, F(Ht, Nt.prototype), Ht.isPureReactComponent = !0;
  var At = Array.isArray;
  function it() {
  }
  var st = { H: null, A: null, T: null, S: null }, kt = Object.prototype.hasOwnProperty;
  function W(g, w, D) {
    var G = D.ref;
    return {
      $$typeof: c,
      type: g,
      key: w,
      ref: G !== void 0 ? G : null,
      props: D
    };
  }
  function St(g, w) {
    return W(g.type, w, g.props);
  }
  function ht(g) {
    return typeof g == "object" && g !== null && g.$$typeof === c;
  }
  function Yt(g) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function(D) {
      return w[D];
    });
  }
  var ze = /\/+/g;
  function Kt(g, w) {
    return typeof g == "object" && g !== null && g.key != null ? Yt("" + g.key) : w.toString(36);
  }
  function q(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (typeof g.status == "string" ? g.then(it, it) : (g.status = "pending", g.then(
          function(w) {
            g.status === "pending" && (g.status = "fulfilled", g.value = w);
          },
          function(w) {
            g.status === "pending" && (g.status = "rejected", g.reason = w);
          }
        )), g.status) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
        }
    }
    throw g;
  }
  function P(g, w, D, G, I) {
    var ct = typeof g;
    (ct === "undefined" || ct === "boolean") && (g = null);
    var rt = !1;
    if (g === null) rt = !0;
    else
      switch (ct) {
        case "bigint":
        case "string":
        case "number":
          rt = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case c:
            case h:
              rt = !0;
              break;
            case U:
              return rt = g._init, P(
                rt(g._payload),
                w,
                D,
                G,
                I
              );
          }
      }
    if (rt)
      return I = I(g), rt = G === "" ? "." + Kt(g, 0) : G, At(I) ? (D = "", rt != null && (D = rt.replace(ze, "$&/") + "/"), P(I, w, D, "", function(Ee) {
        return Ee;
      })) : I != null && (ht(I) && (I = St(
        I,
        D + (I.key == null || g && g.key === I.key ? "" : ("" + I.key).replace(
          ze,
          "$&/"
        ) + "/") + rt
      )), w.push(I)), 1;
    rt = 0;
    var K = G === "" ? "." : G + ":";
    if (At(g))
      for (var lt = 0; lt < g.length; lt++)
        G = g[lt], ct = K + Kt(G, lt), rt += P(
          G,
          w,
          D,
          ct,
          I
        );
    else if (lt = dt(g), typeof lt == "function")
      for (g = lt.call(g), lt = 0; !(G = g.next()).done; )
        G = G.value, ct = K + Kt(G, lt++), rt += P(
          G,
          w,
          D,
          ct,
          I
        );
    else if (ct === "object") {
      if (typeof g.then == "function")
        return P(
          q(g),
          w,
          D,
          G,
          I
        );
      throw w = String(g), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return rt;
  }
  function tt(g, w, D) {
    if (g == null) return g;
    var G = [], I = 0;
    return P(g, G, "", "", function(ct) {
      return w.call(D, ct, I++);
    }), G;
  }
  function zt(g) {
    if (g._status === -1) {
      var w = g._result, D = w();
      D.then(
        function(G) {
          (g._status === 0 || g._status === -1) && (g._status = 1, g._result = G, D.status === void 0 && (D.status = "fulfilled", D.value = G));
        },
        function(G) {
          (g._status === 0 || g._status === -1) && (g._status = 2, g._result = G, D.status === void 0 && (D.status = "rejected", D.reason = G));
        }
      ), g._status === -1 && (g._status = 0, g._result = D);
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var vt = typeof reportError == "function" ? reportError : function(g) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof g == "object" && g !== null && typeof g.message == "string" ? String(g.message) : String(g),
        error: g
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", g);
      return;
    }
    console.error(g);
  };
  function B(g) {
    var w = st.T, D = {};
    D.types = w !== null ? w.types : null, st.T = D;
    try {
      var G = g(), I = st.S;
      I !== null && I(D, G), typeof G == "object" && G !== null && typeof G.then == "function" && G.then(it, vt);
    } catch (ct) {
      vt(ct);
    } finally {
      w !== null && D.types !== null && (w.types = D.types), st.T = w;
    }
  }
  function H(g) {
    var w = st.T;
    if (w !== null) {
      var D = w.types;
      D === null ? w.types = [g] : D.indexOf(g) === -1 && D.push(g);
    } else B(H.bind(null, g));
  }
  var C = {
    map: tt,
    forEach: function(g, w, D) {
      tt(
        g,
        function() {
          w.apply(this, arguments);
        },
        D
      );
    },
    count: function(g) {
      var w = 0;
      return tt(g, function() {
        w++;
      }), w;
    },
    toArray: function(g) {
      return tt(g, function(w) {
        return w;
      }) || [];
    },
    only: function(g) {
      if (!ht(g))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return g;
    }
  };
  return ut.Activity = j, ut.Children = C, ut.Component = Nt, ut.Fragment = b, ut.Profiler = d, ut.PureComponent = Zt, ut.StrictMode = o, ut.Suspense = N, ut.ViewTransition = R, ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = st, ut.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(g) {
      return st.H.useMemoCache(g);
    }
  }, ut.addTransitionType = H, ut.cache = function(g) {
    return function() {
      return g.apply(null, arguments);
    };
  }, ut.cacheSignal = function() {
    return null;
  }, ut.cloneElement = function(g, w, D) {
    if (g == null)
      throw Error(
        "The argument must be a React element, but you passed " + g + "."
      );
    var G = F({}, g.props), I = g.key;
    if (w != null)
      for (ct in w.key !== void 0 && (I = "" + w.key), w)
        !kt.call(w, ct) || ct === "key" || ct === "__self" || ct === "__source" || ct === "ref" && w.ref === void 0 || (G[ct] = w[ct]);
    var ct = arguments.length - 2;
    if (ct === 1) G.children = D;
    else if (1 < ct) {
      for (var rt = Array(ct), K = 0; K < ct; K++)
        rt[K] = arguments[K + 2];
      G.children = rt;
    }
    return W(g.type, I, G);
  }, ut.createContext = function(g) {
    return g = {
      $$typeof: z,
      _currentValue: g,
      _currentValue2: g,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, g.Provider = g, g.Consumer = {
      $$typeof: p,
      _context: g
    }, g;
  }, ut.createElement = function(g, w, D) {
    var G, I = {}, ct = null;
    if (w != null)
      for (G in w.key !== void 0 && (ct = "" + w.key), w)
        kt.call(w, G) && G !== "key" && G !== "__self" && G !== "__source" && (I[G] = w[G]);
    var rt = arguments.length - 2;
    if (rt === 1) I.children = D;
    else if (1 < rt) {
      for (var K = Array(rt), lt = 0; lt < rt; lt++)
        K[lt] = arguments[lt + 2];
      I.children = K;
    }
    if (g && g.defaultProps)
      for (G in rt = g.defaultProps, rt)
        I[G] === void 0 && (I[G] = rt[G]);
    return W(g, ct, I);
  }, ut.createRef = function() {
    return { current: null };
  }, ut.forwardRef = function(g) {
    return { $$typeof: v, render: g };
  }, ut.isValidElement = ht, ut.lazy = function(g) {
    return {
      $$typeof: U,
      _payload: { _status: -1, _result: g },
      _init: zt
    };
  }, ut.memo = function(g, w) {
    return {
      $$typeof: Y,
      type: g,
      compare: w === void 0 ? null : w
    };
  }, ut.startTransition = B, ut.unstable_useCacheRefresh = function() {
    return st.H.useCacheRefresh();
  }, ut.use = function(g) {
    return st.H.use(g);
  }, ut.useActionState = function(g, w, D) {
    return st.H.useActionState(g, w, D);
  }, ut.useCallback = function(g, w) {
    return st.H.useCallback(g, w);
  }, ut.useContext = function(g) {
    return st.H.useContext(g);
  }, ut.useDebugValue = function() {
  }, ut.useDeferredValue = function(g, w) {
    return st.H.useDeferredValue(g, w);
  }, ut.useEffect = function(g, w) {
    return st.H.useEffect(g, w);
  }, ut.useEffectEvent = function(g) {
    return st.H.useEffectEvent(g);
  }, ut.useId = function() {
    return st.H.useId();
  }, ut.useImperativeHandle = function(g, w, D) {
    return st.H.useImperativeHandle(g, w, D);
  }, ut.useInsertionEffect = function(g, w) {
    return st.H.useInsertionEffect(g, w);
  }, ut.useLayoutEffect = function(g, w) {
    return st.H.useLayoutEffect(g, w);
  }, ut.useMemo = function(g, w) {
    return st.H.useMemo(g, w);
  }, ut.useOptimistic = function(g, w) {
    return st.H.useOptimistic(g, w);
  }, ut.useReducer = function(g, w, D) {
    return st.H.useReducer(g, w, D);
  }, ut.useRef = function(g) {
    return st.H.useRef(g);
  }, ut.useState = function(g) {
    return st.H.useState(g);
  }, ut.useSyncExternalStore = function(g, w, D) {
    return st.H.useSyncExternalStore(
      g,
      w,
      D
    );
  }, ut.useTransition = function() {
    return st.H.useTransition();
  }, ut.version = "19.3.1", ut;
}
var R0;
function oo() {
  return R0 || (R0 = 1, Pr.exports = ep()), Pr.exports;
}
var L0;
function lp() {
  return L0 || (L0 = 1, Fr.exports = tp()), Fr.exports;
}
var u = lp(), Gt = oo();
const Lt = /* @__PURE__ */ P1(Gt);
var to = { exports: {} }, ki = {}, eo = { exports: {} }, lo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var k0;
function ap() {
  return k0 || (k0 = 1, (function(c) {
    function h(q, P) {
      var tt = q.length;
      q.push(P);
      t: for (; 0 < tt; ) {
        var zt = tt - 1 >>> 1, vt = q[zt];
        if (0 < d(vt, P))
          q[zt] = P, q[tt] = vt, tt = zt;
        else break t;
      }
    }
    function b(q) {
      return q.length === 0 ? null : q[0];
    }
    function o(q) {
      if (q.length === 0) return null;
      var P = q[0], tt = q.pop();
      if (tt !== P) {
        q[0] = tt;
        t: for (var zt = 0, vt = q.length, B = vt >>> 1; zt < B; ) {
          var H = 2 * (zt + 1) - 1, C = q[H], g = H + 1, w = q[g];
          if (0 > d(C, tt))
            g < vt && 0 > d(w, C) ? (q[zt] = w, q[g] = tt, zt = g) : (q[zt] = C, q[H] = tt, zt = H);
          else if (g < vt && 0 > d(w, tt))
            q[zt] = w, q[g] = tt, zt = g;
          else break t;
        }
      }
      return P;
    }
    function d(q, P) {
      var tt = q.sortIndex - P.sortIndex;
      return tt !== 0 ? tt : q.id - P.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      c.unstable_now = function() {
        return p.now();
      };
    } else {
      var z = Date, v = z.now();
      c.unstable_now = function() {
        return z.now() - v;
      };
    }
    var N = [], Y = [], U = 1, j = null, R = 3, Q = !1, dt = !1, xt = !1, F = !1, nt = typeof setTimeout == "function" ? setTimeout : null, Nt = typeof clearTimeout == "function" ? clearTimeout : null, jt = typeof setImmediate < "u" ? setImmediate : null;
    function Zt(q) {
      for (var P = b(Y); P !== null; ) {
        if (P.callback === null) o(Y);
        else if (P.startTime <= q)
          o(Y), P.sortIndex = P.expirationTime, h(N, P);
        else break;
        P = b(Y);
      }
    }
    function Ht(q) {
      if (xt = !1, Zt(q), !dt)
        if (b(N) !== null)
          dt = !0, At || (At = !0, ht());
        else {
          var P = b(Y);
          P !== null && Kt(Ht, P.startTime - q);
        }
    }
    var At = !1, it = -1, st = 5, kt = -1;
    function W() {
      return F ? !0 : !(c.unstable_now() - kt < st);
    }
    function St() {
      if (F = !1, At) {
        var q = c.unstable_now();
        kt = q;
        var P = !0;
        try {
          t: {
            dt = !1, xt && (xt = !1, Nt(it), it = -1), Q = !0;
            var tt = R;
            try {
              e: {
                for (Zt(q), j = b(N); j !== null && !(j.expirationTime > q && W()); ) {
                  var zt = j.callback;
                  if (typeof zt == "function") {
                    j.callback = null, R = j.priorityLevel;
                    var vt = zt(
                      j.expirationTime <= q
                    );
                    if (q = c.unstable_now(), typeof vt == "function") {
                      j.callback = vt, Zt(q), P = !0;
                      break e;
                    }
                    j === b(N) && o(N), Zt(q);
                  } else o(N);
                  j = b(N);
                }
                if (j !== null) P = !0;
                else {
                  var B = b(Y);
                  B !== null && Kt(
                    Ht,
                    B.startTime - q
                  ), P = !1;
                }
              }
              break t;
            } finally {
              j = null, R = tt, Q = !1;
            }
            P = void 0;
          }
        } finally {
          P ? ht() : At = !1;
        }
      }
    }
    var ht;
    if (typeof jt == "function")
      ht = function() {
        jt(St);
      };
    else if (typeof MessageChannel < "u") {
      var Yt = new MessageChannel(), ze = Yt.port2;
      Yt.port1.onmessage = St, ht = function() {
        ze.postMessage(null);
      };
    } else
      ht = function() {
        nt(St, 0);
      };
    function Kt(q, P) {
      it = nt(function() {
        q(c.unstable_now());
      }, P);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(q) {
      q.callback = null;
    }, c.unstable_forceFrameRate = function(q) {
      0 > q || 125 < q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : st = 0 < q ? Math.floor(1e3 / q) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return R;
    }, c.unstable_next = function(q) {
      switch (R) {
        case 1:
        case 2:
        case 3:
          var P = 3;
          break;
        default:
          P = R;
      }
      var tt = R;
      R = P;
      try {
        return q();
      } finally {
        R = tt;
      }
    }, c.unstable_requestPaint = function() {
      F = !0;
    }, c.unstable_runWithPriority = function(q, P) {
      switch (q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          q = 3;
      }
      var tt = R;
      R = q;
      try {
        return P();
      } finally {
        R = tt;
      }
    }, c.unstable_scheduleCallback = function(q, P, tt) {
      var zt = c.unstable_now();
      switch (typeof tt == "object" && tt !== null ? (tt = tt.delay, tt = typeof tt == "number" && 0 < tt ? zt + tt : zt) : tt = zt, q) {
        case 1:
          var vt = -1;
          break;
        case 2:
          vt = 250;
          break;
        case 5:
          vt = 1073741823;
          break;
        case 4:
          vt = 1e4;
          break;
        default:
          vt = 5e3;
      }
      return vt = tt + vt, q = {
        id: U++,
        callback: P,
        priorityLevel: q,
        startTime: tt,
        expirationTime: vt,
        sortIndex: -1
      }, tt > zt ? (q.sortIndex = tt, h(Y, q), b(N) === null && q === b(Y) && (xt ? (Nt(it), it = -1) : xt = !0, Kt(Ht, tt - zt))) : (q.sortIndex = vt, h(N, q), dt || Q || (dt = !0, At || (At = !0, ht()))), q;
    }, c.unstable_shouldYield = W, c.unstable_wrapCallback = function(q) {
      var P = R;
      return function() {
        var tt = R;
        R = P;
        try {
          return q.apply(this, arguments);
        } finally {
          R = tt;
        }
      };
    };
  })(lo)), lo;
}
var B0;
function np() {
  return B0 || (B0 = 1, eo.exports = ap()), eo.exports;
}
var ao = { exports: {} }, ge = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var G0;
function ip() {
  if (G0) return ge;
  G0 = 1;
  var c = oo();
  function h(U) {
    var j = "https://react.dev/errors/" + U;
    if (1 < arguments.length) {
      j += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var R = 2; R < arguments.length; R++)
        j += "&args[]=" + encodeURIComponent(arguments[R]);
    }
    return "Minified React error #" + U + "; visit " + j + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function b() {
  }
  var o = {
    d: {
      f: b,
      r: function() {
        throw Error(h(522));
      },
      D: b,
      C: b,
      L: b,
      m: b,
      X: b,
      S: b,
      M: b
    },
    p: 0,
    findDOMNode: null
  }, d = Symbol.for("react.portal"), p = Symbol.for("react.recoverable"), z = Symbol.for("react.optimistic_key");
  function v(U, j, R) {
    var Q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: Q == null ? null : Q === z ? z : "" + Q,
      children: U,
      containerInfo: j,
      implementation: R
    };
  }
  var N = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Y(U, j) {
    if (U === "font") return "";
    if (typeof j == "string")
      return j === "use-credentials" ? j : "";
  }
  return ge.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ge.browser = function(U) {
    return { $$typeof: p, _reason: U };
  }, ge.createPortal = function(U, j) {
    var R = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!j || j.nodeType !== 1 && j.nodeType !== 9 && j.nodeType !== 11)
      throw Error(h(299));
    return v(U, j, null, R);
  }, ge.flushSync = function(U) {
    var j = N.T, R = o.p;
    try {
      if (N.T = null, o.p = 2, U) return U();
    } finally {
      N.T = j, o.p = R, o.d.f();
    }
  }, ge.preconnect = function(U, j) {
    typeof U == "string" && (j ? (j = j.crossOrigin, j = typeof j == "string" ? j === "use-credentials" ? j : "" : void 0) : j = null, o.d.C(U, j));
  }, ge.prefetchDNS = function(U) {
    typeof U == "string" && o.d.D(U);
  }, ge.preinit = function(U, j) {
    if (typeof U == "string" && j && typeof j.as == "string") {
      var R = j.as, Q = Y(R, j.crossOrigin), dt = typeof j.integrity == "string" ? j.integrity : void 0, xt = typeof j.fetchPriority == "string" ? j.fetchPriority : void 0;
      R === "style" ? o.d.S(
        U,
        typeof j.precedence == "string" ? j.precedence : void 0,
        {
          crossOrigin: Q,
          integrity: dt,
          fetchPriority: xt
        }
      ) : R === "script" && o.d.X(U, {
        crossOrigin: Q,
        integrity: dt,
        fetchPriority: xt,
        nonce: typeof j.nonce == "string" ? j.nonce : void 0
      });
    }
  }, ge.preinitModule = function(U, j) {
    if (typeof U == "string")
      if (typeof j == "object" && j !== null) {
        if (j.as == null || j.as === "script") {
          var R = Y(
            j.as,
            j.crossOrigin
          );
          o.d.M(U, {
            crossOrigin: R,
            integrity: typeof j.integrity == "string" ? j.integrity : void 0,
            nonce: typeof j.nonce == "string" ? j.nonce : void 0,
            fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0
          });
        }
      } else j == null && o.d.M(U);
  }, ge.preload = function(U, j) {
    if (typeof U == "string" && typeof j == "object" && j !== null && typeof j.as == "string") {
      var R = j.as, Q = Y(R, j.crossOrigin);
      o.d.L(U, R, {
        crossOrigin: Q,
        integrity: typeof j.integrity == "string" ? j.integrity : void 0,
        nonce: typeof j.nonce == "string" ? j.nonce : void 0,
        type: typeof j.type == "string" ? j.type : void 0,
        fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0,
        referrerPolicy: typeof j.referrerPolicy == "string" ? j.referrerPolicy : void 0,
        imageSrcSet: typeof j.imageSrcSet == "string" ? j.imageSrcSet : void 0,
        imageSizes: typeof j.imageSizes == "string" ? j.imageSizes : void 0,
        media: typeof j.media == "string" ? j.media : void 0
      });
    }
  }, ge.preloadModule = function(U, j) {
    if (typeof U == "string")
      if (j) {
        var R = Y(j.as, j.crossOrigin);
        o.d.m(U, {
          as: typeof j.as == "string" && j.as !== "script" ? j.as : void 0,
          crossOrigin: R,
          integrity: typeof j.integrity == "string" ? j.integrity : void 0,
          nonce: typeof j.nonce == "string" ? j.nonce : void 0,
          fetchPriority: typeof j.fetchPriority == "string" ? j.fetchPriority : void 0
        });
      } else o.d.m(U);
  }, ge.requestFormReset = function(U) {
    o.d.r(U);
  }, ge.unstable_batchedUpdates = function(U, j) {
    return U(j);
  }, ge.useFormState = function(U, j, R) {
    return N.H.useFormState(U, j, R);
  }, ge.useFormStatus = function() {
    return N.H.useHostTransitionStatus();
  }, ge.version = "19.3.1", ge;
}
var Y0;
function up() {
  if (Y0) return ao.exports;
  Y0 = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (h) {
        console.error(h);
      }
  }
  return c(), ao.exports = ip(), ao.exports;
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
var q0;
function sp() {
  if (q0) return ki;
  q0 = 1;
  var c = np(), h = oo(), b = up();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function p(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function z(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function v(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function N(t) {
    if (p(t) !== t)
      throw Error(o(188));
  }
  function Y(t) {
    var e = t.alternate;
    if (!e) {
      if (e = p(t), e === null) throw Error(o(188));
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
        throw Error(o(188));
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
          if (!s) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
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
  function j(t, e, l, a, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && j(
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
  function F(t) {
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
  var nt = null, Nt = null;
  function jt(t, e, l) {
    return t === l ? !0 : t === e ? (nt = t, !0) : !1;
  }
  function Zt(t, e, l) {
    return t === l ? (Nt = t, !1) : t === e ? (Nt !== null && (nt = t), !0) : !1;
  }
  function Ht(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function At(t, e, l) {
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
  var it = Object.assign, st = Symbol.for("react.element"), kt = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), St = Symbol.for("react.fragment"), ht = Symbol.for("react.strict_mode"), Yt = Symbol.for("react.profiler"), ze = Symbol.for("react.consumer"), Kt = Symbol.for("react.context"), q = Symbol.for("react.forward_ref"), P = Symbol.for("react.suspense"), tt = Symbol.for("react.suspense_list"), zt = Symbol.for("react.memo"), vt = Symbol.for("react.lazy"), B = Symbol.for("react.activity"), H = Symbol.for("react.legacy_hidden"), C = Symbol.for("react.memo_cache_sentinel"), g = Symbol.for("react.view_transition"), w = Symbol.for("react.recoverable"), D = Symbol.iterator;
  function G(t) {
    return t === null || typeof t != "object" ? null : (t = D && t[D] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var I = Symbol.for("react.client.reference");
  function ct(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === I ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case St:
        return "Fragment";
      case Yt:
        return "Profiler";
      case ht:
        return "StrictMode";
      case P:
        return "Suspense";
      case tt:
        return "SuspenseList";
      case B:
        return "Activity";
      case g:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case W:
          return "Portal";
        case Kt:
          return t.displayName || "Context";
        case ze:
          return (t._context.displayName || "Context") + ".Consumer";
        case q:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case zt:
          return e = t.displayName || null, e !== null ? e : ct(t.type) || "Memo";
        case vt:
          e = t._payload, t = t._init;
          try {
            return ct(t(e));
          } catch {
          }
      }
    return null;
  }
  var rt = Array.isArray, K = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lt = b.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ee = {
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
  function _t(t, e) {
    Rl++, Hl[Rl] = t.current, t.current = e;
  }
  var Ze = Ve(null), ha = Ve(null), Ce = Ve(null), Ga = Ve(null);
  function Ya(t, e) {
    switch (_t(Ce, e), _t(ha, t), _t(Ze, null), e.nodeType) {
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
    ee(Ze), _t(Ze, t);
  }
  function Ll() {
    ee(Ze), ee(ha), ee(Ce);
  }
  function Yn(t) {
    var e = t.memoizedState;
    e !== null && (Un._currentValue = e.memoizedState, _t(Ga, t)), e = Ze.current;
    var l = Zh(e, t.type);
    e !== l && (_t(ha, t), _t(Ze, l));
  }
  function ga(t) {
    ha.current === t && (ee(Ze), ee(ha)), Ga.current === t && (ee(Ga), Un._currentValue = Ee);
  }
  var qn, Vi;
  function tl(t) {
    if (qn === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        qn = e && e[1] || "", Vi = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + qn + t + Vi;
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
                } catch (V) {
                  var S = V;
                }
                Reflect.construct(t, [], k);
              } else {
                try {
                  k.call();
                } catch (V) {
                  S = V;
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
              } catch (V) {
                S = V;
              }
              (k = t()) && typeof k.catch == "function" && k.catch(function() {
              });
            }
          } catch (V) {
            if (V && S && typeof V.stack == "string")
              return [V.stack, S.stack];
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
        var m = s.split(`
`), T = r.split(`
`);
        for (n = a = 0; a < m.length && !m[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < T.length && !T[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === m.length || n === T.length)
          for (a = m.length - 1, n = T.length - 1; 1 <= a && 0 <= n && m[a] !== T[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (m[a] !== T[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || m[a] !== T[n]) {
                  var O = `
` + m[a].replace(" at new ", " at ");
                  return t.displayName && O.includes("<anonymous>") && (O = O.replace("<anonymous>", t.displayName)), O;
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
  function Vn(t) {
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
  var Za = Object.prototype.hasOwnProperty, Qa = c.unstable_scheduleCallback, Xa = c.unstable_cancelCallback, Qi = c.unstable_shouldYield, Xi = c.unstable_requestPaint, pe = c.unstable_now, f = c.unstable_getCurrentPriorityLevel, x = c.unstable_ImmediatePriority, M = c.unstable_UserBlockingPriority, Z = c.unstable_NormalPriority, at = c.unstable_LowPriority, Et = c.unstable_IdlePriority, ae = c.log, Te = c.unstable_setDisableYieldValue, Zn = null, De = null;
  function kl(t) {
    if (typeof ae == "function" && Te(t), De && typeof De.setStrictMode == "function")
      try {
        De.setStrictMode(Zn, t);
      } catch {
      }
  }
  var Ue = Math.clz32 ? Math.clz32 : og, cg = Math.log, rg = Math.LN2;
  function og(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (cg(t) / rg | 0) | 0;
  }
  var Ki = 256, Ji = 262144, Wi = 4194304;
  function ma(t) {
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
    var r = a & 134217727;
    return r !== 0 ? (a = r & ~i, a !== 0 ? n = ma(a) : (s &= r, s !== 0 ? n = ma(s) : l || (l = r & ~t, l !== 0 && (n = ma(l))))) : (r = a & ~i, r !== 0 ? n = ma(r) : s !== 0 ? n = ma(s) : l || (l = a & ~t, l !== 0 && (n = ma(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function Qn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function go(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Ue(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function fg(t, e) {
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
  function mo() {
    var t = Wi;
    return Wi <<= 1, (Wi & 62914560) === 0 && (Wi = 4194304), t;
  }
  function Ts(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Xn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function dg(t, e, l, a, n, i) {
    var s = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var r = t.entanglements, m = t.expirationTimes, T = t.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var O = 31 - Ue(l), k = 1 << O;
      r[O] = 0, m[O] = -1;
      var S = T[O];
      if (S !== null)
        for (T[O] = null, O = 0; O < S.length; O++) {
          var _ = S[O];
          _ !== null && (_.lane &= -536870913);
        }
      l &= ~k;
    }
    a !== 0 && po(t, a, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(s & ~e));
  }
  function po(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ue(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function yo(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ue(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function bo(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Ns(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Ns(t) {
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
  function As(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function xo() {
    var t = lt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : A0(t.type));
  }
  function vo(t, e) {
    var l = lt.p;
    try {
      return lt.p = t, e();
    } finally {
      lt.p = l;
    }
  }
  var vl = Math.random().toString(36).slice(2), ce = "__reactFiber$" + vl, Ne = "__reactProps$" + vl, Ka = "__reactContainer$" + vl, jo = "__reactEvents$" + vl, hg = "__reactListeners$" + vl, gg = "__reactHandles$" + vl, So = "__reactResources$" + vl, Kn = "__reactMarker$" + vl, $i = "__reactLoad$" + vl;
  function Fi(t) {
    delete t[ce], delete t[Ne], delete t[hg], delete t[gg];
  }
  function pa(t) {
    var e;
    if (e = t[ce]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ka] || l[ce]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = s0(t); t !== null; ) {
            if (l = t[ce]) return l;
            t = s0(t);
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
  function Jn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Wa(t) {
    var e = t[So];
    return e || (e = t[So] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ne(t) {
    t[Kn] = !0;
  }
  function zo(t) {
    t[$i] = void 0;
  }
  var Eo = /* @__PURE__ */ new Set(), To = {};
  function ya(t, e) {
    Ia(t, e), Ia(t + "Capture", e);
  }
  function Ia(t, e) {
    for (To[t] = e, t = 0; t < e.length; t++)
      Eo.add(e[t]);
  }
  var mg = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), No = {}, Ao = {};
  function pg(t) {
    return Za.call(Ao, t) ? !0 : Za.call(No, t) ? !1 : mg.test(t) ? Ao[t] = !0 : (No[t] = !0, !1);
  }
  var wt = !1;
  function wo() {
    var t = wt;
    return wt = !1, t;
  }
  function Pi(t, e, l) {
    if (pg(e))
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
  function Mo(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function yg(t, e, l) {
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
  function ws(t) {
    if (!t._valueTracker) {
      var e = Mo(t) ? "checked" : "value";
      t._valueTracker = yg(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function _o(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = Mo(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var bg = /[\n"\\]/g;
  function Qe(t) {
    return t.replace(
      bg,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ms(t, e, l, a, n, i, s, r) {
    t.name = "", s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.type = s : t.removeAttribute("type"), e != null ? s === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + He(e)) : t.value !== "" + He(e) && (t.value = "" + He(e)) : s !== "submit" && s !== "reset" || t.removeAttribute("value"), e != null ? s === "number" && t.value == e ? _s(t, He(t.value)) : _s(t, He(e)) : l != null ? _s(t, He(l)) : a != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? t.name = "" + He(r) : t.removeAttribute("name");
  }
  function Oo(t, e, l, a, n, i, s, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        ws(t);
        return;
      }
      l = l != null ? "" + He(l) : "", e = e != null ? "" + He(e) : l, r || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = r ? t.checked : !!a, t.defaultChecked = !!a, s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (t.name = s), ws(t);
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
  function Co(t, e, l) {
    if (e != null && (e = "" + He(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + He(l) : "";
  }
  function Do(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (rt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = He(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), ws(t);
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
  var xg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Uo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || xg.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Ho(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", wt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Uo(t, n, a), wt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Uo(t, i, e[i]);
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
  var vg = /* @__PURE__ */ new Map([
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
  ]), jg = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function eu(t) {
    return jg.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function rl() {
  }
  var Cs = null;
  function Ds(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Pa = null, tn = null;
  function Ro(t) {
    var e = Ja(t);
    if (e && (t = e.stateNode)) {
      var l = t[Ne] || null;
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
              'input[name="' + Qe(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[Ne] || null;
                if (!n) throw Error(o(90));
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
              a = l[e], a.form === t.form && _o(a);
          }
          break t;
        case "textarea":
          Co(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && $a(t, !!l.multiple, e, !1);
      }
    }
  }
  var Us = !1;
  function Lo(t, e, l) {
    if (Us) return t(e, l);
    Us = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Us = !1, (Pa !== null || tn !== null) && (es(), Pa && (e = Pa, t = tn, tn = Pa = null, Ro(e), t)))
        for (e = 0; e < t.length; e++) Ro(t[e]);
    }
  }
  function Wn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[Ne] || null;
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
  var Sl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Hs = !1;
  if (Sl)
    try {
      var In = {};
      Object.defineProperty(In, "passive", {
        get: function() {
          Hs = !0;
        }
      }), window.addEventListener("test", In, In), window.removeEventListener("test", In, In);
    } catch {
      Hs = !1;
    }
  var Bl = null, Rs = null, lu = null;
  function ko() {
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
  function Bo() {
    return !1;
  }
  function be(t) {
    function e(l, a, n, i, s) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = s, this.currentTarget = null;
      for (var r in t)
        t.hasOwnProperty(r) && (l = t[r], this[r] = l ? l(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? nu : Bo, this.isPropagationStopped = Bo, this;
    }
    return it(e.prototype, {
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
  }, iu = be(Gl), $n = it({}, Gl, { view: 0, detail: 0 }), Sg = be($n), Ls, ks, Fn, uu = it({}, $n, {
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
      return "movementX" in t ? t.movementX : (t !== Fn && (Fn && t.type === "mousemove" ? (Ls = t.screenX - Fn.screenX, ks = t.screenY - Fn.screenY) : ks = Ls = 0, Fn = t), Ls);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ks;
    }
  }), Go = be(uu), zg = it({}, uu, { dataTransfer: 0 }), Eg = be(zg), Tg = it({}, $n, { relatedTarget: 0 }), Bs = be(Tg), Ng = it({}, Gl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ag = be(Ng), wg = it({}, Gl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Mg = be(wg), _g = it({}, Gl, { data: 0 }), Yo = be(_g), Og = {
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
  }, Cg = {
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
  }, Dg = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Ug(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Dg[t]) ? !!e[t] : !1;
  }
  function Gs() {
    return Ug;
  }
  var Hg = it({}, $n, {
    key: function(t) {
      if (t.key) {
        var e = Og[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = au(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Cg[t.keyCode] || "Unidentified" : "";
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
  }), Rg = be(Hg), Lg = it({}, uu, {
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
  }), qo = be(Lg), kg = it({}, Gl, { submitter: 0 }), Bg = be(kg), Gg = it({}, $n, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Gs
  }), Yg = be(Gg), qg = it({}, Gl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Vg = be(qg), Zg = it({}, uu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Qg = be(Zg), Xg = it({}, Gl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Kg = be(Xg), Jg = [9, 13, 27, 32], Ys = Sl && "CompositionEvent" in window, Pn = null;
  Sl && "documentMode" in document && (Pn = document.documentMode);
  var Wg = Sl && "TextEvent" in window && !Pn, Vo = Sl && (!Ys || Pn && 8 < Pn && 11 >= Pn), Zo = " ", Qo = !1;
  function Xo(t, e) {
    switch (t) {
      case "keyup":
        return Jg.indexOf(e.keyCode) !== -1;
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
  function Ko(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var en = !1;
  function Ig(t, e) {
    switch (t) {
      case "compositionend":
        return Ko(e);
      case "keypress":
        return e.which !== 32 ? null : (Qo = !0, Zo);
      case "textInput":
        return t = e.data, t === Zo && Qo ? null : t;
      default:
        return null;
    }
  }
  function $g(t, e) {
    if (en)
      return t === "compositionend" || !Ys && Xo(t, e) ? (t = ko(), lu = Rs = Bl = null, en = !1, t) : null;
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
        return Vo && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Fg = {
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
  function Jo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Fg[t.type] : e === "textarea";
  }
  function Wo(t, e, l, a) {
    Pa ? tn ? tn.push(a) : tn = [a] : Pa = a, e = ss(e, "onChange"), 0 < e.length && (l = new iu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var ti = null, ei = null;
  function Pg(t) {
    Lh(t, 0);
  }
  function su(t) {
    var e = Jn(t);
    if (_o(e)) return t;
  }
  function Io(t, e) {
    if (t === "change") return e;
  }
  var $o = !1;
  if (Sl) {
    var qs;
    if (Sl) {
      var Vs = "oninput" in document;
      if (!Vs) {
        var Fo = document.createElement("div");
        Fo.setAttribute("oninput", "return;"), Vs = typeof Fo.oninput == "function";
      }
      qs = Vs;
    } else qs = !1;
    $o = qs && (!document.documentMode || 9 < document.documentMode);
  }
  function Po() {
    ti && (ti.detachEvent("onpropertychange", tf), ei = ti = null);
  }
  function tf(t) {
    if (t.propertyName === "value" && su(ei)) {
      var e = [];
      Wo(
        e,
        ei,
        t,
        Ds(t)
      ), Lo(Pg, e);
    }
  }
  function tm(t, e, l) {
    t === "focusin" ? (Po(), ti = e, ei = l, ti.attachEvent("onpropertychange", tf)) : t === "focusout" && Po();
  }
  function em(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return su(ei);
  }
  function lm(t, e) {
    if (t === "click") return su(e);
  }
  function am(t, e) {
    if (t === "input" || t === "change")
      return su(e);
  }
  function nm(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Re = typeof Object.is == "function" ? Object.is : nm;
  function li(t, e) {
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
  function ef(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function lf(t, e) {
    var l = ef(t);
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
      l = ef(l);
    }
  }
  function af(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? af(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function nf(t) {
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
  function Qs(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var im = Sl && "documentMode" in document && 11 >= document.documentMode, ln = null, Xs = null, ai = null, Ks = !1;
  function uf(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ks || ln == null || ln !== Zs(a) || (a = ln, "selectionStart" in a && Qs(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ai && li(ai, a) || (ai = a, a = ss(Xs, "onSelect"), 0 < a.length && (e = new iu(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = ln)));
  }
  function ba(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var an = {
    animationend: ba("Animation", "AnimationEnd"),
    animationiteration: ba("Animation", "AnimationIteration"),
    animationstart: ba("Animation", "AnimationStart"),
    transitionrun: ba("Transition", "TransitionRun"),
    transitionstart: ba("Transition", "TransitionStart"),
    transitioncancel: ba("Transition", "TransitionCancel"),
    transitionend: ba("Transition", "TransitionEnd")
  }, Js = {}, sf = {};
  Sl && (sf = document.createElement("div").style, "AnimationEvent" in window || (delete an.animationend.animation, delete an.animationiteration.animation, delete an.animationstart.animation), "TransitionEvent" in window || delete an.transitionend.transition);
  function xa(t) {
    if (Js[t]) return Js[t];
    if (!an[t]) return t;
    var e = an[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in sf)
        return Js[t] = e[l];
    return t;
  }
  var cf = xa("animationend"), rf = xa("animationiteration"), of = xa("animationstart"), um = xa("transitionrun"), sm = xa("transitionstart"), cm = xa("transitioncancel"), ff = xa("transitionend"), df = /* @__PURE__ */ new Map(), Ws = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ws.push("scrollEnd");
  function el(t, e) {
    df.set(t, e), ya(e, [t]);
  }
  var rm = 0;
  function zl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = il.identifierPrefix;
    var l = rm++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function hf(t) {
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
    return t = hf(t), e = hf(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var cu = typeof reportError == "function" ? reportError : function(t) {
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
  }, Xe = [], nn = 0, Is = 0;
  function ru() {
    for (var t = nn, e = Is = nn = 0; e < t; ) {
      var l = Xe[e];
      Xe[e++] = null;
      var a = Xe[e];
      Xe[e++] = null;
      var n = Xe[e];
      Xe[e++] = null;
      var i = Xe[e];
      if (Xe[e++] = null, a !== null && n !== null) {
        var s = a.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), a.pending = n;
      }
      i !== 0 && gf(l, n, i);
    }
  }
  function ou(t, e, l, a) {
    Xe[nn++] = t, Xe[nn++] = e, Xe[nn++] = l, Xe[nn++] = a, Is |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function $s(t, e, l, a) {
    return ou(t, e, l, a), fu(t);
  }
  function va(t, e) {
    return ou(t, null, null, e), fu(t);
  }
  function gf(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Ue(l), t = i.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), i) : null;
  }
  function fu(t) {
    if (50 < Ti)
      throw Ti = 0, ts = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var un = {};
  function om(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ae(t, e, l, a) {
    return new om(t, e, l, a);
  }
  function Fs(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Tl(t, e) {
    var l = t.alternate;
    return l === null ? (l = Ae(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function mf(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function du(t, e, l, a, n, i) {
    var s = 0;
    if (a = t, typeof a == "function") Fs(a) && (s = 1);
    else if (typeof a == "string")
      s = k1(
        t,
        l,
        Ze.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case B:
          return t = Ae(31, l, e, n), t.elementType = B, t.lanes = i, t;
        case St:
          return ja(l.children, n, i, e);
        case ht:
          s = 8, n |= 24;
          break;
        case Yt:
          return t = Ae(12, l, e, n | 2), t.elementType = Yt, t.lanes = i, t;
        case P:
          return t = Ae(13, l, e, n), t.elementType = P, t.lanes = i, t;
        case tt:
          return t = Ae(19, l, e, n), t.elementType = tt, t.lanes = i, t;
        case H:
        case g:
          return t = n | 32, t = Ae(30, l, e, t), t.elementType = g, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Kt:
                s = 10;
                break t;
              case ze:
                s = 9;
                break t;
              case q:
                s = 11;
                break t;
              case zt:
                s = 14;
                break t;
              case vt:
                s = 16, a = null;
                break t;
            }
          s = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = Ae(s, l, e, n), e.elementType = t, e.type = a, e.lanes = i, e;
  }
  function ja(t, e, l, a) {
    return t = Ae(7, t, a, e), t.lanes = l, t;
  }
  function Ps(t, e, l) {
    return t = Ae(6, t, null, e), t.lanes = l, t;
  }
  function pf(t) {
    var e = Ae(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function tc(t, e, l) {
    return e = Ae(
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
  var yf = /* @__PURE__ */ new WeakMap();
  function Ke(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = yf.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Vn(e)
      }, yf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Vn(e)
    };
  }
  var sn = [], cn = 0, hu = null, ni = 0, Je = [], We = 0, Yl = null, ol = 1, fl = "";
  function Nl(t, e) {
    sn[cn++] = ni, sn[cn++] = hu, hu = t, ni = e;
  }
  function bf(t, e, l) {
    Je[We++] = ol, Je[We++] = fl, Je[We++] = Yl, Yl = t;
    var a = ol;
    t = fl;
    var n = 32 - Ue(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Ue(e) + n;
    if (30 < i) {
      var s = n - n % 5;
      i = (a & (1 << s) - 1).toString(32), a >>= s, n -= s, ol = 1 << 32 - Ue(e) + n | l << n | a, fl = i + t;
    } else
      ol = 1 << i | l << n | a, fl = t;
  }
  function gu(t) {
    t.return !== null && (Nl(t, 1), bf(t, 1, 0));
  }
  function ec(t) {
    for (; t === hu; )
      hu = sn[--cn], sn[cn] = null, ni = sn[--cn], sn[cn] = null;
    for (; t === Yl; )
      Yl = Je[--We], Je[We] = null, fl = Je[--We], Je[We] = null, ol = Je[--We], Je[We] = null;
  }
  function xf(t, e) {
    Je[We++] = ol, Je[We++] = fl, Je[We++] = Yl, ol = e.id, fl = e.overflow, Yl = t;
  }
  var ie = null, qt = null, gt = !1, ql = null, Ie = !1, lc = Error(o(519));
  function Vl(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ii(Ke(e, t)), lc;
  }
  function vf(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[ce] = t, e[Ne] = a, l) {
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
        for (l = 0; l < Ai.length; l++)
          pt(Ai[l], e);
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
        pt("invalid", e), Oo(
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
        pt("invalid", e), Do(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || Yh(e.textContent, l) ? (a.popover != null && (pt("beforetoggle", e), pt("toggle", e)), a.onScroll != null && pt("scroll", e), a.onScrollEnd != null && pt("scrollend", e), a.onClick != null && (e.onclick = rl), e = !0) : e = !1, e || Vl(t, !0);
  }
  function mu(t) {
    for (ie = t.return; ie; )
      switch (ie.tag) {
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
          ie = ie.return;
      }
  }
  function rn(t) {
    if (t !== ie) return !1;
    if (!gt) return mu(t), gt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Cr(t.type, t.memoizedProps)), l = !l), l && qt && Vl(t), mu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      qt = u0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      qt = u0(t);
    } else
      e === 27 ? (e = qt, ia(t.type) ? (t = Yr, Yr = null, qt = t) : qt = e) : qt = ie ? Fe(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Sa() {
    qt = ie = null, gt = !1;
  }
  function ac() {
    var t = ql;
    return t !== null && (_e === null ? _e = t : _e.push.apply(
      _e,
      t
    ), ql = null), t;
  }
  function ii(t) {
    ql === null ? ql = [t] : ql.push(t);
  }
  var nc = Ve(null), za = null, Al = null;
  function Zl(t, e, l) {
    _t(nc, e._currentValue), e._currentValue = l;
  }
  function wl(t) {
    t._currentValue = nc.current, ee(nc);
  }
  function pu(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function ic(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var s = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var r = i;
          i = n;
          for (var m = 0; m < e.length; m++)
            if (r.context === e[m]) {
              i.lanes |= l, r = i.alternate, r !== null && (r.lanes |= l), pu(
                i.return,
                l,
                t
              ), a || (s = null);
              break t;
            }
          i = r.next;
        }
      } else if (n.tag === 18) {
        if (s = n.return, s === null) throw Error(o(341));
        s.lanes |= l, i = s.alternate, i !== null && (i.lanes |= l), pu(s, l, t), s = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, s = n.alternate, s !== null && (s.lanes |= l), pu(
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
        if (s === null) throw Error(o(387));
        if (s = s.memoizedProps, s !== null) {
          var r = n.type;
          Re(n.pendingProps.value, s.value) || (t !== null ? t.push(r) : t = [r]);
        }
      } else if (n === Ga.current) {
        if (s = n.alternate, s === null) throw Error(o(387));
        s.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(Un) : t = [Un]);
      }
      n = n.return;
    }
    return t !== null && ic(
      e,
      t,
      l,
      a
    ), e.flags |= 262144, t !== null;
  }
  function yu(t) {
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
  function Ta(t) {
    za = t, Al = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function re(t) {
    return jf(za, t);
  }
  function bu(t, e) {
    return za === null && Ta(t), jf(t, e);
  }
  function jf(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Al === null) {
      if (t === null) throw Error(o(308));
      Al = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Al = Al.next = e;
    return l;
  }
  var fm = typeof AbortController < "u" ? AbortController : function() {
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
  }, dm = c.unstable_scheduleCallback, hm = c.unstable_NormalPriority, $t = {
    $$typeof: Kt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function uc() {
    return {
      controller: new fm(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ui(t) {
    t.refCount--, t.refCount === 0 && dm(hm, function() {
      t.controller.abort();
    });
  }
  function Sf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var si = null;
  function gm(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var ci = null, sc = 0, Na = 0, on = null;
  function mm(t, e) {
    if (ci === null) {
      var l = ci = [];
      sc = 0, Na = zr(), on = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return sc++, e.then(zf, zf), e;
  }
  function zf() {
    if (--sc === 0 && (si = null, ci !== null)) {
      on !== null && (on.status = "fulfilled");
      var t = ci;
      ci = null, Na = 0, on = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function pm(t, e) {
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
  var Ef = K.S;
  K.S = function(t, e) {
    if (ph = pe(), typeof e == "object" && e !== null && typeof e.then == "function" && mm(t, e), si !== null)
      for (var l = wn; l !== null; )
        Sf(l, si), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = wn; a !== null; )
        Sf(a, l), a = a.next;
      if (Na !== 0) {
        a = si, a === null && (a = si = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    Ef !== null && Ef(t, e);
  };
  var Aa = Ve(null);
  function cc() {
    var t = Aa.current;
    return t !== null ? t : Bt.pooledCache;
  }
  function xu(t, e) {
    e === null ? _t(Aa, Aa.current) : _t(Aa, e.pool);
  }
  function Tf() {
    var t = cc();
    return t === null ? null : { parent: $t._currentValue, pool: t };
  }
  var fn = Error(o(460)), rc = Error(o(474)), vu = Error(o(542)), ju = { then: function() {
  } };
  function Nf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Af(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(rl, rl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Mf(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then(rl, rl);
        else {
          if (t = Bt, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, Mf(t), t;
        }
        throw Ma = e, fn;
    }
  }
  function wa(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ma = l, fn) : l;
    }
  }
  var Ma = null;
  function wf() {
    if (Ma === null) throw Error(o(459));
    var t = Ma;
    return Ma = null, t;
  }
  function Mf(t) {
    if (t === fn || t === vu)
      throw Error(o(483));
  }
  var dn = null, ri = 0;
  function Su(t) {
    var e = ri;
    return ri += 1, dn === null && (dn = []), Af(dn, t, e);
  }
  function Ql(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function zu(t, e) {
    throw e.$$typeof === st ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function _f(t) {
    function e(E, y) {
      if (t) {
        var A = E.deletions;
        A === null ? (E.deletions = [y], E.flags |= 16) : A.push(y);
      }
    }
    function l(E, y) {
      if (!t) return null;
      for (; y !== null; )
        e(E, y), y = y.sibling;
      return null;
    }
    function a(E) {
      for (var y = /* @__PURE__ */ new Map(); E !== null; )
        E.key === null ? y.set(E.index, E) : y.set(E.key, E), E = E.sibling;
      return y;
    }
    function n(E, y) {
      return E = Tl(E, y), E.index = 0, E.sibling = null, E;
    }
    function i(E, y, A) {
      return E.index = A, t ? (A = E.alternate, A !== null ? (A = A.index, A < y ? (E.flags |= 2, y) : A) : (E.flags |= 134217730, y)) : (E.flags |= 1048576, y);
    }
    function s(E) {
      return t && E.alternate === null && (E.flags |= 134217730), E;
    }
    function r(E, y, A, L) {
      return y === null || y.tag !== 6 ? (y = Ps(A, E.mode, L), y.return = E, y) : (y = n(y, A), y.return = E, y);
    }
    function m(E, y, A, L) {
      var X = A.type;
      return X === St ? (E = O(
        E,
        y,
        A.props.children,
        L,
        A.key
      ), Ql(E, A), E) : y !== null && (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === vt && wa(X) === y.type) ? (y = n(y, A.props), Ql(y, A), y.return = E, y) : (y = du(
        A.type,
        A.key,
        A.props,
        null,
        E.mode,
        L
      ), Ql(y, A), y.return = E, y);
    }
    function T(E, y, A, L) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== A.containerInfo || y.stateNode.implementation !== A.implementation ? (y = tc(A, E.mode, L), y.return = E, y) : (y = n(y, A.children || []), y.return = E, y);
    }
    function O(E, y, A, L, X) {
      return y === null || y.tag !== 7 ? (y = ja(
        A,
        E.mode,
        L,
        X
      ), y.return = E, y) : (y = n(y, A), y.return = E, y);
    }
    function k(E, y, A) {
      if (typeof y == "string" && y !== "" || typeof y == "number" || typeof y == "bigint")
        return y = Ps(
          "" + y,
          E.mode,
          A
        ), y.return = E, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case kt:
            return A = du(
              y.type,
              y.key,
              y.props,
              null,
              E.mode,
              A
            ), Ql(A, y), A.return = E, A;
          case W:
            return y = tc(
              y,
              E.mode,
              A
            ), y.return = E, y;
          case vt:
            return y = wa(y), k(E, y, A);
        }
        if (rt(y) || G(y))
          return y = ja(
            y,
            E.mode,
            A,
            null
          ), y.return = E, y;
        if (typeof y.then == "function")
          return k(E, Su(y), A);
        if (y.$$typeof === Kt)
          return k(
            E,
            bu(E, y),
            A
          );
        zu(E, y);
      }
      return null;
    }
    function S(E, y, A, L) {
      var X = y !== null ? y.key : null;
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return X !== null ? null : r(E, y, "" + A, L);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case kt:
            return A.key === X ? m(E, y, A, L) : null;
          case W:
            return A.key === X ? T(E, y, A, L) : null;
          case vt:
            return A = wa(A), S(E, y, A, L);
        }
        if (rt(A) || G(A))
          return X !== null ? null : O(E, y, A, L, null);
        if (typeof A.then == "function")
          return S(
            E,
            y,
            Su(A),
            L
          );
        if (A.$$typeof === Kt)
          return S(
            E,
            y,
            bu(E, A),
            L
          );
        zu(E, A);
      }
      return null;
    }
    function _(E, y, A, L, X) {
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return E = E.get(A) || null, r(y, E, "" + L, X);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case kt:
            return E = E.get(
              L.key === null ? A : L.key
            ) || null, m(y, E, L, X);
          case W:
            return E = E.get(
              L.key === null ? A : L.key
            ) || null, T(y, E, L, X);
          case vt:
            return L = wa(L), _(
              E,
              y,
              A,
              L,
              X
            );
        }
        if (rt(L) || G(L))
          return E = E.get(A) || null, O(y, E, L, X, null);
        if (typeof L.then == "function")
          return _(
            E,
            y,
            A,
            Su(L),
            X
          );
        if (L.$$typeof === Kt)
          return _(
            E,
            y,
            A,
            bu(y, L),
            X
          );
        zu(y, L);
      }
      return null;
    }
    function V(E, y, A, L) {
      for (var X = null, bt = null, $ = y, et = y = 0, te = null; $ !== null && et < A.length; et++) {
        $.index > et ? (te = $, $ = null) : te = $.sibling;
        var Tt = S(
          E,
          $,
          A[et],
          L
        );
        if (Tt === null) {
          $ === null && ($ = te);
          break;
        }
        t && $ && Tt.alternate === null && e(E, $), y = i(Tt, y, et), bt === null ? X = Tt : bt.sibling = Tt, bt = Tt, $ = te;
      }
      if (et === A.length)
        return l(E, $), gt && Nl(E, et), X;
      if ($ === null) {
        for (; et < A.length; et++)
          $ = k(E, A[et], L), $ !== null && (y = i(
            $,
            y,
            et
          ), bt === null ? X = $ : bt.sibling = $, bt = $);
        return gt && Nl(E, et), X;
      }
      for ($ = a($); et < A.length; et++)
        te = _(
          $,
          E,
          et,
          A[et],
          L
        ), te !== null && (t && (Tt = te.alternate, Tt !== null && $.delete(Tt.key === null ? et : Tt.key)), y = i(
          te,
          y,
          et
        ), bt === null ? X = te : bt.sibling = te, bt = te);
      return t && $.forEach(function(oa) {
        return e(E, oa);
      }), gt && Nl(E, et), X;
    }
    function J(E, y, A, L) {
      if (A == null) throw Error(o(151));
      for (var X = null, bt = null, $ = y, et = y = 0, te = null, Tt = A.next(); $ !== null && !Tt.done; et++, Tt = A.next()) {
        $.index > et ? (te = $, $ = null) : te = $.sibling;
        var oa = S(E, $, Tt.value, L);
        if (oa === null) {
          $ === null && ($ = te);
          break;
        }
        t && $ && oa.alternate === null && e(E, $), y = i(oa, y, et), bt === null ? X = oa : bt.sibling = oa, bt = oa, $ = te;
      }
      if (Tt.done)
        return l(E, $), gt && Nl(E, et), X;
      if ($ === null) {
        for (; !Tt.done; et++, Tt = A.next())
          Tt = k(E, Tt.value, L), Tt !== null && (y = i(Tt, y, et), bt === null ? X = Tt : bt.sibling = Tt, bt = Tt);
        return gt && Nl(E, et), X;
      }
      for ($ = a($); !Tt.done; et++, Tt = A.next())
        Tt = _($, E, et, Tt.value, L), Tt !== null && (t && (te = Tt.alternate, te !== null && $.delete(
          te.key === null ? et : te.key
        )), y = i(Tt, y, et), bt === null ? X = Tt : bt.sibling = Tt, bt = Tt);
      return t && $.forEach(function(I1) {
        return e(E, I1);
      }), gt && Nl(E, et), X;
    }
    function ft(E, y, A, L) {
      if (typeof A == "object" && A !== null && A.type === St && A.key === null && A.props.ref === void 0 && (A = A.props.children), typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case kt:
            t: {
              for (var X = A.key; y !== null; ) {
                if (y.key === X) {
                  if (X = A.type, X === St) {
                    if (y.tag === 7) {
                      l(
                        E,
                        y.sibling
                      ), L = n(
                        y,
                        A.props.children
                      ), Ql(L, A), L.return = E, E = L;
                      break t;
                    }
                  } else if (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === vt && wa(X) === y.type) {
                    l(
                      E,
                      y.sibling
                    ), L = n(y, A.props), Ql(L, A), L.return = E, E = L;
                    break t;
                  }
                  l(E, y);
                  break;
                } else e(E, y);
                y = y.sibling;
              }
              A.type === St ? (L = ja(
                A.props.children,
                E.mode,
                L,
                A.key
              ), Ql(L, A), L.return = E, E = L) : (L = du(
                A.type,
                A.key,
                A.props,
                null,
                E.mode,
                L
              ), Ql(L, A), L.return = E, E = L);
            }
            return s(E);
          case W:
            t: {
              for (X = A.key; y !== null; ) {
                if (y.key === X)
                  if (y.tag === 4 && y.stateNode.containerInfo === A.containerInfo && y.stateNode.implementation === A.implementation) {
                    l(
                      E,
                      y.sibling
                    ), L = n(y, A.children || []), L.return = E, E = L;
                    break t;
                  } else {
                    l(E, y);
                    break;
                  }
                else e(E, y);
                y = y.sibling;
              }
              L = tc(A, E.mode, L), L.return = E, E = L;
            }
            return s(E);
          case vt:
            return A = wa(A), ft(
              E,
              y,
              A,
              L
            );
        }
        if (rt(A))
          return V(
            E,
            y,
            A,
            L
          );
        if (G(A)) {
          if (X = G(A), typeof X != "function") throw Error(o(150));
          return A = X.call(A), J(
            E,
            y,
            A,
            L
          );
        }
        if (typeof A.then == "function")
          return ft(
            E,
            y,
            Su(A),
            L
          );
        if (A.$$typeof === Kt)
          return ft(
            E,
            y,
            bu(E, A),
            L
          );
        zu(E, A);
      }
      return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A, y !== null && y.tag === 6 ? (l(E, y.sibling), L = n(y, A), L.return = E, E = L) : (l(E, y), L = Ps(A, E.mode, L), L.return = E, E = L), s(E)) : l(E, y);
    }
    return function(E, y, A, L) {
      try {
        ri = 0;
        var X = ft(
          E,
          y,
          A,
          L
        );
        return dn = null, X;
      } catch ($) {
        if ($ === fn || $ === vu) throw $;
        var bt = Ae(29, $, null, E.mode);
        return bt.lanes = L, bt.return = E, bt;
      } finally {
      }
    };
  }
  var _a = _f(!0), Of = _f(!1), Xl = !1;
  function oc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function fc(t, e) {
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
    if (a = a.shared, (Mt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = fu(t), gf(t, null, l), e;
    }
    return ou(t, a, e, l), fu(t);
  }
  function oi(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, yo(t, l);
    }
  }
  function dc(t, e) {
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
  var hc = !1;
  function fi() {
    if (hc) {
      var t = on;
      if (t !== null) throw t;
    }
  }
  function di(t, e, l, a) {
    hc = !1;
    var n = t.updateQueue;
    Xl = !1;
    var i = n.firstBaseUpdate, s = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var m = r, T = m.next;
      m.next = null, s === null ? i = T : s.next = T, s = m;
      var O = t.alternate;
      O !== null && (O = O.updateQueue, r = O.lastBaseUpdate, r !== s && (r === null ? O.firstBaseUpdate = T : r.next = T, O.lastBaseUpdate = m));
    }
    if (i !== null) {
      var k = n.baseState;
      s = 0, O = T = m = null, r = i;
      do {
        var S = r.lane & -536870913, _ = S !== r.lane;
        if (_ ? (yt & S) === S : (a & S) === S) {
          S !== 0 && S === Na && (hc = !0), O !== null && (O = O.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          t: {
            var V = t, J = r;
            S = e;
            var ft = l;
            switch (J.tag) {
              case 1:
                if (V = J.payload, typeof V == "function") {
                  k = V.call(ft, k, S);
                  break t;
                }
                k = V;
                break t;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = J.payload, S = typeof V == "function" ? V.call(ft, k, S) : V, S == null) break t;
                k = it({}, k, S);
                break t;
              case 2:
                Xl = !0;
            }
          }
          S = r.callback, S !== null && (t.flags |= 64, _ && (t.flags |= 8192), _ = n.callbacks, _ === null ? n.callbacks = [S] : _.push(S));
        } else
          _ = {
            lane: S,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, O === null ? (T = O = _, m = k) : O = O.next = _, s |= S;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          _ = r, r = _.next, _.next = null, n.lastBaseUpdate = _, n.shared.pending = null;
        }
      } while (!0);
      O === null && (m = k), n.baseState = m, n.firstBaseUpdate = T, n.lastBaseUpdate = O, i === null && (n.shared.lanes = 0), ea |= s, t.lanes = s, t.memoizedState = k;
    }
  }
  function Cf(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function Df(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Cf(l[t], e);
  }
  var Wl = Ve(null), Eu = Ve(0);
  function Uf(t, e) {
    t = Dl, _t(Eu, t), _t(Wl, e), Dl = t | e.baseLanes;
  }
  function gc() {
    _t(Eu, Dl), _t(Wl, Wl.current);
  }
  function mc() {
    Dl = Eu.current, ee(Wl), ee(Eu);
  }
  var oe = Ve(null), ye = null;
  function Il(t) {
    var e = t.alternate;
    _t(fe, fe.current & 1), _t(oe, t), ye === null && (e === null || Wl.current !== null || e.memoizedState !== null) && (ye = t);
  }
  function pc(t) {
    _t(fe, fe.current), _t(oe, t), ye === null && (ye = t);
  }
  function Hf(t) {
    t.tag === 22 ? (_t(fe, fe.current), _t(oe, t), ye === null && (ye = t)) : $l();
  }
  function $l() {
    _t(fe, fe.current), _t(oe, oe.current);
  }
  function Le(t) {
    ee(oe), ye === t && (ye = null), ee(fe);
  }
  var fe = Ve(0);
  function hi(t, e) {
    _t(oe, oe.current), _t(fe, e);
  }
  function yc(t) {
    ee(fe), ee(oe), ye === t && (ye = null);
  }
  function Tu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Br(l) || Gr(l)))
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
  var Ml = 0, ot = null, Rt = null, Ft = null, Nu = !1, hn = !1, Oa = !1, Au = 0, gi = 0, gn = null, ym = 0;
  function Jt() {
    throw Error(o(321));
  }
  function bc(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Re(t[l], e[l])) return !1;
    return !0;
  }
  function xc(t, e, l, a, n, i) {
    return Ml = i, ot = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, K.H = t === null || t.memoizedState === null ? bd : xd, Oa = !1, i = l(a, n), Oa = !1, hn && (i = Lf(
      e,
      l,
      a,
      n
    )), Rf(t), i;
  }
  function Rf(t) {
    K.H = Uu;
    var e = Rt !== null && Rt.next !== null;
    if (Ml = 0, Ft = Rt = ot = null, Nu = !1, gi = 0, gn = null, e) throw Error(o(300));
    t === null || Pt || (t = t.dependencies, t !== null && yu(t) && (Pt = !0));
  }
  function Lf(t, e, l, a) {
    ot = t;
    var n = 0;
    do {
      if (hn && (gn = null), gi = 0, hn = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Ft = Rt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      K.H = Tm, i = e(l, a);
    } while (hn);
    return i;
  }
  function bm() {
    var t = K.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? mi(e) : e, t = t.useState()[0], (Rt !== null ? Rt.memoizedState : null) !== t && (ot.flags |= 1024), e;
  }
  function vc() {
    var t = Au !== 0;
    return Au = 0, t;
  }
  function jc(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Sc(t) {
    if (Nu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Nu = !1;
    }
    Ml = 0, Ft = Rt = ot = null, hn = !1, gi = Au = 0, gn = null;
  }
  function xe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ft === null ? ot.memoizedState = Ft = t : Ft = Ft.next = t, Ft;
  }
  function It() {
    if (Rt === null) {
      var t = ot.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Rt.next;
    var e = Ft === null ? ot.memoizedState : Ft.next;
    if (e !== null)
      Ft = e, Rt = t;
    else {
      if (t === null)
        throw ot.alternate === null ? Error(o(467)) : Error(o(310));
      Rt = t, t = {
        memoizedState: Rt.memoizedState,
        baseState: Rt.baseState,
        baseQueue: Rt.baseQueue,
        queue: Rt.queue,
        next: null
      }, Ft === null ? ot.memoizedState = Ft = t : Ft = Ft.next = t;
    }
    return Ft;
  }
  function wu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function mi(t) {
    var e = gi;
    return gi += 1, gn === null && (gn = []), t = Af(gn, t, e), e = ot, (Ft === null ? e.memoizedState : Ft.next) === null && (e = e.alternate, K.H = e === null || e.memoizedState === null ? bd : xd), t;
  }
  function Mu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return mi(t);
      if (t.$$typeof === w) return;
      if (t.$$typeof === Kt) return re(t);
    }
    throw Error(o(438, String(t)));
  }
  function zc(t) {
    var e = null, l = ot.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = ot.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = wu(), ot.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = C;
    return e.index++, l;
  }
  function _l(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function _u(t) {
    var e = It();
    return Ec(e, Rt, t);
  }
  function Ec(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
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
      var r = s = null, m = null, T = e, O = !1;
      do {
        var k = T.lane & -536870913;
        if (k !== T.lane ? (yt & k) === k : (Ml & k) === k) {
          var S = T.revertLane;
          if (S === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null
            }), k === Na && (O = !0);
          else if ((Ml & S) === S) {
            T = T.next, S === Na && (O = !0);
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
            }, m === null ? (r = m = k, s = i) : m = m.next = k, ot.lanes |= S, ea |= S;
          k = T.action, Oa && l(i, k), i = T.hasEagerState ? T.eagerState : l(i, k);
        } else
          S = {
            lane: k,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          }, m === null ? (r = m = S, s = i) : m = m.next = S, ot.lanes |= k, ea |= k;
        T = T.next;
      } while (T !== null && T !== e);
      if (m === null ? s = i : m.next = r, !Re(i, t.memoizedState) && (Pt = !0, O && (l = on, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = s, t.baseQueue = m, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function Tc(t) {
    var e = It(), l = e.queue;
    if (l === null) throw Error(o(311));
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
  function kf(t, e, l) {
    var a = ot, n = It(), i = gt;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var s = !Re(
      (Rt || n).memoizedState,
      l
    );
    if (s && (n.memoizedState = l, Pt = !0), n = n.queue, wc(Yf.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || s || Ft !== null && (Ft.memoizedState.tag & 1) !== 0, mn(
      t ? 9 : 8,
      { destroy: void 0 },
      Gf.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Bt === null) throw Error(o(349));
      i || (Ml & 127) !== 0 || Bf(a, e, l);
    }
    return l;
  }
  function Bf(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ot.updateQueue, e === null ? (e = wu(), ot.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Gf(t, e, l, a) {
    e.value = l, e.getSnapshot = a, qf(e) && Vf(t);
  }
  function Yf(t, e, l) {
    return l(function() {
      qf(e) && Vf(t);
    });
  }
  function qf(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Re(t, l);
    } catch {
      return !0;
    }
  }
  function Vf(t) {
    var e = va(t, 2);
    e !== null && Oe(e, t, 2);
  }
  function Nc(t) {
    var e = xe();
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
  function Zf(t, e, l, a) {
    return t.baseState = l, Ec(
      t,
      Rt,
      typeof a == "function" ? a : _l
    );
  }
  function xm(t, e, l, a, n) {
    if (Du(t)) throw Error(o(485));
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
      K.T !== null ? l(!0) : i.isTransition = !1, a(i), l = e.pending, l === null ? (i.next = e.pending = i, Qf(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Qf(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var i = K.T, s = {};
      s.types = i !== null ? i.types : null, K.T = s;
      try {
        var r = l(n, a), m = K.S;
        m !== null && m(s, r), Xf(t, e, r);
      } catch (T) {
        Ac(t, e, T);
      } finally {
        i !== null && s.types !== null && (i.types = s.types), K.T = i;
      }
    } else
      try {
        i = l(n, a), Xf(t, e, i);
      } catch (T) {
        Ac(t, e, T);
      }
  }
  function Xf(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Kf(t, e, a);
      },
      function(a) {
        return Ac(t, e, a);
      }
    ) : Kf(t, e, l);
  }
  function Kf(t, e, l) {
    e.status = "fulfilled", e.value = l, Jf(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Qf(t, l)));
  }
  function Ac(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Jf(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Jf(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Wf(t, e) {
    return e;
  }
  function If(t, e) {
    if (gt) {
      var l = Bt.formState;
      if (l !== null) {
        t: {
          var a = ot;
          if (gt) {
            if (qt) {
              e: {
                for (var n = qt, i = Ie; n.nodeType !== 8; ) {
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
                qt = Fe(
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
    return l = xe(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Wf,
      lastRenderedState: e
    }, l.queue = a, l = md.bind(
      null,
      ot,
      a
    ), a.dispatch = l, a = Nc(!1), i = Dc.bind(
      null,
      ot,
      !1,
      a.queue
    ), a = xe(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = xm.bind(
      null,
      ot,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function $f(t) {
    var e = It();
    return Ff(e, Rt, t);
  }
  function Ff(t, e, l) {
    if (e = Ec(
      t,
      e,
      Wf
    )[0], t = _u(_l)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = mi(e);
      } catch (s) {
        throw s === fn ? vu : s;
      }
    else a = e;
    e = It();
    var n = e.queue, i = n.dispatch;
    return l !== e.memoizedState && (ot.flags |= 2048, mn(
      9,
      { destroy: void 0 },
      vm.bind(null, n, l),
      null
    )), [a, i, t];
  }
  function vm(t, e) {
    t.action = e;
  }
  function Pf(t) {
    var e = It(), l = Rt;
    if (l !== null)
      return Ff(e, l, t);
    It(), e = e.memoizedState, l = It();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function mn(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = ot.updateQueue, e === null && (e = wu(), ot.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function td() {
    return It().memoizedState;
  }
  function Ou(t, e, l, a) {
    var n = xe();
    ot.flags |= t, n.memoizedState = mn(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Cu(t, e, l, a) {
    var n = It();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Rt !== null && a !== null && bc(a, Rt.memoizedState.deps) ? n.memoizedState = mn(e, i, l, a) : (ot.flags |= t, n.memoizedState = mn(
      1 | e,
      i,
      l,
      a
    ));
  }
  function ed(t, e) {
    Ou(8390656, 8, t, e);
  }
  function wc(t, e) {
    Cu(2048, 8, t, e);
  }
  function jm(t) {
    ot.flags |= 4;
    var e = ot.updateQueue;
    if (e === null)
      e = wu(), ot.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function ld(t) {
    var e = It().memoizedState;
    return jm({ ref: e, nextImpl: t }), function() {
      if ((Mt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function ad(t, e) {
    return Cu(4, 2, t, e);
  }
  function nd(t, e) {
    return Cu(4, 4, t, e);
  }
  function id(t, e) {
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
  function ud(t, e, l) {
    l = l != null ? l.concat([t]) : null, Cu(4, 4, id.bind(null, e, t), l);
  }
  function Mc() {
  }
  function sd(t, e) {
    var l = It();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && bc(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function cd(t, e) {
    var l = It();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && bc(e, a[1]))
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
  function _c(t, e, l) {
    return l === void 0 || (Ml & 1073741824) !== 0 && (yt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = bh(), ot.lanes |= t, ea |= t, l);
  }
  function rd(t, e, l, a) {
    return Re(l, e) ? l : Wl.current !== null ? (t = _c(t, l, a), Re(t, e) || (Pt = !0), t) : (Ml & 106) === 0 || (Ml & 1073741824) !== 0 && (yt & 261930) === 0 ? (Pt = !0, t.memoizedState = l) : (t = bh(), ot.lanes |= t, ea |= t, e);
  }
  function od(t, e, l, a, n) {
    var i = lt.p;
    lt.p = i !== 0 && 8 > i ? i : 8;
    var s = K.T, r = {};
    r.types = s !== null ? s.types : null, K.T = r, Dc(t, !1, e, l);
    try {
      var m = n(), T = K.S;
      if (T !== null && T(r, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var O = pm(
          m,
          a
        );
        pi(
          t,
          e,
          O,
          Ye(t)
        );
      } else
        pi(
          t,
          e,
          a,
          Ye(t)
        );
    } catch (k) {
      pi(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: k },
        Ye()
      );
    } finally {
      lt.p = i, s !== null && r.types !== null && (s.types = r.types), K.T = s;
    }
  }
  function Sm() {
  }
  function Oc(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = fd(t).queue;
    od(
      t,
      n,
      e,
      Ee,
      l === null ? Sm : function() {
        return dd(t), l(a);
      }
    );
  }
  function fd(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Ee,
      baseState: Ee,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _l,
        lastRenderedState: Ee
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
  function dd(t) {
    var e = fd(t);
    e.next === null && (e = t.alternate.memoizedState), pi(
      t,
      e.next.queue,
      {},
      Ye()
    );
  }
  function Cc() {
    return re(Un);
  }
  function hd() {
    return It().memoizedState;
  }
  function gd() {
    return It().memoizedState;
  }
  function zm(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ye();
          t = Kl(l);
          var a = Jl(e, t, l);
          a !== null && (Oe(a, e, l), oi(a, e, l)), e = { cache: uc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Em(t, e, l) {
    var a = Ye();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Du(t) ? pd(e, l) : (l = $s(t, e, l, a), l !== null && (Oe(l, t, a), yd(l, e, a)));
  }
  function md(t, e, l) {
    var a = Ye();
    pi(t, e, l, a);
  }
  function pi(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Du(t)) pd(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var s = e.lastRenderedState, r = i(s, l);
          if (n.hasEagerState = !0, n.eagerState = r, Re(r, s))
            return ou(t, e, n, 0), Bt === null && ru(), !1;
        } catch {
        } finally {
        }
      if (l = $s(t, e, n, a), l !== null)
        return Oe(l, t, a), yd(l, e, a), !0;
    }
    return !1;
  }
  function Dc(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: zr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Du(t)) {
      if (e) throw Error(o(479));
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
    return t === ot || e !== null && e === ot;
  }
  function pd(t, e) {
    hn = Nu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function yd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, yo(t, l);
    }
  }
  var Uu = {
    readContext: re,
    use: Mu,
    useCallback: Jt,
    useContext: Jt,
    useEffect: Jt,
    useImperativeHandle: Jt,
    useLayoutEffect: Jt,
    useInsertionEffect: Jt,
    useMemo: Jt,
    useReducer: Jt,
    useRef: Jt,
    useState: Jt,
    useDebugValue: Jt,
    useDeferredValue: Jt,
    useTransition: Jt,
    useSyncExternalStore: Jt,
    useId: Jt,
    useHostTransitionStatus: Jt,
    useFormState: Jt,
    useActionState: Jt,
    useOptimistic: Jt,
    useMemoCache: Jt,
    useCacheRefresh: Jt,
    useEffectEvent: Jt
  }, bd = {
    readContext: re,
    use: Mu,
    useCallback: function(t, e) {
      return xe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: re,
    useEffect: ed,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Ou(
        4194308,
        4,
        id.bind(null, e, t),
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
      var l = xe();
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
      var a = xe();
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
      }, a.queue = t, t = t.dispatch = Em.bind(
        null,
        ot,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = xe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Nc(t);
      var e = t.queue, l = md.bind(null, ot, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Mc,
    useDeferredValue: function(t, e) {
      var l = xe();
      return _c(l, t, e);
    },
    useTransition: function() {
      var t = Nc(!1);
      return t = od.bind(
        null,
        ot,
        t.queue,
        !0,
        !1
      ), xe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = ot, n = xe();
      if (gt) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), Bt === null)
          throw Error(o(349));
        (yt & 127) !== 0 || Bf(a, e, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return n.queue = i, ed(Yf.bind(null, a, i, t), [
        t
      ]), a.flags |= 2048, mn(
        9,
        { destroy: void 0 },
        Gf.bind(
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
      var t = xe(), e = Bt.identifierPrefix;
      if (gt) {
        var l = fl, a = ol;
        l = (a & ~(1 << 32 - Ue(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Au++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = ym++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Cc,
    useFormState: If,
    useActionState: If,
    useOptimistic: function(t) {
      var e = xe();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Dc.bind(
        null,
        ot,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: zc,
    useCacheRefresh: function() {
      return xe().memoizedState = zm.bind(
        null,
        ot
      );
    },
    useEffectEvent: function(t) {
      var e = xe(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Mt & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, xd = {
    readContext: re,
    use: Mu,
    useCallback: sd,
    useContext: re,
    useEffect: wc,
    useImperativeHandle: ud,
    useInsertionEffect: ad,
    useLayoutEffect: nd,
    useMemo: cd,
    useReducer: _u,
    useRef: td,
    useState: function() {
      return _u(_l);
    },
    useDebugValue: Mc,
    useDeferredValue: function(t, e) {
      var l = It();
      return rd(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = _u(_l)[0], e = It().memoizedState;
      return [
        typeof t == "boolean" ? t : mi(t),
        e
      ];
    },
    useSyncExternalStore: kf,
    useId: hd,
    useHostTransitionStatus: Cc,
    useFormState: $f,
    useActionState: $f,
    useOptimistic: function(t, e) {
      var l = It();
      return Zf(l, Rt, t, e);
    },
    useMemoCache: zc,
    useCacheRefresh: gd,
    useEffectEvent: ld
  }, Tm = {
    readContext: re,
    use: Mu,
    useCallback: sd,
    useContext: re,
    useEffect: wc,
    useImperativeHandle: ud,
    useInsertionEffect: ad,
    useLayoutEffect: nd,
    useMemo: cd,
    useReducer: Tc,
    useRef: td,
    useState: function() {
      return Tc(_l);
    },
    useDebugValue: Mc,
    useDeferredValue: function(t, e) {
      var l = It();
      return Rt === null ? _c(l, t, e) : rd(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Tc(_l)[0], e = It().memoizedState;
      return [
        typeof t == "boolean" ? t : mi(t),
        e
      ];
    },
    useSyncExternalStore: kf,
    useId: hd,
    useHostTransitionStatus: Cc,
    useFormState: Pf,
    useActionState: Pf,
    useOptimistic: function(t, e) {
      var l = It();
      return Rt !== null ? Zf(l, Rt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: zc,
    useCacheRefresh: gd,
    useEffectEvent: ld
  };
  function Uc(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : it({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Hc = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ye(), n = Kl(a);
      n.payload = e, l != null && (n.callback = l), e = Jl(t, n, a), e !== null && (Oe(e, t, a), oi(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ye(), n = Kl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Jl(t, n, a), e !== null && (Oe(e, t, a), oi(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ye(), a = Kl(l);
      a.tag = 2, e != null && (a.callback = e), e = Jl(t, a, l), e !== null && (Oe(e, t, l), oi(e, t, l));
    }
  };
  function vd(t, e, l, a, n, i, s) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, i, s) : e.prototype && e.prototype.isPureReactComponent ? !li(l, a) || !li(n, i) : !0;
  }
  function jd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && Hc.enqueueReplaceState(e, e.state, null);
  }
  function Ca(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = it({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function Sd(t) {
    cu(t);
  }
  function zd(t) {
    console.error(t);
  }
  function Ed(t) {
    cu(t);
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
  function Td(t, e, l) {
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
  function Rc(t, e, l) {
    return l = Kl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Hu(t, e);
    }, l;
  }
  function Nd(t) {
    return t = Kl(t), t.tag = 3, t;
  }
  function Ad(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        Td(e, l, a);
      };
    }
    var s = l.stateNode;
    s !== null && typeof s.componentDidCatch == "function" && (t.callback = function() {
      Td(e, l, a), typeof n != "function" && (la === null ? la = /* @__PURE__ */ new Set([this]) : la.add(this));
      var r = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function Nm(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && Ea(
        e,
        l,
        n,
        !0
      ), l = oe.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ye === null ? ls() : l.alternate === null && Wt === 0 && (Wt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ju ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), vr(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ju ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), vr(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return vr(t, a, n), ls(), !1;
    }
    if (gt)
      return e = oe.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== lc && (t = Error(o(422), { cause: a }), ii(Ke(t, l)))) : (a !== lc && (e = Error(o(423), {
        cause: a
      }), ii(
        Ke(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Ke(a, l), n = Rc(
        t.stateNode,
        a,
        n
      ), dc(t, n), Wt !== 4 && (Wt = 2)), !1;
    var i = Error(o(520), { cause: a });
    if (i = Ke(i, l), Ei === null ? Ei = [i] : Ei.push(i), Wt !== 4 && (Wt = 2), e === null) return !0;
    a = Ke(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = Rc(l.stateNode, a, t), dc(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (la === null || !la.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Nd(n), Ad(
              n,
              t,
              l,
              a
            ), dc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Lc = Error(o(461)), Pt = !1;
  function le(t, e, l, a) {
    e.child = t === null ? Of(e, null, l, a) : _a(
      e,
      t.child,
      l,
      a
    );
  }
  function wd(t, e, l, a, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in a) {
      var s = {};
      for (var r in a)
        r !== "ref" && (s[r] = a[r]);
    } else s = a;
    return Ta(e), a = xc(
      t,
      e,
      l,
      s,
      i,
      n
    ), r = vc(), t !== null && !Pt ? (jc(t, e, n), Ol(t, e, n)) : (gt && r && gu(e), e.flags |= 1, le(t, e, a, n), e.child);
  }
  function Md(t, e, l, a, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !Fs(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, _d(
        t,
        e,
        i,
        a,
        n
      )) : (t = du(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Qc(t, n)) {
      var s = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : li, l(s, a) && t.ref === e.ref)
        return Ol(t, e, n);
    }
    return e.flags |= 1, t = Tl(i, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function _d(t, e, l, a, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (li(i, a) && t.ref === e.ref)
        if (Pt = !1, e.pendingProps = a = i, Qc(t, n))
          (t.flags & 131072) !== 0 && (Pt = !0);
        else
          return e.lanes = t.lanes, Ol(t, e, n);
    }
    return kc(
      t,
      e,
      l,
      a,
      n
    );
  }
  function Od(t, e, l, a) {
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
        return Cd(
          t,
          e,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && xu(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Uf(e, i) : gc(), Hf(e);
      else
        return a = e.lanes = 536870912, Cd(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (xu(e, i.cachePool), Uf(e, i), $l(), e.memoizedState = null) : (t !== null && xu(e, null), gc(), $l());
    return le(t, e, n, l), e.child;
  }
  function yi(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Cd(t, e, l, a, n) {
    var i = cc();
    return i = i === null ? null : { parent: $t._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && xu(e, null), gc(), Hf(e), t !== null && Ea(t, e, a, !0), e.childLanes = n, null;
  }
  function Ru(t, e) {
    return e = Lu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Dd(t, e, l) {
    return _a(e, t.child, null, l), t = Ru(e, e.pendingProps), t.flags |= 2, Le(e), e.memoizedState = null, t;
  }
  function Am(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (gt) {
        if (a.mode === "hidden")
          return t = Ru(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, yi(null, t);
        if (pc(e), (t = qt) ? (t = i0(
          t,
          Ie
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Yl !== null ? { id: ol, overflow: fl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = pf(t), l.return = e, e.child = l, ie = e, qt = null)) : t = null, t === null) throw Vl(e);
        return e.lanes = 536870912, null;
      }
      return Ru(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if (pc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = Dd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Pt || Ea(t, e, l, !1), n = (l & t.childLanes) !== 0, Pt || n) {
        if (Wl.current === null) {
          if (a = Bt, a !== null && (s = bo(a, l), s !== 0 && s !== i.retryLane))
            throw i.retryLane = s, va(t, s), Oe(a, t, s), Lc;
          ls();
        }
        e = Dd(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, qt = Fe(s.nextSibling), ie = e, gt = !0, ql = null, Ie = !1, t !== null && xf(e, t), e = Ru(e, a), e.flags |= 134221824;
      return e;
    }
    return t = Tl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function pn(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function kc(t, e, l, a, n) {
    return Ta(e), l = xc(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = vc(), t !== null && !Pt ? (jc(t, e, n), Ol(t, e, n)) : (gt && a && gu(e), e.flags |= 1, le(t, e, l, n), e.child);
  }
  function Ud(t, e, l, a, n, i) {
    return Ta(e), e.updateQueue = null, l = Lf(
      e,
      a,
      l,
      n
    ), Rf(t), a = vc(), t !== null && !Pt ? (jc(t, e, i), Ol(t, e, i)) : (gt && a && gu(e), e.flags |= 1, le(t, e, l, i), e.child);
  }
  function Hd(t, e, l, a, n) {
    if (Ta(e), e.stateNode === null) {
      var i = un, s = l.contextType;
      typeof s == "object" && s !== null && (i = re(s)), i = new l(a, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Hc, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = a, i.state = e.memoizedState, i.refs = {}, oc(e), s = l.contextType, i.context = typeof s == "object" && s !== null ? re(s) : un, i.state = e.memoizedState, s = l.getDerivedStateFromProps, typeof s == "function" && (Uc(
        e,
        l,
        s,
        a
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (s = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), s !== i.state && Hc.enqueueReplaceState(i, i.state, null), di(e, a, i, n), fi(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      i = e.stateNode;
      var r = e.memoizedProps, m = Ca(l, r);
      i.props = m;
      var T = i.context, O = l.contextType;
      s = un, typeof O == "object" && O !== null && (s = re(O));
      var k = l.getDerivedStateFromProps;
      O = typeof k == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = e.pendingProps !== r, O || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || T !== s) && jd(
        e,
        i,
        a,
        s
      ), Xl = !1;
      var S = e.memoizedState;
      i.state = S, di(e, a, i, n), fi(), T = e.memoizedState, r || S !== T || Xl ? (typeof k == "function" && (Uc(
        e,
        l,
        k,
        a
      ), T = e.memoizedState), (m = Xl || vd(
        e,
        l,
        m,
        a,
        S,
        T,
        s
      )) ? (O || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = T), i.props = a, i.state = T, i.context = s, a = m) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      i = e.stateNode, fc(t, e), s = e.memoizedProps, O = Ca(l, s), i.props = O, k = e.pendingProps, S = i.context, T = l.contextType, m = un, typeof T == "object" && T !== null && (m = re(T)), r = l.getDerivedStateFromProps, (T = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== k || S !== m) && jd(
        e,
        i,
        a,
        m
      ), Xl = !1, S = e.memoizedState, i.state = S, di(e, a, i, n), fi();
      var _ = e.memoizedState;
      s !== k || S !== _ || Xl || t !== null && t.dependencies !== null && yu(t.dependencies) ? (typeof r == "function" && (Uc(
        e,
        l,
        r,
        a
      ), _ = e.memoizedState), (O = Xl || vd(
        e,
        l,
        O,
        a,
        S,
        _,
        m
      ) || t !== null && t.dependencies !== null && yu(t.dependencies)) ? (T || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, _, m), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        _,
        m
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && S === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && S === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = _), i.props = a, i.state = _, i.context = m, a = O) : (typeof i.componentDidUpdate != "function" || s === t.memoizedProps && S === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === t.memoizedProps && S === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return i = a, pn(t, e), a = (e.flags & 128) !== 0, i || a ? (i = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && a ? (e.child = _a(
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
  function Rd(t, e, l, a) {
    return Sa(), e.flags |= 256, le(t, e, l, a), e.child;
  }
  var Bc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Gc(t) {
    return { baseLanes: t, cachePool: Tf() };
  }
  function Yc(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ge), t;
  }
  function Ld(t, e, l) {
    var a = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, s;
    if ((s = i) || (s = t !== null && t.memoizedState === null ? !1 : (fe.current & 2) !== 0), s && (n = !0, e.flags &= -129), s = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (gt) {
        if (n ? Il(e) : $l(), (t = qt) ? (t = i0(
          t,
          Ie
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Yl !== null ? { id: ol, overflow: fl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = pf(t), l.return = e, e.child = l, ie = e, qt = null)) : t = null, t === null) throw Vl(e);
        return Gr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? ($l(), n = e.mode, i = Lu(
        { mode: "hidden", children: i },
        n
      ), a = ja(
        a,
        n,
        l,
        null
      ), i.return = e, a.return = e, i.sibling = a, e.child = i, a = e.child, a.memoizedState = Gc(l), a.childLanes = Yc(
        t,
        s,
        l
      ), e.memoizedState = Bc, yi(null, a)) : (Il(e), qc(e, i));
    }
    var r = t.memoizedState;
    if (r !== null) {
      var m = r.dehydrated;
      if (m !== null)
        return wm(
          t,
          e,
          i,
          s,
          a,
          m,
          r,
          l
        );
    }
    return n ? ($l(), n = a.fallback, i = e.mode, r = t.child, m = r.sibling, a = Tl(r, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = r.subtreeFlags & 1206910976, m !== null ? n = Tl(m, n) : (n = ja(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, yi(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Gc(l) : (i = n.cachePool, i !== null ? (r = $t._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = Tf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Yc(
      t,
      s,
      l
    ), e.memoizedState = Bc, yi(t.child, a)) : (Il(e), l = t.child, t = l.sibling, l = Tl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (s = e.deletions, s === null ? (e.deletions = [t], e.flags |= 16) : s.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function qc(t, e) {
    return e = Lu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Lu(t, e) {
    return t = Ae(22, t, null, e), t.lanes = 0, t;
  }
  function ku(t, e, l) {
    return _a(e, t.child, null, l), t = qc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function wm(t, e, l, a, n, i, s, r) {
    if (l)
      return e.flags & 256 ? (Il(e), e.flags &= -257, ku(
        t,
        e,
        r
      )) : e.memoizedState !== null ? ($l(), e.child = t.child, e.flags |= 128, null) : ($l(), i = n.fallback, s = e.mode, n = Lu(
        { mode: "visible", children: n.children },
        s
      ), i = ja(
        i,
        s,
        r,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, _a(e, t.child, null, r), n = e.child, n.memoizedState = Gc(r), n.childLanes = Yc(
        t,
        a,
        r
      ), e.memoizedState = Bc, yi(null, n));
    if (Il(e), Gr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var m = a.dgst;
      return a = m, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, ii({ value: n, source: null, stack: null })), ku(
        t,
        e,
        r
      );
    }
    if (Pt || Ea(t, e, r, !1), a = (r & t.childLanes) !== 0, Pt || a) {
      if (Wl.current !== null)
        return ku(
          t,
          e,
          r
        );
      if (a = Bt, a !== null && (n = bo(
        a,
        r
      ), n !== 0 && n !== s.retryLane))
        throw s.retryLane = n, va(t, n), Oe(a, t, n), Lc;
      return Br(i) || ls(), ku(
        t,
        e,
        r
      );
    }
    return Br(i) ? (e.flags |= 192, e.child = t.child, null) : (t = s.treeContext, qt = Fe(i.nextSibling), ie = e, gt = !0, ql = null, Ie = !1, t !== null && xf(e, t), e = qc(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function kd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), pu(t.return, e, l);
  }
  function Bd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Tu(l) === null && (e = t), t = t.sibling;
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
  function Vc(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function Zc(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var s = fe.current;
    if (e.flags & 128)
      return hi(e, s), null;
    var r = (s & 2) !== 0;
    if (r ? (s = s & 1 | 2, e.flags |= 128) : s &= 1, hi(e, s), n === "backwards" && t !== null ? (Vc(t), le(t, e, a, l), Vc(t)) : le(t, e, a, l), a = gt ? ni : 0, !r && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && kd(t, l, e);
        else if (t.tag === 19)
          kd(t, l, e);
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
        l = Bd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Vc(e)), Bu(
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
          if (t = n.alternate, t !== null && Tu(t) === null) {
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
        l = Bd(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), Bu(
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
  function Gd(t, e, l) {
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
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, l = Tl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Tl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Qc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && yu(t)));
  }
  function Mm(t, e, l) {
    switch (e.tag) {
      case 3:
        Ya(e, e.stateNode.containerInfo), Zl(e, $t, t.memoizedState.cache), Sa();
        break;
      case 27:
      case 5:
        Yn(e);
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
          return e.flags |= 128, pc(e), null;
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
          return a || (l & n) !== 0 ? Ld(t, e, l) : (Il(e), t = Ol(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Il(e);
        break;
      case 19:
        if (e.flags & 128)
          return Zc(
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
            return Zc(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), hi(e, fe.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, Od(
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
  function Yd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Pt = !0;
      else {
        if (!Qc(t, l) && (e.flags & 128) === 0)
          return Pt = !1, Mm(
            t,
            e,
            l
          );
        Pt = (t.flags & 131072) !== 0;
      }
    else
      Pt = !1, gt && (e.flags & 1048576) !== 0 && bf(e, ni, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = wa(e.elementType), e.type = t, typeof t == "function")
            Fs(t) ? (a = Ca(t, a), e.tag = 1, e = Hd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = kc(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === q) {
                e.tag = 11, e = wd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === zt) {
                e.tag = 14, e = Md(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Kt) {
                e.tag = 10, e.type = t, e = Gd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = ct(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return kc(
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
        ), Hd(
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
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, fc(t, e), di(e, a, null, l);
          var s = e.memoizedState;
          if (a = s.cache, Zl(e, $t, a), a !== i.cache && ic(
            e,
            [$t],
            l,
            !0
          ), fi(), a = s.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: s.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Rd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Ke(
                Error(o(424)),
                e
              ), ii(n), e = Rd(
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
              for (qt = Fe(t.firstChild), ie = e, gt = !0, ql = null, Ie = !0, l = Of(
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
        return pn(t, e), t === null ? (l = d0(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : gt || (e.stateNode = Qh(
          e.type,
          e.pendingProps,
          Ce.current,
          e
        )) : e.memoizedState = d0(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Yn(e), t === null && gt && (a = e.stateNode = c0(
          e.type,
          e.pendingProps,
          Ce.current
        ), ie = e, Ie = !0, n = qt, ia(e.type) ? (Yr = n, qt = Fe(a.firstChild)) : qt = n), le(
          t,
          e,
          e.pendingProps.children,
          l
        ), pn(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && gt && ((n = a = qt) && (a = z1(
          a,
          e.type,
          e.pendingProps,
          Ie
        ), a !== null ? (e.stateNode = a, ie = e, qt = Fe(a.firstChild), Ie = !1, n = !0) : n = !1), n || Vl(e)), Yn(e), n = e.type, i = e.pendingProps, s = t !== null ? t.memoizedProps : null, a = i.children, Cr(n, i) ? a = null : s !== null && Cr(n, s) && (e.flags |= 32), e.memoizedState !== null && (n = xc(
          t,
          e,
          bm,
          null,
          null,
          l
        ), Un._currentValue = n), pn(t, e), le(t, e, a, l), e.child;
      case 6:
        return t === null && gt && ((t = l = qt) && (l = E1(
          l,
          e.pendingProps,
          Ie
        ), l !== null ? (e.stateNode = l, ie = e, qt = null, t = !0) : t = !1), t || Vl(e)), null;
      case 13:
        return Ld(t, e, l);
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
        return wd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, pn(t, e), le(t, e, a, l), e.child;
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
        return Gd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, Ta(e), n = re(n), a = a(n), e.flags |= 1, le(t, e, a, l), e.child;
      case 14:
        return Md(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return _d(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return Zc(t, e, l);
      case 31:
        return Am(t, e, l);
      case 22:
        return Od(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return Ta(e), a = re($t), t === null ? (n = cc(), n === null && (n = Bt, i = uc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), e.memoizedState = { parent: a, cache: n }, oc(e), Zl(e, $t, n)) : ((t.lanes & l) !== 0 && (fc(t, e), di(e, null, null, l), fi()), n = t.memoizedState, i = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Zl(e, $t, a)) : (a = i.cache, Zl(e, $t, a), a !== n.cache && ic(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : gt && gu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : pn(t, e), le(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function Cl(t) {
    t.flags |= 4;
  }
  function Xc(t, e, l, a, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? p0(e, a) : p0(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Sh()) t.flags |= 8192;
        else
          throw Ma = ju, rc;
    } else t.flags &= -16777217;
  }
  function qd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !y0(e))
      if (Sh()) t.flags |= 8192;
      else
        throw Ma = ju, rc;
  }
  function Gu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? mo() : 536870912, t.lanes |= e, jn |= e);
  }
  function bi(t, e) {
    if (!gt)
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
  function Vt(t) {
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
    switch (ec(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Vt(e), null;
      case 1:
        return Vt(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), wl($t), Ll(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (rn(e) ? Cl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, ac())), Vt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (Cl(e), i !== null ? (Vt(e), qd(e, i)) : (Vt(e), Xc(
          e,
          n,
          null,
          a,
          l
        ))) : i ? i !== t.memoizedState ? (Cl(e), Vt(e), qd(e, i)) : (Vt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Cl(e), Vt(e), Xc(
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
              throw Error(o(166));
            return Vt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Ze.current, rn(e) ? vf(e) : (t = c0(n, a, l), e.stateNode = t, Cl(e));
        }
        return Vt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ga(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Cl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Vt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Ze.current, rn(e))
            vf(e);
          else {
            var s = Mi(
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
            i[ce] = e, i[Ne] = a;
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
            t: switch (he(i, n, a), n) {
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
        return Vt(e), e.subtreeFlags &= -33554433, Xc(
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
            throw Error(o(166));
          if (t = Ce.current, rn(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = ie, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[ce] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Yh(t.nodeValue, l)), t || Vl(e, !0);
          } else
            t = Mi(t).createTextNode(
              a
            ), t[ce] = e, e.stateNode = t;
        }
        return Vt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = rn(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[ce] = e;
            } else
              Sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Vt(e), t = !1;
          } else
            l = ac(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Vt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = rn(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[ce] = e;
            } else
              Sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Vt(e), n = !1;
          } else
            n = ac(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
        }
        return Le(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Gu(e, e.updateQueue), Vt(e), null);
      case 4:
        return Ll(), t === null && Ar(e.stateNode.containerInfo), e.flags |= 67108864, Vt(e), null;
      case 10:
        return wl(e.type), Vt(e), null;
      case 19:
        if (yc(e), a = e.memoizedState, a === null) return Vt(e), null;
        if (n = (e.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) bi(a, !1);
          else {
            if (Wt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Tu(t), i !== null) {
                  for (e.flags |= 128, bi(a, !1), t = i.updateQueue, e.updateQueue = t, Gu(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    mf(l, t), l = l.sibling;
                  return hi(
                    e,
                    fe.current & 1 | 2
                  ), gt && Nl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && pe() > Fu && (e.flags |= 128, n = !0, bi(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Tu(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, Gu(e, t), bi(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !gt)
                return Vt(e), null;
            } else
              2 * pe() - a.renderingStartTime > Fu && l !== 536870912 && (e.flags |= 128, n = !0, bi(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = pe(), t.sibling = null, i = fe.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || gt ? hi(e, i) : (l = i, _t(oe, e), _t(fe, l), ye === null && (ye = e)), gt && Nl(e, a.treeForkCount), t;
        }
        return Vt(e), null;
      case 22:
      case 23:
        return Le(e), mc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Vt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Vt(e), l = e.updateQueue, l !== null && Gu(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && ee(Aa), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), wl($t), Vt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Vt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function Om(t, e) {
    switch (ec(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return wl($t), Ll(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ga(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Le(e), e.alternate === null)
            throw Error(o(340));
          Sa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Le(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          Sa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return yc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ll(), null;
      case 10:
        return wl(e.type), null;
      case 22:
      case 23:
        return Le(e), mc(), t !== null && ee(Aa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return wl($t), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vd(t, e) {
    switch (ec(e), e.tag) {
      case 3:
        wl($t), Ll();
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
        yc(e);
        break;
      case 10:
        wl(e.type);
        break;
      case 22:
      case 23:
        Le(e), mc(), t !== null && ee(Aa);
        break;
      case 24:
        wl($t);
    }
  }
  function xi(t, e) {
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
    } catch (r) {
      Dt(e, e.return, r);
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
            var s = a.inst, r = s.destroy;
            if (r !== void 0) {
              s.destroy = void 0, n = e;
              var m = l, T = r;
              try {
                T();
              } catch (O) {
                Dt(
                  n,
                  m,
                  O
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (O) {
      Dt(e, e.return, O);
    }
  }
  function Zd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Df(e, l);
      } catch (a) {
        Dt(t, t.return, a);
      }
    }
  }
  function Qd(t, e, l) {
    l.props = Ca(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Dt(t, e, a);
    }
  }
  function dl(t, e) {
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
              j(
                t.child,
                !1,
                j1,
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
    } catch (r) {
      Dt(t, e, r);
    }
  }
  function de(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Dt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Dt(t, e, n);
        }
      else l.current = null;
  }
  function Yu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        n0(
          t.stateNode,
          e[l]
        );
  }
  function Xd(t) {
    for (var e = t.return; e !== null && (Jc(e) && n0(t.stateNode, e.stateNode), !Kc(e)); )
      e = e.return;
  }
  function vi(t) {
    for (var e = t.return; e !== null && (Jc(e) && S1(t.stateNode, e.stateNode), !Kc(e)); )
      e = e.return;
  }
  function Kc(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Jc(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Wc(t) {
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
      Dt(t, t.return, n);
    }
  }
  function Ic(t, e, l) {
    try {
      var a = t.stateNode;
      a1(a, t.type, l, e), a[Ne] = e;
    } catch (n) {
      Dt(t, t.return, n);
    }
  }
  function Kd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ia(t.type) || t.tag === 4;
  }
  function $c(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Kd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ia(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Fc(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = rl)), Yu(t, a), wt = !0;
    else if (n !== 4 && (n === 27 && (Yu(t, a), a = null, ia(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Fc(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Fc(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function qu(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), Yu(t, a), wt = !0;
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
  function Jd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      he(e, a, l), e[ce] = t, e[Ne] = l;
    } catch (i) {
      Dt(t, t.return, i);
    }
  }
  var Vu = !1, ke = null;
  function Wd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Vu = !0);
  }
  var hl = null;
  function Id() {
    var t = hl;
    return hl = null, t;
  }
  var we = 0;
  function yn(t, e, l, a, n) {
    return we = 0, $d(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function $d(t, e, l, a, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var s = t.stateNode;
        if (a !== null) {
          var r = Hr(s);
          a.push(r), r.view && (i = !0);
        } else
          i || Hr(s).view && (i = !0);
        Vu = !0, Ih(
          s,
          we === 0 ? e : e + "_" + we,
          l
        ), we++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || $d(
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
            throw Error(o(544));
          var l = e.name;
          e = El(e.default, e.share), e !== "none" && (yn(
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
  function Pc(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = zl(a, l), i = El(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? yn(t, n, i, null, !1) ? (Zu(t), l.paired || e || Tn(t, a.onEnter)) : gl(t.child, !1) : Zu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Pc(t, e), t = t.sibling;
    else Zu(t);
  }
  function tr(t) {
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
                  if (i !== "none" && (yn(
                    t,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, Tn(t, l.onShare)) : gl(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            tr(t);
          }
          t = t.sibling;
        }
    }
  }
  function er(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = zl(e, t.stateNode), a = ke !== null ? ke.get(l) : void 0, n = El(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (yn(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, ke.delete(l), Tn(t, e.onShare)) : Tn(t, e.onExit) : gl(t.child, !1)), ke !== null && tr(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        er(t), t = t.sibling;
    else
      ke !== null && tr(t);
  }
  function Fd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = zl(e, t.stateNode);
        e = El(e.default, e.update), t.flags &= -5, e !== "none" && yn(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Fd(t);
      t = t.sibling;
    }
  }
  function lr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, gl(t.child, !1));
          }
          lr(t);
        }
        t = t.sibling;
      }
  }
  function Qu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, gl(t.child, !1), lr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Qu(t), t = t.sibling;
    else lr(t);
  }
  function Pd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? gl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Pd(t), t = t.sibling;
  }
  function ar(t, e, l, a, n, i, s) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (i !== null && we < i.length) {
          var T = i[we], O = Hr(m);
          (T.view || O.view) && (r = !0);
          var k;
          if (k = (t.flags & 4) === 0)
            if (O.clip) k = !0;
            else {
              k = T.rect;
              var S = O.rect;
              k = k.y !== S.y || k.x !== S.x || k.height !== S.height || k.width !== S.width;
            }
          k && (t.flags |= 4), O.abs ? O = !T.abs : (T = T.rect, O = O.rect, O = T.height !== O.height || T.width !== O.width), O && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Ih(
          m,
          we === 0 ? l : l + "_" + we,
          n
        ), r && (t.flags & 4) !== 0 || (hl === null && (hl = []), hl.push(
          m,
          we === 0 ? a : a + "_" + we,
          e.memoizedProps
        )), we++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s ? t.flags |= e.flags & 32 : ar(
        t,
        e.child,
        l,
        a,
        n,
        i,
        s
      ) && (r = !0));
      e = e.sibling;
    }
    return r;
  }
  function th(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = zl(l, a), i = El(l.default, l.update), s;
        s = t.memoizedState, t.memoizedState = null, a = t;
        var r = t.child;
        we = 0, n = ar(
          a,
          r,
          n,
          n,
          i,
          s,
          !1
        ), (t.flags & 4) !== 0 && n && Tn(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && th(t);
      t = t.sibling;
    }
  }
  var ue = !1, Ot = !1, ml = !1, nr = !1, eh = typeof WeakSet == "function" ? WeakSet : Set, se = null, pl = !1, ji = !1, Xu = !1, ir = !1;
  function Cm(t, e, l) {
    if (t = t.containerInfo, _r = Hn, t = nf(t), Qs(t)) {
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
            var r = 0, m = -1, T = -1, O = 0, k = 0, S = t, _ = null;
            e: for (; ; ) {
              for (var V; S !== a || i !== 0 && S.nodeType !== 3 || (m = r + i), S !== s || n !== 0 && S.nodeType !== 3 || (T = r + n), S.nodeType === 3 && (r += S.nodeValue.length), (V = S.firstChild) !== null; )
                _ = S, S = V;
              for (; ; ) {
                if (S === t) break e;
                if (_ === a && ++O === i && (m = r), _ === s && ++k === n && (T = r), (V = S.nextSibling) !== null) break;
                S = _, _ = S.parentNode;
              }
              S = V;
            }
            a = m === -1 || T === -1 ? null : { start: m, end: T };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Or = { focusedElem: t, selectionRange: a }, Hn = !1, l = (l & 335544064) === l, se = e, e = l ? 9270 : 1024; se !== null; ) {
      if (t = se, l && (a = t.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && er(a[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Wd(t), Ku(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && er(a), Ku(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Wd(t), Ku(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, se = a) : (l && Fd(t), Ku(l));
      }
    }
    ke = null;
  }
  function Ku(t) {
    for (; se !== null; ) {
      var e = se, l = t, a = e.alternate, n = e.flags;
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
            } catch (r) {
              Dt(e, e.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              kr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  kr(a);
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
          ), n = e.memoizedProps, n = El(n.default, n.update), n !== "none" && yn(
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
        a.return = e.return, se = a;
        break;
      }
      se = e.return;
    }
  }
  function lh(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        yl(t, l), a & 4 && xi(5, l);
        break;
      case 1:
        if (yl(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (s) {
              Dt(l, l.return, s);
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
              Dt(
                l,
                l.return,
                s
              );
            }
          }
        a & 64 && Zd(l), a & 512 && dl(l, l.return);
        break;
      case 3:
        if (yl(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
            Df(t, e);
          } catch (s) {
            Dt(l, l.return, s);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Jd(l);
      case 26:
      case 5:
        yl(t, l), e === null && a & 4 && Wc(l), a & 512 && dl(l, l.return);
        break;
      case 12:
        yl(t, l);
        break;
      case 31:
        yl(t, l), a & 4 && uh(t, l);
        break;
      case 13:
        yl(t, l), a & 4 && sh(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Zm.bind(
          null,
          l
        ), T1(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || ue, !a) {
          var i = e !== null && e.memoizedState !== null || Ot;
          e = ue, n = Ot, ue = a, (Ot = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), nl(
            t,
            l,
            a
          )) : yl(t, l), ue = e, Ot = n;
        }
        break;
      case 30:
        yl(t, l), a & 512 && dl(l, l.return);
        break;
      case 7:
        a & 512 && dl(l, l.return);
      default:
        yl(t, l);
    }
  }
  function ur(t, e) {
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
        } catch (m) {
          Dt(t, t.return, m);
        }
        sr(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, wt = !0;
        } catch (m) {
          Dt(t, t.return, m);
        }
        break;
      case 18:
        try {
          var r = t.stateNode;
          e ? Wh(r, !0) : Wh(t.stateNode, !1);
        } catch (m) {
          Dt(t, t.return, m);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && ur(t, e);
        break;
      default:
        ur(t, e);
    }
  }
  function sr(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              ah(l, a);
              break t;
            case 22:
              l.memoizedState === null && sr(l, a);
              break t;
            default:
              sr(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function nh(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, nh(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Fi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Qt = null, Me = !1;
  function ll(t, e, l) {
    for (l = l.child; l !== null; )
      ih(t, e, l), l = l.sibling;
  }
  function ih(t, e, l) {
    if (De && typeof De.onCommitFiberUnmount == "function")
      try {
        De.onCommitFiberUnmount(Zn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ot || de(l, e), ll(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ot && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ot || de(l, e), vi(l);
        var a = Qt, n = Me;
        ia(l.type) && (Qt = l.stateNode, Me = !1), ll(
          t,
          e,
          l
        ), r0(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Qt = a, Me = n;
        break;
      case 5:
        Ot || de(l, e), vi(l);
      case 6:
        if (l.tag === 6 && vi(l), a = Qt, n = Me, Qt = null, ll(
          t,
          e,
          l
        ), Qt = a, Me = n, Qt !== null)
          if (Me)
            try {
              (Qt.nodeType === 9 ? Qt.body : Qt.nodeName === "HTML" ? Qt.ownerDocument.body : Qt).removeChild(l.stateNode), wt = !0;
            } catch (i) {
              Dt(
                l,
                e,
                i
              );
            }
          else
            try {
              Qt.removeChild(l.stateNode), wt = !0;
            } catch (i) {
              Dt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Qt !== null && (Me ? (t = Qt, Jh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), Rn(t)) : Jh(Qt, l.stateNode));
        break;
      case 4:
        a = Qt, n = Me, Qt = l.stateNode.containerInfo, Me = !0, ll(
          t,
          e,
          l
        ), Qt = a, Me = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Fl(2, l, e), Ot || Fl(4, l, e), ll(
          t,
          e,
          l
        );
        break;
      case 1:
        Ot || (de(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Qd(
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
        Ot = (a = Ot) || l.memoizedState !== null, ll(
          t,
          e,
          l
        ), Ot = a;
        break;
      case 30:
        de(l, e), ll(
          t,
          e,
          l
        );
        break;
      case 7:
        Ot || de(l, e), ll(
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
        Dt(e, e.return, l);
      }
    }
  }
  function sh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Rn(t);
      } catch (l) {
        Dt(e, e.return, l);
      }
  }
  function Dm(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new eh()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new eh()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Ju(t, e) {
    var l = Dm(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Qm.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ve(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], s = t, r = e, m = r;
        t: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (ia(m.type)) {
                Qt = m.stateNode, Me = !1;
                break t;
              }
              break;
            case 5:
              Qt = m.stateNode, Me = !1;
              break t;
            case 3:
            case 4:
              Qt = m.stateNode.containerInfo, Me = !0;
              break t;
          }
          m = m.return;
        }
        if (Qt === null) throw Error(o(160));
        ih(s, r, i), Qt = null, Me = !1, s = i.alternate, s !== null && (s.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        ch(e, t, l), e = e.sibling;
  }
  var al = null;
  function ch(t, e, l) {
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
        ve(e, t, l), je(t), n & 4 && (Fl(3, t, t.return), xi(3, t), Fl(5, t, t.return));
        break;
      case 1:
        ve(e, t, l), je(t), n & 512 && (Ot || a === null || de(a, a.return)), n & 64 && ue && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = al, ve(e, t, l), je(t), n & 512 && (Ot || a === null || de(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (ue)
                  t.stateNode = Qh(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[Kn] || a[ce] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), he(a, e, l), a[ce] = t, ne(a), e = a;
                        break t;
                      case "link":
                        if (i = m0(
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
                        a = n.createElement(e), he(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = m0(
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
                        a = n.createElement(e), he(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[ce] = t, ne(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                ue || Qr(i, t.type, t.stateNode);
            else
              t.stateNode = g0(
                i,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || Ot || e.parentNode.removeChild(e)) : n.count--, l === null ? ue || Qr(i, t.type, t.stateNode) : g0(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && Ic(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ve(e, t, l), je(t), n & 512 && (Ot || a === null || de(a, a.return)), a !== null && n & 4 && Ic(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = ml, ml = !1, ve(e, t, l), ml = i, je(t), n & 512 && (Ot || a === null || de(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Fa(e, ""), wt = !0;
          } catch (O) {
            Dt(t, t.return, O);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Ic(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (nr = !0);
        break;
      case 6:
        if (ve(e, t, l), je(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, wt = !0;
          } catch (O) {
            Dt(t, t.return, O);
          }
        }
        break;
      case 3:
        if (wt = !1, rs = null, i = al, al = _i(e.containerInfo), ve(e, t, l), al = i, je(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Rn(e.containerInfo);
          } catch (O) {
            Dt(t, t.return, O);
          }
        nr && (nr = !1, rh(t)), wt = !1;
        break;
      case 4:
        n = ml, ml = ue, a = wo(), i = al, al = _i(
          t.stateNode.containerInfo
        ), ve(e, t, l), je(t), al = i, wt && ji && (Xu = !0), wt = a, ml = n;
        break;
      case 12:
        ve(e, t, l), je(t);
        break;
      case 31:
        ve(e, t, l), je(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ju(t, e)));
        break;
      case 13:
        ve(e, t, l), je(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && ($u = pe()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ju(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, s = a !== null && a.memoizedState !== null;
        var r = ue, m = Ot, T = ml;
        ue = r || i, ml = T || i, Ot = m || s, ve(e, t, l), Ot = m, ml = T, ue = r, je(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || a === null || s || ue || Ot || (e = s || Ot, l = ue, a = Ot, ue = i || ue, Ot = e, Pl(t, 2), ue = l, Ot = a), !i && ml || ur(t, i)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Ju(t, l))));
        break;
      case 19:
        ve(e, t, l), je(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Ju(t, e)));
        break;
      case 30:
        n & 512 && (Ot || a === null || de(a, a.return)), n = wo(), i = ji, s = (l & 335544064) === l, r = t.memoizedProps, ji = s && El(
          r.default,
          r.update
        ) !== "none", ve(e, t, l), je(t), s && a !== null && wt && (t.flags |= 4), ji = i, wt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Ot || a === null || de(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ve(e, t, l), je(t);
    }
  }
  function je(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Kd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (Jc(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Kc(n)) break;
          n = n.return;
        }
        var s = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var r = l.stateNode, m = $c(t);
            qu(
              t,
              m,
              r,
              s
            );
            break;
          case 5:
            var T = l.stateNode;
            l.flags & 32 && (Fa(T, ""), l.flags &= -33);
            var O = $c(t);
            qu(
              t,
              O,
              T,
              s
            );
            break;
          case 3:
          case 4:
            var k = l.stateNode.containerInfo, S = $c(t);
            Fc(
              t,
              S,
              k,
              s
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (_) {
        Dt(t, t.return, _);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function rh(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        rh(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Hn = !0, e.reset(), Hn = !1), t = t.sibling;
      }
  }
  function bn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        oh(e, t), e = e.sibling;
    else th(e);
  }
  function oh(t, e) {
    var l = t.alternate;
    if (l === null) Pc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ir = pl = !1, Id(), bn(e, t), !pl && !Xu) {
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
            )), ir = !0;
          }
          hl = null;
          break;
        case 5:
          bn(e, t);
          break;
        case 4:
          a = pl, pl = !1, bn(e, t), pl && (Xu = !0), pl = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Pc(t, !1) : bn(e, t));
          break;
        case 30:
          a = pl, n = Id(), pl = !1, bn(e, t), pl && (t.flags |= 4);
          var i = t.memoizedProps, s = t.stateNode;
          e = zl(i, s), s = zl(l.memoizedProps, s);
          var r = El(i.default, i.update);
          r === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, we = 0, e = ar(
            t,
            l,
            e,
            s,
            r,
            i,
            !0
          ), we !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (Tn(
            t,
            t.memoizedProps.onUpdate
          ), hl = n) : n !== null && (n.push.apply(n, hl), hl = n), pl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          bn(e, t);
      }
  }
  function yl(t, e) {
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
          de(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Qd(
            l,
            l.return,
            n
          ), Pl(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && r0(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          de(l, l.return), l.tag !== 5 && l.tag !== 27 || vi(l), Pl(
            l,
            a
          );
          break;
        case 6:
          vi(l);
          break;
        case 26:
          de(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Ot || n.parentNode.removeChild(n), Pl(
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
          de(l, l.return), Pl(
            l,
            a
          );
          break;
        case 7:
          de(l, l.return);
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
      var a = e.alternate, n = t, i = e, s = i.flags, r = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          nl(
            n,
            i,
            l
          ), xi(4, i);
          break;
        case 1:
          if (nl(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (O) {
              Dt(a, a.return, O);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var m = a.stateNode;
            try {
              var T = n.shared.hiddenCallbacks;
              if (T !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < T.length; n++)
                  Cf(T[n], m);
            } catch (O) {
              Dt(a, a.return, O);
            }
          }
          r && s & 64 && Zd(i), dl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Jd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Xd(i), nl(
            n,
            i,
            l
          ), r && a === null && s & 4 && Wc(i), dl(i, i.return);
          break;
        case 6:
          Xd(i);
          break;
        case 26:
          m = i.stateNode, i.memoizedState !== null || m === null || ue || Qr(
            _i(m.ownerDocument),
            i.type,
            m
          ), nl(
            n,
            i,
            l
          ), r && a === null && s & 4 && Wc(i), dl(i, i.return);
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
          ), r && s & 4 && uh(n, i);
          break;
        case 13:
          nl(
            n,
            i,
            l
          ), r && s & 4 && sh(n, i);
          break;
        case 22:
          i.memoizedState === null && nl(
            n,
            i,
            l
          ), dl(i, i.return);
          break;
        case 30:
          nl(
            n,
            i,
            l
          ), dl(i, i.return);
          break;
        case 7:
          dl(i, i.return);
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
  function cr(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && ui(l));
  }
  function rr(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && ui(t));
  }
  function $e(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        fh(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Pd(e);
  }
  function fh(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && Qu(e);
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
        ), i & 2048 && xi(9, e);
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
        ), n && ir && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && ui(i)));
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
            var s = e.memoizedProps, r = s.id, m = s.onPostCommit;
            typeof m == "function" && m(
              r,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (T) {
            Dt(e, e.return, T);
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
        s = e.stateNode, r = e.alternate, e.memoizedState !== null ? (n && r !== null && r.memoizedState === null && Qu(r), s._visibility & 2 ? $e(
          t,
          e,
          l,
          a
        ) : Si(
          t,
          e
        )) : (n && r !== null && r.memoizedState !== null && Qu(e), s._visibility & 2 ? $e(
          t,
          e,
          l,
          a
        ) : (s._visibility |= 2, xn(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && cr(r, e);
        break;
      case 24:
        $e(
          t,
          e,
          l,
          a
        ), i & 2048 && rr(e.alternate, e);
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
  function xn(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, s = e, r = l, m = a, T = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          xn(
            i,
            s,
            r,
            m,
            n
          ), xi(8, s);
          break;
        case 23:
          break;
        case 22:
          var O = s.stateNode;
          s.memoizedState !== null ? O._visibility & 2 ? xn(
            i,
            s,
            r,
            m,
            n
          ) : Si(
            i,
            s
          ) : (O._visibility |= 2, xn(
            i,
            s,
            r,
            m,
            n
          )), n && T & 2048 && cr(
            s.alternate,
            s
          );
          break;
        case 24:
          xn(
            i,
            s,
            r,
            m,
            n
          ), n && T & 2048 && rr(s.alternate, s);
          break;
        default:
          xn(
            i,
            s,
            r,
            m,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Si(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            Si(l, a), n & 2048 && cr(
              a.alternate,
              a
            );
            break;
          case 24:
            Si(l, a), n & 2048 && rr(a.alternate, a);
            break;
          default:
            Si(l, a);
        }
        e = e.sibling;
      }
  }
  var Da = 8192;
  function Ua(t, e, l) {
    if (t.subtreeFlags & Da)
      for (t = t.child; t !== null; )
        dh(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function dh(t, e, l) {
    switch (t.tag) {
      case 26:
        Ua(
          t,
          e,
          l
        ), t.flags & Da && (t.memoizedState !== null ? B1(
          l,
          al,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && x0(l, t)));
        break;
      case 5:
        Ua(
          t,
          e,
          l
        ), t.flags & Da && (t = t.stateNode, (e & 335544128) === e && x0(l, t));
        break;
      case 3:
      case 4:
        var a = al;
        al = _i(t.stateNode.containerInfo), Ua(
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
  function zi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          se = a, mh(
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
        zi(t), t.flags & 2048 && Fl(9, t, t.return);
        break;
      case 3:
        zi(t);
        break;
      case 12:
        zi(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Wu(t)) : zi(t);
        break;
      default:
        zi(t);
    }
  }
  function Wu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          se = a, mh(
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
  function mh(t, e) {
    for (; se !== null; ) {
      var l = se;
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
          ui(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, se = a;
      else
        t: for (l = t; se !== null; ) {
          a = se;
          var n = a.sibling, i = a.return;
          if (nh(a), a === l) {
            se = null;
            break t;
          }
          if (n !== null) {
            n.return = i, se = n;
            break t;
          }
          se = i;
        }
    }
  }
  var Um = {
    getCacheForType: function(t) {
      var e = re($t), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return re($t).controller.signal;
    }
  }, Hm = typeof WeakMap == "function" ? WeakMap : Map, Mt = 0, Bt = null, mt = null, yt = 0, Ct = 0, Be = null, ta = !1, vn = !1, or = !1, Dl = 0, Wt = 0, ea = 0, Ha = 0, Iu = 0, Ge = 0, jn = 0, Ei = null, _e = null, fr = !1, $u = 0, ph = 0, Fu = 1 / 0, Pu = null, la = null, Xt = 0, il = null, Ra = null, bl = 0, dr = 0, hr = null, yh = null, Sn = null, zn = null, En = null, Ti = 0, ts = null;
  function Ye() {
    return (Mt & 2) !== 0 && yt !== 0 ? yt & -yt : K.T !== null ? zr() : xo();
  }
  function bh() {
    if (Ge === 0)
      if ((yt & 536870912) === 0 || gt) {
        var t = Ji;
        Ji <<= 1, (Ji & 3932160) === 0 && (Ji = 262144), Ge = t;
      } else Ge = 536870912;
    return t = oe.current, t !== null && (t.flags |= 32), Ge;
  }
  function Tn(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Fh(
        zl(t.memoizedProps, l)
      )), zn === null && (zn = []), zn.push(e.bind(null, a));
    }
  }
  function Oe(t, e, l) {
    (t === Bt && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null) && (Nn(t, 0), aa(
      t,
      yt,
      Ge,
      !1
    )), Xn(t, l), ((Mt & 2) === 0 || t !== Bt) && (t === Bt && ((Mt & 2) === 0 && (Ha |= l), Wt === 4 && aa(
      t,
      yt,
      Ge,
      !1
    )), xl(t));
  }
  function xh(t, e, l) {
    if ((Mt & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Qn(t, e), n = a ? km(t, e) : mr(t, e, !0), i = a;
    do {
      if (n === 0) {
        vn && !a && aa(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Rm(l)) {
          n = mr(t, e, !1), i = !1;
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
              var r = t;
              n = Ei;
              var m = r.current.memoizedState.isDehydrated;
              if (m && (Nn(r, s).flags |= 256), s = mr(
                r,
                s,
                !1
              ), s !== 2 && s !== 6) {
                if (or && !m) {
                  r.errorRecoveryDisabledLanes |= i, Ha |= i, n = 4;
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
          Nn(t, 0), aa(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, i = n, i) {
            case 0:
            case 1:
              throw Error(o(345));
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
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = $u + 300 - pe(), 10 < n)) {
            if (aa(
              a,
              e,
              Ge,
              !ta
            ), Ii(a, 0, !0) !== 0) break t;
            bl = e, a.timeoutHandle = Ur(
              vh.bind(
                null,
                a,
                l,
                _e,
                Pu,
                fr,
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
            fr,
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
    xl(t);
  }
  function vh(t, e, l, a, n, i, s, r, m, T, O, k, S, _) {
    t.timeoutHandle = -1;
    var V = e.subtreeFlags, J = (i & 335544064) === i;
    if (k = null, (J || V & 8192 || (V & 16785408) === 16785408) && (k = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: rl
    }, ke = null, dh(
      e,
      i,
      k
    ), J && (V = k, J = t.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (V.count++, V.waitingForViewTransition = !0, V = Di.bind(V), J.finished.then(V, V))), V = (i & 62914560) === i ? $u - pe() : (i & 4194048) === i ? ph - pe() : 0, V = G1(
      k,
      V
    ), V !== null)) {
      bl = i, t.cancelPendingCommit = V(
        wh.bind(
          null,
          t,
          e,
          i,
          l,
          a,
          n,
          s,
          r,
          m,
          T,
          O,
          k,
          null,
          S,
          _
        )
      ), aa(t, i, s, !T);
      return;
    }
    wh(
      t,
      e,
      i,
      l,
      a,
      n,
      s,
      r,
      m,
      T,
      O,
      k
    );
  }
  function Rm(t) {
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
    e = go(t, e), e &= ~Iu, e &= ~Ha, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Ue(n), s = 1 << i;
      a[i] = -1, n &= ~s;
    }
    l !== 0 && po(t, l, e);
  }
  function es() {
    return (Mt & 6) === 0 ? (Ni(0), !1) : !0;
  }
  function gr() {
    if (mt !== null) {
      if (Ct === 0)
        var t = mt.return;
      else
        t = mt, Al = za = null, Sc(t), dn = null, ri = 0, t = mt;
      for (; t !== null; )
        Vd(t.alternate, t), t = t.return;
      mt = null;
    }
  }
  function Nn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, u1(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), bl = 0, gr(), Bt = t, mt = l = Tl(t.current, null), yt = e, Ct = 0, Be = null, ta = !1, vn = Qn(t, e), or = !1, jn = Ge = Iu = Ha = ea = Wt = 0, _e = Ei = null, fr = !1, Dl = go(t, e), ru(), l;
  }
  function jh(t, e) {
    ot = null, K.H = Uu, e === fn || e === vu ? (e = wf(), Ct = 3) : e === rc ? (e = wf(), Ct = 4) : Ct = e === Lc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Be = e, mt === null && (Wt = 1, Hu(
      t,
      Ke(e, t.current)
    ));
  }
  function Sh() {
    var t = oe.current;
    return t === null ? !0 : (yt & 4194048) === yt ? ye === null : (yt & 62914560) === yt || (yt & 536870912) !== 0 ? t === ye : !1;
  }
  function zh() {
    var t = K.H;
    return K.H = Uu, t === null ? Uu : t;
  }
  function Eh() {
    var t = K.A;
    return K.A = Um, t;
  }
  function ls() {
    Wt = 4, ta || (yt & 4194048) !== yt && oe.current !== null || (vn = !0), (ea & 134217727) === 0 && (Ha & 134217727) === 0 || Bt === null || aa(
      Bt,
      yt,
      Ge,
      !1
    );
  }
  function mr(t, e, l) {
    var a = Mt;
    Mt |= 2;
    var n = zh(), i = Eh();
    (Bt !== t || yt !== e) && (Pu = null, Nn(t, e)), e = !1;
    var s = Wt;
    t: do
      try {
        if (Ct !== 0 && mt !== null) {
          var r = mt, m = Be;
          switch (Ct) {
            case 8:
              gr(), s = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              oe.current === null && (e = !0);
              var T = Ct;
              if (Ct = 0, Be = null, An(t, r, m, T), l && vn) {
                s = 0;
                break t;
              }
              break;
            default:
              T = Ct, Ct = 0, Be = null, An(t, r, m, T);
          }
        }
        Lm(), s = Wt;
        break;
      } catch (O) {
        jh(t, O);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Al = za = null, Mt = a, K.H = n, K.A = i, mt === null && (Bt = null, yt = 0, ru()), s;
  }
  function Lm() {
    for (; mt !== null; ) Th(mt);
  }
  function km(t, e) {
    var l = Mt;
    Mt |= 2;
    var a = zh(), n = Eh();
    Bt !== t || yt !== e ? (Pu = null, Fu = pe() + 500, Nn(t, e)) : vn = Qn(
      t,
      e
    );
    t: do
      try {
        if (Ct !== 0 && mt !== null) {
          e = mt;
          var i = Be;
          e: switch (Ct) {
            case 1:
              Ct = 0, Be = null, An(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (Nf(i)) {
                Ct = 0, Be = null, Nh(e);
                break;
              }
              e = function() {
                Ct !== 2 && Ct !== 9 || Bt !== t || (Ct = 7), xl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Ct = 7;
              break t;
            case 4:
              Ct = 5;
              break t;
            case 7:
              Nf(i) ? (Ct = 0, Be = null, Nh(e)) : (Ct = 0, Be = null, An(t, e, i, 7));
              break;
            case 5:
              var s = null;
              switch (mt.tag) {
                case 26:
                  s = mt.memoizedState;
                case 5:
                case 27:
                  var r = mt;
                  if (s ? y0(s) : r.stateNode.complete) {
                    Ct = 0, Be = null;
                    var m = r.sibling;
                    if (m !== null) mt = m;
                    else {
                      var T = r.return;
                      T !== null ? (mt = T, as(T)) : mt = null;
                    }
                    break e;
                  }
              }
              Ct = 0, Be = null, An(t, e, i, 5);
              break;
            case 6:
              Ct = 0, Be = null, An(t, e, i, 6);
              break;
            case 8:
              gr(), Wt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Bm();
        break;
      } catch (O) {
        jh(t, O);
      }
    while (!0);
    return Al = za = null, K.H = a, K.A = n, Mt = l, mt !== null ? 0 : (Bt = null, yt = 0, ru(), Wt);
  }
  function Bm() {
    for (; mt !== null && !Qi(); )
      Th(mt);
  }
  function Th(t) {
    var e = Yd(t.alternate, t, Dl);
    t.memoizedProps = t.pendingProps, e === null ? as(t) : mt = e;
  }
  function Nh(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Ud(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          yt
        );
        break;
      case 11:
        e = Ud(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          yt
        );
        break;
      case 5:
        Sc(e);
        var a = e;
        a === ie && (gt ? (mu(a), a.tag === 5 && a.stateNode != null && (qt = a.stateNode)) : (mu(a), gt = !0));
      default:
        Vd(l, e), e = mt = mf(e, Dl), e = Yd(l, e, Dl);
    }
    t.memoizedProps = t.pendingProps, e === null ? as(t) : mt = e;
  }
  function An(t, e, l, a) {
    Al = za = null, Sc(e), dn = null, ri = 0;
    var n = e.return;
    try {
      if (Nm(
        t,
        n,
        e,
        l,
        yt
      )) {
        Wt = 1, Hu(
          t,
          Ke(l, t.current)
        ), mt = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw mt = n, i;
      Wt = 1, Hu(
        t,
        Ke(l, t.current)
      ), mt = null;
      return;
    }
    e.flags & 32768 ? (gt || a === 1 ? t = !0 : vn || (yt & 536870912) !== 0 ? t = !1 : (ta = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = oe.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Ah(e, t)) : as(e);
  }
  function as(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Ah(
          e,
          ta
        );
        return;
      }
      t = e.return;
      var l = _m(
        e.alternate,
        e,
        Dl
      );
      if (l !== null) {
        mt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        mt = e;
        return;
      }
      mt = e = t;
    } while (e !== null);
    Wt === 0 && (Wt = 5);
  }
  function Ah(t, e) {
    do {
      var l = Om(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, mt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        mt = t;
        return;
      }
      mt = t = l;
    } while (t !== null);
    Wt = 6, mt = null;
  }
  function wh(t, e, l, a, n, i, s, r, m, T, O, k) {
    t.cancelPendingCommit = null;
    do
      ns();
    while (Xt !== 0);
    if ((Mt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Bt && (mt = Bt = null, yt = 0), Ra = e, il = t, bl = l, hr = n, yh = a, Gm(
        t,
        e,
        l,
        s,
        r,
        m,
        k
      );
    }
  }
  function Gm(t, e, l, a, n, i, s) {
    var r = e.lanes | e.childLanes;
    if (dr = r, r |= Is, dg(
      t,
      l,
      r,
      a,
      n,
      i
    ), zn = null, (l & 335544064) === l ? (En = gm(t), a = 10262) : (En = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Xm(Z, function() {
      return xr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Vu = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = K.T, K.T = null, n = lt.p, lt.p = 2, i = Mt, Mt |= 4;
      try {
        Cm(t, e, l);
      } finally {
        Mt = i, lt.p = n, K.T = a;
      }
    }
    Xt = 1, Vu ? Sn = d1(
      s,
      t.containerInfo,
      En,
      pr,
      yr,
      qm,
      br,
      xr,
      Ym
    ) : (pr(), yr(), br());
  }
  function Ym(t) {
    if (Xt !== 0) {
      var e = il.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function qm() {
    Xt === 3 && (Xt = 0, oh(Ra, il), Xt = 4);
  }
  function pr() {
    if (Xt === 1) {
      Xt = 0;
      var t = il, e = Ra, l = bl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = K.T, K.T = null;
        var n = lt.p;
        lt.p = 2;
        var i = Mt;
        Mt |= 4;
        try {
          ji = Xu = !1, ch(e, t, l), l = Or;
          var s = nf(t.containerInfo), r = l.focusedElem, m = l.selectionRange;
          if (s !== r && r && r.ownerDocument && af(
            r.ownerDocument.documentElement,
            r
          )) {
            if (m !== null && Qs(r)) {
              var T = m.start, O = m.end;
              if (O === void 0 && (O = T), "selectionStart" in r)
                r.selectionStart = T, r.selectionEnd = Math.min(
                  O,
                  r.value.length
                );
              else {
                var k = r.ownerDocument || document, S = k && k.defaultView || window;
                if (S.getSelection) {
                  var _ = S.getSelection(), V = r.textContent.length, J = Math.min(m.start, V), ft = m.end === void 0 ? J : Math.min(m.end, V);
                  !_.extend && J > ft && (s = ft, ft = J, J = s);
                  var E = lf(
                    r,
                    J
                  ), y = lf(
                    r,
                    ft
                  );
                  if (E && y && (_.rangeCount !== 1 || _.anchorNode !== E.node || _.anchorOffset !== E.offset || _.focusNode !== y.node || _.focusOffset !== y.offset)) {
                    var A = k.createRange();
                    A.setStart(E.node, E.offset), _.removeAllRanges(), J > ft ? (_.addRange(A), _.extend(y.node, y.offset)) : (A.setEnd(y.node, y.offset), _.addRange(A));
                  }
                }
              }
            }
            for (k = [], _ = r; _ = _.parentNode; )
              _.nodeType === 1 && k.push({
                element: _,
                left: _.scrollLeft,
                top: _.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < k.length; r++) {
              var L = k[r];
              L.element.scrollLeft = L.left, L.element.scrollTop = L.top;
            }
          }
          Hn = !!_r, Or = _r = null;
        } finally {
          Mt = i, lt.p = n, K.T = a;
        }
      }
      t.current = e, Xt = 2;
    }
  }
  function yr() {
    if (Xt === 2) {
      Xt = 0;
      var t = il, e = Ra, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = K.T, K.T = null;
        var a = lt.p;
        lt.p = 2;
        var n = Mt;
        Mt |= 4;
        try {
          lh(t, e.alternate, e);
        } finally {
          Mt = n, lt.p = a, K.T = l;
        }
      }
      Xt = 3;
    }
  }
  function br() {
    if (Xt === 4 || Xt === 3) {
      Xt = 0;
      var t = Sn;
      Sn = null, Xi();
      var e = il, l = Ra, a = bl, n = yh, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Xt = 5 : (Xt = 0, Ra = il = null, Mh(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (la = null), As(a), l = l.stateNode, De && typeof De.onCommitFiberRoot == "function")
        try {
          De.onCommitFiberRoot(
            Zn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = K.T, i = lt.p, lt.p = 2, K.T = null;
        try {
          for (var s = e.onRecoverableError, r = 0; r < n.length; r++) {
            var m = n[r];
            s(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          K.T = l, lt.p = i;
        }
      }
      if (n = zn, s = En, En = null, n !== null && (zn = null, s === null && (s = []), t !== null))
        for (m = 0; m < n.length; m++)
          l = (0, n[m])(
            s
          ), l !== void 0 && t.finished.finally(l);
      (bl & 3) !== 0 && ns(), xl(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === ts ? Ti++ : (Ti = 0, ts = e) : (Ti = 0, ts = null), Ni(0);
    }
  }
  function Mh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, ui(e)));
  }
  function ns() {
    return Sn !== null && (Sn.skipTransition(), Sn = null), pr(), yr(), br(), xr();
  }
  function xr() {
    if (Xt !== 5) return !1;
    var t = il, e = dr;
    dr = 0;
    var l = As(bl), a = K.T, n = lt.p;
    try {
      lt.p = 32 > l ? 32 : l, K.T = null, l = hr, hr = null;
      var i = il, s = bl;
      if (Xt = 0, Ra = il = null, bl = 0, (Mt & 6) !== 0) throw Error(o(331));
      var r = Mt;
      if (Mt |= 4, gh(i.current), fh(
        i,
        i.current,
        s,
        l
      ), Mt = r, Ni(0, !1), De && typeof De.onPostCommitFiberRoot == "function")
        try {
          De.onPostCommitFiberRoot(Zn, i);
        } catch {
        }
      return !0;
    } finally {
      lt.p = n, K.T = a, Mh(t, e);
    }
  }
  function _h(t, e, l) {
    e = Ke(l, e), e = Rc(t.stateNode, e, 2), t = Jl(t, e, 2), t !== null && (Xn(t, 2), xl(t));
  }
  function Dt(t, e, l) {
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
            t = Ke(l, t), l = Nd(2), a = Jl(e, l, 2), a !== null && (Ad(
              l,
              a,
              e,
              t
            ), Xn(a, 2), xl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function vr(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Hm();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (or = !0, n.add(l), t = Vm.bind(null, t, e, l), e.then(t, t));
  }
  function Vm(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Bt === t && (yt & l) === l && ((Wt === 4 || Wt === 3 && (yt & 62914560) === yt && 300 > pe() - $u) && (Mt & 2) === 0 ? Nn(t, 0) : Iu |= l, jn === yt && (jn = 0)), xl(t);
  }
  function Oh(t, e) {
    e === 0 && (e = mo()), t = va(t, e), t !== null && (Xn(t, e), xl(t));
  }
  function Zm(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), Oh(t, l);
  }
  function Qm(t, e) {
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
    a !== null && a.delete(e), Oh(t, l);
  }
  function Xm(t, e) {
    return Qa(t, e);
  }
  var wn = null, Mn = null, jr = !1, is = !1, Sr = !1, na = 0;
  function xl(t) {
    t !== Mn && t.next === null && (Mn === null ? wn = Mn = t : Mn = Mn.next = t), is = !0, jr || (jr = !0, Jm());
  }
  function Ni(t, e) {
    if (!Sr && is) {
      Sr = !0;
      do
        for (var l = !1, a = wn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var s = a.suspendedLanes, r = a.pingedLanes;
              i = (1 << 31 - Ue(42 | t) + 1) - 1, i &= n & ~(s & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Hh(a, i));
          } else
            i = yt, i = Ii(
              a,
              a === Bt ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || Qn(a, i) || (l = !0, Hh(a, i));
          a = a.next;
        }
      while (l);
      Sr = !1;
    }
  }
  function Km() {
    Ch();
  }
  function Ch() {
    is = jr = !1;
    var t = 0;
    na !== 0 && i1() && (t = na);
    for (var e = pe(), l = null, a = wn; a !== null; ) {
      var n = a.next, i = Dh(a, e);
      i === 0 ? (a.next = null, l === null ? wn = n : l.next = n, n === null && (Mn = l)) : (l = a, (t !== 0 || (i & 3) !== 0) && (is = !0)), a = n;
    }
    Xt !== 0 && Xt !== 5 || Ni(t), na !== 0 && (na = 0);
  }
  function Dh(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var s = 31 - Ue(i), r = 1 << s, m = n[s];
      m === -1 ? ((r & l) === 0 || (r & a) !== 0) && (n[s] = fg(r, e)) : m <= e && (t.expiredLanes |= r), i &= ~r;
    }
    if (e = Bt, l = yt, l = Ii(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && Xa(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Qn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && Xa(a), As(l)) {
        case 2:
        case 8:
          l = M;
          break;
        case 32:
          l = Z;
          break;
        case 268435456:
          l = Et;
          break;
        default:
          l = Z;
      }
      return a = Uh.bind(null, t), l = Qa(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && Xa(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Uh(t, e) {
    if (Xt !== 0 && Xt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (ns() && t.callbackNode !== l)
      return null;
    var a = yt;
    return a = Ii(
      t,
      t === Bt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (xh(t, a, e), Dh(t, pe()), t.callbackNode != null && t.callbackNode === l ? Uh.bind(null, t) : null);
  }
  function Hh(t, e) {
    if (ns()) return null;
    xh(t, e, !0);
  }
  function Jm() {
    s1(function() {
      (Mt & 6) !== 0 ? Qa(
        x,
        Km
      ) : Ch();
    });
  }
  function zr() {
    if (na === 0) {
      var t = Na;
      t === 0 && (t = Ki, Ki <<= 1, (Ki & 261888) === 0 && (Ki = 256)), na = t;
    }
    return na;
  }
  function Rh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : eu(t);
  }
  function Wm(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = Rh(
        (n[Ne] || null).action
      ), s = a.submitter;
      s && (e = (e = s[Ne] || null) ? Rh(e.formAction) : s.getAttribute("formAction"), e !== null && (i = e, s = null));
      var r = new iu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (na !== 0) {
                  var m = new FormData(n, s);
                  Oc(
                    l,
                    {
                      pending: !0,
                      data: m,
                      method: n.method,
                      action: i
                    },
                    null,
                    m
                  );
                }
              } else
                typeof i == "function" && (r.preventDefault(), m = new FormData(n, s), Oc(
                  l,
                  {
                    pending: !0,
                    data: m,
                    method: n.method,
                    action: i
                  },
                  i,
                  m
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var Er = 0; Er < Ws.length; Er++) {
    var Tr = Ws[Er], Im = Tr.toLowerCase(), $m = Tr[0].toUpperCase() + Tr.slice(1);
    el(
      Im,
      "on" + $m
    );
  }
  el(cf, "onAnimationEnd"), el(rf, "onAnimationIteration"), el(of, "onAnimationStart"), el("dblclick", "onDoubleClick"), el("focusin", "onFocus"), el("focusout", "onBlur"), el(um, "onTransitionRun"), el(sm, "onTransitionStart"), el(cm, "onTransitionCancel"), el(ff, "onTransitionEnd"), Ia("onMouseEnter", ["mouseout", "mouseover"]), Ia("onMouseLeave", ["mouseout", "mouseover"]), Ia("onPointerEnter", ["pointerout", "pointerover"]), Ia("onPointerLeave", ["pointerout", "pointerover"]), ya(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ya(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ya("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ya(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ya(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ya(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ai = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Fm = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ai)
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
            var r = a[s], m = r.instance, T = r.currentTarget;
            if (r = r.listener, m !== i && n.isPropagationStopped())
              break t;
            i = r, n.currentTarget = T;
            try {
              i(n);
            } catch (O) {
              cu(O);
            }
            n.currentTarget = null, i = m;
          }
        else
          for (s = 0; s < a.length; s++) {
            if (r = a[s], m = r.instance, T = r.currentTarget, r = r.listener, m !== i && n.isPropagationStopped())
              break t;
            i = r, n.currentTarget = T;
            try {
              i(n);
            } catch (O) {
              cu(O);
            }
            n.currentTarget = null, i = m;
          }
      }
    }
  }
  function pt(t, e) {
    var l = e[jo];
    l === void 0 && (l = e[jo] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (kh(e, t, 2, !1), l.add(a));
  }
  function Nr(t, e, l) {
    var a = 0;
    e && (a |= 4), kh(
      l,
      t,
      a,
      e
    );
  }
  var us = "_reactListening" + Math.random().toString(36).slice(2);
  function Ar(t) {
    if (!t[us]) {
      t[us] = !0, Eo.forEach(function(l) {
        l !== "selectionchange" && (Fm.has(l) || Nr(l, !1, t), Nr(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[us] || (e[us] = !0, Nr("selectionchange", !1, e));
    }
  }
  function kh(t, e, l, a) {
    switch (A0(e)) {
      case 2:
        var n = Z1;
        break;
      case 8:
        n = Q1;
        break;
      default:
        n = Kr;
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
  function wr(t, e, l, a, n) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var s = a.tag;
        if (s === 3 || s === 4) {
          var r = a.stateNode.containerInfo;
          if (r === n) break;
          if (s === 4)
            for (s = a.return; s !== null; ) {
              var m = s.tag;
              if ((m === 3 || m === 4) && s.stateNode.containerInfo === n)
                return;
              s = s.return;
            }
          for (; r !== null; ) {
            if (s = pa(r), s === null) return;
            if (m = s.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              a = i = s;
              continue t;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    Lo(function() {
      var T = i, O = Ds(l), k = [];
      t: {
        var S = df.get(t);
        if (S !== void 0) {
          var _ = iu, V = t;
          switch (t) {
            case "keypress":
              if (au(l) === 0) break t;
            case "keydown":
            case "keyup":
              _ = Rg;
              break;
            case "focusin":
              V = "focus", _ = Bs;
              break;
            case "focusout":
              V = "blur", _ = Bs;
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
              _ = Go;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = Eg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = Yg;
              break;
            case cf:
            case rf:
            case of:
              _ = Ag;
              break;
            case ff:
              _ = Vg;
              break;
            case "scroll":
            case "scrollend":
              _ = Sg;
              break;
            case "wheel":
              _ = Qg;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = Mg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _ = qo;
              break;
            case "submit":
              _ = Bg;
              break;
            case "toggle":
            case "beforetoggle":
              _ = Kg;
          }
          var J = (e & 4) !== 0, ft = !J && (t === "scroll" || t === "scrollend"), E = J ? S !== null ? S + "Capture" : null : S;
          J = [];
          for (var y = T, A; y !== null; ) {
            var L = y;
            if (A = L.stateNode, L = L.tag, L !== 5 && L !== 26 && L !== 27 || A === null || E === null || (L = Wn(y, E), L != null && J.push(
              wi(y, L, A)
            )), ft) break;
            y = y.return;
          }
          0 < J.length && (S = new _(
            S,
            V,
            null,
            l,
            O
          ), k.push({ event: S, listeners: J }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (_ = t === "mouseover" || t === "pointerover", S = t === "mouseout" || t === "pointerout", _ && l !== Cs && (V = l.relatedTarget || l.fromElement) && (pa(V) || V[Ka]))
            break t;
          (S || _) && (V = O.window === O ? O : (_ = O.ownerDocument) ? _.defaultView || _.parentWindow : window, S ? (_ = l.relatedTarget || l.toElement, S = T, _ = _ ? pa(_) : null, _ !== null && (ft = p(_), J = _.tag, _ !== ft || J !== 5 && J !== 27 && J !== 6) && (_ = null)) : (S = null, _ = T), S !== _ && (J = Go, L = "onMouseLeave", E = "onMouseEnter", y = "mouse", (t === "pointerout" || t === "pointerover") && (J = qo, L = "onPointerLeave", E = "onPointerEnter", y = "pointer"), ft = S == null ? V : Jn(S), A = _ == null ? V : Jn(_), V = new J(
            L,
            y + "leave",
            S,
            l,
            O
          ), V.target = ft, V.relatedTarget = A, L = null, pa(O) === T && (J = new J(
            E,
            y + "enter",
            _,
            l,
            O
          ), J.target = A, J.relatedTarget = ft, L = J), ft = L, J = S && _ ? At(
            S,
            _,
            Pm
          ) : null, S !== null && Bh(
            k,
            V,
            S,
            J,
            !1
          ), _ !== null && ft !== null && Bh(
            k,
            ft,
            _,
            J,
            !0
          )));
        }
        t: {
          if (S = T ? Jn(T) : window, _ = S.nodeName && S.nodeName.toLowerCase(), _ === "select" || _ === "input" && S.type === "file")
            var X = Io;
          else if (Jo(S))
            if ($o)
              X = am;
            else {
              X = em;
              var bt = tm;
            }
          else
            _ = S.nodeName, !_ || _.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? T && Os(T.elementType) && (X = Io) : X = lm;
          if (X && (X = X(t, T))) {
            Wo(
              k,
              X,
              l,
              O
            );
            break t;
          }
          bt && bt(t, S, T);
        }
        switch (bt = T ? Jn(T) : window, t) {
          case "focusin":
            (Jo(bt) || bt.contentEditable === "true") && (ln = bt, Xs = T, ai = null);
            break;
          case "focusout":
            ai = Xs = ln = null;
            break;
          case "mousedown":
            Ks = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ks = !1, uf(k, l, O);
            break;
          case "selectionchange":
            if (im) break;
          case "keydown":
          case "keyup":
            uf(k, l, O);
        }
        var $;
        if (Ys)
          t: {
            switch (t) {
              case "compositionstart":
                var et = "onCompositionStart";
                break t;
              case "compositionend":
                et = "onCompositionEnd";
                break t;
              case "compositionupdate":
                et = "onCompositionUpdate";
                break t;
            }
            et = void 0;
          }
        else
          en ? Xo(t, l) && (et = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (et = "onCompositionStart");
        et && (Vo && l.locale !== "ko" && (en || et !== "onCompositionStart" ? et === "onCompositionEnd" && en && ($ = ko()) : (Bl = O, Rs = "value" in Bl ? Bl.value : Bl.textContent, en = !0)), bt = ss(T, et), 0 < bt.length && (et = new Yo(
          et,
          t,
          null,
          l,
          O
        ), k.push({ event: et, listeners: bt }), $ ? et.data = $ : ($ = Ko(l), $ !== null && (et.data = $)))), ($ = Wg ? Ig(t, l) : $g(t, l)) && (et = ss(T, "onBeforeInput"), 0 < et.length && (bt = new Yo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          O
        ), k.push({
          event: bt,
          listeners: et
        }), bt.data = $)), Wm(
          k,
          t,
          T,
          l,
          O
        );
      }
      Lh(k, e);
    });
  }
  function wi(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function ss(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Wn(t, l), n != null && a.unshift(
        wi(t, n, i)
      ), n = Wn(t, e), n != null && a.push(
        wi(t, n, i)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function Pm(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Bh(t, e, l, a, n) {
    for (var i = e._reactName, s = []; l !== null && l !== a; ) {
      var r = l, m = r.alternate, T = r.stateNode;
      if (r = r.tag, m !== null && m === a) break;
      r !== 5 && r !== 26 && r !== 27 || T === null || (m = T, n ? (T = Wn(l, i), T != null && s.unshift(
        wi(l, T, m)
      )) : n || (T = Wn(l, i), T != null && s.push(
        wi(l, T, m)
      ))), l = l.return;
    }
    s.length !== 0 && t.push({ event: e, listeners: s });
  }
  var t1 = /\r\n?/g, e1 = /\u0000|\uFFFD/g;
  function Gh(t) {
    return (typeof t == "string" ? t : "" + t).replace(t1, `
`).replace(e1, "");
  }
  function Yh(t, e) {
    return e = Gh(e), Gh(t) === e;
  }
  function Ut(t, e, l, a, n, i) {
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
        Ho(t, a, i);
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
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Ut(t, e, "name", n.name, n, null), Ut(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Ut(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Ut(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Ut(t, e, "encType", n.encType, n, null), Ut(t, e, "method", n.method, n, null), Ut(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = eu(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = rl);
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
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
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
          l = vg.get(l) || l, Pi(t, l, a);
        else return;
    }
    wt = !0;
  }
  function Mr(t, e, l, a, n, i) {
    switch (l) {
      case "style":
        Ho(t, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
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
        a != null && (t.onclick = rl);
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
        if (!To.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), e = t[Ne] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, a, n);
              break t;
            }
            wt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Pi(t, l, a);
          }
        return;
    }
    wt = !0;
  }
  function he(t, e, l) {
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
                  throw Error(o(137, e));
                default:
                  Ut(t, e, i, s, l, null);
              }
          }
        n && Ut(t, e, "srcSet", l.srcSet, l, null), a && Ut(t, e, "src", l.src, l, null);
        return;
      case "input":
        pt("invalid", t);
        var r = i = s = n = null, m = null, T = null;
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
                  m = O;
                  break;
                case "defaultChecked":
                  T = O;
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
                    throw Error(o(137, e));
                  break;
                default:
                  Ut(t, e, a, O, l, null);
              }
          }
        Oo(
          t,
          i,
          r,
          m,
          T,
          s,
          n,
          !1
        );
        return;
      case "select":
        pt("invalid", t), a = s = i = null;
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
                Ut(t, e, n, r, l, null);
            }
        e = i, l = s, t.multiple = !!a, e != null ? $a(t, !!a, e, !1) : l != null && $a(t, !!a, l, !0);
        return;
      case "textarea":
        pt("invalid", t), i = n = a = null;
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
                if (r != null) throw Error(o(91));
                break;
              default:
                Ut(t, e, s, r, l, null);
            }
        Do(t, a, n, i);
        return;
      case "option":
        for (m in l)
          if (l.hasOwnProperty(m) && (a = l[m], a != null))
            switch (m) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ut(t, e, m, a, l, null);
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
        for (a = 0; a < Ai.length; a++)
          pt(Ai[a], t);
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
                throw Error(o(137, e));
              default:
                Ut(t, e, T, a, l, null);
            }
        return;
      default:
        if (Os(e)) {
          for (O in l)
            l.hasOwnProperty(O) && (a = l[O], a !== void 0 && Mr(
              t,
              e,
              O,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && (a = l[r], a != null && Ut(t, e, r, a, l, null));
  }
  var l1 = {};
  function a1(t, e, l, a) {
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
        var n = null, i = null, s = null, r = null, m = null, T = null, O = null;
        for (_ in l) {
          var k = l[_];
          if (l.hasOwnProperty(_) && k != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = k;
              default:
                a.hasOwnProperty(_) || Ut(t, e, _, null, a, k);
            }
        }
        for (var S in a) {
          var _ = a[S];
          if (k = l[S], a.hasOwnProperty(S) && (_ != null || k != null))
            switch (S) {
              case "type":
                _ !== k && (wt = !0), i = _;
                break;
              case "name":
                _ !== k && (wt = !0), n = _;
                break;
              case "checked":
                _ !== k && (wt = !0), T = _;
                break;
              case "defaultChecked":
                _ !== k && (wt = !0), O = _;
                break;
              case "value":
                _ !== k && (wt = !0), s = _;
                break;
              case "defaultValue":
                _ !== k && (wt = !0), r = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(o(137, e));
                break;
              default:
                _ !== k && Ut(
                  t,
                  e,
                  S,
                  _,
                  a,
                  k
                );
            }
        }
        Ms(
          t,
          s,
          r,
          m,
          T,
          O,
          i,
          n
        );
        return;
      case "select":
        _ = s = r = S = null;
        for (i in l)
          if (m = l[i], l.hasOwnProperty(i) && m != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                _ = m;
              default:
                a.hasOwnProperty(i) || Ut(
                  t,
                  e,
                  i,
                  null,
                  a,
                  m
                );
            }
        for (n in a)
          if (i = a[n], m = l[n], a.hasOwnProperty(n) && (i != null || m != null))
            switch (n) {
              case "value":
                i !== m && (wt = !0), S = i;
                break;
              case "defaultValue":
                i !== m && (wt = !0), r = i;
                break;
              case "multiple":
                i !== m && (wt = !0), s = i;
              default:
                i !== m && Ut(
                  t,
                  e,
                  n,
                  i,
                  a,
                  m
                );
            }
        e = r, l = s, a = _, S != null ? $a(t, !!l, S, !1) : !!a != !!l && (e != null ? $a(t, !!l, e, !0) : $a(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        _ = S = null;
        for (r in l)
          if (n = l[r], l.hasOwnProperty(r) && n != null && !a.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ut(t, e, r, null, a, n);
            }
        for (s in a)
          if (n = a[s], i = l[s], a.hasOwnProperty(s) && (n != null || i != null))
            switch (s) {
              case "value":
                n !== i && (wt = !0), S = n;
                break;
              case "defaultValue":
                n !== i && (wt = !0), _ = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && Ut(t, e, s, n, a, i);
            }
        Co(t, S, _);
        return;
      case "option":
        for (var V in l)
          if (S = l[V], l.hasOwnProperty(V) && S != null && !a.hasOwnProperty(V))
            switch (V) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Ut(
                  t,
                  e,
                  V,
                  null,
                  a,
                  S
                );
            }
        for (m in a)
          if (S = a[m], _ = l[m], a.hasOwnProperty(m) && S !== _ && (S != null || _ != null))
            switch (m) {
              case "selected":
                S !== _ && (wt = !0), t.selected = S && typeof S != "function" && typeof S != "symbol";
                break;
              default:
                Ut(
                  t,
                  e,
                  m,
                  S,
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
          S = l[J], l.hasOwnProperty(J) && S != null && !a.hasOwnProperty(J) && Ut(t, e, J, null, a, S);
        for (T in a)
          if (S = a[T], _ = l[T], a.hasOwnProperty(T) && S !== _ && (S != null || _ != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(o(137, e));
                break;
              default:
                Ut(
                  t,
                  e,
                  T,
                  S,
                  a,
                  _
                );
            }
        return;
      default:
        if (Os(e)) {
          for (var ft in l)
            S = l[ft], l.hasOwnProperty(ft) && S !== void 0 && !a.hasOwnProperty(ft) && Mr(
              t,
              e,
              ft,
              void 0,
              a,
              S
            );
          for (O in a)
            S = a[O], _ = l[O], !a.hasOwnProperty(O) || S === _ || S === void 0 && _ === void 0 || Mr(
              t,
              e,
              O,
              S,
              a,
              _
            );
          return;
        }
    }
    for (var E in l)
      S = l[E], l.hasOwnProperty(E) && S != null && !a.hasOwnProperty(E) && Ut(t, e, E, null, a, S);
    for (k in a)
      S = a[k], _ = l[k], !a.hasOwnProperty(k) || S === _ || S == null && _ == null || Ut(t, e, k, S, a, _);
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
  function n1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, s = n.initiatorType, r = n.duration;
        if (i && r && qh(s)) {
          for (s = 0, r = n.responseEnd, a += 1; a < l.length; a++) {
            var m = l[a], T = m.startTime;
            if (T > r) break;
            var O = m.transferSize, k = m.initiatorType;
            O && qh(k) && (m = m.responseEnd, s += O * (m < r ? 1 : (r - T) / (m - T)));
          }
          if (--a, e += 8 * (i + s) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var _r = null, Or = null;
  function Mi(t) {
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
  function Qh(t, e, l, a) {
    return l = Mi(
      l
    ).createElement(t), l[ce] = a, l[Ne] = e, he(l, t, e), ne(l), l;
  }
  function Cr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Dr = null;
  function i1() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Dr ? !1 : (Dr = t, !0) : (Dr = null, !1);
  }
  var Ur = typeof setTimeout == "function" ? setTimeout : void 0, u1 = typeof clearTimeout == "function" ? clearTimeout : void 0, Xh = typeof Promise == "function" ? Promise : void 0, Kh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ur, s1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Xh < "u" ? function(t) {
    return Xh.resolve(null).then(t).catch(c1);
  } : Ur;
  function c1(t) {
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
          qr(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, qr(l);
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling, r = i.nodeName;
            i[Kn] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = s;
          }
        } else
          l === "body" && qr(t.ownerDocument.body);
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
  function r1(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Hr(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return r1(e, l, t);
  }
  function o1(t) {
    return t.documentElement.clientHeight;
  }
  function f1(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function d1(t, e, l, a, n, i, s, r, m) {
    var T = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var O = T.startViewTransition({
        update: function() {
          var S = T.defaultView, _ = S.navigation && S.navigation.transition, V = T.fonts.status;
          a();
          var J = [];
          if (V === "loaded" && (o1(T), T.fonts.status === "loading" && J.push(T.fonts.ready)), V = J.length, t !== null)
            for (var ft = t.suspenseyImages, E = 0, y = 0; y < ft.length; y++) {
              var A = ft[y];
              if (!A.complete) {
                var L = A.getBoundingClientRect();
                if (0 < L.bottom && 0 < L.right && L.top < S.innerHeight && L.left < S.innerWidth) {
                  if (E += b0(A), E > os) {
                    J.length = V;
                    break;
                  }
                  A = new Promise(
                    f1.bind(A)
                  ), J.push(A);
                }
              }
            }
          if (0 < J.length)
            return S = Promise.race([
              Promise.all(J),
              new Promise(function(X) {
                return setTimeout(X, 500);
              })
            ]).then(n, n), (_ ? Promise.allSettled([_.finished, S]) : S).then(i, i);
          if (n(), _)
            return _.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      T.__reactViewTransition = O;
      var k = [];
      return O.ready.then(
        function() {
          for (var S = T.documentElement.getAnimations({
            subtree: !0
          }), _ = 0; _ < S.length; _++) {
            var V = S[_], J = V.effect, ft = J.pseudoElement;
            if (ft != null && ft.startsWith("::view-transition")) {
              k.push(V), V = J.getKeyframes();
              for (var E = ft = void 0, y = !0, A = 0; A < V.length; A++) {
                var L = V[A], X = L.width;
                if (ft === void 0) ft = X;
                else if (ft !== X) {
                  y = !1;
                  break;
                }
                if (X = L.height, E === void 0) E = X;
                else if (E !== X) {
                  y = !1;
                  break;
                }
                delete L.width, delete L.height, L.transform === "none" && delete L.transform;
              }
              y && ft !== void 0 && E !== void 0 && (J.setKeyframes(V), y = getComputedStyle(
                J.target,
                J.pseudoElement
              ), y.width !== ft || y.height !== E) && (y = V[0], y.width = ft, y.height = E, y = V[V.length - 1], y.width = ft, y.height = E, J.setKeyframes(V));
            }
          }
          s();
        },
        function(S) {
          T.__reactViewTransition === O && (T.__reactViewTransition = null);
          try {
            if (typeof S == "object" && S !== null)
              switch (S.name) {
                case "InvalidStateError":
                  (S.message === "View transition was skipped because document visibility state is hidden." || S.message === "Skipping view transition because document visibility state has become hidden." || S.message === "Skipping view transition because viewport size changed." || S.message === "Transition was aborted because of invalid state") && (S = null);
              }
            S !== null && m(S);
          } finally {
            a(), n(), s();
          }
        }
      ), O.finished.finally(function() {
        for (var S = 0; S < k.length; S++)
          k[S].cancel();
        T.__reactViewTransition === O && (T.__reactViewTransition = null), r();
      }), O;
    } catch {
      return a(), n(), s(), null;
    }
  }
  function La(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  La.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : it({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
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
      if (t0(i, t, e, l) === -1) {
        var s = this, r = e;
        l != null && typeof l != "boolean" && l.once === !0 && (r = function(m) {
          s.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, m) : e.handleEvent(m);
        }), a !== null && (n = s.removeEventListener.bind(
          s,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = _n(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: r,
          cleanup: n
        }), j(
          this._fragmentFiber.child,
          !1,
          h1,
          t,
          r,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function h1(t, e, l, a) {
    return F(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  qe.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = t0(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var i = n.cleanup;
      n = _n(n.optionsOrUseCapture), j(
        this._fragmentFiber.child,
        !1,
        g1,
        t,
        l,
        n
      ), a.splice(e, 1), i !== null && i();
    }
  };
  function g1(t, e, l, a) {
    return F(t).removeEventListener(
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
  function t0(t, e, l, a) {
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
    e = F(e);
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
    j(
      this._fragmentFiber.child,
      !0,
      e0,
      t,
      void 0,
      void 0
    );
  };
  function e0(t, e) {
    return t.tag === 6 ? !1 : (t = F(t), N1(t, e));
  }
  qe.prototype.focusLast = function(t) {
    var e = [];
    j(
      this._fragmentFiber.child,
      !0,
      Rr,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !e0(e[l], t); l--) ;
  };
  function Rr(t, e) {
    return e.push(t), !1;
  }
  qe.prototype.blur = function() {
    var t = R(
      this._fragmentFiber
    );
    t !== null && (t = F(t), t = Mi(t).activeElement, t !== null && j(
      this._fragmentFiber.child,
      !1,
      m1,
      t,
      void 0,
      void 0
    ));
  };
  function m1(t, e) {
    return t.tag === 6 ? !1 : (t = F(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  qe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), j(
      this._fragmentFiber.child,
      !1,
      p1,
      t,
      void 0,
      void 0
    );
  };
  function p1(t, e) {
    return t.tag === 6 || (t = F(t), e.observe(t)), !1;
  }
  qe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), j(
        this._fragmentFiber.child,
        !1,
        y1,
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
  function y1(t, e) {
    return t.tag === 6 || (t = F(t), e.unobserve(t)), !1;
  }
  var ul = [], Lr = !1;
  function b1(t, e, l) {
    ul.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), Lr || (Lr = !0, A1(function() {
      Lr = !1;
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
    return j(
      this._fragmentFiber.child,
      !1,
      x1,
      t,
      void 0,
      void 0
    ), t;
  };
  function x1(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = F(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  qe.prototype.getRootNode = function(t) {
    var e = R(
      this._fragmentFiber
    );
    return e === null ? this : F(e).getRootNode(t);
  }, qe.prototype.compareDocumentPosition = function(t) {
    var e = R(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    j(
      this._fragmentFiber.child,
      !1,
      Rr,
      l,
      void 0,
      void 0
    );
    var a = F(e);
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = dt(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = F(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = F(l[0]), n = F(l[l.length - 1]);
    var i = Q(this._fragmentFiber) ? e.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var s = e.compareDocumentPosition(t), r = n.compareDocumentPosition(t), m = s & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = a && i && s & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || i && n === t || m || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : s, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || v1(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function v1(t, e, l, a, n) {
    var i = pa(n);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = At(
      l,
      i,
      Ht
    ), e === null ? e = !1 : (j(
      e,
      !0,
      jt,
      i,
      l
    ), i = nt, nt = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === a) && (e = At(
      a,
      i,
      Ht
    ), e === null ? e = !1 : (j(
      e,
      !0,
      Zt,
      i,
      a
    ), i = nt, Nt = nt = null, e = i !== null)), e) : !1;
  }
  function l0(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  qe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    j(
      this._fragmentFiber.child,
      !1,
      Rr,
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
        t = F(a), l0(t, l);
        return;
      }
      if (a = F(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = F(n), l0(n, l)) : F(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function j1(t, e) {
    return t = F(t), a0(t, e), !1;
  }
  function a0(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function n0(t, e) {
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
      for (var s = 0, r = 0; r < ul.length; r++) {
        var m = ul[r];
        (m.fragmentInstance !== e || m.observer !== i || m.instance !== t) && (ul[s++] = m);
      }
      ul.length = s, i.observe(t);
    }), a0(t, e));
  }
  function S1(t, e) {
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
      typeof i.rootMargin == "string" ? b1(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function kr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          kr(l), Fi(l);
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
  function z1(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Kn])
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
  function E1(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Fe(t.nextSibling), t === null)) return null;
    return t;
  }
  function i0(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Fe(t.nextSibling), t === null)) return null;
    return t;
  }
  function Br(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Gr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function T1(t, e) {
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
  var Yr = null;
  function u0(t) {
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
  function s0(t) {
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
  function N1(t, e) {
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
  function A1(t) {
    Kh(function() {
      Kh(function(e) {
        return t(e);
      });
    });
  }
  function c0(t, e, l) {
    switch (e = Mi(l), t) {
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
  function r0(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Ut(t, e, a, null, l1, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === rl && (t.onclick = null), Fi(t);
  }
  function qr(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Fi(t);
  }
  var Pe = /* @__PURE__ */ new Map(), o0 = /* @__PURE__ */ new Set();
  function _i(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ul = lt.d;
  lt.d = {
    f: w1,
    r: M1,
    D: _1,
    C: O1,
    L: C1,
    m: D1,
    X: H1,
    S: U1,
    M: R1
  };
  function w1() {
    var t = Ul.f(), e = es();
    return t || e;
  }
  function M1(t) {
    var e = Ja(t);
    e !== null && e.tag === 5 && e.type === "form" ? dd(e) : Ul.r(t);
  }
  var On = typeof document > "u" ? null : document;
  function f0(t, e, l) {
    var a = On;
    if (a && typeof e == "string" && e) {
      var n = Qe(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), o0.has(n) || (o0.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), he(e, "link", t), ne(e), a.head.appendChild(e)));
    }
  }
  function _1(t) {
    Ul.D(t), f0("dns-prefetch", t, null);
  }
  function O1(t, e) {
    Ul.C(t, e), f0("preconnect", t, e);
  }
  function C1(t, e, l) {
    Ul.L(t, e, l);
    var a = On;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Qe(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Qe(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Qe(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Qe(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = Cn(t);
          break;
        case "script":
          i = Dn(t);
      }
      if (!(Pe.has(i) || (t = it(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Pe.set(i, t), a.querySelector(n) !== null || e === "style" && a.querySelector(Oi(i)) || e === "script" && a.querySelector(Ci(i))))) {
        var s = a.createElement("link");
        he(s, "link", t), e === "style" && (s[$i] = !0, s.onload = s.onerror = function() {
          zo(s);
        }), ne(s), a.head.appendChild(s);
      }
    }
  }
  function D1(t, e) {
    Ul.m(t, e);
    var l = On;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Qe(a) + '"][href="' + Qe(t) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Dn(t);
      }
      if (!Pe.has(i) && (t = it({ rel: "modulepreload", href: t }, e), Pe.set(i, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ci(i)))
              return;
        }
        a = l.createElement("link"), he(a, "link", t), ne(a), l.head.appendChild(a);
      }
    }
  }
  function U1(t, e, l) {
    Ul.S(t, e, l);
    var a = On;
    if (a && t) {
      var n = Wa(a).hoistableStyles, i = Cn(t);
      e = e || "default";
      var s = n.get(i);
      if (!s) {
        var r = { loading: 0, preload: null };
        if (s = a.querySelector(
          Oi(i)
        ))
          r.loading = 5;
        else {
          t = it(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Pe.get(i)) && Vr(t, l);
          var m = s = a.createElement("link");
          ne(m), he(m, "link", t), m._p = new Promise(function(T, O) {
            m.onload = T, m.onerror = O;
          }), m.addEventListener("load", function() {
            r.loading |= 1;
          }), m.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, cs(s, e, a);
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
  function H1(t, e) {
    Ul.X(t, e);
    var l = On;
    if (l && t) {
      var a = Wa(l).hoistableScripts, n = Dn(t), i = a.get(n);
      i || (i = l.querySelector(Ci(n)), i || (t = it({ src: t, async: !0 }, e), (e = Pe.get(n)) && Zr(t, e), i = l.createElement("script"), ne(i), he(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function R1(t, e) {
    Ul.M(t, e);
    var l = On;
    if (l && t) {
      var a = Wa(l).hoistableScripts, n = Dn(t), i = a.get(n);
      i || (i = l.querySelector(Ci(n)), i || (t = it({ src: t, async: !0, type: "module" }, e), (e = Pe.get(n)) && Zr(t, e), i = l.createElement("script"), ne(i), he(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function d0(t, e, l, a) {
    var n = (n = Ce.current) ? _i(n) : null;
    if (!n) throw Error(o(446));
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
            Oi(t)
          )) ? i._p || (s.instance = i, s.state.loading = 5) : (i = Pe.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Pe.set(t, i)), L1(
            n,
            t,
            i,
            s.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return s;
        }
        if (e && a !== null)
          throw Error(o(529, ""));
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
        throw Error(o(444, t));
    }
  }
  function Cn(t) {
    return 'href="' + Qe(t) + '"';
  }
  function Oi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function h0(t) {
    return it({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function L1(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[$i] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[$i] = !0, e.onload = e.onerror = zo.bind(null, e), he(e, "link", l), ne(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Dn(t) {
    return '[src="' + Qe(t) + '"]';
  }
  function Ci(t) {
    return "script[async]" + t;
  }
  function g0(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Qe(l.href) + '"]'
          );
          if (a)
            return e.instance = a, ne(a), a;
          var n = it({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), ne(a), he(a, "style", n), cs(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = Cn(l.href);
          var i = t.querySelector(
            Oi(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ne(i), i;
          a = h0(l), (n = Pe.get(n)) && Vr(a, n), i = (t.ownerDocument || t).createElement("link"), ne(i);
          var s = i;
          return s._p = new Promise(function(r, m) {
            s.onload = r, s.onerror = m;
          }), he(i, "link", a), e.state.loading |= 4, cs(i, l.precedence, t), e.instance = i;
        case "script":
          return i = Dn(l.src), (n = t.querySelector(
            Ci(i)
          )) ? (e.instance = n, ne(n), n) : (a = l, (n = Pe.get(i)) && (a = it({}, l), Zr(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), ne(n), he(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, cs(a, l.precedence, t));
    return e.instance;
  }
  function cs(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, s = 0; s < a.length; s++) {
      var r = a[s];
      if (r.dataset.precedence === e) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Vr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Zr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var rs = null;
  function m0(t, e, l) {
    if (rs === null) {
      var a = /* @__PURE__ */ new Map(), n = rs = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = rs, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[Kn] || i[ce] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var s = i.getAttribute(e) || "";
        s = t + s;
        var r = a.get(s);
        r ? r.push(i) : a.set(s, [i]);
      }
    }
    return a;
  }
  function Qr(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function k1(t, e, l) {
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
  function p0(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function y0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function b0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function x0(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += b0(e), t.suspenseyImages.push(e)), t = Y1.bind(t), e.decode().then(t, t));
  }
  function B1(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = Cn(a.href), i = e.querySelector(
          Oi(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Di.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ne(i);
          return;
        }
        i = e.ownerDocument || e, a = h0(a), (n = Pe.get(n)) && Vr(a, n), i = i.createElement("link"), ne(i);
        var s = i;
        s._p = new Promise(function(r, m) {
          s.onload = r, s.onerror = m;
        }), he(i, "link", a), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Di.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var os = 0;
  function G1(t, e) {
    return t.stylesheets && t.count === 0 && ds(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && ds(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && os === 0 && (os = 62500 * n1());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && ds(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > os ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function v0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) ds(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Di() {
    this.count--, v0(this);
  }
  function Y1() {
    this.imgCount--, v0(this);
  }
  var fs = null;
  function ds(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, fs = /* @__PURE__ */ new Map(), e.forEach(q1, t), fs = null, Di.call(t));
  }
  function q1(t, e) {
    if (!(e.state.loading & 4)) {
      var l = fs.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), fs.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var s = n[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") && (l.set(s.dataset.precedence, s), a = s);
        }
        a && l.set(null, a);
      }
      n = e.instance, s = n.getAttribute("data-precedence"), i = l.get(s) || a, i === a && l.set(null, n), l.set(s, n), this.count++, a = Di.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Un = {
    $$typeof: Kt,
    Provider: null,
    Consumer: null,
    _currentValue: Ee,
    _currentValue2: Ee,
    _threadCount: 0
  };
  function V1(t, e, l, a, n, i, s, r, m) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ts(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ts(0), this.hiddenUpdates = Ts(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = s, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function j0(t, e, l, a, n, i, s, r, m, T, O, k) {
    return t = new V1(
      t,
      e,
      l,
      s,
      m,
      T,
      O,
      k,
      r
    ), e = 1, i === !0 && (e |= 24), i = Ae(3, null, null, e), t.current = i, i.stateNode = t, e = uc(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, oc(i), t;
  }
  function S0(t) {
    return t ? (t = un, t) : un;
  }
  function z0(t, e, l, a, n, i) {
    n = S0(n), a.context === null ? a.context = n : a.pendingContext = n, a = Kl(e), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Jl(t, a, e), l !== null && (Oe(l, t, e), oi(l, t, e));
  }
  function E0(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Xr(t, e) {
    E0(t, e), (t = t.alternate) && E0(t, e);
  }
  function T0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = va(t, 67108864);
      e !== null && Oe(e, t, 67108864), Xr(t, 67108864);
    }
  }
  function N0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ye();
      e = Ns(e);
      var l = va(t, e);
      l !== null && Oe(l, t, e), Xr(t, e);
    }
  }
  var Hn = !0;
  function Z1(t, e, l, a) {
    var n = K.T;
    K.T = null;
    var i = lt.p;
    try {
      lt.p = 2, Kr(t, e, l, a);
    } finally {
      lt.p = i, K.T = n;
    }
  }
  function Q1(t, e, l, a) {
    var n = K.T;
    K.T = null;
    var i = lt.p;
    try {
      lt.p = 8, Kr(t, e, l, a);
    } finally {
      lt.p = i, K.T = n;
    }
  }
  function Kr(t, e, l, a) {
    if (Hn) {
      var n = Jr(a);
      if (n === null)
        wr(
          t,
          e,
          a,
          hs,
          l
        ), w0(t, a);
      else if (K1(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (w0(t, a), e & 4 && -1 < X1.indexOf(t)) {
        for (; n !== null; ) {
          var i = Ja(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var s = ma(i.pendingLanes);
                  if (s !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; s; ) {
                      var m = 1 << 31 - Ue(s);
                      r.entanglements[1] |= m, s &= ~m;
                    }
                    xl(i), (Mt & 6) === 0 && (Fu = pe() + 500, Ni(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = va(i, 2), r !== null && Oe(r, i, 2), es(), Xr(i, 2);
            }
          if (i = Jr(a), i === null && wr(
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
        wr(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Jr(t) {
    return t = Ds(t), Wr(t);
  }
  var hs = null;
  function Wr(t) {
    if (hs = null, t = pa(t), t !== null) {
      var e = p(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = z(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = v(e), t !== null) return t;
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
  function A0(t) {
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
        switch (f()) {
          case x:
            return 2;
          case M:
            return 8;
          case Z:
          case at:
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
  var Ir = !1, ua = null, sa = null, ca = null, Ui = /* @__PURE__ */ new Map(), Hi = /* @__PURE__ */ new Map(), ra = [], X1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function w0(t, e) {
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
        ca = null;
        break;
      case "pointerover":
      case "pointerout":
        Ui.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Hi.delete(e.pointerId);
    }
  }
  function Ri(t, e, l, a, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = Ja(e), e !== null && T0(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function K1(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return ua = Ri(
          ua,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return sa = Ri(
          sa,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ca = Ri(
          ca,
          t,
          e,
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
            t,
            e,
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
  function M0(t) {
    var e = pa(t.target);
    if (e !== null) {
      var l = p(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = z(l), e !== null) {
            t.blockedOn = e, vo(t.priority, function() {
              N0(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = v(l), e !== null) {
            t.blockedOn = e, vo(t.priority, function() {
              N0(l);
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
      var l = Jr(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Cs = a, l.target.dispatchEvent(a), Cs = null;
      } else
        return e = Ja(l), e !== null && T0(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function _0(t, e, l) {
    gs(t) && l.delete(e);
  }
  function J1() {
    Ir = !1, ua !== null && gs(ua) && (ua = null), sa !== null && gs(sa) && (sa = null), ca !== null && gs(ca) && (ca = null), Ui.forEach(_0), Hi.forEach(_0);
  }
  function ms(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ir || (Ir = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      J1
    )));
  }
  var ps = null;
  function O0(t) {
    ps !== t && (ps = t, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        ps === t && (ps = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Wr(a || l) === null)
              continue;
            break;
          }
          var i = Ja(l);
          i !== null && (t.splice(e, 3), e -= 3, Oc(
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
    function e(m) {
      return ms(m, t);
    }
    ua !== null && ms(ua, t), sa !== null && ms(sa, t), ca !== null && ms(ca, t), Ui.forEach(e), Hi.forEach(e);
    for (var l = 0; l < ra.length; l++) {
      var a = ra[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ra.length && (l = ra[0], l.blockedOn === null); )
      M0(l), l.blockedOn === null && ra.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], s = n[Ne] || null;
        if (typeof i == "function")
          s || O0(l);
        else if (s) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, s = i[Ne] || null)
              r = s.formAction;
            else if (Wr(n) !== null) continue;
          } else r = s.action;
          typeof r == "function" ? l[a + 1] = r : (l.splice(a, 3), a -= 3), O0(l);
        }
      }
  }
  function C0() {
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
  function $r(t) {
    this._internalRoot = t;
  }
  ys.prototype.render = $r.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = Ye();
    z0(l, a, t, e, null, null);
  }, ys.prototype.unmount = $r.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      z0(t.current, 2, null, t, null, null), es(), e[Ka] = null;
    }
  };
  function ys(t) {
    this._internalRoot = t;
  }
  ys.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = xo();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < ra.length && e !== 0 && e < ra[l].priority; l++) ;
      ra.splice(l, 0, t), l === 0 && M0(t);
    }
  };
  var D0 = h.version;
  if (D0 !== "19.3.1")
    throw Error(
      o(
        527,
        D0,
        "19.3.1"
      )
    );
  lt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = Y(e), t = t !== null ? U(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var W1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: K,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var bs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!bs.isDisabled && bs.supportsFiber)
      try {
        Zn = bs.inject(
          W1
        ), De = bs;
      } catch {
      }
  }
  return ki.createRoot = function(t, e) {
    if (!d(t)) throw Error(o(299));
    var l = !1, a = "", n = Sd, i = zd, s = Ed;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (s = e.onRecoverableError)), e = j0(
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
      C0
    ), t[Ka] = e.current, Ar(t), new $r(e);
  }, ki.hydrateRoot = function(t, e, l) {
    if (!d(t)) throw Error(o(299));
    var a = !1, n = "", i = Sd, s = zd, r = Ed, m = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (s = l.onCaughtError), l.onRecoverableError !== void 0 && (r = l.onRecoverableError), l.formState !== void 0 && (m = l.formState)), e = j0(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      m,
      i,
      s,
      r,
      C0
    ), e.context = S0(null), l = e.current, a = Ye(), a = Ns(a), n = Kl(a), n.callback = null, Jl(l, n, a), l = a, e.current.lanes = l, Xn(e, l), xl(e), t[Ka] = e.current, Ar(t), new ys(e);
  }, ki.version = "19.3.1", ki;
}
var V0;
function cp() {
  if (V0) return to.exports;
  V0 = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (h) {
        console.error(h);
      }
  }
  return c(), to.exports = sp(), to.exports;
}
var rp = cp();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const op = (c) => c.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), F0 = (...c) => c.filter((h, b, o) => !!h && h.trim() !== "" && o.indexOf(h) === b).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var fp = {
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
const dp = Gt.forwardRef(
  ({
    color: c = "currentColor",
    size: h = 24,
    strokeWidth: b = 2,
    absoluteStrokeWidth: o,
    className: d = "",
    children: p,
    iconNode: z,
    ...v
  }, N) => Gt.createElement(
    "svg",
    {
      ref: N,
      ...fp,
      width: h,
      height: h,
      stroke: c,
      strokeWidth: o ? Number(b) * 24 / Number(h) : b,
      className: F0("lucide", d),
      ...v
    },
    [
      ...z.map(([Y, U]) => Gt.createElement(Y, U)),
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
const Se = (c, h) => {
  const b = Gt.forwardRef(
    ({ className: o, ...d }, p) => Gt.createElement(dp, {
      ref: p,
      iconNode: h,
      className: F0(`lucide-${op(c)}`, o),
      ...d
    })
  );
  return b.displayName = `${c}`, b;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hp = Se("Activity", [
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
const gp = Se("BatteryCharging", [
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
const mp = Se("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P0 = Se("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pp = Se("Gauge", [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z0 = Se("GitBranch", [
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
const yp = Se("House", [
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
const bp = Se("LayoutGrid", [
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
const xp = Se("PanelLeft", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vp = Se("Pencil", [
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
const jp = Se("Sun", [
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
const tg = Se("Thermometer", [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sp = Se("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const eg = Se("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fo = Se("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]), js = (c, h) => {
  var o, d;
  const b = (o = c == null ? void 0 : c.states) == null ? void 0 : o[h];
  return !b || ["unavailable", "unknown"].includes(b.state) ? "–" : b.state + ((d = b.attributes) != null && d.unit_of_measurement ? " " + b.attributes.unit_of_measurement : "");
};
function zp({ data: c, unit: h }) {
  const b = c.map((U) => ({ t: Date.parse(U.last_changed || U.last_updated || ""), v: Number(U.state) })).filter((U) => Number.isFinite(U.t) && Number.isFinite(U.v));
  if (b.length < 2) return /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Für diesen Zeitraum sind noch nicht genügend numerische Messpunkte vorhanden." });
  let o = Math.min(...b.map((U) => U.v)), d = Math.max(...b.map((U) => U.v));
  o === d && (o -= 1, d += 1);
  const p = b[0].t, z = b[b.length - 1].t, v = (U) => 34 + (U - p) / Math.max(1, z - p) * 462, N = (U) => 162 - (U - o) / (d - o) * 139, Y = b.map((U) => `${v(U.t)},${N(U.v)}`).join(" ");
  return /* @__PURE__ */ u.jsx("div", { className: "es-history-chart", children: /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 530 204", role: "img", "aria-label": "Messwertverlauf", children: [
    /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-history-fill", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ u.jsx("stop", { stopColor: "#79bbdd", stopOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#79bbdd", stopOpacity: "0" })
    ] }) }),
    [0, 1, 2, 3].map((U) => /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("line", { x1: "34", y1: 23 + U * 46.3, x2: "496", y2: 23 + U * 46.3, stroke: "#3b5166", strokeDasharray: "3 5" }),
      /* @__PURE__ */ u.jsx("text", { x: "29", y: 27 + U * 46.3, fill: "#98acbe", fontSize: "10", textAnchor: "end", children: (d - (d - o) * U / 3).toFixed(1) })
    ] }, U)),
    /* @__PURE__ */ u.jsx("polygon", { points: `34,162 ${Y} 496,162`, fill: "url(#es-history-fill)" }),
    /* @__PURE__ */ u.jsx("polyline", { points: Y, fill: "none", stroke: "#88d1f4", strokeWidth: "2.7", strokeLinejoin: "round", strokeLinecap: "round" }),
    /* @__PURE__ */ u.jsx("text", { x: "34", y: "188", fontSize: "10", fill: "#9db3c7", children: new Date(p).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "496", y: "188", fontSize: "10", fill: "#9db3c7", textAnchor: "end", children: new Date(z).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }),
    /* @__PURE__ */ u.jsx("text", { x: "265", y: "203", fontSize: "10", fill: "#9db3c7", textAnchor: "middle", children: h })
  ] }) });
}
function Ep({ sensor: c, hass: h, onClose: b }) {
  var Q, dt, xt, F;
  const [o, d] = Lt.useState(24), [p, z] = Lt.useState([]), [v, N] = Lt.useState(!1), [Y, U] = Lt.useState(""), j = (Q = h == null ? void 0 : h.states) == null ? void 0 : Q[c.entityId], R = ((dt = j == null ? void 0 : j.attributes) == null ? void 0 : dt.unit_of_measurement) || "";
  return Lt.useEffect(() => {
    let nt = !1;
    return (async () => {
      if (z([]), U(""), !c.entityId) {
        U("Noch keine Home-Assistant-Entität zugeordnet.");
        return;
      }
      if (!(h != null && h.callApi)) {
        U("Verlaufsdaten sind über diese HA-Verbindung nicht abrufbar.");
        return;
      }
      N(!0);
      try {
        const jt = /* @__PURE__ */ new Date(), Zt = new Date(jt.getTime() - o * 36e5), Ht = "history/period/" + encodeURIComponent(Zt.toISOString()) + "?filter_entity_id=" + encodeURIComponent(c.entityId) + "&end_time=" + encodeURIComponent(jt.toISOString()) + "&minimal_response&no_attributes", At = await h.callApi("GET", Ht);
        nt || z(Array.isArray(At == null ? void 0 : At[0]) ? At[0] : []);
      } catch (jt) {
        nt || U("Historie konnte nicht geladen werden: " + (jt instanceof Error ? jt.message : "HA Recorder prüfen"));
      } finally {
        nt || N(!1);
      }
    })(), () => {
      nt = !0;
    };
  }, [c.entityId, o, h == null ? void 0 : h.callApi]), /* @__PURE__ */ u.jsx("div", { className: "es-sensor-backdrop", onMouseDown: (nt) => {
    nt.target === nt.currentTarget && b();
  }, children: /* @__PURE__ */ u.jsxs("section", { className: "es-sensor-panel", role: "dialog", "aria-modal": "true", "aria-label": "Sensor: " + c.label, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-title", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "SENSOR DETAILS" }),
        /* @__PURE__ */ u.jsx("h3", { children: c.label || ((xt = j == null ? void 0 : j.attributes) == null ? void 0 : xt.friendly_name) || c.entityId || "Sensor" })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: b, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(eg, { size: 19 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-primary", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("span", { children: "Aktueller Wert" }),
        /* @__PURE__ */ u.jsx("strong", { children: js(h, c.entityId) })
      ] }),
      /* @__PURE__ */ u.jsx(pp, { size: 33 })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-meta", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(hp, { size: 14 }),
        " ",
        ((F = j == null ? void 0 : j.attributes) == null ? void 0 : F.friendly_name) || c.entityId || "Keine Entität"
      ] }),
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(P0, { size: 14 }),
        " ",
        j != null && j.last_changed ? new Date(j.last_changed).toLocaleString("de-DE") : "–"
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-sensor-subtitle", children: [
      /* @__PURE__ */ u.jsxs("strong", { children: [
        /* @__PURE__ */ u.jsx(Sp, { size: 17 }),
        " Verlauf"
      ] }),
      /* @__PURE__ */ u.jsx("div", { children: [6, 24, 168].map((nt) => /* @__PURE__ */ u.jsx("button", { type: "button", className: o === nt ? "active" : "", onClick: () => d(nt), children: nt === 168 ? "7 Tage" : nt + " h" }, nt)) })
    ] }),
    v ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: "Verlauf wird geladen …" }) : Y ? /* @__PURE__ */ u.jsx("p", { className: "es-sensor-note", children: Y }) : /* @__PURE__ */ u.jsx(zp, { data: p, unit: R }),
    /* @__PURE__ */ u.jsx("p", { className: "es-sensor-foot", children: "Messwerte und Historie stammen aus Home Assistant. Die Verfügbarkeit hängt vom Recorder und der Aufzeichnung dieser Entität ab." })
  ] }) });
}
const fa = { tl: { x: 97, y: 47 }, tr: { x: 298, y: 97 }, bl: { x: 30, y: 139 }, br: { x: 241, y: 191 } }, kn = (c, h, b) => c + (h - c) * b, xs = (c, h) => {
  const b = { x: kn(fa.tl.x, fa.tr.x, c), y: kn(fa.tl.y, fa.tr.y, c) }, o = { x: kn(fa.bl.x, fa.br.x, c), y: kn(fa.bl.y, fa.br.y, c) };
  return { x: kn(b.x, o.x, h), y: kn(b.y, o.y, h) };
}, Q0 = (c) => c.map((h) => h.x.toFixed(2) + "," + h.y.toFixed(2)).join(" "), X0 = (c) => Math.max(0, Math.min(1, c));
function sl({ x: c, y: h, w: b = 20, h: o = 28, side: d = !1, lit: p = !0 }) {
  const z = d ? [[c, h], [c + b, h - 8], [c + b, h + o - 8], [c, h + o]] : [[c, h], [c + b, h + 5], [c + b, h + o + 5], [c, h + o]];
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("polygon", { points: z.map((v) => v.join(",")).join(" "), fill: p ? "#b47c55" : "#304857", stroke: "#263b47", strokeWidth: "3", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("polygon", { points: z.map((v) => v.join(",")).join(" "), fill: "#f3bd75", opacity: p ? ".15" : "0" }),
    d ? /* @__PURE__ */ u.jsx("path", { d: `M${c + b / 2} ${h - 4}v${o}`, stroke: "#2b4051", strokeWidth: "2" }) : /* @__PURE__ */ u.jsx("path", { d: `M${c + b / 2} ${h + 2}v${o}`, stroke: "#2b4051", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: d ? `M${c + 2} ${h + o - 2}l${b - 4} -7` : `M${c + 2} ${h + o - 2}l${b - 4} 5`, stroke: "#fff1d2", strokeOpacity: ".22", strokeWidth: "1.5" })
  ] });
}
function Tp({ a: c }) {
  const h = c.cols || 4, b = c.rows || 2, o = X0(c.x / 100) * 0.7 + 0.08, d = X0(c.y / 100) * 0.55 + 0.09, p = Math.min(h * 0.044, 0.96 - o), z = Math.min(b * 0.1, 0.97 - d), v = (Y, U, j, R) => [xs(Y, U), xs(Y + j, U), xs(Y + j, U + R), xs(Y, U + R)], N = v(o, d, p, z);
  return /* @__PURE__ */ u.jsxs("g", { "aria-label": c.label, children: [
    /* @__PURE__ */ u.jsx("polygon", { points: Q0(N), fill: "#112735", stroke: "#688f9e", strokeWidth: "1.7", strokeLinejoin: "round" }),
    Array.from({ length: h * b }, (Y, U) => {
      const j = U % h, R = Math.floor(U / h), Q = v(o + j * p / h, d + R * z / b, p / h, z / b);
      return /* @__PURE__ */ u.jsx("polygon", { points: Q0(Q), fill: (R + j) % 3 === 0 ? "#325571" : "#28445c", stroke: "#668ca3", strokeWidth: ".42", opacity: ".97" }, U);
    }),
    /* @__PURE__ */ u.jsx("path", { d: `M${N[0].x} ${N[0].y}L${N[1].x} ${N[1].y}`, stroke: "#b6cfd1", strokeWidth: ".8", opacity: ".65" })
  ] });
}
function Np({ device: c }) {
  const b = (c.houseAddons || []).filter((R) => R.enabled !== !1).filter((R) => R.kind === "pv"), o = "es-house-" + c.id.replace(/[^\w-]/g, ""), [d, p] = Lt.useState(() => (/* @__PURE__ */ new Date()).getHours());
  Lt.useEffect(() => {
    const R = window.setInterval(() => p((/* @__PURE__ */ new Date()).getHours()), 6e4);
    return () => window.clearInterval(R);
  }, []);
  const z = c.houseImages, v = (z == null ? void 0 : z.mode) || "auto", N = (z == null ? void 0 : z.nightFrom) ?? 19, Y = (z == null ? void 0 : z.dayFrom) ?? 7, U = N > Y ? d >= N || d < Y : d >= N && d < Y, j = v === "day" ? (z == null ? void 0 : z.day) || (z == null ? void 0 : z.night) : v === "night" || U ? (z == null ? void 0 : z.night) || (z == null ? void 0 : z.day) : (z == null ? void 0 : z.day) || (z == null ? void 0 : z.night);
  return j ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 480 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + c.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsxs("radialGradient", { id: o + "-fade", cx: "50%", cy: "50%", r: "72%", fx: "50%", fy: "50%", children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "60%", stopColor: "#ffffff" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "87%", stopColor: "#ffffff", stopOpacity: ".96" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: "#ffffff", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ u.jsx("mask", { id: o + "-mask", children: /* @__PURE__ */ u.jsx("rect", { width: "480", height: "280", fill: "url(#" + o + "-fade)" }) })
    ] }),
    /* @__PURE__ */ u.jsx("image", { href: j, width: "480", height: "280", preserveAspectRatio: "xMidYMid slice", mask: "url(#" + o + "-mask)" })
  ] }) : /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 370 280", width: "100%", height: "100%", preserveAspectRatio: "xMidYMid meet", role: "img", "aria-label": "Gebäude " + c.name, children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsxs("linearGradient", { id: o + "-wall", x1: "0", y1: "0", x2: ".35", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#bb7762" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#8c5148" })
      ] }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: o + "-roof", x1: "0", y1: "0", x2: ".45", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#4a6474" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".62", stopColor: "#344c5c" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#263c4b" })
      ] }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: o + "-ground", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#253d48", stopOpacity: ".88" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#1a303d", stopOpacity: ".2" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("path", { d: "M15 197L236 256L357 220L144 164Z", fill: "url(#" + o + "-ground)", stroke: "#3b5560", strokeWidth: ".8", opacity: ".75" }),
    /* @__PURE__ */ u.jsx("path", { d: "M39 218L239 267L351 226", fill: "none", stroke: "#85a6a4", strokeOpacity: ".12", strokeWidth: "2" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 135L245 187L245 250L36 199Z", fill: "url(#" + o + "-wall)", stroke: "#d09b80", strokeWidth: "1.25" }),
    /* @__PURE__ */ u.jsx("path", { d: "M245 187L348 143L348 215L245 250Z", fill: "#9c6054", stroke: "#d09b80", strokeWidth: "1.25" }),
    Array.from({ length: 10 }, (R, Q) => /* @__PURE__ */ u.jsx("path", { d: `M36 ${142 + Q * 5.7}L245 ${194 + Q * 5.7}`, fill: "none", stroke: "#e3b296", strokeOpacity: ".14", strokeWidth: ".55" }, Q)),
    Array.from({ length: 8 }, (R, Q) => /* @__PURE__ */ u.jsx("path", { d: `M245 ${191 + Q * 7.1}L348 ${147 + Q * 7.1}`, fill: "none", stroke: "#e8bd9b", strokeOpacity: ".12", strokeWidth: ".6" }, Q)),
    /* @__PURE__ */ u.jsx("polygon", { points: "29,137 96,46 299,97 244,188", fill: "url(#" + o + "-roof)", stroke: "#8599a4", strokeWidth: "1.5", strokeLinejoin: "round" }),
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
    b.map((R) => /* @__PURE__ */ u.jsx(Tp, { a: R }, R.id)),
    /* @__PURE__ */ u.jsx("circle", { cx: "149", cy: "181", r: "2", fill: "#f0c58f", opacity: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M36 200L245 252L348 216", stroke: "#d8a98a", opacity: ".28", strokeWidth: "1", fill: "none" })
  ] });
}
function Ss({ device: c }) {
  const { width: h, height: b, type: o } = c, d = h / 2, p = Math.min(b * 0.45, 85);
  if (o === "schichtspeicher" || o === "warmwasserspeicher") return null;
  if (o === "wohnhaus") return /* @__PURE__ */ u.jsx(Np, { device: c });
  if (o === "gebaude")
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "2", width: h - 4, height: b - 4, rx: "13", fill: "#294158", fillOpacity: ".15", stroke: "#69849d", strokeOpacity: ".35", strokeDasharray: "9 7" }),
      /* @__PURE__ */ u.jsxs("g", { transform: `scale(${h / 360} ${b / 290})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: "M17 56L42 34L67 56V81H17Z", fill: "#4a6478", fillOpacity: ".48", stroke: "#8ba4b5" }),
        /* @__PURE__ */ u.jsx("path", { d: "M12 56L42 29L72 56", fill: "none", stroke: "#9db0bc", strokeWidth: "3", strokeLinejoin: "round" }),
        /* @__PURE__ */ u.jsx("path", { d: "M27 81V63H41V81M50 63H61V73H50Z", fill: "#d0a971", fillOpacity: ".53" }),
        /* @__PURE__ */ u.jsx("text", { x: "81", y: "52", fontSize: "13", fontWeight: "bold", fill: "#dce8f2", children: c.name }),
        /* @__PURE__ */ u.jsx("text", { x: "81", y: "68", fontSize: "10", fill: "#99afc2", children: "Gruppe · Container" })
      ] })
    ] });
  if (o === "pv_anlage" || o === "solarthermie")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${d - 47},${p - 38})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M6 38L76 9L98 44L28 73Z", fill: "#284c72", stroke: "#91b3c9", strokeWidth: "2" }),
      /* @__PURE__ */ u.jsx("path", { d: "M22 32L44 67M43 23L65 58M64 15L86 50M12 47L83 18M21 62L92 33", stroke: "#729abd", strokeWidth: "1.5", opacity: ".8" }),
      /* @__PURE__ */ u.jsx("path", { d: "M32 73L32 83M84 50L84 68", stroke: "#8ca0af", strokeWidth: "3" })
    ] });
  if (o === "windkraftanlage")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${d},${p - 7})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-6 2L-10 48H10L6 2Z", fill: "#899ba9" }),
      /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: "22", height: "9", rx: "4", fill: "#a5b4be" }),
      /* @__PURE__ */ u.jsxs("g", { fill: "#c6d6df", stroke: "#718fa5", children: [
        /* @__PURE__ */ u.jsx("path", { d: "M0 0L-5 -43Q3 -57 7 -39L4 0Z" }),
        /* @__PURE__ */ u.jsx("path", { d: "M0 0L-37 18Q-53 16 -38 7L0 -4Z" }),
        /* @__PURE__ */ u.jsx("path", { d: "M0 0L33 27Q44 41 30 33L-3 4Z" })
      ] }),
      /* @__PURE__ */ u.jsx("circle", { r: "7", fill: "#e1e9ed" })
    ] });
  if (o === "wasserkraftanlage")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${d},${p})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-49 37L15 12L55 33L-8 57Z", fill: "#316b95" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-48 18L-12 5V34L-48 48Z", fill: "#5a7287", stroke: "#8ea3b1" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: "21", r: "31", fill: "#344b5d", stroke: "#a2b3c1", strokeWidth: "4" }),
      Array.from({ length: 8 }, (v, N) => /* @__PURE__ */ u.jsx("path", { d: "M13 -3L22 -3L23 14L18 21Z", fill: "#9fb4c2", transform: `rotate(${N * 45} 18 21)` }, N)),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: "21", r: "9", fill: "#d2dde4" })
    ] });
  if (o === "batteriespeicher" || o === "wechselrichter" || o === "stromzaehler" || o === "wallbox")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${d - 35},${p - 35})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 8L22 0H82L60 8Z", fill: "#7f93a5" }),
      /* @__PURE__ */ u.jsx("path", { d: "M60 8L82 0V64L60 72Z", fill: "#30495c" }),
      /* @__PURE__ */ u.jsx("rect", { x: "0", y: "8", width: "60", height: "64", rx: "5", fill: "#4b667a", stroke: "#839baa" }),
      /* @__PURE__ */ u.jsx("rect", { x: "8", y: "20", width: "44", height: "27", rx: "5", fill: "#1e3944" }),
      /* @__PURE__ */ u.jsx("path", { d: "M34 22L21 36H31L27 45L42 30H32Z", fill: "#c5b168" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "46", cy: "61", r: "4", fill: "#78c3a7" })
    ] });
  if (o === "waermepumpe")
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${d - 47},${p - 33})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 14L18 0H91L73 14Z", fill: "#9facb9" }),
      /* @__PURE__ */ u.jsx("path", { d: "M73 14L91 0V56L73 70Z", fill: "#394e60" }),
      /* @__PURE__ */ u.jsx("rect", { y: "14", width: "73", height: "56", rx: "4", fill: "#647b8d", stroke: "#a4b7c3" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "35", cy: "42", r: "25", fill: "#2b4051", stroke: "#b6c4ce", strokeWidth: "4" }),
      Array.from({ length: 5 }, (v, N) => /* @__PURE__ */ u.jsx("ellipse", { cx: "35", cy: "30", rx: "6", ry: "15", fill: "#809cad", transform: `rotate(${N * 72} 35 42)` }, N)),
      /* @__PURE__ */ u.jsx("circle", { cx: "35", cy: "42", r: "5", fill: "#d0dde4" })
    ] });
  if (["pelletheizung", "holzvergaser", "gasheizung", "oelheizung"].includes(o)) {
    const v = o === "holzvergaser" ? "#e58b52" : o === "pelletheizung" ? "#d1a063" : "#75b2d3";
    return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${d - 43},${p - 33})`, children: [
      /* @__PURE__ */ u.jsx("path", { d: "M0 15L20 0H91L70 15Z", fill: "#869bac" }),
      /* @__PURE__ */ u.jsx("path", { d: "M70 15L91 0V59L70 72Z", fill: "#314657" }),
      /* @__PURE__ */ u.jsx("rect", { x: "0", y: "15", width: "70", height: "57", rx: "5", fill: "#4b6175", stroke: "#9daebc" }),
      /* @__PURE__ */ u.jsx("rect", { x: "11", y: "23", width: "31", height: "37", rx: "4", fill: "#202c39", stroke: "#8195a3" }),
      /* @__PURE__ */ u.jsx("path", { d: "M26 54Q8 40 25 31Q22 42 32 41Q44 48 26 54Z", fill: v }),
      /* @__PURE__ */ u.jsx("path", { d: "M50 55H63M50 61H63", stroke: "#adc1ce", strokeWidth: "2" })
    ] });
  }
  return ["pumpe", "mischventil", "absperrventil", "t_stueck", "waermemengenzaehler"].includes(o) ? /* @__PURE__ */ u.jsxs("g", { transform: `translate(${d},${p - 5}) scale(${o === "pumpe" ? 0.7 : 0.78})`, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-51 -8H-27V12H-51M51 -8H27V12H51", fill: "#7e98a9" }),
    /* @__PURE__ */ u.jsx("circle", { r: "31", fill: "#17283c", fillOpacity: ".75", stroke: "#b8d5ea", strokeOpacity: ".44", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "#40596c", fillOpacity: ".7", stroke: "#c6e2f1", strokeOpacity: ".25", strokeWidth: "1.5" }),
    o === "pumpe" ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-13 -13L17 0L-13 13Z", fill: "#e1eff8", fillOpacity: ".9" }),
      /* @__PURE__ */ u.jsx("circle", { r: "6", fill: "#39556c" })
    ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
      /* @__PURE__ */ u.jsx("path", { d: "M-20 -17L20 17M20 -17L-20 17", stroke: "#d0dce5", strokeWidth: "5" }),
      /* @__PURE__ */ u.jsx("circle", { r: "8", fill: "#405769" })
    ] }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "-8", cy: "-9", rx: "12", ry: "6", fill: "#ffffff", fillOpacity: ".12" })
  ] }) : /* @__PURE__ */ u.jsxs("g", { transform: `translate(${d},${p - 3})`, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-31 -22L-7 -35H35L12 -22Z", fill: "#859aab" }),
    /* @__PURE__ */ u.jsx("path", { d: "M12 -22L35 -35V22L12 35Z", fill: "#344b5e" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-31", y: "-22", width: "43", height: "57", rx: "5", fill: "#587186", stroke: "#9faebd" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-10", cy: "4", r: "14", fill: "#2c485b", stroke: "#b9c9d4" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-10", cy: "4", r: "5", fill: "#d7bb79" })
  ] });
}
function Ap({ addon: c }) {
  const h = "#8fa9b3", b = "#253b4c", o = "#637d89", d = "#91adaf";
  return c.kind === "grid" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": c.label, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-19 18L0 -29L19 18M-14 3H14M-17 12H17M-9 -7H9M-6 -15H6M-11 0L11 12M11 0L-11 12", fill: "none", stroke: "#90a5b5", strokeWidth: "2.2", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-20 -9H20M-22 -13L-20 -9L-17 -13M22 -13L20 -9L17 -13", stroke: "#9bb6c0", strokeWidth: "1.5", fill: "none" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-29", r: "2", fill: "#a2c9c4" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-11 19H11", stroke: "#bdd0cd", strokeOpacity: ".45", strokeWidth: "2" })
  ] }) : c.kind === "wallbox" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": c.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "12", rx: "14", ry: "4", fill: "#080d18", fillOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-8 -22L7 -22L11 -17V11L-8 9Z", fill: b, stroke: h, strokeWidth: "1.7", strokeLinejoin: "round" }),
    /* @__PURE__ */ u.jsx("path", { d: "M7 -22L11 -17V11L7 9Z", fill: o }),
    /* @__PURE__ */ u.jsx("rect", { x: "-5", y: "-17", width: "11", height: "13", rx: "3", fill: "#344e59", stroke: "#718a91", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "0", cy: "-11", r: "3", fill: "#77d3b3" }),
    /* @__PURE__ */ u.jsx("path", { d: "M10 -4Q21 2 14 12", fill: "none", stroke: "#263b46", strokeWidth: "2.3", strokeLinecap: "round" })
  ] }) : c.kind === "klima" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": c.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "14", rx: "24", ry: "5", fill: "#080d18", opacity: ".34" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-23 -17L-15 -22L22 -22L14 -17Z", fill: d }),
    /* @__PURE__ */ u.jsx("path", { d: "M14 -17L22 -22V13L14 17Z", fill: "#4d6671" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-23", y: "-17", width: "37", height: "34", rx: "3", fill: o, stroke: "#b1c2c4", strokeWidth: "1.4" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-4", cy: "0", r: "14", fill: "#263e4d", stroke: "#96a9b0", strokeWidth: "2.7" }),
    Array.from({ length: 5 }, (p, z) => /* @__PURE__ */ u.jsx("path", { d: "M-4 -1Q3 -15 5 -6L-2 2Z", fill: "#8ca7b1", transform: `rotate(${z * 72} -4 0)` }, z)),
    /* @__PURE__ */ u.jsx("circle", { cx: "-4", cy: "0", r: "3", fill: "#c6d8d8" })
  ] }) : c.kind === "batterie" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": c.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "19", rx: "17", ry: "5", fill: "#080d18", opacity: ".37" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-14 -24L-7 -29H15L9 -24Z", fill: "#6c8c96" }),
    /* @__PURE__ */ u.jsx("path", { d: "M9 -24L15 -29V17L9 20Z", fill: "#3c5968" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-14", y: "-24", width: "23", height: "44", rx: "3", fill: "#405e6a", stroke: "#9db2b6", strokeWidth: "1.5" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-8", y: "-16", width: "11", height: "23", rx: "2", fill: "#182c3a", stroke: "#648f93" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-5", y: "-12", width: "5", height: "13", rx: "1", fill: "#77c5a6" })
  ] }) : c.kind === "speicher" ? /* @__PURE__ */ u.jsxs("g", { "aria-label": c.label, children: [
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "18", rx: "15", ry: "5", fill: "#080d18", opacity: ".36" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-14", y: "-24", width: "28", height: "42", rx: "9", fill: "#667d87", stroke: "#a9c1c5", strokeWidth: "1.8" }),
    /* @__PURE__ */ u.jsx("rect", { x: "-10", y: "-21", width: "20", height: "37", rx: "7", fill: "#966954", opacity: ".8" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: "0", cy: "-23", rx: "13", ry: "4", fill: "#8ba5ae", stroke: "#b4c6c7", strokeWidth: ".7" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-10 -2H10", stroke: "#e0b398", strokeOpacity: ".5", strokeWidth: "1.5" })
  ] }) : /* @__PURE__ */ u.jsxs("g", { "aria-label": c.label, children: [
    /* @__PURE__ */ u.jsx("path", { d: "M-14 -19L14 -19L21 8L-7 8Z", fill: "#284c66", stroke: "#83a6bb", strokeWidth: "1.4" }),
    Array.from({ length: 3 }, (p, z) => /* @__PURE__ */ u.jsx("path", { d: `M${-6 + z * 8} -18L${1 + z * 8} 7`, stroke: "#7194a6", strokeWidth: ".65" }, z))
  ] });
}
const wp = ["Pelletheizung", "Holzvergaser", "Gasheizung", "Ölheizung", "Wärmepumpe", "Solarthermie", "Heizstab"], Mp = ["Schichtspeicher", "Warmwasserspeicher", "Pumpe", "Mischventil", "Absperrventil", "T-Stück", "Wärmetauscher", "Heizkreis", "Wärmemengenzähler"], _p = ["PV-Anlage", "Windkraftanlage", "Wasserkraftanlage", "Wechselrichter", "Batteriespeicher", "Stromnetz", "Stromzähler", "Wallbox", "Verbraucher"], Op = ["Wohnhaus", "Gruppe", "Temperatursensor", "Messwertanzeige", "Textfeld", "Statusanzeige", "Diagramm"], Cp = (c) => c.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""), ka = [
  ["heat", wp],
  ["hydraulic", Mp],
  ["electric", _p],
  ["general", Op]
].flatMap(([c, h]) => h.map((b) => ({
  id: b === "Gruppe" ? "gebaude" : Cp(b),
  label: b,
  kind: c,
  inPort: c === "heat" || c === "hydraulic" ? "thermal" : c === "electric" ? "electric" : void 0,
  outPort: c === "heat" || c === "hydraulic" ? "thermal" : c === "electric" ? "electric" : void 0
}))), lg = { version: 1, name: "Meine Energieanlage", devices: [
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
function Dp(c) {
  if (!c || typeof c != "object") throw Error("Ungültiges Objekt");
  const h = c;
  if (h.version !== 1 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.pipes) || h.devices.length > 1e3 || h.pipes.length > 3e3) throw Error("Ungültige Anlagenversion oder Struktur");
  const b = /* @__PURE__ */ new Set();
  for (const o of h.devices) {
    if (!o || typeof o.id != "string" || b.has(o.id) || !ka.some((d) => d.id === o.type) || typeof o.name != "string" || typeof o.x != "number" || typeof o.y != "number" || !Number.isFinite(o.x) || !Number.isFinite(o.y)) throw Error("Ungültiges Gerät");
    b.add(o.id);
  }
  for (const o of h.pipes) if (!o || !b.has(o.source) || !b.has(o.target) || o.source === o.target || !["thermal", "electric"].includes(o.kind) || o.lineType !== void 0 && !["supply", "return", "electric"].includes(o.lineType) || o.bendX !== void 0 && (!Number.isFinite(o.bendX) || typeof o.bendX != "number")) throw Error("Ungültige Leitung");
  return h;
}
const ho = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2);
function Up(c) {
  if (c === "wohnhaus") return [
    { id: "grid", label: "Hausstrom", medium: "electric", role: "neutral", side: "left", height: 52 },
    { id: "pv", label: "PV / Einspeisung", medium: "electric", role: "neutral", side: "top", height: 58 },
    { id: "wallbox", label: "Wallbox", medium: "electric", role: "neutral", side: "right", height: 73 },
    { id: "heat", label: "Heizkreis", medium: "thermal", role: "neutral", side: "bottom", height: 42 }
  ];
  const h = ka.find((d) => d.id === c);
  if (!h) return [];
  const b = h.kind === "electric", o = h.kind === "heat" || h.kind === "hydraulic";
  return b ? [
    { id: "electric_in", label: "Eingang", medium: "electric", role: "neutral", side: "left", height: 50 },
    { id: "electric_out", label: "Ausgang", medium: "electric", role: "neutral", side: "right", height: 50 }
  ] : o ? c === "schichtspeicher" || c === "warmwasserspeicher" ? [
    { id: "left_top", label: "Anschluss oben links", medium: "thermal", role: "supply", side: "left", height: 18 },
    { id: "left_bottom", label: "Anschluss unten links", medium: "thermal", role: "return", side: "left", height: 84 },
    { id: "right_top", label: "Anschluss oben rechts", medium: "thermal", role: "supply", side: "right", height: 18 },
    { id: "right_bottom", label: "Anschluss unten rechts", medium: "thermal", role: "return", side: "right", height: 84 }
  ] : [
    { id: "supply", label: "Vorlauf", medium: "thermal", role: "supply", side: "right", height: 25 },
    { id: "return", label: "Rücklauf", medium: "thermal", role: "return", side: "left", height: 76 }
  ] : [];
}
function ag(c, h = 120, b = 100, o) {
  const d = ka.find((N) => N.id === c);
  if (!d) throw Error("Unbekannter Komponententyp");
  const p = c === "schichtspeicher" || c === "warmwasserspeicher", z = c === "gebaude", v = c === "wohnhaus";
  return {
    id: ho(),
    type: c,
    name: o || d.label,
    x: h,
    y: b,
    width: v ? 440 : z ? 360 : p ? 118 : c === "pumpe" ? 96 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(c) ? 106 : 140,
    height: v ? 315 : z ? 290 : p ? 190 : c === "pumpe" ? 105 : ["temperatursensor", "messwertanzeige", "statusanzeige"].includes(c) ? 77 : 130,
    ports: Up(c),
    temperatures: p ? [
      { id: "top", label: "Oben", height: 8, entityId: "" },
      { id: "middle", label: "Mitte", height: 50, entityId: "" },
      { id: "bottom", label: "Unten", height: 92, entityId: "" }
    ] : [],
    houseAddons: v ? [] : void 0,
    houseImages: v ? { mode: "auto", nightFrom: 19, dayFrom: 7 } : void 0,
    volumeLiters: p ? 1e3 : void 0
  };
}
function zs(c, h, b) {
  var o;
  return (o = c.devices.find((d) => d.id === h)) == null ? void 0 : o.ports.find((d) => d.id === b);
}
function Ba(c, h) {
  const b = Math.max(0, Math.min(100, h.height)) / 100;
  return h.side === "top" ? { x: c.x + c.width * b, y: c.y } : h.side === "bottom" ? { x: c.x + c.width * b, y: c.y + c.height } : { x: c.x + (h.side === "left" ? 0 : c.width), y: c.y + c.height * b };
}
function ng(c, h) {
  return c.medium !== h.medium ? !1 : c.medium === "thermal" ? c.role === "neutral" || h.role === "neutral" ? !0 : c.role === h.role : !0;
}
function K0(c, h, b, o, d) {
  if (h === o) throw Error("Eine Leitung muss zwei unterschiedliche Objekte verbinden.");
  const p = zs(c, h, b), z = zs(c, o, d);
  if (!p || !z || !ng(p, z)) throw Error("Die Anschlusstypen passen nicht zusammen.");
  const v = c.devices.find((R) => R.id === h), N = c.devices.find((R) => R.id === o), Y = Ba(v, p), U = Ba(N, z), j = (Y.x + U.x) / 2;
  return {
    id: ho(),
    fromId: h,
    fromPort: b,
    toId: o,
    toPort: d,
    medium: p.medium,
    role: p.medium === "electric" ? "neutral" : p.role === "neutral" ? z.role : p.role,
    width: 4,
    waypoints: [{ x: j, y: Y.y }, { x: j, y: U.y }],
    sensors: []
  };
}
function Hp(c) {
  return { ...c, sensors: [...c.sensors, { id: ho(), label: "Leitungssensor", entityId: "", position: 0.5 }] };
}
function Rp(c) {
  const h = c.devices.map((d) => {
    var z;
    const p = ag(d.type, d.x, d.y, d.name);
    return p.id = d.id, p.entityId = (z = d.bindings) == null ? void 0 : z.primary, d.id === "central" && (p.volumeLiters = 1500), (d.id === "house" || d.id === "eduard") && (p.volumeLiters = 1e3), p;
  }), b = { schema: 2, name: c.name, devices: h, lines: [] }, o = (d) => h.find((p) => p.id === d);
  for (const d of c.pipes) {
    const p = o(d.source), z = o(d.target);
    if (!p || !z) continue;
    const v = d.kind === "electric" ? "electric" : "thermal", N = p.ports.find((j) => j.medium === v && j.role !== "return" && j.side === "right") || p.ports.find((j) => j.medium === v && j.role !== "return") || p.ports[0], Y = z.ports.find((j) => j.medium === v && j.role === (N == null ? void 0 : N.role) && j.side === "left") || z.ports.find((j) => j.medium === v && j.role === (N == null ? void 0 : N.role)) || z.ports.find((j) => j.medium === v) || z.ports[0];
    if (!N || !Y) continue;
    const U = {
      id: d.id,
      fromId: p.id,
      fromPort: N.id,
      toId: z.id,
      toPort: Y.id,
      medium: v,
      role: v === "electric" ? "neutral" : "supply",
      width: 4,
      waypoints: [],
      sensors: []
    };
    b.lines.push(U);
  }
  return b;
}
const co = { schema: 2, name: "Meine Anlage", devices: [], lines: [], freeLines: [] }, me = (c) => typeof c == "number" && Number.isFinite(c);
function qi(c) {
  if (!c || typeof c != "object") throw Error("Ungültige Anlagenkonfiguration");
  const h = c;
  if (h.schema !== 2 || typeof h.name != "string" || !Array.isArray(h.devices) || !Array.isArray(h.lines) || h.devices.length > 400 || h.lines.length > 1200) throw Error("Falsches Anlagenformat (Schema 2)");
  const b = /* @__PURE__ */ new Set();
  for (const d of h.devices) {
    if (!d || typeof d.id != "string" || b.has(d.id) || !ka.some((v) => v.id === d.type) || typeof d.name != "string" || !me(d.x) || !me(d.y) || !me(d.width) || !me(d.height) || d.width < 60 || d.height < 60 || d.width > 1e3 || d.height > 1e3 || !Array.isArray(d.ports) || !Array.isArray(d.temperatures) || d.ports.length > 30 || d.temperatures.length > 20) throw Error("Ungültige Komponente");
    if (b.add(d.id), d.parentId !== void 0 && typeof d.parentId != "string") throw Error("Ungültige Gebäudezuordnung");
    if (d.views !== void 0 && (!Array.isArray(d.views) || d.views.some((v) => !["overview", "electric", "heat"].includes(v)))) throw Error("Ungültige Seitenzuordnung");
    if (d.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(d.display)) throw Error("Ungültige Sensor-Darstellung");
    if (d.showStatus !== void 0 && typeof d.showStatus != "boolean") throw Error("Ungültiger Statuspunkt");
    if (d.houseImages !== void 0) {
      const v = d.houseImages;
      if (d.type !== "wohnhaus" || typeof v != "object" || v === null || v.day !== void 0 && (typeof v.day != "string" || !v.day.startsWith("data:image/") || v.day.length > 9e5) || v.night !== void 0 && (typeof v.night != "string" || !v.night.startsWith("data:image/") || v.night.length > 9e5) || v.mode !== void 0 && !["auto", "day", "night"].includes(v.mode) || v.dayFrom !== void 0 && (!Number.isInteger(v.dayFrom) || v.dayFrom < 0 || v.dayFrom > 23) || v.nightFrom !== void 0 && (!Number.isInteger(v.nightFrom) || v.nightFrom < 0 || v.nightFrom > 23))
        throw Error("Ungültige Tag-/Nachtbilder");
    }
    if (d.houseAddons !== void 0) {
      if (d.type !== "wohnhaus" || !Array.isArray(d.houseAddons) || d.houseAddons.length > 35) throw Error("Ungültige Gebäudeelemente");
      const v = /* @__PURE__ */ new Set();
      for (const N of d.houseAddons) {
        if (!N || typeof N.id != "string" || v.has(N.id) || !["pv", "wallbox", "klima", "speicher", "grid", "batterie", "sensor"].includes(N.kind) || typeof N.label != "string" || !me(N.x) || !me(N.y) || N.x < 0 || N.x > 100 || N.y < 0 || N.y > 100 || N.cols !== void 0 && (!Number.isInteger(N.cols) || N.cols < 1 || N.cols > 12) || N.rows !== void 0 && (!Number.isInteger(N.rows) || N.rows < 1 || N.rows > 8) || N.entityId !== void 0 && typeof N.entityId != "string" || N.enabled !== void 0 && typeof N.enabled != "boolean" || N.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(N.display) || N.size !== void 0 && (!me(N.size) || N.size < 0.5 || N.size > 3))
          throw Error("Ungültiges Gebäudeelement");
        v.add(N.id);
      }
    }
    const p = /* @__PURE__ */ new Set();
    for (const v of d.ports) {
      if (!v || typeof v.id != "string" || p.has(v.id) || !me(v.height) || v.height < 0 || v.height > 100 || !["left", "right", "top", "bottom"].includes(v.side) || !["thermal", "electric"].includes(v.medium) || !["supply", "return", "neutral"].includes(v.role) || typeof v.label != "string") throw Error("Ungültiger Anschluss");
      p.add(v.id);
    }
    const z = /* @__PURE__ */ new Set();
    for (const v of d.temperatures) {
      if (!v || typeof v.id != "string" || z.has(v.id) || !me(v.height) || v.height < 0 || v.height > 100 || typeof v.entityId != "string" || typeof v.label != "string" || v.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(v.display)) throw Error("Ungültiger Temperatursensor");
      z.add(v.id);
    }
  }
  if (h.freeLines !== void 0) {
    if (!Array.isArray(h.freeLines) || h.freeLines.length > 200) throw Error("Ungültige freie Leitungen");
    const d = /* @__PURE__ */ new Set();
    for (const p of h.freeLines) {
      if (!p || typeof p.id != "string" || d.has(p.id) || typeof p.name != "string" || !Array.isArray(p.points) || p.points.length < 2 || p.points.length > 40 || p.points.some((z) => !me(z == null ? void 0 : z.x) || !me(z == null ? void 0 : z.y)) || typeof p.color != "string" || !/^#[0-9a-fA-F]{6}$/.test(p.color) || !me(p.width) || p.width < 1 || p.width > 24 || p.glow !== void 0 && typeof p.glow != "boolean") throw Error("Ungültige freie Leitung");
      d.add(p.id);
    }
  }
  if (h.sidebar !== void 0) {
    const d = h.sidebar;
    if (!d || !me(d.width) || d.width < 140 || d.width > 450 || !Array.isArray(d.widgets) || d.widgets.length > 40 || d.showAuto !== void 0 && typeof d.showAuto != "boolean") throw Error("Ungültige Sidebar");
    const p = /* @__PURE__ */ new Set();
    for (const z of d.widgets) {
      if (!z || typeof z.id != "string" || p.has(z.id) || !["device", "sensor", "text", "clock"].includes(z.kind) || typeof z.title != "string" || z.title.length > 100 || z.deviceId !== void 0 && typeof z.deviceId != "string" || z.entityId !== void 0 && typeof z.entityId != "string" || z.text !== void 0 && (typeof z.text != "string" || z.text.length > 400) || z.enabled !== void 0 && typeof z.enabled != "boolean") throw Error("Ungültiger Sidebar-Block");
      p.add(z.id);
    }
  }
  for (const d of h.devices)
    if (d.parentId) {
      const p = h.devices.find((z) => z.id === d.parentId);
      if (!p || p.type !== "gebaude" || p.id === d.id) throw Error("Gebäudezuordnung fehlt oder ist ungültig");
    }
  const o = /* @__PURE__ */ new Set();
  for (const d of h.lines) {
    const p = zs(h, d == null ? void 0 : d.fromId, d == null ? void 0 : d.fromPort), z = zs(h, d == null ? void 0 : d.toId, d == null ? void 0 : d.toPort);
    if (!d || typeof d.id != "string" || o.has(d.id) || d.fromId === d.toId || !p || !z || !ng(p, z) || !["thermal", "electric"].includes(d.medium) || d.medium !== p.medium || !["supply", "return", "neutral"].includes(d.role) || !me(d.width) || d.width < 1 || d.width > 24 || !Array.isArray(d.waypoints) || d.waypoints.length > 40 || !Array.isArray(d.sensors) || d.sensors.length > 20) throw Error("Ungültige Leitung");
    o.add(d.id);
    for (const v of d.waypoints) if (!me(v == null ? void 0 : v.x) || !me(v == null ? void 0 : v.y)) throw Error("Ungültiger Wegpunkt");
    for (const v of d.sensors) if (!v || typeof v.id != "string" || !me(v.position) || v.position < 0 || v.position > 1 || typeof v.entityId != "string" || typeof v.label != "string" || v.display !== void 0 && !["value", "dot", "chart", "hidden"].includes(v.display)) throw Error("Ungültiger Leitungssensor");
  }
  return h;
}
function Lp(c, h) {
  const b = c.devices.find((Y) => Y.id === h.fromId), o = c.devices.find((Y) => Y.id === h.toId), d = b == null ? void 0 : b.ports.find((Y) => Y.id === h.fromPort), p = o == null ? void 0 : o.ports.find((Y) => Y.id === h.toPort);
  if (!b || !o || !d || !p) return [];
  const z = Ba(b, d), v = Ba(o, p);
  if (h.waypoints.length) return [z, ...h.waypoints, v];
  const N = (z.x + v.x) / 2;
  return [z, { x: N, y: z.y }, { x: N, y: v.y }, v];
}
function kp(c, h) {
  if (!c.length) return { x: 0, y: 0 };
  const b = c.slice(1).map((p, z) => Math.hypot(p.x - c[z].x, p.y - c[z].y)), o = b.reduce((p, z) => p + z, 0);
  if (o < 1e-3) return c[0];
  let d = o * Math.max(0, Math.min(1, h));
  for (let p = 0; p < b.length; p++) {
    if (d <= b[p]) {
      const z = b[p] ? d / b[p] : 0;
      return { x: c[p].x + (c[p + 1].x - c[p].x) * z, y: c[p].y + (c[p + 1].y - c[p].y) * z };
    }
    d -= b[p];
  }
  return c[c.length - 1];
}
function Gn(c, h) {
  var d;
  const b = h ? (d = c == null ? void 0 : c[h]) == null ? void 0 : d.state : void 0;
  if (!b || b === "unknown" || b === "unavailable") return null;
  const o = Number(b);
  return Number.isFinite(o) ? o : null;
}
function da(c) {
  return c < 25 ? "#367ac9" : c < 35 ? "#56a2de" : c < 45 ? "#52b7c8" : c < 55 ? "#d6c36b" : c < 65 ? "#e4aa59" : c < 75 ? "#e98652" : "#ce534b";
}
function Yi({ entityId: c, label: h, display: b = "value", hass: o, onOpen: d, insideTank: p = !1 }) {
  var Q, dt, xt;
  const [z, v] = Lt.useState([]);
  if (Lt.useEffect(() => {
    const F = o == null ? void 0 : o.callApi;
    if (b !== "chart" || !c || !F) return;
    let nt = !1;
    return (async () => {
      try {
        const jt = /* @__PURE__ */ new Date(), Zt = new Date(jt.getTime() - 6 * 36e5), Ht = "history/period/" + encodeURIComponent(Zt.toISOString()) + "?filter_entity_id=" + encodeURIComponent(c) + "&end_time=" + encodeURIComponent(jt.toISOString()) + "&minimal_response&no_attributes", At = await F("GET", Ht), it = ((At == null ? void 0 : At[0]) || []).map((st) => Number(st.state)).filter(Number.isFinite);
        nt || v(it.filter((st, kt) => kt % Math.max(1, Math.floor(it.length / 30)) === 0).slice(-32));
      } catch {
        nt || v([]);
      }
    })(), () => {
      nt = !0;
    };
  }, [b, c, o == null ? void 0 : o.callApi]), b === "hidden") return null;
  const N = (Q = o == null ? void 0 : o.states) == null ? void 0 : Q[c], Y = N && !["unknown", "unavailable"].includes(N.state) ? N.state + (((dt = N.attributes) == null ? void 0 : dt.unit_of_measurement) || "") : "–", U = Gn(o == null ? void 0 : o.states, c), j = U === null ? "#9fb5c7" : da(U), R = h || ((xt = N == null ? void 0 : N.attributes) == null ? void 0 : xt.friendly_name) || c;
  if (b === "dot") return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), d == null || d();
  }, role: d ? "button" : void 0, "aria-label": R, children: [
    /* @__PURE__ */ u.jsx("circle", { r: p ? 7 : 11, fill: "#192d3e", fillOpacity: ".76", stroke: "#b8d5e9", strokeOpacity: ".53" }),
    /* @__PURE__ */ u.jsx("circle", { r: p ? 3 : 5, fill: j })
  ] });
  if (b === "chart") {
    const F = z.length ? Math.min(...z) : 0, nt = z.length ? Math.max(...z) : 1, Nt = z.map((jt, Zt) => `${-39 + (z.length === 1 ? 0 : Zt / (z.length - 1)) * 78},${-1 - (jt - F) / (nt - F || 1) * 20}`).join(" ");
    return /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (jt) => {
      jt.stopPropagation(), d == null || d();
    }, role: d ? "button" : void 0, "aria-label": R, children: [
      /* @__PURE__ */ u.jsx("rect", { x: "-48", y: "-25", width: "96", height: "48", rx: "11", fill: "#192d3e", fillOpacity: ".78", stroke: "#b8d5e9", strokeOpacity: ".4" }),
      /* @__PURE__ */ u.jsx("path", { d: "M-39 2H39", stroke: "#517083", strokeDasharray: "2 3" }),
      Nt && /* @__PURE__ */ u.jsx("polyline", { points: Nt, fill: "none", stroke: "#8acbe8", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }),
      /* @__PURE__ */ u.jsx("text", { x: "0", y: "16", textAnchor: "middle", fill: "#f1f7fc", fontSize: "10", fontWeight: "600", children: Y })
    ] });
  }
  return p ? /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), d == null || d();
  }, role: d ? "button" : void 0, "aria-label": R, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-28", y: "-13", width: "56", height: "22", rx: "8", fill: "#1e303f", fillOpacity: ".66", stroke: "#e1ecf5", strokeOpacity: ".22" }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "2", textAnchor: "middle", fill: "#fff", fontSize: "12", fontWeight: "650", children: Y })
  ] }) : /* @__PURE__ */ u.jsxs("g", { className: "es-sensor-hit", onClick: (F) => {
    F.stopPropagation(), d == null || d();
  }, role: d ? "button" : void 0, "aria-label": R, children: [
    /* @__PURE__ */ u.jsx("rect", { x: "-43", y: "-19", width: "86", height: "38", rx: "11", fill: "#17283c", fillOpacity: ".76", stroke: "#c7daed", strokeOpacity: ".42" }),
    /* @__PURE__ */ u.jsx("path", { d: "M-32 -16H32", stroke: "#fff", strokeWidth: "1.5", strokeOpacity: ".18" }),
    /* @__PURE__ */ u.jsx("circle", { cx: "-31", cy: "-2", r: "3", fill: j }),
    /* @__PURE__ */ u.jsx("text", { x: "5", y: "-1", fontSize: "13", textAnchor: "middle", fill: "#edf6ff", fontWeight: "650", children: Y }),
    /* @__PURE__ */ u.jsx("text", { x: "0", y: "12", fontSize: "8.5", textAnchor: "middle", fill: "#a0bdd3", children: R.length > 14 ? R.slice(0, 13) + "…" : R })
  ] });
}
const Bi = 1100, Gi = 710, cl = (c, h, b) => Math.max(h, Math.min(b, c));
function Bp({ device: c, index: h, states: b, hass: o, onOpenSensor: d }) {
  const p = "es-gradient-" + h, z = c.temperatures.map((Y) => ({ height: Y.height, value: Gn(b, Y.entityId), id: Y.id, label: Y.label })).sort((Y, U) => Y.height - U.height), v = z.filter((Y) => Y.value !== null), N = c.height - 35;
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsxs("defs", { children: [
      /* @__PURE__ */ u.jsx("linearGradient", { id: p, x1: "0", x2: "0", y1: "0", y2: "1", children: v.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: "#526879" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: "#32495e" })
      ] }) : v.length === 1 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: da(v[0].value) }),
        /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: da(v[0].value) })
      ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        v[0].height > 0 && /* @__PURE__ */ u.jsx("stop", { offset: "0%", stopColor: da(v[0].value) }),
        v.map((Y) => /* @__PURE__ */ u.jsx("stop", { offset: Y.height + "%", stopColor: da(Y.value) }, Y.id)),
        v[v.length - 1].height < 100 && /* @__PURE__ */ u.jsx("stop", { offset: "100%", stopColor: da(v[v.length - 1].value) })
      ] }) }),
      /* @__PURE__ */ u.jsxs("linearGradient", { id: "es-steel-" + h, children: [
        /* @__PURE__ */ u.jsx("stop", { stopColor: "#475869" }),
        /* @__PURE__ */ u.jsx("stop", { offset: ".45", stopColor: "#a1b0bd" }),
        /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#485968" })
      ] })
    ] }),
    /* @__PURE__ */ u.jsx("rect", { x: c.width * 0.27, y: "12", width: c.width * 0.46, height: N, rx: "9", fill: "url(#es-steel-" + h + ")" }),
    /* @__PURE__ */ u.jsx("rect", { x: c.width * 0.32, y: "16", width: c.width * 0.36, height: N - 8, rx: "4", fill: "url(#" + p + ")" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: c.width * 0.5, cy: "15", rx: c.width * 0.23, ry: "7", fill: "#9fafbb" }),
    /* @__PURE__ */ u.jsx("ellipse", { cx: c.width * 0.5, cy: 12 + N, rx: c.width * 0.23, ry: "7", fill: "#425b73" }),
    z.map((Y) => {
      var U, j;
      return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${c.width * 0.5},${16 + Y.height / 100 * (N - 8)})`, children: [
        /* @__PURE__ */ u.jsx("path", { d: `M-${c.width * 0.2} 0H${c.width * 0.2}`, stroke: "#fff", strokeOpacity: ".22", strokeDasharray: "3 4" }),
        /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-4)", children: /* @__PURE__ */ u.jsx(Yi, { entityId: ((U = c.temperatures.find((R) => R.id === Y.id)) == null ? void 0 : U.entityId) || "", label: Y.label, display: ((j = c.temperatures.find((R) => R.id === Y.id)) == null ? void 0 : j.display) || "value", hass: o, insideTank: !0, onOpen: () => {
          var R;
          return d == null ? void 0 : d({ entityId: ((R = c.temperatures.find((Q) => Q.id === Y.id)) == null ? void 0 : R.entityId) || "", label: c.name + " · " + Y.label });
        } }) })
      ] }, Y.id);
    })
  ] });
}
function Gp({ device: c, states: h, index: b, hass: o, onOpenSensor: d }) {
  var N, Y, U, j, R, Q, dt;
  const p = c.type === "schichtspeicher" || c.type === "warmwasserspeicher", z = c.type === "gebaude" || c.type === "wohnhaus", v = Gn(h, c.entityId || "");
  if (z && c.type === "gebaude") return /* @__PURE__ */ u.jsx(Ss, { device: c });
  if (z && c.type === "wohnhaus") return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("svg", { x: "0", y: "0", width: c.width, height: Math.max(1, c.height - 29), viewBox: (N = c.houseImages) != null && N.day || (Y = c.houseImages) != null && Y.night ? "0 0 480 280" : "0 0 370 280", preserveAspectRatio: "xMidYMid meet", children: /* @__PURE__ */ u.jsx(Ss, { device: { ...c, width: 370, height: 280 } }) }),
    /* @__PURE__ */ u.jsx("text", { x: c.width / 2, y: c.height - 8, textAnchor: "middle", fill: "#e2ecf2", fontSize: "14", fontWeight: "650", children: c.name })
  ] });
  if (["temperatursensor", "messwertanzeige", "statusanzeige"].includes(c.type)) {
    const xt = c.entityId ? (U = h == null ? void 0 : h[c.entityId]) == null ? void 0 : U.state : void 0, F = xt && !["unknown", "unavailable"].includes(xt) ? xt : "–", nt = v === null ? F || "–" : v.toFixed(1) + "°C";
    return /* @__PURE__ */ u.jsxs("g", { children: [
      /* @__PURE__ */ u.jsx("rect", { x: "2", y: "12", width: c.width - 4, height: c.height - 21, rx: "13", fill: "#17283c", fillOpacity: ".56", stroke: "#bfd6ed", strokeOpacity: ".33" }),
      /* @__PURE__ */ u.jsx("path", { d: `M18 15 H${c.width - 18}`, stroke: "#fff", strokeWidth: "1.6", strokeOpacity: ".25" }),
      /* @__PURE__ */ u.jsx("circle", { cx: "18", cy: c.height * 0.44, r: "4", fill: v === null ? "#9db4c5" : da(v) }),
      /* @__PURE__ */ u.jsx("text", { x: c.width * 0.57, y: c.height * 0.48, textAnchor: "middle", fill: "#f2f7fc", fontWeight: "650", fontSize: "16", children: nt }),
      /* @__PURE__ */ u.jsx("text", { x: c.width / 2, y: c.height - 11, textAnchor: "middle", fill: "#9fb4c7", fontSize: "9", children: c.name.length > 18 ? c.name.slice(0, 17) + "…" : c.name })
    ] });
  }
  return /* @__PURE__ */ u.jsxs("g", { children: [
    /* @__PURE__ */ u.jsx("rect", { width: c.width, height: c.height, rx: "12", fill: "#26394a", fillOpacity: ".15", stroke: "#90a5b6", strokeOpacity: ".14" }),
    p ? /* @__PURE__ */ u.jsx(Bp, { device: c, states: h, index: b, hass: o, onOpenSensor: d }) : /* @__PURE__ */ u.jsx(
      "svg",
      {
        x: "0",
        y: "0",
        width: c.width,
        height: Math.max(1, c.height - 29),
        viewBox: "0 0 140 115",
        preserveAspectRatio: "none",
        overflow: "hidden",
        children: /* @__PURE__ */ u.jsx(Ss, { device: { ...c, width: 140, height: 130 } })
      }
    ),
    /* @__PURE__ */ u.jsx("text", { x: c.width / 2, y: c.height - 23, textAnchor: "middle", fill: "#e8f0f7", fontSize: "13", fontWeight: "600", children: c.name.length > 21 ? c.name.slice(0, 20) + "…" : c.name }),
    c.showStatus !== !1 && ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(c.type) && /* @__PURE__ */ u.jsxs("g", { transform: `translate(${c.width - 13},13)`, children: [
      /* @__PURE__ */ u.jsx("circle", { r: "8", fill: "#17283c", fillOpacity: ".75", stroke: "#d7e8f4", strokeOpacity: ".35" }),
      /* @__PURE__ */ u.jsx("circle", { r: "3.5", fill: ["on", "running", "heating"].includes(((R = (j = o == null ? void 0 : o.states) == null ? void 0 : j[c.entityId || ""]) == null ? void 0 : R.state) || "") ? "#6bc6a3" : ["off", "idle", "standby"].includes(((dt = (Q = o == null ? void 0 : o.states) == null ? void 0 : Q[c.entityId || ""]) == null ? void 0 : dt.state) || "") ? "#778b9c" : "#a8b7c3" })
    ] }),
    c.entityId && /* @__PURE__ */ u.jsx("g", { transform: `translate(${c.width / 2},${c.height - 9})`, children: /* @__PURE__ */ u.jsx(Yi, { entityId: c.entityId, label: c.name, display: c.display, hass: o, onOpen: () => d == null ? void 0 : d({ entityId: c.entityId || "", label: c.name }) }) })
  ] });
}
function ig({
  plant: c,
  states: h,
  hass: b,
  onOpenSensor: o,
  onOpenDevice: d,
  editing: p = !1,
  selectedDevice: z,
  selectedLine: v,
  onPickDevice: N,
  onPickPort: Y,
  onConnectPorts: U,
  portEditing: j = !1,
  onMovePort: R,
  onPickLine: Q,
  onPickLineSensor: dt,
  onMoveDevice: xt,
  onAssignParent: F,
  onResizeDevice: nt,
  onMoveWaypoint: Nt,
  onAddWaypoint: jt,
  onMoveHouseAddon: Zt,
  onPickHouseAddon: Ht,
  onPickFreeLine: At,
  selectedFreeLine: it,
  onMoveFreePoint: st
}) {
  const kt = Gt.useRef(null), W = Gt.useRef(null), [St, ht] = Gt.useState(null);
  function Yt(B) {
    var w;
    const H = (w = kt.current) == null ? void 0 : w.getScreenCTM();
    if (!H || !kt.current) return null;
    const C = kt.current.createSVGPoint();
    C.x = B.clientX, C.y = B.clientY;
    const g = C.matrixTransform(H.inverse());
    return { x: g.x, y: g.y };
  }
  function ze(B, H, C, g) {
    var I;
    if (!p) return;
    B.stopPropagation();
    const w = Yt(B);
    if (!w) return;
    const D = c.devices.find((ct) => ct.id === H), G = c.lines.find((ct) => ct.id === H);
    C === "device" && (N == null || N(H)), W.current = {
      type: C,
      id: H,
      index: g,
      start: w,
      origin: C === "waypoint" ? (G == null ? void 0 : G.waypoints[g || 0]) || w : { x: (D == null ? void 0 : D.x) || 0, y: (D == null ? void 0 : D.y) || 0 },
      width: D == null ? void 0 : D.width,
      height: D == null ? void 0 : D.height
    }, (I = kt.current) == null || I.setPointerCapture(B.pointerId);
  }
  function Kt(B, H, C) {
    var D, G;
    if (!p) return;
    const g = (D = H.houseAddons) == null ? void 0 : D.find((I) => I.id === C);
    if (!g) return;
    B.stopPropagation();
    const w = Yt(B);
    w && (N == null || N(H.id), Ht == null || Ht(H.id, C), W.current = { type: "addon", id: H.id, addonId: C, start: w, origin: { x: g.x, y: g.y } }, (G = kt.current) == null || G.setPointerCapture(B.pointerId));
  }
  function q(B, H, C) {
    var D, G;
    if (!p) return;
    B.stopPropagation();
    const g = Yt(B), w = (D = c.freeLines) == null ? void 0 : D.find((I) => I.id === H);
    !g || !w || (At == null || At(H), W.current = { type: "free-point", id: H, index: C, start: g, origin: w.points[C] }, (G = kt.current) == null || G.setPointerCapture(B.pointerId));
  }
  function P(B, H, C) {
    var D;
    if (!p) return;
    B.stopPropagation();
    const g = Yt(B);
    if (!g) return;
    const w = j && z === H.id;
    W.current = { type: w ? "port-adjust" : "port", id: H.id, portId: C.id, start: g, origin: g }, w || ht({ from: Ba(H, C), to: g }), (D = kt.current) == null || D.setPointerCapture(B.pointerId);
  }
  function tt(B, H) {
    const C = Yt(B);
    let g = !1;
    if (C && H.portId)
      for (const w of c.devices) {
        for (const D of w.ports) {
          const G = Ba(w, D);
          if (w.id !== H.id && Math.hypot(C.x - G.x, C.y - G.y) < 19) {
            U == null || U(H.id, H.portId, w.id, D.id), g = !0;
            break;
          }
        }
        if (g) break;
      }
    !g && H.portId && Math.hypot(((C == null ? void 0 : C.x) || 0) - H.start.x, ((C == null ? void 0 : C.y) || 0) - H.start.y) < 14 && (Y == null || Y(H.id, H.portId)), ht(null);
  }
  function zt(B) {
    const H = W.current, C = Yt(B);
    if (!H || !C) return;
    if (H.type === "port") {
      ht((D) => D ? { ...D, to: C } : null);
      return;
    }
    if (H.type === "port-adjust" && H.portId) {
      const D = c.devices.find((rt) => rt.id === H.id);
      if (!D) return;
      const G = [
        { side: "left", v: Math.abs(C.x - D.x) },
        { side: "right", v: Math.abs(C.x - (D.x + D.width)) },
        { side: "top", v: Math.abs(C.y - D.y) },
        { side: "bottom", v: Math.abs(C.y - (D.y + D.height)) }
      ];
      G.sort((rt, K) => rt.v - K.v);
      const I = G[0].side, ct = I === "left" || I === "right" ? (C.y - D.y) / D.height : (C.x - D.x) / D.width;
      R == null || R(D.id, H.portId, I, Math.round(cl(ct * 100, 0, 100)));
      return;
    }
    const g = C.x - H.start.x, w = C.y - H.start.y;
    if (H.type === "addon" && H.addonId) {
      const D = c.devices.find((G) => G.id === H.id);
      D && (Zt == null || Zt(
        D.id,
        H.addonId,
        Math.round(cl(H.origin.x + g / D.width * 100, 0, 100)),
        Math.round(cl(H.origin.y + w / Math.max(1, D.height - 29) * 100, 0, 100))
      ));
      return;
    }
    if (H.type === "free-point" && H.index !== void 0) {
      st == null || st(H.id, H.index, { x: Math.round(cl(H.origin.x + g, 0, Bi)), y: Math.round(cl(H.origin.y + w, 0, Gi)) });
      return;
    }
    H.type === "device" && (xt == null || xt(H.id, cl(H.origin.x + g, 0, Bi - 60), cl(H.origin.y + w, 0, Gi - 60))), H.type === "resize" && (nt == null || nt(H.id, cl((H.width || 120) + g, 65, 850), cl((H.height || 130) + w, 70, 650))), H.type === "waypoint" && H.index !== void 0 && (Nt == null || Nt(H.id, H.index, { x: cl(H.origin.x + g, 0, Bi), y: cl(H.origin.y + w, 0, Gi) }));
  }
  function vt(B) {
    var H, C;
    if (((H = W.current) == null ? void 0 : H.type) === "port" && tt(B, W.current), ((C = W.current) == null ? void 0 : C.type) === "device") {
      const g = c.devices.find((w) => {
        var D;
        return w.id === ((D = W.current) == null ? void 0 : D.id);
      });
      if (g && g.type !== "gebaude") {
        const w = g.x + g.width / 2, D = g.y + g.height / 2, G = [...c.devices].reverse().find((I) => I.type === "gebaude" && w > I.x + 12 && w < I.x + I.width - 12 && D > I.y + 30 && D < I.y + I.height - 12);
        F == null || F(g.id, G == null ? void 0 : G.id);
      }
    }
    W.current = null, B.currentTarget.hasPointerCapture(B.pointerId) && B.currentTarget.releasePointerCapture(B.pointerId);
  }
  return /* @__PURE__ */ u.jsxs(
    "svg",
    {
      ref: kt,
      viewBox: `0 0 ${Bi} ${Gi}`,
      className: "es-studio-svg" + (p ? " editing" : ""),
      "aria-label": "Energy Studio Anlagenübersicht",
      onPointerMove: zt,
      onPointerUp: vt,
      onPointerCancel: vt,
      children: [
        /* @__PURE__ */ u.jsxs("defs", { children: [
          /* @__PURE__ */ u.jsx("pattern", { id: "es-studio-grid", width: "25", height: "25", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ u.jsx("circle", { cx: "2", cy: "2", r: "1", fill: "#324458" }) }),
          /* @__PURE__ */ u.jsx("filter", { id: "es-flow-glow", children: /* @__PURE__ */ u.jsx("feGaussianBlur", { stdDeviation: "3" }) })
        ] }),
        p && /* @__PURE__ */ u.jsx("rect", { width: Bi, height: Gi, fill: "url(#es-studio-grid)" }),
        St && /* @__PURE__ */ u.jsx("path", { d: `M${St.from.x} ${St.from.y} L${St.to.x} ${St.to.y}`, stroke: "#eacb8a", strokeWidth: "3", strokeDasharray: "7 5", fill: "none", pointerEvents: "none" }),
        [...c.devices].sort((B, H) => (B.type === "gebaude" ? -1 : 0) - (H.type === "gebaude" ? -1 : 0)).map((B, H) => /* @__PURE__ */ u.jsxs("g", { transform: `translate(${B.x},${B.y})`, className: p ? "es-studio-object-edit" : "es-studio-object-view", onClick: (C) => {
          p || (C.stopPropagation(), d == null || d(B.id));
        }, children: [
          /* @__PURE__ */ u.jsx("rect", { x: "-3", y: "-3", width: B.width + 6, height: B.height + 6, rx: "14", fill: "none", stroke: z === B.id ? "#e9c27a" : "transparent", strokeWidth: "2" }),
          /* @__PURE__ */ u.jsx(Gp, { device: B, states: h, index: H, hass: b, onOpenSensor: p ? void 0 : o }),
          p && /* @__PURE__ */ u.jsx("rect", { x: "0", y: "0", width: B.width, height: B.type === "gebaude" ? 87 : (B.type === "wohnhaus", B.height), rx: "12", fill: "transparent", style: { cursor: "grab" }, onPointerDown: (C) => ze(C, B.id, "device") }),
          p && B.ports.map((C) => {
            const g = Ba(B, C);
            return /* @__PURE__ */ u.jsxs("g", { transform: `translate(${g.x - B.x},${g.y - B.y})`, className: "es-studio-port", style: { cursor: j && z === B.id ? "move" : "crosshair" }, onPointerDown: (w) => P(w, B, C), children: [
              /* @__PURE__ */ u.jsx("circle", { r: "11", fill: "transparent" }),
              /* @__PURE__ */ u.jsx("circle", { r: "6", fill: C.medium === "electric" ? "#e1ba72" : C.role === "return" ? "#58a1db" : "#e36c57", stroke: "#122232", strokeWidth: "2" })
            ] }, C.id);
          }),
          p && z === B.id && /* @__PURE__ */ u.jsxs("g", { style: { cursor: "nwse-resize" }, onPointerDown: (C) => ze(C, B.id, "resize"), children: [
            /* @__PURE__ */ u.jsx("rect", { x: B.width - 14, y: B.height - 14, width: "23", height: "23", rx: "4", fill: "#e4bd76", stroke: "#162636", strokeWidth: "2" }),
            /* @__PURE__ */ u.jsx("path", { d: `M${B.width - 9} ${B.height + 2}l11 -11 M${B.width - 2} ${B.height + 2}l4 -4`, stroke: "#162636", strokeWidth: "2" })
          ] })
        ] }, B.id)),
        c.lines.map((B) => {
          const H = Lp(c, B);
          if (H.length < 2) return null;
          const C = H.map((w) => `${w.x},${w.y}`).join(" "), g = B.medium === "electric" ? "#69d6fc" : B.role === "return" ? "#5aa5ff" : "#ff9b76";
          return /* @__PURE__ */ u.jsxs("g", { className: p ? "es-studio-line-edit" : "", children: [
            p && /* @__PURE__ */ u.jsx("polyline", { points: C, fill: "none", stroke: "transparent", strokeWidth: Math.max(18, B.width + 13), strokeLinejoin: "round", strokeLinecap: "round", onPointerDown: (w) => {
              w.stopPropagation(), Q == null || Q(B.id);
            }, onDoubleClick: (w) => {
              if (!jt) return;
              const D = Yt(w);
              D && jt(B.id, D);
            } }),
            /* @__PURE__ */ u.jsx("polyline", { points: C, fill: "none", stroke: g, strokeWidth: B.width * 2.7, strokeOpacity: ".40", filter: "url(#es-flow-glow)", strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            /* @__PURE__ */ u.jsx("polyline", { points: C, fill: "none", stroke: g, strokeWidth: B.width, strokeLinejoin: "round", strokeLinecap: "round", pointerEvents: "none" }),
            B.sensors.map((w) => {
              const D = kp(H, w.position);
              return Gn(h, w.entityId), /* @__PURE__ */ u.jsx("g", { transform: `translate(${D.x},${D.y})`, onPointerDown: (G) => {
                p && (G.stopPropagation(), Q == null || Q(B.id), dt == null || dt(B.id, w.id));
              }, className: p ? "es-studio-sensor-edit" : "", children: /* @__PURE__ */ u.jsx(Yi, { entityId: w.entityId, label: w.label, display: w.display, hass: b, onOpen: () => o == null ? void 0 : o({ entityId: w.entityId, label: w.label, display: w.display }) }) }, w.id);
            }),
            p && v === B.id && B.waypoints.map((w, D) => /* @__PURE__ */ u.jsx("rect", { x: w.x - 7, y: w.y - 7, width: "14", height: "14", rx: "3", fill: "#e9c27a", stroke: "#142233", strokeWidth: "2", style: { cursor: "move" }, onPointerDown: (G) => ze(G, B.id, "waypoint", D) }, D))
          ] }, B.id);
        }),
        (c.freeLines || []).map((B) => /* @__PURE__ */ u.jsxs("g", { children: [
          /* @__PURE__ */ u.jsx("polyline", { points: B.points.map((H) => H.x + "," + H.y).join(" "), stroke: B.color, strokeWidth: B.width * 3, strokeOpacity: B.glow === !1 ? 0 : 0.45, filter: "url(#es-flow-glow)", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          /* @__PURE__ */ u.jsx("polyline", { points: B.points.map((H) => H.x + "," + H.y).join(" "), stroke: B.color, strokeWidth: B.width, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", pointerEvents: "none" }),
          p && /* @__PURE__ */ u.jsx("polyline", { points: B.points.map((H) => H.x + "," + H.y).join(" "), stroke: "transparent", strokeWidth: "18", fill: "none", onPointerDown: (H) => {
            H.stopPropagation(), At == null || At(B.id);
          } }),
          p && B.points.map((H, C) => /* @__PURE__ */ u.jsx("g", { onPointerDown: (g) => q(g, B.id, C), className: "es-studio-sensor-edit", children: /* @__PURE__ */ u.jsx("circle", { cx: H.x, cy: H.y, r: it === B.id ? 9 : 6, fill: B.color, stroke: "#152336", strokeWidth: "2" }) }, C))
        ] }, B.id)),
        c.devices.filter((B) => B.type === "wohnhaus").flatMap((B) => (B.houseAddons || []).filter((H) => H.enabled !== !1 && H.kind !== "pv").map((H) => /* @__PURE__ */ u.jsxs(
          "g",
          {
            transform: `translate(${B.x + B.width * H.x / 100},${B.y + (B.height - 29) * H.y / 100})`,
            onPointerDown: (C) => Kt(C, B, H.id),
            onClick: (C) => {
              p || (C.stopPropagation(), H.entityId ? o == null || o({ entityId: H.entityId, label: H.label, display: H.display }) : d == null || d(B.id));
            },
            style: { cursor: p ? "move" : "pointer" },
            children: [
              H.kind === "sensor" ? /* @__PURE__ */ u.jsx(Yi, { entityId: H.entityId || "", label: H.label, display: H.display || "value", hass: b, onOpen: () => o == null ? void 0 : o({ entityId: H.entityId || "", label: H.label, display: H.display }) }) : /* @__PURE__ */ u.jsx("g", { transform: `scale(${H.size || 1})`, children: /* @__PURE__ */ u.jsx(Ap, { addon: H }) }),
              H.kind !== "sensor" && H.entityId && !p && /* @__PURE__ */ u.jsx("g", { transform: "translate(0,-32)", children: /* @__PURE__ */ u.jsx(Yi, { entityId: H.entityId, label: H.label, display: H.display || "dot", hass: b, onOpen: () => o == null ? void 0 : o({ entityId: H.entityId || "", label: H.label }) }) }),
              p && /* @__PURE__ */ u.jsx("circle", { r: "23", fill: "none", stroke: "#90d5d3", strokeWidth: "1.25", strokeDasharray: "4 4", opacity: ".8" })
            ]
          },
          B.id + "-" + H.id
        )))
      ]
    }
  );
}
function Yp({ plant: c, device: h, hass: b, onClose: o, onSensor: d }) {
  const p = ["schichtspeicher", "warmwasserspeicher"].includes(h.type), z = c.lines.filter((N) => N.fromId === h.id || N.toId === h.id), v = [...h.temperatures].filter((N) => Gn(b == null ? void 0 : b.states, N.entityId) !== null).sort((N, Y) => N.height - Y.height);
  return /* @__PURE__ */ u.jsxs("section", { className: "es-object-sheet", children: [
    /* @__PURE__ */ u.jsxs("header", { className: "es-object-head", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("small", { children: "ANLAGENDETAILS" }),
        /* @__PURE__ */ u.jsx("h2", { children: h.name }),
        /* @__PURE__ */ u.jsx("span", { children: h.type.replaceAll("_", " ") })
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: o, "aria-label": "Schließen", children: /* @__PURE__ */ u.jsx(eg, { size: 20 }) })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-object-scroll", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-object-preview", children: p ? /* @__PURE__ */ u.jsxs("svg", { viewBox: "0 0 170 230", role: "img", "aria-label": "Temperaturspeicher", children: [
        /* @__PURE__ */ u.jsx("defs", { children: /* @__PURE__ */ u.jsx("linearGradient", { id: "es-object-temp", x1: "0", x2: "0", y1: "0", y2: "1", children: v.length === 0 ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx("stop", { offset: "0", stopColor: "#566b7a" }),
          /* @__PURE__ */ u.jsx("stop", { offset: "1", stopColor: "#30485d" })
        ] }) : v.map((N) => /* @__PURE__ */ u.jsx("stop", { offset: N.height + "%", stopColor: da(Gn(b == null ? void 0 : b.states, N.entityId)) }, N.id)) }) }),
        /* @__PURE__ */ u.jsx("rect", { x: "44", y: "16", width: "82", height: "196", rx: "26", fill: "#758b9a", stroke: "#b3c2cd", strokeWidth: "2" }),
        /* @__PURE__ */ u.jsx("rect", { x: "51", y: "20", width: "68", height: "184", rx: "21", fill: "url(#es-object-temp)" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "17", rx: "41", ry: "12", fill: "#a2b3be" }),
        /* @__PURE__ */ u.jsx("ellipse", { cx: "85", cy: "213", rx: "41", ry: "12", fill: "#4a6376" })
      ] }) : /* @__PURE__ */ u.jsx("svg", { viewBox: "0 0 140 130", role: "img", "aria-label": h.name, children: /* @__PURE__ */ u.jsx(Ss, { device: { ...h, width: 140, height: 130 } }) }) }),
      h.type === "wohnhaus" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(Z0, { size: 16 }),
          " Gebäudeausstattung (",
          (h.houseAddons || []).length,
          ")"
        ] }),
        (h.houseAddons || []).filter((N) => N.enabled !== !1).length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine PV-Felder oder Geräte platziert." }),
        (h.houseAddons || []).filter((N) => N.enabled !== !1).map((N) => N.entityId ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => d({ entityId: N.entityId, label: h.name + " · " + N.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: js(b, N.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, N.id) : /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: N.kind === "pv" ? (N.cols || 4) * (N.rows || 2) + " Module" : "–" })
        ] }, N.id))
      ] }),
      p && h.volumeLiters !== void 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
        /* @__PURE__ */ u.jsx("span", { children: "Speichervolumen" }),
        /* @__PURE__ */ u.jsxs("strong", { children: [
          h.volumeLiters.toLocaleString("de-DE"),
          " L"
        ] })
      ] }),
      h.entityId && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => d({ entityId: h.entityId, label: h.name }), children: [
        /* @__PURE__ */ u.jsx("span", { children: "Messwert" }),
        /* @__PURE__ */ u.jsx("strong", { children: js(b, h.entityId) }),
        /* @__PURE__ */ u.jsx("span", { children: "›" })
      ] }),
      h.temperatures.length > 0 && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          /* @__PURE__ */ u.jsx(tg, { size: 16 }),
          " Temperaturen"
        ] }),
        h.temperatures.map((N) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-object-stat es-object-open", onClick: () => d({ entityId: N.entityId, label: h.name + " · " + N.label }), children: [
          /* @__PURE__ */ u.jsx("span", { children: N.label }),
          /* @__PURE__ */ u.jsx("strong", { children: js(b, N.entityId) }),
          /* @__PURE__ */ u.jsx("span", { children: "›" })
        ] }, N.id))
      ] }),
      /* @__PURE__ */ u.jsxs("h3", { children: [
        /* @__PURE__ */ u.jsx(Z0, { size: 16 }),
        " Verbindungen (",
        z.length,
        ")"
      ] }),
      z.length === 0 && /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Noch keine Verbindungen" }),
      z.map((N) => {
        const Y = c.devices.find((U) => U.id === (N.fromId === h.id ? N.toId : N.fromId));
        return /* @__PURE__ */ u.jsxs("div", { className: "es-object-stat", children: [
          /* @__PURE__ */ u.jsx("span", { children: N.medium === "electric" ? "Strom" : N.role === "return" ? "Rücklauf" : "Vorlauf" }),
          /* @__PURE__ */ u.jsx("strong", { children: (Y == null ? void 0 : Y.name) || "Verbindung" })
        ] }, N.id);
      }),
      /* @__PURE__ */ u.jsx("p", { className: "es-object-note", children: "Messwerte stammen ausschließlich aus Home Assistant. Die Ansicht steuert keine Geräte." })
    ] })
  ] });
}
const Es = (c, h) => {
  var o;
  const b = c == null ? void 0 : c[h];
  return b && !["unknown", "unavailable"].includes(b.state) ? b.state + ((o = b.attributes) != null && o.unit_of_measurement ? " " + b.attributes.unit_of_measurement : "") : "—";
}, qp = (c) => c === "wohnhaus" ? yp : ["pv_anlage", "wechselrichter"].includes(c) ? jp : c === "batteriespeicher" ? gp : ["schichtspeicher", "warmwasserspeicher"].includes(c) ? tg : fo, Vp = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
function ug({ d: c, title: h, states: b, onSelect: o }) {
  const d = qp(c.type), p = c.temperatures.find((z) => z.entityId);
  return /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => o(c.id), className: "es-flow-sidebar-item", children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(d, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      h || c.name,
      /* @__PURE__ */ u.jsx("small", { children: c.type === "wohnhaus" ? "Gebäude" : c.type.replaceAll("_", " ") })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: c.entityId ? Es(b, c.entityId) : p ? Es(b, p.entityId) : "›" })
  ] });
}
function Zp({ w: c, plant: h, states: b, onSelect: o, onSensor: d, time: p }) {
  if (c.enabled === !1) return null;
  const z = h.devices.find((v) => v.id === c.deviceId);
  return c.kind === "device" && z ? /* @__PURE__ */ u.jsx(ug, { d: z, title: c.title || z.name, states: b, onSelect: o }) : c.kind === "clock" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-time", children: [
    /* @__PURE__ */ u.jsx(P0, { size: 15 }),
    /* @__PURE__ */ u.jsx("span", { children: c.title || "Uhrzeit" }),
    /* @__PURE__ */ u.jsx("strong", { children: p })
  ] }) : c.kind === "text" ? /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-text", children: [
    /* @__PURE__ */ u.jsx("strong", { children: c.title }),
    /* @__PURE__ */ u.jsx("p", { children: c.text || "Notiz" })
  ] }) : c.kind === "sensor" ? /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-item", onClick: () => c.entityId && d({ entityId: c.entityId, label: c.title }), children: [
    /* @__PURE__ */ u.jsx("span", { className: "es-flow-sidebar-icon", children: /* @__PURE__ */ u.jsx(fo, { size: 16 }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "es-flow-sidebar-item-title", children: [
      c.title || c.entityId || "Sensor",
      /* @__PURE__ */ u.jsx("small", { children: c.entityId || "Keine Entität" })
    ] }),
    /* @__PURE__ */ u.jsx("strong", { children: Es(b, c.entityId || "") })
  ] }) : /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-empty", children: [
    c.title,
    ": Bitte Objekt auswählen."
  ] });
}
function Qp({ plant: c, states: h, onSelect: b, onSensor: o, onClose: d }) {
  var j;
  const [p, z] = Lt.useState(() => (/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" }));
  Lt.useEffect(() => {
    const R = window.setInterval(() => z((/* @__PURE__ */ new Date()).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })), 3e4);
    return () => window.clearInterval(R);
  }, []);
  const v = c.sidebar, N = c.devices.filter((R) => Vp.includes(R.type)), Y = c.devices.filter((R) => R.type === "wohnhaus"), U = (v == null ? void 0 : v.showAuto) !== !1;
  return /* @__PURE__ */ u.jsxs("aside", { className: "es-flow-sidebar", style: { width: (v == null ? void 0 : v.width) || 205 }, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-head", children: [
      /* @__PURE__ */ u.jsxs("span", { children: [
        /* @__PURE__ */ u.jsx(bp, { size: 15 }),
        " Anlage"
      ] }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: d, "aria-label": "Seitenleiste schließen", children: /* @__PURE__ */ u.jsx(mp, { size: 17 }) })
    ] }),
    /* @__PURE__ */ u.jsx("p", { className: "es-flow-sidebar-subtitle", children: "Systeme & Livewerte" }),
    U && N.length === 0 && !((j = v == null ? void 0 : v.widgets) != null && j.length) && /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-empty", children: "Füge links im Editor ein Haus oder ein Energiegerät hinzu." }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-list", children: [
      U && N.map((R) => /* @__PURE__ */ u.jsx(ug, { d: R, states: h, onSelect: b }, R.id)),
      ((v == null ? void 0 : v.widgets) || []).map((R) => /* @__PURE__ */ u.jsx(Zp, { w: R, plant: c, states: h, onSelect: b, onSensor: o, time: p }, R.id))
    ] }),
    U && Y.some((R) => (R.houseAddons || []).some((Q) => Q.enabled !== !1 && Q.kind !== "pv")) && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-sidebar-block", children: [
      /* @__PURE__ */ u.jsx("h4", { children: "Gebäude" }),
      Y.flatMap((R) => (R.houseAddons || []).filter((Q) => Q.enabled !== !1 && Q.kind !== "pv").map((Q) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-addon", onClick: () => Q.entityId ? o({ entityId: Q.entityId, label: Q.label }) : b(R.id), children: [
        /* @__PURE__ */ u.jsxs("span", { children: [
          Q.kind === "wallbox" ? "ϟ" : Q.kind === "klima" ? "❄" : Q.kind === "grid" ? "⌁" : "◉",
          " ",
          Q.label
        ] }),
        /* @__PURE__ */ u.jsx("b", { children: Q.entityId ? Es(h, Q.entityId) : "›" })
      ] }, Q.id)))
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "es-flow-sidebar-bottom", children: "ENERGY STUDIO · LIVE" })
  ] });
}
const Bn = () => {
  var c;
  return ((c = crypto.randomUUID) == null ? void 0 : c.call(crypto)) || Math.random().toString(36).slice(2);
}, no = { all: "Alle", structure: "Gebäude & Struktur", heat: "Wärmeerzeugung", hydraulic: "Heizung & Hydraulik", electric: "Strom & PV", display: "Messwerte & Anzeige" }, io = (c, h) => ["wohnhaus", "gebaude"].includes(c) ? "structure" : ["temperatursensor", "messwertanzeige", "textfeld", "statusanzeige", "diagramm"].includes(c) ? "display" : h, uo = { structure: "⌂", heat: "♨", hydraulic: "◉", electric: "ϟ", display: "◷" }, so = { pv: "PV-Modulfeld (SVG)", wallbox: "Wallbox", klima: "Klimagerät", speicher: "Pufferspeicher", grid: "Stromnetz", batterie: "Batterie", sensor: "Sensor / Messwert" }, vs = { value: "Messwert (Glas)", dot: "Statuspunkt", chart: "Mini-Diagramm", hidden: "Nur im Detailfenster" }, J0 = (c) => c === "schichtspeicher" || c === "warmwasserspeicher";
function W0({ value: c, min: h, max: b, onCommit: o }) {
  const [d, p] = Lt.useState(String(Math.round(c)));
  Lt.useEffect(() => p(String(Math.round(c))), [c]);
  const z = () => {
    const v = Number(d);
    Number.isFinite(v) ? o(Math.max(h, Math.min(b, v))) : p(String(Math.round(c)));
  };
  return /* @__PURE__ */ u.jsx(
    "input",
    {
      type: "number",
      min: h,
      max: b,
      value: d,
      onChange: (v) => p(v.target.value),
      onBlur: z,
      onKeyDown: (v) => {
        v.key === "Enter" && v.currentTarget.blur();
      }
    }
  );
}
function Xp({ plant: c, states: h, onSave: b, onClose: o, forceSave: d = !1 }) {
  var tl, qa, Va, Zi, Vn, Za, Qa, Xa, Qi, Xi, pe;
  const [p, z] = Gt.useState(() => structuredClone(c)), [v, N] = Gt.useState(null), [Y, U] = Gt.useState(null), [j, R] = Gt.useState(null), [Q, dt] = Gt.useState(!1), [xt, F] = Gt.useState(null), [nt, Nt] = Gt.useState(null), [jt, Zt] = Gt.useState("all"), [Ht, At] = Gt.useState(""), [it, st] = Gt.useState(!1), [kt, W] = Gt.useState(!1), [St, ht] = Gt.useState("Objekte und Anschlüsse auswählen. Änderungen wirken erst nach dem Speichern."), [Yt, ze] = Gt.useState(!0), [Kt, q] = Gt.useState(!0), [P, tt] = Gt.useState(!1), [zt, vt] = Gt.useState(!1), B = Gt.useMemo(() => Object.entries(h || {}).filter(([f]) => f.startsWith("sensor.") || f.startsWith("binary_sensor.") || f.startsWith("switch.") || f.startsWith("number.")).slice(0, 2e3), [h]), H = Gt.useMemo(() => ka.filter((f) => (jt === "all" || io(f.id, f.kind) === jt) && f.label.toLowerCase().includes(Ht.toLowerCase())), [jt, Ht]), C = p.devices.find((f) => f.id === v), g = p.lines.find((f) => f.id === Y), w = (p.freeLines || []).find((f) => f.id === j), D = (f) => {
    z((x) => f(x)), st(!0);
  }, G = (f) => {
    v && D((x) => ({ ...x, devices: x.devices.map((M) => M.id === v ? { ...M, ...f } : M) }));
  }, I = (f) => {
    Y && D((x) => ({ ...x, lines: x.lines.map((M) => M.id === Y ? { ...M, ...f } : M) }));
  }, ct = (f) => {
    j && D((x) => ({ ...x, freeLines: (x.freeLines || []).map((M) => M.id === j ? { ...M, ...f } : M) }));
  }, rt = (f) => D((x) => {
    var M, Z, at;
    return { ...x, sidebar: { width: ((M = x.sidebar) == null ? void 0 : M.width) || 205, widgets: ((Z = x.sidebar) == null ? void 0 : Z.widgets) || [], showAuto: ((at = x.sidebar) == null ? void 0 : at.showAuto) ?? !0, ...f } };
  }), K = (f, x) => {
    var M;
    return rt({ widgets: (((M = p.sidebar) == null ? void 0 : M.widgets) || []).map((Z) => Z.id === f ? { ...Z, ...x } : Z) });
  }, lt = async (f, x) => {
    if (!(!C || C.type !== "wohnhaus")) {
      if (!x.type.startsWith("image/")) {
        ht("Bitte ein Bild (JPEG, PNG oder WebP) auswählen.");
        return;
      }
      try {
        const M = URL.createObjectURL(x), Z = new Image();
        try {
          Z.src = M, await Z.decode();
        } finally {
          URL.revokeObjectURL(M);
        }
        const at = Math.min(1, 1600 / Math.max(Z.naturalWidth, Z.naturalHeight)), Et = document.createElement("canvas");
        Et.width = Math.round(Z.naturalWidth * at), Et.height = Math.round(Z.naturalHeight * at);
        const ae = Et.getContext("2d");
        if (!ae) throw Error("Canvas nicht verfügbar");
        ae.drawImage(Z, 0, 0, Et.width, Et.height);
        const Te = Et.toDataURL("image/jpeg", 0.84);
        if (Te.length > 9e5) throw Error("Bild ist zu groß. Bitte kleinere JPG-Datei verwenden.");
        G({ houseImages: { ...C.houseImages, [f]: Te } }), ht((f === "day" ? "Tag-" : "Nacht-") + "bild übernommen. Änderungen noch speichern.");
      } catch (M) {
        ht("Bild konnte nicht geladen werden: " + (M instanceof Error ? M.message : "Dateifehler"));
      }
    }
  }, Ee = (f, x) => {
    if (!C) return;
    const M = C.ports.map((Z) => Z.id === f ? { ...Z, ...x } : Z);
    G({ ports: M });
  }, Hl = (f, x) => {
    C && G({ temperatures: C.temperatures.map((M) => M.id === f ? { ...M, ...x } : M) });
  }, Rl = (f) => {
    const x = p.devices.length, M = p.devices.find((Et) => Et.id === v && Et.type === "gebaude"), Z = f !== "gebaude" && f !== "wohnhaus" ? M : void 0, at = ag(f, Z ? Z.x + 70 : 55 + x % 5 * 170, Z ? Z.y + 95 : 65 + Math.floor(x / 5) % 3 * 160);
    Z && (at.parentId = Z.id), D((Et) => ({ ...Et, devices: [...Et.devices, at] })), N(at.id), U(null), R(null), dt(!1), q(!0), ht("Komponente hinzugefügt. Ziehe sie an den gewünschten Platz.");
  }, Ve = (f, x) => {
    if (!nt) {
      Nt({ device: f, port: x }), ht("Verbindung begonnen: Jetzt den passenden Anschluss des Zielobjekts anklicken.");
      return;
    }
    try {
      const M = K0(p, nt.device, nt.port, f, x);
      D((Z) => ({ ...Z, lines: [...Z.lines, M] })), U(M.id), R(null), N(null), dt(!1), ht("Neue eigenständige Leitung angelegt. Dicke, Sensoren und Wegpunkte rechts bearbeiten.");
    } catch (M) {
      ht(M instanceof Error ? M.message : "Verbindung nicht möglich");
    }
    Nt(null);
  }, ee = async () => {
    W(!0);
    try {
      await b(qi(p)), st(!1), o();
    } catch (f) {
      ht("Speichern fehlgeschlagen: " + (f instanceof Error ? f.message : "Bitte erneut versuchen"));
    } finally {
      W(!1);
    }
  }, _t = () => {
    C ? (D((f) => ({ ...f, lines: f.lines.filter((x) => x.fromId !== C.id && x.toId !== C.id), devices: f.devices.filter((x) => x.id !== C.id).map((x) => x.parentId === C.id ? { ...x, parentId: void 0 } : x) })), N(null)) : g ? (D((f) => ({ ...f, lines: f.lines.filter((x) => x.id !== g.id) })), U(null)) : w && (D((f) => ({ ...f, freeLines: (f.freeLines || []).filter((x) => x.id !== w.id) })), R(null));
  }, Ze = () => {
    const f = new Blob([JSON.stringify(p, null, 2)], { type: "application/json" }), x = URL.createObjectURL(f), M = document.createElement("a");
    M.href = x, M.download = "energy-studio-anlage.json", M.click(), setTimeout(() => URL.revokeObjectURL(x), 2e3);
  }, ha = async (f) => {
    var M;
    const x = (M = f.currentTarget.files) == null ? void 0 : M[0];
    if (x) {
      try {
        const Z = qi(JSON.parse(await x.text()));
        z(Z), st(!0), N(null), U(null), Nt(null), ht("JSON importiert. Jetzt speichern, um es zu übernehmen.");
      } catch (Z) {
        ht(Z instanceof Error ? Z.message : "Ungültige JSON-Datei");
      }
      f.currentTarget.value = "";
    }
  }, Ce = (f, x) => {
    g && I({ sensors: g.sensors.map((M) => M.id === f ? { ...M, ...x } : M) });
  }, Ga = () => {
    var x;
    if (!C) return;
    const f = ((x = ka.find((M) => M.id === C.type)) == null ? void 0 : x.kind) === "electric" ? "electric" : "thermal";
    G({ ports: [...C.ports, { id: Bn(), label: "Neuer Anschluss", medium: f, role: "neutral", side: "right", height: 50 }] });
  }, Ya = (f) => {
    C && (G({ ports: C.ports.filter((x) => x.id !== f) }), D((x) => ({ ...x, lines: x.lines.filter((M) => !(M.fromId === C.id && M.fromPort === f) && !(M.toId === C.id && M.toPort === f)) })));
  }, Ll = (f, x, M, Z) => {
    try {
      const at = K0(p, f, x, M, Z);
      D((Et) => ({ ...Et, lines: [...Et.lines, at] })), U(at.id), N(null), Nt(null), q(!0), ht("Verbindung erstellt");
    } catch (at) {
      ht(at instanceof Error ? at.message : "Verbindung nicht möglich");
    }
  }, Yn = (f) => {
    U(f), R(null), N(null), dt(!1), q(!0);
  }, ga = (f) => {
    R(f), U(null), N(null), dt(!1), q(!0);
  }, qn = () => {
    const f = p.devices.find((at) => at.type === "wohnhaus"), x = f ? f.x + f.width / 2 : 380, M = f ? f.y + f.height * 0.58 : 280, Z = { id: Bn(), name: "Neon-Energieleitung", color: "#6ad9ff", width: 3, glow: !0, points: [{ x: Math.round(x - 120), y: Math.round(M) }, { x: Math.round(x + 120), y: Math.round(M) }] };
    D((at) => ({ ...at, freeLines: [...at.freeLines || [], Z] })), ga(Z.id), ht("Freie Neonleitung: Punkte im Bild ziehen oder rechts neue hinzufügen.");
  }, Vi = (f) => {
    N(f), U(null), R(null), dt(!1), q(!0);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: "studio-editor", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "studio-toolbar", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "studio-toolbar-title", children: [
        /* @__PURE__ */ u.jsx("strong", { children: "ENERGY STUDIO" }),
        /* @__PURE__ */ u.jsx("span", { children: "EDITOR" })
      ] }),
      /* @__PURE__ */ u.jsxs("span", { className: "studio-toolbar-count", children: [
        p.devices.length,
        " Objekte · ",
        p.lines.length,
        " Leitungen"
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Komponenten", onClick: () => ze((f) => !f), type: "button", children: "＋" }),
      /* @__PURE__ */ u.jsx("button", { title: "Eigenschaften", onClick: () => q((f) => !f), type: "button", children: "⚙" }),
      /* @__PURE__ */ u.jsx("button", { title: "Sidebar bearbeiten", className: Q ? "studio-active" : "", onClick: () => {
        dt(!0), N(null), U(null), R(null), q(!0);
      }, type: "button", children: "☷ Sidebar" }),
      /* @__PURE__ */ u.jsx("button", { title: "Neon-Energieleitung frei zeichnen", onClick: qn, type: "button", children: "＋ Neonleitung" }),
      /* @__PURE__ */ u.jsx("button", { title: "Anlage als JSON sichern", onClick: Ze, type: "button", children: "↓" }),
      /* @__PURE__ */ u.jsxs("label", { className: "studio-import", title: "JSON-Anlage importieren", children: [
        "↑",
        /* @__PURE__ */ u.jsx("input", { type: "file", accept: ".json,application/json", hidden: !0, onChange: (f) => {
          ha(f);
        } })
      ] }),
      /* @__PURE__ */ u.jsx("button", { title: "Neue leere Anlage", type: "button", onClick: () => {
        window.confirm("Arbeitsfläche vollständig leeren? Bestehende Objekte und Leitungen werden entfernt. Erst nach Speichern dauerhaft.") && (z({ schema: 2, name: p.name, devices: [], lines: [] }), st(!0), N(null), U(null), Nt(null), ht("Leere Anlage"));
      }, children: "Neu" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-save", type: "button", onClick: ee, disabled: !it && !d || kt, children: kt ? "Speichere …" : "Speichern" }),
      /* @__PURE__ */ u.jsx("button", { className: "studio-close", type: "button", onClick: o, children: "Schließen" })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "studio-panels", children: [
      Yt && /* @__PURE__ */ u.jsxs("aside", { className: "studio-palette", children: [
        /* @__PURE__ */ u.jsxs("h3", { children: [
          "Bauteile ",
          /* @__PURE__ */ u.jsx("span", { className: "studio-palette-count", children: H.length })
        ] }),
        /* @__PURE__ */ u.jsx("input", { className: "studio-search", placeholder: "⌕  Suchen …", value: Ht, onChange: (f) => At(f.target.value) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-category-nav", children: Object.entries(no).map(([f, x]) => /* @__PURE__ */ u.jsxs("button", { type: "button", className: jt === f ? "active" : "", onClick: () => Zt(f), children: [
          f === "all" ? "▦" : uo[f],
          " ",
          /* @__PURE__ */ u.jsx("span", { children: x })
        ] }, f)) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-catalog", children: (jt === "all" && !Ht ? Object.keys(no).filter((f) => f !== "all") : ["results"]).map((f) => /* @__PURE__ */ u.jsxs("section", { className: "studio-catalog-section", children: [
          f !== "results" && /* @__PURE__ */ u.jsxs("h4", { children: [
            uo[f],
            " ",
            no[f]
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-catalog-items", children: H.filter((x) => f === "results" || io(x.id, x.kind) === f).map((x) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => Rl(x.id), children: [
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-symbol", children: uo[io(x.id, x.kind)] }),
            /* @__PURE__ */ u.jsx("span", { children: x.label }),
            /* @__PURE__ */ u.jsx("span", { className: "studio-item-add", children: "＋" })
          ] }, x.id)) })
        ] }, f)) })
      ] }),
      /* @__PURE__ */ u.jsxs("main", { className: "studio-workspace", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "studio-work-header", children: [
          /* @__PURE__ */ u.jsx("strong", { children: p.name }),
          /* @__PURE__ */ u.jsx("span", { children: nt ? "● Zielanschluss wählen" : "Objekte · Neonleitungen · Sensoren ziehen" }),
          nt && /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            Nt(null), ht("Verbindung abgebrochen");
          }, children: "Verbindung abbrechen" })
        ] }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-canvas", children: /* @__PURE__ */ u.jsx(
          ig,
          {
            plant: p,
            states: h,
            editing: !0,
            selectedDevice: v,
            selectedLine: Y,
            selectedFreeLine: j,
            onPickFreeLine: ga,
            onMoveFreePoint: (f, x, M) => D((Z) => ({ ...Z, freeLines: (Z.freeLines || []).map((at) => at.id === f ? { ...at, points: at.points.map((Et, ae) => ae === x ? M : Et) } : at) })),
            onPickHouseAddon: (f, x) => {
              N(f), F(x), dt(!1), q(!0);
            },
            onMoveHouseAddon: (f, x, M, Z) => D((at) => ({ ...at, devices: at.devices.map((Et) => Et.id === f ? { ...Et, houseAddons: (Et.houseAddons || []).map((ae) => ae.id === x ? { ...ae, x: M, y: Z } : ae) } : Et) })),
            onPickDevice: Vi,
            onPickLine: Yn,
            onPickPort: Ve,
            onConnectPorts: Ll,
            portEditing: zt && !!v,
            onMovePort: (f, x, M, Z) => D((at) => ({ ...at, devices: at.devices.map((Et) => Et.id === f ? { ...Et, ports: Et.ports.map((ae) => ae.id === x ? { ...ae, side: M, height: Z } : ae) } : Et) })),
            onPickLineSensor: (f, x) => {
              U(f), q(!0);
            },
            onMoveDevice: (f, x, M) => D((Z) => {
              const at = Z.devices.find((Te) => Te.id === f);
              if (!at) return Z;
              const Et = x - at.x, ae = M - at.y;
              return { ...Z, devices: Z.devices.map((Te) => Te.id === f ? { ...Te, x, y: M } : at.type === "gebaude" && Te.parentId === f ? { ...Te, x: Te.x + Et, y: Te.y + ae } : Te) };
            }),
            onAssignParent: (f, x) => D((M) => ({ ...M, devices: M.devices.map((Z) => Z.id === f ? { ...Z, parentId: x } : Z) })),
            onResizeDevice: (f, x, M) => D((Z) => ({ ...Z, devices: Z.devices.map((at) => at.id === f ? { ...at, width: x, height: M } : at) })),
            onMoveWaypoint: (f, x, M) => D((Z) => ({ ...Z, lines: Z.lines.map((at) => at.id === f ? { ...at, waypoints: at.waypoints.map((Et, ae) => ae === x ? M : Et) } : at) })),
            onAddWaypoint: (f, x) => D((M) => ({ ...M, lines: M.lines.map((Z) => Z.id === f ? { ...Z, waypoints: [...Z.waypoints, x] } : Z) }))
          }
        ) }),
        /* @__PURE__ */ u.jsx("div", { className: "studio-message", children: St })
      ] }),
      Kt && /* @__PURE__ */ u.jsxs("aside", { className: "studio-inspector", children: [
        /* @__PURE__ */ u.jsx("h3", { children: Q ? "Seitenleiste" : "Eigenschaften" }),
        Q ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form studio-sidebar-editor", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Sidebar · eigene Einstellungen pro Dashboard-Karte" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite: ",
            ((tl = p.sidebar) == null ? void 0 : tl.width) || 205,
            " px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "150", max: "380", step: "5", value: ((qa = p.sidebar) == null ? void 0 : qa.width) || 205, onChange: (f) => rt({ width: Number(f.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Geräte automatisch auflisten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: ((Va = p.sidebar) == null ? void 0 : Va.showAuto) !== !1, onChange: (f) => rt({ showAuto: f.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const f = ["wohnhaus", "pv_anlage", "stromnetz", "batteriespeicher", "schichtspeicher", "warmwasserspeicher", "waermepumpe", "wallbox", "pelletheizung", "holzvergaser"];
            rt({ showAuto: !1, widgets: p.devices.filter((x) => f.includes(x.type)).map((x) => ({ id: Bn(), kind: "device", title: x.name, deviceId: x.id, enabled: !0 })) });
          }, children: "Automatische Geräte in bearbeitbare Liste übernehmen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: ["device", "sensor", "text", "clock"].map((f) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => {
            var x;
            return rt({ widgets: [...((x = p.sidebar) == null ? void 0 : x.widgets) || [], { id: Bn(), kind: f, title: f === "device" ? "Gerät" : f === "sensor" ? "Livewert" : f === "clock" ? "Uhrzeit" : "Notiz", enabled: !0 }] });
          }, children: [
            "＋ ",
            f === "device" ? "Gerät" : f === "sensor" ? "Sensor" : f === "clock" ? "Uhrzeit" : "Text"
          ] }, f)) }),
          (((Zi = p.sidebar) == null ? void 0 : Zi.widgets) || []).map((f, x) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsxs("strong", { children: [
                x + 1,
                ". ",
                f.title
              ] }),
              /* @__PURE__ */ u.jsx("button", { title: "Entfernen", type: "button", onClick: () => rt({ widgets: p.sidebar.widgets.filter((M) => M.id !== f.id) }), children: "×" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
              /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
              /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: f.enabled !== !1, onChange: (M) => K(f.id, { enabled: M.target.checked }) })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Titel",
              /* @__PURE__ */ u.jsx("input", { value: f.title, onChange: (M) => K(f.id, { title: M.target.value }) })
            ] }),
            f.kind === "device" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Objekt",
              /* @__PURE__ */ u.jsxs("select", { value: f.deviceId || "", onChange: (M) => K(f.id, { deviceId: M.target.value }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "", children: "Bitte auswählen" }),
                p.devices.map((M) => /* @__PURE__ */ u.jsx("option", { value: M.id, children: M.name }, M.id))
              ] })
            ] }),
            f.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
              "HA-Entität",
              /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: f.entityId || "", onChange: (M) => K(f.id, { entityId: M.target.value }) })
            ] }),
            f.kind === "text" && /* @__PURE__ */ u.jsxs("label", { children: [
              "Text",
              /* @__PURE__ */ u.jsx("textarea", { rows: 3, value: f.text || "", maxLength: 400, onChange: (M) => K(f.id, { text: M.target.value }) })
            ] }),
            /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: x === 0, onClick: () => {
                const M = [...p.sidebar.widgets];
                [M[x - 1], M[x]] = [M[x], M[x - 1]], rt({ widgets: M });
              }, children: "↑" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", disabled: x === p.sidebar.widgets.length - 1, onClick: () => {
                const M = [...p.sidebar.widgets];
                [M[x], M[x + 1]] = [M[x + 1], M[x]], rt({ widgets: M });
              }, children: "↓" })
            ] })
          ] }, f.id))
        ] }) : C ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: (Vn = ka.find((f) => f.id === C.type)) == null ? void 0 : Vn.label }),
          C.type !== "gebaude" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Gehört zu",
            /* @__PURE__ */ u.jsxs("select", { value: C.parentId || "", onChange: (f) => G({ parentId: f.target.value || void 0 }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "", children: "Ohne Gruppe" }),
              p.devices.filter((f) => f.type === "gebaude").map((f) => /* @__PURE__ */ u.jsx("option", { value: f.id, children: f.name }, f.id))
            ] })
          ] }),
          C.type === "gebaude" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "Gruppe / Container" }),
            /* @__PURE__ */ u.jsxs("small", { children: [
              p.devices.filter((f) => f.parentId === C.id).length,
              " zugeordnete Komponenten"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => ze(!0), children: "＋ Gerät hinzufügen" })
          ] }),
          C.type === "wohnhaus" && /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-house-settings", children: [
            /* @__PURE__ */ u.jsx("strong", { children: "⌂ Tag- und Nachtansicht" }),
            /* @__PURE__ */ u.jsx("small", { children: "Deine Hausbilder bleiben privat in der Anlagenkonfiguration und werden nicht im öffentlichen GitHub-Repository gespeichert. Für Synchronisation die HA-Integration verwenden." }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Helles Tagesbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (f) => {
                var M;
                const x = (M = f.currentTarget.files) == null ? void 0 : M[0];
                x && lt("day", x), f.currentTarget.value = "";
              } })
            ] }),
            ((Za = C.houseImages) == null ? void 0 : Za.day) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Tagesbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ houseImages: { ...C.houseImages, day: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Dunkleres Abend-/Nachtbild",
              /* @__PURE__ */ u.jsx("input", { type: "file", accept: "image/jpeg,image/png,image/webp", onChange: (f) => {
                var M;
                const x = (M = f.currentTarget.files) == null ? void 0 : M[0];
                x && lt("night", x), f.currentTarget.value = "";
              } })
            ] }),
            ((Qa = C.houseImages) == null ? void 0 : Qa.night) && /* @__PURE__ */ u.jsxs("div", { className: "studio-image-loaded", children: [
              /* @__PURE__ */ u.jsx("span", { children: "✓ Nachtbild vorhanden" }),
              /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ houseImages: { ...C.houseImages, night: void 0 } }), children: "Entfernen" })
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Umschaltung",
              /* @__PURE__ */ u.jsxs("select", { value: ((Xa = C.houseImages) == null ? void 0 : Xa.mode) || "auto", onChange: (f) => G({ houseImages: { ...C.houseImages, mode: f.target.value } }), children: [
                /* @__PURE__ */ u.jsx("option", { value: "auto", children: "Automatisch nach Uhrzeit" }),
                /* @__PURE__ */ u.jsx("option", { value: "day", children: "Immer Tagesbild (Vorschau)" }),
                /* @__PURE__ */ u.jsx("option", { value: "night", children: "Immer Nachtbild (Vorschau)" })
              ] })
            ] }),
            (((Qi = C.houseImages) == null ? void 0 : Qi.mode) || "auto") === "auto" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Tag ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((Xi = C.houseImages) == null ? void 0 : Xi.dayFrom) ?? 7, onChange: (f) => G({ houseImages: { ...C.houseImages, dayFrom: Math.min(23, Math.max(0, Number(f.target.value) || 0)) } }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Nacht ab (Uhr)",
                /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "23", value: ((pe = C.houseImages) == null ? void 0 : pe.nightFrom) ?? 19, onChange: (f) => G({ houseImages: { ...C.houseImages, nightFrom: Math.min(23, Math.max(0, Number(f.target.value) || 0)) } }) })
              ] })
            ] }),
            /* @__PURE__ */ u.jsx("strong", { children: "⌁ Technikelemente & Messpunkte" }),
            /* @__PURE__ */ u.jsx("small", { children: "PV bleibt fest im hochgeladenen Foto. Die Elemente darunter sind transparente Vektorgrafiken, direkt im Hausbild verschiebbar. Positionen im Bild mit der Maus ziehen." }),
            /* @__PURE__ */ u.jsx("small", { children: "Modulare Elemente liegen perspektivisch im Hausbild. Pro PV-Kreis eigene Sensoren möglich. Positionen gelten relativ zur Illustration." }),
            /* @__PURE__ */ u.jsx("div", { className: "studio-addon-actions", children: Object.keys(so).filter((f) => f !== "pv").map((f) => /* @__PURE__ */ u.jsxs("button", { type: "button", onClick: () => G({ houseAddons: [...C.houseAddons || [], { id: Bn(), kind: f, label: so[f] + " " + ((C.houseAddons || []).filter((x) => x.kind === f).length + 1), x: f === "sensor" ? 45 : f === "wallbox" ? 79 : f === "klima" ? 65 : f === "grid" ? 10 : 65, y: f === "sensor" ? 48 : f === "wallbox" ? 70 : f === "klima" ? 74 : f === "grid" ? 40 : 74, cols: 4, rows: 2, enabled: !0 }] }), children: [
              "＋ ",
              so[f]
            ] }, f)) }),
            (C.houseAddons || []).map((f) => /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion studio-addon", children: [
              /* @__PURE__ */ u.jsxs("summary", { children: [
                xt === f.id ? "◎ " : f.enabled === !1 ? "○ " : "● ",
                f.label
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: f.label, onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, label: x.target.value } : M) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
                /* @__PURE__ */ u.jsx("span", { children: "Anzeigen" }),
                /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: f.enabled !== !1, onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, enabled: x.target.checked } : M) }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position X (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: f.x, onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, x: Math.min(100, Math.max(0, Number(x.target.value) || 0)) } : M) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Position Y (%)",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "0", max: "100", value: f.y, onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, y: Math.min(100, Math.max(0, Number(x.target.value) || 0)) } : M) }) })
                ] })
              ] }),
              f.kind !== "sensor" && f.kind !== "pv" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Symbolgröße ",
                f.size || 1,
                "×",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: ".5", max: "3", step: ".1", value: f.size || 1, onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, size: Number(x.target.value) } : M) }) })
              ] }),
              f.kind === "sensor" && /* @__PURE__ */ u.jsxs("label", { children: [
                "Sensor-Stil",
                /* @__PURE__ */ u.jsx("select", { value: f.display || "value", onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, display: x.target.value } : M) }), children: Object.entries(vs).map(([x, M]) => /* @__PURE__ */ u.jsx("option", { value: x, children: M }, x)) })
              ] }),
              f.kind === "pv" && /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Module je Reihe",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "12", value: f.cols || 4, onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, cols: Math.min(12, Math.max(1, Number(x.target.value) || 1)) } : M) }) })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Reihen",
                  /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", max: "8", value: f.rows || 2, onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, rows: Math.min(8, Math.max(1, Number(x.target.value) || 1)) } : M) }) })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Home-Assistant-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: f.entityId || "", onChange: (x) => G({ houseAddons: C.houseAddons.map((M) => M.id === f.id ? { ...M, entityId: x.target.value } : M) }) })
              ] }),
              /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: () => G({ houseAddons: C.houseAddons.filter((x) => x.id !== f.id) }), children: "Element entfernen" })
            ] }, f.id))
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Objekt" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: C.name, onChange: (f) => G({ name: f.target.value }) })
          ] }),
          C.entityId && /* @__PURE__ */ u.jsxs("label", { children: [
            "Sensor-Darstellung",
            /* @__PURE__ */ u.jsx("select", { value: C.display || "value", onChange: (f) => G({ display: f.target.value }), children: Object.entries(vs).map(([f, x]) => /* @__PURE__ */ u.jsx("option", { value: f, children: x }, f)) })
          ] }),
          /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Breite (px)",
              /* @__PURE__ */ u.jsx(W0, { value: C.width, min: 65, max: 800, onCommit: (f) => G({ width: f }) }, C.id + "-w")
            ] }),
            /* @__PURE__ */ u.jsxs("label", { children: [
              "Höhe (px)",
              /* @__PURE__ */ u.jsx(W0, { value: C.height, min: 70, max: 650, onCommit: (f) => G({ height: f }) }, C.id + "-h")
            ] })
          ] }),
          J0(C.type) && /* @__PURE__ */ u.jsxs("label", { children: [
            "Speichervolumen (L)",
            /* @__PURE__ */ u.jsx("input", { type: "number", min: "1", value: C.volumeLiters || 0, onChange: (f) => G({ volumeLiters: Number(f.target.value) || 0 }) })
          ] }),
          ["pumpe", "mischventil", "absperrventil", "heizkreis", "pelletheizung", "holzvergaser", "waermepumpe"].includes(C.type) && /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Statuspunkt" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: C.showStatus !== !1, onChange: (f) => G({ showStatus: f.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Hauptsensor ",
            /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor...", value: C.entityId || "", onChange: (f) => G({ entityId: f.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("button", { type: "button", className: "studio-section-toggle" + (zt ? " active" : ""), onClick: () => vt((f) => !f), children: [
            "◎ Anschlüsse (",
            C.ports.length,
            ") ",
            zt ? "· Ziehen aktiv" : "⌄"
          ] }),
          zt && /* @__PURE__ */ u.jsxs("div", { className: "studio-collapsible", children: [
            C.ports.map((f) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: f.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => Ya(f.id), title: "Anschluss entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: f.label, onChange: (x) => Ee(f.id, { label: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "studio-columns", children: [
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Typ",
                  /* @__PURE__ */ u.jsxs("select", { value: f.role, disabled: f.medium === "electric", onChange: (x) => Ee(f.id, { role: x.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf" }),
                    /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Universal" })
                  ] })
                ] }),
                /* @__PURE__ */ u.jsxs("label", { children: [
                  "Seite",
                  /* @__PURE__ */ u.jsxs("select", { value: f.side, onChange: (x) => Ee(f.id, { side: x.target.value }), children: [
                    /* @__PURE__ */ u.jsx("option", { value: "left", children: "Links" }),
                    /* @__PURE__ */ u.jsx("option", { value: "right", children: "Rechts" }),
                    /* @__PURE__ */ u.jsx("option", { value: "top", children: "Oben" }),
                    /* @__PURE__ */ u.jsx("option", { value: "bottom", children: "Unten" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position ",
                f.height,
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: f.height, onChange: (x) => Ee(f.id, { height: Number(x.target.value) }) })
              ] })
            ] }, f.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: Ga, children: "＋ Anschluss" })
          ] }),
          J0(C.type) && /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "🌡 Temperaturen (",
              C.temperatures.length,
              ")"
            ] }),
            C.temperatures.map((f) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: f.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ temperatures: C.temperatures.filter((x) => x.id !== f.id) }), title: "Messpunkt entfernen", children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Name",
                /* @__PURE__ */ u.jsx("input", { value: f.label, onChange: (x) => Hl(f.id, { label: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Temperatur-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", placeholder: "sensor.speicher_oben", value: f.entityId, onChange: (x) => Hl(f.id, { entityId: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: f.display || "value", onChange: (x) => Hl(f.id, { display: x.target.value }), children: Object.entries(vs).map(([x, M]) => /* @__PURE__ */ u.jsx("option", { value: x, children: M }, x)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Messhöhe ",
                f.height,
                "% (0% oben)",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", step: "1", value: f.height, onChange: (x) => Hl(f.id, { height: Number(x.target.value) }) })
              ] })
            ] }, f.id)),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => G({ temperatures: [...C.temperatures, { id: Bn(), label: "Zusätzlicher Messpunkt", height: 50, entityId: "" }] }), children: "＋ Temperaturmesspunkt" })
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: _t, children: "✕ Löschen" })
        ] }) : w ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsx("p", { className: "studio-kind", children: "Freie Neonleitung" }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Name",
            /* @__PURE__ */ u.jsx("input", { value: w.name, onChange: (f) => ct({ name: f.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Farbe",
            /* @__PURE__ */ u.jsx("input", { type: "color", value: w.color, onChange: (f) => ct({ color: f.target.value }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Breite ",
            w.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "20", value: w.width, onChange: (f) => ct({ width: Number(f.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { className: "studio-setting-row", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Neon-Leuchten" }),
            /* @__PURE__ */ u.jsx("input", { type: "checkbox", checked: w.glow !== !1, onChange: (f) => ct({ glow: f.target.checked }) })
          ] }),
          /* @__PURE__ */ u.jsx("strong", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => ct({ points: [...w.points, { x: Math.round(w.points.at(-1).x + 40), y: Math.round(w.points.at(-1).y + 25) }] }), children: "＋ Weiteren Punkt hinzufügen" }),
          w.points.map((f, x) => /* @__PURE__ */ u.jsx("div", { className: "studio-subpanel", children: /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              "Punkt ",
              x + 1,
              " (",
              Math.round(f.x),
              " / ",
              Math.round(f.y),
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", disabled: w.points.length <= 2, onClick: () => ct({ points: w.points.filter((M, Z) => Z !== x) }), children: "×" })
          ] }) }, x)),
          /* @__PURE__ */ u.jsx("small", { children: "Punkte direkt auf der Grafik ziehen. Leitung verbindet keine HA-Entitäten automatisch." }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: _t, children: "Leitung entfernen" })
        ] }) : g ? /* @__PURE__ */ u.jsxs("div", { className: "studio-inspector-form", children: [
          /* @__PURE__ */ u.jsxs("p", { className: "studio-kind", children: [
            "Separate ",
            g.medium === "electric" ? "Stromleitung" : "Heizungsleitung"
          ] }),
          g.medium === "thermal" && /* @__PURE__ */ u.jsxs("label", { children: [
            "Leitungsart",
            /* @__PURE__ */ u.jsxs("select", { value: g.role, onChange: (f) => I({ role: f.target.value }), children: [
              /* @__PURE__ */ u.jsx("option", { value: "supply", children: "Vorlauf (rot)" }),
              /* @__PURE__ */ u.jsx("option", { value: "return", children: "Rücklauf (blau)" }),
              /* @__PURE__ */ u.jsx("option", { value: "neutral", children: "Neutral" })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs("label", { children: [
            "Dicke der Leitung: ",
            g.width,
            "px",
            /* @__PURE__ */ u.jsx("input", { type: "range", min: "1", max: "24", step: "1", value: g.width, onChange: (f) => I({ width: Number(f.target.value) }) })
          ] }),
          /* @__PURE__ */ u.jsx("h4", { children: "Leitungsführung" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => {
            const f = p.devices.find((M) => M.id === g.fromId), x = p.devices.find((M) => M.id === g.toId);
            I({ waypoints: [...g.waypoints, { x: (((f == null ? void 0 : f.x) || 0) + ((x == null ? void 0 : x.x) || 400)) / 2, y: (((f == null ? void 0 : f.y) || 0) + ((x == null ? void 0 : x.y) || 200)) / 2 }] });
          }, children: "＋ Wegpunkt" }),
          /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => I({ waypoints: [] }), children: "Wegpunkte zurücksetzen" }),
          g.waypoints.map((f, x) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel studio-subhead", children: [
            /* @__PURE__ */ u.jsxs("span", { children: [
              x + 1,
              ": ",
              Math.round(f.x),
              " / ",
              Math.round(f.y)
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => I({ waypoints: g.waypoints.filter((M, Z) => Z !== x) }), children: "×" })
          ] }, x)),
          /* @__PURE__ */ u.jsxs("details", { className: "studio-accordion", children: [
            /* @__PURE__ */ u.jsxs("summary", { children: [
              "◎ Sensoren (",
              g.sensors.length,
              ")"
            ] }),
            /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => I(Hp(g)), children: "＋ Sensor an Leitung" }),
            g.sensors.map((f) => /* @__PURE__ */ u.jsxs("div", { className: "studio-subpanel", children: [
              /* @__PURE__ */ u.jsxs("div", { className: "studio-subhead", children: [
                /* @__PURE__ */ u.jsx("strong", { children: f.label }),
                /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => I({ sensors: g.sensors.filter((x) => x.id !== f.id) }), children: "×" })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Bezeichnung",
                /* @__PURE__ */ u.jsx("input", { value: f.label, onChange: (x) => Ce(f.id, { label: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "HA-Sensor",
                /* @__PURE__ */ u.jsx("input", { list: "studio-entities", value: f.entityId, placeholder: "sensor.vorlauf", onChange: (x) => Ce(f.id, { entityId: x.target.value }) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Darstellung",
                /* @__PURE__ */ u.jsx("select", { value: f.display || "value", onChange: (x) => Ce(f.id, { display: x.target.value }), children: Object.entries(vs).map(([x, M]) => /* @__PURE__ */ u.jsx("option", { value: x, children: M }, x)) })
              ] }),
              /* @__PURE__ */ u.jsxs("label", { children: [
                "Position auf Leitung ",
                Math.round(f.position * 100),
                "%",
                /* @__PURE__ */ u.jsx("input", { type: "range", min: "0", max: "100", value: Math.round(f.position * 100), onChange: (x) => Ce(f.id, { position: Number(x.target.value) / 100 }) })
              ] })
            ] }, f.id))
          ] }),
          /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-danger", onClick: _t, children: "✕ Löschen" })
        ] }) : /* @__PURE__ */ u.jsx("p", { className: "studio-empty", children: "Wähle ein Objekt oder eine Leitung. Klicke für eine neue Verbindung erst auf einen Anschluss und danach auf einen passenden zweiten Anschluss." }),
        /* @__PURE__ */ u.jsx("datalist", { id: "studio-entities", children: B.map(([f, x]) => {
          var M;
          return /* @__PURE__ */ u.jsx("option", { value: f, label: ((M = x.attributes) == null ? void 0 : M.friendly_name) || f }, f);
        }) }),
        P && /* @__PURE__ */ u.jsxs("div", { className: "studio-legend", children: [
          /* @__PURE__ */ u.jsx("h4", { children: "Speichertemperaturen" }),
          /* @__PURE__ */ u.jsx("div", { className: "studio-legend-bar" }),
          /* @__PURE__ */ u.jsx("div", { children: "10–25 °C blau · 25–35 °C hellblau · 35–45 °C türkis · 45–55 °C gelb · 55–65 °C bernstein · 65–75 °C orange · ab 75 °C rot" })
        ] }),
        /* @__PURE__ */ u.jsx("button", { type: "button", className: "studio-muted-btn", onClick: () => tt((f) => !f), children: P ? "Legende ausblenden" : "Legende zeigen" })
      ] })
    ] })
  ] });
}
const sg = ":host{display:block;--es-bg:#101827;--es-panel:#1d2938;--es-border:#303f52;--es-text:#e7edf5;--es-muted:#9cadbe;--es-heat:#e79b67;--es-electric:#dfbf75;--es-cold:#6599ca;--es-good:#76c2a3;color:var(--es-text);font-family:Inter,Roboto,Segoe UI,sans-serif}*{box-sizing:border-box}ha-card{display:block;overflow:hidden;background:var(--es-bg);color:var(--es-text);border-radius:var(--ha-card-border-radius,12px);border:1px solid var(--es-border)}.es-wrap{container-type:inline-size}.es-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 12px}.es-brand{display:flex;align-items:center;gap:9px;font-size:13px;font-weight:800;letter-spacing:1.1px}.es-brand svg{color:var(--es-electric)}.es-status{color:var(--es-muted);font-size:11px}.es-status b{color:var(--es-good)}.es-tabs{display:flex;gap:7px;padding:0 20px 12px}.es-tab{background:transparent;color:var(--es-muted);border:1px solid var(--es-border);border-radius:7px;padding:6px 12px;font:inherit;font-size:11px;cursor:pointer}.es-tab.active{background:#304155;color:#eef6ff;border-color:#587390}.es-kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px 14px}.es-kpi{padding:10px 12px;border-radius:10px;background:var(--es-panel);border:1px solid #2a3848;min-width:0}.es-kpi-label{font-size:10px;color:var(--es-muted);margin-bottom:5px}.es-kpi-value{font-size:19px;font-weight:750;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.es-kpi-value.electric{color:var(--es-electric)}.es-kpi-value.heat{color:var(--es-heat)}.es-diagram{position:relative;margin:0 12px 12px;border-radius:12px;background:radial-gradient(circle at center,#1c2a39,#111a28 75%);border:1px solid #293849;min-width:0}.es-diagram svg{display:block;width:100%;height:auto;max-height:490px}.es-node-body{fill:#344557;stroke:#718296;stroke-width:1}.es-node-body.storage{fill:#435b72}.es-line-heat{fill:none;stroke:var(--es-heat);stroke-width:3}.es-line-electric{fill:none;stroke:var(--es-electric);stroke-width:3}.es-node-name{fill:#eaf1f8;font-size:15px;font-weight:600}.es-node-value{fill:#c5d5e5;font-size:14px}.es-hint{color:var(--es-muted);font-size:10px;padding:0 20px 15px}.es-mobile{display:none;padding:0 14px 14px}.es-mobile-row{display:flex;justify-content:space-between;gap:8px;align-items:center;border:1px solid #2e4052;background:#1a2938;padding:12px;border-radius:9px;margin-bottom:7px;font-size:12px}.es-mobile-row small{color:var(--es-muted)}.es-empty{padding:35px 20px;text-align:center;color:var(--es-muted);font-size:12px}.es-editor{padding:15px;background:#1b2735;color:#eaf2f8;font:13px Inter,Roboto,sans-serif}.es-editor label{display:block;font-size:11px;color:#a6b8ca;margin:10px 0 6px}.es-editor input,.es-editor select{width:100%;border:1px solid #53677d;background:#101c29;color:#eaf2f8;padding:9px;border-radius:7px;font:inherit}.es-editor small{display:block;margin:10px 0;color:#9badbe}@container (max-width:520px){.es-diagram{display:none}.es-mobile{display:block}.es-head{padding:13px 14px}.es-tabs{padding:0 14px 10px}.es-kpis{padding:0 14px 12px;gap:6px}.es-kpi{padding:9px}.es-kpi-value{font-size:14px}.es-brand{font-size:11px}.es-status{font-size:10px}.es-hint{padding:0 14px 12px}}.es-line-return{fill:none;stroke:var(--es-cold);stroke-width:3}.es-card-config{background:#121c29;color:#e5edf5;padding:12px;border-radius:8px;font:12px Inter,Roboto,Arial,sans-serif}.es-card-config>strong{display:block;margin:4px 0 12px;font-size:14px}.es-card-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.es-card-fields label{color:#acbdcd;font-size:11px}.es-card-fields input,.es-card-fields select{display:block;width:100%;margin-top:5px;padding:8px;background:#1d2b3a;color:#e5edf5;border:1px solid #42596f;border-radius:6px}.es-config-help,.es-config-feedback{color:#aabed0;font-size:11px;line-height:1.55}.es-config-feedback{color:#81d1ab}@media(max-width:520px){.es-card-fields{grid-template-columns:1fr}}.es-head-right{display:flex;align-items:center;gap:12px}.es-open-editor{display:flex;gap:6px;align-items:center;background:#38506a;color:#ecf4fb;border:1px solid #587694;padding:7px 11px;border-radius:7px;font:inherit;font-size:11px;cursor:pointer}.es-open-editor:hover{background:#4b6580}.es-studio-diagram{padding:10px 6px}.es-studio-diagram .es-studio-svg{width:100%;height:auto;max-height:none}.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}@container (max-width:520px){.es-open-editor{font-size:0;padding:7px}.es-open-editor svg{width:17px;height:17px}}.es-start-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:290px;margin:12px;border:1px dashed #476078;border-radius:12px;background:radial-gradient(circle,#21334755,#101b29 80%);padding:30px}.es-empty-symbol{font-size:30px;color:#dcbb75;border:1px solid #6f7590;border-radius:14px;width:62px;height:62px;display:grid;place-items:center}.es-start-empty strong{font-size:16px;color:#e5edf5}.es-start-empty span{color:#8da5bb}.es-start-empty button{font:inherit;background:#3c5168;border:1px solid #708ba4;color:#edf3f7;padding:10px 18px;border-radius:9px;cursor:pointer}.es-studio-diagram{border:0;background:transparent}.es-page-name{font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9eb5c9;padding:0 20px 12px}.es-sensor-hit{cursor:pointer;outline:none}.es-sensor-hit:hover{filter:brightness(1.16)}.es-sensor-backdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:2000;background:#030911b8;display:flex;align-items:center;justify-content:center;padding:12px;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-sensor-panel{width:min(560px,96vw);max-height:90vh;overflow:auto;background:linear-gradient(155deg,#1b2c40,#111b29);color:#eaf3fb;border:1px solid #536a7d;border-radius:20px;box-shadow:0 24px 80px #000b;padding:24px}.es-sensor-title{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}.es-sensor-title small{font-size:10px;font-weight:650;letter-spacing:1.8px;color:#90b3c9}.es-sensor-title h3{margin:5px 0 0;font-size:19px}.es-sensor-title button{border:1px solid #466077;color:#dceaf6;background:#2c4156;border-radius:9px;padding:7px;cursor:pointer}.es-sensor-primary{margin-top:19px;background:#23384b91;border:1px solid #476078;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:18px}.es-sensor-primary span{display:block;color:#aabed0;font-size:11px;margin-bottom:8px}.es-sensor-primary strong{font-size:27px;font-weight:750;color:#ecf5fc}.es-sensor-primary svg{color:#8ebcd7}.es-sensor-meta{margin:15px 0;display:grid;grid-template-columns:1fr;gap:8px}.es-sensor-meta span{display:flex;gap:8px;align-items:center;font-size:11px;color:#9bb2c6;overflow-wrap:anywhere}.es-sensor-subtitle{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:17px 0}.es-sensor-subtitle strong{display:flex;align-items:center;gap:7px}.es-sensor-subtitle button{color:#b4cbe0;background:#263a4d;border:1px solid #4a6279;border-radius:7px;padding:7px 10px;margin-left:4px;cursor:pointer;font:inherit;font-size:11px}.es-sensor-subtitle button.active{border-color:#9ccae4;color:#fff;background:#3c5a71}.es-history-chart svg{width:100%;height:auto;max-height:260px}.es-sensor-note{color:#a6bfd1;font-size:12px;line-height:1.5;padding:20px 0}.es-sensor-foot{font-size:10px;line-height:1.5;color:#8ba5b8}@container (max-width:520px){.es-page-name{padding:0 14px 10px}.es-sensor-panel{padding:16px}.es-sensor-title h3{font-size:16px}}.es-storage-state{font-size:10px;letter-spacing:0;text-transform:none;float:right}.es-storage-connected{color:#8acdaf}.es-storage-local{color:#e6bc7e}.es-storage-loading{color:#a5bacd}.es-studio-object-view{cursor:pointer}.es-object-dialog{position:fixed;inset:0 0 0 auto;margin:0;padding:0;width:min(455px,95vw);max-width:95vw;height:100dvh;max-height:100dvh;border:0;border-left:1px solid #536a7d;background:linear-gradient(145deg,#1d3043,#101b29);color:#eaf3fb;box-shadow:-20px 0 65px #000b;animation:es-drawer-enter .2s ease-out}.es-object-dialog::backdrop{background:#01061066}@keyframes es-drawer-enter{0%{transform:translate(40px);opacity:.5}to{transform:translate(0);opacity:1}}.es-object-sheet{display:flex;flex-direction:column;height:100%;font:13px Inter,Roboto,Arial,sans-serif}.es-object-head{padding:20px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid #42596f}.es-object-head small{font-size:10px;letter-spacing:1.6px;color:#90b3c9}.es-object-head h2{margin:6px 0;font-size:21px}.es-object-head span{font-size:11px;color:#99b2c7}.es-object-head button{border:1px solid #4b677e;background:#2c4156;border-radius:8px;color:#dfeefa;padding:9px;cursor:pointer}.es-object-scroll{flex:1;overflow:auto;padding:17px 20px 35px}.es-object-preview{height:220px;display:grid;place-items:center;margin-bottom:12px;background:radial-gradient(circle,#30435877,transparent 71%);border-radius:14px}.es-object-preview svg{height:205px;width:auto;max-width:100%}.es-object-scroll h3{display:flex;align-items:center;gap:8px;font-size:12px;margin:20px 0 10px}.es-object-stat{display:flex;justify-content:space-between;align-items:center;gap:9px;border-bottom:1px solid #364a5c;padding:12px 7px;font:inherit;width:100%;text-align:left}.es-object-stat span{color:#9cb5ca}.es-object-stat strong{font-size:12px;max-width:52%;text-align:right}.es-object-open{cursor:pointer;background:#243648;border:1px solid #3c5268;margin:5px 0;border-radius:8px;color:#e6f3fc}.es-object-open:hover{background:#30465a}.es-object-note{font-size:11px;color:#91acbf;line-height:1.6;margin-top:22px}.es-sensor-backdrop{justify-content:flex-end!important;padding:0!important}.es-sensor-panel{width:min(455px,96vw)!important;height:100dvh;max-height:100dvh!important;border-radius:0!important;border-left:1px solid #536a7d!important;animation:es-drawer-enter .2s ease-out}.es-studio-diagram{background:radial-gradient(ellipse at 63% 28%,#253047,#151c2d 45%,#111624);border-color:#344252}.es-studio-diagram svg{max-height:590px}.es-flow-layout{display:flex;align-items:stretch;min-height:290px;gap:0;margin:0 12px 12px;border:1px solid #293d51;border-radius:13px;overflow:hidden;background:#101a27}.es-flow-canvas{flex:1;min-width:0;display:flex;align-items:center}.es-flow-canvas .es-diagram{flex:1;margin:0;border:0;border-radius:0;background:radial-gradient(ellipse at 60% 28%,#273248,#111929 75%);min-height:290px}.es-flow-sidebar{width:205px;flex-shrink:0;background:linear-gradient(180deg,#1b2b3a,#131f2d);border-right:1px solid #33495b;padding:13px 10px 10px;display:flex;flex-direction:column;gap:7px;min-height:290px}.es-flow-sidebar-head{display:flex;justify-content:space-between;align-items:center;color:#e3eef4;font-size:12px;font-weight:700}.es-flow-sidebar-head span{display:flex;align-items:center;gap:7px}.es-flow-sidebar-head button,.es-flow-sidebar-toggle{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #385366;border-radius:7px;background:#213545;color:#e1edf4;padding:6px 8px;cursor:pointer;font:inherit;font-size:11px}.es-flow-sidebar-subtitle{margin:0 0 5px;color:#8da7b7;font-size:10px}.es-flow-sidebar-empty{font-size:10px;color:#95acbb;line-height:1.55;padding:12px 5px}.es-flow-sidebar-list{display:flex;flex-direction:column;gap:4px;max-height:340px;overflow:auto}.es-flow-sidebar-item{display:flex;gap:7px;align-items:center;min-height:48px;width:100%;border:1px solid #2b4254;border-radius:8px;background:#1a2c3b;color:#e7f1f5;text-align:left;padding:7px;cursor:pointer}.es-flow-sidebar-item:hover,.es-flow-sidebar-addon:hover{background:#284354;border-color:#528d88}.es-flow-sidebar-icon{flex:none;color:#b1d5ca;background:#253e4a;border-radius:6px;padding:5px}.es-flow-sidebar-item-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:650}.es-flow-sidebar-item-title small{display:block;color:#89a7b7;font-weight:400;font-size:9px;margin-top:3px}.es-flow-sidebar-item strong{font-size:10px;color:#f0d7a1;max-width:65px;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.es-flow-sidebar-block{border-top:1px solid #304658;margin-top:7px;padding-top:9px}.es-flow-sidebar-block h4{font-size:10px;color:#aac0ca;margin:0 0 7px;text-transform:uppercase;letter-spacing:.7px}.es-flow-sidebar-addon{border:0;background:transparent;cursor:pointer;padding:7px 3px;color:#d4e4eb;display:flex;justify-content:space-between;gap:4px;width:100%;font-size:10px;text-align:left;border-radius:5px}.es-flow-sidebar-addon b{color:#e6d6ad;font-size:10px;white-space:nowrap}.es-flow-sidebar-bottom{color:#536e80;font-size:9px;margin-top:auto;padding-top:13px;letter-spacing:1px}@container (max-width:620px){.es-flow-layout{margin:0 8px 8px;display:block}.es-flow-sidebar{width:100%;min-height:unset;max-height:220px;overflow-y:auto;border-right:0;border-bottom:1px solid #30485a}.es-flow-canvas,.es-flow-canvas .es-diagram{display:block}.es-flow-sidebar-toggle span{display:none}}:host{--es-bg:#151827;--es-panel:#1c2633;--es-border:#303f50}ha-card{background:linear-gradient(140deg,#171927,#141725 65%,#131825);border-color:#292f42}.es-flow-layout{border:none;background:transparent;gap:10px;overflow:visible;margin-top:3px}.es-flow-canvas{border:0;border-radius:12px;min-width:0;background:radial-gradient(ellipse at 48% 51%,#1b2133,#171827 58%,#131725)}.es-flow-canvas .es-diagram{background:transparent;border:0;min-height:320px}.es-flow-sidebar{border:1px solid #293749;border-radius:11px;background:linear-gradient(180deg,#1d2636,#151e2c);box-shadow:0 12px 30px #080f1854}.es-flow-sidebar-time,.es-flow-sidebar-text{border:1px solid #2b4154;border-radius:9px;background:#1a2939;padding:12px;margin:2px 0}.es-flow-sidebar-time{display:flex;align-items:center;gap:7px;color:#a6cad3;font-size:11px}.es-flow-sidebar-time strong{margin-left:auto;color:#f5e1ba;font-size:16px}.es-flow-sidebar-text strong{font-size:11px;color:#e3edf6}.es-flow-sidebar-text p{font-size:11px;color:#b1c3d0;white-space:pre-wrap;line-height:1.55;margin:5px 0 0}.es-studio-svg .es-studio-object-view{transition:filter .15s ease}.es-flow-canvas .es-studio-svg{max-height:620px}@container (max-width:620px){.es-flow-layout{overflow:hidden;gap:0}.es-flow-sidebar{width:100%!important;border-radius:9px 9px 0 0;max-height:270px}.es-flow-canvas .es-diagram{min-height:180px}}", Kp = '.es-modal-dialog{width:min(97vw,1760px);max-width:97vw;height:min(95dvh,1100px);max-height:95dvh;margin:auto;padding:0;border:1px solid #536478;border-radius:15px;box-shadow:0 40px 130px #000b;background:#141e2b;color:#e5edf5}.es-modal-dialog::backdrop{background:#030912cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.es-modal-dialog[open]{display:flex;flex-direction:column}.studio-editor{height:100%;display:flex;flex-direction:column;background:#111b28;font:12px Inter,Roboto,Arial,sans-serif}.studio-editor *{box-sizing:border-box}.studio-editor button,.studio-editor input,.studio-editor select{font:inherit}.studio-editor button,.studio-import{background:#2b3c4e;color:#dae6ef;border:1px solid #496179;border-radius:7px;padding:8px 10px;cursor:pointer}.studio-editor button:hover,.studio-import:hover{background:#3a5064}.studio-editor button:disabled{opacity:.42;cursor:default}.studio-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid #33475b;background:#192635}.studio-toolbar-title{margin-right:auto;display:flex;flex-direction:column;gap:4px;min-width:100px}.studio-toolbar-title strong{letter-spacing:1.6px;font-size:13px}.studio-toolbar-title span{font-size:10px;color:#90a5bb}.studio-toolbar-count{font-size:10px;color:#93a9bf}.studio-editor button.studio-save{background:#92723d;color:#fff;border-color:#c3a064}.studio-editor button.studio-close{border-color:#ad6363}.studio-panels{display:flex;flex:1;min-height:0}.studio-palette,.studio-inspector{background:#1b2b3b;flex-shrink:0;padding:14px;overflow-y:auto;scrollbar-color:#50687e transparent}.studio-palette{width:218px;border-right:1px solid #33475b}.studio-inspector{width:285px;border-left:1px solid #33475b}.studio-palette h3,.studio-inspector h3{margin:0 0 15px;font-size:13px}.studio-editor input,.studio-editor select{background:#121f2c;border:1px solid #405b72;color:#e3edf6;padding:8px;border-radius:6px;max-width:100%}.studio-palette input,.studio-palette select{width:100%;margin-bottom:8px}.studio-catalog{display:flex;flex-direction:column;gap:5px}.studio-catalog button{text-align:left;font-size:11px;padding:9px}.studio-palette p{font-size:10px;color:#8da5b9;line-height:1.6}.studio-workspace{display:flex;flex-direction:column;flex:1;min-width:0;background:#111b29}.studio-work-header{display:flex;align-items:center;gap:14px;padding:11px 15px;background:#1a2939;border-bottom:1px solid #304559}.studio-work-header strong{font-size:12px}.studio-work-header span{font-size:10px;color:#9eb0c1}.studio-work-header button{margin-left:auto}.studio-canvas{display:flex;align-items:center;justify-content:center;flex:1;min-height:0;min-width:0;overflow:auto;background:radial-gradient(circle,#172637,#101924)}.es-studio-svg{display:block;width:100%;height:auto;max-height:100%;min-height:0;overflow:visible}.es-studio-svg.editing{touch-action:none;-webkit-user-select:none;user-select:none}.es-studio-object-edit{cursor:grab}.es-studio-object-edit:active{cursor:grabbing}.es-studio-port{cursor:crosshair}.es-studio-line-edit,.es-studio-sensor-edit{cursor:pointer}.studio-message{padding:9px 14px;background:#1c2b3b;border-top:1px solid #34495d;font-size:11px;color:#d4be8a}.studio-inspector-form{display:flex;flex-direction:column;gap:8px}.studio-inspector-form>label,.studio-subpanel label{display:flex;flex-direction:column;gap:5px;color:#b1c2d0;font-size:11px}.studio-inspector-form input,.studio-inspector-form select{width:100%}.studio-inspector-form input[type=range]{padding:0;accent-color:#e4a36a}.studio-inspector-form h4,.studio-legend h4{font-size:12px;margin:15px 0 3px;color:#e7eef6}.studio-kind{background:#2a3c4d;padding:8px;margin:0;color:#d9e7f2;border-radius:5px}.studio-columns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.studio-subpanel{padding:9px;background:#243648;border:1px solid #3c5269;border-radius:7px;display:flex;flex-direction:column;gap:7px}.studio-subhead{display:flex;align-items:center;justify-content:space-between}.studio-subhead strong{font-size:11px}.studio-editor .studio-subhead button{font-size:15px;padding:2px 6px}.studio-editor button.studio-danger{background:#5b2c36;border-color:#8d4a56;color:#ffe1e3;margin-top:8px}.studio-empty{color:#93a7ba;line-height:1.7}.studio-legend{font-size:10px;color:#95aabe;line-height:1.5;margin:20px 0}.studio-legend-bar{height:11px;border-radius:7px;margin:8px 0;background:linear-gradient(to right,#367ac9,#56a2de,#52b7c8,#d6c36b,#e4aa59,#e98652,#ce534b)}.studio-footer{padding:8px 16px;border-top:1px solid #35495d;background:#172534;color:#91a7bb;font-size:10px}@media(max-width:1150px){.studio-palette{width:175px}.studio-inspector{width:238px}}@media(max-width:750px){.studio-palette{position:absolute;z-index:3;top:66px;bottom:40px;width:210px;box-shadow:12px 0 40px #0008}.studio-panels{position:relative}.studio-inspector{position:absolute;z-index:3;right:0;top:0;bottom:0;width:235px;box-shadow:-12px 0 40px #0008}.studio-work-header span{display:none}.studio-toolbar{padding:9px}.studio-toolbar-count{display:none}}.studio-toolbar{padding:9px 14px;gap:6px}.studio-toolbar button,.studio-import{min-width:36px;min-height:34px;text-align:center;padding:7px 10px}.studio-toolbar-title,.studio-toolbar-count{margin-right:auto}.studio-palette h3,.studio-inspector h3{font-size:12px;letter-spacing:.3px}.studio-palette{width:205px}.studio-inspector{width:272px}.studio-catalog{gap:4px}.studio-catalog button{background:#283849aa;border:1px solid #3c526544;padding:9px 10px;border-radius:7px}.studio-inspector-form h4{margin:11px 0 2px}.studio-section-toggle{width:100%;text-align:left;background:#2c4056!important;border-color:#58758b!important}.studio-section-toggle.active{border-color:#d4ad72!important;color:#eac48b!important}.studio-collapsible{display:flex;flex-direction:column;gap:9px}.studio-subpanel{padding:8px;gap:6px;background:#213244}.studio-work-header{padding:9px 13px}.studio-message{padding:7px 12px;min-height:27px}.es-studio-svg{max-height:100%;object-fit:contain}.studio-view-picker{padding:10px;border:1px solid #3e566b;background:#223447;border-radius:8px;display:grid;grid-template-columns:1fr;gap:9px}.studio-view-picker>strong{font-size:11px;color:#b9cddd}.studio-view-picker label{display:flex;align-items:center;gap:10px;cursor:pointer;color:#d5e4ef;font-size:12px}.studio-view-picker input[type=checkbox]{width:15px;height:15px;accent-color:#9cbdde}.studio-setting-row{display:flex!important;align-items:center;justify-content:space-between;gap:12px;padding:10px;background:#243648;border:1px solid #3c5269;border-radius:8px}.studio-setting-row input[type=checkbox]{width:19px;height:19px;accent-color:#7cadcf}.studio-inspector h4{font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#91aac0}.studio-inspector-form{gap:10px}.studio-accordion{border:1px solid #40596e;background:#203246;border-radius:9px;padding:8px;display:flex;flex-direction:column;gap:8px}.studio-accordion>summary{cursor:pointer;list-style:none;padding:7px 4px;font-weight:650;color:#d4e5f1}.studio-accordion>summary::-webkit-details-marker{display:none}.studio-accordion>summary:after{content:"⌄";float:right;color:#9eb6c8}.studio-accordion[open]>summary:after{content:"⌃"}.studio-accordion>button{margin:5px 0}.studio-palette{width:254px;background:#141f2b;border-right-color:#283c50}.studio-palette h3{display:flex;align-items:center;justify-content:space-between;font-size:15px;letter-spacing:.1px}.studio-palette-count{font-size:10px;font-weight:500;color:#91a9b8;background:#24394a;border:1px solid #3e586c;border-radius:20px;padding:3px 8px}.studio-palette .studio-search{height:39px;border-radius:10px;background:#101b27;margin-bottom:12px}.studio-category-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:17px}.studio-category-nav button{min-width:0;padding:9px 5px;text-align:left;font-size:10px;border-radius:9px;border-color:#294154;background:#172634;color:#9eb4c6;display:flex;align-items:center;gap:6px}.studio-category-nav button span{overflow:hidden;text-overflow:ellipsis}.studio-category-nav button.active{background:#234252;color:#b9f4dc;border-color:#4b9b8c}.studio-catalog{gap:16px}.studio-catalog-section h4{color:#8eacbb;letter-spacing:.6px;text-transform:uppercase;font-size:10px;margin:0 0 7px;font-weight:700}.studio-catalog-items{display:grid;grid-template-columns:1fr;gap:5px}.studio-catalog-items button{width:100%;display:flex;align-items:center;gap:9px;padding:9px 8px;border-color:#2b4051;border-radius:9px;background:#192a39;color:#e3edf2}.studio-catalog-items button:hover{border-color:#6baca5;background:#244052}.studio-item-symbol{flex:none;color:#b2d8d0;font-size:17px;width:23px;text-align:center}.studio-item-add{margin-left:auto;color:#8ab3aa;font-size:14px}.studio-house-settings{gap:12px;background:#182d38}.studio-house-settings>small{font-size:10px;color:#a8c5c6;line-height:1.55}.studio-addon-actions{display:grid;grid-template-columns:1fr 1fr;gap:5px}.studio-addon-actions button{font-size:10px;padding:9px 5px;background:#234152}.studio-addon{background:#152a38;border-radius:9px;padding:10px}.studio-addon>label,.studio-addon>.studio-columns{display:flex;margin-top:8px}.studio-addon>.studio-columns{gap:6px}.studio-editor{background:#121928}.studio-toolbar{background:#192534}.studio-editor button.studio-active{color:#c8f2e7;border-color:#528d82;background:#24453f}.studio-editor input[type=file]{font-size:10px;min-width:0;padding:7px;background:#172b38;cursor:pointer}.studio-editor input[type=color]{height:38px;cursor:pointer;padding:3px;background:#162737}.studio-editor textarea{min-width:0;width:100%;background:#121f2c;color:#e3edf6;border:1px solid #405b72;border-radius:6px;padding:8px;resize:vertical;font:inherit}.studio-image-loaded{display:flex;gap:6px;align-items:center;justify-content:space-between;font-size:10px;color:#9be0c3}.studio-image-loaded button{font-size:10px;padding:6px}.studio-house-settings{background:#172a38;border-color:#34546a}.studio-sidebar-editor .studio-subpanel{background:#1b2f3e;border:1px solid #395366}.studio-sidebar-editor .studio-subhead{justify-content:space-between}.studio-house-settings>strong{font-size:12px}.studio-house-settings>small{font-size:10px;line-height:1.6}.es-studio-svg.editing{background:radial-gradient(ellipse at center,#1d2333,#141826 75%)}.studio-canvas{background:radial-gradient(ellipse at center,#1c2030,#111522)}';
function ro(c) {
  return "energy-studio-project-v2:" + (c.project_id || "main");
}
function Jp(c) {
  try {
    if (c.plant) {
      const h = Dp(c.plant);
      return h.devices.length === 7 && h.pipes.length === 5 && h.devices.every((o) => {
        var p;
        const d = lg.devices.find((z) => z.id === o.id);
        return d && d.type === o.type && d.name === o.name && d.x === o.x && d.y === o.y && !((p = o.bindings) != null && p.primary);
      }) ? structuredClone(co) : Rp(h);
    }
  } catch {
  }
  return structuredClone(co);
}
function I0(c) {
  try {
    const h = localStorage.getItem(ro(c));
    if (h) {
      const b = qi(JSON.parse(h));
      return b.devices.length === 7 && b.lines.length === 5 && b.devices.every((d) => {
        const p = lg.devices.find((z) => z.id === d.id);
        return p && p.name === d.name && p.x === d.x && p.y === d.y && !d.entityId && !d.parentId && d.temperatures.every((z) => !z.entityId);
      }) ? structuredClone(co) : b;
    }
  } catch (h) {
    console.warn("Energy Studio: gespeicherter Browserentwurf konnte nicht gelesen werden", h);
  }
  return Jp(c);
}
function $0(c, h) {
  var o, d;
  if (!h) return "–";
  const b = (o = c == null ? void 0 : c.states) == null ? void 0 : o[h];
  return !b || ["unknown", "unavailable"].includes(b.state) ? "–" : b.state + ((d = b.attributes) != null && d.unit_of_measurement ? " " + b.attributes.unit_of_measurement : "");
}
function Wp({ config: c, hass: h }) {
  var kt;
  const [b, o] = Lt.useState(null), [d, p] = Lt.useState(null), z = Lt.useRef(null), [v, N] = Lt.useState(() => I0(c)), [Y, U] = Lt.useState(!1), [j, R] = Lt.useState(!0), [Q, dt] = Lt.useState(""), [xt, F] = Lt.useState("loading"), [nt, Nt] = Lt.useState(!1), jt = Lt.useRef(0), Zt = Lt.useRef(null), Ht = c.project_id || "main";
  Lt.useEffect(() => {
    let W = !0;
    const St = I0(c);
    N(St), F("loading"), Nt(!1), jt.current = 0;
    const ht = h == null ? void 0 : h.callWS;
    if (!ht) {
      F("local");
      return;
    }
    return ht({ type: "energy_studio/get_plant", project_id: Ht }).then((Yt) => {
      W && (jt.current = Yt.revision, Yt.plant && N(qi(Yt.plant)), Nt(!Yt.plant && St.devices.length > 0), F("connected"), !Yt.plant && St.devices.length > 0 ? dt("Lokaler Entwurf erkannt. Über Bearbeiten → Speichern in Home Assistant übernehmen.") : dt(""));
    }).catch(() => {
      W && (F("local"), dt("Home-Assistant-Speicherung nicht aktiv. Änderungen werden nur im Browser gesichert."));
    }), () => {
      W = !1;
    };
  }, [Ht, h == null ? void 0 : h.callWS]), Lt.useEffect(() => {
    const W = Zt.current;
    W && (Y && !W.open && W.showModal(), !Y && W.open && W.close());
  }, [Y]), Lt.useEffect(() => {
    const W = z.current;
    W && (d && !W.open && W.showModal(), !d && W.open && W.close());
  }, [d]);
  const At = v, it = async (W) => {
    const St = qi(W), ht = h == null ? void 0 : h.callWS;
    if (ht && xt === "connected") {
      const Yt = await ht({
        type: "energy_studio/save_plant",
        project_id: Ht,
        plant: St,
        revision: jt.current
      });
      jt.current = Yt.revision, N(St), Nt(!1);
      try {
        localStorage.setItem(ro(c), JSON.stringify(St));
      } catch {
      }
      dt("In Home Assistant gespeichert · auf anderen Geräten verfügbar.");
      return;
    }
    localStorage.setItem(ro(c), JSON.stringify(St)), N(St), dt("Nur lokal gespeichert. Für Gerätesynchronisation Energy-Studio-Integration in HA installieren.");
  }, st = ((kt = h == null ? void 0 : h.user) == null ? void 0 : kt.is_admin) !== !1;
  return Lt.createElement("ha-card", null, /* @__PURE__ */ u.jsxs("div", { className: "es-wrap", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "es-head", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "es-brand", children: [
        /* @__PURE__ */ u.jsx(fo, { size: 19 }),
        c.title || "ENERGY STUDIO"
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "es-head-right", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "es-status", children: [
          /* @__PURE__ */ u.jsx("b", { children: "●" }),
          " ",
          h ? "Home Assistant" : "Vorschau"
        ] }),
        v.devices.length > 0 && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-flow-sidebar-toggle", onClick: () => R((W) => !W), title: j ? "Seitenleiste schließen" : "Seitenleiste öffnen", children: [
          /* @__PURE__ */ u.jsx(xp, { size: 15 }),
          /* @__PURE__ */ u.jsx("span", { children: "Übersicht" })
        ] }),
        st && /* @__PURE__ */ u.jsxs("button", { type: "button", className: "es-open-editor", onClick: () => U(!0), children: [
          /* @__PURE__ */ u.jsx(vp, { size: 14 }),
          " Bearbeiten"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "es-page-name", children: [
      "Anlagenübersicht ",
      /* @__PURE__ */ u.jsx("span", { className: "es-storage-state es-storage-" + xt, children: xt === "connected" ? "● HA verbunden" : xt === "loading" ? "● Verbinde …" : "● Nur lokal" })
    ] }),
    v.devices.length === 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-empty es-start-empty", children: [
      /* @__PURE__ */ u.jsx("div", { className: "es-empty-symbol", children: "＋" }),
      /* @__PURE__ */ u.jsx("strong", { children: "Deine Anlage beginnt hier" }),
      /* @__PURE__ */ u.jsx("span", { children: "Füge Gebäude, Speicher oder Erzeuger hinzu." }),
      /* @__PURE__ */ u.jsx("button", { type: "button", onClick: () => U(!0), children: "Anlage erstellen" })
    ] }),
    v.devices.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "es-flow-layout", children: [
      j && /* @__PURE__ */ u.jsx(Qp, { plant: v, states: h == null ? void 0 : h.states, onSelect: p, onSensor: o, onClose: () => R(!1) }),
      /* @__PURE__ */ u.jsx("div", { className: "es-flow-canvas", children: /* @__PURE__ */ u.jsx("div", { className: "es-diagram es-studio-diagram", children: /* @__PURE__ */ u.jsx(ig, { plant: At, states: h == null ? void 0 : h.states, hass: h, onOpenSensor: o, onOpenDevice: p }) }) })
    ] }),
    v.devices.length > 0 && /* @__PURE__ */ u.jsx("div", { className: "es-mobile", children: v.devices.map((W) => /* @__PURE__ */ u.jsxs("div", { className: "es-mobile-row", children: [
      /* @__PURE__ */ u.jsx("span", { children: W.name }),
      /* @__PURE__ */ u.jsx("small", { children: W.entityId ? $0(h, W.entityId) : W.temperatures.find((St) => St.entityId) ? $0(h, W.temperatures.find((St) => St.entityId).entityId) : "–" })
    ] }, W.id)) }),
    Q && /* @__PURE__ */ u.jsx("div", { className: "es-hint", children: Q }),
    /* @__PURE__ */ u.jsx("dialog", { ref: z, className: "es-object-dialog", onClose: () => p(null), onClick: (W) => {
      W.target === W.currentTarget && p(null);
    }, children: d && v.devices.find((W) => W.id === d) && /* @__PURE__ */ u.jsx(
      Yp,
      {
        plant: v,
        device: v.devices.find((W) => W.id === d),
        hass: h,
        onClose: () => p(null),
        onSensor: (W) => {
          p(null), o(W);
        }
      }
    ) }),
    b && /* @__PURE__ */ u.jsx(Ep, { sensor: b, hass: h, onClose: () => o(null) }),
    /* @__PURE__ */ u.jsx("dialog", { ref: Zt, className: "es-modal-dialog", onClose: () => U(!1), children: Y && /* @__PURE__ */ u.jsx(Xp, { plant: v, states: h == null ? void 0 : h.states, forceSave: nt, onSave: it, onClose: () => U(!1) }, Ht) })
  ] }));
}
class Ip extends HTMLElement {
  constructor() {
    super();
    Ln(this, "root");
    Ln(this, "config", { type: "custom:energy-studio-card", view: "overview" });
    Ln(this, "homeAssistant");
    Ln(this, "container");
    const b = this.attachShadow({ mode: "open" }), o = document.createElement("style");
    o.textContent = sg + `
` + Kp, b.append(o), this.container = document.createElement("div"), b.append(this.container), this.root = rp.createRoot(this.container);
  }
  setConfig(b) {
    if (!b || b.type !== "custom:energy-studio-card") throw Error("Energy Studio: ungültiger Kartentyp");
    this.config = { ...b }, this.render();
  }
  set hass(b) {
    this.homeAssistant = b, this.render();
  }
  render() {
    this.root.render(/* @__PURE__ */ u.jsx(Wp, { config: this.config, hass: this.homeAssistant }));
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
class $p extends HTMLElement {
  constructor() {
    super(...arguments);
    Ln(this, "config", { type: "custom:energy-studio-card", view: "overview" });
  }
  setConfig(b) {
    this.config = { ...b }, this.render();
  }
  connectedCallback() {
    this.render();
  }
  update(b) {
    this.config = { ...this.config, ...b }, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
  }
  render() {
    this.replaceChildren();
    const b = document.createElement("style");
    b.textContent = sg, this.append(b);
    const o = document.createElement("div");
    o.className = "es-editor";
    const d = document.createElement("strong");
    d.textContent = "Energy Studio – Kartenoptionen", o.append(d);
    const p = (v, N, Y, U) => {
      const j = document.createElement("label");
      j.textContent = v, o.append(j);
      const R = document.createElement("input");
      R.value = N, R.addEventListener("change", () => U(R.value)), o.append(R);
    };
    p("Titel", this.config.title || "Energy Studio", void 0, (v) => this.update({ title: v })), p("Anlagen-ID (für jede Karte verschieden)", this.config.project_id || "main", void 0, (v) => this.update({ project_id: v }));
    const z = document.createElement("small");
    z.textContent = "Der Editor öffnet sich direkt in der Karte. Mit installierter Energy-Studio-HA-Integration werden Änderungen zentral in Home Assistant gespeichert.", o.append(z), this.append(o);
  }
}
customElements.get("energy-studio-card") || customElements.define("energy-studio-card", Ip);
customElements.get("energy-studio-card-editor") || customElements.define("energy-studio-card-editor", $p);
window.customCards = window.customCards || [];
window.customCards.some((c) => c.type === "energy-studio-card") || window.customCards.push({ type: "energy-studio-card", name: "Energy Studio", description: "Modulare Energie- und Wärmeübersicht", preview: !0 });
console.info("ENERGY STUDIO · Lovelace Card + Anlageneditor v0.9");
