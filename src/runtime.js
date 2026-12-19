// Recovered JavaScript entry point. See docs/DEVELOPMENT.md.

"use strict";
var JM = Object.create;
var hd = Object.defineProperty;
var QM = Object.getOwnPropertyDescriptor;
var YM = Object.getOwnPropertyNames;
var ZM = Object.getPrototypeOf,
  eN = Object.prototype.hasOwnProperty;
var ye = (t, e) => () => (e || t((e = { exports: {} }).exports, e), e.exports),
  tN = (t, e) => {
    for (var n in e) hd(t, n, { get: e[n], enumerable: !0 });
  },
  S0 = (t, e, n, r) => {
    if ((e && typeof e == "object") || typeof e == "function")
      for (let o of YM(e))
        !eN.call(t, o) &&
          o !== n &&
          hd(t, o, {
            get: () => e[o],
            enumerable: !(r = QM(e, o)) || r.enumerable,
          });
    return t;
  };
var se = (t, e, n) => (
    (n = t != null ? JM(ZM(t)) : {}),
    S0(
      e || !t || !t.__esModule
        ? hd(n, "default", { value: t, enumerable: !0 })
        : n,
      t,
    )
  ),
  nN = (t) => S0(hd({}, "__esModule", { value: !0 }), t);
var P0 = ye((Me) => {
  "use strict";
  var Bl = Symbol.for("react.element"),
    rN = Symbol.for("react.portal"),
    oN = Symbol.for("react.fragment"),
    aN = Symbol.for("react.strict_mode"),
    iN = Symbol.for("react.profiler"),
    sN = Symbol.for("react.provider"),
    lN = Symbol.for("react.context"),
    cN = Symbol.for("react.forward_ref"),
    uN = Symbol.for("react.suspense"),
    dN = Symbol.for("react.memo"),
    fN = Symbol.for("react.lazy"),
    w0 = Symbol.iterator;
  function pN(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (w0 && t[w0]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var E0 = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    L0 = Object.assign,
    T0 = {};
  function ns(t, e, n) {
    ((this.props = t),
      (this.context = e),
      (this.refs = T0),
      (this.updater = n || E0));
  }
  ns.prototype.isReactComponent = {};
  ns.prototype.setState = function (t, e) {
    if (typeof t != "object" && typeof t != "function" && t != null)
      throw Error(
        "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
      );
    this.updater.enqueueSetState(this, t, e, "setState");
  };
  ns.prototype.forceUpdate = function (t) {
    this.updater.enqueueForceUpdate(this, t, "forceUpdate");
  };
  function A0() {}
  A0.prototype = ns.prototype;
  function lm(t, e, n) {
    ((this.props = t),
      (this.context = e),
      (this.refs = T0),
      (this.updater = n || E0));
  }
  var cm = (lm.prototype = new A0());
  cm.constructor = lm;
  L0(cm, ns.prototype);
  cm.isPureReactComponent = !0;
  var C0 = Array.isArray,
    M0 = Object.prototype.hasOwnProperty,
    um = { current: null },
    N0 = { key: !0, ref: !0, __self: !0, __source: !0 };
  function R0(t, e, n) {
    var r,
      o = {},
      a = null,
      i = null;
    if (e != null)
      for (r in (e.ref !== void 0 && (i = e.ref),
      e.key !== void 0 && (a = "" + e.key),
      e))
        M0.call(e, r) && !N0.hasOwnProperty(r) && (o[r] = e[r]);
    var s = arguments.length - 2;
    if (s === 1) o.children = n;
    else if (1 < s) {
      for (var l = Array(s), u = 0; u < s; u++) l[u] = arguments[u + 2];
      o.children = l;
    }
    if (t && t.defaultProps)
      for (r in ((s = t.defaultProps), s)) o[r] === void 0 && (o[r] = s[r]);
    return {
      $$typeof: Bl,
      type: t,
      key: a,
      ref: i,
      props: o,
      _owner: um.current,
    };
  }
  function hN(t, e) {
    return {
      $$typeof: Bl,
      type: t.type,
      key: e,
      ref: t.ref,
      props: t.props,
      _owner: t._owner,
    };
  }
  function dm(t) {
    return typeof t == "object" && t !== null && t.$$typeof === Bl;
  }
  function mN(t) {
    var e = { "=": "=0", ":": "=2" };
    return (
      "$" +
      t.replace(/[=:]/g, function (n) {
        return e[n];
      })
    );
  }
  var I0 = /\/+/g;
  function sm(t, e) {
    return typeof t == "object" && t !== null && t.key != null
      ? mN("" + t.key)
      : e.toString(36);
  }
  function gd(t, e, n, r, o) {
    var a = typeof t;
    (a === "undefined" || a === "boolean") && (t = null);
    var i = !1;
    if (t === null) i = !0;
    else
      switch (a) {
        case "string":
        case "number":
          i = !0;
          break;
        case "object":
          switch (t.$$typeof) {
            case Bl:
            case rN:
              i = !0;
          }
      }
    if (i)
      return (
        (i = t),
        (o = o(i)),
        (t = r === "" ? "." + sm(i, 0) : r),
        C0(o)
          ? ((n = ""),
            t != null && (n = t.replace(I0, "$&/") + "/"),
            gd(o, e, n, "", function (u) {
              return u;
            }))
          : o != null &&
            (dm(o) &&
              (o = hN(
                o,
                n +
                  (!o.key || (i && i.key === o.key)
                    ? ""
                    : ("" + o.key).replace(I0, "$&/") + "/") +
                  t,
              )),
            e.push(o)),
        1
      );
    if (((i = 0), (r = r === "" ? "." : r + ":"), C0(t)))
      for (var s = 0; s < t.length; s++) {
        a = t[s];
        var l = r + sm(a, s);
        i += gd(a, e, n, l, o);
      }
    else if (((l = pN(t)), typeof l == "function"))
      for (t = l.call(t), s = 0; !(a = t.next()).done;)
        ((a = a.value), (l = r + sm(a, s++)), (i += gd(a, e, n, l, o)));
    else if (a === "object")
      throw (
        (e = String(t)),
        Error(
          "Objects are not valid as a React child (found: " +
            (e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return i;
  }
  function md(t, e, n) {
    if (t == null) return t;
    var r = [],
      o = 0;
    return (
      gd(t, r, "", "", function (a) {
        return e.call(n, a, o++);
      }),
      r
    );
  }
  function gN(t) {
    if (t._status === -1) {
      var e = t._result;
      ((e = e()),
        e.then(
          function (n) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 1), (t._result = n));
          },
          function (n) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 2), (t._result = n));
          },
        ),
        t._status === -1 && ((t._status = 0), (t._result = e)));
    }
    if (t._status === 1) return t._result.default;
    throw t._result;
  }
  var vn = { current: null },
    yd = { transition: null },
    yN = {
      ReactCurrentDispatcher: vn,
      ReactCurrentBatchConfig: yd,
      ReactCurrentOwner: um,
    };
  function O0() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  Me.Children = {
    map: md,
    forEach: function (t, e, n) {
      md(
        t,
        function () {
          e.apply(this, arguments);
        },
        n,
      );
    },
    count: function (t) {
      var e = 0;
      return (
        md(t, function () {
          e++;
        }),
        e
      );
    },
    toArray: function (t) {
      return (
        md(t, function (e) {
          return e;
        }) || []
      );
    },
    only: function (t) {
      if (!dm(t))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return t;
    },
  };
  Me.Component = ns;
  Me.Fragment = oN;
  Me.Profiler = iN;
  Me.PureComponent = lm;
  Me.StrictMode = aN;
  Me.Suspense = uN;
  Me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yN;
  Me.act = O0;
  Me.cloneElement = function (t, e, n) {
    if (t == null)
      throw Error(
        "React.cloneElement(...): The argument must be a React element, but you passed " +
          t +
          ".",
      );
    var r = L0({}, t.props),
      o = t.key,
      a = t.ref,
      i = t._owner;
    if (e != null) {
      if (
        (e.ref !== void 0 && ((a = e.ref), (i = um.current)),
        e.key !== void 0 && (o = "" + e.key),
        t.type && t.type.defaultProps)
      )
        var s = t.type.defaultProps;
      for (l in e)
        M0.call(e, l) &&
          !N0.hasOwnProperty(l) &&
          (r[l] = e[l] === void 0 && s !== void 0 ? s[l] : e[l]);
    }
    var l = arguments.length - 2;
    if (l === 1) r.children = n;
    else if (1 < l) {
      s = Array(l);
      for (var u = 0; u < l; u++) s[u] = arguments[u + 2];
      r.children = s;
    }
    return { $$typeof: Bl, type: t.type, key: o, ref: a, props: r, _owner: i };
  };
  Me.createContext = function (t) {
    return (
      (t = {
        $$typeof: lN,
        _currentValue: t,
        _currentValue2: t,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null,
      }),
      (t.Provider = { $$typeof: sN, _context: t }),
      (t.Consumer = t)
    );
  };
  Me.createElement = R0;
  Me.createFactory = function (t) {
    var e = R0.bind(null, t);
    return ((e.type = t), e);
  };
  Me.createRef = function () {
    return { current: null };
  };
  Me.forwardRef = function (t) {
    return { $$typeof: cN, render: t };
  };
  Me.isValidElement = dm;
  Me.lazy = function (t) {
    return { $$typeof: fN, _payload: { _status: -1, _result: t }, _init: gN };
  };
  Me.memo = function (t, e) {
    return { $$typeof: dN, type: t, compare: e === void 0 ? null : e };
  };
  Me.startTransition = function (t) {
    var e = yd.transition;
    yd.transition = {};
    try {
      t();
    } finally {
      yd.transition = e;
    }
  };
  Me.unstable_act = O0;
  Me.useCallback = function (t, e) {
    return vn.current.useCallback(t, e);
  };
  Me.useContext = function (t) {
    return vn.current.useContext(t);
  };
  Me.useDebugValue = function () {};
  Me.useDeferredValue = function (t) {
    return vn.current.useDeferredValue(t);
  };
  Me.useEffect = function (t, e) {
    return vn.current.useEffect(t, e);
  };
  Me.useId = function () {
    return vn.current.useId();
  };
  Me.useImperativeHandle = function (t, e, n) {
    return vn.current.useImperativeHandle(t, e, n);
  };
  Me.useInsertionEffect = function (t, e) {
    return vn.current.useInsertionEffect(t, e);
  };
  Me.useLayoutEffect = function (t, e) {
    return vn.current.useLayoutEffect(t, e);
  };
  Me.useMemo = function (t, e) {
    return vn.current.useMemo(t, e);
  };
  Me.useReducer = function (t, e, n) {
    return vn.current.useReducer(t, e, n);
  };
  Me.useRef = function (t) {
    return vn.current.useRef(t);
  };
  Me.useState = function (t) {
    return vn.current.useState(t);
  };
  Me.useSyncExternalStore = function (t, e, n) {
    return vn.current.useSyncExternalStore(t, e, n);
  };
  Me.useTransition = function () {
    return vn.current.useTransition();
  };
  Me.version = "18.3.1";
});
var vt = ye((dH, D0) => {
  "use strict";
  D0.exports = P0();
});
var V0 = ye((Ze) => {
  "use strict";
  function mm(t, e) {
    var n = t.length;
    t.push(e);
    e: for (; 0 < n;) {
      var r = (n - 1) >>> 1,
        o = t[r];
      if (0 < bd(o, e)) ((t[r] = e), (t[n] = o), (n = r));
      else break e;
    }
  }
  function wr(t) {
    return t.length === 0 ? null : t[0];
  }
  function xd(t) {
    if (t.length === 0) return null;
    var e = t[0],
      n = t.pop();
    if (n !== e) {
      t[0] = n;
      e: for (var r = 0, o = t.length, a = o >>> 1; r < a;) {
        var i = 2 * (r + 1) - 1,
          s = t[i],
          l = i + 1,
          u = t[l];
        if (0 > bd(s, n))
          l < o && 0 > bd(u, s)
            ? ((t[r] = u), (t[l] = n), (r = l))
            : ((t[r] = s), (t[i] = n), (r = i));
        else if (l < o && 0 > bd(u, n)) ((t[r] = u), (t[l] = n), (r = l));
        else break e;
      }
    }
    return e;
  }
  function bd(t, e) {
    var n = t.sortIndex - e.sortIndex;
    return n !== 0 ? n : t.id - e.id;
  }
  typeof performance == "object" && typeof performance.now == "function"
    ? ((_0 = performance),
      (Ze.unstable_now = function () {
        return _0.now();
      }))
    : ((fm = Date),
      (B0 = fm.now()),
      (Ze.unstable_now = function () {
        return fm.now() - B0;
      }));
  var _0,
    fm,
    B0,
    Hr = [],
    Wo = [],
    bN = 1,
    sr = null,
    an = 3,
    kd = !1,
    Wa = !1,
    zl = !1,
    U0 = typeof setTimeout == "function" ? setTimeout : null,
    H0 = typeof clearTimeout == "function" ? clearTimeout : null,
    F0 = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function gm(t) {
    for (var e = wr(Wo); e !== null;) {
      if (e.callback === null) xd(Wo);
      else if (e.startTime <= t)
        (xd(Wo), (e.sortIndex = e.expirationTime), mm(Hr, e));
      else break;
      e = wr(Wo);
    }
  }
  function ym(t) {
    if (((zl = !1), gm(t), !Wa))
      if (wr(Hr) !== null) ((Wa = !0), vm(bm));
      else {
        var e = wr(Wo);
        e !== null && xm(ym, e.startTime - t);
      }
  }
  function bm(t, e) {
    ((Wa = !1), zl && ((zl = !1), H0(Ul), (Ul = -1)), (kd = !0));
    var n = an;
    try {
      for (
        gm(e), sr = wr(Hr);
        sr !== null && (!(sr.expirationTime > e) || (t && !W0()));
      ) {
        var r = sr.callback;
        if (typeof r == "function") {
          ((sr.callback = null), (an = sr.priorityLevel));
          var o = r(sr.expirationTime <= e);
          ((e = Ze.unstable_now()),
            typeof o == "function"
              ? (sr.callback = o)
              : sr === wr(Hr) && xd(Hr),
            gm(e));
        } else xd(Hr);
        sr = wr(Hr);
      }
      if (sr !== null) var a = !0;
      else {
        var i = wr(Wo);
        (i !== null && xm(ym, i.startTime - e), (a = !1));
      }
      return a;
    } finally {
      ((sr = null), (an = n), (kd = !1));
    }
  }
  var Sd = !1,
    vd = null,
    Ul = -1,
    $0 = 5,
    q0 = -1;
  function W0() {
    return !(Ze.unstable_now() - q0 < $0);
  }
  function pm() {
    if (vd !== null) {
      var t = Ze.unstable_now();
      q0 = t;
      var e = !0;
      try {
        e = vd(!0, t);
      } finally {
        e ? Fl() : ((Sd = !1), (vd = null));
      }
    } else Sd = !1;
  }
  var Fl;
  typeof F0 == "function"
    ? (Fl = function () {
        F0(pm);
      })
    : typeof MessageChannel < "u"
      ? ((hm = new MessageChannel()),
        (z0 = hm.port2),
        (hm.port1.onmessage = pm),
        (Fl = function () {
          z0.postMessage(null);
        }))
      : (Fl = function () {
          U0(pm, 0);
        });
  var hm, z0;
  function vm(t) {
    ((vd = t), Sd || ((Sd = !0), Fl()));
  }
  function xm(t, e) {
    Ul = U0(function () {
      t(Ze.unstable_now());
    }, e);
  }
  Ze.unstable_IdlePriority = 5;
  Ze.unstable_ImmediatePriority = 1;
  Ze.unstable_LowPriority = 4;
  Ze.unstable_NormalPriority = 3;
  Ze.unstable_Profiling = null;
  Ze.unstable_UserBlockingPriority = 2;
  Ze.unstable_cancelCallback = function (t) {
    t.callback = null;
  };
  Ze.unstable_continueExecution = function () {
    Wa || kd || ((Wa = !0), vm(bm));
  };
  Ze.unstable_forceFrameRate = function (t) {
    0 > t || 125 < t
      ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
        )
      : ($0 = 0 < t ? Math.floor(1e3 / t) : 5);
  };
  Ze.unstable_getCurrentPriorityLevel = function () {
    return an;
  };
  Ze.unstable_getFirstCallbackNode = function () {
    return wr(Hr);
  };
  Ze.unstable_next = function (t) {
    switch (an) {
      case 1:
      case 2:
      case 3:
        var e = 3;
        break;
      default:
        e = an;
    }
    var n = an;
    an = e;
    try {
      return t();
    } finally {
      an = n;
    }
  };
  Ze.unstable_pauseExecution = function () {};
  Ze.unstable_requestPaint = function () {};
  Ze.unstable_runWithPriority = function (t, e) {
    switch (t) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        t = 3;
    }
    var n = an;
    an = t;
    try {
      return e();
    } finally {
      an = n;
    }
  };
  Ze.unstable_scheduleCallback = function (t, e, n) {
    var r = Ze.unstable_now();
    switch (
      (typeof n == "object" && n !== null
        ? ((n = n.delay), (n = typeof n == "number" && 0 < n ? r + n : r))
        : (n = r),
      t)
    ) {
      case 1:
        var o = -1;
        break;
      case 2:
        o = 250;
        break;
      case 5:
        o = 1073741823;
        break;
      case 4:
        o = 1e4;
        break;
      default:
        o = 5e3;
    }
    return (
      (o = n + o),
      (t = {
        id: bN++,
        callback: e,
        priorityLevel: t,
        startTime: n,
        expirationTime: o,
        sortIndex: -1,
      }),
      n > r
        ? ((t.sortIndex = n),
          mm(Wo, t),
          wr(Hr) === null &&
            t === wr(Wo) &&
            (zl ? (H0(Ul), (Ul = -1)) : (zl = !0), xm(ym, n - r)))
        : ((t.sortIndex = o), mm(Hr, t), Wa || kd || ((Wa = !0), vm(bm))),
      t
    );
  };
  Ze.unstable_shouldYield = W0;
  Ze.unstable_wrapCallback = function (t) {
    var e = an;
    return function () {
      var n = an;
      an = e;
      try {
        return t.apply(this, arguments);
      } finally {
        an = n;
      }
    };
  };
});
var K0 = ye((pH, j0) => {
  "use strict";
  j0.exports = V0();
});
var QS = ye((Zn) => {
  "use strict";
  var vN = vt(),
    Qn = K0();
  function W(t) {
    for (
      var e = "https://reactjs.org/docs/error-decoder.html?invariant=" + t,
        n = 1;
      n < arguments.length;
      n++
    )
      e += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var ek = new Set(),
    lc = {};
  function ri(t, e) {
    (Cs(t, e), Cs(t + "Capture", e));
  }
  function Cs(t, e) {
    for (lc[t] = e, t = 0; t < e.length; t++) ek.add(e[t]);
  }
  var bo = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    qm = Object.prototype.hasOwnProperty,
    xN =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    G0 = {},
    X0 = {};
  function kN(t) {
    return qm.call(X0, t)
      ? !0
      : qm.call(G0, t)
        ? !1
        : xN.test(t)
          ? (X0[t] = !0)
          : ((G0[t] = !0), !1);
  }
  function SN(t, e, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof e) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : n !== null
            ? !n.acceptsBooleans
            : ((t = t.toLowerCase().slice(0, 5)),
              t !== "data-" && t !== "aria-");
      default:
        return !1;
    }
  }
  function wN(t, e, n, r) {
    if (e === null || typeof e > "u" || SN(t, e, n, r)) return !0;
    if (r) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !e;
        case 4:
          return e === !1;
        case 5:
          return isNaN(e);
        case 6:
          return isNaN(e) || 1 > e;
      }
    return !1;
  }
  function Sn(t, e, n, r, o, a, i) {
    ((this.acceptsBooleans = e === 2 || e === 3 || e === 4),
      (this.attributeName = r),
      (this.attributeNamespace = o),
      (this.mustUseProperty = n),
      (this.propertyName = t),
      (this.type = e),
      (this.sanitizeURL = a),
      (this.removeEmptyString = i));
  }
  var Jt = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (t) {
      Jt[t] = new Sn(t, 0, !1, t, null, !1, !1);
    });
  [
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
  ].forEach(function (t) {
    var e = t[0];
    Jt[e] = new Sn(e, 1, !1, t[1], null, !1, !1);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (t) {
    Jt[t] = new Sn(t, 2, !1, t.toLowerCase(), null, !1, !1);
  });
  [
    "autoReverse",
    "externalResourcesRequired",
    "focusable",
    "preserveAlpha",
  ].forEach(function (t) {
    Jt[t] = new Sn(t, 2, !1, t, null, !1, !1);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
    .split(" ")
    .forEach(function (t) {
      Jt[t] = new Sn(t, 3, !1, t.toLowerCase(), null, !1, !1);
    });
  ["checked", "multiple", "muted", "selected"].forEach(function (t) {
    Jt[t] = new Sn(t, 3, !0, t, null, !1, !1);
  });
  ["capture", "download"].forEach(function (t) {
    Jt[t] = new Sn(t, 4, !1, t, null, !1, !1);
  });
  ["cols", "rows", "size", "span"].forEach(function (t) {
    Jt[t] = new Sn(t, 6, !1, t, null, !1, !1);
  });
  ["rowSpan", "start"].forEach(function (t) {
    Jt[t] = new Sn(t, 5, !1, t.toLowerCase(), null, !1, !1);
  });
  var Dg = /[\-:]([a-z])/g;
  function _g(t) {
    return t[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (t) {
      var e = t.replace(Dg, _g);
      Jt[e] = new Sn(e, 1, !1, t, null, !1, !1);
    });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
    .split(" ")
    .forEach(function (t) {
      var e = t.replace(Dg, _g);
      Jt[e] = new Sn(e, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
    });
  ["xml:base", "xml:lang", "xml:space"].forEach(function (t) {
    var e = t.replace(Dg, _g);
    Jt[e] = new Sn(e, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
  });
  ["tabIndex", "crossOrigin"].forEach(function (t) {
    Jt[t] = new Sn(t, 1, !1, t.toLowerCase(), null, !1, !1);
  });
  Jt.xlinkHref = new Sn(
    "xlinkHref",
    1,
    !1,
    "xlink:href",
    "http://www.w3.org/1999/xlink",
    !0,
    !1,
  );
  ["src", "href", "action", "formAction"].forEach(function (t) {
    Jt[t] = new Sn(t, 1, !1, t.toLowerCase(), null, !0, !0);
  });
  function Bg(t, e, n, r) {
    var o = Jt.hasOwnProperty(e) ? Jt[e] : null;
    (o !== null
      ? o.type !== 0
      : r ||
        !(2 < e.length) ||
        (e[0] !== "o" && e[0] !== "O") ||
        (e[1] !== "n" && e[1] !== "N")) &&
      (wN(e, n, o, r) && (n = null),
      r || o === null
        ? kN(e) &&
          (n === null ? t.removeAttribute(e) : t.setAttribute(e, "" + n))
        : o.mustUseProperty
          ? (t[o.propertyName] = n === null ? (o.type === 3 ? !1 : "") : n)
          : ((e = o.attributeName),
            (r = o.attributeNamespace),
            n === null
              ? t.removeAttribute(e)
              : ((o = o.type),
                (n = o === 3 || (o === 4 && n === !0) ? "" : "" + n),
                r ? t.setAttributeNS(r, e, n) : t.setAttribute(e, n))));
  }
  var So = vN.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    wd = Symbol.for("react.element"),
    is = Symbol.for("react.portal"),
    ss = Symbol.for("react.fragment"),
    Fg = Symbol.for("react.strict_mode"),
    Wm = Symbol.for("react.profiler"),
    tk = Symbol.for("react.provider"),
    nk = Symbol.for("react.context"),
    zg = Symbol.for("react.forward_ref"),
    Vm = Symbol.for("react.suspense"),
    jm = Symbol.for("react.suspense_list"),
    Ug = Symbol.for("react.memo"),
    jo = Symbol.for("react.lazy");
  Symbol.for("react.scope");
  Symbol.for("react.debug_trace_mode");
  var rk = Symbol.for("react.offscreen");
  Symbol.for("react.legacy_hidden");
  Symbol.for("react.cache");
  Symbol.for("react.tracing_marker");
  var J0 = Symbol.iterator;
  function Hl(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (J0 && t[J0]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var bt = Object.assign,
    km;
  function Xl(t) {
    if (km === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        km = (e && e[1]) || "";
      }
    return (
      `
` +
      km +
      t
    );
  }
  var Sm = !1;
  function wm(t, e) {
    if (!t || Sm) return "";
    Sm = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (e)
        if (
          ((e = function () {
            throw Error();
          }),
          Object.defineProperty(e.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(e, []);
          } catch (u) {
            var r = u;
          }
          Reflect.construct(t, [], e);
        } else {
          try {
            e.call();
          } catch (u) {
            r = u;
          }
          t.call(e.prototype);
        }
      else {
        try {
          throw Error();
        } catch (u) {
          r = u;
        }
        t();
      }
    } catch (u) {
      if (u && r && typeof u.stack == "string") {
        for (
          var o = u.stack.split(`
`),
            a = r.stack.split(`
`),
            i = o.length - 1,
            s = a.length - 1;
          1 <= i && 0 <= s && o[i] !== a[s];
        )
          s--;
        for (; 1 <= i && 0 <= s; i--, s--)
          if (o[i] !== a[s]) {
            if (i !== 1 || s !== 1)
              do
                if ((i--, s--, 0 > s || o[i] !== a[s])) {
                  var l =
                    `
` + o[i].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      l.includes("<anonymous>") &&
                      (l = l.replace("<anonymous>", t.displayName)),
                    l
                  );
                }
              while (1 <= i && 0 <= s);
            break;
          }
      }
    } finally {
      ((Sm = !1), (Error.prepareStackTrace = n));
    }
    return (t = t ? t.displayName || t.name : "") ? Xl(t) : "";
  }
  function CN(t) {
    switch (t.tag) {
      case 5:
        return Xl(t.type);
      case 16:
        return Xl("Lazy");
      case 13:
        return Xl("Suspense");
      case 19:
        return Xl("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((t = wm(t.type, !1)), t);
      case 11:
        return ((t = wm(t.type.render, !1)), t);
      case 1:
        return ((t = wm(t.type, !0)), t);
      default:
        return "";
    }
  }
  function Km(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case ss:
        return "Fragment";
      case is:
        return "Portal";
      case Wm:
        return "Profiler";
      case Fg:
        return "StrictMode";
      case Vm:
        return "Suspense";
      case jm:
        return "SuspenseList";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case nk:
          return (t.displayName || "Context") + ".Consumer";
        case tk:
          return (t._context.displayName || "Context") + ".Provider";
        case zg:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case Ug:
          return (
            (e = t.displayName || null),
            e !== null ? e : Km(t.type) || "Memo"
          );
        case jo:
          ((e = t._payload), (t = t._init));
          try {
            return Km(t(e));
          } catch {}
      }
    return null;
  }
  function IN(t) {
    var e = t.type;
    switch (t.tag) {
      case 24:
        return "Cache";
      case 9:
        return (e.displayName || "Context") + ".Consumer";
      case 10:
        return (e._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (t = e.render),
          (t = t.displayName || t.name || ""),
          e.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return e;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Km(e);
      case 8:
        return e === Fg ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof e == "function") return e.displayName || e.name || null;
        if (typeof e == "string") return e;
    }
    return null;
  }
  function ia(t) {
    switch (typeof t) {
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
  function ok(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function EN(t) {
    var e = ok(t) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
      r = "" + t[e];
    if (
      !t.hasOwnProperty(e) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var o = n.get,
        a = n.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return o.call(this);
          },
          set: function (i) {
            ((r = "" + i), a.call(this, i));
          },
        }),
        Object.defineProperty(t, e, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (i) {
            r = "" + i;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function Cd(t) {
    t._valueTracker || (t._valueTracker = EN(t));
  }
  function ak(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(),
      r = "";
    return (
      t && (r = ok(t) ? (t.checked ? "true" : "false") : t.value),
      (t = r),
      t !== n ? (e.setValue(t), !0) : !1
    );
  }
  function Yd(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Gm(t, e) {
    var n = e.checked;
    return bt({}, e, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? t._wrapperState.initialChecked,
    });
  }
  function Q0(t, e) {
    var n = e.defaultValue == null ? "" : e.defaultValue,
      r = e.checked != null ? e.checked : e.defaultChecked;
    ((n = ia(e.value != null ? e.value : n)),
      (t._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          e.type === "checkbox" || e.type === "radio"
            ? e.checked != null
            : e.value != null,
      }));
  }
  function ik(t, e) {
    ((e = e.checked), e != null && Bg(t, "checked", e, !1));
  }
  function Xm(t, e) {
    ik(t, e);
    var n = ia(e.value),
      r = e.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && t.value === "") || t.value != n) && (t.value = "" + n)
        : t.value !== "" + n && (t.value = "" + n);
    else if (r === "submit" || r === "reset") {
      t.removeAttribute("value");
      return;
    }
    (e.hasOwnProperty("value")
      ? Jm(t, e.type, n)
      : e.hasOwnProperty("defaultValue") && Jm(t, e.type, ia(e.defaultValue)),
      e.checked == null &&
        e.defaultChecked != null &&
        (t.defaultChecked = !!e.defaultChecked));
  }
  function Y0(t, e, n) {
    if (e.hasOwnProperty("value") || e.hasOwnProperty("defaultValue")) {
      var r = e.type;
      if (!(
        (r !== "submit" && r !== "reset") ||
        (e.value !== void 0 && e.value !== null)
      ))
        return;
      ((e = "" + t._wrapperState.initialValue),
        n || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((n = t.name),
      n !== "" && (t.name = ""),
      (t.defaultChecked = !!t._wrapperState.initialChecked),
      n !== "" && (t.name = n));
  }
  function Jm(t, e, n) {
    (e !== "number" || Yd(t.ownerDocument) !== t) &&
      (n == null
        ? (t.defaultValue = "" + t._wrapperState.initialValue)
        : t.defaultValue !== "" + n && (t.defaultValue = "" + n));
  }
  var Jl = Array.isArray;
  function bs(t, e, n, r) {
    if (((t = t.options), e)) {
      e = {};
      for (var o = 0; o < n.length; o++) e["$" + n[o]] = !0;
      for (n = 0; n < t.length; n++)
        ((o = e.hasOwnProperty("$" + t[n].value)),
          t[n].selected !== o && (t[n].selected = o),
          o && r && (t[n].defaultSelected = !0));
    } else {
      for (n = "" + ia(n), e = null, o = 0; o < t.length; o++) {
        if (t[o].value === n) {
          ((t[o].selected = !0), r && (t[o].defaultSelected = !0));
          return;
        }
        e !== null || t[o].disabled || (e = t[o]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Qm(t, e) {
    if (e.dangerouslySetInnerHTML != null) throw Error(W(91));
    return bt({}, e, {
      value: void 0,
      defaultValue: void 0,
      children: "" + t._wrapperState.initialValue,
    });
  }
  function Z0(t, e) {
    var n = e.value;
    if (n == null) {
      if (((n = e.children), (e = e.defaultValue), n != null)) {
        if (e != null) throw Error(W(92));
        if (Jl(n)) {
          if (1 < n.length) throw Error(W(93));
          n = n[0];
        }
        e = n;
      }
      (e == null && (e = ""), (n = e));
    }
    t._wrapperState = { initialValue: ia(n) };
  }
  function sk(t, e) {
    var n = ia(e.value),
      r = ia(e.defaultValue);
    (n != null &&
      ((n = "" + n),
      n !== t.value && (t.value = n),
      e.defaultValue == null && t.defaultValue !== n && (t.defaultValue = n)),
      r != null && (t.defaultValue = "" + r));
  }
  function ex(t) {
    var e = t.textContent;
    e === t._wrapperState.initialValue &&
      e !== "" &&
      e !== null &&
      (t.value = e);
  }
  function lk(t) {
    switch (t) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ym(t, e) {
    return t == null || t === "http://www.w3.org/1999/xhtml"
      ? lk(e)
      : t === "http://www.w3.org/2000/svg" && e === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : t;
  }
  var Id,
    ck = (function (t) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (e, n, r, o) {
            MSApp.execUnsafeLocalFunction(function () {
              return t(e, n, r, o);
            });
          }
        : t;
    })(function (t, e) {
      if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t)
        t.innerHTML = e;
      else {
        for (
          Id = Id || document.createElement("div"),
            Id.innerHTML = "<svg>" + e.valueOf().toString() + "</svg>",
            e = Id.firstChild;
          t.firstChild;
        )
          t.removeChild(t.firstChild);
        for (; e.firstChild;) t.appendChild(e.firstChild);
      }
    });
  function cc(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Zl = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    LN = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Zl).forEach(function (t) {
    LN.forEach(function (e) {
      ((e = e + t.charAt(0).toUpperCase() + t.substring(1)), (Zl[e] = Zl[t]));
    });
  });
  function uk(t, e, n) {
    return e == null || typeof e == "boolean" || e === ""
      ? ""
      : n || typeof e != "number" || e === 0 || (Zl.hasOwnProperty(t) && Zl[t])
        ? ("" + e).trim()
        : e + "px";
  }
  function dk(t, e) {
    t = t.style;
    for (var n in e)
      if (e.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          o = uk(n, e[n], r);
        (n === "float" && (n = "cssFloat"),
          r ? t.setProperty(n, o) : (t[n] = o));
      }
  }
  var TN = bt(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    },
  );
  function Zm(t, e) {
    if (e) {
      if (TN[t] && (e.children != null || e.dangerouslySetInnerHTML != null))
        throw Error(W(137, t));
      if (e.dangerouslySetInnerHTML != null) {
        if (e.children != null) throw Error(W(60));
        if (
          typeof e.dangerouslySetInnerHTML != "object" ||
          !("__html" in e.dangerouslySetInnerHTML)
        )
          throw Error(W(61));
      }
      if (e.style != null && typeof e.style != "object") throw Error(W(62));
    }
  }
  function eg(t, e) {
    if (t.indexOf("-") === -1) return typeof e.is == "string";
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
  var tg = null;
  function Hg(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var ng = null,
    vs = null,
    xs = null;
  function tx(t) {
    if ((t = Lc(t))) {
      if (typeof ng != "function") throw Error(W(280));
      var e = t.stateNode;
      e && ((e = Lf(e)), ng(t.stateNode, t.type, e));
    }
  }
  function fk(t) {
    vs ? (xs ? xs.push(t) : (xs = [t])) : (vs = t);
  }
  function pk() {
    if (vs) {
      var t = vs,
        e = xs;
      if (((xs = vs = null), tx(t), e)) for (t = 0; t < e.length; t++) tx(e[t]);
    }
  }
  function hk(t, e) {
    return t(e);
  }
  function mk() {}
  var Cm = !1;
  function gk(t, e, n) {
    if (Cm) return t(e, n);
    Cm = !0;
    try {
      return hk(t, e, n);
    } finally {
      ((Cm = !1), (vs !== null || xs !== null) && (mk(), pk()));
    }
  }
  function uc(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var r = Lf(n);
    if (r === null) return null;
    n = r[e];
    e: switch (e) {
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
        ((r = !r.disabled) ||
          ((t = t.type),
          (r = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !r));
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function") throw Error(W(231, e, typeof n));
    return n;
  }
  var rg = !1;
  if (bo)
    try {
      ((rs = {}),
        Object.defineProperty(rs, "passive", {
          get: function () {
            rg = !0;
          },
        }),
        window.addEventListener("test", rs, rs),
        window.removeEventListener("test", rs, rs));
    } catch {
      rg = !1;
    }
  var rs;
  function AN(t, e, n, r, o, a, i, s, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
      e.apply(n, u);
    } catch (c) {
      this.onError(c);
    }
  }
  var ec = !1,
    Zd = null,
    ef = !1,
    og = null,
    MN = {
      onError: function (t) {
        ((ec = !0), (Zd = t));
      },
    };
  function NN(t, e, n, r, o, a, i, s, l) {
    ((ec = !1), (Zd = null), AN.apply(MN, arguments));
  }
  function RN(t, e, n, r, o, a, i, s, l) {
    if ((NN.apply(this, arguments), ec)) {
      if (ec) {
        var u = Zd;
        ((ec = !1), (Zd = null));
      } else throw Error(W(198));
      ef || ((ef = !0), (og = u));
    }
  }
  function oi(t) {
    var e = t,
      n = t;
    if (t.alternate) for (; e.return;) e = e.return;
    else {
      t = e;
      do ((e = t), e.flags & 4098 && (n = e.return), (t = e.return));
      while (t);
    }
    return e.tag === 3 ? n : null;
  }
  function yk(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function nx(t) {
    if (oi(t) !== t) throw Error(W(188));
  }
  function ON(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = oi(t)), e === null)) throw Error(W(188));
      return e !== t ? null : t;
    }
    for (var n = t, r = e; ;) {
      var o = n.return;
      if (o === null) break;
      var a = o.alternate;
      if (a === null) {
        if (((r = o.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (o.child === a.child) {
        for (a = o.child; a;) {
          if (a === n) return (nx(o), t);
          if (a === r) return (nx(o), e);
          a = a.sibling;
        }
        throw Error(W(188));
      }
      if (n.return !== r.return) ((n = o), (r = a));
      else {
        for (var i = !1, s = o.child; s;) {
          if (s === n) {
            ((i = !0), (n = o), (r = a));
            break;
          }
          if (s === r) {
            ((i = !0), (r = o), (n = a));
            break;
          }
          s = s.sibling;
        }
        if (!i) {
          for (s = a.child; s;) {
            if (s === n) {
              ((i = !0), (n = a), (r = o));
              break;
            }
            if (s === r) {
              ((i = !0), (r = a), (n = o));
              break;
            }
            s = s.sibling;
          }
          if (!i) throw Error(W(189));
        }
      }
      if (n.alternate !== r) throw Error(W(190));
    }
    if (n.tag !== 3) throw Error(W(188));
    return n.stateNode.current === n ? t : e;
  }
  function bk(t) {
    return ((t = ON(t)), t !== null ? vk(t) : null);
  }
  function vk(t) {
    if (t.tag === 5 || t.tag === 6) return t;
    for (t = t.child; t !== null;) {
      var e = vk(t);
      if (e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  var xk = Qn.unstable_scheduleCallback,
    rx = Qn.unstable_cancelCallback,
    PN = Qn.unstable_shouldYield,
    DN = Qn.unstable_requestPaint,
    It = Qn.unstable_now,
    _N = Qn.unstable_getCurrentPriorityLevel,
    $g = Qn.unstable_ImmediatePriority,
    kk = Qn.unstable_UserBlockingPriority,
    tf = Qn.unstable_NormalPriority,
    BN = Qn.unstable_LowPriority,
    Sk = Qn.unstable_IdlePriority,
    wf = null,
    Vr = null;
  function FN(t) {
    if (Vr && typeof Vr.onCommitFiberRoot == "function")
      try {
        Vr.onCommitFiberRoot(wf, t, void 0, (t.current.flags & 128) === 128);
      } catch {}
  }
  var Tr = Math.clz32 ? Math.clz32 : HN,
    zN = Math.log,
    UN = Math.LN2;
  function HN(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((zN(t) / UN) | 0)) | 0);
  }
  var Ed = 64,
    Ld = 4194304;
  function Ql(t) {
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
        return t & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return t & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return t;
    }
  }
  function nf(t, e) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      o = t.suspendedLanes,
      a = t.pingedLanes,
      i = n & 268435455;
    if (i !== 0) {
      var s = i & ~o;
      s !== 0 ? (r = Ql(s)) : ((a &= i), a !== 0 && (r = Ql(a)));
    } else ((i = n & ~o), i !== 0 ? (r = Ql(i)) : a !== 0 && (r = Ql(a)));
    if (r === 0) return 0;
    if (
      e !== 0 &&
      e !== r &&
      !(e & o) &&
      ((o = r & -r), (a = e & -e), o >= a || (o === 16 && (a & 4194240) !== 0))
    )
      return e;
    if ((r & 4 && (r |= n & 16), (e = t.entangledLanes), e !== 0))
      for (t = t.entanglements, e &= r; 0 < e;)
        ((n = 31 - Tr(e)), (o = 1 << n), (r |= t[n]), (e &= ~o));
    return r;
  }
  function $N(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
        return e + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function qN(t, e) {
    for (
      var n = t.suspendedLanes,
        r = t.pingedLanes,
        o = t.expirationTimes,
        a = t.pendingLanes;
      0 < a;
    ) {
      var i = 31 - Tr(a),
        s = 1 << i,
        l = o[i];
      (l === -1
        ? (!(s & n) || s & r) && (o[i] = $N(s, e))
        : l <= e && (t.expiredLanes |= s),
        (a &= ~s));
    }
  }
  function ag(t) {
    return (
      (t = t.pendingLanes & -1073741825),
      t !== 0 ? t : t & 1073741824 ? 1073741824 : 0
    );
  }
  function wk() {
    var t = Ed;
    return ((Ed <<= 1), !(Ed & 4194240) && (Ed = 64), t);
  }
  function Im(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function Ic(t, e, n) {
    ((t.pendingLanes |= e),
      e !== 536870912 && ((t.suspendedLanes = 0), (t.pingedLanes = 0)),
      (t = t.eventTimes),
      (e = 31 - Tr(e)),
      (t[e] = n));
  }
  function WN(t, e) {
    var n = t.pendingLanes & ~e;
    ((t.pendingLanes = e),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.expiredLanes &= e),
      (t.mutableReadLanes &= e),
      (t.entangledLanes &= e),
      (e = t.entanglements));
    var r = t.eventTimes;
    for (t = t.expirationTimes; 0 < n;) {
      var o = 31 - Tr(n),
        a = 1 << o;
      ((e[o] = 0), (r[o] = -1), (t[o] = -1), (n &= ~a));
    }
  }
  function qg(t, e) {
    var n = (t.entangledLanes |= e);
    for (t = t.entanglements; n;) {
      var r = 31 - Tr(n),
        o = 1 << r;
      ((o & e) | (t[r] & e) && (t[r] |= e), (n &= ~o));
    }
  }
  var qe = 0;
  function Ck(t) {
    return (
      (t &= -t),
      1 < t ? (4 < t ? (t & 268435455 ? 16 : 536870912) : 4) : 1
    );
  }
  var Ik,
    Wg,
    Ek,
    Lk,
    Tk,
    ig = !1,
    Td = [],
    Yo = null,
    Zo = null,
    ea = null,
    dc = new Map(),
    fc = new Map(),
    Go = [],
    VN =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function ox(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Yo = null;
        break;
      case "dragenter":
      case "dragleave":
        Zo = null;
        break;
      case "mouseover":
      case "mouseout":
        ea = null;
        break;
      case "pointerover":
      case "pointerout":
        dc.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        fc.delete(e.pointerId);
    }
  }
  function $l(t, e, n, r, o, a) {
    return t === null || t.nativeEvent !== a
      ? ((t = {
          blockedOn: e,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: a,
          targetContainers: [o],
        }),
        e !== null && ((e = Lc(e)), e !== null && Wg(e)),
        t)
      : ((t.eventSystemFlags |= r),
        (e = t.targetContainers),
        o !== null && e.indexOf(o) === -1 && e.push(o),
        t);
  }
  function jN(t, e, n, r, o) {
    switch (e) {
      case "focusin":
        return ((Yo = $l(Yo, t, e, n, r, o)), !0);
      case "dragenter":
        return ((Zo = $l(Zo, t, e, n, r, o)), !0);
      case "mouseover":
        return ((ea = $l(ea, t, e, n, r, o)), !0);
      case "pointerover":
        var a = o.pointerId;
        return (dc.set(a, $l(dc.get(a) || null, t, e, n, r, o)), !0);
      case "gotpointercapture":
        return (
          (a = o.pointerId),
          fc.set(a, $l(fc.get(a) || null, t, e, n, r, o)),
          !0
        );
    }
    return !1;
  }
  function Ak(t) {
    var e = Ka(t.target);
    if (e !== null) {
      var n = oi(e);
      if (n !== null) {
        if (((e = n.tag), e === 13)) {
          if (((e = yk(n)), e !== null)) {
            ((t.blockedOn = e),
              Tk(t.priority, function () {
                Ek(n);
              }));
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function $d(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length;) {
      var n = sg(t.domEventName, t.eventSystemFlags, e[0], t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var r = new n.constructor(n.type, n);
        ((tg = r), n.target.dispatchEvent(r), (tg = null));
      } else return ((e = Lc(n)), e !== null && Wg(e), (t.blockedOn = n), !1);
      e.shift();
    }
    return !0;
  }
  function ax(t, e, n) {
    $d(t) && n.delete(e);
  }
  function KN() {
    ((ig = !1),
      Yo !== null && $d(Yo) && (Yo = null),
      Zo !== null && $d(Zo) && (Zo = null),
      ea !== null && $d(ea) && (ea = null),
      dc.forEach(ax),
      fc.forEach(ax));
  }
  function ql(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      ig ||
        ((ig = !0),
        Qn.unstable_scheduleCallback(Qn.unstable_NormalPriority, KN)));
  }
  function pc(t) {
    function e(o) {
      return ql(o, t);
    }
    if (0 < Td.length) {
      ql(Td[0], t);
      for (var n = 1; n < Td.length; n++) {
        var r = Td[n];
        r.blockedOn === t && (r.blockedOn = null);
      }
    }
    for (
      Yo !== null && ql(Yo, t),
        Zo !== null && ql(Zo, t),
        ea !== null && ql(ea, t),
        dc.forEach(e),
        fc.forEach(e),
        n = 0;
      n < Go.length;
      n++
    )
      ((r = Go[n]), r.blockedOn === t && (r.blockedOn = null));
    for (; 0 < Go.length && ((n = Go[0]), n.blockedOn === null);)
      (Ak(n), n.blockedOn === null && Go.shift());
  }
  var ks = So.ReactCurrentBatchConfig,
    rf = !0;
  function GN(t, e, n, r) {
    var o = qe,
      a = ks.transition;
    ks.transition = null;
    try {
      ((qe = 1), Vg(t, e, n, r));
    } finally {
      ((qe = o), (ks.transition = a));
    }
  }
  function XN(t, e, n, r) {
    var o = qe,
      a = ks.transition;
    ks.transition = null;
    try {
      ((qe = 4), Vg(t, e, n, r));
    } finally {
      ((qe = o), (ks.transition = a));
    }
  }
  function Vg(t, e, n, r) {
    if (rf) {
      var o = sg(t, e, n, r);
      if (o === null) (Rm(t, e, r, of, n), ox(t, r));
      else if (jN(o, t, e, n, r)) r.stopPropagation();
      else if ((ox(t, r), e & 4 && -1 < VN.indexOf(t))) {
        for (; o !== null;) {
          var a = Lc(o);
          if (
            (a !== null && Ik(a),
            (a = sg(t, e, n, r)),
            a === null && Rm(t, e, r, of, n),
            a === o)
          )
            break;
          o = a;
        }
        o !== null && r.stopPropagation();
      } else Rm(t, e, r, null, n);
    }
  }
  var of = null;
  function sg(t, e, n, r) {
    if (((of = null), (t = Hg(r)), (t = Ka(t)), t !== null))
      if (((e = oi(t)), e === null)) t = null;
      else if (((n = e.tag), n === 13)) {
        if (((t = yk(e)), t !== null)) return t;
        t = null;
      } else if (n === 3) {
        if (e.stateNode.current.memoizedState.isDehydrated)
          return e.tag === 3 ? e.stateNode.containerInfo : null;
        t = null;
      } else e !== t && (t = null);
    return ((of = t), null);
  }
  function Mk(t) {
    switch (t) {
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
      case "resize":
      case "seeked":
      case "submit":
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
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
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
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (_N()) {
          case $g:
            return 1;
          case kk:
            return 4;
          case tf:
          case BN:
            return 16;
          case Sk:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Jo = null,
    jg = null,
    qd = null;
  function Nk() {
    if (qd) return qd;
    var t,
      e = jg,
      n = e.length,
      r,
      o = "value" in Jo ? Jo.value : Jo.textContent,
      a = o.length;
    for (t = 0; t < n && e[t] === o[t]; t++);
    var i = n - t;
    for (r = 1; r <= i && e[n - r] === o[a - r]; r++);
    return (qd = o.slice(t, 1 < r ? 1 - r : void 0));
  }
  function Wd(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Ad() {
    return !0;
  }
  function ix() {
    return !1;
  }
  function Yn(t) {
    function e(n, r, o, a, i) {
      ((this._reactName = n),
        (this._targetInst = o),
        (this.type = r),
        (this.nativeEvent = a),
        (this.target = i),
        (this.currentTarget = null));
      for (var s in t)
        t.hasOwnProperty(s) && ((n = t[s]), (this[s] = n ? n(a) : a[s]));
      return (
        (this.isDefaultPrevented = (
          a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1
        )
          ? Ad
          : ix),
        (this.isPropagationStopped = ix),
        this
      );
    }
    return (
      bt(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Ad));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Ad));
        },
        persist: function () {},
        isPersistent: Ad,
      }),
      e
    );
  }
  var Ns = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Kg = Yn(Ns),
    Ec = bt({}, Ns, { view: 0, detail: 0 }),
    JN = Yn(Ec),
    Em,
    Lm,
    Wl,
    Cf = bt({}, Ec, {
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
      getModifierState: Gg,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Wl &&
              (Wl && t.type === "mousemove"
                ? ((Em = t.screenX - Wl.screenX), (Lm = t.screenY - Wl.screenY))
                : (Lm = Em = 0),
              (Wl = t)),
            Em);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Lm;
      },
    }),
    sx = Yn(Cf),
    QN = bt({}, Cf, { dataTransfer: 0 }),
    YN = Yn(QN),
    ZN = bt({}, Ec, { relatedTarget: 0 }),
    Tm = Yn(ZN),
    eR = bt({}, Ns, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    tR = Yn(eR),
    nR = bt({}, Ns, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    rR = Yn(nR),
    oR = bt({}, Ns, { data: 0 }),
    lx = Yn(oR),
    aR = {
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
      MozPrintableKey: "Unidentified",
    },
    iR = {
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
      224: "Meta",
    },
    sR = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function lR(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = sR[t])
        ? !!e[t]
        : !1;
  }
  function Gg() {
    return lR;
  }
  var cR = bt({}, Ec, {
      key: function (t) {
        if (t.key) {
          var e = aR[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Wd(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? iR[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Gg,
      charCode: function (t) {
        return t.type === "keypress" ? Wd(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Wd(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    uR = Yn(cR),
    dR = bt({}, Cf, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    cx = Yn(dR),
    fR = bt({}, Ec, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Gg,
    }),
    pR = Yn(fR),
    hR = bt({}, Ns, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    mR = Yn(hR),
    gR = bt({}, Cf, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    yR = Yn(gR),
    bR = [9, 13, 27, 32],
    Xg = bo && "CompositionEvent" in window,
    tc = null;
  bo && "documentMode" in document && (tc = document.documentMode);
  var vR = bo && "TextEvent" in window && !tc,
    Rk = bo && (!Xg || (tc && 8 < tc && 11 >= tc)),
    ux = " ",
    dx = !1;
  function Ok(t, e) {
    switch (t) {
      case "keyup":
        return bR.indexOf(e.keyCode) !== -1;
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
  function Pk(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var ls = !1;
  function xR(t, e) {
    switch (t) {
      case "compositionend":
        return Pk(e);
      case "keypress":
        return e.which !== 32 ? null : ((dx = !0), ux);
      case "textInput":
        return ((t = e.data), t === ux && dx ? null : t);
      default:
        return null;
    }
  }
  function kR(t, e) {
    if (ls)
      return t === "compositionend" || (!Xg && Ok(t, e))
        ? ((t = Nk()), (qd = jg = Jo = null), (ls = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Rk && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var SR = {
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
    week: !0,
  };
  function fx(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!SR[t.type] : e === "textarea";
  }
  function Dk(t, e, n, r) {
    (fk(r),
      (e = af(e, "onChange")),
      0 < e.length &&
        ((n = new Kg("onChange", "change", null, n, r)),
        t.push({ event: n, listeners: e })));
  }
  var nc = null,
    hc = null;
  function wR(t) {
    jk(t, 0);
  }
  function If(t) {
    var e = ds(t);
    if (ak(e)) return t;
  }
  function CR(t, e) {
    if (t === "change") return e;
  }
  var _k = !1;
  bo &&
    (bo
      ? ((Nd = "oninput" in document),
        Nd ||
          ((Am = document.createElement("div")),
          Am.setAttribute("oninput", "return;"),
          (Nd = typeof Am.oninput == "function")),
        (Md = Nd))
      : (Md = !1),
    (_k = Md && (!document.documentMode || 9 < document.documentMode)));
  var Md, Nd, Am;
  function px() {
    nc && (nc.detachEvent("onpropertychange", Bk), (hc = nc = null));
  }
  function Bk(t) {
    if (t.propertyName === "value" && If(hc)) {
      var e = [];
      (Dk(e, hc, t, Hg(t)), gk(wR, e));
    }
  }
  function IR(t, e, n) {
    t === "focusin"
      ? (px(), (nc = e), (hc = n), nc.attachEvent("onpropertychange", Bk))
      : t === "focusout" && px();
  }
  function ER(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return If(hc);
  }
  function LR(t, e) {
    if (t === "click") return If(e);
  }
  function TR(t, e) {
    if (t === "input" || t === "change") return If(e);
  }
  function AR(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Mr = typeof Object.is == "function" ? Object.is : AR;
  function mc(t, e) {
    if (Mr(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var n = Object.keys(t),
      r = Object.keys(e);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var o = n[r];
      if (!qm.call(e, o) || !Mr(t[o], e[o])) return !1;
    }
    return !0;
  }
  function hx(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function mx(t, e) {
    var n = hx(t);
    t = 0;
    for (var r; n;) {
      if (n.nodeType === 3) {
        if (((r = t + n.textContent.length), t <= e && r >= e))
          return { node: n, offset: e - t };
        t = r;
      }
      e: {
        for (; n;) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = hx(n);
    }
  }
  function Fk(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? Fk(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function zk() {
    for (var t = window, e = Yd(); e instanceof t.HTMLIFrameElement;) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Yd(t.document);
    }
    return e;
  }
  function Jg(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  function MR(t) {
    var e = zk(),
      n = t.focusedElem,
      r = t.selectionRange;
    if (
      e !== n &&
      n &&
      n.ownerDocument &&
      Fk(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && Jg(n)) {
        if (
          ((e = r.start),
          (t = r.end),
          t === void 0 && (t = e),
          "selectionStart" in n)
        )
          ((n.selectionStart = e),
            (n.selectionEnd = Math.min(t, n.value.length)));
        else if (
          ((t = ((e = n.ownerDocument || document) && e.defaultView) || window),
          t.getSelection)
        ) {
          t = t.getSelection();
          var o = n.textContent.length,
            a = Math.min(r.start, o);
          ((r = r.end === void 0 ? a : Math.min(r.end, o)),
            !t.extend && a > r && ((o = r), (r = a), (a = o)),
            (o = mx(n, a)));
          var i = mx(n, r);
          o &&
            i &&
            (t.rangeCount !== 1 ||
              t.anchorNode !== o.node ||
              t.anchorOffset !== o.offset ||
              t.focusNode !== i.node ||
              t.focusOffset !== i.offset) &&
            ((e = e.createRange()),
            e.setStart(o.node, o.offset),
            t.removeAllRanges(),
            a > r
              ? (t.addRange(e), t.extend(i.node, i.offset))
              : (e.setEnd(i.node, i.offset), t.addRange(e)));
        }
      }
      for (e = [], t = n; (t = t.parentNode);)
        t.nodeType === 1 &&
          e.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < e.length; n++)
        ((t = e[n]),
          (t.element.scrollLeft = t.left),
          (t.element.scrollTop = t.top));
    }
  }
  var NR = bo && "documentMode" in document && 11 >= document.documentMode,
    cs = null,
    lg = null,
    rc = null,
    cg = !1;
  function gx(t, e, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    cg ||
      cs == null ||
      cs !== Yd(r) ||
      ((r = cs),
      "selectionStart" in r && Jg(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (rc && mc(rc, r)) ||
        ((rc = r),
        (r = af(lg, "onSelect")),
        0 < r.length &&
          ((e = new Kg("onSelect", "select", null, e, n)),
          t.push({ event: e, listeners: r }),
          (e.target = cs))));
  }
  function Rd(t, e) {
    var n = {};
    return (
      (n[t.toLowerCase()] = e.toLowerCase()),
      (n["Webkit" + t] = "webkit" + e),
      (n["Moz" + t] = "moz" + e),
      n
    );
  }
  var us = {
      animationend: Rd("Animation", "AnimationEnd"),
      animationiteration: Rd("Animation", "AnimationIteration"),
      animationstart: Rd("Animation", "AnimationStart"),
      transitionend: Rd("Transition", "TransitionEnd"),
    },
    Mm = {},
    Uk = {};
  bo &&
    ((Uk = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete us.animationend.animation,
      delete us.animationiteration.animation,
      delete us.animationstart.animation),
    "TransitionEvent" in window || delete us.transitionend.transition);
  function Ef(t) {
    if (Mm[t]) return Mm[t];
    if (!us[t]) return t;
    var e = us[t],
      n;
    for (n in e) if (e.hasOwnProperty(n) && n in Uk) return (Mm[t] = e[n]);
    return t;
  }
  var Hk = Ef("animationend"),
    $k = Ef("animationiteration"),
    qk = Ef("animationstart"),
    Wk = Ef("transitionend"),
    Vk = new Map(),
    yx =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function la(t, e) {
    (Vk.set(t, e), ri(e, [t]));
  }
  for (Od = 0; Od < yx.length; Od++)
    ((Pd = yx[Od]),
      (bx = Pd.toLowerCase()),
      (vx = Pd[0].toUpperCase() + Pd.slice(1)),
      la(bx, "on" + vx));
  var Pd, bx, vx, Od;
  la(Hk, "onAnimationEnd");
  la($k, "onAnimationIteration");
  la(qk, "onAnimationStart");
  la("dblclick", "onDoubleClick");
  la("focusin", "onFocus");
  la("focusout", "onBlur");
  la(Wk, "onTransitionEnd");
  Cs("onMouseEnter", ["mouseout", "mouseover"]);
  Cs("onMouseLeave", ["mouseout", "mouseover"]);
  Cs("onPointerEnter", ["pointerout", "pointerover"]);
  Cs("onPointerLeave", ["pointerout", "pointerover"]);
  ri(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(
      " ",
    ),
  );
  ri(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " ",
    ),
  );
  ri("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  ri(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" "),
  );
  ri(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" "),
  );
  ri(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
  );
  var Yl =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    RR = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Yl),
    );
  function xx(t, e, n) {
    var r = t.type || "unknown-event";
    ((t.currentTarget = n), RN(r, e, void 0, t), (t.currentTarget = null));
  }
  function jk(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var r = t[n],
        o = r.event;
      r = r.listeners;
      e: {
        var a = void 0;
        if (e)
          for (var i = r.length - 1; 0 <= i; i--) {
            var s = r[i],
              l = s.instance,
              u = s.currentTarget;
            if (((s = s.listener), l !== a && o.isPropagationStopped()))
              break e;
            (xx(o, s, u), (a = l));
          }
        else
          for (i = 0; i < r.length; i++) {
            if (
              ((s = r[i]),
              (l = s.instance),
              (u = s.currentTarget),
              (s = s.listener),
              l !== a && o.isPropagationStopped())
            )
              break e;
            (xx(o, s, u), (a = l));
          }
      }
    }
    if (ef) throw ((t = og), (ef = !1), (og = null), t);
  }
  function at(t, e) {
    var n = e[hg];
    n === void 0 && (n = e[hg] = new Set());
    var r = t + "__bubble";
    n.has(r) || (Kk(e, t, 2, !1), n.add(r));
  }
  function Nm(t, e, n) {
    var r = 0;
    (e && (r |= 4), Kk(n, t, r, e));
  }
  var Dd = "_reactListening" + Math.random().toString(36).slice(2);
  function gc(t) {
    if (!t[Dd]) {
      ((t[Dd] = !0),
        ek.forEach(function (n) {
          n !== "selectionchange" && (RR.has(n) || Nm(n, !1, t), Nm(n, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Dd] || ((e[Dd] = !0), Nm("selectionchange", !1, e));
    }
  }
  function Kk(t, e, n, r) {
    switch (Mk(e)) {
      case 1:
        var o = GN;
        break;
      case 4:
        o = XN;
        break;
      default:
        o = Vg;
    }
    ((n = o.bind(null, e, n, t)),
      (o = void 0),
      !rg ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (o = !0),
      r
        ? o !== void 0
          ? t.addEventListener(e, n, { capture: !0, passive: o })
          : t.addEventListener(e, n, !0)
        : o !== void 0
          ? t.addEventListener(e, n, { passive: o })
          : t.addEventListener(e, n, !1));
  }
  function Rm(t, e, n, r, o) {
    var a = r;
    if (!(e & 1) && !(e & 2) && r !== null)
      e: for (;;) {
        if (r === null) return;
        var i = r.tag;
        if (i === 3 || i === 4) {
          var s = r.stateNode.containerInfo;
          if (s === o || (s.nodeType === 8 && s.parentNode === o)) break;
          if (i === 4)
            for (i = r.return; i !== null;) {
              var l = i.tag;
              if (
                (l === 3 || l === 4) &&
                ((l = i.stateNode.containerInfo),
                l === o || (l.nodeType === 8 && l.parentNode === o))
              )
                return;
              i = i.return;
            }
          for (; s !== null;) {
            if (((i = Ka(s)), i === null)) return;
            if (((l = i.tag), l === 5 || l === 6)) {
              r = a = i;
              continue e;
            }
            s = s.parentNode;
          }
        }
        r = r.return;
      }
    gk(function () {
      var u = a,
        c = Hg(n),
        d = [];
      e: {
        var f = Vk.get(t);
        if (f !== void 0) {
          var p = Kg,
            h = t;
          switch (t) {
            case "keypress":
              if (Wd(n) === 0) break e;
            case "keydown":
            case "keyup":
              p = uR;
              break;
            case "focusin":
              ((h = "focus"), (p = Tm));
              break;
            case "focusout":
              ((h = "blur"), (p = Tm));
              break;
            case "beforeblur":
            case "afterblur":
              p = Tm;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              p = sx;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              p = YN;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              p = pR;
              break;
            case Hk:
            case $k:
            case qk:
              p = tR;
              break;
            case Wk:
              p = mR;
              break;
            case "scroll":
              p = JN;
              break;
            case "wheel":
              p = yR;
              break;
            case "copy":
            case "cut":
            case "paste":
              p = rR;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              p = cx;
          }
          var m = (e & 4) !== 0,
            b = !m && t === "scroll",
            g = m ? (f !== null ? f + "Capture" : null) : f;
          m = [];
          for (var v = u, x; v !== null;) {
            x = v;
            var S = x.stateNode;
            if (
              (x.tag === 5 &&
                S !== null &&
                ((x = S),
                g !== null &&
                  ((S = uc(v, g)), S != null && m.push(yc(v, S, x)))),
              b)
            )
              break;
            v = v.return;
          }
          0 < m.length &&
            ((f = new p(f, h, null, n, c)), d.push({ event: f, listeners: m }));
        }
      }
      if (!(e & 7)) {
        e: {
          if (
            ((f = t === "mouseover" || t === "pointerover"),
            (p = t === "mouseout" || t === "pointerout"),
            f &&
              n !== tg &&
              (h = n.relatedTarget || n.fromElement) &&
              (Ka(h) || h[vo]))
          )
            break e;
          if (
            (p || f) &&
            ((f =
              c.window === c
                ? c
                : (f = c.ownerDocument)
                  ? f.defaultView || f.parentWindow
                  : window),
            p
              ? ((h = n.relatedTarget || n.toElement),
                (p = u),
                (h = h ? Ka(h) : null),
                h !== null &&
                  ((b = oi(h)), h !== b || (h.tag !== 5 && h.tag !== 6)) &&
                  (h = null))
              : ((p = null), (h = u)),
            p !== h)
          ) {
            if (
              ((m = sx),
              (S = "onMouseLeave"),
              (g = "onMouseEnter"),
              (v = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((m = cx),
                (S = "onPointerLeave"),
                (g = "onPointerEnter"),
                (v = "pointer")),
              (b = p == null ? f : ds(p)),
              (x = h == null ? f : ds(h)),
              (f = new m(S, v + "leave", p, n, c)),
              (f.target = b),
              (f.relatedTarget = x),
              (S = null),
              Ka(c) === u &&
                ((m = new m(g, v + "enter", h, n, c)),
                (m.target = x),
                (m.relatedTarget = b),
                (S = m)),
              (b = S),
              p && h)
            )
              t: {
                for (m = p, g = h, v = 0, x = m; x; x = as(x)) v++;
                for (x = 0, S = g; S; S = as(S)) x++;
                for (; 0 < v - x;) ((m = as(m)), v--);
                for (; 0 < x - v;) ((g = as(g)), x--);
                for (; v--;) {
                  if (m === g || (g !== null && m === g.alternate)) break t;
                  ((m = as(m)), (g = as(g)));
                }
                m = null;
              }
            else m = null;
            (p !== null && kx(d, f, p, m, !1),
              h !== null && b !== null && kx(d, b, h, m, !0));
          }
        }
        e: {
          if (
            ((f = u ? ds(u) : window),
            (p = f.nodeName && f.nodeName.toLowerCase()),
            p === "select" || (p === "input" && f.type === "file"))
          )
            var I = CR;
          else if (fx(f))
            if (_k) I = TR;
            else {
              I = ER;
              var M = IR;
            }
          else
            (p = f.nodeName) &&
              p.toLowerCase() === "input" &&
              (f.type === "checkbox" || f.type === "radio") &&
              (I = LR);
          if (I && (I = I(t, u))) {
            Dk(d, I, n, c);
            break e;
          }
          (M && M(t, f, u),
            t === "focusout" &&
              (M = f._wrapperState) &&
              M.controlled &&
              f.type === "number" &&
              Jm(f, "number", f.value));
        }
        switch (((M = u ? ds(u) : window), t)) {
          case "focusin":
            (fx(M) || M.contentEditable === "true") &&
              ((cs = M), (lg = u), (rc = null));
            break;
          case "focusout":
            rc = lg = cs = null;
            break;
          case "mousedown":
            cg = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((cg = !1), gx(d, n, c));
            break;
          case "selectionchange":
            if (NR) break;
          case "keydown":
          case "keyup":
            gx(d, n, c);
        }
        var A;
        if (Xg)
          e: {
            switch (t) {
              case "compositionstart":
                var R = "onCompositionStart";
                break e;
              case "compositionend":
                R = "onCompositionEnd";
                break e;
              case "compositionupdate":
                R = "onCompositionUpdate";
                break e;
            }
            R = void 0;
          }
        else
          ls
            ? Ok(t, n) && (R = "onCompositionEnd")
            : t === "keydown" &&
              n.keyCode === 229 &&
              (R = "onCompositionStart");
        (R &&
          (Rk &&
            n.locale !== "ko" &&
            (ls || R !== "onCompositionStart"
              ? R === "onCompositionEnd" && ls && (A = Nk())
              : ((Jo = c),
                (jg = "value" in Jo ? Jo.value : Jo.textContent),
                (ls = !0))),
          (M = af(u, R)),
          0 < M.length &&
            ((R = new lx(R, t, null, n, c)),
            d.push({ event: R, listeners: M }),
            A ? (R.data = A) : ((A = Pk(n)), A !== null && (R.data = A)))),
          (A = vR ? xR(t, n) : kR(t, n)) &&
            ((u = af(u, "onBeforeInput")),
            0 < u.length &&
              ((c = new lx("onBeforeInput", "beforeinput", null, n, c)),
              d.push({ event: c, listeners: u }),
              (c.data = A))));
      }
      jk(d, e);
    });
  }
  function yc(t, e, n) {
    return { instance: t, listener: e, currentTarget: n };
  }
  function af(t, e) {
    for (var n = e + "Capture", r = []; t !== null;) {
      var o = t,
        a = o.stateNode;
      (o.tag === 5 &&
        a !== null &&
        ((o = a),
        (a = uc(t, n)),
        a != null && r.unshift(yc(t, a, o)),
        (a = uc(t, e)),
        a != null && r.push(yc(t, a, o))),
        (t = t.return));
    }
    return r;
  }
  function as(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5);
    return t || null;
  }
  function kx(t, e, n, r, o) {
    for (var a = e._reactName, i = []; n !== null && n !== r;) {
      var s = n,
        l = s.alternate,
        u = s.stateNode;
      if (l !== null && l === r) break;
      (s.tag === 5 &&
        u !== null &&
        ((s = u),
        o
          ? ((l = uc(n, a)), l != null && i.unshift(yc(n, l, s)))
          : o || ((l = uc(n, a)), l != null && i.push(yc(n, l, s)))),
        (n = n.return));
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var OR = /\r\n?/g,
    PR = /\u0000|\uFFFD/g;
  function Sx(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        OR,
        `
`,
      )
      .replace(PR, "");
  }
  function _d(t, e, n) {
    if (((e = Sx(e)), Sx(t) !== e && n)) throw Error(W(425));
  }
  function sf() {}
  var ug = null,
    dg = null;
  function fg(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var pg = typeof setTimeout == "function" ? setTimeout : void 0,
    DR = typeof clearTimeout == "function" ? clearTimeout : void 0,
    wx = typeof Promise == "function" ? Promise : void 0,
    _R =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof wx < "u"
          ? function (t) {
              return wx.resolve(null).then(t).catch(BR);
            }
          : pg;
  function BR(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Om(t, e) {
    var n = e,
      r = 0;
    do {
      var o = n.nextSibling;
      if ((t.removeChild(n), o && o.nodeType === 8))
        if (((n = o.data), n === "/$")) {
          if (r === 0) {
            (t.removeChild(o), pc(e));
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = o;
    } while (n);
    pc(e);
  }
  function ta(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (((e = t.data), e === "$" || e === "$!" || e === "$?")) break;
        if (e === "/$") return null;
      }
    }
    return t;
  }
  function Cx(t) {
    t = t.previousSibling;
    for (var e = 0; t;) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (e === 0) return t;
          e--;
        } else n === "/$" && e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  var Rs = Math.random().toString(36).slice(2),
    Wr = "__reactFiber$" + Rs,
    bc = "__reactProps$" + Rs,
    vo = "__reactContainer$" + Rs,
    hg = "__reactEvents$" + Rs,
    FR = "__reactListeners$" + Rs,
    zR = "__reactHandles$" + Rs;
  function Ka(t) {
    var e = t[Wr];
    if (e) return e;
    for (var n = t.parentNode; n;) {
      if ((e = n[vo] || n[Wr])) {
        if (
          ((n = e.alternate),
          e.child !== null || (n !== null && n.child !== null))
        )
          for (t = Cx(t); t !== null;) {
            if ((n = t[Wr])) return n;
            t = Cx(t);
          }
        return e;
      }
      ((t = n), (n = t.parentNode));
    }
    return null;
  }
  function Lc(t) {
    return (
      (t = t[Wr] || t[vo]),
      !t || (t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3)
        ? null
        : t
    );
  }
  function ds(t) {
    if (t.tag === 5 || t.tag === 6) return t.stateNode;
    throw Error(W(33));
  }
  function Lf(t) {
    return t[bc] || null;
  }
  var mg = [],
    fs = -1;
  function ca(t) {
    return { current: t };
  }
  function it(t) {
    0 > fs || ((t.current = mg[fs]), (mg[fs] = null), fs--);
  }
  function et(t, e) {
    (fs++, (mg[fs] = t.current), (t.current = e));
  }
  var sa = {},
    un = ca(sa),
    Fn = ca(!1),
    Ya = sa;
  function Is(t, e) {
    var n = t.type.contextTypes;
    if (!n) return sa;
    var r = t.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === e)
      return r.__reactInternalMemoizedMaskedChildContext;
    var o = {},
      a;
    for (a in n) o[a] = e[a];
    return (
      r &&
        ((t = t.stateNode),
        (t.__reactInternalMemoizedUnmaskedChildContext = e),
        (t.__reactInternalMemoizedMaskedChildContext = o)),
      o
    );
  }
  function zn(t) {
    return ((t = t.childContextTypes), t != null);
  }
  function lf() {
    (it(Fn), it(un));
  }
  function Ix(t, e, n) {
    if (un.current !== sa) throw Error(W(168));
    (et(un, e), et(Fn, n));
  }
  function Gk(t, e, n) {
    var r = t.stateNode;
    if (((e = e.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var o in r) if (!(o in e)) throw Error(W(108, IN(t) || "Unknown", o));
    return bt({}, n, r);
  }
  function cf(t) {
    return (
      (t =
        ((t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext) ||
        sa),
      (Ya = un.current),
      et(un, t),
      et(Fn, Fn.current),
      !0
    );
  }
  function Ex(t, e, n) {
    var r = t.stateNode;
    if (!r) throw Error(W(169));
    (n
      ? ((t = Gk(t, e, Ya)),
        (r.__reactInternalMemoizedMergedChildContext = t),
        it(Fn),
        it(un),
        et(un, t))
      : it(Fn),
      et(Fn, n));
  }
  var ho = null,
    Tf = !1,
    Pm = !1;
  function Xk(t) {
    ho === null ? (ho = [t]) : ho.push(t);
  }
  function UR(t) {
    ((Tf = !0), Xk(t));
  }
  function ua() {
    if (!Pm && ho !== null) {
      Pm = !0;
      var t = 0,
        e = qe;
      try {
        var n = ho;
        for (qe = 1; t < n.length; t++) {
          var r = n[t];
          do r = r(!0);
          while (r !== null);
        }
        ((ho = null), (Tf = !1));
      } catch (o) {
        throw (ho !== null && (ho = ho.slice(t + 1)), xk($g, ua), o);
      } finally {
        ((qe = e), (Pm = !1));
      }
    }
    return null;
  }
  var ps = [],
    hs = 0,
    uf = null,
    df = 0,
    lr = [],
    cr = 0,
    Za = null,
    mo = 1,
    go = "";
  function Va(t, e) {
    ((ps[hs++] = df), (ps[hs++] = uf), (uf = t), (df = e));
  }
  function Jk(t, e, n) {
    ((lr[cr++] = mo), (lr[cr++] = go), (lr[cr++] = Za), (Za = t));
    var r = mo;
    t = go;
    var o = 32 - Tr(r) - 1;
    ((r &= ~(1 << o)), (n += 1));
    var a = 32 - Tr(e) + o;
    if (30 < a) {
      var i = o - (o % 5);
      ((a = (r & ((1 << i) - 1)).toString(32)),
        (r >>= i),
        (o -= i),
        (mo = (1 << (32 - Tr(e) + o)) | (n << o) | r),
        (go = a + t));
    } else ((mo = (1 << a) | (n << o) | r), (go = t));
  }
  function Qg(t) {
    t.return !== null && (Va(t, 1), Jk(t, 1, 0));
  }
  function Yg(t) {
    for (; t === uf;)
      ((uf = ps[--hs]), (ps[hs] = null), (df = ps[--hs]), (ps[hs] = null));
    for (; t === Za;)
      ((Za = lr[--cr]),
        (lr[cr] = null),
        (go = lr[--cr]),
        (lr[cr] = null),
        (mo = lr[--cr]),
        (lr[cr] = null));
  }
  var Jn = null,
    Xn = null,
    pt = !1,
    Lr = null;
  function Qk(t, e) {
    var n = ur(5, null, null, 0);
    ((n.elementType = "DELETED"),
      (n.stateNode = e),
      (n.return = t),
      (e = t.deletions),
      e === null ? ((t.deletions = [n]), (t.flags |= 16)) : e.push(n));
  }
  function Lx(t, e) {
    switch (t.tag) {
      case 5:
        var n = t.type;
        return (
          (e =
            e.nodeType !== 1 || n.toLowerCase() !== e.nodeName.toLowerCase()
              ? null
              : e),
          e !== null
            ? ((t.stateNode = e), (Jn = t), (Xn = ta(e.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (e = t.pendingProps === "" || e.nodeType !== 3 ? null : e),
          e !== null ? ((t.stateNode = e), (Jn = t), (Xn = null), !0) : !1
        );
      case 13:
        return (
          (e = e.nodeType !== 8 ? null : e),
          e !== null
            ? ((n = Za !== null ? { id: mo, overflow: go } : null),
              (t.memoizedState = {
                dehydrated: e,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = ur(18, null, null, 0)),
              (n.stateNode = e),
              (n.return = t),
              (t.child = n),
              (Jn = t),
              (Xn = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function gg(t) {
    return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
  }
  function yg(t) {
    if (pt) {
      var e = Xn;
      if (e) {
        var n = e;
        if (!Lx(t, e)) {
          if (gg(t)) throw Error(W(418));
          e = ta(n.nextSibling);
          var r = Jn;
          e && Lx(t, e)
            ? Qk(r, n)
            : ((t.flags = (t.flags & -4097) | 2), (pt = !1), (Jn = t));
        }
      } else {
        if (gg(t)) throw Error(W(418));
        ((t.flags = (t.flags & -4097) | 2), (pt = !1), (Jn = t));
      }
    }
  }
  function Tx(t) {
    for (
      t = t.return;
      t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13;
    )
      t = t.return;
    Jn = t;
  }
  function Bd(t) {
    if (t !== Jn) return !1;
    if (!pt) return (Tx(t), (pt = !0), !1);
    var e;
    if (
      ((e = t.tag !== 3) &&
        !(e = t.tag !== 5) &&
        ((e = t.type),
        (e = e !== "head" && e !== "body" && !fg(t.type, t.memoizedProps))),
      e && (e = Xn))
    ) {
      if (gg(t)) throw (Yk(), Error(W(418)));
      for (; e;) (Qk(t, e), (e = ta(e.nextSibling)));
    }
    if ((Tx(t), t.tag === 13)) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(W(317));
      e: {
        for (t = t.nextSibling, e = 0; t;) {
          if (t.nodeType === 8) {
            var n = t.data;
            if (n === "/$") {
              if (e === 0) {
                Xn = ta(t.nextSibling);
                break e;
              }
              e--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || e++;
          }
          t = t.nextSibling;
        }
        Xn = null;
      }
    } else Xn = Jn ? ta(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Yk() {
    for (var t = Xn; t;) t = ta(t.nextSibling);
  }
  function Es() {
    ((Xn = Jn = null), (pt = !1));
  }
  function Zg(t) {
    Lr === null ? (Lr = [t]) : Lr.push(t);
  }
  var HR = So.ReactCurrentBatchConfig;
  function Vl(t, e, n) {
    if (
      ((t = n.ref),
      t !== null && typeof t != "function" && typeof t != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(W(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(W(147, t));
        var o = r,
          a = "" + t;
        return e !== null &&
          e.ref !== null &&
          typeof e.ref == "function" &&
          e.ref._stringRef === a
          ? e.ref
          : ((e = function (i) {
              var s = o.refs;
              i === null ? delete s[a] : (s[a] = i);
            }),
            (e._stringRef = a),
            e);
      }
      if (typeof t != "string") throw Error(W(284));
      if (!n._owner) throw Error(W(290, t));
    }
    return t;
  }
  function Fd(t, e) {
    throw (
      (t = Object.prototype.toString.call(e)),
      Error(
        W(
          31,
          t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t,
        ),
      )
    );
  }
  function Ax(t) {
    var e = t._init;
    return e(t._payload);
  }
  function Zk(t) {
    function e(g, v) {
      if (t) {
        var x = g.deletions;
        x === null ? ((g.deletions = [v]), (g.flags |= 16)) : x.push(v);
      }
    }
    function n(g, v) {
      if (!t) return null;
      for (; v !== null;) (e(g, v), (v = v.sibling));
      return null;
    }
    function r(g, v) {
      for (g = new Map(); v !== null;)
        (v.key !== null ? g.set(v.key, v) : g.set(v.index, v), (v = v.sibling));
      return g;
    }
    function o(g, v) {
      return ((g = aa(g, v)), (g.index = 0), (g.sibling = null), g);
    }
    function a(g, v, x) {
      return (
        (g.index = x),
        t
          ? ((x = g.alternate),
            x !== null
              ? ((x = x.index), x < v ? ((g.flags |= 2), v) : x)
              : ((g.flags |= 2), v))
          : ((g.flags |= 1048576), v)
      );
    }
    function i(g) {
      return (t && g.alternate === null && (g.flags |= 2), g);
    }
    function s(g, v, x, S) {
      return v === null || v.tag !== 6
        ? ((v = Hm(x, g.mode, S)), (v.return = g), v)
        : ((v = o(v, x)), (v.return = g), v);
    }
    function l(g, v, x, S) {
      var I = x.type;
      return I === ss
        ? c(g, v, x.props.children, S, x.key)
        : v !== null &&
            (v.elementType === I ||
              (typeof I == "object" &&
                I !== null &&
                I.$$typeof === jo &&
                Ax(I) === v.type))
          ? ((S = o(v, x.props)), (S.ref = Vl(g, v, x)), (S.return = g), S)
          : ((S = Qd(x.type, x.key, x.props, null, g.mode, S)),
            (S.ref = Vl(g, v, x)),
            (S.return = g),
            S);
    }
    function u(g, v, x, S) {
      return v === null ||
        v.tag !== 4 ||
        v.stateNode.containerInfo !== x.containerInfo ||
        v.stateNode.implementation !== x.implementation
        ? ((v = $m(x, g.mode, S)), (v.return = g), v)
        : ((v = o(v, x.children || [])), (v.return = g), v);
    }
    function c(g, v, x, S, I) {
      return v === null || v.tag !== 7
        ? ((v = Qa(x, g.mode, S, I)), (v.return = g), v)
        : ((v = o(v, x)), (v.return = g), v);
    }
    function d(g, v, x) {
      if ((typeof v == "string" && v !== "") || typeof v == "number")
        return ((v = Hm("" + v, g.mode, x)), (v.return = g), v);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case wd:
            return (
              (x = Qd(v.type, v.key, v.props, null, g.mode, x)),
              (x.ref = Vl(g, null, v)),
              (x.return = g),
              x
            );
          case is:
            return ((v = $m(v, g.mode, x)), (v.return = g), v);
          case jo:
            var S = v._init;
            return d(g, S(v._payload), x);
        }
        if (Jl(v) || Hl(v))
          return ((v = Qa(v, g.mode, x, null)), (v.return = g), v);
        Fd(g, v);
      }
      return null;
    }
    function f(g, v, x, S) {
      var I = v !== null ? v.key : null;
      if ((typeof x == "string" && x !== "") || typeof x == "number")
        return I !== null ? null : s(g, v, "" + x, S);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case wd:
            return x.key === I ? l(g, v, x, S) : null;
          case is:
            return x.key === I ? u(g, v, x, S) : null;
          case jo:
            return ((I = x._init), f(g, v, I(x._payload), S));
        }
        if (Jl(x) || Hl(x)) return I !== null ? null : c(g, v, x, S, null);
        Fd(g, x);
      }
      return null;
    }
    function p(g, v, x, S, I) {
      if ((typeof S == "string" && S !== "") || typeof S == "number")
        return ((g = g.get(x) || null), s(v, g, "" + S, I));
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case wd:
            return (
              (g = g.get(S.key === null ? x : S.key) || null),
              l(v, g, S, I)
            );
          case is:
            return (
              (g = g.get(S.key === null ? x : S.key) || null),
              u(v, g, S, I)
            );
          case jo:
            var M = S._init;
            return p(g, v, x, M(S._payload), I);
        }
        if (Jl(S) || Hl(S))
          return ((g = g.get(x) || null), c(v, g, S, I, null));
        Fd(v, S);
      }
      return null;
    }
    function h(g, v, x, S) {
      for (
        var I = null, M = null, A = v, R = (v = 0), z = null;
        A !== null && R < x.length;
        R++
      ) {
        A.index > R ? ((z = A), (A = null)) : (z = A.sibling);
        var P = f(g, A, x[R], S);
        if (P === null) {
          A === null && (A = z);
          break;
        }
        (t && A && P.alternate === null && e(g, A),
          (v = a(P, v, R)),
          M === null ? (I = P) : (M.sibling = P),
          (M = P),
          (A = z));
      }
      if (R === x.length) return (n(g, A), pt && Va(g, R), I);
      if (A === null) {
        for (; R < x.length; R++)
          ((A = d(g, x[R], S)),
            A !== null &&
              ((v = a(A, v, R)),
              M === null ? (I = A) : (M.sibling = A),
              (M = A)));
        return (pt && Va(g, R), I);
      }
      for (A = r(g, A); R < x.length; R++)
        ((z = p(A, g, R, x[R], S)),
          z !== null &&
            (t && z.alternate !== null && A.delete(z.key === null ? R : z.key),
            (v = a(z, v, R)),
            M === null ? (I = z) : (M.sibling = z),
            (M = z)));
      return (
        t &&
          A.forEach(function (Q) {
            return e(g, Q);
          }),
        pt && Va(g, R),
        I
      );
    }
    function m(g, v, x, S) {
      var I = Hl(x);
      if (typeof I != "function") throw Error(W(150));
      if (((x = I.call(x)), x == null)) throw Error(W(151));
      for (
        var M = (I = null), A = v, R = (v = 0), z = null, P = x.next();
        A !== null && !P.done;
        R++, P = x.next()
      ) {
        A.index > R ? ((z = A), (A = null)) : (z = A.sibling);
        var Q = f(g, A, P.value, S);
        if (Q === null) {
          A === null && (A = z);
          break;
        }
        (t && A && Q.alternate === null && e(g, A),
          (v = a(Q, v, R)),
          M === null ? (I = Q) : (M.sibling = Q),
          (M = Q),
          (A = z));
      }
      if (P.done) return (n(g, A), pt && Va(g, R), I);
      if (A === null) {
        for (; !P.done; R++, P = x.next())
          ((P = d(g, P.value, S)),
            P !== null &&
              ((v = a(P, v, R)),
              M === null ? (I = P) : (M.sibling = P),
              (M = P)));
        return (pt && Va(g, R), I);
      }
      for (A = r(g, A); !P.done; R++, P = x.next())
        ((P = p(A, g, R, P.value, S)),
          P !== null &&
            (t && P.alternate !== null && A.delete(P.key === null ? R : P.key),
            (v = a(P, v, R)),
            M === null ? (I = P) : (M.sibling = P),
            (M = P)));
      return (
        t &&
          A.forEach(function (ne) {
            return e(g, ne);
          }),
        pt && Va(g, R),
        I
      );
    }
    function b(g, v, x, S) {
      if (
        (typeof x == "object" &&
          x !== null &&
          x.type === ss &&
          x.key === null &&
          (x = x.props.children),
        typeof x == "object" && x !== null)
      ) {
        switch (x.$$typeof) {
          case wd:
            e: {
              for (var I = x.key, M = v; M !== null;) {
                if (M.key === I) {
                  if (((I = x.type), I === ss)) {
                    if (M.tag === 7) {
                      (n(g, M.sibling),
                        (v = o(M, x.props.children)),
                        (v.return = g),
                        (g = v));
                      break e;
                    }
                  } else if (
                    M.elementType === I ||
                    (typeof I == "object" &&
                      I !== null &&
                      I.$$typeof === jo &&
                      Ax(I) === M.type)
                  ) {
                    (n(g, M.sibling),
                      (v = o(M, x.props)),
                      (v.ref = Vl(g, M, x)),
                      (v.return = g),
                      (g = v));
                    break e;
                  }
                  n(g, M);
                  break;
                } else e(g, M);
                M = M.sibling;
              }
              x.type === ss
                ? ((v = Qa(x.props.children, g.mode, S, x.key)),
                  (v.return = g),
                  (g = v))
                : ((S = Qd(x.type, x.key, x.props, null, g.mode, S)),
                  (S.ref = Vl(g, v, x)),
                  (S.return = g),
                  (g = S));
            }
            return i(g);
          case is:
            e: {
              for (M = x.key; v !== null;) {
                if (v.key === M)
                  if (
                    v.tag === 4 &&
                    v.stateNode.containerInfo === x.containerInfo &&
                    v.stateNode.implementation === x.implementation
                  ) {
                    (n(g, v.sibling),
                      (v = o(v, x.children || [])),
                      (v.return = g),
                      (g = v));
                    break e;
                  } else {
                    n(g, v);
                    break;
                  }
                else e(g, v);
                v = v.sibling;
              }
              ((v = $m(x, g.mode, S)), (v.return = g), (g = v));
            }
            return i(g);
          case jo:
            return ((M = x._init), b(g, v, M(x._payload), S));
        }
        if (Jl(x)) return h(g, v, x, S);
        if (Hl(x)) return m(g, v, x, S);
        Fd(g, x);
      }
      return (typeof x == "string" && x !== "") || typeof x == "number"
        ? ((x = "" + x),
          v !== null && v.tag === 6
            ? (n(g, v.sibling), (v = o(v, x)), (v.return = g), (g = v))
            : (n(g, v), (v = Hm(x, g.mode, S)), (v.return = g), (g = v)),
          i(g))
        : n(g, v);
    }
    return b;
  }
  var Ls = Zk(!0),
    eS = Zk(!1),
    ff = ca(null),
    pf = null,
    ms = null,
    ey = null;
  function ty() {
    ey = ms = pf = null;
  }
  function ny(t) {
    var e = ff.current;
    (it(ff), (t._currentValue = e));
  }
  function bg(t, e, n) {
    for (; t !== null;) {
      var r = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), r !== null && (r.childLanes |= e))
          : r !== null && (r.childLanes & e) !== e && (r.childLanes |= e),
        t === n)
      )
        break;
      t = t.return;
    }
  }
  function Ss(t, e) {
    ((pf = t),
      (ey = ms = null),
      (t = t.dependencies),
      t !== null &&
        t.firstContext !== null &&
        (t.lanes & e && (Bn = !0), (t.firstContext = null)));
  }
  function fr(t) {
    var e = t._currentValue;
    if (ey !== t)
      if (((t = { context: t, memoizedValue: e, next: null }), ms === null)) {
        if (pf === null) throw Error(W(308));
        ((ms = t), (pf.dependencies = { lanes: 0, firstContext: t }));
      } else ms = ms.next = t;
    return e;
  }
  var Ga = null;
  function ry(t) {
    Ga === null ? (Ga = [t]) : Ga.push(t);
  }
  function tS(t, e, n, r) {
    var o = e.interleaved;
    return (
      o === null ? ((n.next = n), ry(e)) : ((n.next = o.next), (o.next = n)),
      (e.interleaved = n),
      xo(t, r)
    );
  }
  function xo(t, e) {
    t.lanes |= e;
    var n = t.alternate;
    for (n !== null && (n.lanes |= e), n = t, t = t.return; t !== null;)
      ((t.childLanes |= e),
        (n = t.alternate),
        n !== null && (n.childLanes |= e),
        (n = t),
        (t = t.return));
    return n.tag === 3 ? n.stateNode : null;
  }
  var Ko = !1;
  function oy(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function nS(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          effects: t.effects,
        }));
  }
  function yo(t, e) {
    return {
      eventTime: t,
      lane: e,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function na(t, e, n) {
    var r = t.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), Pe & 2)) {
      var o = r.pending;
      return (
        o === null ? (e.next = e) : ((e.next = o.next), (o.next = e)),
        (r.pending = e),
        xo(t, n)
      );
    }
    return (
      (o = r.interleaved),
      o === null ? ((e.next = e), ry(r)) : ((e.next = o.next), (o.next = e)),
      (r.interleaved = e),
      xo(t, n)
    );
  }
  function Vd(t, e, n) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194240) !== 0))
    ) {
      var r = e.lanes;
      ((r &= t.pendingLanes), (n |= r), (e.lanes = n), qg(t, n));
    }
  }
  function Mx(t, e) {
    var n = t.updateQueue,
      r = t.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var o = null,
        a = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var i = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          (a === null ? (o = a = i) : (a = a.next = i), (n = n.next));
        } while (n !== null);
        a === null ? (o = a = e) : (a = a.next = e);
      } else o = a = e;
      ((n = {
        baseState: r.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: a,
        shared: r.shared,
        effects: r.effects,
      }),
        (t.updateQueue = n));
      return;
    }
    ((t = n.lastBaseUpdate),
      t === null ? (n.firstBaseUpdate = e) : (t.next = e),
      (n.lastBaseUpdate = e));
  }
  function hf(t, e, n, r) {
    var o = t.updateQueue;
    Ko = !1;
    var a = o.firstBaseUpdate,
      i = o.lastBaseUpdate,
      s = o.shared.pending;
    if (s !== null) {
      o.shared.pending = null;
      var l = s,
        u = l.next;
      ((l.next = null), i === null ? (a = u) : (i.next = u), (i = l));
      var c = t.alternate;
      c !== null &&
        ((c = c.updateQueue),
        (s = c.lastBaseUpdate),
        s !== i &&
          (s === null ? (c.firstBaseUpdate = u) : (s.next = u),
          (c.lastBaseUpdate = l)));
    }
    if (a !== null) {
      var d = o.baseState;
      ((i = 0), (c = u = l = null), (s = a));
      do {
        var f = s.lane,
          p = s.eventTime;
        if ((r & f) === f) {
          c !== null &&
            (c = c.next =
              {
                eventTime: p,
                lane: 0,
                tag: s.tag,
                payload: s.payload,
                callback: s.callback,
                next: null,
              });
          e: {
            var h = t,
              m = s;
            switch (((f = e), (p = n), m.tag)) {
              case 1:
                if (((h = m.payload), typeof h == "function")) {
                  d = h.call(p, d, f);
                  break e;
                }
                d = h;
                break e;
              case 3:
                h.flags = (h.flags & -65537) | 128;
              case 0:
                if (
                  ((h = m.payload),
                  (f = typeof h == "function" ? h.call(p, d, f) : h),
                  f == null)
                )
                  break e;
                d = bt({}, d, f);
                break e;
              case 2:
                Ko = !0;
            }
          }
          s.callback !== null &&
            s.lane !== 0 &&
            ((t.flags |= 64),
            (f = o.effects),
            f === null ? (o.effects = [s]) : f.push(s));
        } else
          ((p = {
            eventTime: p,
            lane: f,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null,
          }),
            c === null ? ((u = c = p), (l = d)) : (c = c.next = p),
            (i |= f));
        if (((s = s.next), s === null)) {
          if (((s = o.shared.pending), s === null)) break;
          ((f = s),
            (s = f.next),
            (f.next = null),
            (o.lastBaseUpdate = f),
            (o.shared.pending = null));
        }
      } while (!0);
      if (
        (c === null && (l = d),
        (o.baseState = l),
        (o.firstBaseUpdate = u),
        (o.lastBaseUpdate = c),
        (e = o.shared.interleaved),
        e !== null)
      ) {
        o = e;
        do ((i |= o.lane), (o = o.next));
        while (o !== e);
      } else a === null && (o.shared.lanes = 0);
      ((ti |= i), (t.lanes = i), (t.memoizedState = d));
    }
  }
  function Nx(t, e, n) {
    if (((t = e.effects), (e.effects = null), t !== null))
      for (e = 0; e < t.length; e++) {
        var r = t[e],
          o = r.callback;
        if (o !== null) {
          if (((r.callback = null), (r = n), typeof o != "function"))
            throw Error(W(191, o));
          o.call(r);
        }
      }
  }
  var Tc = {},
    jr = ca(Tc),
    vc = ca(Tc),
    xc = ca(Tc);
  function Xa(t) {
    if (t === Tc) throw Error(W(174));
    return t;
  }
  function ay(t, e) {
    switch ((et(xc, e), et(vc, t), et(jr, Tc), (t = e.nodeType), t)) {
      case 9:
      case 11:
        e = (e = e.documentElement) ? e.namespaceURI : Ym(null, "");
        break;
      default:
        ((t = t === 8 ? e.parentNode : e),
          (e = t.namespaceURI || null),
          (t = t.tagName),
          (e = Ym(e, t)));
    }
    (it(jr), et(jr, e));
  }
  function Ts() {
    (it(jr), it(vc), it(xc));
  }
  function rS(t) {
    Xa(xc.current);
    var e = Xa(jr.current),
      n = Ym(e, t.type);
    e !== n && (et(vc, t), et(jr, n));
  }
  function iy(t) {
    vc.current === t && (it(jr), it(vc));
  }
  var gt = ca(0);
  function mf(t) {
    for (var e = t; e !== null;) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
        if (e.flags & 128) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  var Dm = [];
  function sy() {
    for (var t = 0; t < Dm.length; t++)
      Dm[t]._workInProgressVersionPrimary = null;
    Dm.length = 0;
  }
  var jd = So.ReactCurrentDispatcher,
    _m = So.ReactCurrentBatchConfig,
    ei = 0,
    yt = null,
    zt = null,
    Vt = null,
    gf = !1,
    oc = !1,
    kc = 0,
    $R = 0;
  function sn() {
    throw Error(W(321));
  }
  function ly(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Mr(t[n], e[n])) return !1;
    return !0;
  }
  function cy(t, e, n, r, o, a) {
    if (
      ((ei = a),
      (yt = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (jd.current = t === null || t.memoizedState === null ? jR : KR),
      (t = n(r, o)),
      oc)
    ) {
      a = 0;
      do {
        if (((oc = !1), (kc = 0), 25 <= a)) throw Error(W(301));
        ((a += 1),
          (Vt = zt = null),
          (e.updateQueue = null),
          (jd.current = GR),
          (t = n(r, o)));
      } while (oc);
    }
    if (
      ((jd.current = yf),
      (e = zt !== null && zt.next !== null),
      (ei = 0),
      (Vt = zt = yt = null),
      (gf = !1),
      e)
    )
      throw Error(W(300));
    return t;
  }
  function uy() {
    var t = kc !== 0;
    return ((kc = 0), t);
  }
  function qr() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Vt === null ? (yt.memoizedState = Vt = t) : (Vt = Vt.next = t), Vt);
  }
  function pr() {
    if (zt === null) {
      var t = yt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = zt.next;
    var e = Vt === null ? yt.memoizedState : Vt.next;
    if (e !== null) ((Vt = e), (zt = t));
    else {
      if (t === null) throw Error(W(310));
      ((zt = t),
        (t = {
          memoizedState: zt.memoizedState,
          baseState: zt.baseState,
          baseQueue: zt.baseQueue,
          queue: zt.queue,
          next: null,
        }),
        Vt === null ? (yt.memoizedState = Vt = t) : (Vt = Vt.next = t));
    }
    return Vt;
  }
  function Sc(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Bm(t) {
    var e = pr(),
      n = e.queue;
    if (n === null) throw Error(W(311));
    n.lastRenderedReducer = t;
    var r = zt,
      o = r.baseQueue,
      a = n.pending;
    if (a !== null) {
      if (o !== null) {
        var i = o.next;
        ((o.next = a.next), (a.next = i));
      }
      ((r.baseQueue = o = a), (n.pending = null));
    }
    if (o !== null) {
      ((a = o.next), (r = r.baseState));
      var s = (i = null),
        l = null,
        u = a;
      do {
        var c = u.lane;
        if ((ei & c) === c)
          (l !== null &&
            (l = l.next =
              {
                lane: 0,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
            (r = u.hasEagerState ? u.eagerState : t(r, u.action)));
        else {
          var d = {
            lane: c,
            action: u.action,
            hasEagerState: u.hasEagerState,
            eagerState: u.eagerState,
            next: null,
          };
          (l === null ? ((s = l = d), (i = r)) : (l = l.next = d),
            (yt.lanes |= c),
            (ti |= c));
        }
        u = u.next;
      } while (u !== null && u !== a);
      (l === null ? (i = r) : (l.next = s),
        Mr(r, e.memoizedState) || (Bn = !0),
        (e.memoizedState = r),
        (e.baseState = i),
        (e.baseQueue = l),
        (n.lastRenderedState = r));
    }
    if (((t = n.interleaved), t !== null)) {
      o = t;
      do ((a = o.lane), (yt.lanes |= a), (ti |= a), (o = o.next));
      while (o !== t);
    } else o === null && (n.lanes = 0);
    return [e.memoizedState, n.dispatch];
  }
  function Fm(t) {
    var e = pr(),
      n = e.queue;
    if (n === null) throw Error(W(311));
    n.lastRenderedReducer = t;
    var r = n.dispatch,
      o = n.pending,
      a = e.memoizedState;
    if (o !== null) {
      n.pending = null;
      var i = (o = o.next);
      do ((a = t(a, i.action)), (i = i.next));
      while (i !== o);
      (Mr(a, e.memoizedState) || (Bn = !0),
        (e.memoizedState = a),
        e.baseQueue === null && (e.baseState = a),
        (n.lastRenderedState = a));
    }
    return [a, r];
  }
  function oS() {}
  function aS(t, e) {
    var n = yt,
      r = pr(),
      o = e(),
      a = !Mr(r.memoizedState, o);
    if (
      (a && ((r.memoizedState = o), (Bn = !0)),
      (r = r.queue),
      dy(lS.bind(null, n, r, t), [t]),
      r.getSnapshot !== e || a || (Vt !== null && Vt.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        wc(9, sS.bind(null, n, r, o, e), void 0, null),
        jt === null)
      )
        throw Error(W(349));
      ei & 30 || iS(n, e, o);
    }
    return o;
  }
  function iS(t, e, n) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: n }),
      (e = yt.updateQueue),
      e === null
        ? ((e = { lastEffect: null, stores: null }),
          (yt.updateQueue = e),
          (e.stores = [t]))
        : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t)));
  }
  function sS(t, e, n, r) {
    ((e.value = n), (e.getSnapshot = r), cS(e) && uS(t));
  }
  function lS(t, e, n) {
    return n(function () {
      cS(e) && uS(t);
    });
  }
  function cS(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Mr(t, n);
    } catch {
      return !0;
    }
  }
  function uS(t) {
    var e = xo(t, 1);
    e !== null && Ar(e, t, 1, -1);
  }
  function Rx(t) {
    var e = qr();
    return (
      typeof t == "function" && (t = t()),
      (e.memoizedState = e.baseState = t),
      (t = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Sc,
        lastRenderedState: t,
      }),
      (e.queue = t),
      (t = t.dispatch = VR.bind(null, yt, t)),
      [e.memoizedState, t]
    );
  }
  function wc(t, e, n, r) {
    return (
      (t = { tag: t, create: e, destroy: n, deps: r, next: null }),
      (e = yt.updateQueue),
      e === null
        ? ((e = { lastEffect: null, stores: null }),
          (yt.updateQueue = e),
          (e.lastEffect = t.next = t))
        : ((n = e.lastEffect),
          n === null
            ? (e.lastEffect = t.next = t)
            : ((r = n.next), (n.next = t), (t.next = r), (e.lastEffect = t))),
      t
    );
  }
  function dS() {
    return pr().memoizedState;
  }
  function Kd(t, e, n, r) {
    var o = qr();
    ((yt.flags |= t),
      (o.memoizedState = wc(1 | e, n, void 0, r === void 0 ? null : r)));
  }
  function Af(t, e, n, r) {
    var o = pr();
    r = r === void 0 ? null : r;
    var a = void 0;
    if (zt !== null) {
      var i = zt.memoizedState;
      if (((a = i.destroy), r !== null && ly(r, i.deps))) {
        o.memoizedState = wc(e, n, a, r);
        return;
      }
    }
    ((yt.flags |= t), (o.memoizedState = wc(1 | e, n, a, r)));
  }
  function Ox(t, e) {
    return Kd(8390656, 8, t, e);
  }
  function dy(t, e) {
    return Af(2048, 8, t, e);
  }
  function fS(t, e) {
    return Af(4, 2, t, e);
  }
  function pS(t, e) {
    return Af(4, 4, t, e);
  }
  function hS(t, e) {
    if (typeof e == "function")
      return (
        (t = t()),
        e(t),
        function () {
          e(null);
        }
      );
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function mS(t, e, n) {
    return (
      (n = n != null ? n.concat([t]) : null),
      Af(4, 4, hS.bind(null, e, t), n)
    );
  }
  function fy() {}
  function gS(t, e) {
    var n = pr();
    e = e === void 0 ? null : e;
    var r = n.memoizedState;
    return r !== null && e !== null && ly(e, r[1])
      ? r[0]
      : ((n.memoizedState = [t, e]), t);
  }
  function yS(t, e) {
    var n = pr();
    e = e === void 0 ? null : e;
    var r = n.memoizedState;
    return r !== null && e !== null && ly(e, r[1])
      ? r[0]
      : ((t = t()), (n.memoizedState = [t, e]), t);
  }
  function bS(t, e, n) {
    return ei & 21
      ? (Mr(n, e) ||
          ((n = wk()), (yt.lanes |= n), (ti |= n), (t.baseState = !0)),
        e)
      : (t.baseState && ((t.baseState = !1), (Bn = !0)), (t.memoizedState = n));
  }
  function qR(t, e) {
    var n = qe;
    ((qe = n !== 0 && 4 > n ? n : 4), t(!0));
    var r = _m.transition;
    _m.transition = {};
    try {
      (t(!1), e());
    } finally {
      ((qe = n), (_m.transition = r));
    }
  }
  function vS() {
    return pr().memoizedState;
  }
  function WR(t, e, n) {
    var r = oa(t);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      xS(t))
    )
      kS(e, n);
    else if (((n = tS(t, e, n, r)), n !== null)) {
      var o = kn();
      (Ar(n, t, r, o), SS(n, e, r));
    }
  }
  function VR(t, e, n) {
    var r = oa(t),
      o = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (xS(t)) kS(e, o);
    else {
      var a = t.alternate;
      if (
        t.lanes === 0 &&
        (a === null || a.lanes === 0) &&
        ((a = e.lastRenderedReducer), a !== null)
      )
        try {
          var i = e.lastRenderedState,
            s = a(i, n);
          if (((o.hasEagerState = !0), (o.eagerState = s), Mr(s, i))) {
            var l = e.interleaved;
            (l === null
              ? ((o.next = o), ry(e))
              : ((o.next = l.next), (l.next = o)),
              (e.interleaved = o));
            return;
          }
        } catch {
        } finally {
        }
      ((n = tS(t, e, o, r)),
        n !== null && ((o = kn()), Ar(n, t, r, o), SS(n, e, r)));
    }
  }
  function xS(t) {
    var e = t.alternate;
    return t === yt || (e !== null && e === yt);
  }
  function kS(t, e) {
    oc = gf = !0;
    var n = t.pending;
    (n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
      (t.pending = e));
  }
  function SS(t, e, n) {
    if (n & 4194240) {
      var r = e.lanes;
      ((r &= t.pendingLanes), (n |= r), (e.lanes = n), qg(t, n));
    }
  }
  var yf = {
      readContext: fr,
      useCallback: sn,
      useContext: sn,
      useEffect: sn,
      useImperativeHandle: sn,
      useInsertionEffect: sn,
      useLayoutEffect: sn,
      useMemo: sn,
      useReducer: sn,
      useRef: sn,
      useState: sn,
      useDebugValue: sn,
      useDeferredValue: sn,
      useTransition: sn,
      useMutableSource: sn,
      useSyncExternalStore: sn,
      useId: sn,
      unstable_isNewReconciler: !1,
    },
    jR = {
      readContext: fr,
      useCallback: function (t, e) {
        return ((qr().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: fr,
      useEffect: Ox,
      useImperativeHandle: function (t, e, n) {
        return (
          (n = n != null ? n.concat([t]) : null),
          Kd(4194308, 4, hS.bind(null, e, t), n)
        );
      },
      useLayoutEffect: function (t, e) {
        return Kd(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        return Kd(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var n = qr();
        return (
          (e = e === void 0 ? null : e),
          (t = t()),
          (n.memoizedState = [t, e]),
          t
        );
      },
      useReducer: function (t, e, n) {
        var r = qr();
        return (
          (e = n !== void 0 ? n(e) : e),
          (r.memoizedState = r.baseState = e),
          (t = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: e,
          }),
          (r.queue = t),
          (t = t.dispatch = WR.bind(null, yt, t)),
          [r.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = qr();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: Rx,
      useDebugValue: fy,
      useDeferredValue: function (t) {
        return (qr().memoizedState = t);
      },
      useTransition: function () {
        var t = Rx(!1),
          e = t[0];
        return ((t = qR.bind(null, t[1])), (qr().memoizedState = t), [e, t]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (t, e, n) {
        var r = yt,
          o = qr();
        if (pt) {
          if (n === void 0) throw Error(W(407));
          n = n();
        } else {
          if (((n = e()), jt === null)) throw Error(W(349));
          ei & 30 || iS(r, e, n);
        }
        o.memoizedState = n;
        var a = { value: n, getSnapshot: e };
        return (
          (o.queue = a),
          Ox(lS.bind(null, r, a, t), [t]),
          (r.flags |= 2048),
          wc(9, sS.bind(null, r, a, n, e), void 0, null),
          n
        );
      },
      useId: function () {
        var t = qr(),
          e = jt.identifierPrefix;
        if (pt) {
          var n = go,
            r = mo;
          ((n = (r & ~(1 << (32 - Tr(r) - 1))).toString(32) + n),
            (e = ":" + e + "R" + n),
            (n = kc++),
            0 < n && (e += "H" + n.toString(32)),
            (e += ":"));
        } else ((n = $R++), (e = ":" + e + "r" + n.toString(32) + ":"));
        return (t.memoizedState = e);
      },
      unstable_isNewReconciler: !1,
    },
    KR = {
      readContext: fr,
      useCallback: gS,
      useContext: fr,
      useEffect: dy,
      useImperativeHandle: mS,
      useInsertionEffect: fS,
      useLayoutEffect: pS,
      useMemo: yS,
      useReducer: Bm,
      useRef: dS,
      useState: function () {
        return Bm(Sc);
      },
      useDebugValue: fy,
      useDeferredValue: function (t) {
        var e = pr();
        return bS(e, zt.memoizedState, t);
      },
      useTransition: function () {
        var t = Bm(Sc)[0],
          e = pr().memoizedState;
        return [t, e];
      },
      useMutableSource: oS,
      useSyncExternalStore: aS,
      useId: vS,
      unstable_isNewReconciler: !1,
    },
    GR = {
      readContext: fr,
      useCallback: gS,
      useContext: fr,
      useEffect: dy,
      useImperativeHandle: mS,
      useInsertionEffect: fS,
      useLayoutEffect: pS,
      useMemo: yS,
      useReducer: Fm,
      useRef: dS,
      useState: function () {
        return Fm(Sc);
      },
      useDebugValue: fy,
      useDeferredValue: function (t) {
        var e = pr();
        return zt === null ? (e.memoizedState = t) : bS(e, zt.memoizedState, t);
      },
      useTransition: function () {
        var t = Fm(Sc)[0],
          e = pr().memoizedState;
        return [t, e];
      },
      useMutableSource: oS,
      useSyncExternalStore: aS,
      useId: vS,
      unstable_isNewReconciler: !1,
    };
  function Ir(t, e) {
    if (t && t.defaultProps) {
      ((e = bt({}, e)), (t = t.defaultProps));
      for (var n in t) e[n] === void 0 && (e[n] = t[n]);
      return e;
    }
    return e;
  }
  function vg(t, e, n, r) {
    ((e = t.memoizedState),
      (n = n(r, e)),
      (n = n == null ? e : bt({}, e, n)),
      (t.memoizedState = n),
      t.lanes === 0 && (t.updateQueue.baseState = n));
  }
  var Mf = {
    isMounted: function (t) {
      return (t = t._reactInternals) ? oi(t) === t : !1;
    },
    enqueueSetState: function (t, e, n) {
      t = t._reactInternals;
      var r = kn(),
        o = oa(t),
        a = yo(r, o);
      ((a.payload = e),
        n != null && (a.callback = n),
        (e = na(t, a, o)),
        e !== null && (Ar(e, t, o, r), Vd(e, t, o)));
    },
    enqueueReplaceState: function (t, e, n) {
      t = t._reactInternals;
      var r = kn(),
        o = oa(t),
        a = yo(r, o);
      ((a.tag = 1),
        (a.payload = e),
        n != null && (a.callback = n),
        (e = na(t, a, o)),
        e !== null && (Ar(e, t, o, r), Vd(e, t, o)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var n = kn(),
        r = oa(t),
        o = yo(n, r);
      ((o.tag = 2),
        e != null && (o.callback = e),
        (e = na(t, o, r)),
        e !== null && (Ar(e, t, r, n), Vd(e, t, r)));
    },
  };
  function Px(t, e, n, r, o, a, i) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(r, a, i)
        : e.prototype && e.prototype.isPureReactComponent
          ? !mc(n, r) || !mc(o, a)
          : !0
    );
  }
  function wS(t, e, n) {
    var r = !1,
      o = sa,
      a = e.contextType;
    return (
      typeof a == "object" && a !== null
        ? (a = fr(a))
        : ((o = zn(e) ? Ya : un.current),
          (r = e.contextTypes),
          (a = (r = r != null) ? Is(t, o) : sa)),
      (e = new e(n, a)),
      (t.memoizedState =
        e.state !== null && e.state !== void 0 ? e.state : null),
      (e.updater = Mf),
      (t.stateNode = e),
      (e._reactInternals = t),
      r &&
        ((t = t.stateNode),
        (t.__reactInternalMemoizedUnmaskedChildContext = o),
        (t.__reactInternalMemoizedMaskedChildContext = a)),
      e
    );
  }
  function Dx(t, e, n, r) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(n, r),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(n, r),
      e.state !== t && Mf.enqueueReplaceState(e, e.state, null));
  }
  function xg(t, e, n, r) {
    var o = t.stateNode;
    ((o.props = n), (o.state = t.memoizedState), (o.refs = {}), oy(t));
    var a = e.contextType;
    (typeof a == "object" && a !== null
      ? (o.context = fr(a))
      : ((a = zn(e) ? Ya : un.current), (o.context = Is(t, a))),
      (o.state = t.memoizedState),
      (a = e.getDerivedStateFromProps),
      typeof a == "function" && (vg(t, e, a, n), (o.state = t.memoizedState)),
      typeof e.getDerivedStateFromProps == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function" ||
        (typeof o.UNSAFE_componentWillMount != "function" &&
          typeof o.componentWillMount != "function") ||
        ((e = o.state),
        typeof o.componentWillMount == "function" && o.componentWillMount(),
        typeof o.UNSAFE_componentWillMount == "function" &&
          o.UNSAFE_componentWillMount(),
        e !== o.state && Mf.enqueueReplaceState(o, o.state, null),
        hf(t, n, o, r),
        (o.state = t.memoizedState)),
      typeof o.componentDidMount == "function" && (t.flags |= 4194308));
  }
  function As(t, e) {
    try {
      var n = "",
        r = e;
      do ((n += CN(r)), (r = r.return));
      while (r);
      var o = n;
    } catch (a) {
      o =
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack;
    }
    return { value: t, source: e, stack: o, digest: null };
  }
  function zm(t, e, n) {
    return { value: t, source: null, stack: n ?? null, digest: e ?? null };
  }
  function kg(t, e) {
    try {
      console.error(e.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var XR = typeof WeakMap == "function" ? WeakMap : Map;
  function CS(t, e, n) {
    ((n = yo(-1, n)), (n.tag = 3), (n.payload = { element: null }));
    var r = e.value;
    return (
      (n.callback = function () {
        (vf || ((vf = !0), (Ng = r)), kg(t, e));
      }),
      n
    );
  }
  function IS(t, e, n) {
    ((n = yo(-1, n)), (n.tag = 3));
    var r = t.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var o = e.value;
      ((n.payload = function () {
        return r(o);
      }),
        (n.callback = function () {
          kg(t, e);
        }));
    }
    var a = t.stateNode;
    return (
      a !== null &&
        typeof a.componentDidCatch == "function" &&
        (n.callback = function () {
          (kg(t, e),
            typeof r != "function" &&
              (ra === null ? (ra = new Set([this])) : ra.add(this)));
          var i = e.stack;
          this.componentDidCatch(e.value, {
            componentStack: i !== null ? i : "",
          });
        }),
      n
    );
  }
  function _x(t, e, n) {
    var r = t.pingCache;
    if (r === null) {
      r = t.pingCache = new XR();
      var o = new Set();
      r.set(e, o);
    } else ((o = r.get(e)), o === void 0 && ((o = new Set()), r.set(e, o)));
    o.has(n) || (o.add(n), (t = cO.bind(null, t, e, n)), e.then(t, t));
  }
  function Bx(t) {
    do {
      var e;
      if (
        ((e = t.tag === 13) &&
          ((e = t.memoizedState),
          (e = e !== null ? e.dehydrated !== null : !0)),
        e)
      )
        return t;
      t = t.return;
    } while (t !== null);
    return null;
  }
  function Fx(t, e, n, r, o) {
    return t.mode & 1
      ? ((t.flags |= 65536), (t.lanes = o), t)
      : (t === e
          ? (t.flags |= 65536)
          : ((t.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((e = yo(-1, 1)), (e.tag = 2), na(n, e, 1))),
            (n.lanes |= 1)),
        t);
  }
  var JR = So.ReactCurrentOwner,
    Bn = !1;
  function xn(t, e, n, r) {
    e.child = t === null ? eS(e, null, n, r) : Ls(e, t.child, n, r);
  }
  function zx(t, e, n, r, o) {
    n = n.render;
    var a = e.ref;
    return (
      Ss(e, o),
      (r = cy(t, e, n, r, a, o)),
      (n = uy()),
      t !== null && !Bn
        ? ((e.updateQueue = t.updateQueue),
          (e.flags &= -2053),
          (t.lanes &= ~o),
          ko(t, e, o))
        : (pt && n && Qg(e), (e.flags |= 1), xn(t, e, r, o), e.child)
    );
  }
  function Ux(t, e, n, r, o) {
    if (t === null) {
      var a = n.type;
      return typeof a == "function" &&
        !xy(a) &&
        a.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((e.tag = 15), (e.type = a), ES(t, e, a, r, o))
        : ((t = Qd(n.type, null, r, e, e.mode, o)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((a = t.child), !(t.lanes & o))) {
      var i = a.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : mc), n(i, r) && t.ref === e.ref)
      )
        return ko(t, e, o);
    }
    return (
      (e.flags |= 1),
      (t = aa(a, r)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function ES(t, e, n, r, o) {
    if (t !== null) {
      var a = t.memoizedProps;
      if (mc(a, r) && t.ref === e.ref)
        if (((Bn = !1), (e.pendingProps = r = a), (t.lanes & o) !== 0))
          t.flags & 131072 && (Bn = !0);
        else return ((e.lanes = t.lanes), ko(t, e, o));
    }
    return Sg(t, e, n, r, o);
  }
  function LS(t, e, n) {
    var r = e.pendingProps,
      o = r.children,
      a = t !== null ? t.memoizedState : null;
    if (r.mode === "hidden")
      if (!(e.mode & 1))
        ((e.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          et(ys, Gn),
          (Gn |= n));
      else {
        if (!(n & 1073741824))
          return (
            (t = a !== null ? a.baseLanes | n : n),
            (e.lanes = e.childLanes = 1073741824),
            (e.memoizedState = {
              baseLanes: t,
              cachePool: null,
              transitions: null,
            }),
            (e.updateQueue = null),
            et(ys, Gn),
            (Gn |= t),
            null
          );
        ((e.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = a !== null ? a.baseLanes : n),
          et(ys, Gn),
          (Gn |= r));
      }
    else
      (a !== null ? ((r = a.baseLanes | n), (e.memoizedState = null)) : (r = n),
        et(ys, Gn),
        (Gn |= r));
    return (xn(t, e, o, n), e.child);
  }
  function TS(t, e) {
    var n = e.ref;
    ((t === null && n !== null) || (t !== null && t.ref !== n)) &&
      ((e.flags |= 512), (e.flags |= 2097152));
  }
  function Sg(t, e, n, r, o) {
    var a = zn(n) ? Ya : un.current;
    return (
      (a = Is(e, a)),
      Ss(e, o),
      (n = cy(t, e, n, r, a, o)),
      (r = uy()),
      t !== null && !Bn
        ? ((e.updateQueue = t.updateQueue),
          (e.flags &= -2053),
          (t.lanes &= ~o),
          ko(t, e, o))
        : (pt && r && Qg(e), (e.flags |= 1), xn(t, e, n, o), e.child)
    );
  }
  function Hx(t, e, n, r, o) {
    if (zn(n)) {
      var a = !0;
      cf(e);
    } else a = !1;
    if ((Ss(e, o), e.stateNode === null))
      (Gd(t, e), wS(e, n, r), xg(e, n, r, o), (r = !0));
    else if (t === null) {
      var i = e.stateNode,
        s = e.memoizedProps;
      i.props = s;
      var l = i.context,
        u = n.contextType;
      typeof u == "object" && u !== null
        ? (u = fr(u))
        : ((u = zn(n) ? Ya : un.current), (u = Is(e, u)));
      var c = n.getDerivedStateFromProps,
        d =
          typeof c == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function";
      (d ||
        (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
          typeof i.componentWillReceiveProps != "function") ||
        ((s !== r || l !== u) && Dx(e, i, r, u)),
        (Ko = !1));
      var f = e.memoizedState;
      ((i.state = f),
        hf(e, r, i, o),
        (l = e.memoizedState),
        s !== r || f !== l || Fn.current || Ko
          ? (typeof c == "function" && (vg(e, n, c, r), (l = e.memoizedState)),
            (s = Ko || Px(e, n, s, r, f, l, u))
              ? (d ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = r),
                (e.memoizedState = l)),
            (i.props = r),
            (i.state = l),
            (i.context = u),
            (r = s))
          : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
            (r = !1)));
    } else {
      ((i = e.stateNode),
        nS(t, e),
        (s = e.memoizedProps),
        (u = e.type === e.elementType ? s : Ir(e.type, s)),
        (i.props = u),
        (d = e.pendingProps),
        (f = i.context),
        (l = n.contextType),
        typeof l == "object" && l !== null
          ? (l = fr(l))
          : ((l = zn(n) ? Ya : un.current), (l = Is(e, l))));
      var p = n.getDerivedStateFromProps;
      ((c =
        typeof p == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function") ||
        (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
          typeof i.componentWillReceiveProps != "function") ||
        ((s !== d || f !== l) && Dx(e, i, r, l)),
        (Ko = !1),
        (f = e.memoizedState),
        (i.state = f),
        hf(e, r, i, o));
      var h = e.memoizedState;
      s !== d || f !== h || Fn.current || Ko
        ? (typeof p == "function" && (vg(e, n, p, r), (h = e.memoizedState)),
          (u = Ko || Px(e, n, u, r, f, h, l) || !1)
            ? (c ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(r, h, l),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(r, h, l)),
              typeof i.componentDidUpdate == "function" && (e.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (s === t.memoizedProps && f === t.memoizedState) ||
                (e.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (s === t.memoizedProps && f === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = r),
              (e.memoizedState = h)),
          (i.props = r),
          (i.state = h),
          (i.context = l),
          (r = u))
        : (typeof i.componentDidUpdate != "function" ||
            (s === t.memoizedProps && f === t.memoizedState) ||
            (e.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (s === t.memoizedProps && f === t.memoizedState) ||
            (e.flags |= 1024),
          (r = !1));
    }
    return wg(t, e, n, r, a, o);
  }
  function wg(t, e, n, r, o, a) {
    TS(t, e);
    var i = (e.flags & 128) !== 0;
    if (!r && !i) return (o && Ex(e, n, !1), ko(t, e, a));
    ((r = e.stateNode), (JR.current = e));
    var s =
      i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (e.flags |= 1),
      t !== null && i
        ? ((e.child = Ls(e, t.child, null, a)), (e.child = Ls(e, null, s, a)))
        : xn(t, e, s, a),
      (e.memoizedState = r.state),
      o && Ex(e, n, !0),
      e.child
    );
  }
  function AS(t) {
    var e = t.stateNode;
    (e.pendingContext
      ? Ix(t, e.pendingContext, e.pendingContext !== e.context)
      : e.context && Ix(t, e.context, !1),
      ay(t, e.containerInfo));
  }
  function $x(t, e, n, r, o) {
    return (Es(), Zg(o), (e.flags |= 256), xn(t, e, n, r), e.child);
  }
  var Cg = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Ig(t) {
    return { baseLanes: t, cachePool: null, transitions: null };
  }
  function MS(t, e, n) {
    var r = e.pendingProps,
      o = gt.current,
      a = !1,
      i = (e.flags & 128) !== 0,
      s;
    if (
      ((s = i) ||
        (s = t !== null && t.memoizedState === null ? !1 : (o & 2) !== 0),
      s
        ? ((a = !0), (e.flags &= -129))
        : (t === null || t.memoizedState !== null) && (o |= 1),
      et(gt, o & 1),
      t === null)
    )
      return (
        yg(e),
        (t = e.memoizedState),
        t !== null && ((t = t.dehydrated), t !== null)
          ? (e.mode & 1
              ? t.data === "$!"
                ? (e.lanes = 8)
                : (e.lanes = 1073741824)
              : (e.lanes = 1),
            null)
          : ((i = r.children),
            (t = r.fallback),
            a
              ? ((r = e.mode),
                (a = e.child),
                (i = { mode: "hidden", children: i }),
                !(r & 1) && a !== null
                  ? ((a.childLanes = 0), (a.pendingProps = i))
                  : (a = Of(i, r, 0, null)),
                (t = Qa(t, r, n, null)),
                (a.return = e),
                (t.return = e),
                (a.sibling = t),
                (e.child = a),
                (e.child.memoizedState = Ig(n)),
                (e.memoizedState = Cg),
                t)
              : py(e, i))
      );
    if (((o = t.memoizedState), o !== null && ((s = o.dehydrated), s !== null)))
      return QR(t, e, i, r, s, o, n);
    if (a) {
      ((a = r.fallback), (i = e.mode), (o = t.child), (s = o.sibling));
      var l = { mode: "hidden", children: r.children };
      return (
        !(i & 1) && e.child !== o
          ? ((r = e.child),
            (r.childLanes = 0),
            (r.pendingProps = l),
            (e.deletions = null))
          : ((r = aa(o, l)), (r.subtreeFlags = o.subtreeFlags & 14680064)),
        s !== null ? (a = aa(s, a)) : ((a = Qa(a, i, n, null)), (a.flags |= 2)),
        (a.return = e),
        (r.return = e),
        (r.sibling = a),
        (e.child = r),
        (r = a),
        (a = e.child),
        (i = t.child.memoizedState),
        (i =
          i === null
            ? Ig(n)
            : {
                baseLanes: i.baseLanes | n,
                cachePool: null,
                transitions: i.transitions,
              }),
        (a.memoizedState = i),
        (a.childLanes = t.childLanes & ~n),
        (e.memoizedState = Cg),
        r
      );
    }
    return (
      (a = t.child),
      (t = a.sibling),
      (r = aa(a, { mode: "visible", children: r.children })),
      !(e.mode & 1) && (r.lanes = n),
      (r.return = e),
      (r.sibling = null),
      t !== null &&
        ((n = e.deletions),
        n === null ? ((e.deletions = [t]), (e.flags |= 16)) : n.push(t)),
      (e.child = r),
      (e.memoizedState = null),
      r
    );
  }
  function py(t, e) {
    return (
      (e = Of({ mode: "visible", children: e }, t.mode, 0, null)),
      (e.return = t),
      (t.child = e)
    );
  }
  function zd(t, e, n, r) {
    return (
      r !== null && Zg(r),
      Ls(e, t.child, null, n),
      (t = py(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function QR(t, e, n, r, o, a, i) {
    if (n)
      return e.flags & 256
        ? ((e.flags &= -257), (r = zm(Error(W(422)))), zd(t, e, i, r))
        : e.memoizedState !== null
          ? ((e.child = t.child), (e.flags |= 128), null)
          : ((a = r.fallback),
            (o = e.mode),
            (r = Of({ mode: "visible", children: r.children }, o, 0, null)),
            (a = Qa(a, o, i, null)),
            (a.flags |= 2),
            (r.return = e),
            (a.return = e),
            (r.sibling = a),
            (e.child = r),
            e.mode & 1 && Ls(e, t.child, null, i),
            (e.child.memoizedState = Ig(i)),
            (e.memoizedState = Cg),
            a);
    if (!(e.mode & 1)) return zd(t, e, i, null);
    if (o.data === "$!") {
      if (((r = o.nextSibling && o.nextSibling.dataset), r)) var s = r.dgst;
      return (
        (r = s),
        (a = Error(W(419))),
        (r = zm(a, r, void 0)),
        zd(t, e, i, r)
      );
    }
    if (((s = (i & t.childLanes) !== 0), Bn || s)) {
      if (((r = jt), r !== null)) {
        switch (i & -i) {
          case 4:
            o = 2;
            break;
          case 16:
            o = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            o = 32;
            break;
          case 536870912:
            o = 268435456;
            break;
          default:
            o = 0;
        }
        ((o = o & (r.suspendedLanes | i) ? 0 : o),
          o !== 0 &&
            o !== a.retryLane &&
            ((a.retryLane = o), xo(t, o), Ar(r, t, o, -1)));
      }
      return (vy(), (r = zm(Error(W(421)))), zd(t, e, i, r));
    }
    return o.data === "$?"
      ? ((e.flags |= 128),
        (e.child = t.child),
        (e = uO.bind(null, t)),
        (o._reactRetry = e),
        null)
      : ((t = a.treeContext),
        (Xn = ta(o.nextSibling)),
        (Jn = e),
        (pt = !0),
        (Lr = null),
        t !== null &&
          ((lr[cr++] = mo),
          (lr[cr++] = go),
          (lr[cr++] = Za),
          (mo = t.id),
          (go = t.overflow),
          (Za = e)),
        (e = py(e, r.children)),
        (e.flags |= 4096),
        e);
  }
  function qx(t, e, n) {
    t.lanes |= e;
    var r = t.alternate;
    (r !== null && (r.lanes |= e), bg(t.return, e, n));
  }
  function Um(t, e, n, r, o) {
    var a = t.memoizedState;
    a === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: o,
        })
      : ((a.isBackwards = e),
        (a.rendering = null),
        (a.renderingStartTime = 0),
        (a.last = r),
        (a.tail = n),
        (a.tailMode = o));
  }
  function NS(t, e, n) {
    var r = e.pendingProps,
      o = r.revealOrder,
      a = r.tail;
    if ((xn(t, e, r.children, n), (r = gt.current), r & 2))
      ((r = (r & 1) | 2), (e.flags |= 128));
    else {
      if (t !== null && t.flags & 128)
        e: for (t = e.child; t !== null;) {
          if (t.tag === 13) t.memoizedState !== null && qx(t, n, e);
          else if (t.tag === 19) qx(t, n, e);
          else if (t.child !== null) {
            ((t.child.return = t), (t = t.child));
            continue;
          }
          if (t === e) break e;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) break e;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      r &= 1;
    }
    if ((et(gt, r), !(e.mode & 1))) e.memoizedState = null;
    else
      switch (o) {
        case "forwards":
          for (n = e.child, o = null; n !== null;)
            ((t = n.alternate),
              t !== null && mf(t) === null && (o = n),
              (n = n.sibling));
          ((n = o),
            n === null
              ? ((o = e.child), (e.child = null))
              : ((o = n.sibling), (n.sibling = null)),
            Um(e, !1, o, n, a));
          break;
        case "backwards":
          for (n = null, o = e.child, e.child = null; o !== null;) {
            if (((t = o.alternate), t !== null && mf(t) === null)) {
              e.child = o;
              break;
            }
            ((t = o.sibling), (o.sibling = n), (n = o), (o = t));
          }
          Um(e, !0, n, null, a);
          break;
        case "together":
          Um(e, !1, null, null, void 0);
          break;
        default:
          e.memoizedState = null;
      }
    return e.child;
  }
  function Gd(t, e) {
    !(e.mode & 1) &&
      t !== null &&
      ((t.alternate = null), (e.alternate = null), (e.flags |= 2));
  }
  function ko(t, e, n) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (ti |= e.lanes),
      !(n & e.childLanes))
    )
      return null;
    if (t !== null && e.child !== t.child) throw Error(W(153));
    if (e.child !== null) {
      for (
        t = e.child, n = aa(t, t.pendingProps), e.child = n, n.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (n = n.sibling = aa(t, t.pendingProps)),
          (n.return = e));
      n.sibling = null;
    }
    return e.child;
  }
  function YR(t, e, n) {
    switch (e.tag) {
      case 3:
        (AS(e), Es());
        break;
      case 5:
        rS(e);
        break;
      case 1:
        zn(e.type) && cf(e);
        break;
      case 4:
        ay(e, e.stateNode.containerInfo);
        break;
      case 10:
        var r = e.type._context,
          o = e.memoizedProps.value;
        (et(ff, r._currentValue), (r._currentValue = o));
        break;
      case 13:
        if (((r = e.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (et(gt, gt.current & 1), (e.flags |= 128), null)
            : n & e.child.childLanes
              ? MS(t, e, n)
              : (et(gt, gt.current & 1),
                (t = ko(t, e, n)),
                t !== null ? t.sibling : null);
        et(gt, gt.current & 1);
        break;
      case 19:
        if (((r = (n & e.childLanes) !== 0), t.flags & 128)) {
          if (r) return NS(t, e, n);
          e.flags |= 128;
        }
        if (
          ((o = e.memoizedState),
          o !== null &&
            ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
          et(gt, gt.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((e.lanes = 0), LS(t, e, n));
    }
    return ko(t, e, n);
  }
  var RS, Eg, OS, PS;
  RS = function (t, e) {
    for (var n = e.child; n !== null;) {
      if (n.tag === 5 || n.tag === 6) t.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null;) {
        if (n.return === null || n.return === e) return;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  };
  Eg = function () {};
  OS = function (t, e, n, r) {
    var o = t.memoizedProps;
    if (o !== r) {
      ((t = e.stateNode), Xa(jr.current));
      var a = null;
      switch (n) {
        case "input":
          ((o = Gm(t, o)), (r = Gm(t, r)), (a = []));
          break;
        case "select":
          ((o = bt({}, o, { value: void 0 })),
            (r = bt({}, r, { value: void 0 })),
            (a = []));
          break;
        case "textarea":
          ((o = Qm(t, o)), (r = Qm(t, r)), (a = []));
          break;
        default:
          typeof o.onClick != "function" &&
            typeof r.onClick == "function" &&
            (t.onclick = sf);
      }
      Zm(n, r);
      var i;
      n = null;
      for (u in o)
        if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
          if (u === "style") {
            var s = o[u];
            for (i in s) s.hasOwnProperty(i) && (n || (n = {}), (n[i] = ""));
          } else
            u !== "dangerouslySetInnerHTML" &&
              u !== "children" &&
              u !== "suppressContentEditableWarning" &&
              u !== "suppressHydrationWarning" &&
              u !== "autoFocus" &&
              (lc.hasOwnProperty(u)
                ? a || (a = [])
                : (a = a || []).push(u, null));
      for (u in r) {
        var l = r[u];
        if (
          ((s = o?.[u]),
          r.hasOwnProperty(u) && l !== s && (l != null || s != null))
        )
          if (u === "style")
            if (s) {
              for (i in s)
                !s.hasOwnProperty(i) ||
                  (l && l.hasOwnProperty(i)) ||
                  (n || (n = {}), (n[i] = ""));
              for (i in l)
                l.hasOwnProperty(i) &&
                  s[i] !== l[i] &&
                  (n || (n = {}), (n[i] = l[i]));
            } else (n || (a || (a = []), a.push(u, n)), (n = l));
          else
            u === "dangerouslySetInnerHTML"
              ? ((l = l ? l.__html : void 0),
                (s = s ? s.__html : void 0),
                l != null && s !== l && (a = a || []).push(u, l))
              : u === "children"
                ? (typeof l != "string" && typeof l != "number") ||
                  (a = a || []).push(u, "" + l)
                : u !== "suppressContentEditableWarning" &&
                  u !== "suppressHydrationWarning" &&
                  (lc.hasOwnProperty(u)
                    ? (l != null && u === "onScroll" && at("scroll", t),
                      a || s === l || (a = []))
                    : (a = a || []).push(u, l));
      }
      n && (a = a || []).push("style", n);
      var u = a;
      (e.updateQueue = u) && (e.flags |= 4);
    }
  };
  PS = function (t, e, n, r) {
    n !== r && (e.flags |= 4);
  };
  function jl(t, e) {
    if (!pt)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var n = null; e !== null;)
            (e.alternate !== null && (n = e), (e = e.sibling));
          n === null ? (t.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = t.tail;
          for (var r = null; n !== null;)
            (n.alternate !== null && (r = n), (n = n.sibling));
          r === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function ln(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      n = 0,
      r = 0;
    if (e)
      for (var o = t.child; o !== null;)
        ((n |= o.lanes | o.childLanes),
          (r |= o.subtreeFlags & 14680064),
          (r |= o.flags & 14680064),
          (o.return = t),
          (o = o.sibling));
    else
      for (o = t.child; o !== null;)
        ((n |= o.lanes | o.childLanes),
          (r |= o.subtreeFlags),
          (r |= o.flags),
          (o.return = t),
          (o = o.sibling));
    return ((t.subtreeFlags |= r), (t.childLanes = n), e);
  }
  function ZR(t, e, n) {
    var r = e.pendingProps;
    switch ((Yg(e), e.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (ln(e), null);
      case 1:
        return (zn(e.type) && lf(), ln(e), null);
      case 3:
        return (
          (r = e.stateNode),
          Ts(),
          it(Fn),
          it(un),
          sy(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (t === null || t.child === null) &&
            (Bd(e)
              ? (e.flags |= 4)
              : t === null ||
                (t.memoizedState.isDehydrated && !(e.flags & 256)) ||
                ((e.flags |= 1024), Lr !== null && (Pg(Lr), (Lr = null)))),
          Eg(t, e),
          ln(e),
          null
        );
      case 5:
        iy(e);
        var o = Xa(xc.current);
        if (((n = e.type), t !== null && e.stateNode != null))
          (OS(t, e, n, r, o),
            t.ref !== e.ref && ((e.flags |= 512), (e.flags |= 2097152)));
        else {
          if (!r) {
            if (e.stateNode === null) throw Error(W(166));
            return (ln(e), null);
          }
          if (((t = Xa(jr.current)), Bd(e))) {
            ((r = e.stateNode), (n = e.type));
            var a = e.memoizedProps;
            switch (((r[Wr] = e), (r[bc] = a), (t = (e.mode & 1) !== 0), n)) {
              case "dialog":
                (at("cancel", r), at("close", r));
                break;
              case "iframe":
              case "object":
              case "embed":
                at("load", r);
                break;
              case "video":
              case "audio":
                for (o = 0; o < Yl.length; o++) at(Yl[o], r);
                break;
              case "source":
                at("error", r);
                break;
              case "img":
              case "image":
              case "link":
                (at("error", r), at("load", r));
                break;
              case "details":
                at("toggle", r);
                break;
              case "input":
                (Q0(r, a), at("invalid", r));
                break;
              case "select":
                ((r._wrapperState = { wasMultiple: !!a.multiple }),
                  at("invalid", r));
                break;
              case "textarea":
                (Z0(r, a), at("invalid", r));
            }
            (Zm(n, a), (o = null));
            for (var i in a)
              if (a.hasOwnProperty(i)) {
                var s = a[i];
                i === "children"
                  ? typeof s == "string"
                    ? r.textContent !== s &&
                      (a.suppressHydrationWarning !== !0 &&
                        _d(r.textContent, s, t),
                      (o = ["children", s]))
                    : typeof s == "number" &&
                      r.textContent !== "" + s &&
                      (a.suppressHydrationWarning !== !0 &&
                        _d(r.textContent, s, t),
                      (o = ["children", "" + s]))
                  : lc.hasOwnProperty(i) &&
                    s != null &&
                    i === "onScroll" &&
                    at("scroll", r);
              }
            switch (n) {
              case "input":
                (Cd(r), Y0(r, a, !0));
                break;
              case "textarea":
                (Cd(r), ex(r));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof a.onClick == "function" && (r.onclick = sf);
            }
            ((r = o), (e.updateQueue = r), r !== null && (e.flags |= 4));
          } else {
            ((i = o.nodeType === 9 ? o : o.ownerDocument),
              t === "http://www.w3.org/1999/xhtml" && (t = lk(n)),
              t === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((t = i.createElement("div")),
                    (t.innerHTML = "<script><\/script>"),
                    (t = t.removeChild(t.firstChild)))
                  : typeof r.is == "string"
                    ? (t = i.createElement(n, { is: r.is }))
                    : ((t = i.createElement(n)),
                      n === "select" &&
                        ((i = t),
                        r.multiple
                          ? (i.multiple = !0)
                          : r.size && (i.size = r.size)))
                : (t = i.createElementNS(t, n)),
              (t[Wr] = e),
              (t[bc] = r),
              RS(t, e, !1, !1),
              (e.stateNode = t));
            e: {
              switch (((i = eg(n, r)), n)) {
                case "dialog":
                  (at("cancel", t), at("close", t), (o = r));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (at("load", t), (o = r));
                  break;
                case "video":
                case "audio":
                  for (o = 0; o < Yl.length; o++) at(Yl[o], t);
                  o = r;
                  break;
                case "source":
                  (at("error", t), (o = r));
                  break;
                case "img":
                case "image":
                case "link":
                  (at("error", t), at("load", t), (o = r));
                  break;
                case "details":
                  (at("toggle", t), (o = r));
                  break;
                case "input":
                  (Q0(t, r), (o = Gm(t, r)), at("invalid", t));
                  break;
                case "option":
                  o = r;
                  break;
                case "select":
                  ((t._wrapperState = { wasMultiple: !!r.multiple }),
                    (o = bt({}, r, { value: void 0 })),
                    at("invalid", t));
                  break;
                case "textarea":
                  (Z0(t, r), (o = Qm(t, r)), at("invalid", t));
                  break;
                default:
                  o = r;
              }
              (Zm(n, o), (s = o));
              for (a in s)
                if (s.hasOwnProperty(a)) {
                  var l = s[a];
                  a === "style"
                    ? dk(t, l)
                    : a === "dangerouslySetInnerHTML"
                      ? ((l = l ? l.__html : void 0), l != null && ck(t, l))
                      : a === "children"
                        ? typeof l == "string"
                          ? (n !== "textarea" || l !== "") && cc(t, l)
                          : typeof l == "number" && cc(t, "" + l)
                        : a !== "suppressContentEditableWarning" &&
                          a !== "suppressHydrationWarning" &&
                          a !== "autoFocus" &&
                          (lc.hasOwnProperty(a)
                            ? l != null && a === "onScroll" && at("scroll", t)
                            : l != null && Bg(t, a, l, i));
                }
              switch (n) {
                case "input":
                  (Cd(t), Y0(t, r, !1));
                  break;
                case "textarea":
                  (Cd(t), ex(t));
                  break;
                case "option":
                  r.value != null && t.setAttribute("value", "" + ia(r.value));
                  break;
                case "select":
                  ((t.multiple = !!r.multiple),
                    (a = r.value),
                    a != null
                      ? bs(t, !!r.multiple, a, !1)
                      : r.defaultValue != null &&
                        bs(t, !!r.multiple, r.defaultValue, !0));
                  break;
                default:
                  typeof o.onClick == "function" && (t.onclick = sf);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (e.flags |= 4);
          }
          e.ref !== null && ((e.flags |= 512), (e.flags |= 2097152));
        }
        return (ln(e), null);
      case 6:
        if (t && e.stateNode != null) PS(t, e, t.memoizedProps, r);
        else {
          if (typeof r != "string" && e.stateNode === null) throw Error(W(166));
          if (((n = Xa(xc.current)), Xa(jr.current), Bd(e))) {
            if (
              ((r = e.stateNode),
              (n = e.memoizedProps),
              (r[Wr] = e),
              (a = r.nodeValue !== n) && ((t = Jn), t !== null))
            )
              switch (t.tag) {
                case 3:
                  _d(r.nodeValue, n, (t.mode & 1) !== 0);
                  break;
                case 5:
                  t.memoizedProps.suppressHydrationWarning !== !0 &&
                    _d(r.nodeValue, n, (t.mode & 1) !== 0);
              }
            a && (e.flags |= 4);
          } else
            ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[Wr] = e),
              (e.stateNode = r));
        }
        return (ln(e), null);
      case 13:
        if (
          (it(gt),
          (r = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (pt && Xn !== null && e.mode & 1 && !(e.flags & 128))
            (Yk(), Es(), (e.flags |= 98560), (a = !1));
          else if (((a = Bd(e)), r !== null && r.dehydrated !== null)) {
            if (t === null) {
              if (!a) throw Error(W(318));
              if (
                ((a = e.memoizedState),
                (a = a !== null ? a.dehydrated : null),
                !a)
              )
                throw Error(W(317));
              a[Wr] = e;
            } else
              (Es(),
                !(e.flags & 128) && (e.memoizedState = null),
                (e.flags |= 4));
            (ln(e), (a = !1));
          } else (Lr !== null && (Pg(Lr), (Lr = null)), (a = !0));
          if (!a) return e.flags & 65536 ? e : null;
        }
        return e.flags & 128
          ? ((e.lanes = n), e)
          : ((r = r !== null),
            r !== (t !== null && t.memoizedState !== null) &&
              r &&
              ((e.child.flags |= 8192),
              e.mode & 1 &&
                (t === null || gt.current & 1 ? Ut === 0 && (Ut = 3) : vy())),
            e.updateQueue !== null && (e.flags |= 4),
            ln(e),
            null);
      case 4:
        return (
          Ts(),
          Eg(t, e),
          t === null && gc(e.stateNode.containerInfo),
          ln(e),
          null
        );
      case 10:
        return (ny(e.type._context), ln(e), null);
      case 17:
        return (zn(e.type) && lf(), ln(e), null);
      case 19:
        if ((it(gt), (a = e.memoizedState), a === null)) return (ln(e), null);
        if (((r = (e.flags & 128) !== 0), (i = a.rendering), i === null))
          if (r) jl(a, !1);
          else {
            if (Ut !== 0 || (t !== null && t.flags & 128))
              for (t = e.child; t !== null;) {
                if (((i = mf(t)), i !== null)) {
                  for (
                    e.flags |= 128,
                      jl(a, !1),
                      r = i.updateQueue,
                      r !== null && ((e.updateQueue = r), (e.flags |= 4)),
                      e.subtreeFlags = 0,
                      r = n,
                      n = e.child;
                    n !== null;
                  )
                    ((a = n),
                      (t = r),
                      (a.flags &= 14680066),
                      (i = a.alternate),
                      i === null
                        ? ((a.childLanes = 0),
                          (a.lanes = t),
                          (a.child = null),
                          (a.subtreeFlags = 0),
                          (a.memoizedProps = null),
                          (a.memoizedState = null),
                          (a.updateQueue = null),
                          (a.dependencies = null),
                          (a.stateNode = null))
                        : ((a.childLanes = i.childLanes),
                          (a.lanes = i.lanes),
                          (a.child = i.child),
                          (a.subtreeFlags = 0),
                          (a.deletions = null),
                          (a.memoizedProps = i.memoizedProps),
                          (a.memoizedState = i.memoizedState),
                          (a.updateQueue = i.updateQueue),
                          (a.type = i.type),
                          (t = i.dependencies),
                          (a.dependencies =
                            t === null
                              ? null
                              : {
                                  lanes: t.lanes,
                                  firstContext: t.firstContext,
                                })),
                      (n = n.sibling));
                  return (et(gt, (gt.current & 1) | 2), e.child);
                }
                t = t.sibling;
              }
            a.tail !== null &&
              It() > Ms &&
              ((e.flags |= 128), (r = !0), jl(a, !1), (e.lanes = 4194304));
          }
        else {
          if (!r)
            if (((t = mf(i)), t !== null)) {
              if (
                ((e.flags |= 128),
                (r = !0),
                (n = t.updateQueue),
                n !== null && ((e.updateQueue = n), (e.flags |= 4)),
                jl(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !i.alternate &&
                  !pt)
              )
                return (ln(e), null);
            } else
              2 * It() - a.renderingStartTime > Ms &&
                n !== 1073741824 &&
                ((e.flags |= 128), (r = !0), jl(a, !1), (e.lanes = 4194304));
          a.isBackwards
            ? ((i.sibling = e.child), (e.child = i))
            : ((n = a.last),
              n !== null ? (n.sibling = i) : (e.child = i),
              (a.last = i));
        }
        return a.tail !== null
          ? ((e = a.tail),
            (a.rendering = e),
            (a.tail = e.sibling),
            (a.renderingStartTime = It()),
            (e.sibling = null),
            (n = gt.current),
            et(gt, r ? (n & 1) | 2 : n & 1),
            e)
          : (ln(e), null);
      case 22:
      case 23:
        return (
          by(),
          (r = e.memoizedState !== null),
          t !== null && (t.memoizedState !== null) !== r && (e.flags |= 8192),
          r && e.mode & 1
            ? Gn & 1073741824 &&
              (ln(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : ln(e),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(W(156, e.tag));
  }
  function eO(t, e) {
    switch ((Yg(e), e.tag)) {
      case 1:
        return (
          zn(e.type) && lf(),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          Ts(),
          it(Fn),
          it(un),
          sy(),
          (t = e.flags),
          t & 65536 && !(t & 128) ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 5:
        return (iy(e), null);
      case 13:
        if (
          (it(gt), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(W(340));
          Es();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (it(gt), null);
      case 4:
        return (Ts(), null);
      case 10:
        return (ny(e.type._context), null);
      case 22:
      case 23:
        return (by(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ud = !1,
    cn = !1,
    tO = typeof WeakSet == "function" ? WeakSet : Set,
    le = null;
  function gs(t, e) {
    var n = t.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          xt(t, e, r);
        }
      else n.current = null;
  }
  function Lg(t, e, n) {
    try {
      n();
    } catch (r) {
      xt(t, e, r);
    }
  }
  var Wx = !1;
  function nO(t, e) {
    if (((ug = rf), (t = zk()), Jg(t))) {
      if ("selectionStart" in t)
        var n = { start: t.selectionStart, end: t.selectionEnd };
      else
        e: {
          n = ((n = t.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var o = r.anchorOffset,
              a = r.focusNode;
            r = r.focusOffset;
            try {
              (n.nodeType, a.nodeType);
            } catch {
              n = null;
              break e;
            }
            var i = 0,
              s = -1,
              l = -1,
              u = 0,
              c = 0,
              d = t,
              f = null;
            t: for (;;) {
              for (
                var p;
                d !== n || (o !== 0 && d.nodeType !== 3) || (s = i + o),
                  d !== a || (r !== 0 && d.nodeType !== 3) || (l = i + r),
                  d.nodeType === 3 && (i += d.nodeValue.length),
                  (p = d.firstChild) !== null;
              )
                ((f = d), (d = p));
              for (;;) {
                if (d === t) break t;
                if (
                  (f === n && ++u === o && (s = i),
                  f === a && ++c === r && (l = i),
                  (p = d.nextSibling) !== null)
                )
                  break;
                ((d = f), (f = d.parentNode));
              }
              d = p;
            }
            n = s === -1 || l === -1 ? null : { start: s, end: l };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      dg = { focusedElem: t, selectionRange: n }, rf = !1, le = e;
      le !== null;
    )
      if (
        ((e = le), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        ((t.return = e), (le = t));
      else
        for (; le !== null;) {
          e = le;
          try {
            var h = e.alternate;
            if (e.flags & 1024)
              switch (e.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (h !== null) {
                    var m = h.memoizedProps,
                      b = h.memoizedState,
                      g = e.stateNode,
                      v = g.getSnapshotBeforeUpdate(
                        e.elementType === e.type ? m : Ir(e.type, m),
                        b,
                      );
                    g.__reactInternalSnapshotBeforeUpdate = v;
                  }
                  break;
                case 3:
                  var x = e.stateNode.containerInfo;
                  x.nodeType === 1
                    ? (x.textContent = "")
                    : x.nodeType === 9 &&
                      x.documentElement &&
                      x.removeChild(x.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(W(163));
              }
          } catch (S) {
            xt(e, e.return, S);
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), (le = t));
            break;
          }
          le = e.return;
        }
    return ((h = Wx), (Wx = !1), h);
  }
  function ac(t, e, n) {
    var r = e.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var o = (r = r.next);
      do {
        if ((o.tag & t) === t) {
          var a = o.destroy;
          ((o.destroy = void 0), a !== void 0 && Lg(e, n, a));
        }
        o = o.next;
      } while (o !== r);
    }
  }
  function Nf(t, e) {
    if (
      ((e = e.updateQueue), (e = e !== null ? e.lastEffect : null), e !== null)
    ) {
      var n = (e = e.next);
      do {
        if ((n.tag & t) === t) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== e);
    }
  }
  function Tg(t) {
    var e = t.ref;
    if (e !== null) {
      var n = t.stateNode;
      switch (t.tag) {
        case 5:
          t = n;
          break;
        default:
          t = n;
      }
      typeof e == "function" ? e(t) : (e.current = t);
    }
  }
  function DS(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), DS(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 &&
        ((e = t.stateNode),
        e !== null &&
          (delete e[Wr],
          delete e[bc],
          delete e[hg],
          delete e[FR],
          delete e[zR])),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  function _S(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 4;
  }
  function Vx(t) {
    e: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || _S(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Ag(t, e, n) {
    var r = t.tag;
    if (r === 5 || r === 6)
      ((t = t.stateNode),
        e
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(t, e)
            : n.insertBefore(t, e)
          : (n.nodeType === 8
              ? ((e = n.parentNode), e.insertBefore(t, n))
              : ((e = n), e.appendChild(t)),
            (n = n._reactRootContainer),
            n != null || e.onclick !== null || (e.onclick = sf)));
    else if (r !== 4 && ((t = t.child), t !== null))
      for (Ag(t, e, n), t = t.sibling; t !== null;)
        (Ag(t, e, n), (t = t.sibling));
  }
  function Mg(t, e, n) {
    var r = t.tag;
    if (r === 5 || r === 6)
      ((t = t.stateNode), e ? n.insertBefore(t, e) : n.appendChild(t));
    else if (r !== 4 && ((t = t.child), t !== null))
      for (Mg(t, e, n), t = t.sibling; t !== null;)
        (Mg(t, e, n), (t = t.sibling));
  }
  var Gt = null,
    Er = !1;
  function Vo(t, e, n) {
    for (n = n.child; n !== null;) (BS(t, e, n), (n = n.sibling));
  }
  function BS(t, e, n) {
    if (Vr && typeof Vr.onCommitFiberUnmount == "function")
      try {
        Vr.onCommitFiberUnmount(wf, n);
      } catch {}
    switch (n.tag) {
      case 5:
        cn || gs(n, e);
      case 6:
        var r = Gt,
          o = Er;
        ((Gt = null),
          Vo(t, e, n),
          (Gt = r),
          (Er = o),
          Gt !== null &&
            (Er
              ? ((t = Gt),
                (n = n.stateNode),
                t.nodeType === 8
                  ? t.parentNode.removeChild(n)
                  : t.removeChild(n))
              : Gt.removeChild(n.stateNode)));
        break;
      case 18:
        Gt !== null &&
          (Er
            ? ((t = Gt),
              (n = n.stateNode),
              t.nodeType === 8
                ? Om(t.parentNode, n)
                : t.nodeType === 1 && Om(t, n),
              pc(t))
            : Om(Gt, n.stateNode));
        break;
      case 4:
        ((r = Gt),
          (o = Er),
          (Gt = n.stateNode.containerInfo),
          (Er = !0),
          Vo(t, e, n),
          (Gt = r),
          (Er = o));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !cn &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          o = r = r.next;
          do {
            var a = o,
              i = a.destroy;
            ((a = a.tag),
              i !== void 0 && (a & 2 || a & 4) && Lg(n, e, i),
              (o = o.next));
          } while (o !== r);
        }
        Vo(t, e, n);
        break;
      case 1:
        if (
          !cn &&
          (gs(n, e),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            ((r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount());
          } catch (s) {
            xt(n, e, s);
          }
        Vo(t, e, n);
        break;
      case 21:
        Vo(t, e, n);
        break;
      case 22:
        n.mode & 1
          ? ((cn = (r = cn) || n.memoizedState !== null), Vo(t, e, n), (cn = r))
          : Vo(t, e, n);
        break;
      default:
        Vo(t, e, n);
    }
  }
  function jx(t) {
    var e = t.updateQueue;
    if (e !== null) {
      t.updateQueue = null;
      var n = t.stateNode;
      (n === null && (n = t.stateNode = new tO()),
        e.forEach(function (r) {
          var o = dO.bind(null, t, r);
          n.has(r) || (n.add(r), r.then(o, o));
        }));
    }
  }
  function Cr(t, e) {
    var n = e.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var o = n[r];
        try {
          var a = t,
            i = e,
            s = i;
          e: for (; s !== null;) {
            switch (s.tag) {
              case 5:
                ((Gt = s.stateNode), (Er = !1));
                break e;
              case 3:
                ((Gt = s.stateNode.containerInfo), (Er = !0));
                break e;
              case 4:
                ((Gt = s.stateNode.containerInfo), (Er = !0));
                break e;
            }
            s = s.return;
          }
          if (Gt === null) throw Error(W(160));
          (BS(a, i, o), (Gt = null), (Er = !1));
          var l = o.alternate;
          (l !== null && (l.return = null), (o.return = null));
        } catch (u) {
          xt(o, e, u);
        }
      }
    if (e.subtreeFlags & 12854)
      for (e = e.child; e !== null;) (FS(e, t), (e = e.sibling));
  }
  function FS(t, e) {
    var n = t.alternate,
      r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Cr(e, t), $r(t), r & 4)) {
          try {
            (ac(3, t, t.return), Nf(3, t));
          } catch (m) {
            xt(t, t.return, m);
          }
          try {
            ac(5, t, t.return);
          } catch (m) {
            xt(t, t.return, m);
          }
        }
        break;
      case 1:
        (Cr(e, t), $r(t), r & 512 && n !== null && gs(n, n.return));
        break;
      case 5:
        if (
          (Cr(e, t),
          $r(t),
          r & 512 && n !== null && gs(n, n.return),
          t.flags & 32)
        ) {
          var o = t.stateNode;
          try {
            cc(o, "");
          } catch (m) {
            xt(t, t.return, m);
          }
        }
        if (r & 4 && ((o = t.stateNode), o != null)) {
          var a = t.memoizedProps,
            i = n !== null ? n.memoizedProps : a,
            s = t.type,
            l = t.updateQueue;
          if (((t.updateQueue = null), l !== null))
            try {
              (s === "input" &&
                a.type === "radio" &&
                a.name != null &&
                ik(o, a),
                eg(s, i));
              var u = eg(s, a);
              for (i = 0; i < l.length; i += 2) {
                var c = l[i],
                  d = l[i + 1];
                c === "style"
                  ? dk(o, d)
                  : c === "dangerouslySetInnerHTML"
                    ? ck(o, d)
                    : c === "children"
                      ? cc(o, d)
                      : Bg(o, c, d, u);
              }
              switch (s) {
                case "input":
                  Xm(o, a);
                  break;
                case "textarea":
                  sk(o, a);
                  break;
                case "select":
                  var f = o._wrapperState.wasMultiple;
                  o._wrapperState.wasMultiple = !!a.multiple;
                  var p = a.value;
                  p != null
                    ? bs(o, !!a.multiple, p, !1)
                    : f !== !!a.multiple &&
                      (a.defaultValue != null
                        ? bs(o, !!a.multiple, a.defaultValue, !0)
                        : bs(o, !!a.multiple, a.multiple ? [] : "", !1));
              }
              o[bc] = a;
            } catch (m) {
              xt(t, t.return, m);
            }
        }
        break;
      case 6:
        if ((Cr(e, t), $r(t), r & 4)) {
          if (t.stateNode === null) throw Error(W(162));
          ((o = t.stateNode), (a = t.memoizedProps));
          try {
            o.nodeValue = a;
          } catch (m) {
            xt(t, t.return, m);
          }
        }
        break;
      case 3:
        if (
          (Cr(e, t), $r(t), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            pc(e.containerInfo);
          } catch (m) {
            xt(t, t.return, m);
          }
        break;
      case 4:
        (Cr(e, t), $r(t));
        break;
      case 13:
        (Cr(e, t),
          $r(t),
          (o = t.child),
          o.flags & 8192 &&
            ((a = o.memoizedState !== null),
            (o.stateNode.isHidden = a),
            !a ||
              (o.alternate !== null && o.alternate.memoizedState !== null) ||
              (gy = It())),
          r & 4 && jx(t));
        break;
      case 22:
        if (
          ((c = n !== null && n.memoizedState !== null),
          t.mode & 1 ? ((cn = (u = cn) || c), Cr(e, t), (cn = u)) : Cr(e, t),
          $r(t),
          r & 8192)
        ) {
          if (
            ((u = t.memoizedState !== null),
            (t.stateNode.isHidden = u) && !c && t.mode & 1)
          )
            for (le = t, c = t.child; c !== null;) {
              for (d = le = c; le !== null;) {
                switch (((f = le), (p = f.child), f.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    ac(4, f, f.return);
                    break;
                  case 1:
                    gs(f, f.return);
                    var h = f.stateNode;
                    if (typeof h.componentWillUnmount == "function") {
                      ((r = f), (n = f.return));
                      try {
                        ((e = r),
                          (h.props = e.memoizedProps),
                          (h.state = e.memoizedState),
                          h.componentWillUnmount());
                      } catch (m) {
                        xt(r, n, m);
                      }
                    }
                    break;
                  case 5:
                    gs(f, f.return);
                    break;
                  case 22:
                    if (f.memoizedState !== null) {
                      Gx(d);
                      continue;
                    }
                }
                p !== null ? ((p.return = f), (le = p)) : Gx(d);
              }
              c = c.sibling;
            }
          e: for (c = null, d = t; ;) {
            if (d.tag === 5) {
              if (c === null) {
                c = d;
                try {
                  ((o = d.stateNode),
                    u
                      ? ((a = o.style),
                        typeof a.setProperty == "function"
                          ? a.setProperty("display", "none", "important")
                          : (a.display = "none"))
                      : ((s = d.stateNode),
                        (l = d.memoizedProps.style),
                        (i =
                          l != null && l.hasOwnProperty("display")
                            ? l.display
                            : null),
                        (s.style.display = uk("display", i))));
                } catch (m) {
                  xt(t, t.return, m);
                }
              }
            } else if (d.tag === 6) {
              if (c === null)
                try {
                  d.stateNode.nodeValue = u ? "" : d.memoizedProps;
                } catch (m) {
                  xt(t, t.return, m);
                }
            } else if (
              ((d.tag !== 22 && d.tag !== 23) ||
                d.memoizedState === null ||
                d === t) &&
              d.child !== null
            ) {
              ((d.child.return = d), (d = d.child));
              continue;
            }
            if (d === t) break e;
            for (; d.sibling === null;) {
              if (d.return === null || d.return === t) break e;
              (c === d && (c = null), (d = d.return));
            }
            (c === d && (c = null),
              (d.sibling.return = d.return),
              (d = d.sibling));
          }
        }
        break;
      case 19:
        (Cr(e, t), $r(t), r & 4 && jx(t));
        break;
      case 21:
        break;
      default:
        (Cr(e, t), $r(t));
    }
  }
  function $r(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        e: {
          for (var n = t.return; n !== null;) {
            if (_S(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(W(160));
        }
        switch (r.tag) {
          case 5:
            var o = r.stateNode;
            r.flags & 32 && (cc(o, ""), (r.flags &= -33));
            var a = Vx(t);
            Mg(t, a, o);
            break;
          case 3:
          case 4:
            var i = r.stateNode.containerInfo,
              s = Vx(t);
            Ag(t, s, i);
            break;
          default:
            throw Error(W(161));
        }
      } catch (l) {
        xt(t, t.return, l);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function rO(t, e, n) {
    ((le = t), zS(t, e, n));
  }
  function zS(t, e, n) {
    for (var r = (t.mode & 1) !== 0; le !== null;) {
      var o = le,
        a = o.child;
      if (o.tag === 22 && r) {
        var i = o.memoizedState !== null || Ud;
        if (!i) {
          var s = o.alternate,
            l = (s !== null && s.memoizedState !== null) || cn;
          s = Ud;
          var u = cn;
          if (((Ud = i), (cn = l) && !u))
            for (le = o; le !== null;)
              ((i = le),
                (l = i.child),
                i.tag === 22 && i.memoizedState !== null
                  ? Xx(o)
                  : l !== null
                    ? ((l.return = i), (le = l))
                    : Xx(o));
          for (; a !== null;) ((le = a), zS(a, e, n), (a = a.sibling));
          ((le = o), (Ud = s), (cn = u));
        }
        Kx(t, e, n);
      } else
        o.subtreeFlags & 8772 && a !== null
          ? ((a.return = o), (le = a))
          : Kx(t, e, n);
    }
  }
  function Kx(t) {
    for (; le !== null;) {
      var e = le;
      if (e.flags & 8772) {
        var n = e.alternate;
        try {
          if (e.flags & 8772)
            switch (e.tag) {
              case 0:
              case 11:
              case 15:
                cn || Nf(5, e);
                break;
              case 1:
                var r = e.stateNode;
                if (e.flags & 4 && !cn)
                  if (n === null) r.componentDidMount();
                  else {
                    var o =
                      e.elementType === e.type
                        ? n.memoizedProps
                        : Ir(e.type, n.memoizedProps);
                    r.componentDidUpdate(
                      o,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var a = e.updateQueue;
                a !== null && Nx(e, a, r);
                break;
              case 3:
                var i = e.updateQueue;
                if (i !== null) {
                  if (((n = null), e.child !== null))
                    switch (e.child.tag) {
                      case 5:
                        n = e.child.stateNode;
                        break;
                      case 1:
                        n = e.child.stateNode;
                    }
                  Nx(e, i, n);
                }
                break;
              case 5:
                var s = e.stateNode;
                if (n === null && e.flags & 4) {
                  n = s;
                  var l = e.memoizedProps;
                  switch (e.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      l.autoFocus && n.focus();
                      break;
                    case "img":
                      l.src && (n.src = l.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (e.memoizedState === null) {
                  var u = e.alternate;
                  if (u !== null) {
                    var c = u.memoizedState;
                    if (c !== null) {
                      var d = c.dehydrated;
                      d !== null && pc(d);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(W(163));
            }
          cn || (e.flags & 512 && Tg(e));
        } catch (f) {
          xt(e, e.return, f);
        }
      }
      if (e === t) {
        le = null;
        break;
      }
      if (((n = e.sibling), n !== null)) {
        ((n.return = e.return), (le = n));
        break;
      }
      le = e.return;
    }
  }
  function Gx(t) {
    for (; le !== null;) {
      var e = le;
      if (e === t) {
        le = null;
        break;
      }
      var n = e.sibling;
      if (n !== null) {
        ((n.return = e.return), (le = n));
        break;
      }
      le = e.return;
    }
  }
  function Xx(t) {
    for (; le !== null;) {
      var e = le;
      try {
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            var n = e.return;
            try {
              Nf(4, e);
            } catch (l) {
              xt(e, n, l);
            }
            break;
          case 1:
            var r = e.stateNode;
            if (typeof r.componentDidMount == "function") {
              var o = e.return;
              try {
                r.componentDidMount();
              } catch (l) {
                xt(e, o, l);
              }
            }
            var a = e.return;
            try {
              Tg(e);
            } catch (l) {
              xt(e, a, l);
            }
            break;
          case 5:
            var i = e.return;
            try {
              Tg(e);
            } catch (l) {
              xt(e, i, l);
            }
        }
      } catch (l) {
        xt(e, e.return, l);
      }
      if (e === t) {
        le = null;
        break;
      }
      var s = e.sibling;
      if (s !== null) {
        ((s.return = e.return), (le = s));
        break;
      }
      le = e.return;
    }
  }
  var oO = Math.ceil,
    bf = So.ReactCurrentDispatcher,
    hy = So.ReactCurrentOwner,
    dr = So.ReactCurrentBatchConfig,
    Pe = 0,
    jt = null,
    Ot = null,
    Xt = 0,
    Gn = 0,
    ys = ca(0),
    Ut = 0,
    Cc = null,
    ti = 0,
    Rf = 0,
    my = 0,
    ic = null,
    _n = null,
    gy = 0,
    Ms = 1 / 0,
    po = null,
    vf = !1,
    Ng = null,
    ra = null,
    Hd = !1,
    Qo = null,
    xf = 0,
    sc = 0,
    Rg = null,
    Xd = -1,
    Jd = 0;
  function kn() {
    return Pe & 6 ? It() : Xd !== -1 ? Xd : (Xd = It());
  }
  function oa(t) {
    return t.mode & 1
      ? Pe & 2 && Xt !== 0
        ? Xt & -Xt
        : HR.transition !== null
          ? (Jd === 0 && (Jd = wk()), Jd)
          : ((t = qe),
            t !== 0 ||
              ((t = window.event), (t = t === void 0 ? 16 : Mk(t.type))),
            t)
      : 1;
  }
  function Ar(t, e, n, r) {
    if (50 < sc) throw ((sc = 0), (Rg = null), Error(W(185)));
    (Ic(t, n, r),
      (!(Pe & 2) || t !== jt) &&
        (t === jt && (!(Pe & 2) && (Rf |= n), Ut === 4 && Xo(t, Xt)),
        Un(t, r),
        n === 1 &&
          Pe === 0 &&
          !(e.mode & 1) &&
          ((Ms = It() + 500), Tf && ua())));
  }
  function Un(t, e) {
    var n = t.callbackNode;
    qN(t, e);
    var r = nf(t, t === jt ? Xt : 0);
    if (r === 0)
      (n !== null && rx(n), (t.callbackNode = null), (t.callbackPriority = 0));
    else if (((e = r & -r), t.callbackPriority !== e)) {
      if ((n != null && rx(n), e === 1))
        (t.tag === 0 ? UR(Jx.bind(null, t)) : Xk(Jx.bind(null, t)),
          _R(function () {
            !(Pe & 6) && ua();
          }),
          (n = null));
      else {
        switch (Ck(r)) {
          case 1:
            n = $g;
            break;
          case 4:
            n = kk;
            break;
          case 16:
            n = tf;
            break;
          case 536870912:
            n = Sk;
            break;
          default:
            n = tf;
        }
        n = KS(n, US.bind(null, t));
      }
      ((t.callbackPriority = e), (t.callbackNode = n));
    }
  }
  function US(t, e) {
    if (((Xd = -1), (Jd = 0), Pe & 6)) throw Error(W(327));
    var n = t.callbackNode;
    if (ws() && t.callbackNode !== n) return null;
    var r = nf(t, t === jt ? Xt : 0);
    if (r === 0) return null;
    if (r & 30 || r & t.expiredLanes || e) e = kf(t, r);
    else {
      e = r;
      var o = Pe;
      Pe |= 2;
      var a = $S();
      (jt !== t || Xt !== e) && ((po = null), (Ms = It() + 500), Ja(t, e));
      do
        try {
          sO();
          break;
        } catch (s) {
          HS(t, s);
        }
      while (!0);
      (ty(),
        (bf.current = a),
        (Pe = o),
        Ot !== null ? (e = 0) : ((jt = null), (Xt = 0), (e = Ut)));
    }
    if (e !== 0) {
      if (
        (e === 2 && ((o = ag(t)), o !== 0 && ((r = o), (e = Og(t, o)))),
        e === 1)
      )
        throw ((n = Cc), Ja(t, 0), Xo(t, r), Un(t, It()), n);
      if (e === 6) Xo(t, r);
      else {
        if (
          ((o = t.current.alternate),
          !(r & 30) &&
            !aO(o) &&
            ((e = kf(t, r)),
            e === 2 && ((a = ag(t)), a !== 0 && ((r = a), (e = Og(t, a)))),
            e === 1))
        )
          throw ((n = Cc), Ja(t, 0), Xo(t, r), Un(t, It()), n);
        switch (((t.finishedWork = o), (t.finishedLanes = r), e)) {
          case 0:
          case 1:
            throw Error(W(345));
          case 2:
            ja(t, _n, po);
            break;
          case 3:
            if (
              (Xo(t, r),
              (r & 130023424) === r && ((e = gy + 500 - It()), 10 < e))
            ) {
              if (nf(t, 0) !== 0) break;
              if (((o = t.suspendedLanes), (o & r) !== r)) {
                (kn(), (t.pingedLanes |= t.suspendedLanes & o));
                break;
              }
              t.timeoutHandle = pg(ja.bind(null, t, _n, po), e);
              break;
            }
            ja(t, _n, po);
            break;
          case 4:
            if ((Xo(t, r), (r & 4194240) === r)) break;
            for (e = t.eventTimes, o = -1; 0 < r;) {
              var i = 31 - Tr(r);
              ((a = 1 << i), (i = e[i]), i > o && (o = i), (r &= ~a));
            }
            if (
              ((r = o),
              (r = It() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                    ? 480
                    : 1080 > r
                      ? 1080
                      : 1920 > r
                        ? 1920
                        : 3e3 > r
                          ? 3e3
                          : 4320 > r
                            ? 4320
                            : 1960 * oO(r / 1960)) - r),
              10 < r)
            ) {
              t.timeoutHandle = pg(ja.bind(null, t, _n, po), r);
              break;
            }
            ja(t, _n, po);
            break;
          case 5:
            ja(t, _n, po);
            break;
          default:
            throw Error(W(329));
        }
      }
    }
    return (Un(t, It()), t.callbackNode === n ? US.bind(null, t) : null);
  }
  function Og(t, e) {
    var n = ic;
    return (
      t.current.memoizedState.isDehydrated && (Ja(t, e).flags |= 256),
      (t = kf(t, e)),
      t !== 2 && ((e = _n), (_n = n), e !== null && Pg(e)),
      t
    );
  }
  function Pg(t) {
    _n === null ? (_n = t) : _n.push.apply(_n, t);
  }
  function aO(t) {
    for (var e = t; ;) {
      if (e.flags & 16384) {
        var n = e.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var o = n[r],
              a = o.getSnapshot;
            o = o.value;
            try {
              if (!Mr(a(), o)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
        ((n.return = e), (e = n));
      else {
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function Xo(t, e) {
    for (
      e &= ~my,
        e &= ~Rf,
        t.suspendedLanes |= e,
        t.pingedLanes &= ~e,
        t = t.expirationTimes;
      0 < e;
    ) {
      var n = 31 - Tr(e),
        r = 1 << n;
      ((t[n] = -1), (e &= ~r));
    }
  }
  function Jx(t) {
    if (Pe & 6) throw Error(W(327));
    ws();
    var e = nf(t, 0);
    if (!(e & 1)) return (Un(t, It()), null);
    var n = kf(t, e);
    if (t.tag !== 0 && n === 2) {
      var r = ag(t);
      r !== 0 && ((e = r), (n = Og(t, r)));
    }
    if (n === 1) throw ((n = Cc), Ja(t, 0), Xo(t, e), Un(t, It()), n);
    if (n === 6) throw Error(W(345));
    return (
      (t.finishedWork = t.current.alternate),
      (t.finishedLanes = e),
      ja(t, _n, po),
      Un(t, It()),
      null
    );
  }
  function yy(t, e) {
    var n = Pe;
    Pe |= 1;
    try {
      return t(e);
    } finally {
      ((Pe = n), Pe === 0 && ((Ms = It() + 500), Tf && ua()));
    }
  }
  function ni(t) {
    Qo !== null && Qo.tag === 0 && !(Pe & 6) && ws();
    var e = Pe;
    Pe |= 1;
    var n = dr.transition,
      r = qe;
    try {
      if (((dr.transition = null), (qe = 1), t)) return t();
    } finally {
      ((qe = r), (dr.transition = n), (Pe = e), !(Pe & 6) && ua());
    }
  }
  function by() {
    ((Gn = ys.current), it(ys));
  }
  function Ja(t, e) {
    ((t.finishedWork = null), (t.finishedLanes = 0));
    var n = t.timeoutHandle;
    if ((n !== -1 && ((t.timeoutHandle = -1), DR(n)), Ot !== null))
      for (n = Ot.return; n !== null;) {
        var r = n;
        switch ((Yg(r), r.tag)) {
          case 1:
            ((r = r.type.childContextTypes), r != null && lf());
            break;
          case 3:
            (Ts(), it(Fn), it(un), sy());
            break;
          case 5:
            iy(r);
            break;
          case 4:
            Ts();
            break;
          case 13:
            it(gt);
            break;
          case 19:
            it(gt);
            break;
          case 10:
            ny(r.type._context);
            break;
          case 22:
          case 23:
            by();
        }
        n = n.return;
      }
    if (
      ((jt = t),
      (Ot = t = aa(t.current, null)),
      (Xt = Gn = e),
      (Ut = 0),
      (Cc = null),
      (my = Rf = ti = 0),
      (_n = ic = null),
      Ga !== null)
    ) {
      for (e = 0; e < Ga.length; e++)
        if (((n = Ga[e]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var o = r.next,
            a = n.pending;
          if (a !== null) {
            var i = a.next;
            ((a.next = o), (r.next = i));
          }
          n.pending = r;
        }
      Ga = null;
    }
    return t;
  }
  function HS(t, e) {
    do {
      var n = Ot;
      try {
        if ((ty(), (jd.current = yf), gf)) {
          for (var r = yt.memoizedState; r !== null;) {
            var o = r.queue;
            (o !== null && (o.pending = null), (r = r.next));
          }
          gf = !1;
        }
        if (
          ((ei = 0),
          (Vt = zt = yt = null),
          (oc = !1),
          (kc = 0),
          (hy.current = null),
          n === null || n.return === null)
        ) {
          ((Ut = 1), (Cc = e), (Ot = null));
          break;
        }
        e: {
          var a = t,
            i = n.return,
            s = n,
            l = e;
          if (
            ((e = Xt),
            (s.flags |= 32768),
            l !== null && typeof l == "object" && typeof l.then == "function")
          ) {
            var u = l,
              c = s,
              d = c.tag;
            if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
              var f = c.alternate;
              f
                ? ((c.updateQueue = f.updateQueue),
                  (c.memoizedState = f.memoizedState),
                  (c.lanes = f.lanes))
                : ((c.updateQueue = null), (c.memoizedState = null));
            }
            var p = Bx(i);
            if (p !== null) {
              ((p.flags &= -257),
                Fx(p, i, s, a, e),
                p.mode & 1 && _x(a, u, e),
                (e = p),
                (l = u));
              var h = e.updateQueue;
              if (h === null) {
                var m = new Set();
                (m.add(l), (e.updateQueue = m));
              } else h.add(l);
              break e;
            } else {
              if (!(e & 1)) {
                (_x(a, u, e), vy());
                break e;
              }
              l = Error(W(426));
            }
          } else if (pt && s.mode & 1) {
            var b = Bx(i);
            if (b !== null) {
              (!(b.flags & 65536) && (b.flags |= 256),
                Fx(b, i, s, a, e),
                Zg(As(l, s)));
              break e;
            }
          }
          ((a = l = As(l, s)),
            Ut !== 4 && (Ut = 2),
            ic === null ? (ic = [a]) : ic.push(a),
            (a = i));
          do {
            switch (a.tag) {
              case 3:
                ((a.flags |= 65536), (e &= -e), (a.lanes |= e));
                var g = CS(a, l, e);
                Mx(a, g);
                break e;
              case 1:
                s = l;
                var v = a.type,
                  x = a.stateNode;
                if (
                  !(a.flags & 128) &&
                  (typeof v.getDerivedStateFromError == "function" ||
                    (x !== null &&
                      typeof x.componentDidCatch == "function" &&
                      (ra === null || !ra.has(x))))
                ) {
                  ((a.flags |= 65536), (e &= -e), (a.lanes |= e));
                  var S = IS(a, s, e);
                  Mx(a, S);
                  break e;
                }
            }
            a = a.return;
          } while (a !== null);
        }
        WS(n);
      } catch (I) {
        ((e = I), Ot === n && n !== null && (Ot = n = n.return));
        continue;
      }
      break;
    } while (!0);
  }
  function $S() {
    var t = bf.current;
    return ((bf.current = yf), t === null ? yf : t);
  }
  function vy() {
    ((Ut === 0 || Ut === 3 || Ut === 2) && (Ut = 4),
      jt === null || (!(ti & 268435455) && !(Rf & 268435455)) || Xo(jt, Xt));
  }
  function kf(t, e) {
    var n = Pe;
    Pe |= 2;
    var r = $S();
    (jt !== t || Xt !== e) && ((po = null), Ja(t, e));
    do
      try {
        iO();
        break;
      } catch (o) {
        HS(t, o);
      }
    while (!0);
    if ((ty(), (Pe = n), (bf.current = r), Ot !== null)) throw Error(W(261));
    return ((jt = null), (Xt = 0), Ut);
  }
  function iO() {
    for (; Ot !== null;) qS(Ot);
  }
  function sO() {
    for (; Ot !== null && !PN();) qS(Ot);
  }
  function qS(t) {
    var e = jS(t.alternate, t, Gn);
    ((t.memoizedProps = t.pendingProps),
      e === null ? WS(t) : (Ot = e),
      (hy.current = null));
  }
  function WS(t) {
    var e = t;
    do {
      var n = e.alternate;
      if (((t = e.return), e.flags & 32768)) {
        if (((n = eO(n, e)), n !== null)) {
          ((n.flags &= 32767), (Ot = n));
          return;
        }
        if (t !== null)
          ((t.flags |= 32768), (t.subtreeFlags = 0), (t.deletions = null));
        else {
          ((Ut = 6), (Ot = null));
          return;
        }
      } else if (((n = ZR(n, e, Gn)), n !== null)) {
        Ot = n;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        Ot = e;
        return;
      }
      Ot = e = t;
    } while (e !== null);
    Ut === 0 && (Ut = 5);
  }
  function ja(t, e, n) {
    var r = qe,
      o = dr.transition;
    try {
      ((dr.transition = null), (qe = 1), lO(t, e, n, r));
    } finally {
      ((dr.transition = o), (qe = r));
    }
    return null;
  }
  function lO(t, e, n, r) {
    do ws();
    while (Qo !== null);
    if (Pe & 6) throw Error(W(327));
    n = t.finishedWork;
    var o = t.finishedLanes;
    if (n === null) return null;
    if (((t.finishedWork = null), (t.finishedLanes = 0), n === t.current))
      throw Error(W(177));
    ((t.callbackNode = null), (t.callbackPriority = 0));
    var a = n.lanes | n.childLanes;
    if (
      (WN(t, a),
      t === jt && ((Ot = jt = null), (Xt = 0)),
      (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
        Hd ||
        ((Hd = !0),
        KS(tf, function () {
          return (ws(), null);
        })),
      (a = (n.flags & 15990) !== 0),
      n.subtreeFlags & 15990 || a)
    ) {
      ((a = dr.transition), (dr.transition = null));
      var i = qe;
      qe = 1;
      var s = Pe;
      ((Pe |= 4),
        (hy.current = null),
        nO(t, n),
        FS(n, t),
        MR(dg),
        (rf = !!ug),
        (dg = ug = null),
        (t.current = n),
        rO(n, t, o),
        DN(),
        (Pe = s),
        (qe = i),
        (dr.transition = a));
    } else t.current = n;
    if (
      (Hd && ((Hd = !1), (Qo = t), (xf = o)),
      (a = t.pendingLanes),
      a === 0 && (ra = null),
      FN(n.stateNode, r),
      Un(t, It()),
      e !== null)
    )
      for (r = t.onRecoverableError, n = 0; n < e.length; n++)
        ((o = e[n]), r(o.value, { componentStack: o.stack, digest: o.digest }));
    if (vf) throw ((vf = !1), (t = Ng), (Ng = null), t);
    return (
      xf & 1 && t.tag !== 0 && ws(),
      (a = t.pendingLanes),
      a & 1 ? (t === Rg ? sc++ : ((sc = 0), (Rg = t))) : (sc = 0),
      ua(),
      null
    );
  }
  function ws() {
    if (Qo !== null) {
      var t = Ck(xf),
        e = dr.transition,
        n = qe;
      try {
        if (((dr.transition = null), (qe = 16 > t ? 16 : t), Qo === null))
          var r = !1;
        else {
          if (((t = Qo), (Qo = null), (xf = 0), Pe & 6)) throw Error(W(331));
          var o = Pe;
          for (Pe |= 4, le = t.current; le !== null;) {
            var a = le,
              i = a.child;
            if (le.flags & 16) {
              var s = a.deletions;
              if (s !== null) {
                for (var l = 0; l < s.length; l++) {
                  var u = s[l];
                  for (le = u; le !== null;) {
                    var c = le;
                    switch (c.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ac(8, c, a);
                    }
                    var d = c.child;
                    if (d !== null) ((d.return = c), (le = d));
                    else
                      for (; le !== null;) {
                        c = le;
                        var f = c.sibling,
                          p = c.return;
                        if ((DS(c), c === u)) {
                          le = null;
                          break;
                        }
                        if (f !== null) {
                          ((f.return = p), (le = f));
                          break;
                        }
                        le = p;
                      }
                  }
                }
                var h = a.alternate;
                if (h !== null) {
                  var m = h.child;
                  if (m !== null) {
                    h.child = null;
                    do {
                      var b = m.sibling;
                      ((m.sibling = null), (m = b));
                    } while (m !== null);
                  }
                }
                le = a;
              }
            }
            if (a.subtreeFlags & 2064 && i !== null) ((i.return = a), (le = i));
            else
              e: for (; le !== null;) {
                if (((a = le), a.flags & 2048))
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      ac(9, a, a.return);
                  }
                var g = a.sibling;
                if (g !== null) {
                  ((g.return = a.return), (le = g));
                  break e;
                }
                le = a.return;
              }
          }
          var v = t.current;
          for (le = v; le !== null;) {
            i = le;
            var x = i.child;
            if (i.subtreeFlags & 2064 && x !== null) ((x.return = i), (le = x));
            else
              e: for (i = v; le !== null;) {
                if (((s = le), s.flags & 2048))
                  try {
                    switch (s.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Nf(9, s);
                    }
                  } catch (I) {
                    xt(s, s.return, I);
                  }
                if (s === i) {
                  le = null;
                  break e;
                }
                var S = s.sibling;
                if (S !== null) {
                  ((S.return = s.return), (le = S));
                  break e;
                }
                le = s.return;
              }
          }
          if (
            ((Pe = o),
            ua(),
            Vr && typeof Vr.onPostCommitFiberRoot == "function")
          )
            try {
              Vr.onPostCommitFiberRoot(wf, t);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        ((qe = n), (dr.transition = e));
      }
    }
    return !1;
  }
  function Qx(t, e, n) {
    ((e = As(n, e)),
      (e = CS(t, e, 1)),
      (t = na(t, e, 1)),
      (e = kn()),
      t !== null && (Ic(t, 1, e), Un(t, e)));
  }
  function xt(t, e, n) {
    if (t.tag === 3) Qx(t, t, n);
    else
      for (; e !== null;) {
        if (e.tag === 3) {
          Qx(e, t, n);
          break;
        } else if (e.tag === 1) {
          var r = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (ra === null || !ra.has(r)))
          ) {
            ((t = As(n, t)),
              (t = IS(e, t, 1)),
              (e = na(e, t, 1)),
              (t = kn()),
              e !== null && (Ic(e, 1, t), Un(e, t)));
            break;
          }
        }
        e = e.return;
      }
  }
  function cO(t, e, n) {
    var r = t.pingCache;
    (r !== null && r.delete(e),
      (e = kn()),
      (t.pingedLanes |= t.suspendedLanes & n),
      jt === t &&
        (Xt & n) === n &&
        (Ut === 4 || (Ut === 3 && (Xt & 130023424) === Xt && 500 > It() - gy)
          ? Ja(t, 0)
          : (my |= n)),
      Un(t, e));
  }
  function VS(t, e) {
    e === 0 &&
      (t.mode & 1
        ? ((e = Ld), (Ld <<= 1), !(Ld & 130023424) && (Ld = 4194304))
        : (e = 1));
    var n = kn();
    ((t = xo(t, e)), t !== null && (Ic(t, e, n), Un(t, n)));
  }
  function uO(t) {
    var e = t.memoizedState,
      n = 0;
    (e !== null && (n = e.retryLane), VS(t, n));
  }
  function dO(t, e) {
    var n = 0;
    switch (t.tag) {
      case 13:
        var r = t.stateNode,
          o = t.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        r = t.stateNode;
        break;
      default:
        throw Error(W(314));
    }
    (r !== null && r.delete(e), VS(t, n));
  }
  var jS;
  jS = function (t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps || Fn.current) Bn = !0;
      else {
        if (!(t.lanes & n) && !(e.flags & 128)) return ((Bn = !1), YR(t, e, n));
        Bn = !!(t.flags & 131072);
      }
    else ((Bn = !1), pt && e.flags & 1048576 && Jk(e, df, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 2:
        var r = e.type;
        (Gd(t, e), (t = e.pendingProps));
        var o = Is(e, un.current);
        (Ss(e, n), (o = cy(null, e, r, t, o, n)));
        var a = uy();
        return (
          (e.flags |= 1),
          typeof o == "object" &&
          o !== null &&
          typeof o.render == "function" &&
          o.$$typeof === void 0
            ? ((e.tag = 1),
              (e.memoizedState = null),
              (e.updateQueue = null),
              zn(r) ? ((a = !0), cf(e)) : (a = !1),
              (e.memoizedState =
                o.state !== null && o.state !== void 0 ? o.state : null),
              oy(e),
              (o.updater = Mf),
              (e.stateNode = o),
              (o._reactInternals = e),
              xg(e, r, t, n),
              (e = wg(null, e, r, !0, a, n)))
            : ((e.tag = 0), pt && a && Qg(e), xn(null, e, o, n), (e = e.child)),
          e
        );
      case 16:
        r = e.elementType;
        e: {
          switch (
            (Gd(t, e),
            (t = e.pendingProps),
            (o = r._init),
            (r = o(r._payload)),
            (e.type = r),
            (o = e.tag = pO(r)),
            (t = Ir(r, t)),
            o)
          ) {
            case 0:
              e = Sg(null, e, r, t, n);
              break e;
            case 1:
              e = Hx(null, e, r, t, n);
              break e;
            case 11:
              e = zx(null, e, r, t, n);
              break e;
            case 14:
              e = Ux(null, e, r, Ir(r.type, t), n);
              break e;
          }
          throw Error(W(306, r, ""));
        }
        return e;
      case 0:
        return (
          (r = e.type),
          (o = e.pendingProps),
          (o = e.elementType === r ? o : Ir(r, o)),
          Sg(t, e, r, o, n)
        );
      case 1:
        return (
          (r = e.type),
          (o = e.pendingProps),
          (o = e.elementType === r ? o : Ir(r, o)),
          Hx(t, e, r, o, n)
        );
      case 3:
        e: {
          if ((AS(e), t === null)) throw Error(W(387));
          ((r = e.pendingProps),
            (a = e.memoizedState),
            (o = a.element),
            nS(t, e),
            hf(e, r, null, n));
          var i = e.memoizedState;
          if (((r = i.element), a.isDehydrated))
            if (
              ((a = {
                element: r,
                isDehydrated: !1,
                cache: i.cache,
                pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
                transitions: i.transitions,
              }),
              (e.updateQueue.baseState = a),
              (e.memoizedState = a),
              e.flags & 256)
            ) {
              ((o = As(Error(W(423)), e)), (e = $x(t, e, r, n, o)));
              break e;
            } else if (r !== o) {
              ((o = As(Error(W(424)), e)), (e = $x(t, e, r, n, o)));
              break e;
            } else
              for (
                Xn = ta(e.stateNode.containerInfo.firstChild),
                  Jn = e,
                  pt = !0,
                  Lr = null,
                  n = eS(e, null, r, n),
                  e.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
          else {
            if ((Es(), r === o)) {
              e = ko(t, e, n);
              break e;
            }
            xn(t, e, r, n);
          }
          e = e.child;
        }
        return e;
      case 5:
        return (
          rS(e),
          t === null && yg(e),
          (r = e.type),
          (o = e.pendingProps),
          (a = t !== null ? t.memoizedProps : null),
          (i = o.children),
          fg(r, o) ? (i = null) : a !== null && fg(r, a) && (e.flags |= 32),
          TS(t, e),
          xn(t, e, i, n),
          e.child
        );
      case 6:
        return (t === null && yg(e), null);
      case 13:
        return MS(t, e, n);
      case 4:
        return (
          ay(e, e.stateNode.containerInfo),
          (r = e.pendingProps),
          t === null ? (e.child = Ls(e, null, r, n)) : xn(t, e, r, n),
          e.child
        );
      case 11:
        return (
          (r = e.type),
          (o = e.pendingProps),
          (o = e.elementType === r ? o : Ir(r, o)),
          zx(t, e, r, o, n)
        );
      case 7:
        return (xn(t, e, e.pendingProps, n), e.child);
      case 8:
        return (xn(t, e, e.pendingProps.children, n), e.child);
      case 12:
        return (xn(t, e, e.pendingProps.children, n), e.child);
      case 10:
        e: {
          if (
            ((r = e.type._context),
            (o = e.pendingProps),
            (a = e.memoizedProps),
            (i = o.value),
            et(ff, r._currentValue),
            (r._currentValue = i),
            a !== null)
          )
            if (Mr(a.value, i)) {
              if (a.children === o.children && !Fn.current) {
                e = ko(t, e, n);
                break e;
              }
            } else
              for (a = e.child, a !== null && (a.return = e); a !== null;) {
                var s = a.dependencies;
                if (s !== null) {
                  i = a.child;
                  for (var l = s.firstContext; l !== null;) {
                    if (l.context === r) {
                      if (a.tag === 1) {
                        ((l = yo(-1, n & -n)), (l.tag = 2));
                        var u = a.updateQueue;
                        if (u !== null) {
                          u = u.shared;
                          var c = u.pending;
                          (c === null
                            ? (l.next = l)
                            : ((l.next = c.next), (c.next = l)),
                            (u.pending = l));
                        }
                      }
                      ((a.lanes |= n),
                        (l = a.alternate),
                        l !== null && (l.lanes |= n),
                        bg(a.return, n, e),
                        (s.lanes |= n));
                      break;
                    }
                    l = l.next;
                  }
                } else if (a.tag === 10) i = a.type === e.type ? null : a.child;
                else if (a.tag === 18) {
                  if (((i = a.return), i === null)) throw Error(W(341));
                  ((i.lanes |= n),
                    (s = i.alternate),
                    s !== null && (s.lanes |= n),
                    bg(i, n, e),
                    (i = a.sibling));
                } else i = a.child;
                if (i !== null) i.return = a;
                else
                  for (i = a; i !== null;) {
                    if (i === e) {
                      i = null;
                      break;
                    }
                    if (((a = i.sibling), a !== null)) {
                      ((a.return = i.return), (i = a));
                      break;
                    }
                    i = i.return;
                  }
                a = i;
              }
          (xn(t, e, o.children, n), (e = e.child));
        }
        return e;
      case 9:
        return (
          (o = e.type),
          (r = e.pendingProps.children),
          Ss(e, n),
          (o = fr(o)),
          (r = r(o)),
          (e.flags |= 1),
          xn(t, e, r, n),
          e.child
        );
      case 14:
        return (
          (r = e.type),
          (o = Ir(r, e.pendingProps)),
          (o = Ir(r.type, o)),
          Ux(t, e, r, o, n)
        );
      case 15:
        return ES(t, e, e.type, e.pendingProps, n);
      case 17:
        return (
          (r = e.type),
          (o = e.pendingProps),
          (o = e.elementType === r ? o : Ir(r, o)),
          Gd(t, e),
          (e.tag = 1),
          zn(r) ? ((t = !0), cf(e)) : (t = !1),
          Ss(e, n),
          wS(e, r, o),
          xg(e, r, o, n),
          wg(null, e, r, !0, t, n)
        );
      case 19:
        return NS(t, e, n);
      case 22:
        return LS(t, e, n);
    }
    throw Error(W(156, e.tag));
  };
  function KS(t, e) {
    return xk(t, e);
  }
  function fO(t, e, n, r) {
    ((this.tag = t),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ur(t, e, n, r) {
    return new fO(t, e, n, r);
  }
  function xy(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function pO(t) {
    if (typeof t == "function") return xy(t) ? 1 : 0;
    if (t != null) {
      if (((t = t.$$typeof), t === zg)) return 11;
      if (t === Ug) return 14;
    }
    return 2;
  }
  function aa(t, e) {
    var n = t.alternate;
    return (
      n === null
        ? ((n = ur(t.tag, e, t.key, t.mode)),
          (n.elementType = t.elementType),
          (n.type = t.type),
          (n.stateNode = t.stateNode),
          (n.alternate = t),
          (t.alternate = n))
        : ((n.pendingProps = e),
          (n.type = t.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = t.flags & 14680064),
      (n.childLanes = t.childLanes),
      (n.lanes = t.lanes),
      (n.child = t.child),
      (n.memoizedProps = t.memoizedProps),
      (n.memoizedState = t.memoizedState),
      (n.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (n.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (n.sibling = t.sibling),
      (n.index = t.index),
      (n.ref = t.ref),
      n
    );
  }
  function Qd(t, e, n, r, o, a) {
    var i = 2;
    if (((r = t), typeof t == "function")) xy(t) && (i = 1);
    else if (typeof t == "string") i = 5;
    else
      e: switch (t) {
        case ss:
          return Qa(n.children, o, a, e);
        case Fg:
          ((i = 8), (o |= 8));
          break;
        case Wm:
          return (
            (t = ur(12, n, e, o | 2)),
            (t.elementType = Wm),
            (t.lanes = a),
            t
          );
        case Vm:
          return (
            (t = ur(13, n, e, o)),
            (t.elementType = Vm),
            (t.lanes = a),
            t
          );
        case jm:
          return (
            (t = ur(19, n, e, o)),
            (t.elementType = jm),
            (t.lanes = a),
            t
          );
        case rk:
          return Of(n, o, a, e);
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case tk:
                i = 10;
                break e;
              case nk:
                i = 9;
                break e;
              case zg:
                i = 11;
                break e;
              case Ug:
                i = 14;
                break e;
              case jo:
                ((i = 16), (r = null));
                break e;
            }
          throw Error(W(130, t == null ? t : typeof t, ""));
      }
    return (
      (e = ur(i, n, e, o)),
      (e.elementType = t),
      (e.type = r),
      (e.lanes = a),
      e
    );
  }
  function Qa(t, e, n, r) {
    return ((t = ur(7, t, r, e)), (t.lanes = n), t);
  }
  function Of(t, e, n, r) {
    return (
      (t = ur(22, t, r, e)),
      (t.elementType = rk),
      (t.lanes = n),
      (t.stateNode = { isHidden: !1 }),
      t
    );
  }
  function Hm(t, e, n) {
    return ((t = ur(6, t, null, e)), (t.lanes = n), t);
  }
  function $m(t, e, n) {
    return (
      (e = ur(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = n),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  function hO(t, e, n, r, o) {
    ((this.tag = e),
      (this.containerInfo = t),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Im(0)),
      (this.expirationTimes = Im(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Im(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = o),
      (this.mutableSourceEagerHydrationData = null));
  }
  function ky(t, e, n, r, o, a, i, s, l) {
    return (
      (t = new hO(t, e, n, s, l)),
      e === 1 ? ((e = 1), a === !0 && (e |= 8)) : (e = 0),
      (a = ur(3, null, null, e)),
      (t.current = a),
      (a.stateNode = t),
      (a.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      oy(a),
      t
    );
  }
  function mO(t, e, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: is,
      key: r == null ? null : "" + r,
      children: t,
      containerInfo: e,
      implementation: n,
    };
  }
  function GS(t) {
    if (!t) return sa;
    t = t._reactInternals;
    e: {
      if (oi(t) !== t || t.tag !== 1) throw Error(W(170));
      var e = t;
      do {
        switch (e.tag) {
          case 3:
            e = e.stateNode.context;
            break e;
          case 1:
            if (zn(e.type)) {
              e = e.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        e = e.return;
      } while (e !== null);
      throw Error(W(171));
    }
    if (t.tag === 1) {
      var n = t.type;
      if (zn(n)) return Gk(t, n, e);
    }
    return e;
  }
  function XS(t, e, n, r, o, a, i, s, l) {
    return (
      (t = ky(n, r, !0, t, o, a, i, s, l)),
      (t.context = GS(null)),
      (n = t.current),
      (r = kn()),
      (o = oa(n)),
      (a = yo(r, o)),
      (a.callback = e ?? null),
      na(n, a, o),
      (t.current.lanes = o),
      Ic(t, o, r),
      Un(t, r),
      t
    );
  }
  function Pf(t, e, n, r) {
    var o = e.current,
      a = kn(),
      i = oa(o);
    return (
      (n = GS(n)),
      e.context === null ? (e.context = n) : (e.pendingContext = n),
      (e = yo(a, i)),
      (e.payload = { element: t }),
      (r = r === void 0 ? null : r),
      r !== null && (e.callback = r),
      (t = na(o, e, i)),
      t !== null && (Ar(t, o, i, a), Vd(t, o, i)),
      i
    );
  }
  function Sf(t) {
    if (((t = t.current), !t.child)) return null;
    switch (t.child.tag) {
      case 5:
        return t.child.stateNode;
      default:
        return t.child.stateNode;
    }
  }
  function Yx(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function Sy(t, e) {
    (Yx(t, e), (t = t.alternate) && Yx(t, e));
  }
  function gO() {
    return null;
  }
  var JS =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          console.error(t);
        };
  function wy(t) {
    this._internalRoot = t;
  }
  Df.prototype.render = wy.prototype.render = function (t) {
    var e = this._internalRoot;
    if (e === null) throw Error(W(409));
    Pf(t, e, null, null);
  };
  Df.prototype.unmount = wy.prototype.unmount = function () {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      (ni(function () {
        Pf(null, t, null, null);
      }),
        (e[vo] = null));
    }
  };
  function Df(t) {
    this._internalRoot = t;
  }
  Df.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = Lk();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < Go.length && e !== 0 && e < Go[n].priority; n++);
      (Go.splice(n, 0, t), n === 0 && Ak(t));
    }
  };
  function Cy(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function _f(t) {
    return !(
      !t ||
      (t.nodeType !== 1 &&
        t.nodeType !== 9 &&
        t.nodeType !== 11 &&
        (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Zx() {}
  function yO(t, e, n, r, o) {
    if (o) {
      if (typeof r == "function") {
        var a = r;
        r = function () {
          var u = Sf(i);
          a.call(u);
        };
      }
      var i = XS(e, r, t, 0, null, !1, !1, "", Zx);
      return (
        (t._reactRootContainer = i),
        (t[vo] = i.current),
        gc(t.nodeType === 8 ? t.parentNode : t),
        ni(),
        i
      );
    }
    for (; (o = t.lastChild);) t.removeChild(o);
    if (typeof r == "function") {
      var s = r;
      r = function () {
        var u = Sf(l);
        s.call(u);
      };
    }
    var l = ky(t, 0, !1, null, null, !1, !1, "", Zx);
    return (
      (t._reactRootContainer = l),
      (t[vo] = l.current),
      gc(t.nodeType === 8 ? t.parentNode : t),
      ni(function () {
        Pf(e, l, n, r);
      }),
      l
    );
  }
  function Bf(t, e, n, r, o) {
    var a = n._reactRootContainer;
    if (a) {
      var i = a;
      if (typeof o == "function") {
        var s = o;
        o = function () {
          var l = Sf(i);
          s.call(l);
        };
      }
      Pf(e, i, t, o);
    } else i = yO(n, e, t, o, r);
    return Sf(i);
  }
  Ik = function (t) {
    switch (t.tag) {
      case 3:
        var e = t.stateNode;
        if (e.current.memoizedState.isDehydrated) {
          var n = Ql(e.pendingLanes);
          n !== 0 &&
            (qg(e, n | 1), Un(e, It()), !(Pe & 6) && ((Ms = It() + 500), ua()));
        }
        break;
      case 13:
        (ni(function () {
          var r = xo(t, 1);
          if (r !== null) {
            var o = kn();
            Ar(r, t, 1, o);
          }
        }),
          Sy(t, 1));
    }
  };
  Wg = function (t) {
    if (t.tag === 13) {
      var e = xo(t, 134217728);
      if (e !== null) {
        var n = kn();
        Ar(e, t, 134217728, n);
      }
      Sy(t, 134217728);
    }
  };
  Ek = function (t) {
    if (t.tag === 13) {
      var e = oa(t),
        n = xo(t, e);
      if (n !== null) {
        var r = kn();
        Ar(n, t, e, r);
      }
      Sy(t, e);
    }
  };
  Lk = function () {
    return qe;
  };
  Tk = function (t, e) {
    var n = qe;
    try {
      return ((qe = t), e());
    } finally {
      qe = n;
    }
  };
  ng = function (t, e, n) {
    switch (e) {
      case "input":
        if ((Xm(t, n), (e = n.name), n.type === "radio" && e != null)) {
          for (n = t; n.parentNode;) n = n.parentNode;
          for (
            n = n.querySelectorAll(
              "input[name=" + JSON.stringify("" + e) + '][type="radio"]',
            ),
              e = 0;
            e < n.length;
            e++
          ) {
            var r = n[e];
            if (r !== t && r.form === t.form) {
              var o = Lf(r);
              if (!o) throw Error(W(90));
              (ak(r), Xm(r, o));
            }
          }
        }
        break;
      case "textarea":
        sk(t, n);
        break;
      case "select":
        ((e = n.value), e != null && bs(t, !!n.multiple, e, !1));
    }
  };
  hk = yy;
  mk = ni;
  var bO = { usingClientEntryPoint: !1, Events: [Lc, ds, Lf, fk, pk, yy] },
    Kl = {
      findFiberByHostInstance: Ka,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    vO = {
      bundleType: Kl.bundleType,
      version: Kl.version,
      rendererPackageName: Kl.rendererPackageName,
      rendererConfig: Kl.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: So.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (t) {
        return ((t = bk(t)), t === null ? null : t.stateNode);
      },
      findFiberByHostInstance: Kl.findFiberByHostInstance || gO,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
    ((Gl = __REACT_DEVTOOLS_GLOBAL_HOOK__), !Gl.isDisabled && Gl.supportsFiber)
  )
    try {
      ((wf = Gl.inject(vO)), (Vr = Gl));
    } catch {}
  var Gl;
  Zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = bO;
  Zn.createPortal = function (t, e) {
    var n =
      2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Cy(e)) throw Error(W(200));
    return mO(t, e, null, n);
  };
  Zn.createRoot = function (t, e) {
    if (!Cy(t)) throw Error(W(299));
    var n = !1,
      r = "",
      o = JS;
    return (
      e != null &&
        (e.unstable_strictMode === !0 && (n = !0),
        e.identifierPrefix !== void 0 && (r = e.identifierPrefix),
        e.onRecoverableError !== void 0 && (o = e.onRecoverableError)),
      (e = ky(t, 1, !1, null, null, n, !1, r, o)),
      (t[vo] = e.current),
      gc(t.nodeType === 8 ? t.parentNode : t),
      new wy(e)
    );
  };
  Zn.findDOMNode = function (t) {
    if (t == null) return null;
    if (t.nodeType === 1) return t;
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(W(188))
        : ((t = Object.keys(t).join(",")), Error(W(268, t)));
    return ((t = bk(e)), (t = t === null ? null : t.stateNode), t);
  };
  Zn.flushSync = function (t) {
    return ni(t);
  };
  Zn.hydrate = function (t, e, n) {
    if (!_f(e)) throw Error(W(200));
    return Bf(null, t, e, !0, n);
  };
  Zn.hydrateRoot = function (t, e, n) {
    if (!Cy(t)) throw Error(W(405));
    var r = (n != null && n.hydratedSources) || null,
      o = !1,
      a = "",
      i = JS;
    if (
      (n != null &&
        (n.unstable_strictMode === !0 && (o = !0),
        n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
        n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
      (e = XS(e, null, t, 1, n ?? null, o, !1, a, i)),
      (t[vo] = e.current),
      gc(t),
      r)
    )
      for (t = 0; t < r.length; t++)
        ((n = r[t]),
          (o = n._getVersion),
          (o = o(n._source)),
          e.mutableSourceEagerHydrationData == null
            ? (e.mutableSourceEagerHydrationData = [n, o])
            : e.mutableSourceEagerHydrationData.push(n, o));
    return new Df(e);
  };
  Zn.render = function (t, e, n) {
    if (!_f(e)) throw Error(W(200));
    return Bf(null, t, e, !1, n);
  };
  Zn.unmountComponentAtNode = function (t) {
    if (!_f(t)) throw Error(W(40));
    return t._reactRootContainer
      ? (ni(function () {
          Bf(null, null, t, !1, function () {
            ((t._reactRootContainer = null), (t[vo] = null));
          });
        }),
        !0)
      : !1;
  };
  Zn.unstable_batchedUpdates = yy;
  Zn.unstable_renderSubtreeIntoContainer = function (t, e, n, r) {
    if (!_f(n)) throw Error(W(200));
    if (t == null || t._reactInternals === void 0) throw Error(W(38));
    return Bf(t, e, n, !1, r);
  };
  Zn.version = "18.3.1-next-f1338f8080-20240426";
});
var ai = ye((mH, ZS) => {
  "use strict";
  function YS() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(YS);
      } catch (t) {
        console.error(t);
      }
  }
  (YS(), (ZS.exports = QS()));
});
var tw = ye((Iy) => {
  "use strict";
  var ew = ai();
  ((Iy.createRoot = ew.createRoot), (Iy.hydrateRoot = ew.hydrateRoot));
  var gH;
});
var Cw = ye((Gf) => {
  "use strict";
  var LO = vt(),
    TO = Symbol.for("react.element"),
    AO = Symbol.for("react.fragment"),
    MO = Object.prototype.hasOwnProperty,
    NO =
      LO.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    RO = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ww(t, e, n) {
    var r,
      o = {},
      a = null,
      i = null;
    (n !== void 0 && (a = "" + n),
      e.key !== void 0 && (a = "" + e.key),
      e.ref !== void 0 && (i = e.ref));
    for (r in e) MO.call(e, r) && !RO.hasOwnProperty(r) && (o[r] = e[r]);
    if (t && t.defaultProps)
      for (r in ((e = t.defaultProps), e)) o[r] === void 0 && (o[r] = e[r]);
    return {
      $$typeof: TO,
      type: t,
      key: a,
      ref: i,
      props: o,
      _owner: NO.current,
    };
  }
  Gf.Fragment = AO;
  Gf.jsx = ww;
  Gf.jsxs = ww;
});
var ze = ye((OH, Iw) => {
  "use strict";
  Iw.exports = Cw();
});
var yE = ye((gE) => {
  "use strict";
  var fl = vt();
  function X3(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var J3 = typeof Object.is == "function" ? Object.is : X3,
    Q3 = fl.useState,
    Y3 = fl.useEffect,
    Z3 = fl.useLayoutEffect,
    eB = fl.useDebugValue;
  function tB(t, e) {
    var n = e(),
      r = Q3({ inst: { value: n, getSnapshot: e } }),
      o = r[0].inst,
      a = r[1];
    return (
      Z3(
        function () {
          ((o.value = n), (o.getSnapshot = e), pv(o) && a({ inst: o }));
        },
        [t, n, e],
      ),
      Y3(
        function () {
          return (
            pv(o) && a({ inst: o }),
            t(function () {
              pv(o) && a({ inst: o });
            })
          );
        },
        [t],
      ),
      eB(n),
      n
    );
  }
  function pv(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !J3(t, n);
    } catch {
      return !0;
    }
  }
  function nB(t, e) {
    return e();
  }
  var rB =
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
      ? nB
      : tB;
  gE.useSyncExternalStore =
    fl.useSyncExternalStore !== void 0 ? fl.useSyncExternalStore : rB;
});
var hv = ye((Pq, bE) => {
  "use strict";
  bE.exports = yE();
});
var EE = ye((IE) => {
  "use strict";
  var Jp = vt(),
    jB = hv();
  function KB(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var GB = typeof Object.is == "function" ? Object.is : KB,
    XB = jB.useSyncExternalStore,
    JB = Jp.useRef,
    QB = Jp.useEffect,
    YB = Jp.useMemo,
    ZB = Jp.useDebugValue;
  IE.useSyncExternalStoreWithSelector = function (t, e, n, r, o) {
    var a = JB(null);
    if (a.current === null) {
      var i = { hasValue: !1, value: null };
      a.current = i;
    } else i = a.current;
    a = YB(
      function () {
        function l(p) {
          if (!u) {
            if (((u = !0), (c = p), (p = r(p)), o !== void 0 && i.hasValue)) {
              var h = i.value;
              if (o(h, p)) return (d = h);
            }
            return (d = p);
          }
          if (((h = d), GB(c, p))) return h;
          var m = r(p);
          return o !== void 0 && o(h, m) ? ((c = p), h) : ((c = p), (d = m));
        }
        var u = !1,
          c,
          d,
          f = n === void 0 ? null : n;
        return [
          function () {
            return l(e());
          },
          f === null
            ? void 0
            : function () {
                return l(f());
              },
        ];
      },
      [e, n, r, o],
    );
    var s = XB(t, a[0], a[1]);
    return (
      QB(
        function () {
          ((i.hasValue = !0), (i.value = s));
        },
        [s],
      ),
      ZB(s),
      s
    );
  };
});
var TE = ye((Wq, LE) => {
  "use strict";
  LE.exports = EE();
});
var WT = ye((AV, qT) => {
  function NT(t) {
    return (
      t instanceof Map
        ? (t.clear =
            t.delete =
            t.set =
              function () {
                throw new Error("map is read-only");
              })
        : t instanceof Set &&
          (t.add =
            t.clear =
            t.delete =
              function () {
                throw new Error("set is read-only");
              }),
      Object.freeze(t),
      Object.getOwnPropertyNames(t).forEach((e) => {
        let n = t[e],
          r = typeof n;
        (r === "object" || r === "function") && !Object.isFrozen(n) && NT(n);
      }),
      t
    );
  }
  var Hh = class {
    constructor(e) {
      (e.data === void 0 && (e.data = {}),
        (this.data = e.data),
        (this.isMatchIgnored = !1));
    }
    ignoreMatch() {
      this.isMatchIgnored = !0;
    }
  };
  function RT(t) {
    return t
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");
  }
  function _a(t, ...e) {
    let n = Object.create(null);
    for (let r in t) n[r] = t[r];
    return (
      e.forEach(function (r) {
        for (let o in r) n[o] = r[o];
      }),
      n
    );
  }
  var FU = "</span>",
    IT = (t) => !!t.scope,
    zU = (t, { prefix: e }) => {
      if (t.startsWith("language:")) return t.replace("language:", "language-");
      if (t.includes(".")) {
        let n = t.split(".");
        return [
          `${e}${n.shift()}`,
          ...n.map((r, o) => `${r}${"_".repeat(o + 1)}`),
        ].join(" ");
      }
      return `${e}${t}`;
    },
    l0 = class {
      constructor(e, n) {
        ((this.buffer = ""), (this.classPrefix = n.classPrefix), e.walk(this));
      }
      addText(e) {
        this.buffer += RT(e);
      }
      openNode(e) {
        if (!IT(e)) return;
        let n = zU(e.scope, { prefix: this.classPrefix });
        this.span(n);
      }
      closeNode(e) {
        IT(e) && (this.buffer += FU);
      }
      value() {
        return this.buffer;
      }
      span(e) {
        this.buffer += `<span class="${e}">`;
      }
    },
    ET = (t = {}) => {
      let e = { children: [] };
      return (Object.assign(e, t), e);
    },
    c0 = class t {
      constructor() {
        ((this.rootNode = ET()), (this.stack = [this.rootNode]));
      }
      get top() {
        return this.stack[this.stack.length - 1];
      }
      get root() {
        return this.rootNode;
      }
      add(e) {
        this.top.children.push(e);
      }
      openNode(e) {
        let n = ET({ scope: e });
        (this.add(n), this.stack.push(n));
      }
      closeNode() {
        if (this.stack.length > 1) return this.stack.pop();
      }
      closeAllNodes() {
        for (; this.closeNode(););
      }
      toJSON() {
        return JSON.stringify(this.rootNode, null, 4);
      }
      walk(e) {
        return this.constructor._walk(e, this.rootNode);
      }
      static _walk(e, n) {
        return (
          typeof n == "string"
            ? e.addText(n)
            : n.children &&
              (e.openNode(n),
              n.children.forEach((r) => this._walk(e, r)),
              e.closeNode(n)),
          e
        );
      }
      static _collapse(e) {
        typeof e != "string" &&
          e.children &&
          (e.children.every((n) => typeof n == "string")
            ? (e.children = [e.children.join("")])
            : e.children.forEach((n) => {
                t._collapse(n);
              }));
      }
    },
    u0 = class extends c0 {
      constructor(e) {
        (super(), (this.options = e));
      }
      addText(e) {
        e !== "" && this.add(e);
      }
      startScope(e) {
        this.openNode(e);
      }
      endScope() {
        this.closeNode();
      }
      __addSublanguage(e, n) {
        let r = e.root;
        (n && (r.scope = `language:${n}`), this.add(r));
      }
      toHTML() {
        return new l0(this, this.options).value();
      }
      finalize() {
        return (this.closeAllNodes(), !0);
      }
    };
  function rd(t) {
    return t ? (typeof t == "string" ? t : t.source) : null;
  }
  function OT(t) {
    return Wi("(?=", t, ")");
  }
  function UU(t) {
    return Wi("(?:", t, ")*");
  }
  function HU(t) {
    return Wi("(?:", t, ")?");
  }
  function Wi(...t) {
    return t.map((n) => rd(n)).join("");
  }
  function $U(t) {
    let e = t[t.length - 1];
    return typeof e == "object" && e.constructor === Object
      ? (t.splice(t.length - 1, 1), e)
      : {};
  }
  function f0(...t) {
    return (
      "(" + ($U(t).capture ? "" : "?:") + t.map((r) => rd(r)).join("|") + ")"
    );
  }
  function PT(t) {
    return new RegExp(t.toString() + "|").exec("").length - 1;
  }
  function qU(t, e) {
    let n = t && t.exec(e);
    return n && n.index === 0;
  }
  var WU = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
  function p0(t, { joinWith: e }) {
    let n = 0;
    return t
      .map((r) => {
        n += 1;
        let o = n,
          a = rd(r),
          i = "";
        for (; a.length > 0;) {
          let s = WU.exec(a);
          if (!s) {
            i += a;
            break;
          }
          ((i += a.substring(0, s.index)),
            (a = a.substring(s.index + s[0].length)),
            s[0][0] === "\\" && s[1]
              ? (i += "\\" + String(Number(s[1]) + o))
              : ((i += s[0]), s[0] === "(" && n++));
        }
        return i;
      })
      .map((r) => `(${r})`)
      .join(e);
  }
  var VU = /\b\B/,
    DT = "[a-zA-Z]\\w*",
    h0 = "[a-zA-Z_]\\w*",
    _T = "\\b\\d+(\\.\\d+)?",
    BT =
      "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
    FT = "\\b(0b[01]+)",
    jU =
      "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
    KU = (t = {}) => {
      let e = /^#![ ]*\//;
      return (
        t.binary && (t.begin = Wi(e, /.*\b/, t.binary, /\b.*/)),
        _a(
          {
            scope: "meta",
            begin: e,
            end: /$/,
            relevance: 0,
            "on:begin": (n, r) => {
              n.index !== 0 && r.ignoreMatch();
            },
          },
          t,
        )
      );
    },
    od = { begin: "\\\\[\\s\\S]", relevance: 0 },
    GU = {
      scope: "string",
      begin: "'",
      end: "'",
      illegal: "\\n",
      contains: [od],
    },
    XU = {
      scope: "string",
      begin: '"',
      end: '"',
      illegal: "\\n",
      contains: [od],
    },
    JU = {
      begin:
        /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/,
    },
    qh = function (t, e, n = {}) {
      let r = _a({ scope: "comment", begin: t, end: e, contains: [] }, n);
      r.contains.push({
        scope: "doctag",
        begin: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
        end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
        excludeBegin: !0,
        relevance: 0,
      });
      let o = f0(
        "I",
        "a",
        "is",
        "so",
        "us",
        "to",
        "at",
        "if",
        "in",
        "it",
        "on",
        /[A-Za-z]+['](d|ve|re|ll|t|s|n)/,
        /[A-Za-z]+[-][a-z]+/,
        /[A-Za-z][a-z]{2,}/,
      );
      return (
        r.contains.push({
          begin: Wi(/[ ]+/, "(", o, /[.]?[:]?([.][ ]|[ ])/, "){3}"),
        }),
        r
      );
    },
    QU = qh("//", "$"),
    YU = qh("/\\*", "\\*/"),
    ZU = qh("#", "$"),
    e4 = { scope: "number", begin: _T, relevance: 0 },
    t4 = { scope: "number", begin: BT, relevance: 0 },
    n4 = { scope: "number", begin: FT, relevance: 0 },
    r4 = {
      scope: "regexp",
      begin: /\/(?=[^/\n]*\/)/,
      end: /\/[gimuy]*/,
      contains: [od, { begin: /\[/, end: /\]/, relevance: 0, contains: [od] }],
    },
    o4 = { scope: "title", begin: DT, relevance: 0 },
    a4 = { scope: "title", begin: h0, relevance: 0 },
    i4 = { begin: "\\.\\s*" + h0, relevance: 0 },
    s4 = function (t) {
      return Object.assign(t, {
        "on:begin": (e, n) => {
          n.data._beginMatch = e[1];
        },
        "on:end": (e, n) => {
          n.data._beginMatch !== e[1] && n.ignoreMatch();
        },
      });
    },
    Uh = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: GU,
      BACKSLASH_ESCAPE: od,
      BINARY_NUMBER_MODE: n4,
      BINARY_NUMBER_RE: FT,
      COMMENT: qh,
      C_BLOCK_COMMENT_MODE: YU,
      C_LINE_COMMENT_MODE: QU,
      C_NUMBER_MODE: t4,
      C_NUMBER_RE: BT,
      END_SAME_AS_BEGIN: s4,
      HASH_COMMENT_MODE: ZU,
      IDENT_RE: DT,
      MATCH_NOTHING_RE: VU,
      METHOD_GUARD: i4,
      NUMBER_MODE: e4,
      NUMBER_RE: _T,
      PHRASAL_WORDS_MODE: JU,
      QUOTE_STRING_MODE: XU,
      REGEXP_MODE: r4,
      RE_STARTERS_RE: jU,
      SHEBANG: KU,
      TITLE_MODE: o4,
      UNDERSCORE_IDENT_RE: h0,
      UNDERSCORE_TITLE_MODE: a4,
    });
  function l4(t, e) {
    t.input[t.index - 1] === "." && e.ignoreMatch();
  }
  function c4(t, e) {
    t.className !== void 0 && ((t.scope = t.className), delete t.className);
  }
  function u4(t, e) {
    e &&
      t.beginKeywords &&
      ((t.begin =
        "\\b(" + t.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)"),
      (t.__beforeBegin = l4),
      (t.keywords = t.keywords || t.beginKeywords),
      delete t.beginKeywords,
      t.relevance === void 0 && (t.relevance = 0));
  }
  function d4(t, e) {
    Array.isArray(t.illegal) && (t.illegal = f0(...t.illegal));
  }
  function f4(t, e) {
    if (t.match) {
      if (t.begin || t.end)
        throw new Error("begin & end are not supported with match");
      ((t.begin = t.match), delete t.match);
    }
  }
  function p4(t, e) {
    t.relevance === void 0 && (t.relevance = 1);
  }
  var h4 = (t, e) => {
      if (!t.beforeMatch) return;
      if (t.starts) throw new Error("beforeMatch cannot be used with starts");
      let n = Object.assign({}, t);
      (Object.keys(t).forEach((r) => {
        delete t[r];
      }),
        (t.keywords = n.keywords),
        (t.begin = Wi(n.beforeMatch, OT(n.begin))),
        (t.starts = {
          relevance: 0,
          contains: [Object.assign(n, { endsParent: !0 })],
        }),
        (t.relevance = 0),
        delete n.beforeMatch);
    },
    m4 = [
      "of",
      "and",
      "for",
      "in",
      "not",
      "or",
      "if",
      "then",
      "parent",
      "list",
      "value",
    ],
    g4 = "keyword";
  function zT(t, e, n = g4) {
    let r = Object.create(null);
    return (
      typeof t == "string"
        ? o(n, t.split(" "))
        : Array.isArray(t)
          ? o(n, t)
          : Object.keys(t).forEach(function (a) {
              Object.assign(r, zT(t[a], e, a));
            }),
      r
    );
    function o(a, i) {
      (e && (i = i.map((s) => s.toLowerCase())),
        i.forEach(function (s) {
          let l = s.split("|");
          r[l[0]] = [a, y4(l[0], l[1])];
        }));
    }
  }
  function y4(t, e) {
    return e ? Number(e) : b4(t) ? 0 : 1;
  }
  function b4(t) {
    return m4.includes(t.toLowerCase());
  }
  var LT = {},
    qi = (t) => {
      console.error(t);
    },
    TT = (t, ...e) => {
      console.log(`WARN: ${t}`, ...e);
    },
    xl = (t, e) => {
      LT[`${t}/${e}`] ||
        (console.log(`Deprecated as of ${t}. ${e}`), (LT[`${t}/${e}`] = !0));
    },
    $h = new Error();
  function UT(t, e, { key: n }) {
    let r = 0,
      o = t[n],
      a = {},
      i = {};
    for (let s = 1; s <= e.length; s++)
      ((i[s + r] = o[s]), (a[s + r] = !0), (r += PT(e[s - 1])));
    ((t[n] = i), (t[n]._emit = a), (t[n]._multi = !0));
  }
  function v4(t) {
    if (Array.isArray(t.begin)) {
      if (t.skip || t.excludeBegin || t.returnBegin)
        throw (
          qi(
            "skip, excludeBegin, returnBegin not compatible with beginScope: {}",
          ),
          $h
        );
      if (typeof t.beginScope != "object" || t.beginScope === null)
        throw (qi("beginScope must be object"), $h);
      (UT(t, t.begin, { key: "beginScope" }),
        (t.begin = p0(t.begin, { joinWith: "" })));
    }
  }
  function x4(t) {
    if (Array.isArray(t.end)) {
      if (t.skip || t.excludeEnd || t.returnEnd)
        throw (
          qi("skip, excludeEnd, returnEnd not compatible with endScope: {}"),
          $h
        );
      if (typeof t.endScope != "object" || t.endScope === null)
        throw (qi("endScope must be object"), $h);
      (UT(t, t.end, { key: "endScope" }),
        (t.end = p0(t.end, { joinWith: "" })));
    }
  }
  function k4(t) {
    t.scope &&
      typeof t.scope == "object" &&
      t.scope !== null &&
      ((t.beginScope = t.scope), delete t.scope);
  }
  function S4(t) {
    (k4(t),
      typeof t.beginScope == "string" &&
        (t.beginScope = { _wrap: t.beginScope }),
      typeof t.endScope == "string" && (t.endScope = { _wrap: t.endScope }),
      v4(t),
      x4(t));
  }
  function w4(t) {
    function e(i, s) {
      return new RegExp(
        rd(i),
        "m" +
          (t.case_insensitive ? "i" : "") +
          (t.unicodeRegex ? "u" : "") +
          (s ? "g" : ""),
      );
    }
    class n {
      constructor() {
        ((this.matchIndexes = {}),
          (this.regexes = []),
          (this.matchAt = 1),
          (this.position = 0));
      }
      addRule(s, l) {
        ((l.position = this.position++),
          (this.matchIndexes[this.matchAt] = l),
          this.regexes.push([l, s]),
          (this.matchAt += PT(s) + 1));
      }
      compile() {
        this.regexes.length === 0 && (this.exec = () => null);
        let s = this.regexes.map((l) => l[1]);
        ((this.matcherRe = e(p0(s, { joinWith: "|" }), !0)),
          (this.lastIndex = 0));
      }
      exec(s) {
        this.matcherRe.lastIndex = this.lastIndex;
        let l = this.matcherRe.exec(s);
        if (!l) return null;
        let u = l.findIndex((d, f) => f > 0 && d !== void 0),
          c = this.matchIndexes[u];
        return (l.splice(0, u), Object.assign(l, c));
      }
    }
    class r {
      constructor() {
        ((this.rules = []),
          (this.multiRegexes = []),
          (this.count = 0),
          (this.lastIndex = 0),
          (this.regexIndex = 0));
      }
      getMatcher(s) {
        if (this.multiRegexes[s]) return this.multiRegexes[s];
        let l = new n();
        return (
          this.rules.slice(s).forEach(([u, c]) => l.addRule(u, c)),
          l.compile(),
          (this.multiRegexes[s] = l),
          l
        );
      }
      resumingScanAtSamePosition() {
        return this.regexIndex !== 0;
      }
      considerAll() {
        this.regexIndex = 0;
      }
      addRule(s, l) {
        (this.rules.push([s, l]), l.type === "begin" && this.count++);
      }
      exec(s) {
        let l = this.getMatcher(this.regexIndex);
        l.lastIndex = this.lastIndex;
        let u = l.exec(s);
        if (
          this.resumingScanAtSamePosition() &&
          !(u && u.index === this.lastIndex)
        ) {
          let c = this.getMatcher(0);
          ((c.lastIndex = this.lastIndex + 1), (u = c.exec(s)));
        }
        return (
          u &&
            ((this.regexIndex += u.position + 1),
            this.regexIndex === this.count && this.considerAll()),
          u
        );
      }
    }
    function o(i) {
      let s = new r();
      return (
        i.contains.forEach((l) =>
          s.addRule(l.begin, { rule: l, type: "begin" }),
        ),
        i.terminatorEnd && s.addRule(i.terminatorEnd, { type: "end" }),
        i.illegal && s.addRule(i.illegal, { type: "illegal" }),
        s
      );
    }
    function a(i, s) {
      let l = i;
      if (i.isCompiled) return l;
      ([c4, f4, S4, h4].forEach((c) => c(i, s)),
        t.compilerExtensions.forEach((c) => c(i, s)),
        (i.__beforeBegin = null),
        [u4, d4, p4].forEach((c) => c(i, s)),
        (i.isCompiled = !0));
      let u = null;
      return (
        typeof i.keywords == "object" &&
          i.keywords.$pattern &&
          ((i.keywords = Object.assign({}, i.keywords)),
          (u = i.keywords.$pattern),
          delete i.keywords.$pattern),
        (u = u || /\w+/),
        i.keywords && (i.keywords = zT(i.keywords, t.case_insensitive)),
        (l.keywordPatternRe = e(u, !0)),
        s &&
          (i.begin || (i.begin = /\B|\b/),
          (l.beginRe = e(l.begin)),
          !i.end && !i.endsWithParent && (i.end = /\B|\b/),
          i.end && (l.endRe = e(l.end)),
          (l.terminatorEnd = rd(l.end) || ""),
          i.endsWithParent &&
            s.terminatorEnd &&
            (l.terminatorEnd += (i.end ? "|" : "") + s.terminatorEnd)),
        i.illegal && (l.illegalRe = e(i.illegal)),
        i.contains || (i.contains = []),
        (i.contains = [].concat(
          ...i.contains.map(function (c) {
            return C4(c === "self" ? i : c);
          }),
        )),
        i.contains.forEach(function (c) {
          a(c, l);
        }),
        i.starts && a(i.starts, s),
        (l.matcher = o(l)),
        l
      );
    }
    if (
      (t.compilerExtensions || (t.compilerExtensions = []),
      t.contains && t.contains.includes("self"))
    )
      throw new Error(
        "ERR: contains `self` is not supported at the top-level of a language.  See documentation.",
      );
    return ((t.classNameAliases = _a(t.classNameAliases || {})), a(t));
  }
  function HT(t) {
    return t ? t.endsWithParent || HT(t.starts) : !1;
  }
  function C4(t) {
    return (
      t.variants &&
        !t.cachedVariants &&
        (t.cachedVariants = t.variants.map(function (e) {
          return _a(t, { variants: null }, e);
        })),
      t.cachedVariants
        ? t.cachedVariants
        : HT(t)
          ? _a(t, { starts: t.starts ? _a(t.starts) : null })
          : Object.isFrozen(t)
            ? _a(t)
            : t
    );
  }
  var I4 = "11.11.1",
    d0 = class extends Error {
      constructor(e, n) {
        (super(e), (this.name = "HTMLInjectionError"), (this.html = n));
      }
    },
    s0 = RT,
    AT = _a,
    MT = Symbol("nomatch"),
    E4 = 7,
    $T = function (t) {
      let e = Object.create(null),
        n = Object.create(null),
        r = [],
        o = !0,
        a =
          "Could not find the language '{}', did you forget to load/include a language module?",
        i = { disableAutodetect: !0, name: "Plain text", contains: [] },
        s = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: u0,
        };
      function l(O) {
        return s.noHighlightRe.test(O);
      }
      function u(O) {
        let te = O.className + " ";
        te += O.parentNode ? O.parentNode.className : "";
        let K = s.languageDetectRe.exec(te);
        if (K) {
          let oe = R(K[1]);
          return (
            oe ||
              (TT(a.replace("{}", K[1])),
              TT("Falling back to no-highlight mode for this block.", O)),
            oe ? K[1] : "no-highlight"
          );
        }
        return te.split(/\s+/).find((oe) => l(oe) || R(oe));
      }
      function c(O, te, K) {
        let oe = "",
          be = "";
        (typeof te == "object"
          ? ((oe = O), (K = te.ignoreIllegals), (be = te.language))
          : (xl(
              "10.7.0",
              "highlight(lang, code, ...args) has been deprecated.",
            ),
            xl(
              "10.7.0",
              `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`,
            ),
            (be = O),
            (oe = te)),
          K === void 0 && (K = !0));
        let ve = { code: oe, language: be };
        G("before:highlight", ve);
        let Z = ve.result ? ve.result : d(ve.language, ve.code, K);
        return ((Z.code = ve.code), G("after:highlight", Z), Z);
      }
      function d(O, te, K, oe) {
        let be = Object.create(null);
        function ve($, ae) {
          return $.keywords[ae];
        }
        function Z() {
          if (!_.keywords) {
            V.addText(ee);
            return;
          }
          let $ = 0;
          _.keywordPatternRe.lastIndex = 0;
          let ae = _.keywordPatternRe.exec(ee),
            he = "";
          for (; ae;) {
            he += ee.substring($, ae.index);
            let ce = Ne.case_insensitive ? ae[0].toLowerCase() : ae[0],
              Fe = ve(_, ce);
            if (Fe) {
              let [Wt, oo] = Fe;
              if (
                (V.addText(he),
                (he = ""),
                (be[ce] = (be[ce] || 0) + 1),
                be[ce] <= E4 && (Je += oo),
                Wt.startsWith("_"))
              )
                he += ae[0];
              else {
                let ji = Ne.classNameAliases[Wt] || Wt;
                Xe(ae[0], ji);
              }
            } else he += ae[0];
            (($ = _.keywordPatternRe.lastIndex),
              (ae = _.keywordPatternRe.exec(ee)));
          }
          ((he += ee.substring($)), V.addText(he));
        }
        function _e() {
          if (ee === "") return;
          let $ = null;
          if (typeof _.subLanguage == "string") {
            if (!e[_.subLanguage]) {
              V.addText(ee);
              return;
            }
            (($ = d(_.subLanguage, ee, !0, ut[_.subLanguage])),
              (ut[_.subLanguage] = $._top));
          } else $ = p(ee, _.subLanguage.length ? _.subLanguage : null);
          (_.relevance > 0 && (Je += $.relevance),
            V.__addSublanguage($._emitter, $.language));
        }
        function Be() {
          (_.subLanguage != null ? _e() : Z(), (ee = ""));
        }
        function Xe($, ae) {
          $ !== "" && (V.startScope(ae), V.addText($), V.endScope());
        }
        function nn($, ae) {
          let he = 1,
            ce = ae.length - 1;
          for (; he <= ce;) {
            if (!$._emit[he]) {
              he++;
              continue;
            }
            let Fe = Ne.classNameAliases[$[he]] || $[he],
              Wt = ae[he];
            (Fe ? Xe(Wt, Fe) : ((ee = Wt), Z(), (ee = "")), he++);
          }
        }
        function Rn($, ae) {
          return (
            $.scope &&
              typeof $.scope == "string" &&
              V.openNode(Ne.classNameAliases[$.scope] || $.scope),
            $.beginScope &&
              ($.beginScope._wrap
                ? (Xe(
                    ee,
                    Ne.classNameAliases[$.beginScope._wrap] ||
                      $.beginScope._wrap,
                  ),
                  (ee = ""))
                : $.beginScope._multi && (nn($.beginScope, ae), (ee = ""))),
            (_ = Object.create($, { parent: { value: _ } })),
            _
          );
        }
        function $e($, ae, he) {
          let ce = qU($.endRe, he);
          if (ce) {
            if ($["on:end"]) {
              let Fe = new Hh($);
              ($["on:end"](ae, Fe), Fe.isMatchIgnored && (ce = !1));
            }
            if (ce) {
              for (; $.endsParent && $.parent;) $ = $.parent;
              return $;
            }
          }
          if ($.endsWithParent) return $e($.parent, ae, he);
        }
        function On($) {
          return _.matcher.regexIndex === 0
            ? ((ee += $[0]), 1)
            : ((Re = !0), 0);
        }
        function rt($) {
          let ae = $[0],
            he = $.rule,
            ce = new Hh(he),
            Fe = [he.__beforeBegin, he["on:begin"]];
          for (let Wt of Fe)
            if (Wt && (Wt($, ce), ce.isMatchIgnored)) return On(ae);
          return (
            he.skip
              ? (ee += ae)
              : (he.excludeBegin && (ee += ae),
                Be(),
                !he.returnBegin && !he.excludeBegin && (ee = ae)),
            Rn(he, $),
            he.returnBegin ? 0 : ae.length
          );
        }
        function yn($) {
          let ae = $[0],
            he = te.substring($.index),
            ce = $e(_, $, he);
          if (!ce) return MT;
          let Fe = _;
          _.endScope && _.endScope._wrap
            ? (Be(), Xe(ae, _.endScope._wrap))
            : _.endScope && _.endScope._multi
              ? (Be(), nn(_.endScope, $))
              : Fe.skip
                ? (ee += ae)
                : (Fe.returnEnd || Fe.excludeEnd || (ee += ae),
                  Be(),
                  Fe.excludeEnd && (ee = ae));
          do
            (_.scope && V.closeNode(),
              !_.skip && !_.subLanguage && (Je += _.relevance),
              (_ = _.parent));
          while (_ !== ce.parent);
          return (ce.starts && Rn(ce.starts, $), Fe.returnEnd ? 0 : ae.length);
        }
        function zr() {
          let $ = [];
          for (let ae = _; ae !== Ne; ae = ae.parent)
            ae.scope && $.unshift(ae.scope);
          $.forEach((ae) => V.openNode(ae));
        }
        let bn = {};
        function He($, ae) {
          let he = ae && ae[0];
          if (((ee += $), he == null)) return (Be(), 0);
          if (
            bn.type === "begin" &&
            ae.type === "end" &&
            bn.index === ae.index &&
            he === ""
          ) {
            if (((ee += te.slice(ae.index, ae.index + 1)), !o)) {
              let ce = new Error(`0 width match regex (${O})`);
              throw ((ce.languageName = O), (ce.badRule = bn.rule), ce);
            }
            return 1;
          }
          if (((bn = ae), ae.type === "begin")) return rt(ae);
          if (ae.type === "illegal" && !K) {
            let ce = new Error(
              'Illegal lexeme "' +
                he +
                '" for mode "' +
                (_.scope || "<unnamed>") +
                '"',
            );
            throw ((ce.mode = _), ce);
          } else if (ae.type === "end") {
            let ce = yn(ae);
            if (ce !== MT) return ce;
          }
          if (ae.type === "illegal" && he === "")
            return (
              (ee += `
`),
              1
            );
          if (Nt > 1e5 && Nt > ae.index * 3)
            throw new Error(
              "potential infinite loop, way more iterations than matches",
            );
          return ((ee += he), he.length);
        }
        let Ne = R(O);
        if (!Ne)
          throw (
            qi(a.replace("{}", O)),
            new Error('Unknown language: "' + O + '"')
          );
        let Se = w4(Ne),
          Mt = "",
          _ = oe || Se,
          ut = {},
          V = new s.__emitter(s);
        zr();
        let ee = "",
          Je = 0,
          mt = 0,
          Nt = 0,
          Re = !1;
        try {
          if (Ne.__emitTokens) Ne.__emitTokens(te, V);
          else {
            for (_.matcher.considerAll(); ;) {
              (Nt++,
                Re ? (Re = !1) : _.matcher.considerAll(),
                (_.matcher.lastIndex = mt));
              let $ = _.matcher.exec(te);
              if (!$) break;
              let ae = te.substring(mt, $.index),
                he = He(ae, $);
              mt = $.index + he;
            }
            He(te.substring(mt));
          }
          return (
            V.finalize(),
            (Mt = V.toHTML()),
            {
              language: O,
              value: Mt,
              relevance: Je,
              illegal: !1,
              _emitter: V,
              _top: _,
            }
          );
        } catch ($) {
          if ($.message && $.message.includes("Illegal"))
            return {
              language: O,
              value: s0(te),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: $.message,
                index: mt,
                context: te.slice(mt - 100, mt + 100),
                mode: $.mode,
                resultSoFar: Mt,
              },
              _emitter: V,
            };
          if (o)
            return {
              language: O,
              value: s0(te),
              illegal: !1,
              relevance: 0,
              errorRaised: $,
              _emitter: V,
              _top: _,
            };
          throw $;
        }
      }
      function f(O) {
        let te = {
          value: s0(O),
          illegal: !1,
          relevance: 0,
          _top: i,
          _emitter: new s.__emitter(s),
        };
        return (te._emitter.addText(O), te);
      }
      function p(O, te) {
        te = te || s.languages || Object.keys(e);
        let K = f(O),
          oe = te
            .filter(R)
            .filter(P)
            .map((Be) => d(Be, O, !1));
        oe.unshift(K);
        let be = oe.sort((Be, Xe) => {
            if (Be.relevance !== Xe.relevance)
              return Xe.relevance - Be.relevance;
            if (Be.language && Xe.language) {
              if (R(Be.language).supersetOf === Xe.language) return 1;
              if (R(Xe.language).supersetOf === Be.language) return -1;
            }
            return 0;
          }),
          [ve, Z] = be,
          _e = ve;
        return ((_e.secondBest = Z), _e);
      }
      function h(O, te, K) {
        let oe = (te && n[te]) || K;
        (O.classList.add("hljs"), O.classList.add(`language-${oe}`));
      }
      function m(O) {
        let te = null,
          K = u(O);
        if (l(K)) return;
        if (
          (G("before:highlightElement", { el: O, language: K }),
          O.dataset.highlighted)
        ) {
          console.log(
            "Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",
            O,
          );
          return;
        }
        if (
          O.children.length > 0 &&
          (s.ignoreUnescapedHTML ||
            (console.warn(
              "One of your code blocks includes unescaped HTML. This is a potentially serious security risk.",
            ),
            console.warn(
              "https://github.com/highlightjs/highlight.js/wiki/security",
            ),
            console.warn("The element with unescaped HTML:"),
            console.warn(O)),
          s.throwUnescapedHTML)
        )
          throw new d0(
            "One of your code blocks includes unescaped HTML.",
            O.innerHTML,
          );
        te = O;
        let oe = te.textContent,
          be = K ? c(oe, { language: K, ignoreIllegals: !0 }) : p(oe);
        ((O.innerHTML = be.value),
          (O.dataset.highlighted = "yes"),
          h(O, K, be.language),
          (O.result = {
            language: be.language,
            re: be.relevance,
            relevance: be.relevance,
          }),
          be.secondBest &&
            (O.secondBest = {
              language: be.secondBest.language,
              relevance: be.secondBest.relevance,
            }),
          G("after:highlightElement", { el: O, result: be, text: oe }));
      }
      function b(O) {
        s = AT(s, O);
      }
      let g = () => {
        (S(),
          xl(
            "10.6.0",
            "initHighlighting() deprecated.  Use highlightAll() now.",
          ));
      };
      function v() {
        (S(),
          xl(
            "10.6.0",
            "initHighlightingOnLoad() deprecated.  Use highlightAll() now.",
          ));
      }
      let x = !1;
      function S() {
        function O() {
          S();
        }
        if (document.readyState === "loading") {
          (x || window.addEventListener("DOMContentLoaded", O, !1), (x = !0));
          return;
        }
        document.querySelectorAll(s.cssSelector).forEach(m);
      }
      function I(O, te) {
        let K = null;
        try {
          K = te(t);
        } catch (oe) {
          if (
            (qi(
              "Language definition for '{}' could not be registered.".replace(
                "{}",
                O,
              ),
            ),
            o)
          )
            qi(oe);
          else throw oe;
          K = i;
        }
        (K.name || (K.name = O),
          (e[O] = K),
          (K.rawDefinition = te.bind(null, t)),
          K.aliases && z(K.aliases, { languageName: O }));
      }
      function M(O) {
        delete e[O];
        for (let te of Object.keys(n)) n[te] === O && delete n[te];
      }
      function A() {
        return Object.keys(e);
      }
      function R(O) {
        return ((O = (O || "").toLowerCase()), e[O] || e[n[O]]);
      }
      function z(O, { languageName: te }) {
        (typeof O == "string" && (O = [O]),
          O.forEach((K) => {
            n[K.toLowerCase()] = te;
          }));
      }
      function P(O) {
        let te = R(O);
        return te && !te.disableAutodetect;
      }
      function Q(O) {
        (O["before:highlightBlock"] &&
          !O["before:highlightElement"] &&
          (O["before:highlightElement"] = (te) => {
            O["before:highlightBlock"](Object.assign({ block: te.el }, te));
          }),
          O["after:highlightBlock"] &&
            !O["after:highlightElement"] &&
            (O["after:highlightElement"] = (te) => {
              O["after:highlightBlock"](Object.assign({ block: te.el }, te));
            }));
      }
      function ne(O) {
        (Q(O), r.push(O));
      }
      function Ee(O) {
        let te = r.indexOf(O);
        te !== -1 && r.splice(te, 1);
      }
      function G(O, te) {
        let K = O;
        r.forEach(function (oe) {
          oe[K] && oe[K](te);
        });
      }
      function fe(O) {
        return (
          xl("10.7.0", "highlightBlock will be removed entirely in v12.0"),
          xl("10.7.0", "Please use highlightElement now."),
          m(O)
        );
      }
      (Object.assign(t, {
        highlight: c,
        highlightAuto: p,
        highlightAll: S,
        highlightElement: m,
        highlightBlock: fe,
        configure: b,
        initHighlighting: g,
        initHighlightingOnLoad: v,
        registerLanguage: I,
        unregisterLanguage: M,
        listLanguages: A,
        getLanguage: R,
        registerAliases: z,
        autoDetection: P,
        inherit: AT,
        addPlugin: ne,
        removePlugin: Ee,
      }),
        (t.debugMode = function () {
          o = !1;
        }),
        (t.safeMode = function () {
          o = !0;
        }),
        (t.versionString = I4),
        (t.regex = {
          concat: Wi,
          lookahead: OT,
          either: f0,
          optional: HU,
          anyNumberOfTimes: UU,
        }));
      for (let O in Uh) typeof Uh[O] == "object" && NT(Uh[O]);
      return (Object.assign(t, Uh), t);
    },
    kl = $T({});
  kl.newInstance = () => $T({});
  qT.exports = kl;
  kl.HighlightJS = kl;
  kl.default = kl;
});
var jT = ye((MV, VT) => {
  function L4(t) {
    let e = t.regex,
      n = e.concat(
        /[\p{L}_]/u,
        e.optional(/[\p{L}0-9_.-]*:/u),
        /[\p{L}0-9_.-]*/u,
      ),
      r = /[\p{L}0-9._:-]+/u,
      o = { className: "symbol", begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/ },
      a = {
        begin: /\s/,
        contains: [
          { className: "keyword", begin: /#?[a-z_][a-z1-9_-]+/, illegal: /\n/ },
        ],
      },
      i = t.inherit(a, { begin: /\(/, end: /\)/ }),
      s = t.inherit(t.APOS_STRING_MODE, { className: "string" }),
      l = t.inherit(t.QUOTE_STRING_MODE, { className: "string" }),
      u = {
        endsWithParent: !0,
        illegal: /</,
        relevance: 0,
        contains: [
          { className: "attr", begin: r, relevance: 0 },
          {
            begin: /=\s*/,
            relevance: 0,
            contains: [
              {
                className: "string",
                endsParent: !0,
                variants: [
                  { begin: /"/, end: /"/, contains: [o] },
                  { begin: /'/, end: /'/, contains: [o] },
                  { begin: /[^\s"'=<>`]+/ },
                ],
              },
            ],
          },
        ],
      };
    return {
      name: "HTML, XML",
      aliases: [
        "html",
        "xhtml",
        "rss",
        "atom",
        "xjb",
        "xsd",
        "xsl",
        "plist",
        "wsf",
        "svg",
      ],
      case_insensitive: !0,
      unicodeRegex: !0,
      contains: [
        {
          className: "meta",
          begin: /<![a-z]/,
          end: />/,
          relevance: 10,
          contains: [
            a,
            l,
            s,
            i,
            {
              begin: /\[/,
              end: /\]/,
              contains: [
                {
                  className: "meta",
                  begin: /<![a-z]/,
                  end: />/,
                  contains: [a, i, l, s],
                },
              ],
            },
          ],
        },
        t.COMMENT(/<!--/, /-->/, { relevance: 10 }),
        { begin: /<!\[CDATA\[/, end: /\]\]>/, relevance: 10 },
        o,
        {
          className: "meta",
          end: /\?>/,
          variants: [
            { begin: /<\?xml/, relevance: 10, contains: [l] },
            { begin: /<\?[a-z][a-z0-9]+/ },
          ],
        },
        {
          className: "tag",
          begin: /<style(?=\s|>)/,
          end: />/,
          keywords: { name: "style" },
          contains: [u],
          starts: {
            end: /<\/style>/,
            returnEnd: !0,
            subLanguage: ["css", "xml"],
          },
        },
        {
          className: "tag",
          begin: /<script(?=\s|>)/,
          end: />/,
          keywords: { name: "script" },
          contains: [u],
          starts: {
            end: /<\/script>/,
            returnEnd: !0,
            subLanguage: ["javascript", "handlebars", "xml"],
          },
        },
        { className: "tag", begin: /<>|<\/>/ },
        {
          className: "tag",
          begin: e.concat(
            /</,
            e.lookahead(e.concat(n, e.either(/\/>/, />/, /\s/))),
          ),
          end: /\/?>/,
          contains: [{ className: "name", begin: n, relevance: 0, starts: u }],
        },
        {
          className: "tag",
          begin: e.concat(/<\//, e.lookahead(e.concat(n, />/))),
          contains: [
            { className: "name", begin: n, relevance: 0 },
            { begin: />/, relevance: 0, endsParent: !0 },
          ],
        },
      ],
    };
  }
  VT.exports = L4;
});
var GT = ye((NV, KT) => {
  function T4(t) {
    let e = t.regex,
      n = {},
      r = {
        begin: /\$\{/,
        end: /\}/,
        contains: ["self", { begin: /:-/, contains: [n] }],
      };
    Object.assign(n, {
      className: "variable",
      variants: [
        { begin: e.concat(/\$[\w\d#@][\w\d_]*/, "(?![\\w\\d])(?![$])") },
        r,
      ],
    });
    let o = {
        className: "subst",
        begin: /\$\(/,
        end: /\)/,
        contains: [t.BACKSLASH_ESCAPE],
      },
      a = t.inherit(t.COMMENT(), {
        match: [/(^|\s)/, /#.*$/],
        scope: { 2: "comment" },
      }),
      i = {
        begin: /<<-?\s*(?=\w+)/,
        starts: {
          contains: [
            t.END_SAME_AS_BEGIN({
              begin: /(\w+)/,
              end: /(\w+)/,
              className: "string",
            }),
          ],
        },
      },
      s = {
        className: "string",
        begin: /"/,
        end: /"/,
        contains: [t.BACKSLASH_ESCAPE, n, o],
      };
    o.contains.push(s);
    let l = { match: /\\"/ },
      u = { className: "string", begin: /'/, end: /'/ },
      c = { match: /\\'/ },
      d = {
        begin: /\$?\(\(/,
        end: /\)\)/,
        contains: [
          { begin: /\d+#[0-9a-f]+/, className: "number" },
          t.NUMBER_MODE,
          n,
        ],
      },
      f = ["fish", "bash", "zsh", "sh", "csh", "ksh", "tcsh", "dash", "scsh"],
      p = t.SHEBANG({ binary: `(${f.join("|")})`, relevance: 10 }),
      h = {
        className: "function",
        begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
        returnBegin: !0,
        contains: [t.inherit(t.TITLE_MODE, { begin: /\w[\w\d_]*/ })],
        relevance: 0,
      },
      m = [
        "if",
        "then",
        "else",
        "elif",
        "fi",
        "time",
        "for",
        "while",
        "until",
        "in",
        "do",
        "done",
        "case",
        "esac",
        "coproc",
        "function",
        "select",
      ],
      b = ["true", "false"],
      g = { match: /(\/[a-z._-]+)+/ },
      v = [
        "break",
        "cd",
        "continue",
        "eval",
        "exec",
        "exit",
        "export",
        "getopts",
        "hash",
        "pwd",
        "readonly",
        "return",
        "shift",
        "test",
        "times",
        "trap",
        "umask",
        "unset",
      ],
      x = [
        "alias",
        "bind",
        "builtin",
        "caller",
        "command",
        "declare",
        "echo",
        "enable",
        "help",
        "let",
        "local",
        "logout",
        "mapfile",
        "printf",
        "read",
        "readarray",
        "source",
        "sudo",
        "type",
        "typeset",
        "ulimit",
        "unalias",
      ],
      S = [
        "autoload",
        "bg",
        "bindkey",
        "bye",
        "cap",
        "chdir",
        "clone",
        "comparguments",
        "compcall",
        "compctl",
        "compdescribe",
        "compfiles",
        "compgroups",
        "compquote",
        "comptags",
        "comptry",
        "compvalues",
        "dirs",
        "disable",
        "disown",
        "echotc",
        "echoti",
        "emulate",
        "fc",
        "fg",
        "float",
        "functions",
        "getcap",
        "getln",
        "history",
        "integer",
        "jobs",
        "kill",
        "limit",
        "log",
        "noglob",
        "popd",
        "print",
        "pushd",
        "pushln",
        "rehash",
        "sched",
        "setcap",
        "setopt",
        "stat",
        "suspend",
        "ttyctl",
        "unfunction",
        "unhash",
        "unlimit",
        "unsetopt",
        "vared",
        "wait",
        "whence",
        "where",
        "which",
        "zcompile",
        "zformat",
        "zftp",
        "zle",
        "zmodload",
        "zparseopts",
        "zprof",
        "zpty",
        "zregexparse",
        "zsocket",
        "zstyle",
        "ztcp",
      ],
      I = [
        "chcon",
        "chgrp",
        "chown",
        "chmod",
        "cp",
        "dd",
        "df",
        "dir",
        "dircolors",
        "ln",
        "ls",
        "mkdir",
        "mkfifo",
        "mknod",
        "mktemp",
        "mv",
        "realpath",
        "rm",
        "rmdir",
        "shred",
        "sync",
        "touch",
        "truncate",
        "vdir",
        "b2sum",
        "base32",
        "base64",
        "cat",
        "cksum",
        "comm",
        "csplit",
        "cut",
        "expand",
        "fmt",
        "fold",
        "head",
        "join",
        "md5sum",
        "nl",
        "numfmt",
        "od",
        "paste",
        "ptx",
        "pr",
        "sha1sum",
        "sha224sum",
        "sha256sum",
        "sha384sum",
        "sha512sum",
        "shuf",
        "sort",
        "split",
        "sum",
        "tac",
        "tail",
        "tr",
        "tsort",
        "unexpand",
        "uniq",
        "wc",
        "arch",
        "basename",
        "chroot",
        "date",
        "dirname",
        "du",
        "echo",
        "env",
        "expr",
        "factor",
        "groups",
        "hostid",
        "id",
        "link",
        "logname",
        "nice",
        "nohup",
        "nproc",
        "pathchk",
        "pinky",
        "printenv",
        "printf",
        "pwd",
        "readlink",
        "runcon",
        "seq",
        "sleep",
        "stat",
        "stdbuf",
        "stty",
        "tee",
        "test",
        "timeout",
        "tty",
        "uname",
        "unlink",
        "uptime",
        "users",
        "who",
        "whoami",
        "yes",
      ];
    return {
      name: "Bash",
      aliases: ["sh", "zsh"],
      keywords: {
        $pattern: /\b[a-z][a-z0-9._-]+\b/,
        keyword: m,
        literal: b,
        built_in: [...v, ...x, "set", "shopt", ...S, ...I],
      },
      contains: [p, t.SHEBANG(), h, d, a, i, g, s, l, u, c, n],
    };
  }
  KT.exports = T4;
});
var JT = ye((RV, XT) => {
  function A4(t) {
    let e = t.regex,
      n = t.COMMENT("//", "$", { contains: [{ begin: /\\\n/ }] }),
      r = "decltype\\(auto\\)",
      o = "[a-zA-Z_]\\w*::",
      i =
        "(" +
        r +
        "|" +
        e.optional(o) +
        "[a-zA-Z_]\\w*" +
        e.optional("<[^<>]+>") +
        ")",
      s = {
        className: "type",
        variants: [
          { begin: "\\b[a-z\\d_]*_t\\b" },
          { match: /\batomic_[a-z]{3,6}\b/ },
        ],
      },
      u = {
        className: "string",
        variants: [
          {
            begin: '(u8?|U|L)?"',
            end: '"',
            illegal: "\\n",
            contains: [t.BACKSLASH_ESCAPE],
          },
          {
            begin:
              "(u8?|U|L)?'(" +
              "\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)" +
              "|.)",
            end: "'",
            illegal: ".",
          },
          t.END_SAME_AS_BEGIN({
            begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
            end: /\)([^()\\ ]{0,16})"/,
          }),
        ],
      },
      c = {
        className: "number",
        variants: [
          { match: /\b(0b[01']+)/ },
          {
            match:
              /(-?)\b([\d']+(\.[\d']*)?|\.[\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)/,
          },
          {
            match:
              /(-?)\b(0[xX][a-fA-F0-9]+(?:'[a-fA-F0-9]+)*(?:\.[a-fA-F0-9]*(?:'[a-fA-F0-9]*)*)?(?:[pP][-+]?[0-9]+)?(l|L)?(u|U)?)/,
          },
          { match: /(-?)\b\d+(?:'\d+)*(?:\.\d*(?:'\d*)*)?(?:[eE][-+]?\d+)?/ },
        ],
        relevance: 0,
      },
      d = {
        className: "meta",
        begin: /#\s*[a-z]+\b/,
        end: /$/,
        keywords: {
          keyword:
            "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef elifdef elifndef include",
        },
        contains: [
          { begin: /\\\n/, relevance: 0 },
          t.inherit(u, { className: "string" }),
          { className: "string", begin: /<.*?>/ },
          n,
          t.C_BLOCK_COMMENT_MODE,
        ],
      },
      f = {
        className: "title",
        begin: e.optional(o) + t.IDENT_RE,
        relevance: 0,
      },
      p = e.optional(o) + t.IDENT_RE + "\\s*\\(",
      b = {
        keyword: [
          "asm",
          "auto",
          "break",
          "case",
          "continue",
          "default",
          "do",
          "else",
          "enum",
          "extern",
          "for",
          "fortran",
          "goto",
          "if",
          "inline",
          "register",
          "restrict",
          "return",
          "sizeof",
          "typeof",
          "typeof_unqual",
          "struct",
          "switch",
          "typedef",
          "union",
          "volatile",
          "while",
          "_Alignas",
          "_Alignof",
          "_Atomic",
          "_Generic",
          "_Noreturn",
          "_Static_assert",
          "_Thread_local",
          "alignas",
          "alignof",
          "noreturn",
          "static_assert",
          "thread_local",
          "_Pragma",
        ],
        type: [
          "float",
          "double",
          "signed",
          "unsigned",
          "int",
          "short",
          "long",
          "char",
          "void",
          "_Bool",
          "_BitInt",
          "_Complex",
          "_Imaginary",
          "_Decimal32",
          "_Decimal64",
          "_Decimal96",
          "_Decimal128",
          "_Decimal64x",
          "_Decimal128x",
          "_Float16",
          "_Float32",
          "_Float64",
          "_Float128",
          "_Float32x",
          "_Float64x",
          "_Float128x",
          "const",
          "static",
          "constexpr",
          "complex",
          "bool",
          "imaginary",
        ],
        literal: "true false NULL",
        built_in:
          "std string wstring cin cout cerr clog stdin stdout stderr stringstream istringstream ostringstream auto_ptr deque list queue stack vector map set pair bitset multiset multimap unordered_set unordered_map unordered_multiset unordered_multimap priority_queue make_pair array shared_ptr abort terminate abs acos asin atan2 atan calloc ceil cosh cos exit exp fabs floor fmod fprintf fputs free frexp fscanf future isalnum isalpha iscntrl isdigit isgraph islower isprint ispunct isspace isupper isxdigit tolower toupper labs ldexp log10 log malloc realloc memchr memcmp memcpy memset modf pow printf putchar puts scanf sinh sin snprintf sprintf sqrt sscanf strcat strchr strcmp strcpy strcspn strlen strncat strncmp strncpy strpbrk strrchr strspn strstr tanh tan vfprintf vprintf vsprintf endl initializer_list unique_ptr",
      },
      g = [d, s, n, t.C_BLOCK_COMMENT_MODE, c, u],
      v = {
        variants: [
          { begin: /=/, end: /;/ },
          { begin: /\(/, end: /\)/ },
          { beginKeywords: "new throw return else", end: /;/ },
        ],
        keywords: b,
        contains: g.concat([
          {
            begin: /\(/,
            end: /\)/,
            keywords: b,
            contains: g.concat(["self"]),
            relevance: 0,
          },
        ]),
        relevance: 0,
      },
      x = {
        begin: "(" + i + "[\\*&\\s]+)+" + p,
        returnBegin: !0,
        end: /[{;=]/,
        excludeEnd: !0,
        keywords: b,
        illegal: /[^\w\s\*&:<>.]/,
        contains: [
          { begin: r, keywords: b, relevance: 0 },
          {
            begin: p,
            returnBegin: !0,
            contains: [t.inherit(f, { className: "title.function" })],
            relevance: 0,
          },
          { relevance: 0, match: /,/ },
          {
            className: "params",
            begin: /\(/,
            end: /\)/,
            keywords: b,
            relevance: 0,
            contains: [
              n,
              t.C_BLOCK_COMMENT_MODE,
              u,
              c,
              s,
              {
                begin: /\(/,
                end: /\)/,
                keywords: b,
                relevance: 0,
                contains: ["self", n, t.C_BLOCK_COMMENT_MODE, u, c, s],
              },
            ],
          },
          s,
          n,
          t.C_BLOCK_COMMENT_MODE,
          d,
        ],
      };
    return {
      name: "C",
      aliases: ["h"],
      keywords: b,
      disableAutodetect: !0,
      illegal: "</",
      contains: [].concat(v, x, g, [
        d,
        { begin: t.IDENT_RE + "::", keywords: b },
        {
          className: "class",
          beginKeywords: "enum class struct union",
          end: /[{;:<>=]/,
          contains: [{ beginKeywords: "final class struct" }, t.TITLE_MODE],
        },
      ]),
      exports: { preprocessor: d, strings: u, keywords: b },
    };
  }
  XT.exports = A4;
});
var YT = ye((OV, QT) => {
  function M4(t) {
    let e = t.regex,
      n = t.COMMENT("//", "$", { contains: [{ begin: /\\\n/ }] }),
      r = "decltype\\(auto\\)",
      o = "[a-zA-Z_]\\w*::",
      i =
        "(?!struct)(" +
        r +
        "|" +
        e.optional(o) +
        "[a-zA-Z_]\\w*" +
        e.optional("<[^<>]+>") +
        ")",
      s = { className: "type", begin: "\\b[a-z\\d_]*_t\\b" },
      u = {
        className: "string",
        variants: [
          {
            begin: '(u8?|U|L)?"',
            end: '"',
            illegal: "\\n",
            contains: [t.BACKSLASH_ESCAPE],
          },
          {
            begin:
              "(u8?|U|L)?'(" +
              "\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)" +
              "|.)",
            end: "'",
            illegal: ".",
          },
          t.END_SAME_AS_BEGIN({
            begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
            end: /\)([^()\\ ]{0,16})"/,
          }),
        ],
      },
      c = {
        className: "number",
        variants: [
          {
            begin:
              "[+-]?(?:(?:[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)",
          },
          {
            begin:
              "[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)",
          },
        ],
        relevance: 0,
      },
      d = {
        className: "meta",
        begin: /#\s*[a-z]+\b/,
        end: /$/,
        keywords: {
          keyword:
            "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include",
        },
        contains: [
          { begin: /\\\n/, relevance: 0 },
          t.inherit(u, { className: "string" }),
          { className: "string", begin: /<.*?>/ },
          n,
          t.C_BLOCK_COMMENT_MODE,
        ],
      },
      f = {
        className: "title",
        begin: e.optional(o) + t.IDENT_RE,
        relevance: 0,
      },
      p = e.optional(o) + t.IDENT_RE + "\\s*\\(",
      h = [
        "alignas",
        "alignof",
        "and",
        "and_eq",
        "asm",
        "atomic_cancel",
        "atomic_commit",
        "atomic_noexcept",
        "auto",
        "bitand",
        "bitor",
        "break",
        "case",
        "catch",
        "class",
        "co_await",
        "co_return",
        "co_yield",
        "compl",
        "concept",
        "const_cast|10",
        "consteval",
        "constexpr",
        "constinit",
        "continue",
        "decltype",
        "default",
        "delete",
        "do",
        "dynamic_cast|10",
        "else",
        "enum",
        "explicit",
        "export",
        "extern",
        "false",
        "final",
        "for",
        "friend",
        "goto",
        "if",
        "import",
        "inline",
        "module",
        "mutable",
        "namespace",
        "new",
        "noexcept",
        "not",
        "not_eq",
        "nullptr",
        "operator",
        "or",
        "or_eq",
        "override",
        "private",
        "protected",
        "public",
        "reflexpr",
        "register",
        "reinterpret_cast|10",
        "requires",
        "return",
        "sizeof",
        "static_assert",
        "static_cast|10",
        "struct",
        "switch",
        "synchronized",
        "template",
        "this",
        "thread_local",
        "throw",
        "transaction_safe",
        "transaction_safe_dynamic",
        "true",
        "try",
        "typedef",
        "typeid",
        "typename",
        "union",
        "using",
        "virtual",
        "volatile",
        "while",
        "xor",
        "xor_eq",
      ],
      m = [
        "bool",
        "char",
        "char16_t",
        "char32_t",
        "char8_t",
        "double",
        "float",
        "int",
        "long",
        "short",
        "void",
        "wchar_t",
        "unsigned",
        "signed",
        "const",
        "static",
      ],
      b = [
        "any",
        "auto_ptr",
        "barrier",
        "binary_semaphore",
        "bitset",
        "complex",
        "condition_variable",
        "condition_variable_any",
        "counting_semaphore",
        "deque",
        "false_type",
        "flat_map",
        "flat_set",
        "future",
        "imaginary",
        "initializer_list",
        "istringstream",
        "jthread",
        "latch",
        "lock_guard",
        "multimap",
        "multiset",
        "mutex",
        "optional",
        "ostringstream",
        "packaged_task",
        "pair",
        "promise",
        "priority_queue",
        "queue",
        "recursive_mutex",
        "recursive_timed_mutex",
        "scoped_lock",
        "set",
        "shared_future",
        "shared_lock",
        "shared_mutex",
        "shared_timed_mutex",
        "shared_ptr",
        "stack",
        "string_view",
        "stringstream",
        "timed_mutex",
        "thread",
        "true_type",
        "tuple",
        "unique_lock",
        "unique_ptr",
        "unordered_map",
        "unordered_multimap",
        "unordered_multiset",
        "unordered_set",
        "variant",
        "vector",
        "weak_ptr",
        "wstring",
        "wstring_view",
      ],
      g = [
        "abort",
        "abs",
        "acos",
        "apply",
        "as_const",
        "asin",
        "atan",
        "atan2",
        "calloc",
        "ceil",
        "cerr",
        "cin",
        "clog",
        "cos",
        "cosh",
        "cout",
        "declval",
        "endl",
        "exchange",
        "exit",
        "exp",
        "fabs",
        "floor",
        "fmod",
        "forward",
        "fprintf",
        "fputs",
        "free",
        "frexp",
        "fscanf",
        "future",
        "invoke",
        "isalnum",
        "isalpha",
        "iscntrl",
        "isdigit",
        "isgraph",
        "islower",
        "isprint",
        "ispunct",
        "isspace",
        "isupper",
        "isxdigit",
        "labs",
        "launder",
        "ldexp",
        "log",
        "log10",
        "make_pair",
        "make_shared",
        "make_shared_for_overwrite",
        "make_tuple",
        "make_unique",
        "malloc",
        "memchr",
        "memcmp",
        "memcpy",
        "memset",
        "modf",
        "move",
        "pow",
        "printf",
        "putchar",
        "puts",
        "realloc",
        "scanf",
        "sin",
        "sinh",
        "snprintf",
        "sprintf",
        "sqrt",
        "sscanf",
        "std",
        "stderr",
        "stdin",
        "stdout",
        "strcat",
        "strchr",
        "strcmp",
        "strcpy",
        "strcspn",
        "strlen",
        "strncat",
        "strncmp",
        "strncpy",
        "strpbrk",
        "strrchr",
        "strspn",
        "strstr",
        "swap",
        "tan",
        "tanh",
        "terminate",
        "to_underlying",
        "tolower",
        "toupper",
        "vfprintf",
        "visit",
        "vprintf",
        "vsprintf",
      ],
      S = {
        type: m,
        keyword: h,
        literal: ["NULL", "false", "nullopt", "nullptr", "true"],
        built_in: ["_Pragma"],
        _type_hints: b,
      },
      I = {
        className: "function.dispatch",
        relevance: 0,
        keywords: { _hint: g },
        begin: e.concat(
          /\b/,
          /(?!decltype)/,
          /(?!if)/,
          /(?!for)/,
          /(?!switch)/,
          /(?!while)/,
          t.IDENT_RE,
          e.lookahead(/(<[^<>]+>|)\s*\(/),
        ),
      },
      M = [I, d, s, n, t.C_BLOCK_COMMENT_MODE, c, u],
      A = {
        variants: [
          { begin: /=/, end: /;/ },
          { begin: /\(/, end: /\)/ },
          { beginKeywords: "new throw return else", end: /;/ },
        ],
        keywords: S,
        contains: M.concat([
          {
            begin: /\(/,
            end: /\)/,
            keywords: S,
            contains: M.concat(["self"]),
            relevance: 0,
          },
        ]),
        relevance: 0,
      },
      R = {
        className: "function",
        begin: "(" + i + "[\\*&\\s]+)+" + p,
        returnBegin: !0,
        end: /[{;=]/,
        excludeEnd: !0,
        keywords: S,
        illegal: /[^\w\s\*&:<>.]/,
        contains: [
          { begin: r, keywords: S, relevance: 0 },
          { begin: p, returnBegin: !0, contains: [f], relevance: 0 },
          { begin: /::/, relevance: 0 },
          { begin: /:/, endsWithParent: !0, contains: [u, c] },
          { relevance: 0, match: /,/ },
          {
            className: "params",
            begin: /\(/,
            end: /\)/,
            keywords: S,
            relevance: 0,
            contains: [
              n,
              t.C_BLOCK_COMMENT_MODE,
              u,
              c,
              s,
              {
                begin: /\(/,
                end: /\)/,
                keywords: S,
                relevance: 0,
                contains: ["self", n, t.C_BLOCK_COMMENT_MODE, u, c, s],
              },
            ],
          },
          s,
          n,
          t.C_BLOCK_COMMENT_MODE,
          d,
        ],
      };
    return {
      name: "C++",
      aliases: ["cc", "c++", "h++", "hpp", "hh", "hxx", "cxx"],
      keywords: S,
      illegal: "</",
      classNameAliases: { "function.dispatch": "built_in" },
      contains: [].concat(A, R, I, M, [
        d,
        {
          begin:
            "\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)",
          end: ">",
          keywords: S,
          contains: ["self", s],
        },
        { begin: t.IDENT_RE + "::", keywords: S },
        {
          match: [
            /\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,
            /\s+/,
            /\w+/,
          ],
          className: { 1: "keyword", 3: "title.class" },
        },
      ]),
    };
  }
  QT.exports = M4;
});
var eA = ye((PV, ZT) => {
  function N4(t) {
    let e = [
        "bool",
        "byte",
        "char",
        "decimal",
        "delegate",
        "double",
        "dynamic",
        "enum",
        "float",
        "int",
        "long",
        "nint",
        "nuint",
        "object",
        "sbyte",
        "short",
        "string",
        "ulong",
        "uint",
        "ushort",
      ],
      n = [
        "public",
        "private",
        "protected",
        "static",
        "internal",
        "protected",
        "abstract",
        "async",
        "extern",
        "override",
        "unsafe",
        "virtual",
        "new",
        "sealed",
        "partial",
      ],
      r = ["default", "false", "null", "true"],
      o = [
        "abstract",
        "as",
        "base",
        "break",
        "case",
        "catch",
        "class",
        "const",
        "continue",
        "do",
        "else",
        "event",
        "explicit",
        "extern",
        "finally",
        "fixed",
        "for",
        "foreach",
        "goto",
        "if",
        "implicit",
        "in",
        "interface",
        "internal",
        "is",
        "lock",
        "namespace",
        "new",
        "operator",
        "out",
        "override",
        "params",
        "private",
        "protected",
        "public",
        "readonly",
        "record",
        "ref",
        "return",
        "scoped",
        "sealed",
        "sizeof",
        "stackalloc",
        "static",
        "struct",
        "switch",
        "this",
        "throw",
        "try",
        "typeof",
        "unchecked",
        "unsafe",
        "using",
        "virtual",
        "void",
        "volatile",
        "while",
      ],
      a = [
        "add",
        "alias",
        "and",
        "ascending",
        "args",
        "async",
        "await",
        "by",
        "descending",
        "dynamic",
        "equals",
        "file",
        "from",
        "get",
        "global",
        "group",
        "init",
        "into",
        "join",
        "let",
        "nameof",
        "not",
        "notnull",
        "on",
        "or",
        "orderby",
        "partial",
        "record",
        "remove",
        "required",
        "scoped",
        "select",
        "set",
        "unmanaged",
        "value|0",
        "var",
        "when",
        "where",
        "with",
        "yield",
      ],
      i = { keyword: o.concat(a), built_in: e, literal: r },
      s = t.inherit(t.TITLE_MODE, { begin: "[a-zA-Z](\\.?\\w)*" }),
      l = {
        className: "number",
        variants: [
          { begin: "\\b(0b[01']+)" },
          {
            begin:
              "(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)(u|U|l|L|ul|UL|f|F|b|B)",
          },
          {
            begin:
              "(-?)(\\b0[xX][a-fA-F0-9']+|(\\b[\\d']+(\\.[\\d']*)?|\\.[\\d']+)([eE][-+]?[\\d']+)?)",
          },
        ],
        relevance: 0,
      },
      u = {
        className: "string",
        begin: /"""("*)(?!")(.|\n)*?"""\1/,
        relevance: 1,
      },
      c = {
        className: "string",
        begin: '@"',
        end: '"',
        contains: [{ begin: '""' }],
      },
      d = t.inherit(c, { illegal: /\n/ }),
      f = { className: "subst", begin: /\{/, end: /\}/, keywords: i },
      p = t.inherit(f, { illegal: /\n/ }),
      h = {
        className: "string",
        begin: /\$"/,
        end: '"',
        illegal: /\n/,
        contains: [{ begin: /\{\{/ }, { begin: /\}\}/ }, t.BACKSLASH_ESCAPE, p],
      },
      m = {
        className: "string",
        begin: /\$@"/,
        end: '"',
        contains: [{ begin: /\{\{/ }, { begin: /\}\}/ }, { begin: '""' }, f],
      },
      b = t.inherit(m, {
        illegal: /\n/,
        contains: [{ begin: /\{\{/ }, { begin: /\}\}/ }, { begin: '""' }, p],
      });
    ((f.contains = [
      m,
      h,
      c,
      t.APOS_STRING_MODE,
      t.QUOTE_STRING_MODE,
      l,
      t.C_BLOCK_COMMENT_MODE,
    ]),
      (p.contains = [
        b,
        h,
        d,
        t.APOS_STRING_MODE,
        t.QUOTE_STRING_MODE,
        l,
        t.inherit(t.C_BLOCK_COMMENT_MODE, { illegal: /\n/ }),
      ]));
    let g = { variants: [u, m, h, c, t.APOS_STRING_MODE, t.QUOTE_STRING_MODE] },
      v = { begin: "<", end: ">", contains: [{ beginKeywords: "in out" }, s] },
      x =
        t.IDENT_RE +
        "(<" +
        t.IDENT_RE +
        "(\\s*,\\s*" +
        t.IDENT_RE +
        ")*>)?(\\[\\])?",
      S = { begin: "@" + t.IDENT_RE, relevance: 0 };
    return {
      name: "C#",
      aliases: ["cs", "c#"],
      keywords: i,
      illegal: /::/,
      contains: [
        t.COMMENT("///", "$", {
          returnBegin: !0,
          contains: [
            {
              className: "doctag",
              variants: [
                { begin: "///", relevance: 0 },
                { begin: "<!--|-->" },
                { begin: "</?", end: ">" },
              ],
            },
          ],
        }),
        t.C_LINE_COMMENT_MODE,
        t.C_BLOCK_COMMENT_MODE,
        {
          className: "meta",
          begin: "#",
          end: "$",
          keywords: {
            keyword:
              "if else elif endif define undef warning error line region endregion pragma checksum",
          },
        },
        g,
        l,
        {
          beginKeywords: "class interface",
          relevance: 0,
          end: /[{;=]/,
          illegal: /[^\s:,]/,
          contains: [
            { beginKeywords: "where class" },
            s,
            v,
            t.C_LINE_COMMENT_MODE,
            t.C_BLOCK_COMMENT_MODE,
          ],
        },
        {
          beginKeywords: "namespace",
          relevance: 0,
          end: /[{;=]/,
          illegal: /[^\s:]/,
          contains: [s, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE],
        },
        {
          beginKeywords: "record",
          relevance: 0,
          end: /[{;=]/,
          illegal: /[^\s:]/,
          contains: [s, v, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE],
        },
        {
          className: "meta",
          begin: "^\\s*\\[(?=[\\w])",
          excludeBegin: !0,
          end: "\\]",
          excludeEnd: !0,
          contains: [{ className: "string", begin: /"/, end: /"/ }],
        },
        { beginKeywords: "new return throw await else", relevance: 0 },
        {
          className: "function",
          begin: "(" + x + "\\s+)+" + t.IDENT_RE + "\\s*(<[^=]+>\\s*)?\\(",
          returnBegin: !0,
          end: /\s*[{;=]/,
          excludeEnd: !0,
          keywords: i,
          contains: [
            { beginKeywords: n.join(" "), relevance: 0 },
            {
              begin: t.IDENT_RE + "\\s*(<[^=]+>\\s*)?\\(",
              returnBegin: !0,
              contains: [t.TITLE_MODE, v],
              relevance: 0,
            },
            { match: /\(\)/ },
            {
              className: "params",
              begin: /\(/,
              end: /\)/,
              excludeBegin: !0,
              excludeEnd: !0,
              keywords: i,
              relevance: 0,
              contains: [g, l, t.C_BLOCK_COMMENT_MODE],
            },
            t.C_LINE_COMMENT_MODE,
            t.C_BLOCK_COMMENT_MODE,
          ],
        },
        S,
      ],
    };
  }
  ZT.exports = N4;
});
var nA = ye((DV, tA) => {
  var R4 = (t) => ({
      IMPORTANT: { scope: "meta", begin: "!important" },
      BLOCK_COMMENT: t.C_BLOCK_COMMENT_MODE,
      HEXCOLOR: {
        scope: "number",
        begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/,
      },
      FUNCTION_DISPATCH: { className: "built_in", begin: /[\w-]+(?=\()/ },
      ATTRIBUTE_SELECTOR_MODE: {
        scope: "selector-attr",
        begin: /\[/,
        end: /\]/,
        illegal: "$",
        contains: [t.APOS_STRING_MODE, t.QUOTE_STRING_MODE],
      },
      CSS_NUMBER_MODE: {
        scope: "number",
        begin:
          t.NUMBER_RE +
          "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
        relevance: 0,
      },
      CSS_VARIABLE: { className: "attr", begin: /--[A-Za-z_][A-Za-z0-9_-]*/ },
    }),
    O4 = [
      "a",
      "abbr",
      "address",
      "article",
      "aside",
      "audio",
      "b",
      "blockquote",
      "body",
      "button",
      "canvas",
      "caption",
      "cite",
      "code",
      "dd",
      "del",
      "details",
      "dfn",
      "div",
      "dl",
      "dt",
      "em",
      "fieldset",
      "figcaption",
      "figure",
      "footer",
      "form",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "header",
      "hgroup",
      "html",
      "i",
      "iframe",
      "img",
      "input",
      "ins",
      "kbd",
      "label",
      "legend",
      "li",
      "main",
      "mark",
      "menu",
      "nav",
      "object",
      "ol",
      "optgroup",
      "option",
      "p",
      "picture",
      "q",
      "quote",
      "samp",
      "section",
      "select",
      "source",
      "span",
      "strong",
      "summary",
      "sup",
      "table",
      "tbody",
      "td",
      "textarea",
      "tfoot",
      "th",
      "thead",
      "time",
      "tr",
      "ul",
      "var",
      "video",
    ],
    P4 = [
      "defs",
      "g",
      "marker",
      "mask",
      "pattern",
      "svg",
      "switch",
      "symbol",
      "feBlend",
      "feColorMatrix",
      "feComponentTransfer",
      "feComposite",
      "feConvolveMatrix",
      "feDiffuseLighting",
      "feDisplacementMap",
      "feFlood",
      "feGaussianBlur",
      "feImage",
      "feMerge",
      "feMorphology",
      "feOffset",
      "feSpecularLighting",
      "feTile",
      "feTurbulence",
      "linearGradient",
      "radialGradient",
      "stop",
      "circle",
      "ellipse",
      "image",
      "line",
      "path",
      "polygon",
      "polyline",
      "rect",
      "text",
      "use",
      "textPath",
      "tspan",
      "foreignObject",
      "clipPath",
    ],
    D4 = [...O4, ...P4],
    _4 = [
      "any-hover",
      "any-pointer",
      "aspect-ratio",
      "color",
      "color-gamut",
      "color-index",
      "device-aspect-ratio",
      "device-height",
      "device-width",
      "display-mode",
      "forced-colors",
      "grid",
      "height",
      "hover",
      "inverted-colors",
      "monochrome",
      "orientation",
      "overflow-block",
      "overflow-inline",
      "pointer",
      "prefers-color-scheme",
      "prefers-contrast",
      "prefers-reduced-motion",
      "prefers-reduced-transparency",
      "resolution",
      "scan",
      "scripting",
      "update",
      "width",
      "min-width",
      "max-width",
      "min-height",
      "max-height",
    ]
      .sort()
      .reverse(),
    B4 = [
      "active",
      "any-link",
      "blank",
      "checked",
      "current",
      "default",
      "defined",
      "dir",
      "disabled",
      "drop",
      "empty",
      "enabled",
      "first",
      "first-child",
      "first-of-type",
      "fullscreen",
      "future",
      "focus",
      "focus-visible",
      "focus-within",
      "has",
      "host",
      "host-context",
      "hover",
      "indeterminate",
      "in-range",
      "invalid",
      "is",
      "lang",
      "last-child",
      "last-of-type",
      "left",
      "link",
      "local-link",
      "not",
      "nth-child",
      "nth-col",
      "nth-last-child",
      "nth-last-col",
      "nth-last-of-type",
      "nth-of-type",
      "only-child",
      "only-of-type",
      "optional",
      "out-of-range",
      "past",
      "placeholder-shown",
      "read-only",
      "read-write",
      "required",
      "right",
      "root",
      "scope",
      "target",
      "target-within",
      "user-invalid",
      "valid",
      "visited",
      "where",
    ]
      .sort()
      .reverse(),
    F4 = [
      "after",
      "backdrop",
      "before",
      "cue",
      "cue-region",
      "first-letter",
      "first-line",
      "grammar-error",
      "marker",
      "part",
      "placeholder",
      "selection",
      "slotted",
      "spelling-error",
    ]
      .sort()
      .reverse(),
    z4 = [
      "accent-color",
      "align-content",
      "align-items",
      "align-self",
      "alignment-baseline",
      "all",
      "anchor-name",
      "animation",
      "animation-composition",
      "animation-delay",
      "animation-direction",
      "animation-duration",
      "animation-fill-mode",
      "animation-iteration-count",
      "animation-name",
      "animation-play-state",
      "animation-range",
      "animation-range-end",
      "animation-range-start",
      "animation-timeline",
      "animation-timing-function",
      "appearance",
      "aspect-ratio",
      "backdrop-filter",
      "backface-visibility",
      "background",
      "background-attachment",
      "background-blend-mode",
      "background-clip",
      "background-color",
      "background-image",
      "background-origin",
      "background-position",
      "background-position-x",
      "background-position-y",
      "background-repeat",
      "background-size",
      "baseline-shift",
      "block-size",
      "border",
      "border-block",
      "border-block-color",
      "border-block-end",
      "border-block-end-color",
      "border-block-end-style",
      "border-block-end-width",
      "border-block-start",
      "border-block-start-color",
      "border-block-start-style",
      "border-block-start-width",
      "border-block-style",
      "border-block-width",
      "border-bottom",
      "border-bottom-color",
      "border-bottom-left-radius",
      "border-bottom-right-radius",
      "border-bottom-style",
      "border-bottom-width",
      "border-collapse",
      "border-color",
      "border-end-end-radius",
      "border-end-start-radius",
      "border-image",
      "border-image-outset",
      "border-image-repeat",
      "border-image-slice",
      "border-image-source",
      "border-image-width",
      "border-inline",
      "border-inline-color",
      "border-inline-end",
      "border-inline-end-color",
      "border-inline-end-style",
      "border-inline-end-width",
      "border-inline-start",
      "border-inline-start-color",
      "border-inline-start-style",
      "border-inline-start-width",
      "border-inline-style",
      "border-inline-width",
      "border-left",
      "border-left-color",
      "border-left-style",
      "border-left-width",
      "border-radius",
      "border-right",
      "border-right-color",
      "border-right-style",
      "border-right-width",
      "border-spacing",
      "border-start-end-radius",
      "border-start-start-radius",
      "border-style",
      "border-top",
      "border-top-color",
      "border-top-left-radius",
      "border-top-right-radius",
      "border-top-style",
      "border-top-width",
      "border-width",
      "bottom",
      "box-align",
      "box-decoration-break",
      "box-direction",
      "box-flex",
      "box-flex-group",
      "box-lines",
      "box-ordinal-group",
      "box-orient",
      "box-pack",
      "box-shadow",
      "box-sizing",
      "break-after",
      "break-before",
      "break-inside",
      "caption-side",
      "caret-color",
      "clear",
      "clip",
      "clip-path",
      "clip-rule",
      "color",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "color-scheme",
      "column-count",
      "column-fill",
      "column-gap",
      "column-rule",
      "column-rule-color",
      "column-rule-style",
      "column-rule-width",
      "column-span",
      "column-width",
      "columns",
      "contain",
      "contain-intrinsic-block-size",
      "contain-intrinsic-height",
      "contain-intrinsic-inline-size",
      "contain-intrinsic-size",
      "contain-intrinsic-width",
      "container",
      "container-name",
      "container-type",
      "content",
      "content-visibility",
      "counter-increment",
      "counter-reset",
      "counter-set",
      "cue",
      "cue-after",
      "cue-before",
      "cursor",
      "cx",
      "cy",
      "direction",
      "display",
      "dominant-baseline",
      "empty-cells",
      "enable-background",
      "field-sizing",
      "fill",
      "fill-opacity",
      "fill-rule",
      "filter",
      "flex",
      "flex-basis",
      "flex-direction",
      "flex-flow",
      "flex-grow",
      "flex-shrink",
      "flex-wrap",
      "float",
      "flood-color",
      "flood-opacity",
      "flow",
      "font",
      "font-display",
      "font-family",
      "font-feature-settings",
      "font-kerning",
      "font-language-override",
      "font-optical-sizing",
      "font-palette",
      "font-size",
      "font-size-adjust",
      "font-smooth",
      "font-smoothing",
      "font-stretch",
      "font-style",
      "font-synthesis",
      "font-synthesis-position",
      "font-synthesis-small-caps",
      "font-synthesis-style",
      "font-synthesis-weight",
      "font-variant",
      "font-variant-alternates",
      "font-variant-caps",
      "font-variant-east-asian",
      "font-variant-emoji",
      "font-variant-ligatures",
      "font-variant-numeric",
      "font-variant-position",
      "font-variation-settings",
      "font-weight",
      "forced-color-adjust",
      "gap",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "grid",
      "grid-area",
      "grid-auto-columns",
      "grid-auto-flow",
      "grid-auto-rows",
      "grid-column",
      "grid-column-end",
      "grid-column-start",
      "grid-gap",
      "grid-row",
      "grid-row-end",
      "grid-row-start",
      "grid-template",
      "grid-template-areas",
      "grid-template-columns",
      "grid-template-rows",
      "hanging-punctuation",
      "height",
      "hyphenate-character",
      "hyphenate-limit-chars",
      "hyphens",
      "icon",
      "image-orientation",
      "image-rendering",
      "image-resolution",
      "ime-mode",
      "initial-letter",
      "initial-letter-align",
      "inline-size",
      "inset",
      "inset-area",
      "inset-block",
      "inset-block-end",
      "inset-block-start",
      "inset-inline",
      "inset-inline-end",
      "inset-inline-start",
      "isolation",
      "justify-content",
      "justify-items",
      "justify-self",
      "kerning",
      "left",
      "letter-spacing",
      "lighting-color",
      "line-break",
      "line-height",
      "line-height-step",
      "list-style",
      "list-style-image",
      "list-style-position",
      "list-style-type",
      "margin",
      "margin-block",
      "margin-block-end",
      "margin-block-start",
      "margin-bottom",
      "margin-inline",
      "margin-inline-end",
      "margin-inline-start",
      "margin-left",
      "margin-right",
      "margin-top",
      "margin-trim",
      "marker",
      "marker-end",
      "marker-mid",
      "marker-start",
      "marks",
      "mask",
      "mask-border",
      "mask-border-mode",
      "mask-border-outset",
      "mask-border-repeat",
      "mask-border-slice",
      "mask-border-source",
      "mask-border-width",
      "mask-clip",
      "mask-composite",
      "mask-image",
      "mask-mode",
      "mask-origin",
      "mask-position",
      "mask-repeat",
      "mask-size",
      "mask-type",
      "masonry-auto-flow",
      "math-depth",
      "math-shift",
      "math-style",
      "max-block-size",
      "max-height",
      "max-inline-size",
      "max-width",
      "min-block-size",
      "min-height",
      "min-inline-size",
      "min-width",
      "mix-blend-mode",
      "nav-down",
      "nav-index",
      "nav-left",
      "nav-right",
      "nav-up",
      "none",
      "normal",
      "object-fit",
      "object-position",
      "offset",
      "offset-anchor",
      "offset-distance",
      "offset-path",
      "offset-position",
      "offset-rotate",
      "opacity",
      "order",
      "orphans",
      "outline",
      "outline-color",
      "outline-offset",
      "outline-style",
      "outline-width",
      "overflow",
      "overflow-anchor",
      "overflow-block",
      "overflow-clip-margin",
      "overflow-inline",
      "overflow-wrap",
      "overflow-x",
      "overflow-y",
      "overlay",
      "overscroll-behavior",
      "overscroll-behavior-block",
      "overscroll-behavior-inline",
      "overscroll-behavior-x",
      "overscroll-behavior-y",
      "padding",
      "padding-block",
      "padding-block-end",
      "padding-block-start",
      "padding-bottom",
      "padding-inline",
      "padding-inline-end",
      "padding-inline-start",
      "padding-left",
      "padding-right",
      "padding-top",
      "page",
      "page-break-after",
      "page-break-before",
      "page-break-inside",
      "paint-order",
      "pause",
      "pause-after",
      "pause-before",
      "perspective",
      "perspective-origin",
      "place-content",
      "place-items",
      "place-self",
      "pointer-events",
      "position",
      "position-anchor",
      "position-visibility",
      "print-color-adjust",
      "quotes",
      "r",
      "resize",
      "rest",
      "rest-after",
      "rest-before",
      "right",
      "rotate",
      "row-gap",
      "ruby-align",
      "ruby-position",
      "scale",
      "scroll-behavior",
      "scroll-margin",
      "scroll-margin-block",
      "scroll-margin-block-end",
      "scroll-margin-block-start",
      "scroll-margin-bottom",
      "scroll-margin-inline",
      "scroll-margin-inline-end",
      "scroll-margin-inline-start",
      "scroll-margin-left",
      "scroll-margin-right",
      "scroll-margin-top",
      "scroll-padding",
      "scroll-padding-block",
      "scroll-padding-block-end",
      "scroll-padding-block-start",
      "scroll-padding-bottom",
      "scroll-padding-inline",
      "scroll-padding-inline-end",
      "scroll-padding-inline-start",
      "scroll-padding-left",
      "scroll-padding-right",
      "scroll-padding-top",
      "scroll-snap-align",
      "scroll-snap-stop",
      "scroll-snap-type",
      "scroll-timeline",
      "scroll-timeline-axis",
      "scroll-timeline-name",
      "scrollbar-color",
      "scrollbar-gutter",
      "scrollbar-width",
      "shape-image-threshold",
      "shape-margin",
      "shape-outside",
      "shape-rendering",
      "speak",
      "speak-as",
      "src",
      "stop-color",
      "stop-opacity",
      "stroke",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "tab-size",
      "table-layout",
      "text-align",
      "text-align-all",
      "text-align-last",
      "text-anchor",
      "text-combine-upright",
      "text-decoration",
      "text-decoration-color",
      "text-decoration-line",
      "text-decoration-skip",
      "text-decoration-skip-ink",
      "text-decoration-style",
      "text-decoration-thickness",
      "text-emphasis",
      "text-emphasis-color",
      "text-emphasis-position",
      "text-emphasis-style",
      "text-indent",
      "text-justify",
      "text-orientation",
      "text-overflow",
      "text-rendering",
      "text-shadow",
      "text-size-adjust",
      "text-transform",
      "text-underline-offset",
      "text-underline-position",
      "text-wrap",
      "text-wrap-mode",
      "text-wrap-style",
      "timeline-scope",
      "top",
      "touch-action",
      "transform",
      "transform-box",
      "transform-origin",
      "transform-style",
      "transition",
      "transition-behavior",
      "transition-delay",
      "transition-duration",
      "transition-property",
      "transition-timing-function",
      "translate",
      "unicode-bidi",
      "user-modify",
      "user-select",
      "vector-effect",
      "vertical-align",
      "view-timeline",
      "view-timeline-axis",
      "view-timeline-inset",
      "view-timeline-name",
      "view-transition-name",
      "visibility",
      "voice-balance",
      "voice-duration",
      "voice-family",
      "voice-pitch",
      "voice-range",
      "voice-rate",
      "voice-stress",
      "voice-volume",
      "white-space",
      "white-space-collapse",
      "widows",
      "width",
      "will-change",
      "word-break",
      "word-spacing",
      "word-wrap",
      "writing-mode",
      "x",
      "y",
      "z-index",
      "zoom",
    ]
      .sort()
      .reverse();
  function U4(t) {
    let e = t.regex,
      n = R4(t),
      r = { begin: /-(webkit|moz|ms|o)-(?=[a-z])/ },
      o = "and or not only",
      a = /@-?\w[\w]*(-\w+)*/,
      i = "[a-zA-Z-][a-zA-Z0-9_-]*",
      s = [t.APOS_STRING_MODE, t.QUOTE_STRING_MODE];
    return {
      name: "CSS",
      case_insensitive: !0,
      illegal: /[=|'\$]/,
      keywords: { keyframePosition: "from to" },
      classNameAliases: { keyframePosition: "selector-tag" },
      contains: [
        n.BLOCK_COMMENT,
        r,
        n.CSS_NUMBER_MODE,
        { className: "selector-id", begin: /#[A-Za-z0-9_-]+/, relevance: 0 },
        { className: "selector-class", begin: "\\." + i, relevance: 0 },
        n.ATTRIBUTE_SELECTOR_MODE,
        {
          className: "selector-pseudo",
          variants: [
            { begin: ":(" + B4.join("|") + ")" },
            { begin: ":(:)?(" + F4.join("|") + ")" },
          ],
        },
        n.CSS_VARIABLE,
        { className: "attribute", begin: "\\b(" + z4.join("|") + ")\\b" },
        {
          begin: /:/,
          end: /[;}{]/,
          contains: [
            n.BLOCK_COMMENT,
            n.HEXCOLOR,
            n.IMPORTANT,
            n.CSS_NUMBER_MODE,
            ...s,
            {
              begin: /(url|data-uri)\(/,
              end: /\)/,
              relevance: 0,
              keywords: { built_in: "url data-uri" },
              contains: [
                ...s,
                {
                  className: "string",
                  begin: /[^)]/,
                  endsWithParent: !0,
                  excludeEnd: !0,
                },
              ],
            },
            n.FUNCTION_DISPATCH,
          ],
        },
        {
          begin: e.lookahead(/@/),
          end: "[{;]",
          relevance: 0,
          illegal: /:/,
          contains: [
            { className: "keyword", begin: a },
            {
              begin: /\s/,
              endsWithParent: !0,
              excludeEnd: !0,
              relevance: 0,
              keywords: {
                $pattern: /[a-z-]+/,
                keyword: o,
                attribute: _4.join(" "),
              },
              contains: [
                { begin: /[a-z-]+(?=:)/, className: "attribute" },
                ...s,
                n.CSS_NUMBER_MODE,
              ],
            },
          ],
        },
        { className: "selector-tag", begin: "\\b(" + D4.join("|") + ")\\b" },
      ],
    };
  }
  tA.exports = U4;
});
var oA = ye((_V, rA) => {
  function H4(t) {
    let e = t.regex,
      n = {
        begin: /<\/?[A-Za-z_]/,
        end: ">",
        subLanguage: "xml",
        relevance: 0,
      },
      r = { begin: "^[-\\*]{3,}", end: "$" },
      o = {
        className: "code",
        variants: [
          { begin: "(`{3,})[^`](.|\\n)*?\\1`*[ ]*" },
          { begin: "(~{3,})[^~](.|\\n)*?\\1~*[ ]*" },
          { begin: "```", end: "```+[ ]*$" },
          { begin: "~~~", end: "~~~+[ ]*$" },
          { begin: "`.+?`" },
          {
            begin: "(?=^( {4}|\\t))",
            contains: [{ begin: "^( {4}|\\t)", end: "(\\n)$" }],
            relevance: 0,
          },
        ],
      },
      a = {
        className: "bullet",
        begin: "^[ 	]*([*+-]|(\\d+\\.))(?=\\s+)",
        end: "\\s+",
        excludeEnd: !0,
      },
      i = {
        begin: /^\[[^\n]+\]:/,
        returnBegin: !0,
        contains: [
          {
            className: "symbol",
            begin: /\[/,
            end: /\]/,
            excludeBegin: !0,
            excludeEnd: !0,
          },
          { className: "link", begin: /:\s*/, end: /$/, excludeBegin: !0 },
        ],
      },
      s = /[A-Za-z][A-Za-z0-9+.-]*/,
      l = {
        variants: [
          { begin: /\[.+?\]\[.*?\]/, relevance: 0 },
          {
            begin:
              /\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,
            relevance: 2,
          },
          { begin: e.concat(/\[.+?\]\(/, s, /:\/\/.*?\)/), relevance: 2 },
          { begin: /\[.+?\]\([./?&#].*?\)/, relevance: 1 },
          { begin: /\[.*?\]\(.*?\)/, relevance: 0 },
        ],
        returnBegin: !0,
        contains: [
          { match: /\[(?=\])/ },
          {
            className: "string",
            relevance: 0,
            begin: "\\[",
            end: "\\]",
            excludeBegin: !0,
            returnEnd: !0,
          },
          {
            className: "link",
            relevance: 0,
            begin: "\\]\\(",
            end: "\\)",
            excludeBegin: !0,
            excludeEnd: !0,
          },
          {
            className: "symbol",
            relevance: 0,
            begin: "\\]\\[",
            end: "\\]",
            excludeBegin: !0,
            excludeEnd: !0,
          },
        ],
      },
      u = {
        className: "strong",
        contains: [],
        variants: [
          { begin: /_{2}(?!\s)/, end: /_{2}/ },
          { begin: /\*{2}(?!\s)/, end: /\*{2}/ },
        ],
      },
      c = {
        className: "emphasis",
        contains: [],
        variants: [
          { begin: /\*(?![*\s])/, end: /\*/ },
          { begin: /_(?![_\s])/, end: /_/, relevance: 0 },
        ],
      },
      d = t.inherit(u, { contains: [] }),
      f = t.inherit(c, { contains: [] });
    (u.contains.push(f), c.contains.push(d));
    let p = [n, l];
    return (
      [u, c, d, f].forEach((g) => {
        g.contains = g.contains.concat(p);
      }),
      (p = p.concat(u, c)),
      {
        name: "Markdown",
        aliases: ["md", "mkdown", "mkd"],
        contains: [
          {
            className: "section",
            variants: [
              { begin: "^#{1,6}", end: "$", contains: p },
              {
                begin: "(?=^.+?\\n[=-]{2,}$)",
                contains: [
                  { begin: "^[=-]*$" },
                  { begin: "^", end: "\\n", contains: p },
                ],
              },
            ],
          },
          n,
          a,
          u,
          c,
          { className: "quote", begin: "^>\\s+", contains: p, end: "$" },
          o,
          r,
          l,
          i,
          {
            scope: "literal",
            match: /&([a-zA-Z0-9]+|#[0-9]{1,7}|#[Xx][0-9a-fA-F]{1,6});/,
          },
        ],
      }
    );
  }
  rA.exports = H4;
});
var iA = ye((BV, aA) => {
  function $4(t) {
    let e = t.regex;
    return {
      name: "Diff",
      aliases: ["patch"],
      contains: [
        {
          className: "meta",
          relevance: 10,
          match: e.either(
            /^@@ +-\d+,\d+ +\+\d+,\d+ +@@/,
            /^\*\*\* +\d+,\d+ +\*\*\*\*$/,
            /^--- +\d+,\d+ +----$/,
          ),
        },
        {
          className: "comment",
          variants: [
            {
              begin: e.either(
                /Index: /,
                /^index/,
                /={3,}/,
                /^-{3}/,
                /^\*{3} /,
                /^\+{3}/,
                /^diff --git/,
              ),
              end: /$/,
            },
            { match: /^\*{15}$/ },
          ],
        },
        { className: "addition", begin: /^\+/, end: /$/ },
        { className: "deletion", begin: /^-/, end: /$/ },
        { className: "addition", begin: /^!/, end: /$/ },
      ],
    };
  }
  aA.exports = $4;
});
var lA = ye((FV, sA) => {
  function q4(t) {
    let e = t.regex,
      n =
        "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)",
      r = e.either(/\b([A-Z]+[a-z0-9]+)+/, /\b([A-Z]+[a-z0-9]+)+[A-Z]+/),
      o = e.concat(r, /(::\w+)*/),
      i = {
        "variable.constant": ["__FILE__", "__LINE__", "__ENCODING__"],
        "variable.language": ["self", "super"],
        keyword: [
          "alias",
          "and",
          "begin",
          "BEGIN",
          "break",
          "case",
          "class",
          "defined",
          "do",
          "else",
          "elsif",
          "end",
          "END",
          "ensure",
          "for",
          "if",
          "in",
          "module",
          "next",
          "not",
          "or",
          "redo",
          "require",
          "rescue",
          "retry",
          "return",
          "then",
          "undef",
          "unless",
          "until",
          "when",
          "while",
          "yield",
          ...[
            "include",
            "extend",
            "prepend",
            "public",
            "private",
            "protected",
            "raise",
            "throw",
          ],
        ],
        built_in: [
          "proc",
          "lambda",
          "attr_accessor",
          "attr_reader",
          "attr_writer",
          "define_method",
          "private_constant",
          "module_function",
        ],
        literal: ["true", "false", "nil"],
      },
      s = { className: "doctag", begin: "@[A-Za-z]+" },
      l = { begin: "#<", end: ">" },
      u = [
        t.COMMENT("#", "$", { contains: [s] }),
        t.COMMENT("^=begin", "^=end", { contains: [s], relevance: 10 }),
        t.COMMENT("^__END__", t.MATCH_NOTHING_RE),
      ],
      c = { className: "subst", begin: /#\{/, end: /\}/, keywords: i },
      d = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE, c],
        variants: [
          { begin: /'/, end: /'/ },
          { begin: /"/, end: /"/ },
          { begin: /`/, end: /`/ },
          { begin: /%[qQwWx]?\(/, end: /\)/ },
          { begin: /%[qQwWx]?\[/, end: /\]/ },
          { begin: /%[qQwWx]?\{/, end: /\}/ },
          { begin: /%[qQwWx]?</, end: />/ },
          { begin: /%[qQwWx]?\//, end: /\// },
          { begin: /%[qQwWx]?%/, end: /%/ },
          { begin: /%[qQwWx]?-/, end: /-/ },
          { begin: /%[qQwWx]?\|/, end: /\|/ },
          { begin: /\B\?(\\\d{1,3})/ },
          { begin: /\B\?(\\x[A-Fa-f0-9]{1,2})/ },
          { begin: /\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/ },
          { begin: /\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/ },
          { begin: /\B\?\\(c|C-)[\x20-\x7e]/ },
          { begin: /\B\?\\?\S/ },
          {
            begin: e.concat(
              /<<[-~]?'?/,
              e.lookahead(/(\w+)(?=\W)[^\n]*\n(?:[^\n]*\n)*?\s*\1\b/),
            ),
            contains: [
              t.END_SAME_AS_BEGIN({
                begin: /(\w+)/,
                end: /(\w+)/,
                contains: [t.BACKSLASH_ESCAPE, c],
              }),
            ],
          },
        ],
      },
      f = "[1-9](_?[0-9])*|0",
      p = "[0-9](_?[0-9])*",
      h = {
        className: "number",
        relevance: 0,
        variants: [
          { begin: `\\b(${f})(\\.(${p}))?([eE][+-]?(${p})|r)?i?\\b` },
          { begin: "\\b0[dD][0-9](_?[0-9])*r?i?\\b" },
          { begin: "\\b0[bB][0-1](_?[0-1])*r?i?\\b" },
          { begin: "\\b0[oO][0-7](_?[0-7])*r?i?\\b" },
          { begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b" },
          { begin: "\\b0(_?[0-7])+r?i?\\b" },
        ],
      },
      m = {
        variants: [
          { match: /\(\)/ },
          {
            className: "params",
            begin: /\(/,
            end: /(?=\))/,
            excludeBegin: !0,
            endsParent: !0,
            keywords: i,
          },
        ],
      },
      M = [
        d,
        {
          variants: [
            { match: [/class\s+/, o, /\s+<\s+/, o] },
            { match: [/\b(class|module)\s+/, o] },
          ],
          scope: { 2: "title.class", 4: "title.class.inherited" },
          keywords: i,
        },
        {
          match: [/(include|extend)\s+/, o],
          scope: { 2: "title.class" },
          keywords: i,
        },
        { relevance: 0, match: [o, /\.new[. (]/], scope: { 1: "title.class" } },
        {
          relevance: 0,
          match: /\b[A-Z][A-Z_0-9]+\b/,
          className: "variable.constant",
        },
        { relevance: 0, match: r, scope: "title.class" },
        {
          match: [/def/, /\s+/, n],
          scope: { 1: "keyword", 3: "title.function" },
          contains: [m],
        },
        { begin: t.IDENT_RE + "::" },
        {
          className: "symbol",
          begin: t.UNDERSCORE_IDENT_RE + "(!|\\?)?:",
          relevance: 0,
        },
        {
          className: "symbol",
          begin: ":(?!\\s)",
          contains: [d, { begin: n }],
          relevance: 0,
        },
        h,
        {
          className: "variable",
          begin: "(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])",
        },
        {
          className: "params",
          begin: /\|(?!=)/,
          end: /\|/,
          excludeBegin: !0,
          excludeEnd: !0,
          relevance: 0,
          keywords: i,
        },
        {
          begin: "(" + t.RE_STARTERS_RE + "|unless)\\s*",
          keywords: "unless",
          contains: [
            {
              className: "regexp",
              contains: [t.BACKSLASH_ESCAPE, c],
              illegal: /\n/,
              variants: [
                { begin: "/", end: "/[a-z]*" },
                { begin: /%r\{/, end: /\}[a-z]*/ },
                { begin: "%r\\(", end: "\\)[a-z]*" },
                { begin: "%r!", end: "![a-z]*" },
                { begin: "%r\\[", end: "\\][a-z]*" },
              ],
            },
          ].concat(l, u),
          relevance: 0,
        },
      ].concat(l, u);
    ((c.contains = M), (m.contains = M));
    let P = [
      { begin: /^\s*=>/, starts: { end: "$", contains: M } },
      {
        className: "meta.prompt",
        begin:
          "^(" +
          "[>?]>" +
          "|" +
          "[\\w#]+\\(\\w+\\):\\d+:\\d+[>*]" +
          "|" +
          "(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>" +
          ")(?=[ ])",
        starts: { end: "$", keywords: i, contains: M },
      },
    ];
    return (
      u.unshift(l),
      {
        name: "Ruby",
        aliases: ["rb", "gemspec", "podspec", "thor", "irb"],
        keywords: i,
        illegal: /\/\*/,
        contains: [t.SHEBANG({ binary: "ruby" })].concat(P).concat(u).concat(M),
      }
    );
  }
  sA.exports = q4;
});
var uA = ye((zV, cA) => {
  function W4(t) {
    let a = {
      keyword: [
        "break",
        "case",
        "chan",
        "const",
        "continue",
        "default",
        "defer",
        "else",
        "fallthrough",
        "for",
        "func",
        "go",
        "goto",
        "if",
        "import",
        "interface",
        "map",
        "package",
        "range",
        "return",
        "select",
        "struct",
        "switch",
        "type",
        "var",
      ],
      type: [
        "bool",
        "byte",
        "complex64",
        "complex128",
        "error",
        "float32",
        "float64",
        "int8",
        "int16",
        "int32",
        "int64",
        "string",
        "uint8",
        "uint16",
        "uint32",
        "uint64",
        "int",
        "uint",
        "uintptr",
        "rune",
      ],
      literal: ["true", "false", "iota", "nil"],
      built_in: [
        "append",
        "cap",
        "close",
        "complex",
        "copy",
        "imag",
        "len",
        "make",
        "new",
        "panic",
        "print",
        "println",
        "real",
        "recover",
        "delete",
      ],
    };
    return {
      name: "Go",
      aliases: ["golang"],
      keywords: a,
      illegal: "</",
      contains: [
        t.C_LINE_COMMENT_MODE,
        t.C_BLOCK_COMMENT_MODE,
        {
          className: "string",
          variants: [
            t.QUOTE_STRING_MODE,
            t.APOS_STRING_MODE,
            { begin: "`", end: "`" },
          ],
        },
        {
          className: "number",
          variants: [
            {
              match:
                /-?\b0[xX]\.[a-fA-F0-9](_?[a-fA-F0-9])*[pP][+-]?\d(_?\d)*i?/,
              relevance: 0,
            },
            {
              match:
                /-?\b0[xX](_?[a-fA-F0-9])+((\.([a-fA-F0-9](_?[a-fA-F0-9])*)?)?[pP][+-]?\d(_?\d)*)?i?/,
              relevance: 0,
            },
            { match: /-?\b0[oO](_?[0-7])*i?/, relevance: 0 },
            { match: /-?\.\d(_?\d)*([eE][+-]?\d(_?\d)*)?i?/, relevance: 0 },
            {
              match: /-?\b\d(_?\d)*(\.(\d(_?\d)*)?)?([eE][+-]?\d(_?\d)*)?i?/,
              relevance: 0,
            },
          ],
        },
        { begin: /:=/ },
        {
          className: "function",
          beginKeywords: "func",
          end: "\\s*(\\{|$)",
          excludeEnd: !0,
          contains: [
            t.TITLE_MODE,
            {
              className: "params",
              begin: /\(/,
              end: /\)/,
              endsParent: !0,
              keywords: a,
              illegal: /["']/,
            },
          ],
        },
      ],
    };
  }
  cA.exports = W4;
});
var fA = ye((UV, dA) => {
  function V4(t) {
    let e = t.regex,
      n = /[_A-Za-z][_0-9A-Za-z]*/;
    return {
      name: "GraphQL",
      aliases: ["gql"],
      case_insensitive: !0,
      disableAutodetect: !1,
      keywords: {
        keyword: [
          "query",
          "mutation",
          "subscription",
          "type",
          "input",
          "schema",
          "directive",
          "interface",
          "union",
          "scalar",
          "fragment",
          "enum",
          "on",
        ],
        literal: ["true", "false", "null"],
      },
      contains: [
        t.HASH_COMMENT_MODE,
        t.QUOTE_STRING_MODE,
        t.NUMBER_MODE,
        { scope: "punctuation", match: /[.]{3}/, relevance: 0 },
        {
          scope: "punctuation",
          begin: /[\!\(\)\:\=\[\]\{\|\}]{1}/,
          relevance: 0,
        },
        {
          scope: "variable",
          begin: /\$/,
          end: /\W/,
          excludeEnd: !0,
          relevance: 0,
        },
        { scope: "meta", match: /@\w+/, excludeEnd: !0 },
        {
          scope: "symbol",
          begin: e.concat(n, e.lookahead(/\s*:/)),
          relevance: 0,
        },
      ],
      illegal: [/[;<']/, /BEGIN/],
    };
  }
  dA.exports = V4;
});
var hA = ye((HV, pA) => {
  function j4(t) {
    let e = t.regex,
      n = {
        className: "number",
        relevance: 0,
        variants: [{ begin: /([+-]+)?[\d]+_[\d_]+/ }, { begin: t.NUMBER_RE }],
      },
      r = t.COMMENT();
    r.variants = [
      { begin: /;/, end: /$/ },
      { begin: /#/, end: /$/ },
    ];
    let o = {
        className: "variable",
        variants: [{ begin: /\$[\w\d"][\w\d_]*/ }, { begin: /\$\{(.*?)\}/ }],
      },
      a = { className: "literal", begin: /\bon|off|true|false|yes|no\b/ },
      i = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE],
        variants: [
          { begin: "'''", end: "'''", relevance: 10 },
          { begin: '"""', end: '"""', relevance: 10 },
          { begin: '"', end: '"' },
          { begin: "'", end: "'" },
        ],
      },
      s = {
        begin: /\[/,
        end: /\]/,
        contains: [r, a, o, i, n, "self"],
        relevance: 0,
      },
      l = /[A-Za-z0-9_-]+/,
      u = /"(\\"|[^"])*"/,
      c = /'[^']*'/,
      d = e.either(l, u, c),
      f = e.concat(d, "(\\s*\\.\\s*", d, ")*", e.lookahead(/\s*=\s*[^#\s]/));
    return {
      name: "TOML, also INI",
      aliases: ["toml"],
      case_insensitive: !0,
      illegal: /\S/,
      contains: [
        r,
        { className: "section", begin: /\[+/, end: /\]+/ },
        {
          begin: f,
          className: "attr",
          starts: { end: /$/, contains: [r, s, a, o, i, n] },
        },
      ],
    };
  }
  pA.exports = j4;
});
var bA = ye(($V, yA) => {
  var Sl = "[0-9](_*[0-9])*",
    Wh = `\\.(${Sl})`,
    Vh = "[0-9a-fA-F](_*[0-9a-fA-F])*",
    mA = {
      className: "number",
      variants: [
        {
          begin: `(\\b(${Sl})((${Wh})|\\.)?|(${Wh}))[eE][+-]?(${Sl})[fFdD]?\\b`,
        },
        { begin: `\\b(${Sl})((${Wh})[fFdD]?\\b|\\.([fFdD]\\b)?)` },
        { begin: `(${Wh})[fFdD]?\\b` },
        { begin: `\\b(${Sl})[fFdD]\\b` },
        {
          begin: `\\b0[xX]((${Vh})\\.?|(${Vh})?\\.(${Vh}))[pP][+-]?(${Sl})[fFdD]?\\b`,
        },
        { begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b" },
        { begin: `\\b0[xX](${Vh})[lL]?\\b` },
        { begin: "\\b0(_*[0-7])*[lL]?\\b" },
        { begin: "\\b0[bB][01](_*[01])*[lL]?\\b" },
      ],
      relevance: 0,
    };
  function gA(t, e, n) {
    return n === -1 ? "" : t.replace(e, (r) => gA(t, e, n - 1));
  }
  function K4(t) {
    let e = t.regex,
      n = "[\xC0-\u02B8a-zA-Z_$][\xC0-\u02B8a-zA-Z_$0-9]*",
      r = n + gA("(?:<" + n + "~~~(?:\\s*,\\s*" + n + "~~~)*>)?", /~~~/g, 2),
      l = {
        keyword: [
          "synchronized",
          "abstract",
          "private",
          "var",
          "static",
          "if",
          "const ",
          "for",
          "while",
          "strictfp",
          "finally",
          "protected",
          "import",
          "native",
          "final",
          "void",
          "enum",
          "else",
          "break",
          "transient",
          "catch",
          "instanceof",
          "volatile",
          "case",
          "assert",
          "package",
          "default",
          "public",
          "try",
          "switch",
          "continue",
          "throws",
          "protected",
          "public",
          "private",
          "module",
          "requires",
          "exports",
          "do",
          "sealed",
          "yield",
          "permits",
          "goto",
          "when",
        ],
        literal: ["false", "true", "null"],
        type: [
          "char",
          "boolean",
          "long",
          "float",
          "int",
          "byte",
          "short",
          "double",
        ],
        built_in: ["super", "this"],
      },
      u = {
        className: "meta",
        begin: "@" + n,
        contains: [{ begin: /\(/, end: /\)/, contains: ["self"] }],
      },
      c = {
        className: "params",
        begin: /\(/,
        end: /\)/,
        keywords: l,
        relevance: 0,
        contains: [t.C_BLOCK_COMMENT_MODE],
        endsParent: !0,
      };
    return {
      name: "Java",
      aliases: ["jsp"],
      keywords: l,
      illegal: /<\/|#/,
      contains: [
        t.COMMENT("/\\*\\*", "\\*/", {
          relevance: 0,
          contains: [
            { begin: /\w+@/, relevance: 0 },
            { className: "doctag", begin: "@[A-Za-z]+" },
          ],
        }),
        { begin: /import java\.[a-z]+\./, keywords: "import", relevance: 2 },
        t.C_LINE_COMMENT_MODE,
        t.C_BLOCK_COMMENT_MODE,
        {
          begin: /"""/,
          end: /"""/,
          className: "string",
          contains: [t.BACKSLASH_ESCAPE],
        },
        t.APOS_STRING_MODE,
        t.QUOTE_STRING_MODE,
        {
          match: [
            /\b(?:class|interface|enum|extends|implements|new)/,
            /\s+/,
            n,
          ],
          className: { 1: "keyword", 3: "title.class" },
        },
        { match: /non-sealed/, scope: "keyword" },
        {
          begin: [e.concat(/(?!else)/, n), /\s+/, n, /\s+/, /=(?!=)/],
          className: { 1: "type", 3: "variable", 5: "operator" },
        },
        {
          begin: [/record/, /\s+/, n],
          className: { 1: "keyword", 3: "title.class" },
          contains: [c, t.C_LINE_COMMENT_MODE, t.C_BLOCK_COMMENT_MODE],
        },
        { beginKeywords: "new throw return else", relevance: 0 },
        {
          begin: ["(?:" + r + "\\s+)", t.UNDERSCORE_IDENT_RE, /\s*(?=\()/],
          className: { 2: "title.function" },
          keywords: l,
          contains: [
            {
              className: "params",
              begin: /\(/,
              end: /\)/,
              keywords: l,
              relevance: 0,
              contains: [
                u,
                t.APOS_STRING_MODE,
                t.QUOTE_STRING_MODE,
                mA,
                t.C_BLOCK_COMMENT_MODE,
              ],
            },
            t.C_LINE_COMMENT_MODE,
            t.C_BLOCK_COMMENT_MODE,
          ],
        },
        mA,
        u,
      ],
    };
  }
  yA.exports = K4;
});
var CA = ye((qV, wA) => {
  var vA = "[A-Za-z$_][0-9A-Za-z$_]*",
    G4 = [
      "as",
      "in",
      "of",
      "if",
      "for",
      "while",
      "finally",
      "var",
      "new",
      "function",
      "do",
      "return",
      "void",
      "else",
      "break",
      "catch",
      "instanceof",
      "with",
      "throw",
      "case",
      "default",
      "try",
      "switch",
      "continue",
      "typeof",
      "delete",
      "let",
      "yield",
      "const",
      "class",
      "debugger",
      "async",
      "await",
      "static",
      "import",
      "from",
      "export",
      "extends",
      "using",
    ],
    X4 = ["true", "false", "null", "undefined", "NaN", "Infinity"],
    xA = [
      "Object",
      "Function",
      "Boolean",
      "Symbol",
      "Math",
      "Date",
      "Number",
      "BigInt",
      "String",
      "RegExp",
      "Array",
      "Float32Array",
      "Float64Array",
      "Int8Array",
      "Uint8Array",
      "Uint8ClampedArray",
      "Int16Array",
      "Int32Array",
      "Uint16Array",
      "Uint32Array",
      "BigInt64Array",
      "BigUint64Array",
      "Set",
      "Map",
      "WeakSet",
      "WeakMap",
      "ArrayBuffer",
      "SharedArrayBuffer",
      "Atomics",
      "DataView",
      "JSON",
      "Promise",
      "Generator",
      "GeneratorFunction",
      "AsyncFunction",
      "Reflect",
      "Proxy",
      "Intl",
      "WebAssembly",
    ],
    kA = [
      "Error",
      "EvalError",
      "InternalError",
      "RangeError",
      "ReferenceError",
      "SyntaxError",
      "TypeError",
      "URIError",
    ],
    SA = [
      "setInterval",
      "setTimeout",
      "clearInterval",
      "clearTimeout",
      "require",
      "exports",
      "eval",
      "isFinite",
      "isNaN",
      "parseFloat",
      "parseInt",
      "decodeURI",
      "decodeURIComponent",
      "encodeURI",
      "encodeURIComponent",
      "escape",
      "unescape",
    ],
    J4 = [
      "arguments",
      "this",
      "super",
      "console",
      "window",
      "document",
      "localStorage",
      "sessionStorage",
      "module",
      "global",
    ],
    Q4 = [].concat(SA, xA, kA);
  function Y4(t) {
    let e = t.regex,
      n = (K, { after: oe }) => {
        let be = "</" + K[0].slice(1);
        return K.input.indexOf(be, oe) !== -1;
      },
      r = vA,
      o = { begin: "<>", end: "</>" },
      a = /<[A-Za-z0-9\\._:-]+\s*\/>/,
      i = {
        begin: /<[A-Za-z0-9\\._:-]+/,
        end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
        isTrulyOpeningTag: (K, oe) => {
          let be = K[0].length + K.index,
            ve = K.input[be];
          if (ve === "<" || ve === ",") {
            oe.ignoreMatch();
            return;
          }
          ve === ">" && (n(K, { after: be }) || oe.ignoreMatch());
          let Z,
            _e = K.input.substring(be);
          if ((Z = _e.match(/^\s*=/))) {
            oe.ignoreMatch();
            return;
          }
          if ((Z = _e.match(/^\s+extends\s+/)) && Z.index === 0) {
            oe.ignoreMatch();
            return;
          }
        },
      },
      s = {
        $pattern: vA,
        keyword: G4,
        literal: X4,
        built_in: Q4,
        "variable.language": J4,
      },
      l = "[0-9](_?[0-9])*",
      u = `\\.(${l})`,
      c = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
      d = {
        className: "number",
        variants: [
          { begin: `(\\b(${c})((${u})|\\.)?|(${u}))[eE][+-]?(${l})\\b` },
          { begin: `\\b(${c})\\b((${u})\\b|\\.)?|(${u})\\b` },
          { begin: "\\b(0|[1-9](_?[0-9])*)n\\b" },
          { begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b" },
          { begin: "\\b0[bB][0-1](_?[0-1])*n?\\b" },
          { begin: "\\b0[oO][0-7](_?[0-7])*n?\\b" },
          { begin: "\\b0[0-7]+n?\\b" },
        ],
        relevance: 0,
      },
      f = {
        className: "subst",
        begin: "\\$\\{",
        end: "\\}",
        keywords: s,
        contains: [],
      },
      p = {
        begin: ".?html`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, f],
          subLanguage: "xml",
        },
      },
      h = {
        begin: ".?css`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, f],
          subLanguage: "css",
        },
      },
      m = {
        begin: ".?gql`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, f],
          subLanguage: "graphql",
        },
      },
      b = {
        className: "string",
        begin: "`",
        end: "`",
        contains: [t.BACKSLASH_ESCAPE, f],
      },
      v = {
        className: "comment",
        variants: [
          t.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [
              {
                begin: "(?=@[A-Za-z]+)",
                relevance: 0,
                contains: [
                  { className: "doctag", begin: "@[A-Za-z]+" },
                  {
                    className: "type",
                    begin: "\\{",
                    end: "\\}",
                    excludeEnd: !0,
                    excludeBegin: !0,
                    relevance: 0,
                  },
                  {
                    className: "variable",
                    begin: r + "(?=\\s*(-)|$)",
                    endsParent: !0,
                    relevance: 0,
                  },
                  { begin: /(?=[^\n])\s/, relevance: 0 },
                ],
              },
            ],
          }),
          t.C_BLOCK_COMMENT_MODE,
          t.C_LINE_COMMENT_MODE,
        ],
      },
      x = [
        t.APOS_STRING_MODE,
        t.QUOTE_STRING_MODE,
        p,
        h,
        m,
        b,
        { match: /\$\d+/ },
        d,
      ];
    f.contains = x.concat({
      begin: /\{/,
      end: /\}/,
      keywords: s,
      contains: ["self"].concat(x),
    });
    let S = [].concat(v, f.contains),
      I = S.concat([
        {
          begin: /(\s*)\(/,
          end: /\)/,
          keywords: s,
          contains: ["self"].concat(S),
        },
      ]),
      M = {
        className: "params",
        begin: /(\s*)\(/,
        end: /\)/,
        excludeBegin: !0,
        excludeEnd: !0,
        keywords: s,
        contains: I,
      },
      A = {
        variants: [
          {
            match: [
              /class/,
              /\s+/,
              r,
              /\s+/,
              /extends/,
              /\s+/,
              e.concat(r, "(", e.concat(/\./, r), ")*"),
            ],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited",
            },
          },
          {
            match: [/class/, /\s+/, r],
            scope: { 1: "keyword", 3: "title.class" },
          },
        ],
      },
      R = {
        relevance: 0,
        match: e.either(
          /\bJSON/,
          /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,
          /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,
          /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/,
        ),
        className: "title.class",
        keywords: { _: [...xA, ...kA] },
      },
      z = {
        label: "use_strict",
        className: "meta",
        relevance: 10,
        begin: /^\s*['"]use (strict|asm)['"]/,
      },
      P = {
        variants: [
          { match: [/function/, /\s+/, r, /(?=\s*\()/] },
          { match: [/function/, /\s*(?=\()/] },
        ],
        className: { 1: "keyword", 3: "title.function" },
        label: "func.def",
        contains: [M],
        illegal: /%/,
      },
      Q = {
        relevance: 0,
        match: /\b[A-Z][A-Z_0-9]+\b/,
        className: "variable.constant",
      };
    function ne(K) {
      return e.concat("(?!", K.join("|"), ")");
    }
    let Ee = {
        match: e.concat(
          /\b/,
          ne([...SA, "super", "import"].map((K) => `${K}\\s*\\(`)),
          r,
          e.lookahead(/\s*\(/),
        ),
        className: "title.function",
        relevance: 0,
      },
      G = {
        begin: e.concat(/\./, e.lookahead(e.concat(r, /(?![0-9A-Za-z$_(])/))),
        end: r,
        excludeBegin: !0,
        keywords: "prototype",
        className: "property",
        relevance: 0,
      },
      fe = {
        match: [/get|set/, /\s+/, r, /(?=\()/],
        className: { 1: "keyword", 3: "title.function" },
        contains: [{ begin: /\(\)/ }, M],
      },
      O =
        "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" +
        t.UNDERSCORE_IDENT_RE +
        ")\\s*=>",
      te = {
        match: [
          /const|var|let/,
          /\s+/,
          r,
          /\s*/,
          /=\s*/,
          /(async\s*)?/,
          e.lookahead(O),
        ],
        keywords: "async",
        className: { 1: "keyword", 3: "title.function" },
        contains: [M],
      };
    return {
      name: "JavaScript",
      aliases: ["js", "jsx", "mjs", "cjs"],
      keywords: s,
      exports: { PARAMS_CONTAINS: I, CLASS_REFERENCE: R },
      illegal: /#(?![$_A-z])/,
      contains: [
        t.SHEBANG({ label: "shebang", binary: "node", relevance: 5 }),
        z,
        t.APOS_STRING_MODE,
        t.QUOTE_STRING_MODE,
        p,
        h,
        m,
        b,
        v,
        { match: /\$\d+/ },
        d,
        R,
        { scope: "attr", match: r + e.lookahead(":"), relevance: 0 },
        te,
        {
          begin: "(" + t.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [
            v,
            t.REGEXP_MODE,
            {
              className: "function",
              begin: O,
              returnBegin: !0,
              end: "\\s*=>",
              contains: [
                {
                  className: "params",
                  variants: [
                    { begin: t.UNDERSCORE_IDENT_RE, relevance: 0 },
                    { className: null, begin: /\(\s*\)/, skip: !0 },
                    {
                      begin: /(\s*)\(/,
                      end: /\)/,
                      excludeBegin: !0,
                      excludeEnd: !0,
                      keywords: s,
                      contains: I,
                    },
                  ],
                },
              ],
            },
            { begin: /,/, relevance: 0 },
            { match: /\s+/, relevance: 0 },
            {
              variants: [
                { begin: o.begin, end: o.end },
                { match: a },
                { begin: i.begin, "on:begin": i.isTrulyOpeningTag, end: i.end },
              ],
              subLanguage: "xml",
              contains: [
                { begin: i.begin, end: i.end, skip: !0, contains: ["self"] },
              ],
            },
          ],
        },
        P,
        { beginKeywords: "while if switch catch for" },
        {
          begin:
            "\\b(?!function)" +
            t.UNDERSCORE_IDENT_RE +
            "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [
            M,
            t.inherit(t.TITLE_MODE, { begin: r, className: "title.function" }),
          ],
        },
        { match: /\.\.\./, relevance: 0 },
        G,
        { match: "\\$" + r, relevance: 0 },
        {
          match: [/\bconstructor(?=\s*\()/],
          className: { 1: "title.function" },
          contains: [M],
        },
        Ee,
        Q,
        A,
        fe,
        { match: /\$[(.]/ },
      ],
    };
  }
  wA.exports = Y4;
});
var EA = ye((WV, IA) => {
  function Z4(t) {
    let e = {
        className: "attr",
        begin: /"(\\.|[^\\"\r\n])*"(?=\s*:)/,
        relevance: 1.01,
      },
      n = { match: /[{}[\],:]/, className: "punctuation", relevance: 0 },
      r = ["true", "false", "null"],
      o = { scope: "literal", beginKeywords: r.join(" ") };
    return {
      name: "JSON",
      aliases: ["jsonc"],
      keywords: { literal: r },
      contains: [
        e,
        n,
        t.QUOTE_STRING_MODE,
        o,
        t.C_NUMBER_MODE,
        t.C_LINE_COMMENT_MODE,
        t.C_BLOCK_COMMENT_MODE,
      ],
      illegal: "\\S",
    };
  }
  IA.exports = Z4;
});
var TA = ye((VV, LA) => {
  var wl = "[0-9](_*[0-9])*",
    jh = `\\.(${wl})`,
    Kh = "[0-9a-fA-F](_*[0-9a-fA-F])*",
    e5 = {
      className: "number",
      variants: [
        {
          begin: `(\\b(${wl})((${jh})|\\.)?|(${jh}))[eE][+-]?(${wl})[fFdD]?\\b`,
        },
        { begin: `\\b(${wl})((${jh})[fFdD]?\\b|\\.([fFdD]\\b)?)` },
        { begin: `(${jh})[fFdD]?\\b` },
        { begin: `\\b(${wl})[fFdD]\\b` },
        {
          begin: `\\b0[xX]((${Kh})\\.?|(${Kh})?\\.(${Kh}))[pP][+-]?(${wl})[fFdD]?\\b`,
        },
        { begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b" },
        { begin: `\\b0[xX](${Kh})[lL]?\\b` },
        { begin: "\\b0(_*[0-7])*[lL]?\\b" },
        { begin: "\\b0[bB][01](_*[01])*[lL]?\\b" },
      ],
      relevance: 0,
    };
  function t5(t) {
    let e = {
        keyword:
          "abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual",
        built_in:
          "Byte Short Char Int Long Boolean Float Double Void Unit Nothing",
        literal: "true false null",
      },
      n = {
        className: "keyword",
        begin: /\b(break|continue|return|this)\b/,
        starts: { contains: [{ className: "symbol", begin: /@\w+/ }] },
      },
      r = { className: "symbol", begin: t.UNDERSCORE_IDENT_RE + "@" },
      o = {
        className: "subst",
        begin: /\$\{/,
        end: /\}/,
        contains: [t.C_NUMBER_MODE],
      },
      a = { className: "variable", begin: "\\$" + t.UNDERSCORE_IDENT_RE },
      i = {
        className: "string",
        variants: [
          { begin: '"""', end: '"""(?=[^"])', contains: [a, o] },
          {
            begin: "'",
            end: "'",
            illegal: /\n/,
            contains: [t.BACKSLASH_ESCAPE],
          },
          {
            begin: '"',
            end: '"',
            illegal: /\n/,
            contains: [t.BACKSLASH_ESCAPE, a, o],
          },
        ],
      };
    o.contains.push(i);
    let s = {
        className: "meta",
        begin:
          "@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*" +
          t.UNDERSCORE_IDENT_RE +
          ")?",
      },
      l = {
        className: "meta",
        begin: "@" + t.UNDERSCORE_IDENT_RE,
        contains: [
          {
            begin: /\(/,
            end: /\)/,
            contains: [t.inherit(i, { className: "string" }), "self"],
          },
        ],
      },
      u = e5,
      c = t.COMMENT("/\\*", "\\*/", { contains: [t.C_BLOCK_COMMENT_MODE] }),
      d = {
        variants: [
          { className: "type", begin: t.UNDERSCORE_IDENT_RE },
          { begin: /\(/, end: /\)/, contains: [] },
        ],
      },
      f = d;
    return (
      (f.variants[1].contains = [d]),
      (d.variants[1].contains = [f]),
      {
        name: "Kotlin",
        aliases: ["kt", "kts"],
        keywords: e,
        contains: [
          t.COMMENT("/\\*\\*", "\\*/", {
            relevance: 0,
            contains: [{ className: "doctag", begin: "@[A-Za-z]+" }],
          }),
          t.C_LINE_COMMENT_MODE,
          c,
          n,
          r,
          s,
          l,
          {
            className: "function",
            beginKeywords: "fun",
            end: "[(]|$",
            returnBegin: !0,
            excludeEnd: !0,
            keywords: e,
            relevance: 5,
            contains: [
              {
                begin: t.UNDERSCORE_IDENT_RE + "\\s*\\(",
                returnBegin: !0,
                relevance: 0,
                contains: [t.UNDERSCORE_TITLE_MODE],
              },
              {
                className: "type",
                begin: /</,
                end: />/,
                keywords: "reified",
                relevance: 0,
              },
              {
                className: "params",
                begin: /\(/,
                end: /\)/,
                endsParent: !0,
                keywords: e,
                relevance: 0,
                contains: [
                  {
                    begin: /:/,
                    end: /[=,\/]/,
                    endsWithParent: !0,
                    contains: [d, t.C_LINE_COMMENT_MODE, c],
                    relevance: 0,
                  },
                  t.C_LINE_COMMENT_MODE,
                  c,
                  s,
                  l,
                  i,
                  t.C_NUMBER_MODE,
                ],
              },
              c,
            ],
          },
          {
            begin: [/class|interface|trait/, /\s+/, t.UNDERSCORE_IDENT_RE],
            beginScope: { 3: "title.class" },
            keywords: "class interface trait",
            end: /[:\{(]|$/,
            excludeEnd: !0,
            illegal: "extends implements",
            contains: [
              {
                beginKeywords: "public protected internal private constructor",
              },
              t.UNDERSCORE_TITLE_MODE,
              {
                className: "type",
                begin: /</,
                end: />/,
                excludeBegin: !0,
                excludeEnd: !0,
                relevance: 0,
              },
              {
                className: "type",
                begin: /[,:]\s*/,
                end: /[<\(,){\s]|$/,
                excludeBegin: !0,
                returnEnd: !0,
              },
              s,
              l,
            ],
          },
          i,
          {
            className: "meta",
            begin: "^#!/usr/bin/env",
            end: "$",
            illegal: `
`,
          },
          u,
        ],
      }
    );
  }
  LA.exports = t5;
});
var RA = ye((jV, NA) => {
  var n5 = (t) => ({
      IMPORTANT: { scope: "meta", begin: "!important" },
      BLOCK_COMMENT: t.C_BLOCK_COMMENT_MODE,
      HEXCOLOR: {
        scope: "number",
        begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/,
      },
      FUNCTION_DISPATCH: { className: "built_in", begin: /[\w-]+(?=\()/ },
      ATTRIBUTE_SELECTOR_MODE: {
        scope: "selector-attr",
        begin: /\[/,
        end: /\]/,
        illegal: "$",
        contains: [t.APOS_STRING_MODE, t.QUOTE_STRING_MODE],
      },
      CSS_NUMBER_MODE: {
        scope: "number",
        begin:
          t.NUMBER_RE +
          "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
        relevance: 0,
      },
      CSS_VARIABLE: { className: "attr", begin: /--[A-Za-z_][A-Za-z0-9_-]*/ },
    }),
    r5 = [
      "a",
      "abbr",
      "address",
      "article",
      "aside",
      "audio",
      "b",
      "blockquote",
      "body",
      "button",
      "canvas",
      "caption",
      "cite",
      "code",
      "dd",
      "del",
      "details",
      "dfn",
      "div",
      "dl",
      "dt",
      "em",
      "fieldset",
      "figcaption",
      "figure",
      "footer",
      "form",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "header",
      "hgroup",
      "html",
      "i",
      "iframe",
      "img",
      "input",
      "ins",
      "kbd",
      "label",
      "legend",
      "li",
      "main",
      "mark",
      "menu",
      "nav",
      "object",
      "ol",
      "optgroup",
      "option",
      "p",
      "picture",
      "q",
      "quote",
      "samp",
      "section",
      "select",
      "source",
      "span",
      "strong",
      "summary",
      "sup",
      "table",
      "tbody",
      "td",
      "textarea",
      "tfoot",
      "th",
      "thead",
      "time",
      "tr",
      "ul",
      "var",
      "video",
    ],
    o5 = [
      "defs",
      "g",
      "marker",
      "mask",
      "pattern",
      "svg",
      "switch",
      "symbol",
      "feBlend",
      "feColorMatrix",
      "feComponentTransfer",
      "feComposite",
      "feConvolveMatrix",
      "feDiffuseLighting",
      "feDisplacementMap",
      "feFlood",
      "feGaussianBlur",
      "feImage",
      "feMerge",
      "feMorphology",
      "feOffset",
      "feSpecularLighting",
      "feTile",
      "feTurbulence",
      "linearGradient",
      "radialGradient",
      "stop",
      "circle",
      "ellipse",
      "image",
      "line",
      "path",
      "polygon",
      "polyline",
      "rect",
      "text",
      "use",
      "textPath",
      "tspan",
      "foreignObject",
      "clipPath",
    ],
    a5 = [...r5, ...o5],
    i5 = [
      "any-hover",
      "any-pointer",
      "aspect-ratio",
      "color",
      "color-gamut",
      "color-index",
      "device-aspect-ratio",
      "device-height",
      "device-width",
      "display-mode",
      "forced-colors",
      "grid",
      "height",
      "hover",
      "inverted-colors",
      "monochrome",
      "orientation",
      "overflow-block",
      "overflow-inline",
      "pointer",
      "prefers-color-scheme",
      "prefers-contrast",
      "prefers-reduced-motion",
      "prefers-reduced-transparency",
      "resolution",
      "scan",
      "scripting",
      "update",
      "width",
      "min-width",
      "max-width",
      "min-height",
      "max-height",
    ]
      .sort()
      .reverse(),
    AA = [
      "active",
      "any-link",
      "blank",
      "checked",
      "current",
      "default",
      "defined",
      "dir",
      "disabled",
      "drop",
      "empty",
      "enabled",
      "first",
      "first-child",
      "first-of-type",
      "fullscreen",
      "future",
      "focus",
      "focus-visible",
      "focus-within",
      "has",
      "host",
      "host-context",
      "hover",
      "indeterminate",
      "in-range",
      "invalid",
      "is",
      "lang",
      "last-child",
      "last-of-type",
      "left",
      "link",
      "local-link",
      "not",
      "nth-child",
      "nth-col",
      "nth-last-child",
      "nth-last-col",
      "nth-last-of-type",
      "nth-of-type",
      "only-child",
      "only-of-type",
      "optional",
      "out-of-range",
      "past",
      "placeholder-shown",
      "read-only",
      "read-write",
      "required",
      "right",
      "root",
      "scope",
      "target",
      "target-within",
      "user-invalid",
      "valid",
      "visited",
      "where",
    ]
      .sort()
      .reverse(),
    MA = [
      "after",
      "backdrop",
      "before",
      "cue",
      "cue-region",
      "first-letter",
      "first-line",
      "grammar-error",
      "marker",
      "part",
      "placeholder",
      "selection",
      "slotted",
      "spelling-error",
    ]
      .sort()
      .reverse(),
    s5 = [
      "accent-color",
      "align-content",
      "align-items",
      "align-self",
      "alignment-baseline",
      "all",
      "anchor-name",
      "animation",
      "animation-composition",
      "animation-delay",
      "animation-direction",
      "animation-duration",
      "animation-fill-mode",
      "animation-iteration-count",
      "animation-name",
      "animation-play-state",
      "animation-range",
      "animation-range-end",
      "animation-range-start",
      "animation-timeline",
      "animation-timing-function",
      "appearance",
      "aspect-ratio",
      "backdrop-filter",
      "backface-visibility",
      "background",
      "background-attachment",
      "background-blend-mode",
      "background-clip",
      "background-color",
      "background-image",
      "background-origin",
      "background-position",
      "background-position-x",
      "background-position-y",
      "background-repeat",
      "background-size",
      "baseline-shift",
      "block-size",
      "border",
      "border-block",
      "border-block-color",
      "border-block-end",
      "border-block-end-color",
      "border-block-end-style",
      "border-block-end-width",
      "border-block-start",
      "border-block-start-color",
      "border-block-start-style",
      "border-block-start-width",
      "border-block-style",
      "border-block-width",
      "border-bottom",
      "border-bottom-color",
      "border-bottom-left-radius",
      "border-bottom-right-radius",
      "border-bottom-style",
      "border-bottom-width",
      "border-collapse",
      "border-color",
      "border-end-end-radius",
      "border-end-start-radius",
      "border-image",
      "border-image-outset",
      "border-image-repeat",
      "border-image-slice",
      "border-image-source",
      "border-image-width",
      "border-inline",
      "border-inline-color",
      "border-inline-end",
      "border-inline-end-color",
      "border-inline-end-style",
      "border-inline-end-width",
      "border-inline-start",
      "border-inline-start-color",
      "border-inline-start-style",
      "border-inline-start-width",
      "border-inline-style",
      "border-inline-width",
      "border-left",
      "border-left-color",
      "border-left-style",
      "border-left-width",
      "border-radius",
      "border-right",
      "border-right-color",
      "border-right-style",
      "border-right-width",
      "border-spacing",
      "border-start-end-radius",
      "border-start-start-radius",
      "border-style",
      "border-top",
      "border-top-color",
      "border-top-left-radius",
      "border-top-right-radius",
      "border-top-style",
      "border-top-width",
      "border-width",
      "bottom",
      "box-align",
      "box-decoration-break",
      "box-direction",
      "box-flex",
      "box-flex-group",
      "box-lines",
      "box-ordinal-group",
      "box-orient",
      "box-pack",
      "box-shadow",
      "box-sizing",
      "break-after",
      "break-before",
      "break-inside",
      "caption-side",
      "caret-color",
      "clear",
      "clip",
      "clip-path",
      "clip-rule",
      "color",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "color-scheme",
      "column-count",
      "column-fill",
      "column-gap",
      "column-rule",
      "column-rule-color",
      "column-rule-style",
      "column-rule-width",
      "column-span",
      "column-width",
      "columns",
      "contain",
      "contain-intrinsic-block-size",
      "contain-intrinsic-height",
      "contain-intrinsic-inline-size",
      "contain-intrinsic-size",
      "contain-intrinsic-width",
      "container",
      "container-name",
      "container-type",
      "content",
      "content-visibility",
      "counter-increment",
      "counter-reset",
      "counter-set",
      "cue",
      "cue-after",
      "cue-before",
      "cursor",
      "cx",
      "cy",
      "direction",
      "display",
      "dominant-baseline",
      "empty-cells",
      "enable-background",
      "field-sizing",
      "fill",
      "fill-opacity",
      "fill-rule",
      "filter",
      "flex",
      "flex-basis",
      "flex-direction",
      "flex-flow",
      "flex-grow",
      "flex-shrink",
      "flex-wrap",
      "float",
      "flood-color",
      "flood-opacity",
      "flow",
      "font",
      "font-display",
      "font-family",
      "font-feature-settings",
      "font-kerning",
      "font-language-override",
      "font-optical-sizing",
      "font-palette",
      "font-size",
      "font-size-adjust",
      "font-smooth",
      "font-smoothing",
      "font-stretch",
      "font-style",
      "font-synthesis",
      "font-synthesis-position",
      "font-synthesis-small-caps",
      "font-synthesis-style",
      "font-synthesis-weight",
      "font-variant",
      "font-variant-alternates",
      "font-variant-caps",
      "font-variant-east-asian",
      "font-variant-emoji",
      "font-variant-ligatures",
      "font-variant-numeric",
      "font-variant-position",
      "font-variation-settings",
      "font-weight",
      "forced-color-adjust",
      "gap",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "grid",
      "grid-area",
      "grid-auto-columns",
      "grid-auto-flow",
      "grid-auto-rows",
      "grid-column",
      "grid-column-end",
      "grid-column-start",
      "grid-gap",
      "grid-row",
      "grid-row-end",
      "grid-row-start",
      "grid-template",
      "grid-template-areas",
      "grid-template-columns",
      "grid-template-rows",
      "hanging-punctuation",
      "height",
      "hyphenate-character",
      "hyphenate-limit-chars",
      "hyphens",
      "icon",
      "image-orientation",
      "image-rendering",
      "image-resolution",
      "ime-mode",
      "initial-letter",
      "initial-letter-align",
      "inline-size",
      "inset",
      "inset-area",
      "inset-block",
      "inset-block-end",
      "inset-block-start",
      "inset-inline",
      "inset-inline-end",
      "inset-inline-start",
      "isolation",
      "justify-content",
      "justify-items",
      "justify-self",
      "kerning",
      "left",
      "letter-spacing",
      "lighting-color",
      "line-break",
      "line-height",
      "line-height-step",
      "list-style",
      "list-style-image",
      "list-style-position",
      "list-style-type",
      "margin",
      "margin-block",
      "margin-block-end",
      "margin-block-start",
      "margin-bottom",
      "margin-inline",
      "margin-inline-end",
      "margin-inline-start",
      "margin-left",
      "margin-right",
      "margin-top",
      "margin-trim",
      "marker",
      "marker-end",
      "marker-mid",
      "marker-start",
      "marks",
      "mask",
      "mask-border",
      "mask-border-mode",
      "mask-border-outset",
      "mask-border-repeat",
      "mask-border-slice",
      "mask-border-source",
      "mask-border-width",
      "mask-clip",
      "mask-composite",
      "mask-image",
      "mask-mode",
      "mask-origin",
      "mask-position",
      "mask-repeat",
      "mask-size",
      "mask-type",
      "masonry-auto-flow",
      "math-depth",
      "math-shift",
      "math-style",
      "max-block-size",
      "max-height",
      "max-inline-size",
      "max-width",
      "min-block-size",
      "min-height",
      "min-inline-size",
      "min-width",
      "mix-blend-mode",
      "nav-down",
      "nav-index",
      "nav-left",
      "nav-right",
      "nav-up",
      "none",
      "normal",
      "object-fit",
      "object-position",
      "offset",
      "offset-anchor",
      "offset-distance",
      "offset-path",
      "offset-position",
      "offset-rotate",
      "opacity",
      "order",
      "orphans",
      "outline",
      "outline-color",
      "outline-offset",
      "outline-style",
      "outline-width",
      "overflow",
      "overflow-anchor",
      "overflow-block",
      "overflow-clip-margin",
      "overflow-inline",
      "overflow-wrap",
      "overflow-x",
      "overflow-y",
      "overlay",
      "overscroll-behavior",
      "overscroll-behavior-block",
      "overscroll-behavior-inline",
      "overscroll-behavior-x",
      "overscroll-behavior-y",
      "padding",
      "padding-block",
      "padding-block-end",
      "padding-block-start",
      "padding-bottom",
      "padding-inline",
      "padding-inline-end",
      "padding-inline-start",
      "padding-left",
      "padding-right",
      "padding-top",
      "page",
      "page-break-after",
      "page-break-before",
      "page-break-inside",
      "paint-order",
      "pause",
      "pause-after",
      "pause-before",
      "perspective",
      "perspective-origin",
      "place-content",
      "place-items",
      "place-self",
      "pointer-events",
      "position",
      "position-anchor",
      "position-visibility",
      "print-color-adjust",
      "quotes",
      "r",
      "resize",
      "rest",
      "rest-after",
      "rest-before",
      "right",
      "rotate",
      "row-gap",
      "ruby-align",
      "ruby-position",
      "scale",
      "scroll-behavior",
      "scroll-margin",
      "scroll-margin-block",
      "scroll-margin-block-end",
      "scroll-margin-block-start",
      "scroll-margin-bottom",
      "scroll-margin-inline",
      "scroll-margin-inline-end",
      "scroll-margin-inline-start",
      "scroll-margin-left",
      "scroll-margin-right",
      "scroll-margin-top",
      "scroll-padding",
      "scroll-padding-block",
      "scroll-padding-block-end",
      "scroll-padding-block-start",
      "scroll-padding-bottom",
      "scroll-padding-inline",
      "scroll-padding-inline-end",
      "scroll-padding-inline-start",
      "scroll-padding-left",
      "scroll-padding-right",
      "scroll-padding-top",
      "scroll-snap-align",
      "scroll-snap-stop",
      "scroll-snap-type",
      "scroll-timeline",
      "scroll-timeline-axis",
      "scroll-timeline-name",
      "scrollbar-color",
      "scrollbar-gutter",
      "scrollbar-width",
      "shape-image-threshold",
      "shape-margin",
      "shape-outside",
      "shape-rendering",
      "speak",
      "speak-as",
      "src",
      "stop-color",
      "stop-opacity",
      "stroke",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "tab-size",
      "table-layout",
      "text-align",
      "text-align-all",
      "text-align-last",
      "text-anchor",
      "text-combine-upright",
      "text-decoration",
      "text-decoration-color",
      "text-decoration-line",
      "text-decoration-skip",
      "text-decoration-skip-ink",
      "text-decoration-style",
      "text-decoration-thickness",
      "text-emphasis",
      "text-emphasis-color",
      "text-emphasis-position",
      "text-emphasis-style",
      "text-indent",
      "text-justify",
      "text-orientation",
      "text-overflow",
      "text-rendering",
      "text-shadow",
      "text-size-adjust",
      "text-transform",
      "text-underline-offset",
      "text-underline-position",
      "text-wrap",
      "text-wrap-mode",
      "text-wrap-style",
      "timeline-scope",
      "top",
      "touch-action",
      "transform",
      "transform-box",
      "transform-origin",
      "transform-style",
      "transition",
      "transition-behavior",
      "transition-delay",
      "transition-duration",
      "transition-property",
      "transition-timing-function",
      "translate",
      "unicode-bidi",
      "user-modify",
      "user-select",
      "vector-effect",
      "vertical-align",
      "view-timeline",
      "view-timeline-axis",
      "view-timeline-inset",
      "view-timeline-name",
      "view-transition-name",
      "visibility",
      "voice-balance",
      "voice-duration",
      "voice-family",
      "voice-pitch",
      "voice-range",
      "voice-rate",
      "voice-stress",
      "voice-volume",
      "white-space",
      "white-space-collapse",
      "widows",
      "width",
      "will-change",
      "word-break",
      "word-spacing",
      "word-wrap",
      "writing-mode",
      "x",
      "y",
      "z-index",
      "zoom",
    ]
      .sort()
      .reverse(),
    l5 = AA.concat(MA).sort().reverse();
  function c5(t) {
    let e = n5(t),
      n = l5,
      r = "and or not only",
      o = "[\\w-]+",
      a = "(" + o + "|@\\{" + o + "\\})",
      i = [],
      s = [],
      l = function (x) {
        return { className: "string", begin: "~?" + x + ".*?" + x };
      },
      u = function (x, S, I) {
        return { className: x, begin: S, relevance: I };
      },
      c = { $pattern: /[a-z-]+/, keyword: r, attribute: i5.join(" ") },
      d = { begin: "\\(", end: "\\)", contains: s, keywords: c, relevance: 0 };
    s.push(
      t.C_LINE_COMMENT_MODE,
      t.C_BLOCK_COMMENT_MODE,
      l("'"),
      l('"'),
      e.CSS_NUMBER_MODE,
      {
        begin: "(url|data-uri)\\(",
        starts: { className: "string", end: "[\\)\\n]", excludeEnd: !0 },
      },
      e.HEXCOLOR,
      d,
      u("variable", "@@?" + o, 10),
      u("variable", "@\\{" + o + "\\}"),
      u("built_in", "~?`[^`]*?`"),
      {
        className: "attribute",
        begin: o + "\\s*:",
        end: ":",
        returnBegin: !0,
        excludeEnd: !0,
      },
      e.IMPORTANT,
      { beginKeywords: "and not" },
      e.FUNCTION_DISPATCH,
    );
    let f = s.concat({ begin: /\{/, end: /\}/, contains: i }),
      p = {
        beginKeywords: "when",
        endsWithParent: !0,
        contains: [{ beginKeywords: "and not" }].concat(s),
      },
      h = {
        begin: a + "\\s*:",
        returnBegin: !0,
        end: /[;}]/,
        relevance: 0,
        contains: [
          { begin: /-(webkit|moz|ms|o)-/ },
          e.CSS_VARIABLE,
          {
            className: "attribute",
            begin: "\\b(" + s5.join("|") + ")\\b",
            end: /(?=:)/,
            starts: {
              endsWithParent: !0,
              illegal: "[<=$]",
              relevance: 0,
              contains: s,
            },
          },
        ],
      },
      m = {
        className: "keyword",
        begin:
          "@(import|media|charset|font-face|(-[a-z]+-)?keyframes|supports|document|namespace|page|viewport|host)\\b",
        starts: {
          end: "[;{}]",
          keywords: c,
          returnEnd: !0,
          contains: s,
          relevance: 0,
        },
      },
      b = {
        className: "variable",
        variants: [
          { begin: "@" + o + "\\s*:", relevance: 15 },
          { begin: "@" + o },
        ],
        starts: { end: "[;}]", returnEnd: !0, contains: f },
      },
      g = {
        variants: [
          { begin: "[\\.#:&\\[>]", end: "[;{}]" },
          { begin: a, end: /\{/ },
        ],
        returnBegin: !0,
        returnEnd: !0,
        illegal: `[<='$"]`,
        relevance: 0,
        contains: [
          t.C_LINE_COMMENT_MODE,
          t.C_BLOCK_COMMENT_MODE,
          p,
          u("keyword", "all\\b"),
          u("variable", "@\\{" + o + "\\}"),
          { begin: "\\b(" + a5.join("|") + ")\\b", className: "selector-tag" },
          e.CSS_NUMBER_MODE,
          u("selector-tag", a, 0),
          u("selector-id", "#" + a),
          u("selector-class", "\\." + a, 0),
          u("selector-tag", "&", 0),
          e.ATTRIBUTE_SELECTOR_MODE,
          { className: "selector-pseudo", begin: ":(" + AA.join("|") + ")" },
          {
            className: "selector-pseudo",
            begin: ":(:)?(" + MA.join("|") + ")",
          },
          { begin: /\(/, end: /\)/, relevance: 0, contains: f },
          { begin: "!important" },
          e.FUNCTION_DISPATCH,
        ],
      },
      v = {
        begin: o + `:(:)?(${n.join("|")})`,
        returnBegin: !0,
        contains: [g],
      };
    return (
      i.push(
        t.C_LINE_COMMENT_MODE,
        t.C_BLOCK_COMMENT_MODE,
        m,
        b,
        v,
        h,
        g,
        p,
        e.FUNCTION_DISPATCH,
      ),
      { name: "Less", case_insensitive: !0, illegal: `[=>'/<($"]`, contains: i }
    );
  }
  NA.exports = c5;
});
var PA = ye((KV, OA) => {
  function u5(t) {
    let e = "\\[=*\\[",
      n = "\\]=*\\]",
      r = { begin: e, end: n, contains: ["self"] },
      o = [
        t.COMMENT("--(?!" + e + ")", "$"),
        t.COMMENT("--" + e, n, { contains: [r], relevance: 10 }),
      ];
    return {
      name: "Lua",
      aliases: ["pluto"],
      keywords: {
        $pattern: t.UNDERSCORE_IDENT_RE,
        literal: "true false nil",
        keyword:
          "and break do else elseif end for goto if in local not or repeat return then until while",
        built_in:
          "_G _ENV _VERSION __index __newindex __mode __call __metatable __tostring __len __gc __add __sub __mul __div __mod __pow __concat __unm __eq __lt __le assert collectgarbage dofile error getfenv getmetatable ipairs load loadfile loadstring module next pairs pcall print rawequal rawget rawset require select setfenv setmetatable tonumber tostring type unpack xpcall arg self coroutine resume yield status wrap create running debug getupvalue debug sethook getmetatable gethook setmetatable setlocal traceback setfenv getinfo setupvalue getlocal getregistry getfenv io lines write close flush open output type read stderr stdin input stdout popen tmpfile math log max acos huge ldexp pi cos tanh pow deg tan cosh sinh random randomseed frexp ceil floor rad abs sqrt modf asin min mod fmod log10 atan2 exp sin atan os exit setlocale date getenv difftime remove time clock tmpname rename execute package preload loadlib loaded loaders cpath config path seeall string sub upper len gfind rep find match char dump gmatch reverse byte format gsub lower table setn insert getn foreachi maxn foreach concat sort remove",
      },
      contains: o.concat([
        {
          className: "function",
          beginKeywords: "function",
          end: "\\)",
          contains: [
            t.inherit(t.TITLE_MODE, {
              begin: "([_a-zA-Z]\\w*\\.)*([_a-zA-Z]\\w*:)?[_a-zA-Z]\\w*",
            }),
            {
              className: "params",
              begin: "\\(",
              endsWithParent: !0,
              contains: o,
            },
          ].concat(o),
        },
        t.C_NUMBER_MODE,
        t.APOS_STRING_MODE,
        t.QUOTE_STRING_MODE,
        { className: "string", begin: e, end: n, contains: [r], relevance: 5 },
      ]),
    };
  }
  OA.exports = u5;
});
var _A = ye((GV, DA) => {
  function d5(t) {
    let e = {
        className: "variable",
        variants: [
          {
            begin: "\\$\\(" + t.UNDERSCORE_IDENT_RE + "\\)",
            contains: [t.BACKSLASH_ESCAPE],
          },
          { begin: /\$[@%<?\^\+\*]/ },
        ],
      },
      n = {
        className: "string",
        begin: /"/,
        end: /"/,
        contains: [t.BACKSLASH_ESCAPE, e],
      },
      r = {
        className: "variable",
        begin: /\$\([\w-]+\s/,
        end: /\)/,
        keywords: {
          built_in:
            "subst patsubst strip findstring filter filter-out sort word wordlist firstword lastword dir notdir suffix basename addsuffix addprefix join wildcard realpath abspath error warning shell origin flavor foreach if or and call eval file value",
        },
        contains: [e, n],
      },
      o = { begin: "^" + t.UNDERSCORE_IDENT_RE + "\\s*(?=[:+?]?=)" },
      a = {
        className: "meta",
        begin: /^\.PHONY:/,
        end: /$/,
        keywords: { $pattern: /[\.\w]+/, keyword: ".PHONY" },
      },
      i = { className: "section", begin: /^[^\s]+:/, end: /$/, contains: [e] };
    return {
      name: "Makefile",
      aliases: ["mk", "mak", "make"],
      keywords: {
        $pattern: /[\w-]+/,
        keyword:
          "define endef undefine ifdef ifndef ifeq ifneq else endif include -include sinclude override export unexport private vpath",
      },
      contains: [t.HASH_COMMENT_MODE, e, n, r, o, a, i],
    };
  }
  DA.exports = d5;
});
var FA = ye((XV, BA) => {
  function f5(t) {
    let e = t.regex,
      n = [
        "abs",
        "accept",
        "alarm",
        "and",
        "atan2",
        "bind",
        "binmode",
        "bless",
        "break",
        "caller",
        "chdir",
        "chmod",
        "chomp",
        "chop",
        "chown",
        "chr",
        "chroot",
        "class",
        "close",
        "closedir",
        "connect",
        "continue",
        "cos",
        "crypt",
        "dbmclose",
        "dbmopen",
        "defined",
        "delete",
        "die",
        "do",
        "dump",
        "each",
        "else",
        "elsif",
        "endgrent",
        "endhostent",
        "endnetent",
        "endprotoent",
        "endpwent",
        "endservent",
        "eof",
        "eval",
        "exec",
        "exists",
        "exit",
        "exp",
        "fcntl",
        "field",
        "fileno",
        "flock",
        "for",
        "foreach",
        "fork",
        "format",
        "formline",
        "getc",
        "getgrent",
        "getgrgid",
        "getgrnam",
        "gethostbyaddr",
        "gethostbyname",
        "gethostent",
        "getlogin",
        "getnetbyaddr",
        "getnetbyname",
        "getnetent",
        "getpeername",
        "getpgrp",
        "getpriority",
        "getprotobyname",
        "getprotobynumber",
        "getprotoent",
        "getpwent",
        "getpwnam",
        "getpwuid",
        "getservbyname",
        "getservbyport",
        "getservent",
        "getsockname",
        "getsockopt",
        "given",
        "glob",
        "gmtime",
        "goto",
        "grep",
        "gt",
        "hex",
        "if",
        "index",
        "int",
        "ioctl",
        "join",
        "keys",
        "kill",
        "last",
        "lc",
        "lcfirst",
        "length",
        "link",
        "listen",
        "local",
        "localtime",
        "log",
        "lstat",
        "lt",
        "ma",
        "map",
        "method",
        "mkdir",
        "msgctl",
        "msgget",
        "msgrcv",
        "msgsnd",
        "my",
        "ne",
        "next",
        "no",
        "not",
        "oct",
        "open",
        "opendir",
        "or",
        "ord",
        "our",
        "pack",
        "package",
        "pipe",
        "pop",
        "pos",
        "print",
        "printf",
        "prototype",
        "push",
        "q|0",
        "qq",
        "quotemeta",
        "qw",
        "qx",
        "rand",
        "read",
        "readdir",
        "readline",
        "readlink",
        "readpipe",
        "recv",
        "redo",
        "ref",
        "rename",
        "require",
        "reset",
        "return",
        "reverse",
        "rewinddir",
        "rindex",
        "rmdir",
        "say",
        "scalar",
        "seek",
        "seekdir",
        "select",
        "semctl",
        "semget",
        "semop",
        "send",
        "setgrent",
        "sethostent",
        "setnetent",
        "setpgrp",
        "setpriority",
        "setprotoent",
        "setpwent",
        "setservent",
        "setsockopt",
        "shift",
        "shmctl",
        "shmget",
        "shmread",
        "shmwrite",
        "shutdown",
        "sin",
        "sleep",
        "socket",
        "socketpair",
        "sort",
        "splice",
        "split",
        "sprintf",
        "sqrt",
        "srand",
        "stat",
        "state",
        "study",
        "sub",
        "substr",
        "symlink",
        "syscall",
        "sysopen",
        "sysread",
        "sysseek",
        "system",
        "syswrite",
        "tell",
        "telldir",
        "tie",
        "tied",
        "time",
        "times",
        "tr",
        "truncate",
        "uc",
        "ucfirst",
        "umask",
        "undef",
        "unless",
        "unlink",
        "unpack",
        "unshift",
        "untie",
        "until",
        "use",
        "utime",
        "values",
        "vec",
        "wait",
        "waitpid",
        "wantarray",
        "warn",
        "when",
        "while",
        "write",
        "x|0",
        "xor",
        "y|0",
      ],
      r = /[dualxmsipngr]{0,12}/,
      o = { $pattern: /[\w.]+/, keyword: n.join(" ") },
      a = { className: "subst", begin: "[$@]\\{", end: "\\}", keywords: o },
      i = { begin: /->\{/, end: /\}/ },
      s = { scope: "attr", match: /\s+:\s*\w+(\s*\(.*?\))?/ },
      l = {
        scope: "variable",
        variants: [
          { begin: /\$\d/ },
          {
            begin: e.concat(
              /[$%@](?!")(\^\w\b|#\w+(::\w+)*|\{\w+\}|\w+(::\w*)*)/,
              "(?![A-Za-z])(?![@$%])",
            ),
          },
          { begin: /[$%@](?!")[^\s\w{=]|\$=/, relevance: 0 },
        ],
        contains: [s],
      },
      u = {
        className: "number",
        variants: [
          { match: /0?\.[0-9][0-9_]+\b/ },
          { match: /\bv?(0|[1-9][0-9_]*(\.[0-9_]+)?|[1-9][0-9_]*)\b/ },
          { match: /\b0[0-7][0-7_]*\b/ },
          { match: /\b0x[0-9a-fA-F][0-9a-fA-F_]*\b/ },
          { match: /\b0b[0-1][0-1_]*\b/ },
        ],
        relevance: 0,
      },
      c = [t.BACKSLASH_ESCAPE, a, l],
      d = [/!/, /\//, /\|/, /\?/, /'/, /"/, /#/],
      f = (m, b, g = "\\1") => {
        let v = g === "\\1" ? g : e.concat(g, b);
        return e.concat(
          e.concat("(?:", m, ")"),
          b,
          /(?:\\.|[^\\\/])*?/,
          v,
          /(?:\\.|[^\\\/])*?/,
          g,
          r,
        );
      },
      p = (m, b, g) =>
        e.concat(e.concat("(?:", m, ")"), b, /(?:\\.|[^\\\/])*?/, g, r),
      h = [
        l,
        t.HASH_COMMENT_MODE,
        t.COMMENT(/^=\w/, /=cut/, { endsWithParent: !0 }),
        i,
        {
          className: "string",
          contains: c,
          variants: [
            { begin: "q[qwxr]?\\s*\\(", end: "\\)", relevance: 5 },
            { begin: "q[qwxr]?\\s*\\[", end: "\\]", relevance: 5 },
            { begin: "q[qwxr]?\\s*\\{", end: "\\}", relevance: 5 },
            { begin: "q[qwxr]?\\s*\\|", end: "\\|", relevance: 5 },
            { begin: "q[qwxr]?\\s*<", end: ">", relevance: 5 },
            { begin: "qw\\s+q", end: "q", relevance: 5 },
            { begin: "'", end: "'", contains: [t.BACKSLASH_ESCAPE] },
            { begin: '"', end: '"' },
            { begin: "`", end: "`", contains: [t.BACKSLASH_ESCAPE] },
            { begin: /\{\w+\}/, relevance: 0 },
            { begin: "-?\\w+\\s*=>", relevance: 0 },
          ],
        },
        u,
        {
          begin:
            "(\\/\\/|" +
            t.RE_STARTERS_RE +
            "|\\b(split|return|print|reverse|grep)\\b)\\s*",
          keywords: "split return print reverse grep",
          relevance: 0,
          contains: [
            t.HASH_COMMENT_MODE,
            {
              className: "regexp",
              variants: [
                { begin: f("s|tr|y", e.either(...d, { capture: !0 })) },
                { begin: f("s|tr|y", "\\(", "\\)") },
                { begin: f("s|tr|y", "\\[", "\\]") },
                { begin: f("s|tr|y", "\\{", "\\}") },
              ],
              relevance: 2,
            },
            {
              className: "regexp",
              variants: [
                { begin: /(m|qr)\/\//, relevance: 0 },
                { begin: p("(?:m|qr)?", /\//, /\//) },
                { begin: p("m|qr", e.either(...d, { capture: !0 }), /\1/) },
                { begin: p("m|qr", /\(/, /\)/) },
                { begin: p("m|qr", /\[/, /\]/) },
                { begin: p("m|qr", /\{/, /\}/) },
              ],
            },
          ],
        },
        {
          className: "function",
          beginKeywords: "sub method",
          end: "(\\s*\\(.*?\\))?[;{]",
          excludeEnd: !0,
          relevance: 5,
          contains: [t.TITLE_MODE, s],
        },
        {
          className: "class",
          beginKeywords: "class",
          end: "[;{]",
          excludeEnd: !0,
          relevance: 5,
          contains: [t.TITLE_MODE, s, u],
        },
        { begin: "-\\w\\b", relevance: 0 },
        {
          begin: "^__DATA__$",
          end: "^__END__$",
          subLanguage: "mojolicious",
          contains: [{ begin: "^@@.*", end: "$", className: "comment" }],
        },
      ];
    return (
      (a.contains = h),
      (i.contains = h),
      { name: "Perl", aliases: ["pl", "pm"], keywords: o, contains: h }
    );
  }
  BA.exports = f5;
});
var UA = ye((JV, zA) => {
  function p5(t) {
    let e = {
        className: "built_in",
        begin:
          "\\b(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)\\w+",
      },
      n = /[a-zA-Z@][a-zA-Z0-9_]*/,
      s = {
        "variable.language": ["this", "super"],
        $pattern: n,
        keyword: [
          "while",
          "export",
          "sizeof",
          "typedef",
          "const",
          "struct",
          "for",
          "union",
          "volatile",
          "static",
          "mutable",
          "if",
          "do",
          "return",
          "goto",
          "enum",
          "else",
          "break",
          "extern",
          "asm",
          "case",
          "default",
          "register",
          "explicit",
          "typename",
          "switch",
          "continue",
          "inline",
          "readonly",
          "assign",
          "readwrite",
          "self",
          "@synchronized",
          "id",
          "typeof",
          "nonatomic",
          "IBOutlet",
          "IBAction",
          "strong",
          "weak",
          "copy",
          "in",
          "out",
          "inout",
          "bycopy",
          "byref",
          "oneway",
          "__strong",
          "__weak",
          "__block",
          "__autoreleasing",
          "@private",
          "@protected",
          "@public",
          "@try",
          "@property",
          "@end",
          "@throw",
          "@catch",
          "@finally",
          "@autoreleasepool",
          "@synthesize",
          "@dynamic",
          "@selector",
          "@optional",
          "@required",
          "@encode",
          "@package",
          "@import",
          "@defs",
          "@compatibility_alias",
          "__bridge",
          "__bridge_transfer",
          "__bridge_retained",
          "__bridge_retain",
          "__covariant",
          "__contravariant",
          "__kindof",
          "_Nonnull",
          "_Nullable",
          "_Null_unspecified",
          "__FUNCTION__",
          "__PRETTY_FUNCTION__",
          "__attribute__",
          "getter",
          "setter",
          "retain",
          "unsafe_unretained",
          "nonnull",
          "nullable",
          "null_unspecified",
          "null_resettable",
          "class",
          "instancetype",
          "NS_DESIGNATED_INITIALIZER",
          "NS_UNAVAILABLE",
          "NS_REQUIRES_SUPER",
          "NS_RETURNS_INNER_POINTER",
          "NS_INLINE",
          "NS_AVAILABLE",
          "NS_DEPRECATED",
          "NS_ENUM",
          "NS_OPTIONS",
          "NS_SWIFT_UNAVAILABLE",
          "NS_ASSUME_NONNULL_BEGIN",
          "NS_ASSUME_NONNULL_END",
          "NS_REFINED_FOR_SWIFT",
          "NS_SWIFT_NAME",
          "NS_SWIFT_NOTHROW",
          "NS_DURING",
          "NS_HANDLER",
          "NS_ENDHANDLER",
          "NS_VALUERETURN",
          "NS_VOIDRETURN",
        ],
        literal: ["false", "true", "FALSE", "TRUE", "nil", "YES", "NO", "NULL"],
        built_in: [
          "dispatch_once_t",
          "dispatch_queue_t",
          "dispatch_sync",
          "dispatch_async",
          "dispatch_once",
        ],
        type: [
          "int",
          "float",
          "char",
          "unsigned",
          "signed",
          "short",
          "long",
          "double",
          "wchar_t",
          "unichar",
          "void",
          "bool",
          "BOOL",
          "id|0",
          "_Bool",
        ],
      },
      l = {
        $pattern: n,
        keyword: ["@interface", "@class", "@protocol", "@implementation"],
      };
    return {
      name: "Objective-C",
      aliases: ["mm", "objc", "obj-c", "obj-c++", "objective-c++"],
      keywords: s,
      illegal: "</",
      contains: [
        e,
        t.C_LINE_COMMENT_MODE,
        t.C_BLOCK_COMMENT_MODE,
        t.C_NUMBER_MODE,
        t.QUOTE_STRING_MODE,
        t.APOS_STRING_MODE,
        {
          className: "string",
          variants: [
            {
              begin: '@"',
              end: '"',
              illegal: "\\n",
              contains: [t.BACKSLASH_ESCAPE],
            },
          ],
        },
        {
          className: "meta",
          begin: /#\s*[a-z]+\b/,
          end: /$/,
          keywords: {
            keyword:
              "if else elif endif define undef warning error line pragma ifdef ifndef include",
          },
          contains: [
            { begin: /\\\n/, relevance: 0 },
            t.inherit(t.QUOTE_STRING_MODE, { className: "string" }),
            { className: "string", begin: /<.*?>/, end: /$/, illegal: "\\n" },
            t.C_LINE_COMMENT_MODE,
            t.C_BLOCK_COMMENT_MODE,
          ],
        },
        {
          className: "class",
          begin: "(" + l.keyword.join("|") + ")\\b",
          end: /(\{|$)/,
          excludeEnd: !0,
          keywords: l,
          contains: [t.UNDERSCORE_TITLE_MODE],
        },
        { begin: "\\." + t.UNDERSCORE_IDENT_RE, relevance: 0 },
      ],
    };
  }
  zA.exports = p5;
});
var $A = ye((QV, HA) => {
  function h5(t) {
    let e = t.regex,
      n = /(?![A-Za-z0-9])(?![$])/,
      r = e.concat(/[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/, n),
      o = e.concat(
        /(\\?[A-Z][a-z0-9_\x7f-\xff]+|\\?[A-Z]+(?=[A-Z][a-z0-9_\x7f-\xff])){1,}/,
        n,
      ),
      a = e.concat(/[A-Z]+/, n),
      i = { scope: "variable", match: "\\$+" + r },
      s = {
        scope: "meta",
        variants: [
          { begin: /<\?php/, relevance: 10 },
          { begin: /<\?=/ },
          { begin: /<\?/, relevance: 0.1 },
          { begin: /\?>/ },
        ],
      },
      l = {
        scope: "subst",
        variants: [{ begin: /\$\w+/ }, { begin: /\{\$/, end: /\}/ }],
      },
      u = t.inherit(t.APOS_STRING_MODE, { illegal: null }),
      c = t.inherit(t.QUOTE_STRING_MODE, {
        illegal: null,
        contains: t.QUOTE_STRING_MODE.contains.concat(l),
      }),
      d = {
        begin: /<<<[ \t]*(?:(\w+)|"(\w+)")\n/,
        end: /[ \t]*(\w+)\b/,
        contains: t.QUOTE_STRING_MODE.contains.concat(l),
        "on:begin": (G, fe) => {
          fe.data._beginMatch = G[1] || G[2];
        },
        "on:end": (G, fe) => {
          fe.data._beginMatch !== G[1] && fe.ignoreMatch();
        },
      },
      f = t.END_SAME_AS_BEGIN({
        begin: /<<<[ \t]*'(\w+)'\n/,
        end: /[ \t]*(\w+)\b/,
      }),
      p = `[ 	
]`,
      h = { scope: "string", variants: [c, u, d, f] },
      m = {
        scope: "number",
        variants: [
          { begin: "\\b0[bB][01]+(?:_[01]+)*\\b" },
          { begin: "\\b0[oO][0-7]+(?:_[0-7]+)*\\b" },
          { begin: "\\b0[xX][\\da-fA-F]+(?:_[\\da-fA-F]+)*\\b" },
          {
            begin:
              "(?:\\b\\d+(?:_\\d+)*(\\.(?:\\d+(?:_\\d+)*))?|\\B\\.\\d+)(?:[eE][+-]?\\d+)?",
          },
        ],
        relevance: 0,
      },
      b = ["false", "null", "true"],
      g = [
        "__CLASS__",
        "__DIR__",
        "__FILE__",
        "__FUNCTION__",
        "__COMPILER_HALT_OFFSET__",
        "__LINE__",
        "__METHOD__",
        "__NAMESPACE__",
        "__TRAIT__",
        "die",
        "echo",
        "exit",
        "include",
        "include_once",
        "print",
        "require",
        "require_once",
        "array",
        "abstract",
        "and",
        "as",
        "binary",
        "bool",
        "boolean",
        "break",
        "callable",
        "case",
        "catch",
        "class",
        "clone",
        "const",
        "continue",
        "declare",
        "default",
        "do",
        "double",
        "else",
        "elseif",
        "empty",
        "enddeclare",
        "endfor",
        "endforeach",
        "endif",
        "endswitch",
        "endwhile",
        "enum",
        "eval",
        "extends",
        "final",
        "finally",
        "float",
        "for",
        "foreach",
        "from",
        "global",
        "goto",
        "if",
        "implements",
        "instanceof",
        "insteadof",
        "int",
        "integer",
        "interface",
        "isset",
        "iterable",
        "list",
        "match|0",
        "mixed",
        "new",
        "never",
        "object",
        "or",
        "private",
        "protected",
        "public",
        "readonly",
        "real",
        "return",
        "string",
        "switch",
        "throw",
        "trait",
        "try",
        "unset",
        "use",
        "var",
        "void",
        "while",
        "xor",
        "yield",
      ],
      v = [
        "Error|0",
        "AppendIterator",
        "ArgumentCountError",
        "ArithmeticError",
        "ArrayIterator",
        "ArrayObject",
        "AssertionError",
        "BadFunctionCallException",
        "BadMethodCallException",
        "CachingIterator",
        "CallbackFilterIterator",
        "CompileError",
        "Countable",
        "DirectoryIterator",
        "DivisionByZeroError",
        "DomainException",
        "EmptyIterator",
        "ErrorException",
        "Exception",
        "FilesystemIterator",
        "FilterIterator",
        "GlobIterator",
        "InfiniteIterator",
        "InvalidArgumentException",
        "IteratorIterator",
        "LengthException",
        "LimitIterator",
        "LogicException",
        "MultipleIterator",
        "NoRewindIterator",
        "OutOfBoundsException",
        "OutOfRangeException",
        "OuterIterator",
        "OverflowException",
        "ParentIterator",
        "ParseError",
        "RangeException",
        "RecursiveArrayIterator",
        "RecursiveCachingIterator",
        "RecursiveCallbackFilterIterator",
        "RecursiveDirectoryIterator",
        "RecursiveFilterIterator",
        "RecursiveIterator",
        "RecursiveIteratorIterator",
        "RecursiveRegexIterator",
        "RecursiveTreeIterator",
        "RegexIterator",
        "RuntimeException",
        "SeekableIterator",
        "SplDoublyLinkedList",
        "SplFileInfo",
        "SplFileObject",
        "SplFixedArray",
        "SplHeap",
        "SplMaxHeap",
        "SplMinHeap",
        "SplObjectStorage",
        "SplObserver",
        "SplPriorityQueue",
        "SplQueue",
        "SplStack",
        "SplSubject",
        "SplTempFileObject",
        "TypeError",
        "UnderflowException",
        "UnexpectedValueException",
        "UnhandledMatchError",
        "ArrayAccess",
        "BackedEnum",
        "Closure",
        "Fiber",
        "Generator",
        "Iterator",
        "IteratorAggregate",
        "Serializable",
        "Stringable",
        "Throwable",
        "Traversable",
        "UnitEnum",
        "WeakReference",
        "WeakMap",
        "Directory",
        "__PHP_Incomplete_Class",
        "parent",
        "php_user_filter",
        "self",
        "static",
        "stdClass",
      ],
      S = {
        keyword: g,
        literal: ((G) => {
          let fe = [];
          return (
            G.forEach((O) => {
              (fe.push(O),
                O.toLowerCase() === O
                  ? fe.push(O.toUpperCase())
                  : fe.push(O.toLowerCase()));
            }),
            fe
          );
        })(b),
        built_in: v,
      },
      I = (G) => G.map((fe) => fe.replace(/\|\d+$/, "")),
      M = {
        variants: [
          {
            match: [
              /new/,
              e.concat(p, "+"),
              e.concat("(?!", I(v).join("\\b|"), "\\b)"),
              o,
            ],
            scope: { 1: "keyword", 4: "title.class" },
          },
        ],
      },
      A = e.concat(r, "\\b(?!\\()"),
      R = {
        variants: [
          {
            match: [e.concat(/::/, e.lookahead(/(?!class\b)/)), A],
            scope: { 2: "variable.constant" },
          },
          { match: [/::/, /class/], scope: { 2: "variable.language" } },
          {
            match: [o, e.concat(/::/, e.lookahead(/(?!class\b)/)), A],
            scope: { 1: "title.class", 3: "variable.constant" },
          },
          {
            match: [o, e.concat("::", e.lookahead(/(?!class\b)/))],
            scope: { 1: "title.class" },
          },
          {
            match: [o, /::/, /class/],
            scope: { 1: "title.class", 3: "variable.language" },
          },
        ],
      },
      z = {
        scope: "attr",
        match: e.concat(r, e.lookahead(":"), e.lookahead(/(?!::)/)),
      },
      P = {
        relevance: 0,
        begin: /\(/,
        end: /\)/,
        keywords: S,
        contains: [z, i, R, t.C_BLOCK_COMMENT_MODE, h, m, M],
      },
      Q = {
        relevance: 0,
        match: [
          /\b/,
          e.concat(
            "(?!fn\\b|function\\b|",
            I(g).join("\\b|"),
            "|",
            I(v).join("\\b|"),
            "\\b)",
          ),
          r,
          e.concat(p, "*"),
          e.lookahead(/(?=\()/),
        ],
        scope: { 3: "title.function.invoke" },
        contains: [P],
      };
    P.contains.push(Q);
    let ne = [z, R, t.C_BLOCK_COMMENT_MODE, h, m, M],
      Ee = {
        begin: e.concat(/#\[\s*\\?/, e.either(o, a)),
        beginScope: "meta",
        end: /]/,
        endScope: "meta",
        keywords: { literal: b, keyword: ["new", "array"] },
        contains: [
          {
            begin: /\[/,
            end: /]/,
            keywords: { literal: b, keyword: ["new", "array"] },
            contains: ["self", ...ne],
          },
          ...ne,
          { scope: "meta", variants: [{ match: o }, { match: a }] },
        ],
      };
    return {
      case_insensitive: !1,
      keywords: S,
      contains: [
        Ee,
        t.HASH_COMMENT_MODE,
        t.COMMENT("//", "$"),
        t.COMMENT("/\\*", "\\*/", {
          contains: [{ scope: "doctag", match: "@[A-Za-z]+" }],
        }),
        {
          match: /__halt_compiler\(\);/,
          keywords: "__halt_compiler",
          starts: {
            scope: "comment",
            end: t.MATCH_NOTHING_RE,
            contains: [{ match: /\?>/, scope: "meta", endsParent: !0 }],
          },
        },
        s,
        { scope: "variable.language", match: /\$this\b/ },
        i,
        Q,
        R,
        {
          match: [/const/, /\s/, r],
          scope: { 1: "keyword", 3: "variable.constant" },
        },
        M,
        {
          scope: "function",
          relevance: 0,
          beginKeywords: "fn function",
          end: /[;{]/,
          excludeEnd: !0,
          illegal: "[$%\\[]",
          contains: [
            { beginKeywords: "use" },
            t.UNDERSCORE_TITLE_MODE,
            { begin: "=>", endsParent: !0 },
            {
              scope: "params",
              begin: "\\(",
              end: "\\)",
              excludeBegin: !0,
              excludeEnd: !0,
              keywords: S,
              contains: ["self", Ee, i, R, t.C_BLOCK_COMMENT_MODE, h, m],
            },
          ],
        },
        {
          scope: "class",
          variants: [
            { beginKeywords: "enum", illegal: /[($"]/ },
            { beginKeywords: "class interface trait", illegal: /[:($"]/ },
          ],
          relevance: 0,
          end: /\{/,
          excludeEnd: !0,
          contains: [
            { beginKeywords: "extends implements" },
            t.UNDERSCORE_TITLE_MODE,
          ],
        },
        {
          beginKeywords: "namespace",
          relevance: 0,
          end: ";",
          illegal: /[.']/,
          contains: [
            t.inherit(t.UNDERSCORE_TITLE_MODE, { scope: "title.class" }),
          ],
        },
        {
          beginKeywords: "use",
          relevance: 0,
          end: ";",
          contains: [
            { match: /\b(as|const|function)\b/, scope: "keyword" },
            t.UNDERSCORE_TITLE_MODE,
          ],
        },
        h,
        m,
      ],
    };
  }
  HA.exports = h5;
});
var WA = ye((YV, qA) => {
  function m5(t) {
    return {
      name: "PHP template",
      subLanguage: "xml",
      contains: [
        {
          begin: /<\?(php|=)?/,
          end: /\?>/,
          subLanguage: "php",
          contains: [
            { begin: "/\\*", end: "\\*/", skip: !0 },
            { begin: 'b"', end: '"', skip: !0 },
            { begin: "b'", end: "'", skip: !0 },
            t.inherit(t.APOS_STRING_MODE, {
              illegal: null,
              className: null,
              contains: null,
              skip: !0,
            }),
            t.inherit(t.QUOTE_STRING_MODE, {
              illegal: null,
              className: null,
              contains: null,
              skip: !0,
            }),
          ],
        },
      ],
    };
  }
  qA.exports = m5;
});
var jA = ye((ZV, VA) => {
  function g5(t) {
    return {
      name: "Plain text",
      aliases: ["text", "txt"],
      disableAutodetect: !0,
    };
  }
  VA.exports = g5;
});
var GA = ye((ej, KA) => {
  function y5(t) {
    let e = t.regex,
      n = /[\p{XID_Start}_]\p{XID_Continue}*/u,
      r = [
        "and",
        "as",
        "assert",
        "async",
        "await",
        "break",
        "case",
        "class",
        "continue",
        "def",
        "del",
        "elif",
        "else",
        "except",
        "finally",
        "for",
        "from",
        "global",
        "if",
        "import",
        "in",
        "is",
        "lambda",
        "match",
        "nonlocal|10",
        "not",
        "or",
        "pass",
        "raise",
        "return",
        "try",
        "while",
        "with",
        "yield",
      ],
      s = {
        $pattern: /[A-Za-z]\w+|__\w+__/,
        keyword: r,
        built_in: [
          "__import__",
          "abs",
          "all",
          "any",
          "ascii",
          "bin",
          "bool",
          "breakpoint",
          "bytearray",
          "bytes",
          "callable",
          "chr",
          "classmethod",
          "compile",
          "complex",
          "delattr",
          "dict",
          "dir",
          "divmod",
          "enumerate",
          "eval",
          "exec",
          "filter",
          "float",
          "format",
          "frozenset",
          "getattr",
          "globals",
          "hasattr",
          "hash",
          "help",
          "hex",
          "id",
          "input",
          "int",
          "isinstance",
          "issubclass",
          "iter",
          "len",
          "list",
          "locals",
          "map",
          "max",
          "memoryview",
          "min",
          "next",
          "object",
          "oct",
          "open",
          "ord",
          "pow",
          "print",
          "property",
          "range",
          "repr",
          "reversed",
          "round",
          "set",
          "setattr",
          "slice",
          "sorted",
          "staticmethod",
          "str",
          "sum",
          "super",
          "tuple",
          "type",
          "vars",
          "zip",
        ],
        literal: [
          "__debug__",
          "Ellipsis",
          "False",
          "None",
          "NotImplemented",
          "True",
        ],
        type: [
          "Any",
          "Callable",
          "Coroutine",
          "Dict",
          "List",
          "Literal",
          "Generic",
          "Optional",
          "Sequence",
          "Set",
          "Tuple",
          "Type",
          "Union",
        ],
      },
      l = { className: "meta", begin: /^(>>>|\.\.\.) / },
      u = {
        className: "subst",
        begin: /\{/,
        end: /\}/,
        keywords: s,
        illegal: /#/,
      },
      c = { begin: /\{\{/, relevance: 0 },
      d = {
        className: "string",
        contains: [t.BACKSLASH_ESCAPE],
        variants: [
          {
            begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,
            end: /'''/,
            contains: [t.BACKSLASH_ESCAPE, l],
            relevance: 10,
          },
          {
            begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,
            end: /"""/,
            contains: [t.BACKSLASH_ESCAPE, l],
            relevance: 10,
          },
          {
            begin: /([fF][rR]|[rR][fF]|[fF])'''/,
            end: /'''/,
            contains: [t.BACKSLASH_ESCAPE, l, c, u],
          },
          {
            begin: /([fF][rR]|[rR][fF]|[fF])"""/,
            end: /"""/,
            contains: [t.BACKSLASH_ESCAPE, l, c, u],
          },
          { begin: /([uU]|[rR])'/, end: /'/, relevance: 10 },
          { begin: /([uU]|[rR])"/, end: /"/, relevance: 10 },
          { begin: /([bB]|[bB][rR]|[rR][bB])'/, end: /'/ },
          { begin: /([bB]|[bB][rR]|[rR][bB])"/, end: /"/ },
          {
            begin: /([fF][rR]|[rR][fF]|[fF])'/,
            end: /'/,
            contains: [t.BACKSLASH_ESCAPE, c, u],
          },
          {
            begin: /([fF][rR]|[rR][fF]|[fF])"/,
            end: /"/,
            contains: [t.BACKSLASH_ESCAPE, c, u],
          },
          t.APOS_STRING_MODE,
          t.QUOTE_STRING_MODE,
        ],
      },
      f = "[0-9](_?[0-9])*",
      p = `(\\b(${f}))?\\.(${f})|\\b(${f})\\.`,
      h = `\\b|${r.join("|")}`,
      m = {
        className: "number",
        relevance: 0,
        variants: [
          { begin: `(\\b(${f})|(${p}))[eE][+-]?(${f})[jJ]?(?=${h})` },
          { begin: `(${p})[jJ]?` },
          { begin: `\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${h})` },
          { begin: `\\b0[bB](_?[01])+[lL]?(?=${h})` },
          { begin: `\\b0[oO](_?[0-7])+[lL]?(?=${h})` },
          { begin: `\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${h})` },
          { begin: `\\b(${f})[jJ](?=${h})` },
        ],
      },
      b = {
        className: "comment",
        begin: e.lookahead(/# type:/),
        end: /$/,
        keywords: s,
        contains: [
          { begin: /# type:/ },
          { begin: /#/, end: /\b\B/, endsWithParent: !0 },
        ],
      },
      g = {
        className: "params",
        variants: [
          { className: "", begin: /\(\s*\)/, skip: !0 },
          {
            begin: /\(/,
            end: /\)/,
            excludeBegin: !0,
            excludeEnd: !0,
            keywords: s,
            contains: ["self", l, m, d, t.HASH_COMMENT_MODE],
          },
        ],
      };
    return (
      (u.contains = [d, m, l]),
      {
        name: "Python",
        aliases: ["py", "gyp", "ipython"],
        unicodeRegex: !0,
        keywords: s,
        illegal: /(<\/|\?)|=>/,
        contains: [
          l,
          m,
          { scope: "variable.language", match: /\bself\b/ },
          { beginKeywords: "if", relevance: 0 },
          { match: /\bor\b/, scope: "keyword" },
          d,
          b,
          t.HASH_COMMENT_MODE,
          {
            match: [/\bdef/, /\s+/, n],
            scope: { 1: "keyword", 3: "title.function" },
            contains: [g],
          },
          {
            variants: [
              { match: [/\bclass/, /\s+/, n, /\s*/, /\(\s*/, n, /\s*\)/] },
              { match: [/\bclass/, /\s+/, n] },
            ],
            scope: {
              1: "keyword",
              3: "title.class",
              6: "title.class.inherited",
            },
          },
          {
            className: "meta",
            begin: /^[\t ]*@/,
            end: /(?=#)|$/,
            contains: [m, g, d],
          },
        ],
      }
    );
  }
  KA.exports = y5;
});
var JA = ye((tj, XA) => {
  function b5(t) {
    return {
      aliases: ["pycon"],
      contains: [
        {
          className: "meta.prompt",
          starts: { end: / |$/, starts: { end: "$", subLanguage: "python" } },
          variants: [{ begin: /^>>>(?=[ ]|$)/ }, { begin: /^\.\.\.(?=[ ]|$)/ }],
        },
      ],
    };
  }
  XA.exports = b5;
});
var YA = ye((nj, QA) => {
  function v5(t) {
    let e = t.regex,
      n = /(?:(?:[a-zA-Z]|\.[._a-zA-Z])[._a-zA-Z0-9]*)|\.(?!\d)/,
      r = e.either(
        /0[xX][0-9a-fA-F]+\.[0-9a-fA-F]*[pP][+-]?\d+i?/,
        /0[xX][0-9a-fA-F]+(?:[pP][+-]?\d+)?[Li]?/,
        /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?[Li]?/,
      ),
      o = /[=!<>:]=|\|\||&&|:::?|<-|<<-|->>|->|\|>|[-+*\/?!$&|:<=>@^~]|\*\*/,
      a = e.either(/[()]/, /[{}]/, /\[\[/, /[[\]]/, /\\/, /,/);
    return {
      name: "R",
      keywords: {
        $pattern: n,
        keyword: "function if in break next repeat else for while",
        literal:
          "NULL NA TRUE FALSE Inf NaN NA_integer_|10 NA_real_|10 NA_character_|10 NA_complex_|10",
        built_in:
          "LETTERS letters month.abb month.name pi T F abs acos acosh all any anyNA Arg as.call as.character as.complex as.double as.environment as.integer as.logical as.null.default as.numeric as.raw asin asinh atan atanh attr attributes baseenv browser c call ceiling class Conj cos cosh cospi cummax cummin cumprod cumsum digamma dim dimnames emptyenv exp expression floor forceAndCall gamma gc.time globalenv Im interactive invisible is.array is.atomic is.call is.character is.complex is.double is.environment is.expression is.finite is.function is.infinite is.integer is.language is.list is.logical is.matrix is.na is.name is.nan is.null is.numeric is.object is.pairlist is.raw is.recursive is.single is.symbol lazyLoadDBfetch length lgamma list log max min missing Mod names nargs nzchar oldClass on.exit pos.to.env proc.time prod quote range Re rep retracemem return round seq_along seq_len seq.int sign signif sin sinh sinpi sqrt standardGeneric substitute sum switch tan tanh tanpi tracemem trigamma trunc unclass untracemem UseMethod xtfrm",
      },
      contains: [
        t.COMMENT(/#'/, /$/, {
          contains: [
            {
              scope: "doctag",
              match: /@examples/,
              starts: {
                end: e.lookahead(
                  e.either(/\n^#'\s*(?=@[a-zA-Z]+)/, /\n^(?!#')/),
                ),
                endsParent: !0,
              },
            },
            {
              scope: "doctag",
              begin: "@param",
              end: /$/,
              contains: [
                {
                  scope: "variable",
                  variants: [{ match: n }, { match: /`(?:\\.|[^`\\])+`/ }],
                  endsParent: !0,
                },
              ],
            },
            { scope: "doctag", match: /@[a-zA-Z]+/ },
            { scope: "keyword", match: /\\[a-zA-Z]+/ },
          ],
        }),
        t.HASH_COMMENT_MODE,
        {
          scope: "string",
          contains: [t.BACKSLASH_ESCAPE],
          variants: [
            t.END_SAME_AS_BEGIN({ begin: /[rR]"(-*)\(/, end: /\)(-*)"/ }),
            t.END_SAME_AS_BEGIN({ begin: /[rR]"(-*)\{/, end: /\}(-*)"/ }),
            t.END_SAME_AS_BEGIN({ begin: /[rR]"(-*)\[/, end: /\](-*)"/ }),
            t.END_SAME_AS_BEGIN({ begin: /[rR]'(-*)\(/, end: /\)(-*)'/ }),
            t.END_SAME_AS_BEGIN({ begin: /[rR]'(-*)\{/, end: /\}(-*)'/ }),
            t.END_SAME_AS_BEGIN({ begin: /[rR]'(-*)\[/, end: /\](-*)'/ }),
            { begin: '"', end: '"', relevance: 0 },
            { begin: "'", end: "'", relevance: 0 },
          ],
        },
        {
          relevance: 0,
          variants: [
            { scope: { 1: "operator", 2: "number" }, match: [o, r] },
            { scope: { 1: "operator", 2: "number" }, match: [/%[^%]*%/, r] },
            { scope: { 1: "punctuation", 2: "number" }, match: [a, r] },
            { scope: { 2: "number" }, match: [/[^a-zA-Z0-9._]|^/, r] },
          ],
        },
        { scope: { 3: "operator" }, match: [n, /\s+/, /<-/, /\s+/] },
        {
          scope: "operator",
          relevance: 0,
          variants: [{ match: o }, { match: /%[^%]*%/ }],
        },
        { scope: "punctuation", relevance: 0, match: a },
        { begin: "`", end: "`", contains: [{ begin: /\\./ }] },
      ],
    };
  }
  QA.exports = v5;
});
var eM = ye((rj, ZA) => {
  function x5(t) {
    let e = t.regex,
      n = /(r#)?/,
      r = e.concat(n, t.UNDERSCORE_IDENT_RE),
      o = e.concat(n, t.IDENT_RE),
      a = {
        className: "title.function.invoke",
        relevance: 0,
        begin: e.concat(
          /\b/,
          /(?!let|for|while|if|else|match\b)/,
          o,
          e.lookahead(/\s*\(/),
        ),
      },
      i = "([ui](8|16|32|64|128|size)|f(32|64))?",
      s = [
        "abstract",
        "as",
        "async",
        "await",
        "become",
        "box",
        "break",
        "const",
        "continue",
        "crate",
        "do",
        "dyn",
        "else",
        "enum",
        "extern",
        "false",
        "final",
        "fn",
        "for",
        "if",
        "impl",
        "in",
        "let",
        "loop",
        "macro",
        "match",
        "mod",
        "move",
        "mut",
        "override",
        "priv",
        "pub",
        "ref",
        "return",
        "self",
        "Self",
        "static",
        "struct",
        "super",
        "trait",
        "true",
        "try",
        "type",
        "typeof",
        "union",
        "unsafe",
        "unsized",
        "use",
        "virtual",
        "where",
        "while",
        "yield",
      ],
      l = ["true", "false", "Some", "None", "Ok", "Err"],
      u = [
        "drop ",
        "Copy",
        "Send",
        "Sized",
        "Sync",
        "Drop",
        "Fn",
        "FnMut",
        "FnOnce",
        "ToOwned",
        "Clone",
        "Debug",
        "PartialEq",
        "PartialOrd",
        "Eq",
        "Ord",
        "AsRef",
        "AsMut",
        "Into",
        "From",
        "Default",
        "Iterator",
        "Extend",
        "IntoIterator",
        "DoubleEndedIterator",
        "ExactSizeIterator",
        "SliceConcatExt",
        "ToString",
        "assert!",
        "assert_eq!",
        "bitflags!",
        "bytes!",
        "cfg!",
        "col!",
        "concat!",
        "concat_idents!",
        "debug_assert!",
        "debug_assert_eq!",
        "env!",
        "eprintln!",
        "panic!",
        "file!",
        "format!",
        "format_args!",
        "include_bytes!",
        "include_str!",
        "line!",
        "local_data_key!",
        "module_path!",
        "option_env!",
        "print!",
        "println!",
        "select!",
        "stringify!",
        "try!",
        "unimplemented!",
        "unreachable!",
        "vec!",
        "write!",
        "writeln!",
        "macro_rules!",
        "assert_ne!",
        "debug_assert_ne!",
      ],
      c = [
        "i8",
        "i16",
        "i32",
        "i64",
        "i128",
        "isize",
        "u8",
        "u16",
        "u32",
        "u64",
        "u128",
        "usize",
        "f32",
        "f64",
        "str",
        "char",
        "bool",
        "Box",
        "Option",
        "Result",
        "String",
        "Vec",
      ];
    return {
      name: "Rust",
      aliases: ["rs"],
      keywords: {
        $pattern: t.IDENT_RE + "!?",
        type: c,
        keyword: s,
        literal: l,
        built_in: u,
      },
      illegal: "</",
      contains: [
        t.C_LINE_COMMENT_MODE,
        t.COMMENT("/\\*", "\\*/", { contains: ["self"] }),
        t.inherit(t.QUOTE_STRING_MODE, { begin: /b?"/, illegal: null }),
        { className: "symbol", begin: /'[a-zA-Z_][a-zA-Z0-9_]*(?!')/ },
        {
          scope: "string",
          variants: [
            { begin: /b?r(#*)"(.|\n)*?"\1(?!#)/ },
            {
              begin: /b?'/,
              end: /'/,
              contains: [
                {
                  scope: "char.escape",
                  match: /\\('|\w|x\w{2}|u\w{4}|U\w{8})/,
                },
              ],
            },
          ],
        },
        {
          className: "number",
          variants: [
            { begin: "\\b0b([01_]+)" + i },
            { begin: "\\b0o([0-7_]+)" + i },
            { begin: "\\b0x([A-Fa-f0-9_]+)" + i },
            { begin: "\\b(\\d[\\d_]*(\\.[0-9_]+)?([eE][+-]?[0-9_]+)?)" + i },
          ],
          relevance: 0,
        },
        {
          begin: [/fn/, /\s+/, r],
          className: { 1: "keyword", 3: "title.function" },
        },
        {
          className: "meta",
          begin: "#!?\\[",
          end: "\\]",
          contains: [
            {
              className: "string",
              begin: /"/,
              end: /"/,
              contains: [t.BACKSLASH_ESCAPE],
            },
          ],
        },
        {
          begin: [/let/, /\s+/, /(?:mut\s+)?/, r],
          className: { 1: "keyword", 3: "keyword", 4: "variable" },
        },
        {
          begin: [/for/, /\s+/, r, /\s+/, /in/],
          className: { 1: "keyword", 3: "variable", 5: "keyword" },
        },
        {
          begin: [/type/, /\s+/, r],
          className: { 1: "keyword", 3: "title.class" },
        },
        {
          begin: [/(?:trait|enum|struct|union|impl|for)/, /\s+/, r],
          className: { 1: "keyword", 3: "title.class" },
        },
        {
          begin: t.IDENT_RE + "::",
          keywords: { keyword: "Self", built_in: u, type: c },
        },
        { className: "punctuation", begin: "->" },
        a,
      ],
    };
  }
  ZA.exports = x5;
});
var nM = ye((oj, tM) => {
  var k5 = (t) => ({
      IMPORTANT: { scope: "meta", begin: "!important" },
      BLOCK_COMMENT: t.C_BLOCK_COMMENT_MODE,
      HEXCOLOR: {
        scope: "number",
        begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/,
      },
      FUNCTION_DISPATCH: { className: "built_in", begin: /[\w-]+(?=\()/ },
      ATTRIBUTE_SELECTOR_MODE: {
        scope: "selector-attr",
        begin: /\[/,
        end: /\]/,
        illegal: "$",
        contains: [t.APOS_STRING_MODE, t.QUOTE_STRING_MODE],
      },
      CSS_NUMBER_MODE: {
        scope: "number",
        begin:
          t.NUMBER_RE +
          "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
        relevance: 0,
      },
      CSS_VARIABLE: { className: "attr", begin: /--[A-Za-z_][A-Za-z0-9_-]*/ },
    }),
    S5 = [
      "a",
      "abbr",
      "address",
      "article",
      "aside",
      "audio",
      "b",
      "blockquote",
      "body",
      "button",
      "canvas",
      "caption",
      "cite",
      "code",
      "dd",
      "del",
      "details",
      "dfn",
      "div",
      "dl",
      "dt",
      "em",
      "fieldset",
      "figcaption",
      "figure",
      "footer",
      "form",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "header",
      "hgroup",
      "html",
      "i",
      "iframe",
      "img",
      "input",
      "ins",
      "kbd",
      "label",
      "legend",
      "li",
      "main",
      "mark",
      "menu",
      "nav",
      "object",
      "ol",
      "optgroup",
      "option",
      "p",
      "picture",
      "q",
      "quote",
      "samp",
      "section",
      "select",
      "source",
      "span",
      "strong",
      "summary",
      "sup",
      "table",
      "tbody",
      "td",
      "textarea",
      "tfoot",
      "th",
      "thead",
      "time",
      "tr",
      "ul",
      "var",
      "video",
    ],
    w5 = [
      "defs",
      "g",
      "marker",
      "mask",
      "pattern",
      "svg",
      "switch",
      "symbol",
      "feBlend",
      "feColorMatrix",
      "feComponentTransfer",
      "feComposite",
      "feConvolveMatrix",
      "feDiffuseLighting",
      "feDisplacementMap",
      "feFlood",
      "feGaussianBlur",
      "feImage",
      "feMerge",
      "feMorphology",
      "feOffset",
      "feSpecularLighting",
      "feTile",
      "feTurbulence",
      "linearGradient",
      "radialGradient",
      "stop",
      "circle",
      "ellipse",
      "image",
      "line",
      "path",
      "polygon",
      "polyline",
      "rect",
      "text",
      "use",
      "textPath",
      "tspan",
      "foreignObject",
      "clipPath",
    ],
    C5 = [...S5, ...w5],
    I5 = [
      "any-hover",
      "any-pointer",
      "aspect-ratio",
      "color",
      "color-gamut",
      "color-index",
      "device-aspect-ratio",
      "device-height",
      "device-width",
      "display-mode",
      "forced-colors",
      "grid",
      "height",
      "hover",
      "inverted-colors",
      "monochrome",
      "orientation",
      "overflow-block",
      "overflow-inline",
      "pointer",
      "prefers-color-scheme",
      "prefers-contrast",
      "prefers-reduced-motion",
      "prefers-reduced-transparency",
      "resolution",
      "scan",
      "scripting",
      "update",
      "width",
      "min-width",
      "max-width",
      "min-height",
      "max-height",
    ]
      .sort()
      .reverse(),
    E5 = [
      "active",
      "any-link",
      "blank",
      "checked",
      "current",
      "default",
      "defined",
      "dir",
      "disabled",
      "drop",
      "empty",
      "enabled",
      "first",
      "first-child",
      "first-of-type",
      "fullscreen",
      "future",
      "focus",
      "focus-visible",
      "focus-within",
      "has",
      "host",
      "host-context",
      "hover",
      "indeterminate",
      "in-range",
      "invalid",
      "is",
      "lang",
      "last-child",
      "last-of-type",
      "left",
      "link",
      "local-link",
      "not",
      "nth-child",
      "nth-col",
      "nth-last-child",
      "nth-last-col",
      "nth-last-of-type",
      "nth-of-type",
      "only-child",
      "only-of-type",
      "optional",
      "out-of-range",
      "past",
      "placeholder-shown",
      "read-only",
      "read-write",
      "required",
      "right",
      "root",
      "scope",
      "target",
      "target-within",
      "user-invalid",
      "valid",
      "visited",
      "where",
    ]
      .sort()
      .reverse(),
    L5 = [
      "after",
      "backdrop",
      "before",
      "cue",
      "cue-region",
      "first-letter",
      "first-line",
      "grammar-error",
      "marker",
      "part",
      "placeholder",
      "selection",
      "slotted",
      "spelling-error",
    ]
      .sort()
      .reverse(),
    T5 = [
      "accent-color",
      "align-content",
      "align-items",
      "align-self",
      "alignment-baseline",
      "all",
      "anchor-name",
      "animation",
      "animation-composition",
      "animation-delay",
      "animation-direction",
      "animation-duration",
      "animation-fill-mode",
      "animation-iteration-count",
      "animation-name",
      "animation-play-state",
      "animation-range",
      "animation-range-end",
      "animation-range-start",
      "animation-timeline",
      "animation-timing-function",
      "appearance",
      "aspect-ratio",
      "backdrop-filter",
      "backface-visibility",
      "background",
      "background-attachment",
      "background-blend-mode",
      "background-clip",
      "background-color",
      "background-image",
      "background-origin",
      "background-position",
      "background-position-x",
      "background-position-y",
      "background-repeat",
      "background-size",
      "baseline-shift",
      "block-size",
      "border",
      "border-block",
      "border-block-color",
      "border-block-end",
      "border-block-end-color",
      "border-block-end-style",
      "border-block-end-width",
      "border-block-start",
      "border-block-start-color",
      "border-block-start-style",
      "border-block-start-width",
      "border-block-style",
      "border-block-width",
      "border-bottom",
      "border-bottom-color",
      "border-bottom-left-radius",
      "border-bottom-right-radius",
      "border-bottom-style",
      "border-bottom-width",
      "border-collapse",
      "border-color",
      "border-end-end-radius",
      "border-end-start-radius",
      "border-image",
      "border-image-outset",
      "border-image-repeat",
      "border-image-slice",
      "border-image-source",
      "border-image-width",
      "border-inline",
      "border-inline-color",
      "border-inline-end",
      "border-inline-end-color",
      "border-inline-end-style",
      "border-inline-end-width",
      "border-inline-start",
      "border-inline-start-color",
      "border-inline-start-style",
      "border-inline-start-width",
      "border-inline-style",
      "border-inline-width",
      "border-left",
      "border-left-color",
      "border-left-style",
      "border-left-width",
      "border-radius",
      "border-right",
      "border-right-color",
      "border-right-style",
      "border-right-width",
      "border-spacing",
      "border-start-end-radius",
      "border-start-start-radius",
      "border-style",
      "border-top",
      "border-top-color",
      "border-top-left-radius",
      "border-top-right-radius",
      "border-top-style",
      "border-top-width",
      "border-width",
      "bottom",
      "box-align",
      "box-decoration-break",
      "box-direction",
      "box-flex",
      "box-flex-group",
      "box-lines",
      "box-ordinal-group",
      "box-orient",
      "box-pack",
      "box-shadow",
      "box-sizing",
      "break-after",
      "break-before",
      "break-inside",
      "caption-side",
      "caret-color",
      "clear",
      "clip",
      "clip-path",
      "clip-rule",
      "color",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "color-scheme",
      "column-count",
      "column-fill",
      "column-gap",
      "column-rule",
      "column-rule-color",
      "column-rule-style",
      "column-rule-width",
      "column-span",
      "column-width",
      "columns",
      "contain",
      "contain-intrinsic-block-size",
      "contain-intrinsic-height",
      "contain-intrinsic-inline-size",
      "contain-intrinsic-size",
      "contain-intrinsic-width",
      "container",
      "container-name",
      "container-type",
      "content",
      "content-visibility",
      "counter-increment",
      "counter-reset",
      "counter-set",
      "cue",
      "cue-after",
      "cue-before",
      "cursor",
      "cx",
      "cy",
      "direction",
      "display",
      "dominant-baseline",
      "empty-cells",
      "enable-background",
      "field-sizing",
      "fill",
      "fill-opacity",
      "fill-rule",
      "filter",
      "flex",
      "flex-basis",
      "flex-direction",
      "flex-flow",
      "flex-grow",
      "flex-shrink",
      "flex-wrap",
      "float",
      "flood-color",
      "flood-opacity",
      "flow",
      "font",
      "font-display",
      "font-family",
      "font-feature-settings",
      "font-kerning",
      "font-language-override",
      "font-optical-sizing",
      "font-palette",
      "font-size",
      "font-size-adjust",
      "font-smooth",
      "font-smoothing",
      "font-stretch",
      "font-style",
      "font-synthesis",
      "font-synthesis-position",
      "font-synthesis-small-caps",
      "font-synthesis-style",
      "font-synthesis-weight",
      "font-variant",
      "font-variant-alternates",
      "font-variant-caps",
      "font-variant-east-asian",
      "font-variant-emoji",
      "font-variant-ligatures",
      "font-variant-numeric",
      "font-variant-position",
      "font-variation-settings",
      "font-weight",
      "forced-color-adjust",
      "gap",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "grid",
      "grid-area",
      "grid-auto-columns",
      "grid-auto-flow",
      "grid-auto-rows",
      "grid-column",
      "grid-column-end",
      "grid-column-start",
      "grid-gap",
      "grid-row",
      "grid-row-end",
      "grid-row-start",
      "grid-template",
      "grid-template-areas",
      "grid-template-columns",
      "grid-template-rows",
      "hanging-punctuation",
      "height",
      "hyphenate-character",
      "hyphenate-limit-chars",
      "hyphens",
      "icon",
      "image-orientation",
      "image-rendering",
      "image-resolution",
      "ime-mode",
      "initial-letter",
      "initial-letter-align",
      "inline-size",
      "inset",
      "inset-area",
      "inset-block",
      "inset-block-end",
      "inset-block-start",
      "inset-inline",
      "inset-inline-end",
      "inset-inline-start",
      "isolation",
      "justify-content",
      "justify-items",
      "justify-self",
      "kerning",
      "left",
      "letter-spacing",
      "lighting-color",
      "line-break",
      "line-height",
      "line-height-step",
      "list-style",
      "list-style-image",
      "list-style-position",
      "list-style-type",
      "margin",
      "margin-block",
      "margin-block-end",
      "margin-block-start",
      "margin-bottom",
      "margin-inline",
      "margin-inline-end",
      "margin-inline-start",
      "margin-left",
      "margin-right",
      "margin-top",
      "margin-trim",
      "marker",
      "marker-end",
      "marker-mid",
      "marker-start",
      "marks",
      "mask",
      "mask-border",
      "mask-border-mode",
      "mask-border-outset",
      "mask-border-repeat",
      "mask-border-slice",
      "mask-border-source",
      "mask-border-width",
      "mask-clip",
      "mask-composite",
      "mask-image",
      "mask-mode",
      "mask-origin",
      "mask-position",
      "mask-repeat",
      "mask-size",
      "mask-type",
      "masonry-auto-flow",
      "math-depth",
      "math-shift",
      "math-style",
      "max-block-size",
      "max-height",
      "max-inline-size",
      "max-width",
      "min-block-size",
      "min-height",
      "min-inline-size",
      "min-width",
      "mix-blend-mode",
      "nav-down",
      "nav-index",
      "nav-left",
      "nav-right",
      "nav-up",
      "none",
      "normal",
      "object-fit",
      "object-position",
      "offset",
      "offset-anchor",
      "offset-distance",
      "offset-path",
      "offset-position",
      "offset-rotate",
      "opacity",
      "order",
      "orphans",
      "outline",
      "outline-color",
      "outline-offset",
      "outline-style",
      "outline-width",
      "overflow",
      "overflow-anchor",
      "overflow-block",
      "overflow-clip-margin",
      "overflow-inline",
      "overflow-wrap",
      "overflow-x",
      "overflow-y",
      "overlay",
      "overscroll-behavior",
      "overscroll-behavior-block",
      "overscroll-behavior-inline",
      "overscroll-behavior-x",
      "overscroll-behavior-y",
      "padding",
      "padding-block",
      "padding-block-end",
      "padding-block-start",
      "padding-bottom",
      "padding-inline",
      "padding-inline-end",
      "padding-inline-start",
      "padding-left",
      "padding-right",
      "padding-top",
      "page",
      "page-break-after",
      "page-break-before",
      "page-break-inside",
      "paint-order",
      "pause",
      "pause-after",
      "pause-before",
      "perspective",
      "perspective-origin",
      "place-content",
      "place-items",
      "place-self",
      "pointer-events",
      "position",
      "position-anchor",
      "position-visibility",
      "print-color-adjust",
      "quotes",
      "r",
      "resize",
      "rest",
      "rest-after",
      "rest-before",
      "right",
      "rotate",
      "row-gap",
      "ruby-align",
      "ruby-position",
      "scale",
      "scroll-behavior",
      "scroll-margin",
      "scroll-margin-block",
      "scroll-margin-block-end",
      "scroll-margin-block-start",
      "scroll-margin-bottom",
      "scroll-margin-inline",
      "scroll-margin-inline-end",
      "scroll-margin-inline-start",
      "scroll-margin-left",
      "scroll-margin-right",
      "scroll-margin-top",
      "scroll-padding",
      "scroll-padding-block",
      "scroll-padding-block-end",
      "scroll-padding-block-start",
      "scroll-padding-bottom",
      "scroll-padding-inline",
      "scroll-padding-inline-end",
      "scroll-padding-inline-start",
      "scroll-padding-left",
      "scroll-padding-right",
      "scroll-padding-top",
      "scroll-snap-align",
      "scroll-snap-stop",
      "scroll-snap-type",
      "scroll-timeline",
      "scroll-timeline-axis",
      "scroll-timeline-name",
      "scrollbar-color",
      "scrollbar-gutter",
      "scrollbar-width",
      "shape-image-threshold",
      "shape-margin",
      "shape-outside",
      "shape-rendering",
      "speak",
      "speak-as",
      "src",
      "stop-color",
      "stop-opacity",
      "stroke",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "tab-size",
      "table-layout",
      "text-align",
      "text-align-all",
      "text-align-last",
      "text-anchor",
      "text-combine-upright",
      "text-decoration",
      "text-decoration-color",
      "text-decoration-line",
      "text-decoration-skip",
      "text-decoration-skip-ink",
      "text-decoration-style",
      "text-decoration-thickness",
      "text-emphasis",
      "text-emphasis-color",
      "text-emphasis-position",
      "text-emphasis-style",
      "text-indent",
      "text-justify",
      "text-orientation",
      "text-overflow",
      "text-rendering",
      "text-shadow",
      "text-size-adjust",
      "text-transform",
      "text-underline-offset",
      "text-underline-position",
      "text-wrap",
      "text-wrap-mode",
      "text-wrap-style",
      "timeline-scope",
      "top",
      "touch-action",
      "transform",
      "transform-box",
      "transform-origin",
      "transform-style",
      "transition",
      "transition-behavior",
      "transition-delay",
      "transition-duration",
      "transition-property",
      "transition-timing-function",
      "translate",
      "unicode-bidi",
      "user-modify",
      "user-select",
      "vector-effect",
      "vertical-align",
      "view-timeline",
      "view-timeline-axis",
      "view-timeline-inset",
      "view-timeline-name",
      "view-transition-name",
      "visibility",
      "voice-balance",
      "voice-duration",
      "voice-family",
      "voice-pitch",
      "voice-range",
      "voice-rate",
      "voice-stress",
      "voice-volume",
      "white-space",
      "white-space-collapse",
      "widows",
      "width",
      "will-change",
      "word-break",
      "word-spacing",
      "word-wrap",
      "writing-mode",
      "x",
      "y",
      "z-index",
      "zoom",
    ]
      .sort()
      .reverse();
  function A5(t) {
    let e = k5(t),
      n = L5,
      r = E5,
      o = "@[a-z-]+",
      a = "and or not only",
      s = {
        className: "variable",
        begin: "(\\$" + "[a-zA-Z-][a-zA-Z0-9_-]*" + ")\\b",
        relevance: 0,
      };
    return {
      name: "SCSS",
      case_insensitive: !0,
      illegal: "[=/|']",
      contains: [
        t.C_LINE_COMMENT_MODE,
        t.C_BLOCK_COMMENT_MODE,
        e.CSS_NUMBER_MODE,
        { className: "selector-id", begin: "#[A-Za-z0-9_-]+", relevance: 0 },
        {
          className: "selector-class",
          begin: "\\.[A-Za-z0-9_-]+",
          relevance: 0,
        },
        e.ATTRIBUTE_SELECTOR_MODE,
        {
          className: "selector-tag",
          begin: "\\b(" + C5.join("|") + ")\\b",
          relevance: 0,
        },
        { className: "selector-pseudo", begin: ":(" + r.join("|") + ")" },
        { className: "selector-pseudo", begin: ":(:)?(" + n.join("|") + ")" },
        s,
        { begin: /\(/, end: /\)/, contains: [e.CSS_NUMBER_MODE] },
        e.CSS_VARIABLE,
        { className: "attribute", begin: "\\b(" + T5.join("|") + ")\\b" },
        {
          begin:
            "\\b(whitespace|wait|w-resize|visible|vertical-text|vertical-ideographic|uppercase|upper-roman|upper-alpha|underline|transparent|top|thin|thick|text|text-top|text-bottom|tb-rl|table-header-group|table-footer-group|sw-resize|super|strict|static|square|solid|small-caps|separate|se-resize|scroll|s-resize|rtl|row-resize|ridge|right|repeat|repeat-y|repeat-x|relative|progress|pointer|overline|outside|outset|oblique|nowrap|not-allowed|normal|none|nw-resize|no-repeat|no-drop|newspaper|ne-resize|n-resize|move|middle|medium|ltr|lr-tb|lowercase|lower-roman|lower-alpha|loose|list-item|line|line-through|line-edge|lighter|left|keep-all|justify|italic|inter-word|inter-ideograph|inside|inset|inline|inline-block|inherit|inactive|ideograph-space|ideograph-parenthesis|ideograph-numeric|ideograph-alpha|horizontal|hidden|help|hand|groove|fixed|ellipsis|e-resize|double|dotted|distribute|distribute-space|distribute-letter|distribute-all-lines|disc|disabled|default|decimal|dashed|crosshair|collapse|col-resize|circle|char|center|capitalize|break-word|break-all|bottom|both|bolder|bold|block|bidi-override|below|baseline|auto|always|all-scroll|absolute|table|table-cell)\\b",
        },
        {
          begin: /:/,
          end: /[;}{]/,
          relevance: 0,
          contains: [
            e.BLOCK_COMMENT,
            s,
            e.HEXCOLOR,
            e.CSS_NUMBER_MODE,
            t.QUOTE_STRING_MODE,
            t.APOS_STRING_MODE,
            e.IMPORTANT,
            e.FUNCTION_DISPATCH,
          ],
        },
        {
          begin: "@(page|font-face)",
          keywords: { $pattern: o, keyword: "@page @font-face" },
        },
        {
          begin: "@",
          end: "[{;]",
          returnBegin: !0,
          keywords: {
            $pattern: /[a-z-]+/,
            keyword: a,
            attribute: I5.join(" "),
          },
          contains: [
            { begin: o, className: "keyword" },
            { begin: /[a-z-]+(?=:)/, className: "attribute" },
            s,
            t.QUOTE_STRING_MODE,
            t.APOS_STRING_MODE,
            e.HEXCOLOR,
            e.CSS_NUMBER_MODE,
          ],
        },
        e.FUNCTION_DISPATCH,
      ],
    };
  }
  tM.exports = A5;
});
var oM = ye((aj, rM) => {
  function M5(t) {
    return {
      name: "Shell Session",
      aliases: ["console", "shellsession"],
      contains: [
        {
          className: "meta.prompt",
          begin: /^\s{0,3}[/~\w\d[\]()@-]*[>%$#][ ]?/,
          starts: { end: /[^\\](?=\s*$)/, subLanguage: "bash" },
        },
      ],
    };
  }
  rM.exports = M5;
});
var iM = ye((ij, aM) => {
  function N5(t) {
    let e = t.regex,
      n = t.COMMENT("--", "$"),
      r = {
        scope: "string",
        variants: [{ begin: /'/, end: /'/, contains: [{ match: /''/ }] }],
      },
      o = { begin: /"/, end: /"/, contains: [{ match: /""/ }] },
      a = ["true", "false", "unknown"],
      i = [
        "double precision",
        "large object",
        "with timezone",
        "without timezone",
      ],
      s = [
        "bigint",
        "binary",
        "blob",
        "boolean",
        "char",
        "character",
        "clob",
        "date",
        "dec",
        "decfloat",
        "decimal",
        "float",
        "int",
        "integer",
        "interval",
        "nchar",
        "nclob",
        "national",
        "numeric",
        "real",
        "row",
        "smallint",
        "time",
        "timestamp",
        "varchar",
        "varying",
        "varbinary",
      ],
      l = ["add", "asc", "collation", "desc", "final", "first", "last", "view"],
      u = [
        "abs",
        "acos",
        "all",
        "allocate",
        "alter",
        "and",
        "any",
        "are",
        "array",
        "array_agg",
        "array_max_cardinality",
        "as",
        "asensitive",
        "asin",
        "asymmetric",
        "at",
        "atan",
        "atomic",
        "authorization",
        "avg",
        "begin",
        "begin_frame",
        "begin_partition",
        "between",
        "bigint",
        "binary",
        "blob",
        "boolean",
        "both",
        "by",
        "call",
        "called",
        "cardinality",
        "cascaded",
        "case",
        "cast",
        "ceil",
        "ceiling",
        "char",
        "char_length",
        "character",
        "character_length",
        "check",
        "classifier",
        "clob",
        "close",
        "coalesce",
        "collate",
        "collect",
        "column",
        "commit",
        "condition",
        "connect",
        "constraint",
        "contains",
        "convert",
        "copy",
        "corr",
        "corresponding",
        "cos",
        "cosh",
        "count",
        "covar_pop",
        "covar_samp",
        "create",
        "cross",
        "cube",
        "cume_dist",
        "current",
        "current_catalog",
        "current_date",
        "current_default_transform_group",
        "current_path",
        "current_role",
        "current_row",
        "current_schema",
        "current_time",
        "current_timestamp",
        "current_path",
        "current_role",
        "current_transform_group_for_type",
        "current_user",
        "cursor",
        "cycle",
        "date",
        "day",
        "deallocate",
        "dec",
        "decimal",
        "decfloat",
        "declare",
        "default",
        "define",
        "delete",
        "dense_rank",
        "deref",
        "describe",
        "deterministic",
        "disconnect",
        "distinct",
        "double",
        "drop",
        "dynamic",
        "each",
        "element",
        "else",
        "empty",
        "end",
        "end_frame",
        "end_partition",
        "end-exec",
        "equals",
        "escape",
        "every",
        "except",
        "exec",
        "execute",
        "exists",
        "exp",
        "external",
        "extract",
        "false",
        "fetch",
        "filter",
        "first_value",
        "float",
        "floor",
        "for",
        "foreign",
        "frame_row",
        "free",
        "from",
        "full",
        "function",
        "fusion",
        "get",
        "global",
        "grant",
        "group",
        "grouping",
        "groups",
        "having",
        "hold",
        "hour",
        "identity",
        "in",
        "indicator",
        "initial",
        "inner",
        "inout",
        "insensitive",
        "insert",
        "int",
        "integer",
        "intersect",
        "intersection",
        "interval",
        "into",
        "is",
        "join",
        "json_array",
        "json_arrayagg",
        "json_exists",
        "json_object",
        "json_objectagg",
        "json_query",
        "json_table",
        "json_table_primitive",
        "json_value",
        "lag",
        "language",
        "large",
        "last_value",
        "lateral",
        "lead",
        "leading",
        "left",
        "like",
        "like_regex",
        "listagg",
        "ln",
        "local",
        "localtime",
        "localtimestamp",
        "log",
        "log10",
        "lower",
        "match",
        "match_number",
        "match_recognize",
        "matches",
        "max",
        "member",
        "merge",
        "method",
        "min",
        "minute",
        "mod",
        "modifies",
        "module",
        "month",
        "multiset",
        "national",
        "natural",
        "nchar",
        "nclob",
        "new",
        "no",
        "none",
        "normalize",
        "not",
        "nth_value",
        "ntile",
        "null",
        "nullif",
        "numeric",
        "octet_length",
        "occurrences_regex",
        "of",
        "offset",
        "old",
        "omit",
        "on",
        "one",
        "only",
        "open",
        "or",
        "order",
        "out",
        "outer",
        "over",
        "overlaps",
        "overlay",
        "parameter",
        "partition",
        "pattern",
        "per",
        "percent",
        "percent_rank",
        "percentile_cont",
        "percentile_disc",
        "period",
        "portion",
        "position",
        "position_regex",
        "power",
        "precedes",
        "precision",
        "prepare",
        "primary",
        "procedure",
        "ptf",
        "range",
        "rank",
        "reads",
        "real",
        "recursive",
        "ref",
        "references",
        "referencing",
        "regr_avgx",
        "regr_avgy",
        "regr_count",
        "regr_intercept",
        "regr_r2",
        "regr_slope",
        "regr_sxx",
        "regr_sxy",
        "regr_syy",
        "release",
        "result",
        "return",
        "returns",
        "revoke",
        "right",
        "rollback",
        "rollup",
        "row",
        "row_number",
        "rows",
        "running",
        "savepoint",
        "scope",
        "scroll",
        "search",
        "second",
        "seek",
        "select",
        "sensitive",
        "session_user",
        "set",
        "show",
        "similar",
        "sin",
        "sinh",
        "skip",
        "smallint",
        "some",
        "specific",
        "specifictype",
        "sql",
        "sqlexception",
        "sqlstate",
        "sqlwarning",
        "sqrt",
        "start",
        "static",
        "stddev_pop",
        "stddev_samp",
        "submultiset",
        "subset",
        "substring",
        "substring_regex",
        "succeeds",
        "sum",
        "symmetric",
        "system",
        "system_time",
        "system_user",
        "table",
        "tablesample",
        "tan",
        "tanh",
        "then",
        "time",
        "timestamp",
        "timezone_hour",
        "timezone_minute",
        "to",
        "trailing",
        "translate",
        "translate_regex",
        "translation",
        "treat",
        "trigger",
        "trim",
        "trim_array",
        "true",
        "truncate",
        "uescape",
        "union",
        "unique",
        "unknown",
        "unnest",
        "update",
        "upper",
        "user",
        "using",
        "value",
        "values",
        "value_of",
        "var_pop",
        "var_samp",
        "varbinary",
        "varchar",
        "varying",
        "versioning",
        "when",
        "whenever",
        "where",
        "width_bucket",
        "window",
        "with",
        "within",
        "without",
        "year",
      ],
      c = [
        "abs",
        "acos",
        "array_agg",
        "asin",
        "atan",
        "avg",
        "cast",
        "ceil",
        "ceiling",
        "coalesce",
        "corr",
        "cos",
        "cosh",
        "count",
        "covar_pop",
        "covar_samp",
        "cume_dist",
        "dense_rank",
        "deref",
        "element",
        "exp",
        "extract",
        "first_value",
        "floor",
        "json_array",
        "json_arrayagg",
        "json_exists",
        "json_object",
        "json_objectagg",
        "json_query",
        "json_table",
        "json_table_primitive",
        "json_value",
        "lag",
        "last_value",
        "lead",
        "listagg",
        "ln",
        "log",
        "log10",
        "lower",
        "max",
        "min",
        "mod",
        "nth_value",
        "ntile",
        "nullif",
        "percent_rank",
        "percentile_cont",
        "percentile_disc",
        "position",
        "position_regex",
        "power",
        "rank",
        "regr_avgx",
        "regr_avgy",
        "regr_count",
        "regr_intercept",
        "regr_r2",
        "regr_slope",
        "regr_sxx",
        "regr_sxy",
        "regr_syy",
        "row_number",
        "sin",
        "sinh",
        "sqrt",
        "stddev_pop",
        "stddev_samp",
        "substring",
        "substring_regex",
        "sum",
        "tan",
        "tanh",
        "translate",
        "translate_regex",
        "treat",
        "trim",
        "trim_array",
        "unnest",
        "upper",
        "value_of",
        "var_pop",
        "var_samp",
        "width_bucket",
      ],
      d = [
        "current_catalog",
        "current_date",
        "current_default_transform_group",
        "current_path",
        "current_role",
        "current_schema",
        "current_transform_group_for_type",
        "current_user",
        "session_user",
        "system_time",
        "system_user",
        "current_time",
        "localtime",
        "current_timestamp",
        "localtimestamp",
      ],
      f = [
        "create table",
        "insert into",
        "primary key",
        "foreign key",
        "not null",
        "alter table",
        "add constraint",
        "grouping sets",
        "on overflow",
        "character set",
        "respect nulls",
        "ignore nulls",
        "nulls first",
        "nulls last",
        "depth first",
        "breadth first",
      ],
      p = c,
      h = [...u, ...l].filter((I) => !c.includes(I)),
      m = { scope: "variable", match: /@[a-z0-9][a-z0-9_]*/ },
      b = {
        scope: "operator",
        match: /[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?/,
        relevance: 0,
      },
      g = {
        match: e.concat(/\b/, e.either(...p), /\s*\(/),
        relevance: 0,
        keywords: { built_in: p },
      };
    function v(I) {
      return e.concat(
        /\b/,
        e.either(...I.map((M) => M.replace(/\s+/, "\\s+"))),
        /\b/,
      );
    }
    let x = { scope: "keyword", match: v(f), relevance: 0 };
    function S(I, { exceptions: M, when: A } = {}) {
      let R = A;
      return (
        (M = M || []),
        I.map((z) =>
          z.match(/\|\d+$/) || M.includes(z) ? z : R(z) ? `${z}|0` : z,
        )
      );
    }
    return {
      name: "SQL",
      case_insensitive: !0,
      illegal: /[{}]|<\//,
      keywords: {
        $pattern: /\b[\w\.]+/,
        keyword: S(h, { when: (I) => I.length < 3 }),
        literal: a,
        type: s,
        built_in: d,
      },
      contains: [
        { scope: "type", match: v(i) },
        x,
        g,
        m,
        r,
        o,
        t.C_NUMBER_MODE,
        t.C_BLOCK_COMMENT_MODE,
        n,
        b,
      ],
    };
  }
  aM.exports = N5;
});
var mM = ye((sj, hM) => {
  function uM(t) {
    return t ? (typeof t == "string" ? t : t.source) : null;
  }
  function ad(t) {
    return Ke("(?=", t, ")");
  }
  function Ke(...t) {
    return t.map((n) => uM(n)).join("");
  }
  function R5(t) {
    let e = t[t.length - 1];
    return typeof e == "object" && e.constructor === Object
      ? (t.splice(t.length - 1, 1), e)
      : {};
  }
  function Nn(...t) {
    return (
      "(" + (R5(t).capture ? "" : "?:") + t.map((r) => uM(r)).join("|") + ")"
    );
  }
  var y0 = (t) => Ke(/\b/, t, /\w$/.test(t) ? /\b/ : /\B/),
    O5 = ["Protocol", "Type"].map(y0),
    sM = ["init", "self"].map(y0),
    P5 = ["Any", "Self"],
    m0 = [
      "actor",
      "any",
      "associatedtype",
      "async",
      "await",
      /as\?/,
      /as!/,
      "as",
      "borrowing",
      "break",
      "case",
      "catch",
      "class",
      "consume",
      "consuming",
      "continue",
      "convenience",
      "copy",
      "default",
      "defer",
      "deinit",
      "didSet",
      "distributed",
      "do",
      "dynamic",
      "each",
      "else",
      "enum",
      "extension",
      "fallthrough",
      /fileprivate\(set\)/,
      "fileprivate",
      "final",
      "for",
      "func",
      "get",
      "guard",
      "if",
      "import",
      "indirect",
      "infix",
      /init\?/,
      /init!/,
      "inout",
      /internal\(set\)/,
      "internal",
      "in",
      "is",
      "isolated",
      "nonisolated",
      "lazy",
      "let",
      "macro",
      "mutating",
      "nonmutating",
      /open\(set\)/,
      "open",
      "operator",
      "optional",
      "override",
      "package",
      "postfix",
      "precedencegroup",
      "prefix",
      /private\(set\)/,
      "private",
      "protocol",
      /public\(set\)/,
      "public",
      "repeat",
      "required",
      "rethrows",
      "return",
      "set",
      "some",
      "static",
      "struct",
      "subscript",
      "super",
      "switch",
      "throws",
      "throw",
      /try\?/,
      /try!/,
      "try",
      "typealias",
      /unowned\(safe\)/,
      /unowned\(unsafe\)/,
      "unowned",
      "var",
      "weak",
      "where",
      "while",
      "willSet",
    ],
    lM = ["false", "nil", "true"],
    D5 = [
      "assignment",
      "associativity",
      "higherThan",
      "left",
      "lowerThan",
      "none",
      "right",
    ],
    _5 = [
      "#colorLiteral",
      "#column",
      "#dsohandle",
      "#else",
      "#elseif",
      "#endif",
      "#error",
      "#file",
      "#fileID",
      "#fileLiteral",
      "#filePath",
      "#function",
      "#if",
      "#imageLiteral",
      "#keyPath",
      "#line",
      "#selector",
      "#sourceLocation",
      "#warning",
    ],
    cM = [
      "abs",
      "all",
      "any",
      "assert",
      "assertionFailure",
      "debugPrint",
      "dump",
      "fatalError",
      "getVaList",
      "isKnownUniquelyReferenced",
      "max",
      "min",
      "numericCast",
      "pointwiseMax",
      "pointwiseMin",
      "precondition",
      "preconditionFailure",
      "print",
      "readLine",
      "repeatElement",
      "sequence",
      "stride",
      "swap",
      "swift_unboxFromSwiftValueWithType",
      "transcode",
      "type",
      "unsafeBitCast",
      "unsafeDowncast",
      "withExtendedLifetime",
      "withUnsafeMutablePointer",
      "withUnsafePointer",
      "withVaList",
      "withoutActuallyEscaping",
      "zip",
    ],
    dM = Nn(
      /[/=\-+!*%<>&|^~?]/,
      /[\u00A1-\u00A7]/,
      /[\u00A9\u00AB]/,
      /[\u00AC\u00AE]/,
      /[\u00B0\u00B1]/,
      /[\u00B6\u00BB\u00BF\u00D7\u00F7]/,
      /[\u2016-\u2017]/,
      /[\u2020-\u2027]/,
      /[\u2030-\u203E]/,
      /[\u2041-\u2053]/,
      /[\u2055-\u205E]/,
      /[\u2190-\u23FF]/,
      /[\u2500-\u2775]/,
      /[\u2794-\u2BFF]/,
      /[\u2E00-\u2E7F]/,
      /[\u3001-\u3003]/,
      /[\u3008-\u3020]/,
      /[\u3030]/,
    ),
    fM = Nn(
      dM,
      /[\u0300-\u036F]/,
      /[\u1DC0-\u1DFF]/,
      /[\u20D0-\u20FF]/,
      /[\uFE00-\uFE0F]/,
      /[\uFE20-\uFE2F]/,
    ),
    g0 = Ke(dM, fM, "*"),
    pM = Nn(
      /[a-zA-Z_]/,
      /[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/,
      /[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/,
      /[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/,
      /[\u1E00-\u1FFF]/,
      /[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/,
      /[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/,
      /[\u2C00-\u2DFF\u2E80-\u2FFF]/,
      /[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/,
      /[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/,
      /[\uFE47-\uFEFE\uFF00-\uFFFD]/,
    ),
    Xh = Nn(pM, /\d/, /[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/),
    ro = Ke(pM, Xh, "*"),
    Gh = Ke(/[A-Z]/, Xh, "*"),
    B5 = [
      "attached",
      "autoclosure",
      Ke(/convention\(/, Nn("swift", "block", "c"), /\)/),
      "discardableResult",
      "dynamicCallable",
      "dynamicMemberLookup",
      "escaping",
      "freestanding",
      "frozen",
      "GKInspectable",
      "IBAction",
      "IBDesignable",
      "IBInspectable",
      "IBOutlet",
      "IBSegueAction",
      "inlinable",
      "main",
      "nonobjc",
      "NSApplicationMain",
      "NSCopying",
      "NSManaged",
      Ke(/objc\(/, ro, /\)/),
      "objc",
      "objcMembers",
      "propertyWrapper",
      "requires_stored_property_inits",
      "resultBuilder",
      "Sendable",
      "testable",
      "UIApplicationMain",
      "unchecked",
      "unknown",
      "usableFromInline",
      "warn_unqualified_access",
    ],
    F5 = [
      "iOS",
      "iOSApplicationExtension",
      "macOS",
      "macOSApplicationExtension",
      "macCatalyst",
      "macCatalystApplicationExtension",
      "watchOS",
      "watchOSApplicationExtension",
      "tvOS",
      "tvOSApplicationExtension",
      "swift",
    ];
  function z5(t) {
    let e = { match: /\s+/, relevance: 0 },
      n = t.COMMENT("/\\*", "\\*/", { contains: ["self"] }),
      r = [t.C_LINE_COMMENT_MODE, n],
      o = { match: [/\./, Nn(...O5, ...sM)], className: { 2: "keyword" } },
      a = { match: Ke(/\./, Nn(...m0)), relevance: 0 },
      i = m0.filter((Se) => typeof Se == "string").concat(["_|0"]),
      s = m0
        .filter((Se) => typeof Se != "string")
        .concat(P5)
        .map(y0),
      l = { variants: [{ className: "keyword", match: Nn(...s, ...sM) }] },
      u = { $pattern: Nn(/\b\w+/, /#\w+/), keyword: i.concat(_5), literal: lM },
      c = [o, a, l],
      d = { match: Ke(/\./, Nn(...cM)), relevance: 0 },
      f = { className: "built_in", match: Ke(/\b/, Nn(...cM), /(?=\()/) },
      p = [d, f],
      h = { match: /->/, relevance: 0 },
      m = {
        className: "operator",
        relevance: 0,
        variants: [{ match: g0 }, { match: `\\.(\\.|${fM})+` }],
      },
      b = [h, m],
      g = "([0-9]_*)+",
      v = "([0-9a-fA-F]_*)+",
      x = {
        className: "number",
        relevance: 0,
        variants: [
          { match: `\\b(${g})(\\.(${g}))?([eE][+-]?(${g}))?\\b` },
          { match: `\\b0x(${v})(\\.(${v}))?([pP][+-]?(${g}))?\\b` },
          { match: /\b0o([0-7]_*)+\b/ },
          { match: /\b0b([01]_*)+\b/ },
        ],
      },
      S = (Se = "") => ({
        className: "subst",
        variants: [
          { match: Ke(/\\/, Se, /[0\\tnr"']/) },
          { match: Ke(/\\/, Se, /u\{[0-9a-fA-F]{1,8}\}/) },
        ],
      }),
      I = (Se = "") => ({
        className: "subst",
        match: Ke(/\\/, Se, /[\t ]*(?:[\r\n]|\r\n)/),
      }),
      M = (Se = "") => ({
        className: "subst",
        label: "interpol",
        begin: Ke(/\\/, Se, /\(/),
        end: /\)/,
      }),
      A = (Se = "") => ({
        begin: Ke(Se, /"""/),
        end: Ke(/"""/, Se),
        contains: [S(Se), I(Se), M(Se)],
      }),
      R = (Se = "") => ({
        begin: Ke(Se, /"/),
        end: Ke(/"/, Se),
        contains: [S(Se), M(Se)],
      }),
      z = {
        className: "string",
        variants: [
          A(),
          A("#"),
          A("##"),
          A("###"),
          R(),
          R("#"),
          R("##"),
          R("###"),
        ],
      },
      P = [
        t.BACKSLASH_ESCAPE,
        {
          begin: /\[/,
          end: /\]/,
          relevance: 0,
          contains: [t.BACKSLASH_ESCAPE],
        },
      ],
      Q = { begin: /\/[^\s](?=[^/\n]*\/)/, end: /\//, contains: P },
      ne = (Se) => {
        let Mt = Ke(Se, /\//),
          _ = Ke(/\//, Se);
        return {
          begin: Mt,
          end: _,
          contains: [
            ...P,
            { scope: "comment", begin: `#(?!.*${_})`, end: /$/ },
          ],
        };
      },
      Ee = { scope: "regexp", variants: [ne("###"), ne("##"), ne("#"), Q] },
      G = { match: Ke(/`/, ro, /`/) },
      fe = { className: "variable", match: /\$\d+/ },
      O = { className: "variable", match: `\\$${Xh}+` },
      te = [G, fe, O],
      K = {
        match: /(@|#(un)?)available/,
        scope: "keyword",
        starts: {
          contains: [
            { begin: /\(/, end: /\)/, keywords: F5, contains: [...b, x, z] },
          ],
        },
      },
      oe = { scope: "keyword", match: Ke(/@/, Nn(...B5), ad(Nn(/\(/, /\s+/))) },
      be = { scope: "meta", match: Ke(/@/, ro) },
      ve = [K, oe, be],
      Z = {
        match: ad(/\b[A-Z]/),
        relevance: 0,
        contains: [
          {
            className: "type",
            match: Ke(
              /(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/,
              Xh,
              "+",
            ),
          },
          { className: "type", match: Gh, relevance: 0 },
          { match: /[?!]+/, relevance: 0 },
          { match: /\.\.\./, relevance: 0 },
          { match: Ke(/\s+&\s+/, ad(Gh)), relevance: 0 },
        ],
      },
      _e = {
        begin: /</,
        end: />/,
        keywords: u,
        contains: [...r, ...c, ...ve, h, Z],
      };
    Z.contains.push(_e);
    let Be = { match: Ke(ro, /\s*:/), keywords: "_|0", relevance: 0 },
      Xe = {
        begin: /\(/,
        end: /\)/,
        relevance: 0,
        keywords: u,
        contains: [
          "self",
          Be,
          ...r,
          Ee,
          ...c,
          ...p,
          ...b,
          x,
          z,
          ...te,
          ...ve,
          Z,
        ],
      },
      nn = {
        begin: /</,
        end: />/,
        keywords: "repeat each",
        contains: [...r, Z],
      },
      Rn = {
        begin: Nn(ad(Ke(ro, /\s*:/)), ad(Ke(ro, /\s+/, ro, /\s*:/))),
        end: /:/,
        relevance: 0,
        contains: [
          { className: "keyword", match: /\b_\b/ },
          { className: "params", match: ro },
        ],
      },
      $e = {
        begin: /\(/,
        end: /\)/,
        keywords: u,
        contains: [Rn, ...r, ...c, ...b, x, z, ...ve, Z, Xe],
        endsParent: !0,
        illegal: /["']/,
      },
      On = {
        match: [/(func|macro)/, /\s+/, Nn(G.match, ro, g0)],
        className: { 1: "keyword", 3: "title.function" },
        contains: [nn, $e, e],
        illegal: [/\[/, /%/],
      },
      rt = {
        match: [/\b(?:subscript|init[?!]?)/, /\s*(?=[<(])/],
        className: { 1: "keyword" },
        contains: [nn, $e, e],
        illegal: /\[|%/,
      },
      yn = {
        match: [/operator/, /\s+/, g0],
        className: { 1: "keyword", 3: "title" },
      },
      zr = {
        begin: [/precedencegroup/, /\s+/, Gh],
        className: { 1: "keyword", 3: "title" },
        contains: [Z],
        keywords: [...D5, ...lM],
        end: /}/,
      },
      bn = {
        match: [
          /class\b/,
          /\s+/,
          /func\b/,
          /\s+/,
          /\b[A-Za-z_][A-Za-z0-9_]*\b/,
        ],
        scope: { 1: "keyword", 3: "keyword", 5: "title.function" },
      },
      He = {
        match: [/class\b/, /\s+/, /var\b/],
        scope: { 1: "keyword", 3: "keyword" },
      },
      Ne = {
        begin: [
          /(struct|protocol|class|extension|enum|actor)/,
          /\s+/,
          ro,
          /\s*/,
        ],
        beginScope: { 1: "keyword", 3: "title.class" },
        keywords: u,
        contains: [
          nn,
          ...c,
          {
            begin: /:/,
            end: /\{/,
            keywords: u,
            contains: [{ scope: "title.class.inherited", match: Gh }, ...c],
            relevance: 0,
          },
        ],
      };
    for (let Se of z.variants) {
      let Mt = Se.contains.find((ut) => ut.label === "interpol");
      Mt.keywords = u;
      let _ = [...c, ...p, ...b, x, z, ...te];
      Mt.contains = [
        ..._,
        { begin: /\(/, end: /\)/, contains: ["self", ..._] },
      ];
    }
    return {
      name: "Swift",
      keywords: u,
      contains: [
        ...r,
        On,
        rt,
        bn,
        He,
        Ne,
        yn,
        zr,
        { beginKeywords: "import", end: /$/, contains: [...r], relevance: 0 },
        Ee,
        ...c,
        ...p,
        ...b,
        x,
        z,
        ...te,
        ...ve,
        Z,
        Xe,
      ],
    };
  }
  hM.exports = z5;
});
var yM = ye((lj, gM) => {
  function U5(t) {
    let e = "true false yes no null",
      n = "[\\w#;/?:@&=+$,.~*'()[\\]]+",
      r = {
        className: "attr",
        variants: [
          { begin: /[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/ },
          { begin: /"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/ },
          { begin: /'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/ },
        ],
      },
      o = {
        className: "template-variable",
        variants: [
          { begin: /\{\{/, end: /\}\}/ },
          { begin: /%\{/, end: /\}/ },
        ],
      },
      a = {
        className: "string",
        relevance: 0,
        begin: /'/,
        end: /'/,
        contains: [{ match: /''/, scope: "char.escape", relevance: 0 }],
      },
      i = {
        className: "string",
        relevance: 0,
        variants: [{ begin: /"/, end: /"/ }, { begin: /\S+/ }],
        contains: [t.BACKSLASH_ESCAPE, o],
      },
      s = t.inherit(i, {
        variants: [
          { begin: /'/, end: /'/, contains: [{ begin: /''/, relevance: 0 }] },
          { begin: /"/, end: /"/ },
          { begin: /[^\s,{}[\]]+/ },
        ],
      }),
      f = {
        className: "number",
        begin:
          "\\b" +
          "[0-9]{4}(-[0-9][0-9]){0,2}" +
          "([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?" +
          "(\\.[0-9]*)?" +
          "([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?" +
          "\\b",
      },
      p = {
        end: ",",
        endsWithParent: !0,
        excludeEnd: !0,
        keywords: e,
        relevance: 0,
      },
      h = {
        begin: /\{/,
        end: /\}/,
        contains: [p],
        illegal: "\\n",
        relevance: 0,
      },
      m = {
        begin: "\\[",
        end: "\\]",
        contains: [p],
        illegal: "\\n",
        relevance: 0,
      },
      b = [
        r,
        { className: "meta", begin: "^---\\s*$", relevance: 10 },
        {
          className: "string",
          begin:
            "[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*",
        },
        {
          begin: "<%[%=-]?",
          end: "[%-]?%>",
          subLanguage: "ruby",
          excludeBegin: !0,
          excludeEnd: !0,
          relevance: 0,
        },
        { className: "type", begin: "!\\w+!" + n },
        { className: "type", begin: "!<" + n + ">" },
        { className: "type", begin: "!" + n },
        { className: "type", begin: "!!" + n },
        { className: "meta", begin: "&" + t.UNDERSCORE_IDENT_RE + "$" },
        { className: "meta", begin: "\\*" + t.UNDERSCORE_IDENT_RE + "$" },
        { className: "bullet", begin: "-(?=[ ]|$)", relevance: 0 },
        t.HASH_COMMENT_MODE,
        { beginKeywords: e, keywords: { literal: e } },
        f,
        { className: "number", begin: t.C_NUMBER_RE + "\\b", relevance: 0 },
        h,
        m,
        a,
        i,
      ],
      g = [...b];
    return (
      g.pop(),
      g.push(s),
      (p.contains = g),
      { name: "YAML", case_insensitive: !0, aliases: ["yml"], contains: b }
    );
  }
  gM.exports = U5;
});
var EM = ye((cj, IM) => {
  var Jh = "[A-Za-z$_][0-9A-Za-z$_]*",
    bM = [
      "as",
      "in",
      "of",
      "if",
      "for",
      "while",
      "finally",
      "var",
      "new",
      "function",
      "do",
      "return",
      "void",
      "else",
      "break",
      "catch",
      "instanceof",
      "with",
      "throw",
      "case",
      "default",
      "try",
      "switch",
      "continue",
      "typeof",
      "delete",
      "let",
      "yield",
      "const",
      "class",
      "debugger",
      "async",
      "await",
      "static",
      "import",
      "from",
      "export",
      "extends",
      "using",
    ],
    vM = ["true", "false", "null", "undefined", "NaN", "Infinity"],
    xM = [
      "Object",
      "Function",
      "Boolean",
      "Symbol",
      "Math",
      "Date",
      "Number",
      "BigInt",
      "String",
      "RegExp",
      "Array",
      "Float32Array",
      "Float64Array",
      "Int8Array",
      "Uint8Array",
      "Uint8ClampedArray",
      "Int16Array",
      "Int32Array",
      "Uint16Array",
      "Uint32Array",
      "BigInt64Array",
      "BigUint64Array",
      "Set",
      "Map",
      "WeakSet",
      "WeakMap",
      "ArrayBuffer",
      "SharedArrayBuffer",
      "Atomics",
      "DataView",
      "JSON",
      "Promise",
      "Generator",
      "GeneratorFunction",
      "AsyncFunction",
      "Reflect",
      "Proxy",
      "Intl",
      "WebAssembly",
    ],
    kM = [
      "Error",
      "EvalError",
      "InternalError",
      "RangeError",
      "ReferenceError",
      "SyntaxError",
      "TypeError",
      "URIError",
    ],
    SM = [
      "setInterval",
      "setTimeout",
      "clearInterval",
      "clearTimeout",
      "require",
      "exports",
      "eval",
      "isFinite",
      "isNaN",
      "parseFloat",
      "parseInt",
      "decodeURI",
      "decodeURIComponent",
      "encodeURI",
      "encodeURIComponent",
      "escape",
      "unescape",
    ],
    wM = [
      "arguments",
      "this",
      "super",
      "console",
      "window",
      "document",
      "localStorage",
      "sessionStorage",
      "module",
      "global",
    ],
    CM = [].concat(SM, xM, kM);
  function H5(t) {
    let e = t.regex,
      n = (K, { after: oe }) => {
        let be = "</" + K[0].slice(1);
        return K.input.indexOf(be, oe) !== -1;
      },
      r = Jh,
      o = { begin: "<>", end: "</>" },
      a = /<[A-Za-z0-9\\._:-]+\s*\/>/,
      i = {
        begin: /<[A-Za-z0-9\\._:-]+/,
        end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
        isTrulyOpeningTag: (K, oe) => {
          let be = K[0].length + K.index,
            ve = K.input[be];
          if (ve === "<" || ve === ",") {
            oe.ignoreMatch();
            return;
          }
          ve === ">" && (n(K, { after: be }) || oe.ignoreMatch());
          let Z,
            _e = K.input.substring(be);
          if ((Z = _e.match(/^\s*=/))) {
            oe.ignoreMatch();
            return;
          }
          if ((Z = _e.match(/^\s+extends\s+/)) && Z.index === 0) {
            oe.ignoreMatch();
            return;
          }
        },
      },
      s = {
        $pattern: Jh,
        keyword: bM,
        literal: vM,
        built_in: CM,
        "variable.language": wM,
      },
      l = "[0-9](_?[0-9])*",
      u = `\\.(${l})`,
      c = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
      d = {
        className: "number",
        variants: [
          { begin: `(\\b(${c})((${u})|\\.)?|(${u}))[eE][+-]?(${l})\\b` },
          { begin: `\\b(${c})\\b((${u})\\b|\\.)?|(${u})\\b` },
          { begin: "\\b(0|[1-9](_?[0-9])*)n\\b" },
          { begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b" },
          { begin: "\\b0[bB][0-1](_?[0-1])*n?\\b" },
          { begin: "\\b0[oO][0-7](_?[0-7])*n?\\b" },
          { begin: "\\b0[0-7]+n?\\b" },
        ],
        relevance: 0,
      },
      f = {
        className: "subst",
        begin: "\\$\\{",
        end: "\\}",
        keywords: s,
        contains: [],
      },
      p = {
        begin: ".?html`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, f],
          subLanguage: "xml",
        },
      },
      h = {
        begin: ".?css`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, f],
          subLanguage: "css",
        },
      },
      m = {
        begin: ".?gql`",
        end: "",
        starts: {
          end: "`",
          returnEnd: !1,
          contains: [t.BACKSLASH_ESCAPE, f],
          subLanguage: "graphql",
        },
      },
      b = {
        className: "string",
        begin: "`",
        end: "`",
        contains: [t.BACKSLASH_ESCAPE, f],
      },
      v = {
        className: "comment",
        variants: [
          t.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
            relevance: 0,
            contains: [
              {
                begin: "(?=@[A-Za-z]+)",
                relevance: 0,
                contains: [
                  { className: "doctag", begin: "@[A-Za-z]+" },
                  {
                    className: "type",
                    begin: "\\{",
                    end: "\\}",
                    excludeEnd: !0,
                    excludeBegin: !0,
                    relevance: 0,
                  },
                  {
                    className: "variable",
                    begin: r + "(?=\\s*(-)|$)",
                    endsParent: !0,
                    relevance: 0,
                  },
                  { begin: /(?=[^\n])\s/, relevance: 0 },
                ],
              },
            ],
          }),
          t.C_BLOCK_COMMENT_MODE,
          t.C_LINE_COMMENT_MODE,
        ],
      },
      x = [
        t.APOS_STRING_MODE,
        t.QUOTE_STRING_MODE,
        p,
        h,
        m,
        b,
        { match: /\$\d+/ },
        d,
      ];
    f.contains = x.concat({
      begin: /\{/,
      end: /\}/,
      keywords: s,
      contains: ["self"].concat(x),
    });
    let S = [].concat(v, f.contains),
      I = S.concat([
        {
          begin: /(\s*)\(/,
          end: /\)/,
          keywords: s,
          contains: ["self"].concat(S),
        },
      ]),
      M = {
        className: "params",
        begin: /(\s*)\(/,
        end: /\)/,
        excludeBegin: !0,
        excludeEnd: !0,
        keywords: s,
        contains: I,
      },
      A = {
        variants: [
          {
            match: [
              /class/,
              /\s+/,
              r,
              /\s+/,
              /extends/,
              /\s+/,
              e.concat(r, "(", e.concat(/\./, r), ")*"),
            ],
            scope: {
              1: "keyword",
              3: "title.class",
              5: "keyword",
              7: "title.class.inherited",
            },
          },
          {
            match: [/class/, /\s+/, r],
            scope: { 1: "keyword", 3: "title.class" },
          },
        ],
      },
      R = {
        relevance: 0,
        match: e.either(
          /\bJSON/,
          /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,
          /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,
          /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/,
        ),
        className: "title.class",
        keywords: { _: [...xM, ...kM] },
      },
      z = {
        label: "use_strict",
        className: "meta",
        relevance: 10,
        begin: /^\s*['"]use (strict|asm)['"]/,
      },
      P = {
        variants: [
          { match: [/function/, /\s+/, r, /(?=\s*\()/] },
          { match: [/function/, /\s*(?=\()/] },
        ],
        className: { 1: "keyword", 3: "title.function" },
        label: "func.def",
        contains: [M],
        illegal: /%/,
      },
      Q = {
        relevance: 0,
        match: /\b[A-Z][A-Z_0-9]+\b/,
        className: "variable.constant",
      };
    function ne(K) {
      return e.concat("(?!", K.join("|"), ")");
    }
    let Ee = {
        match: e.concat(
          /\b/,
          ne([...SM, "super", "import"].map((K) => `${K}\\s*\\(`)),
          r,
          e.lookahead(/\s*\(/),
        ),
        className: "title.function",
        relevance: 0,
      },
      G = {
        begin: e.concat(/\./, e.lookahead(e.concat(r, /(?![0-9A-Za-z$_(])/))),
        end: r,
        excludeBegin: !0,
        keywords: "prototype",
        className: "property",
        relevance: 0,
      },
      fe = {
        match: [/get|set/, /\s+/, r, /(?=\()/],
        className: { 1: "keyword", 3: "title.function" },
        contains: [{ begin: /\(\)/ }, M],
      },
      O =
        "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" +
        t.UNDERSCORE_IDENT_RE +
        ")\\s*=>",
      te = {
        match: [
          /const|var|let/,
          /\s+/,
          r,
          /\s*/,
          /=\s*/,
          /(async\s*)?/,
          e.lookahead(O),
        ],
        keywords: "async",
        className: { 1: "keyword", 3: "title.function" },
        contains: [M],
      };
    return {
      name: "JavaScript",
      aliases: ["js", "jsx", "mjs", "cjs"],
      keywords: s,
      exports: { PARAMS_CONTAINS: I, CLASS_REFERENCE: R },
      illegal: /#(?![$_A-z])/,
      contains: [
        t.SHEBANG({ label: "shebang", binary: "node", relevance: 5 }),
        z,
        t.APOS_STRING_MODE,
        t.QUOTE_STRING_MODE,
        p,
        h,
        m,
        b,
        v,
        { match: /\$\d+/ },
        d,
        R,
        { scope: "attr", match: r + e.lookahead(":"), relevance: 0 },
        te,
        {
          begin: "(" + t.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
          keywords: "return throw case",
          relevance: 0,
          contains: [
            v,
            t.REGEXP_MODE,
            {
              className: "function",
              begin: O,
              returnBegin: !0,
              end: "\\s*=>",
              contains: [
                {
                  className: "params",
                  variants: [
                    { begin: t.UNDERSCORE_IDENT_RE, relevance: 0 },
                    { className: null, begin: /\(\s*\)/, skip: !0 },
                    {
                      begin: /(\s*)\(/,
                      end: /\)/,
                      excludeBegin: !0,
                      excludeEnd: !0,
                      keywords: s,
                      contains: I,
                    },
                  ],
                },
              ],
            },
            { begin: /,/, relevance: 0 },
            { match: /\s+/, relevance: 0 },
            {
              variants: [
                { begin: o.begin, end: o.end },
                { match: a },
                { begin: i.begin, "on:begin": i.isTrulyOpeningTag, end: i.end },
              ],
              subLanguage: "xml",
              contains: [
                { begin: i.begin, end: i.end, skip: !0, contains: ["self"] },
              ],
            },
          ],
        },
        P,
        { beginKeywords: "while if switch catch for" },
        {
          begin:
            "\\b(?!function)" +
            t.UNDERSCORE_IDENT_RE +
            "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
          returnBegin: !0,
          label: "func.def",
          contains: [
            M,
            t.inherit(t.TITLE_MODE, { begin: r, className: "title.function" }),
          ],
        },
        { match: /\.\.\./, relevance: 0 },
        G,
        { match: "\\$" + r, relevance: 0 },
        {
          match: [/\bconstructor(?=\s*\()/],
          className: { 1: "title.function" },
          contains: [M],
        },
        Ee,
        Q,
        A,
        fe,
        { match: /\$[(.]/ },
      ],
    };
  }
  function $5(t) {
    let e = t.regex,
      n = H5(t),
      r = Jh,
      o = [
        "any",
        "void",
        "number",
        "boolean",
        "string",
        "object",
        "never",
        "symbol",
        "bigint",
        "unknown",
      ],
      a = {
        begin: [/namespace/, /\s+/, t.IDENT_RE],
        beginScope: { 1: "keyword", 3: "title.class" },
      },
      i = {
        beginKeywords: "interface",
        end: /\{/,
        excludeEnd: !0,
        keywords: { keyword: "interface extends", built_in: o },
        contains: [n.exports.CLASS_REFERENCE],
      },
      s = { className: "meta", relevance: 10, begin: /^\s*['"]use strict['"]/ },
      l = [
        "type",
        "interface",
        "public",
        "private",
        "protected",
        "implements",
        "declare",
        "abstract",
        "readonly",
        "enum",
        "override",
        "satisfies",
      ],
      u = {
        $pattern: Jh,
        keyword: bM.concat(l),
        literal: vM,
        built_in: CM.concat(o),
        "variable.language": wM,
      },
      c = { className: "meta", begin: "@" + r },
      d = (m, b, g) => {
        let v = m.contains.findIndex((x) => x.label === b);
        if (v === -1) throw new Error("can not find mode to replace");
        m.contains.splice(v, 1, g);
      };
    (Object.assign(n.keywords, u), n.exports.PARAMS_CONTAINS.push(c));
    let f = n.contains.find((m) => m.scope === "attr"),
      p = Object.assign({}, f, { match: e.concat(r, e.lookahead(/\s*\?:/)) });
    (n.exports.PARAMS_CONTAINS.push([n.exports.CLASS_REFERENCE, f, p]),
      (n.contains = n.contains.concat([c, a, i, p])),
      d(n, "shebang", t.SHEBANG()),
      d(n, "use_strict", s));
    let h = n.contains.find((m) => m.label === "func.def");
    return (
      (h.relevance = 0),
      Object.assign(n, {
        name: "TypeScript",
        aliases: ["ts", "tsx", "mts", "cts"],
      }),
      n
    );
  }
  IM.exports = $5;
});
var TM = ye((uj, LM) => {
  function q5(t) {
    let e = t.regex,
      n = { className: "string", begin: /"(""|[^/n])"C\b/ },
      r = {
        className: "string",
        begin: /"/,
        end: /"/,
        illegal: /\n/,
        contains: [{ begin: /""/ }],
      },
      o = /\d{1,2}\/\d{1,2}\/\d{4}/,
      a = /\d{4}-\d{1,2}-\d{1,2}/,
      i = /(\d|1[012])(:\d+){0,2} *(AM|PM)/,
      s = /\d{1,2}(:\d{1,2}){1,2}/,
      l = {
        className: "literal",
        variants: [
          { begin: e.concat(/# */, e.either(a, o), / *#/) },
          { begin: e.concat(/# */, s, / *#/) },
          { begin: e.concat(/# */, i, / *#/) },
          {
            begin: e.concat(/# */, e.either(a, o), / +/, e.either(i, s), / *#/),
          },
        ],
      },
      u = {
        className: "number",
        relevance: 0,
        variants: [
          {
            begin:
              /\b\d[\d_]*((\.[\d_]+(E[+-]?[\d_]+)?)|(E[+-]?[\d_]+))[RFD@!#]?/,
          },
          { begin: /\b\d[\d_]*((U?[SIL])|[%&])?/ },
          { begin: /&H[\dA-F_]+((U?[SIL])|[%&])?/ },
          { begin: /&O[0-7_]+((U?[SIL])|[%&])?/ },
          { begin: /&B[01_]+((U?[SIL])|[%&])?/ },
        ],
      },
      c = { className: "label", begin: /^\w+:/ },
      d = t.COMMENT(/'''/, /$/, {
        contains: [{ className: "doctag", begin: /<\/?/, end: />/ }],
      }),
      f = t.COMMENT(null, /$/, {
        variants: [{ begin: /'/ }, { begin: /([\t ]|^)REM(?=\s)/ }],
      });
    return {
      name: "Visual Basic .NET",
      aliases: ["vb"],
      case_insensitive: !0,
      classNameAliases: { label: "symbol" },
      keywords: {
        keyword:
          "addhandler alias aggregate ansi as async assembly auto binary by byref byval call case catch class compare const continue custom declare default delegate dim distinct do each equals else elseif end enum erase error event exit explicit finally for friend from function get global goto group handles if implements imports in inherits interface into iterator join key let lib loop me mid module mustinherit mustoverride mybase myclass namespace narrowing new next notinheritable notoverridable of off on operator option optional order overloads overridable overrides paramarray partial preserve private property protected public raiseevent readonly redim removehandler resume return select set shadows shared skip static step stop structure strict sub synclock take text then throw to try unicode until using when where while widening with withevents writeonly yield",
        built_in:
          "addressof and andalso await directcast gettype getxmlnamespace is isfalse isnot istrue like mod nameof new not or orelse trycast typeof xor cbool cbyte cchar cdate cdbl cdec cint clng cobj csbyte cshort csng cstr cuint culng cushort",
        type: "boolean byte char date decimal double integer long object sbyte short single string uinteger ulong ushort",
        literal: "true false nothing",
      },
      illegal: "//|\\{|\\}|endif|gosub|variant|wend|^\\$ ",
      contains: [
        n,
        r,
        l,
        u,
        c,
        d,
        f,
        {
          className: "meta",
          begin:
            /[\t ]*#(const|disable|else|elseif|enable|end|externalsource|if|region)\b/,
          end: /$/,
          keywords: {
            keyword:
              "const disable else elseif enable end externalsource if region then",
          },
          contains: [f],
        },
      ],
    };
  }
  LM.exports = q5;
});
var MM = ye((dj, AM) => {
  function W5(t) {
    t.regex;
    let e = t.COMMENT(/\(;/, /;\)/);
    e.contains.push("self");
    let n = t.COMMENT(/;;/, /$/),
      r = [
        "anyfunc",
        "block",
        "br",
        "br_if",
        "br_table",
        "call",
        "call_indirect",
        "data",
        "drop",
        "elem",
        "else",
        "end",
        "export",
        "func",
        "global.get",
        "global.set",
        "local.get",
        "local.set",
        "local.tee",
        "get_global",
        "get_local",
        "global",
        "if",
        "import",
        "local",
        "loop",
        "memory",
        "memory.grow",
        "memory.size",
        "module",
        "mut",
        "nop",
        "offset",
        "param",
        "result",
        "return",
        "select",
        "set_global",
        "set_local",
        "start",
        "table",
        "tee_local",
        "then",
        "type",
        "unreachable",
      ],
      o = {
        begin: [/(?:func|call|call_indirect)/, /\s+/, /\$[^\s)]+/],
        className: { 1: "keyword", 3: "title.function" },
      },
      a = { className: "variable", begin: /\$[\w_]+/ },
      i = { match: /(\((?!;)|\))+/, className: "punctuation", relevance: 0 },
      s = {
        className: "number",
        relevance: 0,
        match:
          /[+-]?\b(?:\d(?:_?\d)*(?:\.\d(?:_?\d)*)?(?:[eE][+-]?\d(?:_?\d)*)?|0x[\da-fA-F](?:_?[\da-fA-F])*(?:\.[\da-fA-F](?:_?[\da-fA-D])*)?(?:[pP][+-]?\d(?:_?\d)*)?)\b|\binf\b|\bnan(?::0x[\da-fA-F](?:_?[\da-fA-D])*)?\b/,
      },
      l = { match: /(i32|i64|f32|f64)(?!\.)/, className: "type" },
      u = {
        className: "keyword",
        match:
          /\b(f32|f64|i32|i64)(?:\.(?:abs|add|and|ceil|clz|const|convert_[su]\/i(?:32|64)|copysign|ctz|demote\/f64|div(?:_[su])?|eqz?|extend_[su]\/i32|floor|ge(?:_[su])?|gt(?:_[su])?|le(?:_[su])?|load(?:(?:8|16|32)_[su])?|lt(?:_[su])?|max|min|mul|nearest|neg?|or|popcnt|promote\/f32|reinterpret\/[fi](?:32|64)|rem_[su]|rot[lr]|shl|shr_[su]|store(?:8|16|32)?|sqrt|sub|trunc(?:_[su]\/f(?:32|64))?|wrap\/i64|xor))\b/,
      };
    return {
      name: "WebAssembly",
      keywords: { $pattern: /[\w.]+/, keyword: r },
      contains: [
        n,
        e,
        {
          match: [/(?:offset|align)/, /\s*/, /=/],
          className: { 1: "keyword", 3: "operator" },
        },
        a,
        i,
        o,
        t.QUOTE_STRING_MODE,
        l,
        u,
        s,
      ],
    };
  }
  AM.exports = W5;
});
var RM = ye((fj, NM) => {
  var Ie = WT();
  Ie.registerLanguage("xml", jT());
  Ie.registerLanguage("bash", GT());
  Ie.registerLanguage("c", JT());
  Ie.registerLanguage("cpp", YT());
  Ie.registerLanguage("csharp", eA());
  Ie.registerLanguage("css", nA());
  Ie.registerLanguage("markdown", oA());
  Ie.registerLanguage("diff", iA());
  Ie.registerLanguage("ruby", lA());
  Ie.registerLanguage("go", uA());
  Ie.registerLanguage("graphql", fA());
  Ie.registerLanguage("ini", hA());
  Ie.registerLanguage("java", bA());
  Ie.registerLanguage("javascript", CA());
  Ie.registerLanguage("json", EA());
  Ie.registerLanguage("kotlin", TA());
  Ie.registerLanguage("less", RA());
  Ie.registerLanguage("lua", PA());
  Ie.registerLanguage("makefile", _A());
  Ie.registerLanguage("perl", FA());
  Ie.registerLanguage("objectivec", UA());
  Ie.registerLanguage("php", $A());
  Ie.registerLanguage("php-template", WA());
  Ie.registerLanguage("plaintext", jA());
  Ie.registerLanguage("python", GA());
  Ie.registerLanguage("python-repl", JA());
  Ie.registerLanguage("r", YA());
  Ie.registerLanguage("rust", eM());
  Ie.registerLanguage("scss", nM());
  Ie.registerLanguage("shell", oM());
  Ie.registerLanguage("sql", iM());
  Ie.registerLanguage("swift", mM());
  Ie.registerLanguage("yaml", yM());
  Ie.registerLanguage("typescript", EM());
  Ie.registerLanguage("vbnet", TM());
  Ie.registerLanguage("wasm", MM());
  Ie.HighlightJS = Ie;
  Ie.default = Ie;
  NM.exports = Ie;
});
