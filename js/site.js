(function () {
  "use strict";
  function qv(y) {
    return y &&
      y.__esModule &&
      Object.prototype.hasOwnProperty.call(y, "default")
      ? y.default
      : y;
  }
  var Oi = { exports: {} },
    ce = {};
  var Er;
  function Bv() {
    if (Er) return ce;
    Er = 1;
    var y = Symbol.for("react.transitional.element"),
      N = Symbol.for("react.portal"),
      G = Symbol.for("react.fragment"),
      d = Symbol.for("react.strict_mode"),
      te = Symbol.for("react.profiler"),
      he = Symbol.for("react.consumer"),
      ie = Symbol.for("react.context"),
      _e = Symbol.for("react.forward_ref"),
      ue = Symbol.for("react.suspense"),
      Te = Symbol.for("react.memo"),
      x = Symbol.for("react.lazy"),
      T = Symbol.for("react.activity"),
      R = Symbol.for("react.view_transition"),
      fe = Symbol.iterator;
    function V(m) {
      return m === null || typeof m != "object"
        ? null
        : ((m = (fe && m[fe]) || m["@@iterator"]),
          typeof m == "function" ? m : null);
    }
    var k = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      B = Object.assign,
      tt = {};
    function Ae(m, A, Q) {
      ((this.props = m),
        (this.context = A),
        (this.refs = tt),
        (this.updater = Q || k));
    }
    ((Ae.prototype.isReactComponent = {}),
      (Ae.prototype.setState = function (m, A) {
        if (typeof m != "object" && typeof m != "function" && m != null)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables.",
          );
        this.updater.enqueueSetState(this, m, A, "setState");
      }),
      (Ae.prototype.forceUpdate = function (m) {
        this.updater.enqueueForceUpdate(this, m, "forceUpdate");
      }));
    function pt() {}
    pt.prototype = Ae.prototype;
    function ee(m, A, Q) {
      ((this.props = m),
        (this.context = A),
        (this.refs = tt),
        (this.updater = Q || k));
    }
    var Me = (ee.prototype = new pt());
    ((Me.constructor = ee),
      B(Me, Ae.prototype),
      (Me.isPureReactComponent = !0));
    var X = Array.isArray;
    function F() {}
    var Z = { H: null, A: null, T: null, S: null },
      Ke = Object.prototype.hasOwnProperty;
    function $e(m, A, Q) {
      var w = Q.ref;
      return {
        $$typeof: y,
        type: m,
        key: A,
        ref: w !== void 0 ? w : null,
        props: Q,
      };
    }
    function We(m, A) {
      return $e(m.type, A, m.props);
    }
    function Re(m) {
      return typeof m == "object" && m !== null && m.$$typeof === y;
    }
    function ht(m) {
      var A = { "=": "=0", ":": "=2" };
      return (
        "$" +
        m.replace(/[=:]/g, function (Q) {
          return A[Q];
        })
      );
    }
    var C = /\/+/g;
    function M(m, A) {
      return typeof m == "object" && m !== null && m.key != null
        ? ht("" + m.key)
        : A.toString(36);
    }
    function D(m) {
      switch (m.status) {
        case "fulfilled":
          return m.value;
        case "rejected":
          throw m.reason;
        default:
          switch (
            (typeof m.status == "string"
              ? m.then(F, F)
              : ((m.status = "pending"),
                m.then(
                  function (A) {
                    m.status === "pending" &&
                      ((m.status = "fulfilled"), (m.value = A));
                  },
                  function (A) {
                    m.status === "pending" &&
                      ((m.status = "rejected"), (m.reason = A));
                  },
                )),
            m.status)
          ) {
            case "fulfilled":
              return m.value;
            case "rejected":
              throw m.reason;
          }
      }
      throw m;
    }
    function j(m, A, Q, w, de) {
      var me = typeof m;
      (me === "undefined" || me === "boolean") && (m = null);
      var le = !1;
      if (m === null) le = !0;
      else
        switch (me) {
          case "bigint":
          case "string":
          case "number":
            le = !0;
            break;
          case "object":
            switch (m.$$typeof) {
              case y:
              case N:
                le = !0;
                break;
              case x:
                return ((le = m._init), j(le(m._payload), A, Q, w, de));
            }
        }
      if (le)
        return (
          (de = de(m)),
          (le = w === "" ? "." + M(m, 0) : w),
          X(de)
            ? ((Q = ""),
              le != null && (Q = le.replace(C, "$&/") + "/"),
              j(de, A, Q, "", function (st) {
                return st;
              }))
            : de != null &&
              (Re(de) &&
                (de = We(
                  de,
                  Q +
                    (de.key == null || (m && m.key === de.key)
                      ? ""
                      : ("" + de.key).replace(C, "$&/") + "/") +
                    le,
                )),
              A.push(de)),
          1
        );
      le = 0;
      var Y = w === "" ? "." : w + ":";
      if (X(m))
        for (var I = 0; I < m.length; I++)
          ((w = m[I]), (me = Y + M(w, I)), (le += j(w, A, Q, me, de)));
      else if (((I = V(m)), typeof I == "function"))
        for (m = I.call(m), I = 0; !(w = m.next()).done; )
          ((w = w.value), (me = Y + M(w, I++)), (le += j(w, A, Q, me, de)));
      else if (me === "object") {
        if (typeof m.then == "function") return j(D(m), A, Q, w, de);
        throw (
          (A = String(m)),
          Error(
            "Objects are not valid as a React child (found: " +
              (A === "[object Object]"
                ? "object with keys {" + Object.keys(m).join(", ") + "}"
                : A) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return le;
    }
    function H(m, A, Q) {
      if (m == null) return m;
      var w = [],
        de = 0;
      return (
        j(m, w, "", "", function (me) {
          return A.call(Q, me, de++);
        }),
        w
      );
    }
    function Ee(m) {
      if (m._status === -1) {
        var A = m._result,
          Q = A();
        (Q.then(
          function (w) {
            (m._status === 0 || m._status === -1) &&
              ((m._status = 1),
              (m._result = w),
              Q.status === void 0 && ((Q.status = "fulfilled"), (Q.value = w)));
          },
          function (w) {
            (m._status === 0 || m._status === -1) &&
              ((m._status = 2),
              (m._result = w),
              Q.status === void 0 && ((Q.status = "rejected"), (Q.reason = w)));
          },
        ),
          m._status === -1 && ((m._status = 0), (m._result = Q)));
      }
      if (m._status === 1) return m._result.default;
      throw m._result;
    }
    var P =
      typeof reportError == "function"
        ? reportError
        : function (m) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var A = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof m == "object" &&
                  m !== null &&
                  typeof m.message == "string"
                    ? String(m.message)
                    : String(m),
                error: m,
              });
              if (!window.dispatchEvent(A)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", m);
              return;
            }
            console.error(m);
          };
    function rt(m) {
      var A = Z.T,
        Q = {};
      ((Q.types = A !== null ? A.types : null), (Z.T = Q));
      try {
        var w = m(),
          de = Z.S;
        (de !== null && de(Q, w),
          typeof w == "object" &&
            w !== null &&
            typeof w.then == "function" &&
            w.then(F, P));
      } catch (me) {
        P(me);
      } finally {
        (A !== null && Q.types !== null && (A.types = Q.types), (Z.T = A));
      }
    }
    function Qe(m) {
      var A = Z.T;
      if (A !== null) {
        var Q = A.types;
        Q === null ? (A.types = [m]) : Q.indexOf(m) === -1 && Q.push(m);
      } else rt(Qe.bind(null, m));
    }
    var Dt = {
      map: H,
      forEach: function (m, A, Q) {
        H(
          m,
          function () {
            A.apply(this, arguments);
          },
          Q,
        );
      },
      count: function (m) {
        var A = 0;
        return (
          H(m, function () {
            A++;
          }),
          A
        );
      },
      toArray: function (m) {
        return (
          H(m, function (A) {
            return A;
          }) || []
        );
      },
      only: function (m) {
        if (!Re(m))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return m;
      },
    };
    return (
      (ce.Activity = T),
      (ce.Children = Dt),
      (ce.Component = Ae),
      (ce.Fragment = G),
      (ce.Profiler = te),
      (ce.PureComponent = ee),
      (ce.StrictMode = d),
      (ce.Suspense = ue),
      (ce.ViewTransition = R),
      (ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Z),
      (ce.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (m) {
          return Z.H.useMemoCache(m);
        },
      }),
      (ce.addTransitionType = Qe),
      (ce.cache = function (m) {
        return function () {
          return m.apply(null, arguments);
        };
      }),
      (ce.cacheSignal = function () {
        return null;
      }),
      (ce.cloneElement = function (m, A, Q) {
        if (m == null)
          throw Error(
            "The argument must be a React element, but you passed " + m + ".",
          );
        var w = B({}, m.props),
          de = m.key;
        if (A != null)
          for (me in (A.key !== void 0 && (de = "" + A.key), A))
            !Ke.call(A, me) ||
              me === "key" ||
              me === "__self" ||
              me === "__source" ||
              (me === "ref" && A.ref === void 0) ||
              (w[me] = A[me]);
        var me = arguments.length - 2;
        if (me === 1) w.children = Q;
        else if (1 < me) {
          for (var le = Array(me), Y = 0; Y < me; Y++) le[Y] = arguments[Y + 2];
          w.children = le;
        }
        return $e(m.type, de, w);
      }),
      (ce.createContext = function (m) {
        return (
          (m = {
            $$typeof: ie,
            _currentValue: m,
            _currentValue2: m,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (m.Provider = m),
          (m.Consumer = { $$typeof: he, _context: m }),
          m
        );
      }),
      (ce.createElement = function (m, A, Q) {
        var w,
          de = {},
          me = null;
        if (A != null)
          for (w in (A.key !== void 0 && (me = "" + A.key), A))
            Ke.call(A, w) &&
              w !== "key" &&
              w !== "__self" &&
              w !== "__source" &&
              (de[w] = A[w]);
        var le = arguments.length - 2;
        if (le === 1) de.children = Q;
        else if (1 < le) {
          for (var Y = Array(le), I = 0; I < le; I++) Y[I] = arguments[I + 2];
          de.children = Y;
        }
        if (m && m.defaultProps)
          for (w in ((le = m.defaultProps), le))
            de[w] === void 0 && (de[w] = le[w]);
        return $e(m, me, de);
      }),
      (ce.createRef = function () {
        return { current: null };
      }),
      (ce.forwardRef = function (m) {
        return { $$typeof: _e, render: m };
      }),
      (ce.isValidElement = Re),
      (ce.lazy = function (m) {
        return {
          $$typeof: x,
          _payload: { _status: -1, _result: m },
          _init: Ee,
        };
      }),
      (ce.memo = function (m, A) {
        return { $$typeof: Te, type: m, compare: A === void 0 ? null : A };
      }),
      (ce.startTransition = rt),
      (ce.unstable_useCacheRefresh = function () {
        return Z.H.useCacheRefresh();
      }),
      (ce.use = function (m) {
        return Z.H.use(m);
      }),
      (ce.useActionState = function (m, A, Q) {
        return Z.H.useActionState(m, A, Q);
      }),
      (ce.useCallback = function (m, A) {
        return Z.H.useCallback(m, A);
      }),
      (ce.useContext = function (m) {
        return Z.H.useContext(m);
      }),
      (ce.useDebugValue = function () {}),
      (ce.useDeferredValue = function (m, A) {
        return Z.H.useDeferredValue(m, A);
      }),
      (ce.useEffect = function (m, A) {
        return Z.H.useEffect(m, A);
      }),
      (ce.useEffectEvent = function (m) {
        return Z.H.useEffectEvent(m);
      }),
      (ce.useId = function () {
        return Z.H.useId();
      }),
      (ce.useImperativeHandle = function (m, A, Q) {
        return Z.H.useImperativeHandle(m, A, Q);
      }),
      (ce.useInsertionEffect = function (m, A) {
        return Z.H.useInsertionEffect(m, A);
      }),
      (ce.useLayoutEffect = function (m, A) {
        return Z.H.useLayoutEffect(m, A);
      }),
      (ce.useMemo = function (m, A) {
        return Z.H.useMemo(m, A);
      }),
      (ce.useOptimistic = function (m, A) {
        return Z.H.useOptimistic(m, A);
      }),
      (ce.useReducer = function (m, A, Q) {
        return Z.H.useReducer(m, A, Q);
      }),
      (ce.useRef = function (m) {
        return Z.H.useRef(m);
      }),
      (ce.useState = function (m) {
        return Z.H.useState(m);
      }),
      (ce.useSyncExternalStore = function (m, A, Q) {
        return Z.H.useSyncExternalStore(m, A, Q);
      }),
      (ce.useTransition = function () {
        return Z.H.useTransition();
      }),
      (ce.version = "19.3.1"),
      ce
    );
  }
  var Sr;
  function Mi() {
    return (Sr || ((Sr = 1), (Oi.exports = Bv())), Oi.exports);
  }
  var K = Mi();
  const c = qv(K),
    Yv = (y) =>
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(y)
        ? y
        : (y.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? [])
            .join("-")
            .toLowerCase();
  function Gv(y, N, G = []) {
    if (N == null)
      throw new Error("[lucide]: iconNode is required when icon name is used");
    return {
      name: Yv(y),
      size: 24,
      node: N,
      ...(G.length > 0 ? { aliases: G } : {}),
    };
  }
  const xv = (y) => {
      let N = "",
        G = !1;
      for (const d of y) {
        if (d === "-" || d === "_" || d <= " ") {
          G = N.length > 0;
          continue;
        }
        (N.length === 0
          ? (N += d.toLowerCase())
          : (N += G ? d.toUpperCase() : d),
          (G = !1));
      }
      return N;
    },
    jv = (y) => {
      const N = xv(y);
      return N.charAt(0).toUpperCase() + N.slice(1);
    },
    Ri = (...y) => {
      const N = new Set();
      for (const G of y)
        if (typeof G == "string") for (const d of G.split(/\s+/)) d && N.add(d);
      return [...N].join(" ");
    },
    ln = {
      xmlns: "http://www.w3.org/2000/svg",
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    };
  function Ui(y) {
    return y != null;
  }
  function Vv(y, N = {}) {
    const G = N.attributeNames ?? {},
      d = (R) => G[R] ?? R,
      te = y.size ?? y.width ?? ln.width,
      he = y.size ?? y.height ?? ln.height,
      ie =
        y.aliases
          ?.filter((R) => typeof R == "string" && R.trim() !== "")
          .map((R) => `lucide-${R}`) ?? [],
      _e = [...(y.name ? [`lucide-${y.name}`] : []), ...ie],
      ue = N.className?.split(" ").filter(Boolean) ?? [],
      Te =
        N.includeDefaultClasses === !1 ? Ri(...ue) : Ri("lucide", ..._e, ...ue);
    let x = N.strokeWidth ?? ln["stroke-width"];
    if (N.absoluteStrokeWidth) {
      const R =
        (Number(x) * Number(y.size ?? y.width ?? ln.width)) /
        Number(N.size ?? N.width ?? ln.width);
      Number.isFinite(R) && (x = R);
    }
    return [
      "svg",
      {
        ...Object.entries(ln).reduce((R, [fe, V]) => ((R[d(fe)] = V), R), {}),
        ...("color" in N && N.color && { [d("stroke")]: N.color }),
        ...("size" in N &&
          Ui(N.size) && { [d("width")]: N.size, [d("height")]: N.size }),
        ...("width" in N && Ui(N.width) && { [d("width")]: N.width }),
        ...("height" in N && Ui(N.height) && { [d("height")]: N.height }),
        [d("stroke-width")]: x,
        ...(Te && { [d("class")]: Te }),
        [d("viewBox")]: `0 0 ${te} ${he}`,
        ...(N.hasA11yProp === !1 ? { [d("aria-hidden")]: "true" } : {}),
        ...("attributes" in N && N.attributes),
      },
      y.node.map((R) => {
        const [fe, V, k] = R,
          B = N.nonScalingStroke
            ? { [d("vector-effect")]: "non-scaling-stroke", ...V }
            : V;
        return k ? [fe, B, k] : [fe, B];
      }),
    ];
  }
  function Lv(y, N = {}) {
    return Vv(y, {
      ...N,
      attributeNames: {
        ...N.attributeNames,
        class: "className",
        "stroke-width": "strokeWidth",
        "stroke-linecap": "strokeLinecap",
        "stroke-linejoin": "strokeLinejoin",
        "vector-effect": "vectorEffect",
      },
    });
  }
  const Qv = (y) => {
      if (y == null || typeof y != "object") return !1;
      for (const N in y)
        if (
          Object.prototype.hasOwnProperty.call(y, N) &&
          (N.startsWith("aria-") || N === "role" || N === "title") &&
          y[N] != null
        )
          return !0;
      return !1;
    },
    Xv = K.createContext({}),
    Zv = () => K.useContext(Xv),
    wv = K.forwardRef(
      (
        {
          color: y,
          size: N,
          width: G,
          height: d,
          strokeWidth: te,
          absoluteStrokeWidth: he,
          nonScalingStroke: ie,
          className: _e = "",
          children: ue,
          iconNode: Te = [],
          icon: x = { node: Te, aliases: [], size: 24 },
          ...T
        },
        R,
      ) => {
        const {
            size: fe = 24,
            strokeWidth: V = 2,
            absoluteStrokeWidth: k = !1,
            nonScalingStroke: B = !1,
            color: tt = "currentColor",
            className: Ae = "",
          } = Zv() ?? {},
          pt = Qv(T),
          [ee, Me, X = []] = Lv(x, {
            color: y ?? tt,
            width: G ?? N ?? fe,
            height: d ?? N ?? fe,
            strokeWidth: te ?? V,
            absoluteStrokeWidth: he ?? k,
            nonScalingStroke: ie ?? B,
            className: Ri(Ae, _e),
            hasA11yProp: pt,
            attributes: T,
          });
        return K.createElement(ee, { ref: R, ...Me }, [
          ...X.map(([F, Z]) => K.createElement(F, Z)),
          ...(Array.isArray(ue) ? ue : [ue]),
        ]);
      },
    );
  function Ge(y, N = [], G = []) {
    const d = typeof y == "string" ? Gv(y, N, G) : y,
      te = K.forwardRef(({ className: he, ...ie }, _e) =>
        K.createElement(wv, { ref: _e, icon: d, className: he, ...ie }),
      );
    return (d.name && (te.displayName = jv(d.name)), te);
  }
  const br = {
    name: "arrow-right",
    size: 24,
    node: [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
    ],
  };
  br.node;
  const an = Ge(br),
    pr = {
      name: "arrow-up-right",
      size: 24,
      node: [
        ["path", { d: "M7 7h10v10", key: "1tivn9" }],
        ["path", { d: "M7 17 17 7", key: "1vkiza" }],
      ],
    };
  pr.node;
  const $u = Ge(pr),
    Tr = {
      name: "bell",
      size: 24,
      node: [
        ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
        [
          "path",
          {
            d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
            key: "11g9vi",
          },
        ],
      ],
    };
  Tr.node;
  const Hi = Ge(Tr),
    Nr = {
      name: "calendar-days",
      size: 24,
      node: [
        ["path", { d: "M8 2v3", key: "1ioesn" }],
        ["path", { d: "M16 2v3", key: "otl347" }],
        [
          "rect",
          { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" },
        ],
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "M8 13h.01", key: "1sbv64" }],
        ["path", { d: "M12 13h.01", key: "y0uutt" }],
        ["path", { d: "M16 13h.01", key: "wip0gl" }],
        ["path", { d: "M8 17h.01", key: "p3bg7i" }],
        ["path", { d: "M12 17h.01", key: "p32p05" }],
        ["path", { d: "M16 17h.01", key: "ql8jdd" }],
      ],
    };
  Nr.node;
  const zr = Ge(Nr),
    _r = {
      name: "calendar-plus",
      size: 24,
      node: [
        ["path", { d: "M16 18h6", key: "987eiv" }],
        ["path", { d: "M16 2v3", key: "otl347" }],
        ["path", { d: "M19 15v6", key: "10aioa" }],
        [
          "path",
          {
            d: "M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3",
            key: "19px6g",
          },
        ],
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "M8 2v3", key: "1ioesn" }],
      ],
    };
  _r.node;
  const Kv = Ge(_r),
    Ar = {
      name: "chart-no-axes-column",
      size: 24,
      node: [
        ["path", { d: "M5 21v-6", key: "1hz6c0" }],
        ["path", { d: "M12 21V3", key: "1lcnhd" }],
        ["path", { d: "M19 21V9", key: "unv183" }],
      ],
      aliases: ["bar-chart-2"],
    };
  Ar.node;
  const Jv = Ge(Ar),
    Cr = {
      name: "check",
      size: 24,
      node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
    };
  Cr.node;
  const Dr = Ge(Cr),
    Or = {
      name: "chevron-down",
      size: 24,
      node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]],
    };
  Or.node;
  const kv = Ge(Or),
    Mr = {
      name: "chevron-left",
      size: 24,
      node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]],
    };
  Mr.node;
  const Wu = Ge(Mr),
    Rr = {
      name: "chevron-right",
      size: 24,
      node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
    };
  Rr.node;
  const Wn = Ge(Rr),
    Ur = {
      name: "clock-3",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 6v6h4", key: "135r8i" }],
      ],
    };
  Ur.node;
  const Fv = Ge(Ur),
    Hr = {
      name: "download",
      size: 24,
      node: [
        ["path", { d: "M12 15V3", key: "m9g1x1" }],
        [
          "path",
          { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" },
        ],
        ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }],
      ],
    };
  Hr.node;
  const $v = Ge(Hr),
    qr = {
      name: "lock-keyhole",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
        [
          "rect",
          {
            x: "3",
            y: "10",
            width: "18",
            height: "12",
            rx: "2",
            key: "6s8ecr",
          },
        ],
        ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }],
      ],
    };
  qr.node;
  const Br = Ge(qr),
    Yr = {
      name: "log-out",
      size: 24,
      node: [
        ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
        ["path", { d: "M21 12H9", key: "dn1m92" }],
        [
          "path",
          { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" },
        ],
      ],
    };
  Yr.node;
  const Gr = Ge(Yr),
    xr = {
      name: "moon",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
            key: "kfwtm",
          },
        ],
      ],
    };
  xr.node;
  const jr = Ge(xr),
    Vr = {
      name: "notebook-pen",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4",
            key: "re6nr2",
          },
        ],
        ["path", { d: "M2 6h4", key: "aawbzj" }],
        ["path", { d: "M2 10h4", key: "l0bgd4" }],
        ["path", { d: "M2 14h4", key: "1gsvsf" }],
        ["path", { d: "M2 18h4", key: "1bu2t1" }],
        [
          "path",
          {
            d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
            key: "pqwjuv",
          },
        ],
      ],
    };
  Vr.node;
  const Wv = Ge(Vr),
    Lr = {
      name: "pencil",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
            key: "1a8usu",
          },
        ],
        ["path", { d: "m15 5 4 4", key: "1mk7zo" }],
      ],
    };
  Lr.node;
  const Qr = Ge(Lr),
    Xr = {
      name: "plus",
      size: 24,
      node: [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }],
      ],
    };
  Xr.node;
  const In = Ge(Xr),
    Zr = {
      name: "settings-2",
      size: 24,
      node: [
        ["path", { d: "M14 17H5", key: "gfn3mx" }],
        ["path", { d: "M19 7h-9", key: "6i9tg" }],
        ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
        ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }],
      ],
    };
  Zr.node;
  const Iv = Ge(Zr),
    wr = {
      name: "shopping-bag",
      size: 24,
      node: [
        ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
        ["path", { d: "M3.103 6.034h17.794", key: "awc11p" }],
        [
          "path",
          {
            d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
            key: "o988cm",
          },
        ],
      ],
    };
  wr.node;
  const Pv = Ge(wr),
    Kr = {
      name: "sun",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
        ["path", { d: "M12 2v2", key: "tus03m" }],
        ["path", { d: "M12 20v2", key: "1lh1kg" }],
        ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
        ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
        ["path", { d: "M2 12h2", key: "1t8f8n" }],
        ["path", { d: "M20 12h2", key: "1q8mjw" }],
        ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
        ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }],
      ],
    };
  Kr.node;
  const Jr = Ge(Kr),
    kr = {
      name: "trash",
      size: 24,
      node: [
        ["path", { d: "M10 11v6", key: "nco0om" }],
        ["path", { d: "M14 11v6", key: "outv1u" }],
        [
          "path",
          { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" },
        ],
        ["path", { d: "M3 6h18", key: "d0wm0j" }],
        [
          "path",
          { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" },
        ],
      ],
      aliases: ["trash-2"],
    };
  kr.node;
  const Fr = Ge(kr),
    $r = {
      name: "trending-down",
      size: 24,
      node: [
        ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
        ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }],
      ],
    };
  $r.node;
  const eh = Ge($r),
    Wr = {
      name: "user-round",
      size: 24,
      node: [
        ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
        ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }],
      ],
      aliases: ["user-2"],
    };
  Wr.node;
  const th = Ge(Wr),
    Ir = {
      name: "users",
      size: 24,
      node: [
        [
          "path",
          { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" },
        ],
        ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
        ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
        ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
      ],
    };
  Ir.node;
  const lh = Ge(Ir),
    Pr = {
      name: "wallet",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
            key: "18etb6",
          },
        ],
        [
          "path",
          { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" },
        ],
      ],
    };
  Pr.node;
  const ah = Ge(Pr),
    es = {
      name: "x",
      size: 24,
      node: [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
      ],
    };
  es.node;
  const qi = Ge(es),
    Bi = new Date();
  Bi.setHours(12, 0, 0, 0);
  function Fe(y) {
    const N = new Date(Bi);
    return (N.setDate(N.getDate() + y), N);
  }
  const se = (y) => Fe(y).toLocaleDateString("sv-SE"),
    et = (y) =>
      Math.round((new Date(y + "T12:00:00").getTime() - Bi.getTime()) / 864e5),
    vt = (y, N = { weekday: "short", day: "numeric", month: "short" }) =>
      Fe(y).toLocaleDateString("pt-BR", N),
    aa = (y) =>
      y.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
    ts = {
      prices: [198, 198],
      hours: ["09:00", "10:30", "14:00", "16:30", "18:00", "20:00"],
      week: [1, 2, 3, 4, 5, 6],
      closed: [],
      gap: 15,
      lunchStart: "",
      lunchEnd: "",
      vacStart: "",
      vacEnd: "",
      whatsapp: "",
      address: "",
      policy: "",
    },
    Iu = { quiet: !1, check: !1, avoid: "", note: "", pressure: "", dim: !1 },
    Pu = (y) => Number(y.slice(0, 2)) * 60 + Number(y.slice(3)),
    nn = (y) => y.status !== "Cancelado" && y.status !== "Faltou";
  function Pn(y, N) {
    return (
      !(y.vacStart && se(N) >= y.vacStart && se(N) <= y.vacEnd) &&
      y.week.includes(Fe(N).getDay()) &&
      !y.closed.includes(se(N))
    );
  }
  function eu(y, N, G, d) {
    return (
      Pn(N, G) &&
      !(N.lunchStart && d < N.lunchEnd && Pu(d) + 60 > Pu(N.lunchStart)) &&
      N.hours.includes(d) &&
      !y.some(
        (te) =>
          te.day === G &&
          nn(te) &&
          Math.abs(Pu(te.time) - Pu(d)) < (te.service < 0 ? 60 : 60 + N.gap),
      )
    );
  }
  function ls(y, N, G, d = !1) {
    const te = Fe(y);
    te.setHours(+N.slice(0, 2), +N.slice(3));
    const he = (Te) => Te.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
      ie = G.replaceAll("\\", "\\\\")
        .replaceAll(",", "\\,")
        .replaceAll(";", "\\;")
        .replace(/[\r\n]+/g, "\\n"),
      _e = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//GP//Agenda//PT",
        "BEGIN:VEVENT",
        "UID:" + Date.now() + "@gp.local",
        "DTSTAMP:" + he(new Date()),
        "DTSTART:" + he(te),
        "DTEND:" + he(new Date(+te + (d ? 15 : 60) * 6e4)),
        "SUMMARY:" + ie,
        ...(d
          ? [
              "BEGIN:VALARM",
              "ACTION:DISPLAY",
              "TRIGGER:PT0M",
              "DESCRIPTION:Lembrete do espaço",
              "END:VALARM",
            ]
          : []),
        "END:VEVENT",
        "END:VCALENDAR",
        "",
      ].join(`\r
`),
      ue = document.createElement("a");
    ((ue.href = URL.createObjectURL(
      new Blob([_e], { type: "text/calendar;charset=utf-8" }),
    )),
      (ue.download = "agenda-" + se(y) + ".ics"),
      ue.click(),
      setTimeout(() => URL.revokeObjectURL(ue.href), 5e3));
  }
  const tu = [
      "Materiais de atendimento",
      "Compras para o espaço",
      "Despesas fixas",
      "Outros",
    ],
    as = (y) => Math.round(y * 100),
    Ra = (y) => aa(y / 100);
  function nh(y, N) {
    const G = Fe(y),
      d = G.getMonth(),
      te = G.getFullYear(),
      he = y - ((G.getDay() + 6) % 7),
      ie =
        N === 0
          ? y
          : N === 1
            ? he
            : et(
                se(y).slice(0, 4) +
                  (N === 2 ? se(y).slice(4, 7) : "-01") +
                  "-01",
              ),
      _e =
        N === 0
          ? y
          : N === 1
            ? he + 6
            : ie +
              (N === 2
                ? new Date(te, d + 1, 0).getDate()
                : new Date(te, 1, 29).getMonth() === 1
                  ? 366
                  : 365) -
              1;
    return { start: ie, end: _e };
  }
  function uh(y, N, G, d) {
    const te = (V) => V >= G && V <= d,
      he = y.filter((V) => te(V.day) && V.service >= 0),
      ie = y.filter(
        (V) =>
          V.service >= 0 &&
          V.status === "Realizado" &&
          V.paid &&
          te(et(V.paid)),
      ),
      _e = N.filter((V) => te(et(V.day))),
      ue = (V) => V.reduce((k, B) => k + as(B.price ?? 0), 0),
      Te = he.filter((V) => V.status === "Cancelado"),
      x = Te.filter(
        (V, k) =>
          Te.findLastIndex((B) => B.day === V.day && B.time === V.time) === k &&
          !he.some(
            (B) =>
              B.day === V.day &&
              B.time === V.time &&
              (nn(B) || B.status === "Faltou"),
          ),
      ),
      T = he.filter((V) => V.status === "Faltou"),
      R = ue(ie),
      fe = _e.reduce((V, k) => V + k.amount, 0);
    return {
      sessions: he,
      paid: ie,
      spend: _e,
      income: R,
      out: fe,
      profit: R - fe,
      loss: ue(x),
      lost: x,
      cancelled: Te,
      missed: T,
      absence: ue(T),
      pending: ue(he.filter((V) => V.status === "Realizado" && !V.paid)),
      expected: ue(he.filter((V) => !V.status)),
    };
  }
  const ec = (y) => vt(y, { day: "2-digit", month: "short" }),
    Yi = (y) => y.split("-").reverse().join("/"),
    ch = ["Pix", "Dinheiro", "Crédito", "Débito", "Transferência", "Outro"];
  function ih({ e: y, today: N, set: G }) {
    return c.createElement(
      "form",
      {
        className: "pay9",
        onSubmit: (d) => {
          d.preventDefault();
          const te = new FormData(d.currentTarget);
          G({
            paid: String(te.get("paid")),
            method: String(te.get("method")),
            status: "Realizado",
          });
        },
      },
      c.createElement(
        "h3",
        null,
        y.paid ? "Pagamento recebido" : "Registrar pagamento",
      ),
      c.createElement(
        "label",
        null,
        "Recebido em",
        c.createElement("input", {
          required: !0,
          type: "date",
          name: "paid",
          max: se(N),
          defaultValue: y.paid || se(N),
        }),
      ),
      c.createElement(
        "label",
        null,
        "Forma de pagamento",
        c.createElement(
          "select",
          { name: "method", defaultValue: y.method },
          ch.map((d) => c.createElement("option", { key: d }, d)),
        ),
      ),
      c.createElement(
        "button",
        { className: "primary" },
        y.paid ? "Atualizar pagamento" : "Marcar como pago",
      ),
      y.paid &&
        c.createElement(
          "button",
          {
            type: "button",
            onClick: () =>
              confirm("Remover este recebimento do caixa?") &&
              G({ paid: void 0, method: void 0 }),
          },
          "Voltar para pendente",
        ),
    );
  }
  function fh({
    visits: y,
    today: N,
    save: G,
    read: d,
    inspect: te,
    sidebar: he,
    notify: ie,
  }) {
    const [_e, ue] = K.useState(0),
      [Te, x] = K.useState(N),
      [T, R] = K.useState(0),
      [fe, V] = K.useState(() =>
        d("costs", [
          {
            id: 1,
            day: se(N),
            name: "Creme de massagem",
            kind: tu[0],
            amount: 4790,
            qty: 2,
            used: 1,
          },
          {
            id: 2,
            day: se(N - 4),
            name: "Toalhas novas",
            kind: tu[1],
            amount: 8990,
            qty: 0,
            used: 0,
          },
        ]),
      ),
      k = K.useRef(null),
      [B, tt] = K.useState(null),
      [Ae, pt] = K.useState("");
    K.useEffect(() => {
      G("costs", fe);
    }, [fe]);
    const { start: ee, end: Me } = nh(Te, _e),
      X = uh(y, fe, ee, Me),
      F =
        _e === 0
          ? vt(ee, { dateStyle: "long" })
          : _e === 1
            ? ec(ee) + " – " + ec(Me) + " " + Fe(Me).getFullYear()
            : _e === 2
              ? vt(ee, { month: "long", year: "numeric" })
              : String(Fe(ee).getFullYear());
    function Z(C, M = !1) {
      const D = fe.filter((j) => j.id !== C.id);
      (M || D.push(C), V(D));
    }
    function Ke(C) {
      (pt(""),
        tt(
          C ?? {
            id: Date.now(),
            name: "",
            day: se(Math.min(Me, N)),
            kind: tu[0],
            amount: 0,
            qty: 0,
            used: 0,
          },
        ),
        k.current?.showModal());
    }
    function $e(C) {
      if ((C.preventDefault(), !B)) return;
      const M = new FormData(C.currentTarget),
        D = String(M.get("name")).trim(),
        j = String(M.get("value")).trim().replace(",", "."),
        H = Number(M.get("qty"));
      if (!D || !/^\d{1,8}(\.\d{1,2})?$/.test(j) || Number(j) <= 0)
        return pt("Informe o item e o valor total, por exemplo 39,90.");
      const Ee = {
        ...B,
        name: D,
        kind: String(M.get("kind")),
        amount: as(Number(j)),
        day: String(M.get("day")),
        qty: H,
      };
      (Z(Ee), x(et(Ee.day)), R(1), k.current?.close(), ie("Gasto salvo"));
    }
    function We() {
      const C = [
          ["Data", "Tipo", "Descrição", "Forma", "Valor (R$)"],
          ...X.paid.map((D) => [
            D.paid,
            "Recebido",
            "Sessão " + Yi(se(D.day)) + " " + D.time,
            D.method,
            D.price.toFixed(2),
          ]),
          ...X.spend.map((D) => [
            D.day,
            D.kind,
            D.name,
            "",
            (-D.amount / 100).toFixed(2),
          ]),
          ...[
            ["Recebido", X.income],
            ["Gasto", X.out],
            ["Lucro de caixa", X.profit],
            ["Cancelamentos sem reposição", X.loss],
            ["Faltas", X.absence],
            ["A receber", X.pending],
          ].map(([D, j]) => [
            se(Me),
            "Resumo",
            D,
            "",
            (Number(j) / 100).toFixed(2),
          ]),
        ],
        M = document.createElement("a");
      ((M.href = URL.createObjectURL(
        new Blob(
          [
            "\uFEFF" +
              C.map((D) =>
                D.map(
                  (j, H) =>
                    '"' +
                    (H === 4
                      ? String(j).replace(".", ",")
                      : String(j).replace(/^([\s]*[=+@-])/, "'$1")
                    ).replaceAll('"', '""') +
                    '"',
                ).join(";"),
              ).join(`\r
`),
          ],
          { type: "text/csv;charset=utf-8" },
        ),
      )),
        (M.download = "caixa-" + se(ee) + "_" + se(Me) + ".csv"),
        M.click(),
        setTimeout(() => URL.revokeObjectURL(M.href), 2e3));
    }
    const Re = (C) =>
        C.length
          ? C.map((M, D) =>
              c.createElement(
                "button",
                { className: "row9", key: D, onClick: () => te(M) },
                c.createElement(
                  "span",
                  null,
                  M.name,
                  c.createElement(
                    "em",
                    null,
                    ec(M.day),
                    " · ",
                    M.time,
                    " ·",
                    " ",
                    M.paid
                      ? M.method + " em " + Yi(M.paid)
                      : M.status === "Realizado"
                        ? "A receber"
                        : M.status === "Cancelado"
                          ? X.lost.includes(M)
                            ? "Cancelado · sem reposição"
                            : "Cancelado · vaga reutilizada"
                          : M.status || "Agendado",
                  ),
                ),
                c.createElement("b", null, aa(M.price || 0)),
              ),
            )
          : c.createElement("p", null, "Sem sessões neste período."),
      ht = fe.filter((C) => C.qty > 0);
    return c.createElement(
      "div",
      { className: "fin9" },
      c.createElement(
        "div",
        { className: "fnav" },
        ["Resumo", "Gastos", "Estoque", "Sessões"].map((C, M) =>
          c.createElement(
            "button",
            { key: C, "aria-pressed": M === T, onClick: () => R(M) },
            C,
          ),
        ),
      ),
      c.createElement(
        "div",
        { className: "toolbar9" },
        T !== 2 &&
          c.createElement(
            c.Fragment,
            null,
            c.createElement(
              "div",
              { className: "segments" },
              ["Dia", "Semana", "Mês", "Ano"].map((C, M) =>
                c.createElement(
                  "button",
                  {
                    key: C,
                    "aria-pressed": _e === M,
                    onClick: () => {
                      (ue(M), N >= ee && N <= Me && x(N));
                    },
                  },
                  C,
                ),
              ),
            ),
            c.createElement(
              "div",
              { className: "period9" },
              c.createElement(
                "button",
                { "aria-label": "Período anterior", onClick: () => x(ee - 1) },
                c.createElement(Wu, null),
              ),
              c.createElement(
                "button",
                { title: "Voltar ao período atual", onClick: () => x(N) },
                F,
              ),
              c.createElement(
                "button",
                { "aria-label": "Período seguinte", onClick: () => x(Me + 1) },
                c.createElement(Wn, null),
              ),
            ),
            c.createElement(
              "button",
              {
                title: "Exportar CSV",
                "aria-label": "Exportar CSV",
                onClick: We,
              },
              c.createElement($v, null),
              " CSV",
            ),
          ),
        c.createElement(
          "button",
          { className: "primary", onClick: () => Ke() },
          c.createElement(In, null),
          " Novo gasto",
        ),
      ),
      T === 0 &&
        c.createElement(
          c.Fragment,
          null,
          c.createElement(
            "div",
            { className: "metrics9" },
            [
              ["Lucro de caixa", X.profit, ah],
              ["Recebido", X.income, $u],
              ["Gastos", X.out, Pv],
              ["Cancelamentos", X.loss, eh],
            ].map(([C, M, D], j) =>
              c.createElement(
                "button",
                {
                  key: C,
                  className: "panel",
                  onClick: () => R(j === 2 ? 1 : 3),
                },
                c.createElement("span", null, C, c.createElement(D, null)),
                c.createElement("strong", null, Ra(M)),
                c.createElement(
                  "em",
                  null,
                  [
                    X.profit < 0 ? "Saldo negativo" : "Recebido menos gastos",
                    X.paid.length === 1
                      ? "1 pagamento"
                      : X.paid.length + " pagamentos",
                    X.spend.length === 1
                      ? "1 lançamento"
                      : X.spend.length + " lançamentos",
                    X.lost.length + " sem reposição",
                  ][j],
                ),
              ),
            ),
          ),
          c.createElement(
            "div",
            { className: "deskGrid" },
            c.createElement(
              "div",
              { className: "deskSide" },
              c.createElement(
                "section",
                { className: "panel" },
                c.createElement("h3", null, "Movimento de caixa"),
                ["Recebimentos", "Despesas"].map((C, M) => {
                  const D = M ? X.out : X.income;
                  return c.createElement(
                    "div",
                    { className: "bar9", key: C },
                    c.createElement(
                      "span",
                      null,
                      C,
                      c.createElement("b", null, Ra(D)),
                    ),
                    c.createElement(
                      "div",
                      null,
                      c.createElement("i", {
                        style: {
                          width: (D / Math.max(X.income, X.out, 1)) * 100 + "%",
                        },
                      }),
                    ),
                  );
                }),
                c.createElement(
                  "p",
                  null,
                  "O lucro considera os pagamentos recebidos e as compras pagas no período. Inclua todos os custos para aproximar o resultado do lucro real.",
                ),
              ),
              c.createElement(
                "section",
                { className: "panel" },
                c.createElement("h3", null, "Resultado da agenda"),
                c.createElement(
                  "p",
                  null,
                  X.sessions.filter((C) => !C.status).length,
                  " agendadas ·",
                  " ",
                  X.sessions.filter((C) => C.status === "Realizado").length,
                  " ",
                  "realizadas · ",
                  X.missed.length,
                  " faltas",
                ),
                [
                  "Previsto em sessões agendadas",
                  "Realizado, a receber",
                  "Cancelamentos sem reposição",
                  "Faltas",
                ].map((C, M) =>
                  c.createElement(
                    "button",
                    { className: "row9", key: C, onClick: () => R(3) },
                    C,
                    c.createElement(
                      "b",
                      null,
                      Ra([X.expected, X.pending, X.loss, X.absence][M]),
                    ),
                  ),
                ),
                c.createElement(
                  "p",
                  null,
                  X.cancelled.length === 1
                    ? "1 cancelamento"
                    : X.cancelled.length + " cancelamentos",
                  " ",
                  "no período. Estimamos a receita em risco pelo último cancelamento de cada horário que continua vago. Faltas ficam separadas. Nenhum dos dois valores é descontado do caixa.",
                ),
              ),
              c.createElement(
                "section",
                { className: "panel" },
                c.createElement("h3", null, "Gastos por categoria"),
                tu.map((C) =>
                  c.createElement(
                    "button",
                    { className: "row9", key: C, onClick: () => R(1) },
                    C,
                    c.createElement(
                      "b",
                      null,
                      Ra(
                        X.spend
                          .filter((M) => M.kind === C)
                          .reduce((M, D) => M + D.amount, 0),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            c.createElement(
              "div",
              { className: "deskSide" },
              he,
              c.createElement(
                "section",
                { className: "panel" },
                c.createElement("h3", null, "Estoque baixo"),
                ht.some((C) => C.qty - C.used <= 1)
                  ? ht
                      .filter((C) => C.qty - C.used <= 1)
                      .map((C) =>
                        c.createElement(
                          "button",
                          { key: C.id, className: "row9", onClick: () => R(2) },
                          C.name,
                          c.createElement("b", null, C.qty - C.used, " un."),
                        ),
                      )
                  : c.createElement("p", null, "Sem alertas de reposição."),
              ),
            ),
          ),
        ),
      T === 1 &&
        c.createElement(
          "section",
          { className: "panel" },
          c.createElement("h3", null, "Gastos · ", Ra(X.out)),
          c.createElement(
            "p",
            null,
            "Selecione uma compra para editar ou excluir.",
          ),
          !X.spend.length &&
            c.createElement("p", null, "Nenhum gasto registrado no período."),
          X.spend
            .sort((C, M) => M.day.localeCompare(C.day))
            .map((C) =>
              c.createElement(
                "button",
                { key: C.id, className: "row9", onClick: () => Ke(C) },
                c.createElement(
                  "span",
                  null,
                  C.name,
                  c.createElement("em", null, Yi(C.day), " · ", C.kind),
                ),
                c.createElement("b", null, Ra(C.amount)),
              ),
            ),
        ),
      T === 2 &&
        c.createElement(
          "section",
          { className: "panel" },
          c.createElement("h3", null, "Materiais em estoque"),
          c.createElement(
            "p",
            null,
            "Todos os períodos, por compra. Registre o uso de cada unidade. Com uma ou nenhuma unidade restante, o lote aparece em estoque baixo.",
          ),
          !ht.length &&
            c.createElement(
              "p",
              null,
              "Preencha a quantidade em Novo gasto para começar.",
            ),
          ht.map((C) =>
            c.createElement(
              "div",
              { className: "row9", key: C.id },
              c.createElement(
                "button",
                { onClick: () => Ke(C) },
                C.name,
                " · ",
                ec(et(C.day)),
              ),
              c.createElement(
                "div",
                { className: "checks" },
                c.createElement(
                  "button",
                  {
                    disabled: C.used >= C.qty,
                    "aria-label": "Usar unidade",
                    onClick: () => Z({ ...C, used: C.used + 1 }),
                  },
                  "−",
                ),
                C.qty - C.used,
                " / ",
                C.qty,
                c.createElement(
                  "button",
                  {
                    disabled: !C.used,
                    "aria-label": "Devolver unidade",
                    onClick: () => Z({ ...C, used: C.used - 1 }),
                  },
                  "+",
                ),
              ),
            ),
          ),
        ),
      T === 3 &&
        c.createElement(
          "div",
          { className: "deskSide" },
          c.createElement(
            "section",
            { className: "panel" },
            c.createElement(
              "h3",
              null,
              "Pagamentos recebidos · ",
              Ra(X.income),
            ),
            Re(X.paid),
          ),
          c.createElement(
            "section",
            { className: "panel" },
            c.createElement("h3", null, "Sessões por data de atendimento"),
            c.createElement(
              "p",
              null,
              "Selecione uma sessão para atualizar a situação ou registrar o pagamento.",
            ),
            Re(X.sessions),
          ),
        ),
      c.createElement(
        "dialog",
        { ref: k, "aria-label": "Gasto", onClose: () => tt(null) },
        B &&
          c.createElement(
            "form",
            { className: "sheet", onSubmit: $e },
            c.createElement(
              "button",
              {
                type: "button",
                "aria-label": "Fechar",
                onClick: () => k.current?.close(),
              },
              c.createElement(qi, null),
            ),
            c.createElement(
              "h3",
              null,
              B.amount ? "Editar gasto" : "Novo gasto",
            ),
            c.createElement(
              "label",
              null,
              "O que foi comprado?",
              c.createElement("input", {
                name: "name",
                maxLength: 80,
                required: !0,
                defaultValue: B.name,
                placeholder: "Ex. creme de massagem",
              }),
            ),
            c.createElement(
              "label",
              null,
              "Categoria",
              c.createElement(
                "select",
                { name: "kind", defaultValue: B.kind },
                tu.map((C) => c.createElement("option", { key: C }, C)),
              ),
            ),
            c.createElement(
              "label",
              null,
              "Total pago (R$)",
              c.createElement("input", {
                name: "value",
                inputMode: "decimal",
                required: !0,
                defaultValue: B.amount
                  ? (B.amount / 100).toFixed(2).replace(".", ",")
                  : "",
                placeholder: "0,00",
              }),
            ),
            c.createElement(
              "label",
              null,
              "Data do pagamento",
              c.createElement("input", {
                name: "day",
                type: "date",
                max: se(N),
                required: !0,
                defaultValue: B.day,
              }),
            ),
            c.createElement(
              "label",
              null,
              "Unidades compradas para estoque (opcional)",
              c.createElement("input", {
                name: "qty",
                type: "number",
                min: B.used,
                max: "99999",
                defaultValue: B.qty || "",
                required: B.used > 0,
                placeholder: "Deixe vazio para não controlar",
              }),
            ),
            Ae && c.createElement("p", { role: "alert" }, Ae),
            c.createElement(
              "div",
              { className: "checks" },
              c.createElement(
                "button",
                { className: "primary" },
                "Salvar gasto",
              ),
              !!B.amount &&
                c.createElement(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      confirm(
                        "Excluir gasto e o respectivo lote do estoque?",
                      ) && (Z(B, !0), k.current?.close(), ie("Gasto excluído"));
                    },
                  },
                  "Excluir gasto",
                ),
            ),
          ),
      ),
    );
  }
  const ns = ["Agenda", "Notas", "Clientes", "Painel", "Ajustes"],
    oh = [zr, Wv, lh, Jv, Iv],
    us = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
    rh = (y) => vt(y, { month: "long", year: "numeric" }),
    Gi = (y, N = 0) => Array.from({ length: y }, (G, d) => N + d),
    sh = (y, N) => y.day - N.day || y.time.localeCompare(N.time);
  function mh({
    entries: y,
    waiting: N,
    setWaiting: G,
    update: d,
    config: te,
    setConfig: he,
    services: ie,
    read: _e,
    save: ue,
    notes: Te,
    dark: x,
    theme: T,
    logo: R,
    storageError: fe,
  }) {
    const V = y,
      k = te,
      [B, tt] = K.useState(3),
      [Ae, pt] = K.useState("Dia"),
      [ee, Me] = K.useState(0),
      [X, F] = K.useState(""),
      [Z, Ke] = K.useState(""),
      [$e, We] = K.useState("Pendentes"),
      [Re, ht] = K.useState(() => _e("notes", [])),
      [C, M] = K.useState(null),
      [D, j] = K.useState(""),
      [H, Ee] = K.useState(null),
      [P, rt] = K.useState(""),
      [Qe, Dt] = K.useState(new Date()),
      m = K.useRef(null),
      A = et(Qe.toLocaleDateString("sv-SE")),
      Q = Qe.toTimeString().slice(0, 5),
      w = Re.filter((r) => !r.done).sort(
        (r, q) =>
          +!!q.pinned - +!!r.pinned ||
          ((r.due || "z") + r.at).localeCompare((q.due || "z") + q.at),
      ),
      de = w.filter((r) => r.due && r.due <= se(A)),
      me = de.filter((r) => r.due + r.at <= se(A) + Q),
      le = w.filter(
        (r) => r.due && (r.due === se(ee) || (A === ee && r.due < se(A))),
      );
    (K.useEffect(() => {
      const r = setInterval(() => Dt(new Date()), 15e3);
      return () => clearInterval(r);
    }, []),
      K.useEffect(() => {
        if (!X) return;
        const r = setTimeout(() => F(""), 3e3);
        return () => clearTimeout(r);
      }, [X]));
    function Y(r) {
      (tt(r), r === 3 && Me(A), Ke(""), window.scrollTo(0, 0));
    }
    function I(r) {
      (Me(r), pt("Dia"), Y(0));
    }
    function st(r, q, ne = "") {
      (M(r), Ee(q), j(ne), rt(""), m.current?.showModal());
    }
    function Xt() {
      (m.current?.close(), M(null), Ee(null), j(""));
    }
    function Xe(r) {
      st(
        r || {
          id: Date.now(),
          created: se(ee),
          text: "",
          due: "",
          at: "09:00",
          done: !1,
        },
        null,
      );
    }
    function Je(r, q = !1) {
      const ne = Re.filter((De) => De.id !== r.id);
      if (
        (q || ne.unshift(r),
        r.done &&
          !q &&
          r.due &&
          r.repeat &&
          r.repeat !== "Nunca" &&
          !Re.some((De) => De.origin === r.id) &&
          !Re.find((De) => De.id === r.id)?.done)
      ) {
        const De = Fe(et(r.due));
        if (r.repeat === "Mensal") {
          const ll = De.getDate();
          (De.setMonth(De.getMonth() + 1, 1),
            De.setDate(
              Math.min(
                ll,
                new Date(De.getFullYear(), De.getMonth() + 1, 0).getDate(),
              ),
            ));
        } else De.setDate(De.getDate() + (r.repeat === "Semanal" ? 7 : 1));
        ne.unshift({
          ...r,
          id: Date.now(),
          origin: r.id,
          done: !1,
          created: se(A),
          due: De.toLocaleDateString("sv-SE"),
        });
      }
      (ht(ne), ue("notes", ne));
    }
    function Ze(r) {
      if ((r.preventDefault(), !C?.text.trim()))
        return rt("Escreva a nota antes de salvar.");
      (Je({ ...C, text: C.text.trim() }),
        We(C.done ? "Concluídas" : "Pendentes"),
        Ke(""),
        Xt(),
        F("Nota salva"));
    }
    function Ne(r) {
      const q = r.due && r.due + r.at <= se(A) + Q;
      return c.createElement(
        "div",
        { className: "memo", key: r.id },
        c.createElement(
          "div",
          { className: "between" },
          c.createElement(
            "button",
            {
              className: "mark",
              "aria-label": r.done ? "Reabrir nota" : "Concluir nota",
              onClick: () => {
                (Je({ ...r, done: !r.done }),
                  F(r.done ? "Nota reaberta" : "Nota concluída"));
              },
            },
            r.done && c.createElement(Dr, null),
          ),
          c.createElement(
            "button",
            { className: "memoTitle", onClick: () => Xe(r) },
            r.text,
          ),
          c.createElement(
            "button",
            { "aria-label": "Editar nota", onClick: () => Xe(r) },
            c.createElement(Qr, null),
          ),
        ),
        c.createElement(
          "div",
          { className: "memoInfo" },
          r.pinned ? "Fixada · " : "",
          r.category || "Geral",
          " · ",
          vt(et(r.created)),
          " ",
          r.repeat && r.repeat !== "Nunca" && r.due ? " · " + r.repeat : "",
        ),
        r.due &&
          c.createElement(
            "div",
            { className: "memoDue " + (q && !r.done ? "late" : "") },
            c.createElement(Hi, null),
            r.due === se(A) ? "Hoje" : vt(et(r.due)),
            " às ",
            r.at,
            c.createElement(
              "button",
              {
                title: "Exportar para o calendário",
                "aria-label": "Exportar lembrete",
                onClick: () => ls(et(r.due), r.at, r.text, !0),
              },
              c.createElement(Kv, null),
            ),
          ),
      );
    }
    const Se = V.filter((r) => r.service >= 0).sort(sh),
      Mt = (r) => Se.filter((q) => q.day === r && nn(q)),
      mt = Mt(ee),
      nt = Se.find(
        (r) =>
          nn(r) && !r.status && (r.day > A || (r.day === A && r.time >= Q)),
      ),
      dl = (r) =>
        r.reduce((q, ne) => q + (ne.price ?? k.prices[ne.service]), 0);
    se(ee).slice(0, 7);
    const Rt = ee - Fe(ee).getDate() + 1,
      Ll = new Date(Fe(ee).getFullYear(), Fe(ee).getMonth() + 1, 0).getDate(),
      Zt = ee - ((Fe(ee).getDay() + 6) % 7),
      wt = Ae === "Semana" ? Gi(7, Zt) : Gi(Ll, Rt);
    function zl(r) {
      Me(
        B === 3 || Ae === "Mês"
          ? r > 0
            ? Rt + Ll
            : Rt - 1
          : ee + r * (Ae === "Semana" ? 7 : 1),
      );
    }
    const Ut = c.createElement(
        "div",
        { className: "between datebar" },
        c.createElement(
          "div",
          null,
          c.createElement(
            "button",
            { "aria-label": "Anterior", onClick: () => zl(-1) },
            c.createElement(Wu, null),
          ),
          c.createElement(
            "button",
            { "aria-label": "Próximo", onClick: () => zl(1) },
            c.createElement(Wn, null),
          ),
        ),
        c.createElement(
          "strong",
          null,
          Ae === "Mês" || B === 3
            ? rh(ee)
            : Ae === "Semana"
              ? vt(Zt, { day: "numeric", month: "short" }) +
                " – " +
                vt(Zt + 6, { day: "numeric", month: "short" })
              : vt(ee, {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }),
        ),
        c.createElement(
          "button",
          { className: "plain", onClick: () => Me(A) },
          "Hoje",
        ),
      ),
      tl = Array.from(
        new Set([
          ...k.hours,
          ...V.filter((r) => r.day === ee && nn(r)).map((r) => r.time),
        ]),
      ).sort();
    function _l(r, q) {
      if (
        q === "Reabrir" &&
        r.status !== "Realizado" &&
        !eu(
          V.filter((ne) => ne !== r),
          k,
          r.day,
          r.time,
        )
      )
        return rt("O horário já está ocupado ou indisponível.");
      (d(
        V.map((ne) =>
          ne === r ? { ...ne, status: q === "Reabrir" ? void 0 : q } : ne,
        ),
      ),
        Xt(),
        F("Agenda atualizada"));
    }
    function vl(r) {
      r.preventDefault();
      const q = new FormData(r.currentTarget),
        ne = String(q.get("time")),
        De = String(q.get("client")).trim(),
        ll = Number(q.get("service"));
      if (!De || !eu(V, k, ee, ne)) return rt("Confira o apelido e o horário.");
      (d([
        ...V,
        {
          name: De,
          time: ne,
          day: ee,
          manual: !0,
          service: ll,
          price: k.prices[ll],
        },
      ]),
        Xt(),
        F("Horário reservado"));
    }
    function Kt(r) {
      const q = V.find(
        (ne) => ne.service < 0 && ne.day === ee && ne.time === r,
      );
      d(
        q
          ? V.filter((ne) => ne !== q)
          : [...V, { name: "Bloqueado", service: -1, day: ee, time: r }],
      );
    }
    function na(r) {
      (he(r), ue("settings", r), F("Configurações salvas"));
    }
    function Ua() {
      const r = se(ee);
      na({
        ...k,
        closed: k.closed.includes(r)
          ? k.closed.filter((q) => q !== r)
          : [...k.closed, r],
      });
    }
    const hl = k.hours.filter((r) => eu(V, k, ee, r)),
      [Al, yl] = K.useState("");
    function ut(r) {
      r.preventDefault();
      const q = new FormData(r.currentTarget),
        ne = (lt) => String(q.get(lt)).trim(),
        De = [
          ...new Set(
            ne("hours")
              .split(/[,\s]+/)
              .filter(Boolean),
          ),
        ].sort(),
        ll = q.getAll("week").map(Number);
      if (
        !ll.length ||
        !De.length ||
        De.some((lt) => !/^([01]\d|2[0-2]):[0-5]\d$/.test(lt))
      )
        return yl("Selecione dias e horários válidos, como 09:00, 14:30.");
      const Cl = ne("whatsapp").replace(/\D/g, "");
      if (Cl && !/^55\d{10,11}$/.test(Cl))
        return yl("Inclua 55, DDD e número.");
      yl("");
      const v = ne("lunchStart"),
        O = ne("lunchEnd"),
        $ = ne("vacStart"),
        je = ne("vacEnd");
      if ((v || O) && (!v || !O || O <= v))
        return yl("Confira o início e o fim do intervalo.");
      if (($ || je) && (!$ || !je || je < $))
        return yl("Confira as duas datas das férias.");
      na({
        ...k,
        lunchStart: v,
        lunchEnd: O,
        vacStart: $,
        vacEnd: je,
        week: ll,
        hours: De,
        prices: [+ne("p0"), +ne("p1")],
        gap: +ne("gap"),
        whatsapp: Cl,
        address: ne("address"),
        policy: ne("policy"),
      });
    }
    const cn = c.createElement(
      "div",
      { className: "deskSide" },
      c.createElement(
        "div",
        { className: "panel" },
        c.createElement(
          "div",
          { className: "between" },
          c.createElement("h3", null, "Próximo cliente"),
          c.createElement(Fv, null),
        ),
        nt
          ? c.createElement(
              "button",
              { className: "next", onClick: () => I(nt.day) },
              c.createElement("b", null, nt.name),
              vt(nt.day),
              " · ",
              nt.time,
              c.createElement("span", null, ie[nt.service]),
            )
          : c.createElement("p", null, "Sem sessões futuras."),
      ),
      c.createElement(
        "div",
        { className: "panel paper" },
        c.createElement(
          "div",
          { className: "between" },
          c.createElement("h3", null, "Lembretes"),
          c.createElement(
            "button",
            { "aria-label": "Nova nota", onClick: () => Xe() },
            c.createElement(In, null),
          ),
        ),
        le.length
          ? le.map(Ne)
          : c.createElement("p", null, "Nenhum lembrete para ", vt(ee), "."),
        c.createElement(
          "button",
          { className: "plain", onClick: () => Y(1) },
          "Abrir bloco de notas",
        ),
      ),
    );
    return c.createElement(
      "div",
      { className: "desk" },
      c.createElement(
        "div",
        { className: "rail" },
        R,
        c.createElement(
          "div",
          { className: "tabs8" },
          [3, 0, 1, 2, 4].map((r) => {
            const q = ns[r],
              ne = oh[r];
            return c.createElement(
              "button",
              { key: q, "aria-current": B === r, onClick: () => Y(r) },
              c.createElement(ne, null),
              q,
              r === 1 &&
                de.length > 0 &&
                c.createElement("sup", null, de.length),
            );
          }),
        ),
        c.createElement(
          "a",
          { href: "#inicio" },
          c.createElement(Gr, null),
          "Sair",
        ),
      ),
      c.createElement(
        "div",
        { className: "work" },
        c.createElement(
          "div",
          { className: "between" },
          c.createElement(
            "div",
            null,
            c.createElement("small", null, "Guilherme Pinheiro"),
            c.createElement(
              "h1",
              null,
              B === 0
                ? "Minha agenda"
                : B === 1
                  ? "Bloco de notas"
                  : B === 3
                    ? "Visão geral"
                    : ns[B],
            ),
          ),
          c.createElement(
            "div",
            null,
            c.createElement(
              "button",
              { "aria-label": "Trocar tema", onClick: () => T(!x) },
              x ? c.createElement(Jr, null) : c.createElement(jr, null),
            ),
            B === 0 &&
              c.createElement(
                "button",
                {
                  className: "primary",
                  disabled: !hl.length,
                  onClick: () => st(null, null, hl[0]),
                },
                c.createElement(In, null),
                "Agendar",
              ),
            B === 1 &&
              c.createElement(
                "button",
                { className: "primary", onClick: () => Xe() },
                c.createElement(In, null),
                "Nova nota",
              ),
          ),
        ),
        B === 3 &&
          c.createElement(
            "div",
            { className: "welcome9" },
            c.createElement(
              "button",
              { onClick: () => I(A) },
              "Hoje · ",
              Mt(A).length,
              " ",
              Mt(A).length === 1 ? "sessão" : "sessões",
              " na agenda",
            ),
            c.createElement(
              "button",
              {
                onClick: () => {
                  (We("Pendentes"), Y(1));
                },
              },
              w.length === 1
                ? "1 nota pendente"
                : w.length + " notas pendentes",
            ),
          ),
        c.createElement(
          "div",
          { "aria-live": "polite" },
          B !== 1 &&
            me.length > 0 &&
            c.createElement(
              "button",
              {
                className: "alert8",
                onClick: () => {
                  (We("Pendentes"), Y(1));
                },
              },
              c.createElement(Hi, null),
              " ",
              me.length === 1
                ? "1 lembrete pendente"
                : me.length + " lembretes pendentes",
              " ",
              "· Ver notas",
            ),
        ),
        fe &&
          c.createElement(
            "p",
            { role: "alert" },
            "Armazenamento indisponível. As alterações serão perdidas.",
          ),
        B === 0 &&
          c.createElement(
            c.Fragment,
            null,
            c.createElement(
              "div",
              { className: "segments" },
              ["Dia", "Semana", "Mês"].map((r) =>
                c.createElement(
                  "button",
                  { key: r, "aria-pressed": Ae === r, onClick: () => pt(r) },
                  r,
                ),
              ),
            ),
            c.createElement(
              "div",
              { className: "deskGrid" },
              c.createElement(
                "div",
                { className: "panel" },
                Ut,
                Ae === "Dia"
                  ? c.createElement(
                      c.Fragment,
                      null,
                      c.createElement(
                        "div",
                        { className: "stats8" },
                        mt.length,
                        " sessões · ",
                        hl.length,
                        " livres ·",
                        " ",
                        aa(dl(mt)),
                        " em sessões",
                        c.createElement(
                          "div",
                          null,
                          c.createElement(
                            "button",
                            { onClick: Ua },
                            k.closed.includes(se(ee))
                              ? "Retirar bloqueio"
                              : "Bloquear vagas do dia",
                          ),
                        ),
                      ),
                      !Pn(k, ee) &&
                        c.createElement(
                          "p",
                          null,
                          "Dia fechado para novas reservas.",
                        ),
                      tl.map((r) => {
                        const q = V.find(
                            (De) => De.day === ee && De.time === r && nn(De),
                          ),
                          ne = hl.includes(r);
                        return c.createElement(
                          "div",
                          { key: r, className: "line8" },
                          c.createElement("time", null, r),
                          q && q.service >= 0
                            ? c.createElement(
                                "button",
                                {
                                  className: "visit",
                                  onClick: () => st(null, q),
                                },
                                c.createElement(
                                  "span",
                                  null,
                                  c.createElement("b", null, q.name),
                                  ie[q.service],
                                ),
                                c.createElement(
                                  "em",
                                  null,
                                  q.status || "Agendado",
                                ),
                                c.createElement(Wn, null),
                              )
                            : q
                              ? c.createElement(
                                  "button",
                                  { onClick: () => Kt(r) },
                                  c.createElement(Br, null),
                                  "Liberar",
                                )
                              : ne
                                ? c.createElement(
                                    "div",
                                    { className: "between" },
                                    c.createElement(
                                      "button",
                                      { onClick: () => st(null, null, r) },
                                      c.createElement(In, null),
                                      "Livre",
                                    ),
                                    c.createElement(
                                      "button",
                                      {
                                        "aria-label": "Bloquear " + r,
                                        onClick: () => Kt(r),
                                      },
                                      c.createElement(Br, null),
                                    ),
                                  )
                                : c.createElement("span", null, "Indisponível"),
                        );
                      }),
                    )
                  : c.createElement(
                      "div",
                      { className: Ae === "Mês" ? "month8" : "week8" },
                      Ae === "Mês" &&
                        c.createElement(
                          c.Fragment,
                          null,
                          [1, 2, 3, 4, 5, 6, 0].map((r) =>
                            c.createElement("b", { key: r }, us[r]),
                          ),
                          Gi((Fe(Rt).getDay() + 6) % 7).map((r) =>
                            c.createElement("span", { key: "pad" + r }),
                          ),
                        ),
                      wt.map((r) =>
                        c.createElement(
                          "button",
                          {
                            key: r,
                            "aria-current": A === r,
                            onClick: () => I(r),
                          },
                          c.createElement(
                            "b",
                            null,
                            Ae === "Mês" ? Fe(r).getDate() : vt(r),
                          ),
                          c.createElement(
                            "span",
                            null,
                            Mt(r).length
                              ? Ae === "Mês"
                                ? Mt(r).length
                                : Mt(r).length + " sessões"
                              : Pn(k, r)
                                ? "–"
                                : "Folga",
                          ),
                          w.some((q) => q.due === se(r)) &&
                            c.createElement(Hi, null),
                        ),
                      ),
                    ),
              ),
              cn,
            ),
          ),
        B === 1 &&
          c.createElement(
            c.Fragment,
            null,
            c.createElement(
              "p",
              null,
              "Notas de trabalho salvas neste navegador. Evite informações pessoais de clientes.",
            ),
            c.createElement("input", {
              type: "search",
              placeholder: "Pesquisar notas ou categorias",
              "aria-label": "Pesquisar notas ou categorias",
              value: Z,
              onChange: (r) => Ke(r.target.value),
            }),
            c.createElement(
              "div",
              { className: "segments" },
              ["Pendentes", "Concluídas", "Todas"].map((r) =>
                c.createElement(
                  "button",
                  { key: r, "aria-pressed": $e === r, onClick: () => We(r) },
                  r,
                ),
              ),
            ),
            c.createElement(
              "div",
              { className: "noteList" },
              [...w, ...Re.filter((r) => r.done)]
                .filter(
                  (r) =>
                    ($e === "Todas" || r.done === ($e === "Concluídas")) &&
                    (r.text + " " + (r.category || "Geral"))
                      .toLowerCase()
                      .includes(Z.toLowerCase()),
                )
                .map(Ne),
            ),
          ),
        B === 2 &&
          c.createElement(
            "div",
            { className: "panel" },
            c.createElement("h3", null, "Lista de espera"),
            N.length === 0
              ? c.createElement("p", null, "Ninguém aguardando vaga.")
              : N.map((r) =>
                  c.createElement(
                    "div",
                    { key: r.id, className: "row9" },
                    c.createElement(
                      "button",
                      { onClick: () => I(et(r.day)) },
                      r.user,
                      " · ",
                      vt(et(r.day)),
                      " · ",
                      ie[r.service],
                    ),
                    c.createElement(
                      "button",
                      { onClick: () => G(N.filter((q) => q.id !== r.id)) },
                      "Remover",
                    ),
                  ),
                ),
            c.createElement("h3", null, "Histórico"),
            c.createElement("input", {
              type: "search",
              "aria-label": "Buscar clientes",
              placeholder: "Buscar por apelido",
              value: Z,
              onChange: (r) => Ke(r.target.value),
            }),
            Array.from(new Set(Se.map((r) => r.name)))
              .filter((r) => r.toLowerCase().includes(Z.toLowerCase()))
              .map((r) =>
                c.createElement(
                  "details",
                  { key: r },
                  c.createElement(
                    "summary",
                    null,
                    r,
                    " · ",
                    Se.filter((q) => q.name === r).length,
                    " registros",
                  ),
                  Se.filter((q) => q.name === r).map((q, ne) =>
                    c.createElement(
                      "button",
                      {
                        className: "record",
                        key: ne,
                        onClick: () => st(null, q),
                      },
                      se(q.day).split("-").reverse().join("/"),
                      " · ",
                      q.time,
                      " ",
                      "· ",
                      ie[q.service],
                      " · ",
                      q.status || "Agendado",
                    ),
                  ),
                ),
              ),
          ),
        B === 3 &&
          c.createElement(fh, {
            visits: Se,
            today: A,
            save: ue,
            read: _e,
            inspect: (r) => st(null, r),
            sidebar: cn,
            notify: F,
          }),
        B === 4 &&
          c.createElement(
            "form",
            { className: "panel", onSubmit: ut },
            c.createElement("h3", null, "Atendimento"),
            c.createElement(
              "p",
              null,
              "Novas regras valem para as próximas marcações. Reservas existentes são preservadas.",
            ),
            c.createElement(
              "div",
              { className: "checks" },
              us.map((r, q) =>
                c.createElement(
                  "label",
                  { key: r },
                  c.createElement("input", {
                    name: "week",
                    type: "checkbox",
                    value: q,
                    defaultChecked: k.week.includes(q),
                  }),
                  r,
                ),
              ),
            ),
            c.createElement(
              "label",
              null,
              "Inícios das sessões (separe por vírgula)",
              c.createElement("input", {
                required: !0,
                name: "hours",
                defaultValue: k.hours.join(", "),
              }),
            ),
            c.createElement(
              "label",
              null,
              "Intervalo mínimo após cada sessão, em minutos",
              c.createElement("input", {
                type: "number",
                name: "gap",
                min: 0,
                max: 180,
                required: !0,
                defaultValue: k.gap,
              }),
            ),
            ie.map((r, q) =>
              c.createElement(
                "label",
                { key: q },
                r,
                " · R$",
                c.createElement("input", {
                  name: "p" + q,
                  required: !0,
                  type: "number",
                  min: "0",
                  step: ".01",
                  defaultValue: k.prices[q],
                }),
              ),
            ),
            c.createElement("h3", null, "Pausas e férias"),
            c.createElement(
              "p",
              null,
              "Deixe os dois campos em branco para desativar cada período.",
            ),
            c.createElement(
              "div",
              { className: "pair9" },
              ["lunchStart", "lunchEnd", "vacStart", "vacEnd"].map((r, q) =>
                c.createElement(
                  "label",
                  { key: r },
                  [
                    "Pausa a partir de",
                    "Retorno da pausa",
                    "Primeiro dia de férias",
                    "Último dia de férias",
                  ][q],
                  c.createElement("input", {
                    type: q < 2 ? "time" : "date",
                    name: r,
                    defaultValue: k[r],
                  }),
                ),
              ),
            ),
            c.createElement("h3", null, "Contato e cancelamento"),
            c.createElement(
              "label",
              null,
              "WhatsApp com 55 e DDD",
              c.createElement("input", {
                name: "whatsapp",
                type: "tel",
                defaultValue: k.whatsapp,
              }),
            ),
            c.createElement(
              "label",
              null,
              "Endereço para o mapa",
              c.createElement("input", {
                name: "address",
                defaultValue: k.address,
              }),
            ),
            c.createElement(
              "label",
              null,
              "Política de cancelamento",
              c.createElement("textarea", {
                name: "policy",
                defaultValue: k.policy,
              }),
            ),
            Al && c.createElement("p", { role: "alert" }, Al),
            c.createElement(
              "button",
              { className: "primary" },
              "Salvar ajustes",
            ),
          ),
        c.createElement(
          "p",
          { className: "demo" },
          "Demonstração local · Use apenas dados fictícios.",
        ),
        X && c.createElement("div", { className: "toast8", role: "status" }, X),
      ),
      c.createElement(
        "dialog",
        { ref: m, onCancel: Xt, "aria-label": "Detalhes" },
        c.createElement(
          "div",
          { className: "sheet" },
          c.createElement(
            "button",
            { "aria-label": "Fechar", onClick: Xt },
            c.createElement(qi, null),
          ),
          C
            ? c.createElement(
                "form",
                { onSubmit: Ze },
                c.createElement("h3", null, "Anotação"),
                c.createElement(
                  "label",
                  null,
                  "Nota de ",
                  vt(et(C.created)),
                  c.createElement("textarea", {
                    required: !0,
                    maxLength: 1200,
                    rows: 4,
                    placeholder: "Acabou o creme. Comprar amanhã.",
                    value: C.text,
                    onChange: (r) => M({ ...C, text: r.target.value }),
                  }),
                ),
                c.createElement(
                  "label",
                  null,
                  "Categoria",
                  c.createElement(
                    "select",
                    {
                      value: C.category || "Geral",
                      onChange: (r) => M({ ...C, category: r.target.value }),
                    },
                    [
                      "Geral",
                      "Materiais",
                      "Financeiro",
                      "Tarefas",
                      "Pessoal",
                    ].map((r) => c.createElement("option", { key: r }, r)),
                  ),
                ),
                c.createElement(
                  "label",
                  null,
                  c.createElement("input", {
                    type: "checkbox",
                    checked: !!C.pinned,
                    onChange: (r) => M({ ...C, pinned: r.target.checked }),
                  }),
                  " ",
                  "Fixar no topo",
                ),
                C.due &&
                  c.createElement(
                    "label",
                    null,
                    "Repetir após concluir",
                    c.createElement(
                      "select",
                      {
                        value: C.repeat || "Nunca",
                        onChange: (r) => M({ ...C, repeat: r.target.value }),
                      },
                      ["Nunca", "Diária", "Semanal", "Mensal"].map((r) =>
                        c.createElement("option", { key: r }, r),
                      ),
                    ),
                  ),
                c.createElement(
                  "label",
                  null,
                  "Lembrar em (opcional)",
                  c.createElement("input", {
                    type: "date",
                    value: C.due,
                    onChange: (r) => M({ ...C, due: r.target.value }),
                  }),
                ),
                c.createElement(
                  "div",
                  { className: "checks" },
                  c.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: () => M({ ...C, due: se(A + 1) }),
                    },
                    "Amanhã",
                  ),
                  c.createElement(
                    "button",
                    {
                      type: "button",
                      onClick: () => M({ ...C, due: se(et(C.created) + 1) }),
                    },
                    "Dia seguinte à nota",
                  ),
                  C.due &&
                    c.createElement(
                      "button",
                      { type: "button", onClick: () => M({ ...C, due: "" }) },
                      "Sem data",
                    ),
                ),
                C.due &&
                  c.createElement(
                    "label",
                    null,
                    "Hora",
                    c.createElement("input", {
                      required: !0,
                      type: "time",
                      value: C.at,
                      onChange: (r) => M({ ...C, at: r.target.value }),
                    }),
                  ),
                c.createElement(
                  "p",
                  null,
                  "O painel mostra lembretes do dia e atrasados. Para receber um aviso fora dele, importe o arquivo de calendário após salvar.",
                ),
                c.createElement(
                  "div",
                  { className: "between" },
                  c.createElement(
                    "button",
                    { className: "primary" },
                    "Salvar nota",
                  ),
                  Re.some((r) => r.id === C.id) &&
                    c.createElement(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          window.confirm("Excluir esta nota?") &&
                            (Je(C, !0), Xt(), F("Nota excluída"));
                        },
                      },
                      c.createElement(Fr, null),
                      "Excluir",
                    ),
                ),
              )
            : H
              ? c.createElement(
                  c.Fragment,
                  null,
                  c.createElement("h3", null, H.name),
                  c.createElement(
                    "p",
                    null,
                    vt(H.day),
                    " às ",
                    H.time,
                    c.createElement("br", null),
                    ie[H.service],
                    " ·",
                    " ",
                    aa(H.price ?? k.prices[H.service]),
                  ),
                  Te(H.prefs),
                  c.createElement("p", null, H.status || "Agendado"),
                  !H.status &&
                    c.createElement(
                      "p",
                      null,
                      "Se já recebeu, registre o pagamento para concluir a sessão. Use “Realizado” para deixar o valor a receber.",
                    ),
                  (!H.status || H.status === "Realizado") &&
                    c.createElement(ih, {
                      e: H,
                      today: A,
                      set: (r) => {
                        (d(V.map((q) => (q === H ? { ...q, ...r } : q))),
                          Xt(),
                          F("Pagamento atualizado"));
                      },
                    }),
                  c.createElement(
                    "div",
                    { className: "checks" },
                    !H.paid &&
                      (H.status
                        ? ["Reabrir"]
                        : ["Realizado", "Faltou", "Cancelado"]
                      ).map((r) =>
                        c.createElement(
                          "button",
                          {
                            key: r,
                            onClick: () => {
                              (r !== "Cancelado" ||
                                window.confirm("Cancelar este horário?")) &&
                                _l(H, r);
                            },
                          },
                          r === "Cancelado" ? "Cancelar sessão" : r,
                        ),
                      ),
                  ),
                )
              : D
                ? c.createElement(
                    "form",
                    { onSubmit: vl },
                    c.createElement("h3", null, "Novo horário"),
                    c.createElement("p", null, vt(ee)),
                    c.createElement(
                      "label",
                      null,
                      "Apelido do cliente",
                      c.createElement("input", {
                        name: "client",
                        required: !0,
                        maxLength: 50,
                        placeholder: "Ex. Joana S.",
                      }),
                    ),
                    c.createElement(
                      "label",
                      null,
                      "Massagem",
                      c.createElement(
                        "select",
                        { name: "service" },
                        ie.map((r, q) =>
                          c.createElement("option", { key: q, value: q }, r),
                        ),
                      ),
                    ),
                    c.createElement(
                      "label",
                      null,
                      "Horário",
                      c.createElement(
                        "select",
                        { name: "time", defaultValue: D },
                        hl.map((r) => c.createElement("option", { key: r }, r)),
                      ),
                    ),
                    c.createElement(
                      "button",
                      { className: "primary" },
                      "Reservar",
                    ),
                  )
                : null,
          P && c.createElement("p", { role: "alert" }, P),
        ),
      ),
    );
  }
  var xi = { exports: {} },
    lu = {},
    ji = { exports: {} },
    Vi = {};
  var cs;
  function dh() {
    return (
      cs ||
        ((cs = 1),
        (function (y) {
          function N(D, j) {
            var H = D.length;
            D.push(j);
            e: for (; 0 < H; ) {
              var Ee = (H - 1) >>> 1,
                P = D[Ee];
              if (0 < te(P, j)) ((D[Ee] = j), (D[H] = P), (H = Ee));
              else break e;
            }
          }
          function G(D) {
            return D.length === 0 ? null : D[0];
          }
          function d(D) {
            if (D.length === 0) return null;
            var j = D[0],
              H = D.pop();
            if (H !== j) {
              D[0] = H;
              e: for (var Ee = 0, P = D.length, rt = P >>> 1; Ee < rt; ) {
                var Qe = 2 * (Ee + 1) - 1,
                  Dt = D[Qe],
                  m = Qe + 1,
                  A = D[m];
                if (0 > te(Dt, H))
                  m < P && 0 > te(A, Dt)
                    ? ((D[Ee] = A), (D[m] = H), (Ee = m))
                    : ((D[Ee] = Dt), (D[Qe] = H), (Ee = Qe));
                else if (m < P && 0 > te(A, H))
                  ((D[Ee] = A), (D[m] = H), (Ee = m));
                else break e;
              }
            }
            return j;
          }
          function te(D, j) {
            var H = D.sortIndex - j.sortIndex;
            return H !== 0 ? H : D.id - j.id;
          }
          if (
            ((y.unstable_now = void 0),
            typeof performance == "object" &&
              typeof performance.now == "function")
          ) {
            var he = performance;
            y.unstable_now = function () {
              return he.now();
            };
          } else {
            var ie = Date,
              _e = ie.now();
            y.unstable_now = function () {
              return ie.now() - _e;
            };
          }
          var ue = [],
            Te = [],
            x = 1,
            T = null,
            R = 3,
            fe = !1,
            V = !1,
            k = !1,
            B = !1,
            tt = typeof setTimeout == "function" ? setTimeout : null,
            Ae = typeof clearTimeout == "function" ? clearTimeout : null,
            pt = typeof setImmediate < "u" ? setImmediate : null;
          function ee(D) {
            for (var j = G(Te); j !== null; ) {
              if (j.callback === null) d(Te);
              else if (j.startTime <= D)
                (d(Te), (j.sortIndex = j.expirationTime), N(ue, j));
              else break;
              j = G(Te);
            }
          }
          function Me(D) {
            if (((k = !1), ee(D), !V))
              if (G(ue) !== null) ((V = !0), X || ((X = !0), Re()));
              else {
                var j = G(Te);
                j !== null && M(Me, j.startTime - D);
              }
          }
          var X = !1,
            F = -1,
            Z = 5,
            Ke = -1;
          function $e() {
            return B ? !0 : !(y.unstable_now() - Ke < Z);
          }
          function We() {
            if (((B = !1), X)) {
              var D = y.unstable_now();
              Ke = D;
              var j = !0;
              try {
                e: {
                  ((V = !1), k && ((k = !1), Ae(F), (F = -1)), (fe = !0));
                  var H = R;
                  try {
                    t: {
                      for (
                        ee(D), T = G(ue);
                        T !== null && !(T.expirationTime > D && $e());
                      ) {
                        var Ee = T.callback;
                        if (typeof Ee == "function") {
                          ((T.callback = null), (R = T.priorityLevel));
                          var P = Ee(T.expirationTime <= D);
                          if (
                            ((D = y.unstable_now()), typeof P == "function")
                          ) {
                            ((T.callback = P), ee(D), (j = !0));
                            break t;
                          }
                          (T === G(ue) && d(ue), ee(D));
                        } else d(ue);
                        T = G(ue);
                      }
                      if (T !== null) j = !0;
                      else {
                        var rt = G(Te);
                        (rt !== null && M(Me, rt.startTime - D), (j = !1));
                      }
                    }
                    break e;
                  } finally {
                    ((T = null), (R = H), (fe = !1));
                  }
                  j = void 0;
                }
              } finally {
                j ? Re() : (X = !1);
              }
            }
          }
          var Re;
          if (typeof pt == "function")
            Re = function () {
              pt(We);
            };
          else if (typeof MessageChannel < "u") {
            var ht = new MessageChannel(),
              C = ht.port2;
            ((ht.port1.onmessage = We),
              (Re = function () {
                C.postMessage(null);
              }));
          } else
            Re = function () {
              tt(We, 0);
            };
          function M(D, j) {
            F = tt(function () {
              D(y.unstable_now());
            }, j);
          }
          ((y.unstable_IdlePriority = 5),
            (y.unstable_ImmediatePriority = 1),
            (y.unstable_LowPriority = 4),
            (y.unstable_NormalPriority = 3),
            (y.unstable_Profiling = null),
            (y.unstable_UserBlockingPriority = 2),
            (y.unstable_cancelCallback = function (D) {
              D.callback = null;
            }),
            (y.unstable_forceFrameRate = function (D) {
              0 > D || 125 < D
                ? console.error(
                    "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                  )
                : (Z = 0 < D ? Math.floor(1e3 / D) : 5);
            }),
            (y.unstable_getCurrentPriorityLevel = function () {
              return R;
            }),
            (y.unstable_next = function (D) {
              switch (R) {
                case 1:
                case 2:
                case 3:
                  var j = 3;
                  break;
                default:
                  j = R;
              }
              var H = R;
              R = j;
              try {
                return D();
              } finally {
                R = H;
              }
            }),
            (y.unstable_requestPaint = function () {
              B = !0;
            }),
            (y.unstable_runWithPriority = function (D, j) {
              switch (D) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                  break;
                default:
                  D = 3;
              }
              var H = R;
              R = D;
              try {
                return j();
              } finally {
                R = H;
              }
            }),
            (y.unstable_scheduleCallback = function (D, j, H) {
              var Ee = y.unstable_now();
              switch (
                (typeof H == "object" && H !== null
                  ? ((H = H.delay),
                    (H = typeof H == "number" && 0 < H ? Ee + H : Ee))
                  : (H = Ee),
                D)
              ) {
                case 1:
                  var P = -1;
                  break;
                case 2:
                  P = 250;
                  break;
                case 5:
                  P = 1073741823;
                  break;
                case 4:
                  P = 1e4;
                  break;
                default:
                  P = 5e3;
              }
              return (
                (P = H + P),
                (D = {
                  id: x++,
                  callback: j,
                  priorityLevel: D,
                  startTime: H,
                  expirationTime: P,
                  sortIndex: -1,
                }),
                H > Ee
                  ? ((D.sortIndex = H),
                    N(Te, D),
                    G(ue) === null &&
                      D === G(Te) &&
                      (k ? (Ae(F), (F = -1)) : (k = !0), M(Me, H - Ee)))
                  : ((D.sortIndex = P),
                    N(ue, D),
                    V || fe || ((V = !0), X || ((X = !0), Re()))),
                D
              );
            }),
            (y.unstable_shouldYield = $e),
            (y.unstable_wrapCallback = function (D) {
              var j = R;
              return function () {
                var H = R;
                R = j;
                try {
                  return D.apply(this, arguments);
                } finally {
                  R = H;
                }
              };
            }));
        })(Vi)),
      Vi
    );
  }
  var is;
  function vh() {
    return (is || ((is = 1), (ji.exports = dh())), ji.exports);
  }
  var Li = { exports: {} },
    bt = {};
  var fs;
  function hh() {
    if (fs) return bt;
    fs = 1;
    var y = Mi();
    function N(x) {
      var T = "https://react.dev/errors/" + x;
      if (1 < arguments.length) {
        T += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var R = 2; R < arguments.length; R++)
          T += "&args[]=" + encodeURIComponent(arguments[R]);
      }
      return (
        "Minified React error #" +
        x +
        "; visit " +
        T +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function G() {}
    var d = {
        d: {
          f: G,
          r: function () {
            throw Error(N(522));
          },
          D: G,
          C: G,
          L: G,
          m: G,
          X: G,
          S: G,
          M: G,
        },
        p: 0,
        findDOMNode: null,
      },
      te = Symbol.for("react.portal"),
      he = Symbol.for("react.recoverable"),
      ie = Symbol.for("react.optimistic_key");
    function _e(x, T, R) {
      var fe =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: te,
        key: fe == null ? null : fe === ie ? ie : "" + fe,
        children: x,
        containerInfo: T,
        implementation: R,
      };
    }
    var ue = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Te(x, T) {
      if (x === "font") return "";
      if (typeof T == "string") return T === "use-credentials" ? T : "";
    }
    return (
      (bt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = d),
      (bt.browser = function (x) {
        return { $$typeof: he, _reason: x };
      }),
      (bt.createPortal = function (x, T) {
        var R =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!T || (T.nodeType !== 1 && T.nodeType !== 9 && T.nodeType !== 11))
          throw Error(N(299));
        return _e(x, T, null, R);
      }),
      (bt.flushSync = function (x) {
        var T = ue.T,
          R = d.p;
        try {
          if (((ue.T = null), (d.p = 2), x)) return x();
        } finally {
          ((ue.T = T), (d.p = R), d.d.f());
        }
      }),
      (bt.preconnect = function (x, T) {
        typeof x == "string" &&
          (T
            ? ((T = T.crossOrigin),
              (T =
                typeof T == "string"
                  ? T === "use-credentials"
                    ? T
                    : ""
                  : void 0))
            : (T = null),
          d.d.C(x, T));
      }),
      (bt.prefetchDNS = function (x) {
        typeof x == "string" && d.d.D(x);
      }),
      (bt.preinit = function (x, T) {
        if (typeof x == "string" && T && typeof T.as == "string") {
          var R = T.as,
            fe = Te(R, T.crossOrigin),
            V = typeof T.integrity == "string" ? T.integrity : void 0,
            k = typeof T.fetchPriority == "string" ? T.fetchPriority : void 0;
          R === "style"
            ? d.d.S(
                x,
                typeof T.precedence == "string" ? T.precedence : void 0,
                { crossOrigin: fe, integrity: V, fetchPriority: k },
              )
            : R === "script" &&
              d.d.X(x, {
                crossOrigin: fe,
                integrity: V,
                fetchPriority: k,
                nonce: typeof T.nonce == "string" ? T.nonce : void 0,
              });
        }
      }),
      (bt.preinitModule = function (x, T) {
        if (typeof x == "string")
          if (typeof T == "object" && T !== null) {
            if (T.as == null || T.as === "script") {
              var R = Te(T.as, T.crossOrigin);
              d.d.M(x, {
                crossOrigin: R,
                integrity:
                  typeof T.integrity == "string" ? T.integrity : void 0,
                nonce: typeof T.nonce == "string" ? T.nonce : void 0,
                fetchPriority:
                  typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
              });
            }
          } else T == null && d.d.M(x);
      }),
      (bt.preload = function (x, T) {
        if (
          typeof x == "string" &&
          typeof T == "object" &&
          T !== null &&
          typeof T.as == "string"
        ) {
          var R = T.as,
            fe = Te(R, T.crossOrigin);
          d.d.L(x, R, {
            crossOrigin: fe,
            integrity: typeof T.integrity == "string" ? T.integrity : void 0,
            nonce: typeof T.nonce == "string" ? T.nonce : void 0,
            type: typeof T.type == "string" ? T.type : void 0,
            fetchPriority:
              typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
            referrerPolicy:
              typeof T.referrerPolicy == "string" ? T.referrerPolicy : void 0,
            imageSrcSet:
              typeof T.imageSrcSet == "string" ? T.imageSrcSet : void 0,
            imageSizes: typeof T.imageSizes == "string" ? T.imageSizes : void 0,
            media: typeof T.media == "string" ? T.media : void 0,
          });
        }
      }),
      (bt.preloadModule = function (x, T) {
        if (typeof x == "string")
          if (T) {
            var R = Te(T.as, T.crossOrigin);
            d.d.m(x, {
              as: typeof T.as == "string" && T.as !== "script" ? T.as : void 0,
              crossOrigin: R,
              integrity: typeof T.integrity == "string" ? T.integrity : void 0,
              nonce: typeof T.nonce == "string" ? T.nonce : void 0,
              fetchPriority:
                typeof T.fetchPriority == "string" ? T.fetchPriority : void 0,
            });
          } else d.d.m(x);
      }),
      (bt.requestFormReset = function (x) {
        d.d.r(x);
      }),
      (bt.unstable_batchedUpdates = function (x, T) {
        return x(T);
      }),
      (bt.useFormState = function (x, T, R) {
        return ue.H.useFormState(x, T, R);
      }),
      (bt.useFormStatus = function () {
        return ue.H.useHostTransitionStatus();
      }),
      (bt.version = "19.3.1"),
      bt
    );
  }
  var os;
  function yh() {
    if (os) return Li.exports;
    os = 1;
    function y() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
        } catch (N) {
          console.error(N);
        }
    }
    return (y(), (Li.exports = hh()), Li.exports);
  }
  var rs;
  function gh() {
    if (rs) return lu;
    rs = 1;
    var y = vh(),
      N = Mi(),
      G = yh();
    function d(e) {
      var t = "https://react.dev/errors/" + e;
      if (1 < arguments.length) {
        t += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var l = 2; l < arguments.length; l++)
          t += "&args[]=" + encodeURIComponent(arguments[l]);
      }
      return (
        "Minified React error #" +
        e +
        "; visit " +
        t +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function te(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function he(e) {
      for (var t = e, l = t; l && !l.alternate; )
        ((t = l), (t.flags & 4098) !== 0 && (e = t.return), (l = t.return));
      for (; t.return; ) t = t.return;
      return t.tag === 3 ? e : null;
    }
    function ie(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function _e(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function ue(e) {
      if (he(e) !== e) throw Error(d(188));
    }
    function Te(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = he(e)), t === null)) throw Error(d(188));
        return t !== e ? null : e;
      }
      for (var l = e, a = t; ; ) {
        var n = l.return;
        if (n === null) break;
        var u = n.alternate;
        if (u === null) {
          if (((a = n.return), a !== null)) {
            l = a;
            continue;
          }
          break;
        }
        if (n.child === u.child) {
          for (u = n.child; u; ) {
            if (u === l) return (ue(n), e);
            if (u === a) return (ue(n), t);
            u = u.sibling;
          }
          throw Error(d(188));
        }
        if (l.return !== a.return) ((l = n), (a = u));
        else {
          for (var i = !1, f = n.child; f; ) {
            if (f === l) {
              ((i = !0), (l = n), (a = u));
              break;
            }
            if (f === a) {
              ((i = !0), (a = n), (l = u));
              break;
            }
            f = f.sibling;
          }
          if (!i) {
            for (f = u.child; f; ) {
              if (f === l) {
                ((i = !0), (l = u), (a = n));
                break;
              }
              if (f === a) {
                ((i = !0), (a = u), (l = n));
                break;
              }
              f = f.sibling;
            }
            if (!i) throw Error(d(189));
          }
        }
        if (l.alternate !== a) throw Error(d(190));
      }
      if (l.tag !== 3) throw Error(d(188));
      return l.stateNode.current === l ? e : t;
    }
    function x(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null; ) {
        if (((t = x(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    function T(e, t, l, a, n, u) {
      for (; e !== null; ) {
        if (
          ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, u)) ||
          ((e.tag !== 22 || e.memoizedState === null) &&
            (t || (e.tag !== 5 && e.tag !== 27)) &&
            T(e.child, t, l, a, n, u))
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function R(e) {
      for (e = e.return; e !== null; ) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
        e = e.return;
      }
      return null;
    }
    function fe(e) {
      var t = !1;
      for (
        e = e.return;
        e !== null &&
        (e.tag === 4 && (t = !0),
        !(e.tag === 3 || e.tag === 5 || e.tag === 27));
      )
        e = e.return;
      return t;
    }
    function V(e) {
      var t = [null, null],
        l = R(e);
      return (l === null || k(t, e, l.child, { foundSelf: !1 }), t);
    }
    function k(e, t, l, a) {
      for (; l !== null; ) {
        if (l === t) a.foundSelf = !0;
        else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
          if (a.foundSelf) return ((e[1] = l), !0);
          e[0] = l;
        } else if (
          (l.tag !== 22 || l.memoizedState === null) &&
          k(e, t, l.child, a)
        )
          return !0;
        l = l.sibling;
      }
      return !1;
    }
    function B(e) {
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
    var tt = null,
      Ae = null;
    function pt(e, t, l) {
      return e === l ? !0 : e === t ? ((tt = e), !0) : !1;
    }
    function ee(e, t, l) {
      return e === l
        ? ((Ae = e), !1)
        : e === t
          ? (Ae !== null && (tt = e), !0)
          : !1;
    }
    function Me(e) {
      if (e === null) return null;
      do e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function X(e, t, l) {
      for (var a = 0, n = e; n; n = l(n)) a++;
      n = 0;
      for (var u = t; u; u = l(u)) n++;
      for (; 0 < a - n; ) ((e = l(e)), a--);
      for (; 0 < n - a; ) ((t = l(t)), n--);
      for (; a--; ) {
        if (e === t || (t !== null && e === t.alternate)) return e;
        ((e = l(e)), (t = l(t)));
      }
      return null;
    }
    var F = Object.assign,
      Z = Symbol.for("react.element"),
      Ke = Symbol.for("react.transitional.element"),
      $e = Symbol.for("react.portal"),
      We = Symbol.for("react.fragment"),
      Re = Symbol.for("react.strict_mode"),
      ht = Symbol.for("react.profiler"),
      C = Symbol.for("react.consumer"),
      M = Symbol.for("react.context"),
      D = Symbol.for("react.forward_ref"),
      j = Symbol.for("react.suspense"),
      H = Symbol.for("react.suspense_list"),
      Ee = Symbol.for("react.memo"),
      P = Symbol.for("react.lazy"),
      rt = Symbol.for("react.activity"),
      Qe = Symbol.for("react.legacy_hidden"),
      Dt = Symbol.for("react.memo_cache_sentinel"),
      m = Symbol.for("react.view_transition"),
      A = Symbol.for("react.recoverable"),
      Q = Symbol.iterator;
    function w(e) {
      return e === null || typeof e != "object"
        ? null
        : ((e = (Q && e[Q]) || e["@@iterator"]),
          typeof e == "function" ? e : null);
    }
    var de = Symbol.for("react.client.reference");
    function me(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === de ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case We:
          return "Fragment";
        case ht:
          return "Profiler";
        case Re:
          return "StrictMode";
        case j:
          return "Suspense";
        case H:
          return "SuspenseList";
        case rt:
          return "Activity";
        case m:
          return "ViewTransition";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case $e:
            return "Portal";
          case M:
            return e.displayName || "Context";
          case C:
            return (e._context.displayName || "Context") + ".Consumer";
          case D:
            var t = e.render;
            return (
              (e = e.displayName),
              e ||
                ((e = t.displayName || t.name || ""),
                (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
              e
            );
          case Ee:
            return (
              (t = e.displayName || null),
              t !== null ? t : me(e.type) || "Memo"
            );
          case P:
            ((t = e._payload), (e = e._init));
            try {
              return me(e(t));
            } catch {}
        }
      return null;
    }
    var le = Array.isArray,
      Y = N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      I = G.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      st = { pending: !1, data: null, method: null, action: null },
      Xt = [],
      Xe = -1;
    function Je(e) {
      return { current: e };
    }
    function Ze(e) {
      0 > Xe || ((e.current = Xt[Xe]), (Xt[Xe] = null), Xe--);
    }
    function Ne(e, t) {
      (Xe++, (Xt[Xe] = e.current), (e.current = t));
    }
    var Se = Je(null),
      Mt = Je(null),
      mt = Je(null),
      nt = Je(null);
    function dl(e, t) {
      switch ((Ne(mt, t), Ne(Mt, e), Ne(Se, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? X0(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = X0(t)), (e = Z0(t, e)));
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
      (Ze(Se), Ne(Se, e));
    }
    function Rt() {
      (Ze(Se), Ze(Mt), Ze(mt));
    }
    function Ll(e) {
      var t = e.memoizedState;
      (t !== null && ((kn._currentValue = t.memoizedState), Ne(nt, e)),
        (t = Se.current));
      var l = Z0(t, e.type);
      t !== l && (Ne(Mt, e), Ne(Se, l));
    }
    function Zt(e) {
      (Mt.current === e && (Ze(Se), Ze(Mt)),
        nt.current === e && (Ze(nt), (kn._currentValue = st)));
    }
    var wt, zl;
    function Ut(e) {
      if (wt === void 0)
        try {
          throw Error();
        } catch (l) {
          var t = l.stack.trim().match(/\n( *(at )?)/);
          ((wt = (t && t[1]) || ""),
            (zl =
              -1 <
              l.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < l.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        wt +
        e +
        zl
      );
    }
    var tl = !1;
    function _l(e, t) {
      if (!e || tl) return "";
      tl = !0;
      var l = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var a = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var _ = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(_.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(_, []);
                  } catch (U) {
                    var h = U;
                  }
                  Reflect.construct(e, [], _);
                } else {
                  try {
                    _.call();
                  } catch (U) {
                    h = U;
                  }
                  _ = !1;
                  try {
                    var b = Object.getOwnPropertyDescriptor(
                      e.prototype,
                      "props",
                    );
                    (Object.defineProperty(e.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (_ = !0),
                      new e());
                  } finally {
                    _ &&
                      (b !== void 0
                        ? Object.defineProperty(e.prototype, "props", b)
                        : delete e.prototype.props);
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (U) {
                  h = U;
                }
                (_ = e()) &&
                  typeof _.catch == "function" &&
                  _.catch(function () {});
              }
            } catch (U) {
              if (U && h && typeof U.stack == "string")
                return [U.stack, h.stack];
            }
            return [null, null];
          },
        };
        a.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var n = Object.getOwnPropertyDescriptor(
          a.DetermineComponentFrameRoot,
          "name",
        );
        n &&
          n.configurable &&
          Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var u = a.DetermineComponentFrameRoot(),
          i = u[0],
          f = u[1];
        if (i && f) {
          var o = i.split(`
`),
            E = f.split(`
`);
          for (
            n = a = 0;
            a < o.length && !o[a].includes("DetermineComponentFrameRoot");
          )
            a++;
          for (
            ;
            n < E.length && !E[n].includes("DetermineComponentFrameRoot");
          )
            n++;
          if (a === o.length || n === E.length)
            for (
              a = o.length - 1, n = E.length - 1;
              1 <= a && 0 <= n && o[a] !== E[n];
            )
              n--;
          for (; 1 <= a && 0 <= n; a--, n--)
            if (o[a] !== E[n]) {
              if (a !== 1 || n !== 1)
                do
                  if ((a--, n--, 0 > n || o[a] !== E[n])) {
                    var p =
                      `
` + o[a].replace(" at new ", " at ");
                    return (
                      e.displayName &&
                        p.includes("<anonymous>") &&
                        (p = p.replace("<anonymous>", e.displayName)),
                      p
                    );
                  }
                while (1 <= a && 0 <= n);
              break;
            }
        }
      } finally {
        ((tl = !1), (Error.prepareStackTrace = l));
      }
      return (l = e ? e.displayName || e.name : "") ? Ut(l) : "";
    }
    function vl(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Ut(e.type);
        case 16:
          return Ut("Lazy");
        case 13:
          return e.child !== t && t !== null
            ? Ut("Suspense Fallback")
            : Ut("Suspense");
        case 19:
          return Ut("SuspenseList");
        case 0:
        case 15:
          return _l(e.type, !1);
        case 11:
          return _l(e.type.render, !1);
        case 1:
          return _l(e.type, !0);
        case 31:
          return Ut("Activity");
        case 30:
          return Ut("ViewTransition");
        default:
          return "";
      }
    }
    function Kt(e) {
      try {
        var t = "",
          l = null;
        do ((t += vl(e, l)), (l = e), (e = e.return));
        while (e);
        return t;
      } catch (a) {
        return (
          `
Error generating stack: ` +
          a.message +
          `
` +
          a.stack
        );
      }
    }
    var na = Object.prototype.hasOwnProperty,
      Ua = y.unstable_scheduleCallback,
      hl = y.unstable_cancelCallback,
      Al = y.unstable_shouldYield,
      yl = y.unstable_requestPaint,
      ut = y.unstable_now,
      cn = y.unstable_getCurrentPriorityLevel,
      r = y.unstable_ImmediatePriority,
      q = y.unstable_UserBlockingPriority,
      ne = y.unstable_NormalPriority,
      De = y.unstable_LowPriority,
      ll = y.unstable_IdlePriority,
      Cl = y.log,
      v = y.unstable_setDisableYieldValue,
      O = null,
      $ = null;
    function je(e) {
      if (
        (typeof Cl == "function" && v(e),
        $ && typeof $.setStrictMode == "function")
      )
        try {
          $.setStrictMode(O, e);
        } catch {}
    }
    var lt = Math.clz32 ? Math.clz32 : zh,
      Th = Math.log,
      Nh = Math.LN2;
    function zh(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((Th(e) / Nh) | 0)) | 0);
    }
    var ac = 256,
      nc = 262144,
      uc = 4194304;
    function Ha(e) {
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
    function cc(e, t, l) {
      var a = e.pendingLanes;
      if (a === 0) return 0;
      var n = 0,
        u = e.suspendedLanes,
        i = e.pingedLanes;
      e = e.warmLanes;
      var f = a & 134217727;
      return (
        f !== 0
          ? ((a = f & ~u),
            a !== 0
              ? (n = Ha(a))
              : ((i &= f),
                i !== 0
                  ? (n = Ha(i))
                  : l || ((l = f & ~e), l !== 0 && (n = Ha(l)))))
          : ((f = a & ~u),
            f !== 0
              ? (n = Ha(f))
              : i !== 0
                ? (n = Ha(i))
                : l || ((l = a & ~e), l !== 0 && (n = Ha(l)))),
        n === 0
          ? 0
          : t !== 0 &&
              t !== n &&
              (t & u) === 0 &&
              ((u = n & -n),
              (l = t & -t),
              u >= l || (u === 32 && (l & 4194048) !== 0))
            ? t
            : n
      );
    }
    function nu(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function hs(e, t) {
      (t & 8) !== 0 && (t |= t & 32);
      var l = e.entangledLanes;
      if (l !== 0)
        for (e = e.entanglements, l &= t; 0 < l; ) {
          var a = 31 - lt(l),
            n = 1 << a;
          ((t |= e[a]), (l &= ~n));
        }
      return t;
    }
    function _h(e, t) {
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
    function ys() {
      var e = uc;
      return ((uc <<= 1), (uc & 62914560) === 0 && (uc = 4194304), e);
    }
    function Xi(e) {
      for (var t = [], l = 0; 31 > l; l++) t.push(e);
      return t;
    }
    function uu(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function Ah(e, t, l, a, n, u) {
      var i = e.pendingLanes;
      ((e.pendingLanes = l),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= l),
        (e.entangledLanes &= l),
        (e.errorRecoveryDisabledLanes &= l),
        (e.shellSuspendCounter = 0));
      var f = e.entanglements,
        o = e.expirationTimes,
        E = e.hiddenUpdates;
      for (l = i & ~l; 0 < l; ) {
        var p = 31 - lt(l),
          _ = 1 << p;
        ((f[p] = 0), (o[p] = -1));
        var h = E[p];
        if (h !== null)
          for (E[p] = null, p = 0; p < h.length; p++) {
            var b = h[p];
            b !== null && (b.lane &= -536870913);
          }
        l &= ~_;
      }
      (a !== 0 && gs(e, a, 0),
        u !== 0 &&
          n === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= u & ~(i & ~t)));
    }
    function gs(e, t, l) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var a = 31 - lt(t);
      ((e.entangledLanes |= t),
        (e.entanglements[a] = e.entanglements[a] | 1073741824 | (l & 261930)));
    }
    function Es(e, t) {
      var l = (e.entangledLanes |= t);
      for (e = e.entanglements; l; ) {
        var a = 31 - lt(l),
          n = 1 << a;
        ((n & t) | (e[a] & t) && (e[a] |= t), (l &= ~n));
      }
    }
    function Ss(e, t) {
      var l = t & -t;
      return (
        (l = (l & 42) !== 0 ? 1 : Zi(l)),
        (l & (e.suspendedLanes | t)) !== 0 ? 0 : l
      );
    }
    function Zi(e) {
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
    function wi(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function bs() {
      var e = I.p;
      return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Cv(e.type));
    }
    function ps(e, t) {
      var l = I.p;
      try {
        return ((I.p = e), t());
      } finally {
        I.p = l;
      }
    }
    var Ql = Math.random().toString(36).slice(2),
      Tt = "__reactFiber$" + Ql,
      Gt = "__reactProps$" + Ql,
      fn = "__reactContainer$" + Ql,
      Ts = "__reactEvents$" + Ql,
      Ch = "__reactListeners$" + Ql,
      Dh = "__reactHandles$" + Ql,
      Ns = "__reactResources$" + Ql,
      cu = "__reactMarker$" + Ql,
      ic = "__reactLoad$" + Ql;
    function fc(e) {
      (delete e[Tt], delete e[Gt], delete e[Ch], delete e[Dh]);
    }
    function qa(e) {
      var t;
      if ((t = e[Tt])) return t;
      for (var l = e.parentNode; l; ) {
        if ((t = l[fn] || l[Tt])) {
          if (
            ((l = t.alternate),
            t.child !== null || (l !== null && l.child !== null))
          )
            for (e = iv(e); e !== null; ) {
              if ((l = e[Tt])) return l;
              e = iv(e);
            }
          return t;
        }
        ((e = l), (l = e.parentNode));
      }
      return null;
    }
    function on(e) {
      if ((e = e[Tt] || e[fn])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function iu(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(d(33));
    }
    function rn(e) {
      var t = e[Ns];
      return (
        t ||
          (t = e[Ns] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function yt(e) {
      e[cu] = !0;
    }
    function zs(e) {
      e[ic] = void 0;
    }
    var _s = new Set(),
      As = {};
    function Ba(e, t) {
      (sn(e, t), sn(e + "Capture", t));
    }
    function sn(e, t) {
      for (As[e] = t, e = 0; e < t.length; e++) _s.add(t[e]);
    }
    var Oh = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      Cs = {},
      Ds = {};
    function Mh(e) {
      return na.call(Ds, e)
        ? !0
        : na.call(Cs, e)
          ? !1
          : Oh.test(e)
            ? (Ds[e] = !0)
            : ((Cs[e] = !0), !1);
    }
    var Ce = !1;
    function Os() {
      var e = Ce;
      return ((Ce = !1), e);
    }
    function oc(e, t, l) {
      if (Mh(t))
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
    function rc(e, t, l) {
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
    function Xl(e, t, l, a) {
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
    function Jt(e) {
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
    function Ms(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === "input" &&
        (t === "checkbox" || t === "radio")
      );
    }
    function Rh(e, t, l) {
      var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        typeof a < "u" &&
        typeof a.get == "function" &&
        typeof a.set == "function"
      ) {
        var n = a.get,
          u = a.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return n.call(this);
            },
            set: function (i) {
              ((l = "" + i), u.call(this, i));
            },
          }),
          Object.defineProperty(e, t, { enumerable: a.enumerable }),
          {
            getValue: function () {
              return l;
            },
            setValue: function (i) {
              l = "" + i;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function Ki(e) {
      if (!e._valueTracker) {
        var t = Ms(e) ? "checked" : "value";
        e._valueTracker = Rh(e, t, "" + e[t]);
      }
    }
    function Rs(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var l = t.getValue(),
        a = "";
      return (
        e && (a = Ms(e) ? (e.checked ? "true" : "false") : e.value),
        (e = a),
        e !== l ? (t.setValue(e), !0) : !1
      );
    }
    var Uh = /[\n"\\]/g;
    function al(e) {
      return e.replace(Uh, function (t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      });
    }
    function Ji(e, t, l, a, n, u, i, f) {
      ((e.name = ""),
        i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean"
          ? (e.type = i)
          : e.removeAttribute("type"),
        t != null
          ? i === "number"
            ? ((t === 0 && e.value === "") || e.value != t) &&
              (e.value = "" + Jt(t))
            : e.value !== "" + Jt(t) && (e.value = "" + Jt(t))
          : (i !== "submit" && i !== "reset") || e.removeAttribute("value"),
        t != null
          ? i === "number" && e.value == t
            ? ki(e, Jt(e.value))
            : ki(e, Jt(t))
          : l != null
            ? ki(e, Jt(l))
            : a != null && e.removeAttribute("value"),
        n == null && u != null && (e.defaultChecked = !!u),
        n != null &&
          (e.checked = n && typeof n != "function" && typeof n != "symbol"),
        f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean"
          ? (e.name = "" + Jt(f))
          : e.removeAttribute("name"));
    }
    function Us(e, t, l, a, n, u, i, f) {
      if (
        (u != null &&
          typeof u != "function" &&
          typeof u != "symbol" &&
          typeof u != "boolean" &&
          (e.type = u),
        t != null || l != null)
      ) {
        if (!((u !== "submit" && u !== "reset") || t != null)) {
          Ki(e);
          return;
        }
        ((l = l != null ? "" + Jt(l) : ""),
          (t = t != null ? "" + Jt(t) : l),
          f || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((a = a ?? n),
        (a = typeof a != "function" && typeof a != "symbol" && !!a),
        (e.checked = f ? e.checked : !!a),
        (e.defaultChecked = !!a),
        i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (e.name = i),
        Ki(e));
    }
    function ki(e, t) {
      e.defaultValue !== "" + t && (e.defaultValue = "" + t);
    }
    function mn(e, t, l, a) {
      if (((e = e.options), t)) {
        t = {};
        for (var n = 0; n < l.length; n++) t["$" + l[n]] = !0;
        for (l = 0; l < e.length; l++)
          ((n = t.hasOwnProperty("$" + e[l].value)),
            e[l].selected !== n && (e[l].selected = n),
            n && a && (e[l].defaultSelected = !0));
      } else {
        for (l = "" + Jt(l), t = null, n = 0; n < e.length; n++) {
          if (e[n].value === l) {
            ((e[n].selected = !0), a && (e[n].defaultSelected = !0));
            return;
          }
          t !== null || e[n].disabled || (t = e[n]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function Hs(e, t, l) {
      if (
        t != null &&
        ((t = "" + Jt(t)), t !== e.value && (e.value = t), l == null)
      ) {
        e.defaultValue !== t && (e.defaultValue = t);
        return;
      }
      e.defaultValue = l != null ? "" + Jt(l) : "";
    }
    function qs(e, t, l, a) {
      if (t == null) {
        if (a != null) {
          if (l != null) throw Error(d(92));
          if (le(a)) {
            if (1 < a.length) throw Error(d(93));
            a = a[0];
          }
          l = a;
        }
        (l == null && (l = ""), (t = l));
      }
      ((l = Jt(t)),
        (e.defaultValue = l),
        (a = e.textContent),
        a === l && a !== "" && a !== null && (e.value = a),
        Ki(e));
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
    var Hh = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function Bs(e, t, l) {
      var a = t.indexOf("--") === 0;
      l == null || typeof l == "boolean" || l === ""
        ? a
          ? e.setProperty(t, "")
          : t === "float"
            ? (e.cssFloat = "")
            : (e[t] = "")
        : a
          ? e.setProperty(t, l)
          : typeof l != "number" || l === 0 || Hh.has(t)
            ? t === "float"
              ? (e.cssFloat = l)
              : (e[t] = ("" + l).trim())
            : (e[t] = l + "px");
    }
    function Ys(e, t, l) {
      if (t != null && typeof t != "object") throw Error(d(62));
      if (((e = e.style), l != null)) {
        for (var a in l)
          !l.hasOwnProperty(a) ||
            (t != null && t.hasOwnProperty(a)) ||
            (a.indexOf("--") === 0
              ? e.setProperty(a, "")
              : a === "float"
                ? (e.cssFloat = "")
                : (e[a] = ""),
            (Ce = !0));
        for (var n in t)
          ((a = t[n]),
            t.hasOwnProperty(n) && l[n] !== a && (Bs(e, n, a), (Ce = !0)));
      } else for (var u in t) t.hasOwnProperty(u) && Bs(e, u, t[u]);
    }
    function Fi(e) {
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
    var qh = new Map([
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
        ["xHeight", "x-height"],
      ]),
      Bh =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function sc(e) {
      return Bh.test("" + e)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : e;
    }
    function Dl() {}
    var $i = null;
    function Wi(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var vn = null,
      hn = null;
    function Gs(e) {
      var t = on(e);
      if (t && (e = t.stateNode)) {
        var l = e[Gt] || null;
        e: switch (((e = t.stateNode), t.type)) {
          case "input":
            if (
              (Ji(
                e,
                l.value,
                l.defaultValue,
                l.defaultValue,
                l.checked,
                l.defaultChecked,
                l.type,
                l.name,
              ),
              (t = l.name),
              l.type === "radio" && t != null)
            ) {
              for (l = e; l.parentNode; ) l = l.parentNode;
              for (
                l = l.querySelectorAll(
                  'input[name="' + al("" + t) + '"][type="radio"]',
                ),
                  t = 0;
                t < l.length;
                t++
              ) {
                var a = l[t];
                if (a !== e && a.form === e.form) {
                  var n = a[Gt] || null;
                  if (!n) throw Error(d(90));
                  Ji(
                    a,
                    n.value,
                    n.defaultValue,
                    n.defaultValue,
                    n.checked,
                    n.defaultChecked,
                    n.type,
                    n.name,
                  );
                }
              }
              for (t = 0; t < l.length; t++)
                ((a = l[t]), a.form === e.form && Rs(a));
            }
            break e;
          case "textarea":
            Hs(e, l.value, l.defaultValue);
            break e;
          case "select":
            ((t = l.value), t != null && mn(e, !!l.multiple, t, !1));
        }
      }
    }
    var Ii = !1;
    function xs(e, t, l) {
      if (Ii) return e(t, l);
      Ii = !0;
      try {
        var a = e(t);
        return a;
      } finally {
        if (
          ((Ii = !1),
          (vn !== null || hn !== null) &&
            (si(), vn && ((t = vn), (e = hn), (hn = vn = null), Gs(t), e)))
        )
          for (t = 0; t < e.length; t++) Gs(e[t]);
      }
    }
    function fu(e, t) {
      var l = e.stateNode;
      if (l === null) return null;
      var a = l[Gt] || null;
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
          ((a = !a.disabled) ||
            ((e = e.type),
            (a = !(
              e === "button" ||
              e === "input" ||
              e === "select" ||
              e === "textarea"
            ))),
            (e = !a));
          break e;
        default:
          e = !1;
      }
      if (e) return null;
      if (l && typeof l != "function") throw Error(d(231, t, typeof l));
      return l;
    }
    var Zl = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      Pi = !1;
    if (Zl)
      try {
        var ou = {};
        (Object.defineProperty(ou, "passive", {
          get: function () {
            Pi = !0;
          },
        }),
          window.addEventListener("test", ou, ou),
          window.removeEventListener("test", ou, ou));
      } catch {
        Pi = !1;
      }
    var ua = null,
      ef = null,
      mc = null;
    function js() {
      if (mc) return mc;
      var e,
        t = ef,
        l = t.length,
        a,
        n = "value" in ua ? ua.value : ua.textContent,
        u = n.length;
      for (e = 0; e < l && t[e] === n[e]; e++);
      var i = l - e;
      for (a = 1; a <= i && t[l - a] === n[u - a]; a++);
      return (mc = n.slice(e, 1 < a ? 1 - a : void 0));
    }
    function dc(e) {
      var t = e.keyCode;
      return (
        "charCode" in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function vc() {
      return !0;
    }
    function Vs() {
      return !1;
    }
    function Ht(e) {
      function t(l, a, n, u, i) {
        ((this._reactName = l),
          (this._targetInst = n),
          (this.type = a),
          (this.nativeEvent = u),
          (this.target = i),
          (this.currentTarget = null));
        for (var f in e)
          e.hasOwnProperty(f) && ((l = e[f]), (this[f] = l ? l(u) : u[f]));
        return (
          (this.isDefaultPrevented = (
            u.defaultPrevented != null
              ? u.defaultPrevented
              : u.returnValue === !1
          )
            ? vc
            : Vs),
          (this.isPropagationStopped = Vs),
          this
        );
      }
      return (
        F(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var l = this.nativeEvent;
            l &&
              (l.preventDefault
                ? l.preventDefault()
                : typeof l.returnValue != "unknown" && (l.returnValue = !1),
              (this.isDefaultPrevented = vc));
          },
          stopPropagation: function () {
            var l = this.nativeEvent;
            l &&
              (l.stopPropagation
                ? l.stopPropagation()
                : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
              (this.isPropagationStopped = vc));
          },
          persist: function () {},
          isPersistent: vc,
        }),
        t
      );
    }
    var ca = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      hc = Ht(ca),
      ru = F({}, ca, { view: 0, detail: 0 }),
      Yh = Ht(ru),
      tf,
      lf,
      su,
      yc = F({}, ru, {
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
        getModifierState: nf,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return "movementX" in e
            ? e.movementX
            : (e !== su &&
                (su && e.type === "mousemove"
                  ? ((tf = e.screenX - su.screenX),
                    (lf = e.screenY - su.screenY))
                  : (lf = tf = 0),
                (su = e)),
              tf);
        },
        movementY: function (e) {
          return "movementY" in e ? e.movementY : lf;
        },
      }),
      Ls = Ht(yc),
      Gh = F({}, yc, { dataTransfer: 0 }),
      xh = Ht(Gh),
      jh = F({}, ru, { relatedTarget: 0 }),
      af = Ht(jh),
      Vh = F({}, ca, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      Lh = Ht(Vh),
      Qh = F({}, ca, {
        clipboardData: function (e) {
          return "clipboardData" in e ? e.clipboardData : window.clipboardData;
        },
      }),
      Xh = Ht(Qh),
      Zh = F({}, ca, { data: 0 }),
      Qs = Ht(Zh),
      wh = {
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
      Kh = {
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
      Jh = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function kh(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = Jh[e])
          ? !!t[e]
          : !1;
    }
    function nf() {
      return kh;
    }
    var Fh = F({}, ru, {
        key: function (e) {
          if (e.key) {
            var t = wh[e.key] || e.key;
            if (t !== "Unidentified") return t;
          }
          return e.type === "keypress"
            ? ((e = dc(e)), e === 13 ? "Enter" : String.fromCharCode(e))
            : e.type === "keydown" || e.type === "keyup"
              ? Kh[e.keyCode] || "Unidentified"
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
        getModifierState: nf,
        charCode: function (e) {
          return e.type === "keypress" ? dc(e) : 0;
        },
        keyCode: function (e) {
          return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
        },
        which: function (e) {
          return e.type === "keypress"
            ? dc(e)
            : e.type === "keydown" || e.type === "keyup"
              ? e.keyCode
              : 0;
        },
      }),
      $h = Ht(Fh),
      Wh = F({}, yc, {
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
      Xs = Ht(Wh),
      Ih = F({}, ca, { submitter: 0 }),
      Ph = Ht(Ih),
      ey = F({}, ru, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: nf,
      }),
      ty = Ht(ey),
      ly = F({}, ca, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      ay = Ht(ly),
      ny = F({}, yc, {
        deltaX: function (e) {
          return "deltaX" in e
            ? e.deltaX
            : "wheelDeltaX" in e
              ? -e.wheelDeltaX
              : 0;
        },
        deltaY: function (e) {
          return "deltaY" in e
            ? e.deltaY
            : "wheelDeltaY" in e
              ? -e.wheelDeltaY
              : "wheelDelta" in e
                ? -e.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      uy = Ht(ny),
      cy = F({}, ca, { newState: 0, oldState: 0, source: 0 }),
      iy = Ht(cy),
      fy = [9, 13, 27, 32],
      uf = Zl && "CompositionEvent" in window,
      mu = null;
    Zl && "documentMode" in document && (mu = document.documentMode);
    var oy = Zl && "TextEvent" in window && !mu,
      Zs = Zl && (!uf || (mu && 8 < mu && 11 >= mu)),
      ws = " ",
      Ks = !1;
    function Js(e, t) {
      switch (e) {
        case "keyup":
          return fy.indexOf(t.keyCode) !== -1;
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
    function ks(e) {
      return (
        (e = e.detail),
        typeof e == "object" && "data" in e ? e.data : null
      );
    }
    var yn = !1;
    function ry(e, t) {
      switch (e) {
        case "compositionend":
          return ks(t);
        case "keypress":
          return t.which !== 32 ? null : ((Ks = !0), ws);
        case "textInput":
          return ((e = t.data), e === ws && Ks ? null : e);
        default:
          return null;
      }
    }
    function sy(e, t) {
      if (yn)
        return e === "compositionend" || (!uf && Js(e, t))
          ? ((e = js()), (mc = ef = ua = null), (yn = !1), e)
          : null;
      switch (e) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case "compositionend":
          return Zs && t.locale !== "ko" ? null : t.data;
        default:
          return null;
      }
    }
    var my = {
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
    function Fs(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === "input" ? !!my[e.type] : t === "textarea";
    }
    function $s(e, t, l, a) {
      (vn ? (hn ? hn.push(a) : (hn = [a])) : (vn = a),
        (t = gi(t, "onChange")),
        0 < t.length &&
          ((l = new hc("onChange", "change", null, l, a)),
          e.push({ event: l, listeners: t })));
    }
    var du = null,
      vu = null;
    function dy(e) {
      G0(e, 0);
    }
    function gc(e) {
      var t = iu(e);
      if (Rs(t)) return e;
    }
    function Ws(e, t) {
      if (e === "change") return t;
    }
    var Is = !1;
    if (Zl) {
      var cf;
      if (Zl) {
        var ff = "oninput" in document;
        if (!ff) {
          var Ps = document.createElement("div");
          (Ps.setAttribute("oninput", "return;"),
            (ff = typeof Ps.oninput == "function"));
        }
        cf = ff;
      } else cf = !1;
      Is = cf && (!document.documentMode || 9 < document.documentMode);
    }
    function em() {
      du && (du.detachEvent("onpropertychange", tm), (vu = du = null));
    }
    function tm(e) {
      if (e.propertyName === "value" && gc(vu)) {
        var t = [];
        ($s(t, vu, e, Wi(e)), xs(dy, t));
      }
    }
    function vy(e, t, l) {
      e === "focusin"
        ? (em(), (du = t), (vu = l), du.attachEvent("onpropertychange", tm))
        : e === "focusout" && em();
    }
    function hy(e) {
      if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return gc(vu);
    }
    function yy(e, t) {
      if (e === "click") return gc(t);
    }
    function gy(e, t) {
      if (e === "input" || e === "change") return gc(t);
    }
    function Ey(e, t) {
      return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
    }
    var kt = typeof Object.is == "function" ? Object.is : Ey;
    function hu(e, t) {
      if (kt(e, t)) return !0;
      if (
        typeof e != "object" ||
        e === null ||
        typeof t != "object" ||
        t === null
      )
        return !1;
      var l = Object.keys(e),
        a = Object.keys(t);
      if (l.length !== a.length) return !1;
      for (a = 0; a < l.length; a++) {
        var n = l[a];
        if (!na.call(t, n) || !kt(e[n], t[n])) return !1;
      }
      return !0;
    }
    function of(e) {
      if (
        ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
      )
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function lm(e) {
      for (; e && e.firstChild; ) e = e.firstChild;
      return e;
    }
    function am(e, t) {
      var l = lm(e);
      e = 0;
      for (var a; l; ) {
        if (l.nodeType === 3) {
          if (((a = e + l.textContent.length), e <= t && a >= t))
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
        l = lm(l);
      }
    }
    function nm(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? nm(e, t.parentNode)
              : "contains" in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function um(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = of(e.document); t instanceof e.HTMLIFrameElement; ) {
        try {
          var l = typeof t.contentWindow.location.href == "string";
        } catch {
          l = !1;
        }
        if (l) e = t.contentWindow;
        else break;
        t = of(e.document);
      }
      return t;
    }
    function rf(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === "input" &&
          (e.type === "text" ||
            e.type === "search" ||
            e.type === "tel" ||
            e.type === "url" ||
            e.type === "password")) ||
          t === "textarea" ||
          e.contentEditable === "true")
      );
    }
    var Sy = Zl && "documentMode" in document && 11 >= document.documentMode,
      gn = null,
      sf = null,
      yu = null,
      mf = !1;
    function cm(e, t, l) {
      var a =
        l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
      mf ||
        gn == null ||
        gn !== of(a) ||
        ((a = gn),
        "selectionStart" in a && rf(a)
          ? (a = { start: a.selectionStart, end: a.selectionEnd })
          : ((a = (
              (a.ownerDocument && a.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (a = {
              anchorNode: a.anchorNode,
              anchorOffset: a.anchorOffset,
              focusNode: a.focusNode,
              focusOffset: a.focusOffset,
            })),
        (yu && hu(yu, a)) ||
          ((yu = a),
          (a = gi(sf, "onSelect")),
          0 < a.length &&
            ((t = new hc("onSelect", "select", null, t, l)),
            e.push({ event: t, listeners: a }),
            (t.target = gn))));
    }
    function Ya(e, t) {
      var l = {};
      return (
        (l[e.toLowerCase()] = t.toLowerCase()),
        (l["Webkit" + e] = "webkit" + t),
        (l["Moz" + e] = "moz" + t),
        l
      );
    }
    var En = {
        animationend: Ya("Animation", "AnimationEnd"),
        animationiteration: Ya("Animation", "AnimationIteration"),
        animationstart: Ya("Animation", "AnimationStart"),
        transitionrun: Ya("Transition", "TransitionRun"),
        transitionstart: Ya("Transition", "TransitionStart"),
        transitioncancel: Ya("Transition", "TransitionCancel"),
        transitionend: Ya("Transition", "TransitionEnd"),
      },
      df = {},
      im = {};
    Zl &&
      ((im = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete En.animationend.animation,
        delete En.animationiteration.animation,
        delete En.animationstart.animation),
      "TransitionEvent" in window || delete En.transitionend.transition);
    function Ga(e) {
      if (df[e]) return df[e];
      if (!En[e]) return e;
      var t = En[e],
        l;
      for (l in t) if (t.hasOwnProperty(l) && l in im) return (df[e] = t[l]);
      return e;
    }
    var fm = Ga("animationend"),
      om = Ga("animationiteration"),
      rm = Ga("animationstart"),
      by = Ga("transitionrun"),
      py = Ga("transitionstart"),
      Ty = Ga("transitioncancel"),
      sm = Ga("transitionend"),
      mm = new Map(),
      vf =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    vf.push("scrollEnd");
    function gl(e, t) {
      (mm.set(e, t), Ba(t, [e]));
    }
    var Ny = 0;
    function wl(e, t) {
      if (e.name != null && e.name !== "auto") return e.name;
      if (t.autoName !== null) return t.autoName;
      e = pl.identifierPrefix;
      var l = Ny++;
      return ((e = "_" + e + "t_" + l.toString(32) + "_"), (t.autoName = e));
    }
    function dm(e) {
      if (e == null || typeof e == "string") return e;
      var t = null,
        l = xn;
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
    function Kl(e, t) {
      return (
        (e = dm(e)),
        (t = dm(t)),
        t == null ? (e === "auto" ? null : e) : t === "auto" ? null : t
      );
    }
    var Ec =
        typeof reportError == "function"
          ? reportError
          : function (e) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var t = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == "object" &&
                    e !== null &&
                    typeof e.message == "string"
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", e);
                return;
              }
              console.error(e);
            },
      nl = [],
      Sn = 0,
      hf = 0;
    function Sc() {
      for (var e = Sn, t = (hf = Sn = 0); t < e; ) {
        var l = nl[t];
        nl[t++] = null;
        var a = nl[t];
        nl[t++] = null;
        var n = nl[t];
        nl[t++] = null;
        var u = nl[t];
        if (((nl[t++] = null), a !== null && n !== null)) {
          var i = a.pending;
          (i === null ? (n.next = n) : ((n.next = i.next), (i.next = n)),
            (a.pending = n));
        }
        u !== 0 && vm(l, n, u);
      }
    }
    function bc(e, t, l, a) {
      ((nl[Sn++] = e),
        (nl[Sn++] = t),
        (nl[Sn++] = l),
        (nl[Sn++] = a),
        (hf |= a),
        (e.lanes |= a),
        (e = e.alternate),
        e !== null && (e.lanes |= a));
    }
    function yf(e, t, l, a) {
      return (bc(e, t, l, a), pc(e));
    }
    function xa(e, t) {
      return (bc(e, null, null, t), pc(e));
    }
    function vm(e, t, l) {
      e.lanes |= l;
      var a = e.alternate;
      a !== null && (a.lanes |= l);
      for (var n = !1, u = e.return; u !== null; )
        ((u.childLanes |= l),
          (a = u.alternate),
          a !== null && (a.childLanes |= l),
          u.tag === 22 &&
            ((e = u.stateNode), e === null || e._visibility & 1 || (n = !0)),
          (e = u),
          (u = u.return));
      return e.tag === 3
        ? ((u = e.stateNode),
          n &&
            t !== null &&
            ((n = 31 - lt(l)),
            (e = u.hiddenUpdates),
            (a = e[n]),
            a === null ? (e[n] = [t]) : a.push(t),
            (t.lane = l | 536870912)),
          u)
        : null;
    }
    function pc(e) {
      if (50 < xu) throw ((xu = 0), (ri = null), Error(d(185)));
      for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var bn = {};
    function zy(e, t, l, a) {
      ((this.tag = e),
        (this.key = l),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = a),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function xt(e, t, l, a) {
      return new zy(e, t, l, a);
    }
    function gf(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function Jl(e, t) {
      var l = e.alternate;
      return (
        l === null
          ? ((l = xt(e.tag, t, e.key, e.mode)),
            (l.elementType = e.elementType),
            (l.type = e.type),
            (l.stateNode = e.stateNode),
            (l.alternate = e),
            (e.alternate = l))
          : ((l.pendingProps = t),
            (l.type = e.type),
            (l.flags = 0),
            (l.subtreeFlags = 0),
            (l.deletions = null)),
        (l.flags = e.flags & 1206910976),
        (l.childLanes = e.childLanes),
        (l.lanes = e.lanes),
        (l.child = e.child),
        (l.memoizedProps = e.memoizedProps),
        (l.memoizedState = e.memoizedState),
        (l.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (l.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (l.sibling = e.sibling),
        (l.index = e.index),
        (l.ref = e.ref),
        (l.refCleanup = e.refCleanup),
        l
      );
    }
    function hm(e, t) {
      e.flags &= 1206910978;
      var l = e.alternate;
      return (
        l === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = l.childLanes),
            (e.lanes = l.lanes),
            (e.child = l.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = l.memoizedProps),
            (e.memoizedState = l.memoizedState),
            (e.updateQueue = l.updateQueue),
            (e.type = l.type),
            (t = l.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Tc(e, t, l, a, n, u) {
      var i = 0;
      if (((a = e), typeof a == "function")) gf(a) && (i = 1);
      else if (typeof a == "string")
        i = I1(e, l, Se.current)
          ? 26
          : e === "html" || e === "head" || e === "body"
            ? 27
            : 5;
      else
        e: switch (a) {
          case rt:
            return (
              (e = xt(31, l, t, n)),
              (e.elementType = rt),
              (e.lanes = u),
              e
            );
          case We:
            return ja(l.children, n, u, t);
          case Re:
            ((i = 8), (n |= 24));
            break;
          case ht:
            return (
              (e = xt(12, l, t, n | 2)),
              (e.elementType = ht),
              (e.lanes = u),
              e
            );
          case j:
            return (
              (e = xt(13, l, t, n)),
              (e.elementType = j),
              (e.lanes = u),
              e
            );
          case H:
            return (
              (e = xt(19, l, t, n)),
              (e.elementType = H),
              (e.lanes = u),
              e
            );
          case Qe:
          case m:
            return (
              (e = n | 32),
              (e = xt(30, l, t, e)),
              (e.elementType = m),
              (e.lanes = u),
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              e
            );
          default:
            if (typeof a == "object" && a !== null)
              switch (a.$$typeof) {
                case M:
                  i = 10;
                  break e;
                case C:
                  i = 9;
                  break e;
                case D:
                  i = 11;
                  break e;
                case Ee:
                  i = 14;
                  break e;
                case P:
                  ((i = 16), (a = null));
                  break e;
              }
            ((i = 29),
              (l = Error(d(130, e === null ? "null" : typeof e, ""))),
              (a = null));
        }
      return (
        (t = xt(i, l, t, n)),
        (t.elementType = e),
        (t.type = a),
        (t.lanes = u),
        t
      );
    }
    function ja(e, t, l, a) {
      return ((e = xt(7, e, a, t)), (e.lanes = l), e);
    }
    function Ef(e, t, l) {
      return ((e = xt(6, e, null, t)), (e.lanes = l), e);
    }
    function ym(e) {
      var t = xt(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function Sf(e, t, l) {
      return (
        (t = xt(4, e.children !== null ? e.children : [], e.key, t)),
        (t.lanes = l),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var gm = new WeakMap();
    function ul(e, t) {
      if (typeof e == "object" && e !== null) {
        var l = gm.get(e);
        return l !== void 0
          ? l
          : ((t = { value: e, source: t, stack: Kt(t) }), gm.set(e, t), t);
      }
      return { value: e, source: t, stack: Kt(t) };
    }
    var pn = [],
      Tn = 0,
      Nc = null,
      gu = 0,
      cl = [],
      il = 0,
      ia = null,
      Ol = 1,
      Ml = "";
    function kl(e, t) {
      ((pn[Tn++] = gu), (pn[Tn++] = Nc), (Nc = e), (gu = t));
    }
    function Em(e, t, l) {
      ((cl[il++] = Ol), (cl[il++] = Ml), (cl[il++] = ia), (ia = e));
      var a = Ol;
      e = Ml;
      var n = 32 - lt(a) - 1;
      ((a &= ~(1 << n)), (l += 1));
      var u = 32 - lt(t) + n;
      if (30 < u) {
        var i = n - (n % 5);
        ((u = (a & ((1 << i) - 1)).toString(32)),
          (a >>= i),
          (n -= i),
          (Ol = (1 << (32 - lt(t) + n)) | (l << n) | a),
          (Ml = u + e));
      } else ((Ol = (1 << u) | (l << n) | a), (Ml = e));
    }
    function zc(e) {
      e.return !== null && (kl(e, 1), Em(e, 1, 0));
    }
    function bf(e) {
      for (; e === Nc; )
        ((Nc = pn[--Tn]), (pn[Tn] = null), (gu = pn[--Tn]), (pn[Tn] = null));
      for (; e === ia; )
        ((ia = cl[--il]),
          (cl[il] = null),
          (Ml = cl[--il]),
          (cl[il] = null),
          (Ol = cl[--il]),
          (cl[il] = null));
    }
    function Sm(e, t) {
      ((cl[il++] = Ol),
        (cl[il++] = Ml),
        (cl[il++] = ia),
        (Ol = t.id),
        (Ml = t.overflow),
        (ia = e));
    }
    var gt = null,
      Ve = null,
      ve = !1,
      fa = null,
      fl = !1,
      pf = Error(d(519));
    function oa(e) {
      var t = Error(
        d(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (Eu(ul(t, e)), pf);
    }
    function bm(e) {
      var t = e.stateNode,
        l = e.type,
        a = e.memoizedProps;
      switch (((t[Tt] = e), (t[Gt] = a), l)) {
        case "dialog":
          (ge("cancel", t), ge("close", t));
          break;
        case "iframe":
        case "object":
        case "embed":
          ge("load", t);
          break;
        case "video":
        case "audio":
          for (l = 0; l < Vu.length; l++) ge(Vu[l], t);
          break;
        case "source":
          ge("error", t);
          break;
        case "img":
        case "image":
        case "link":
          (ge("error", t), ge("load", t));
          break;
        case "details":
          ge("toggle", t);
          break;
        case "input":
          (ge("invalid", t),
            Us(
              t,
              a.value,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
              !0,
            ));
          break;
        case "select":
          ge("invalid", t);
          break;
        case "textarea":
          (ge("invalid", t), qs(t, a.value, a.defaultValue, a.children));
      }
      ((l = a.children),
        (typeof l != "string" &&
          typeof l != "number" &&
          typeof l != "bigint") ||
        t.textContent === "" + l ||
        a.suppressHydrationWarning === !0 ||
        L0(t.textContent, l)
          ? (a.popover != null && (ge("beforetoggle", t), ge("toggle", t)),
            a.onScroll != null && ge("scroll", t),
            a.onScrollEnd != null && ge("scrollend", t),
            a.onClick != null && (t.onclick = Dl),
            (t = !0))
          : (t = !1),
        t || oa(e, !0));
    }
    function _c(e) {
      for (gt = e.return; gt; )
        switch (gt.tag) {
          case 5:
          case 31:
          case 13:
            fl = !1;
            return;
          case 27:
          case 3:
            fl = !0;
            return;
          default:
            gt = gt.return;
        }
    }
    function Nn(e) {
      if (e !== gt) return !1;
      if (!ve) return (_c(e), (ve = !0), !1);
      var t = e.tag,
        l;
      if (
        ((l = t !== 3 && t !== 27) &&
          ((l = t === 5) &&
            ((l = e.type),
            (l =
              !(l !== "form" && l !== "button") ||
              Io(e.type, e.memoizedProps))),
          (l = !l)),
        l && Ve && oa(e),
        _c(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(d(317));
        Ve = cv(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
          throw Error(d(317));
        Ve = cv(e);
      } else
        t === 27
          ? ((t = Ve),
            _a(e.type) ? ((e = ir), (ir = null), (Ve = e)) : (Ve = t))
          : (Ve = gt ? rl(e.stateNode.nextSibling) : null);
      return !0;
    }
    function Va() {
      ((Ve = gt = null), (ve = !1));
    }
    function Tf() {
      var e = fa;
      return (
        e !== null &&
          (Lt === null ? (Lt = e) : Lt.push.apply(Lt, e), (fa = null)),
        e
      );
    }
    function Eu(e) {
      fa === null ? (fa = [e]) : fa.push(e);
    }
    var Nf = Je(null),
      La = null,
      Fl = null;
    function ra(e, t, l) {
      (Ne(Nf, t._currentValue), (t._currentValue = l));
    }
    function $l(e) {
      ((e._currentValue = Nf.current), Ze(Nf));
    }
    function Ac(e, t, l) {
      for (; e !== null; ) {
        var a = e.alternate;
        if (
          ((e.childLanes & t) !== t
            ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
            : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
          e === l)
        )
          break;
        e = e.return;
      }
    }
    function zf(e, t, l, a) {
      var n = e.child;
      for (n !== null && (n.return = e); n !== null; ) {
        var u = n.dependencies;
        if (u !== null) {
          var i = n.child;
          u = u.firstContext;
          e: for (; u !== null; ) {
            var f = u;
            u = n;
            for (var o = 0; o < t.length; o++)
              if (f.context === t[o]) {
                ((u.lanes |= l),
                  (f = u.alternate),
                  f !== null && (f.lanes |= l),
                  Ac(u.return, l, e),
                  a || (i = null));
                break e;
              }
            u = f.next;
          }
        } else if (n.tag === 18) {
          if (((i = n.return), i === null)) throw Error(d(341));
          ((i.lanes |= l),
            (u = i.alternate),
            u !== null && (u.lanes |= l),
            Ac(i, l, e),
            (i = null));
        } else
          n.tag === 13 &&
          n.memoizedState !== null &&
          n.memoizedState.dehydrated === null
            ? ((n.lanes |= l),
              (i = n.alternate),
              i !== null && (i.lanes |= l),
              Ac(n.return, l, e),
              (i = n.child),
              (i = i !== null ? i.sibling : null))
            : (i = n.child);
        if (i !== null) i.return = n;
        else
          for (i = n; i !== null; ) {
            if (i === e) {
              i = null;
              break;
            }
            if (((n = i.sibling), n !== null)) {
              ((n.return = i.return), (i = n));
              break;
            }
            i = i.return;
          }
        n = i;
      }
    }
    function Qa(e, t, l, a) {
      e = null;
      for (var n = t, u = !1; n !== null; ) {
        if (!u) {
          if ((n.flags & 524288) !== 0) u = !0;
          else if ((n.flags & 262144) !== 0) break;
        }
        if (n.tag === 10) {
          var i = n.alternate;
          if (i === null) throw Error(d(387));
          if (((i = i.memoizedProps), i !== null)) {
            var f = n.type;
            kt(n.pendingProps.value, i.value) ||
              (e !== null ? e.push(f) : (e = [f]));
          }
        } else if (n === nt.current) {
          if (((i = n.alternate), i === null)) throw Error(d(387));
          i.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
            (e !== null ? e.push(kn) : (e = [kn]));
        }
        n = n.return;
      }
      return (e !== null && zf(t, e, l, a), (t.flags |= 262144), e !== null);
    }
    function Cc(e) {
      for (e = e.firstContext; e !== null; ) {
        if (!kt(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function Xa(e) {
      ((La = e),
        (Fl = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function Nt(e) {
      return pm(La, e);
    }
    function Dc(e, t) {
      return (La === null && Xa(e), pm(e, t));
    }
    function pm(e, t) {
      var l = t._currentValue;
      if (((t = { context: t, memoizedValue: l, next: null }), Fl === null)) {
        if (e === null) throw Error(d(308));
        ((Fl = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else Fl = Fl.next = t;
      return l;
    }
    var _y =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (l, a) {
                    e.push(a);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (l) {
                    return l();
                  }));
              };
            },
      Ay = y.unstable_scheduleCallback,
      Cy = y.unstable_NormalPriority,
      ct = {
        $$typeof: M,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function _f() {
      return { controller: new _y(), data: new Map(), refCount: 0 };
    }
    function Su(e) {
      (e.refCount--,
        e.refCount === 0 &&
          Ay(Cy, function () {
            e.controller.abort();
          }));
    }
    function Tm(e, t) {
      if ((e.pendingLanes & 4194048) !== 0) {
        var l = e.transitionTypes;
        for (
          l === null && (l = e.transitionTypes = []), e = 0;
          e < t.length;
          e++
        ) {
          var a = t[e];
          l.indexOf(a) === -1 && l.push(a);
        }
      }
    }
    var bu = null;
    function Dy(e) {
      var t = e.transitionTypes;
      return ((e.transitionTypes = null), t);
    }
    var pu = null,
      Af = 0,
      Za = 0,
      zn = null;
    function Oy(e, t) {
      if (pu === null) {
        var l = (pu = []);
        ((Af = 0),
          (Za = Xo()),
          (zn = {
            status: "pending",
            value: void 0,
            then: function (a) {
              l.push(a);
            },
          }));
      }
      return (Af++, t.then(Nm, Nm), t);
    }
    function Nm() {
      if (--Af === 0 && ((bu = null), pu !== null)) {
        zn !== null && (zn.status = "fulfilled");
        var e = pu;
        ((pu = null), (Za = 0), (zn = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function My(e, t) {
      var l = [],
        a = {
          status: "pending",
          value: null,
          reason: null,
          then: function (n) {
            l.push(n);
          },
        };
      return (
        e.then(
          function () {
            ((a.status = "fulfilled"), (a.value = t));
            for (var n = 0; n < l.length; n++) (0, l[n])(t);
          },
          function (n) {
            for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
              (0, l[n])(void 0);
          },
        ),
        a
      );
    }
    var zm = Y.S;
    Y.S = function (e, t) {
      if (
        ((y0 = ut()),
        typeof t == "object" &&
          t !== null &&
          typeof t.then == "function" &&
          Oy(e, t),
        bu !== null)
      )
        for (var l = Qn; l !== null; ) (Tm(l, bu), (l = l.next));
      if (((l = e.types), l !== null)) {
        for (var a = Qn; a !== null; ) (Tm(a, l), (a = a.next));
        if (Za !== 0) {
          ((a = bu), a === null && (a = bu = []));
          for (var n = 0; n < l.length; n++) {
            var u = l[n];
            a.indexOf(u) === -1 && a.push(u);
          }
        }
      }
      zm !== null && zm(e, t);
    };
    var wa = Je(null);
    function Cf() {
      var e = wa.current;
      return e !== null ? e : xe.pooledCache;
    }
    function Oc(e, t) {
      t === null ? Ne(wa, wa.current) : Ne(wa, t.pool);
    }
    function _m() {
      var e = Cf();
      return e === null ? null : { parent: ct._currentValue, pool: e };
    }
    var _n = Error(d(460)),
      Df = Error(d(474)),
      Mc = Error(d(542)),
      Rc = { then: function () {} };
    function Am(e) {
      return ((e = e.status), e === "fulfilled" || e === "rejected");
    }
    function Cm(e, t, l) {
      switch (
        ((l = e[l]),
        l === void 0 ? e.push(t) : l !== t && (t.then(Dl, Dl), (t = l)),
        t.status)
      ) {
        case "fulfilled":
          return t.value;
        case "rejected":
          throw (
            (e = t.reason),
            Om(e),
            e === void 0 && !("reason" in t) ? Error(d(600)) : e
          );
        default:
          if (typeof t.status == "string") t.then(Dl, Dl);
          else {
            if (((e = xe), e !== null && 100 < e.shellSuspendCounter))
              throw Error(d(482));
            ((e = t),
              (e.status = "pending"),
              e.then(
                function (a) {
                  if (t.status === "pending") {
                    var n = t;
                    ((n.status = "fulfilled"), (n.value = a));
                  }
                },
                function (a) {
                  if (t.status === "pending") {
                    var n = t;
                    ((n.status = "rejected"), (n.reason = a));
                  }
                },
              ));
          }
          switch (t.status) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw ((e = t.reason), Om(e), e);
          }
          throw ((Ja = t), _n);
      }
    }
    function Ka(e) {
      try {
        var t = e._init;
        return t(e._payload);
      } catch (l) {
        throw l !== null && typeof l == "object" && typeof l.then == "function"
          ? ((Ja = l), _n)
          : l;
      }
    }
    var Ja = null;
    function Dm() {
      if (Ja === null) throw Error(d(459));
      var e = Ja;
      return ((Ja = null), e);
    }
    function Om(e) {
      if (e === _n || e === Mc) throw Error(d(483));
    }
    var An = null,
      Tu = 0;
    function Uc(e) {
      var t = Tu;
      return ((Tu += 1), An === null && (An = []), Cm(An, e, t));
    }
    function sa(e, t) {
      ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
    }
    function Hc(e, t) {
      throw t.$$typeof === Z
        ? Error(d(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            d(
              31,
              e === "[object Object]"
                ? "object with keys {" + Object.keys(t).join(", ") + "}"
                : e,
            ),
          ));
    }
    function Mm(e) {
      function t(g, s) {
        if (e) {
          var S = g.deletions;
          S === null ? ((g.deletions = [s]), (g.flags |= 16)) : S.push(s);
        }
      }
      function l(g, s) {
        if (!e) return null;
        for (; s !== null; ) (t(g, s), (s = s.sibling));
        return null;
      }
      function a(g) {
        for (var s = new Map(); g !== null; )
          (g.key === null ? s.set(g.index, g) : s.set(g.key, g),
            (g = g.sibling));
        return s;
      }
      function n(g, s) {
        return ((g = Jl(g, s)), (g.index = 0), (g.sibling = null), g);
      }
      function u(g, s, S) {
        return (
          (g.index = S),
          e
            ? ((S = g.alternate),
              S !== null
                ? ((S = S.index), S < s ? ((g.flags |= 2), s) : S)
                : ((g.flags |= 134217730), s))
            : ((g.flags |= 1048576), s)
        );
      }
      function i(g) {
        return (e && g.alternate === null && (g.flags |= 134217730), g);
      }
      function f(g, s, S, z) {
        return s === null || s.tag !== 6
          ? ((s = Ef(S, g.mode, z)), (s.return = g), s)
          : ((s = n(s, S)), (s.return = g), s);
      }
      function o(g, s, S, z) {
        var L = S.type;
        return L === We
          ? ((g = p(g, s, S.props.children, z, S.key)), sa(g, S), g)
          : s !== null &&
              (s.elementType === L ||
                (typeof L == "object" &&
                  L !== null &&
                  L.$$typeof === P &&
                  Ka(L) === s.type))
            ? ((s = n(s, S.props)), sa(s, S), (s.return = g), s)
            : ((s = Tc(S.type, S.key, S.props, null, g.mode, z)),
              sa(s, S),
              (s.return = g),
              s);
      }
      function E(g, s, S, z) {
        return s === null ||
          s.tag !== 4 ||
          s.stateNode.containerInfo !== S.containerInfo ||
          s.stateNode.implementation !== S.implementation
          ? ((s = Sf(S, g.mode, z)), (s.return = g), s)
          : ((s = n(s, S.children || [])), (s.return = g), s);
      }
      function p(g, s, S, z, L) {
        return s === null || s.tag !== 7
          ? ((s = ja(S, g.mode, z, L)), (s.return = g), s)
          : ((s = n(s, S)), (s.return = g), s);
      }
      function _(g, s, S) {
        if (
          (typeof s == "string" && s !== "") ||
          typeof s == "number" ||
          typeof s == "bigint"
        )
          return ((s = Ef("" + s, g.mode, S)), (s.return = g), s);
        if (typeof s == "object" && s !== null) {
          switch (s.$$typeof) {
            case Ke:
              return (
                (S = Tc(s.type, s.key, s.props, null, g.mode, S)),
                sa(S, s),
                (S.return = g),
                S
              );
            case $e:
              return ((s = Sf(s, g.mode, S)), (s.return = g), s);
            case P:
              return ((s = Ka(s)), _(g, s, S));
          }
          if (le(s) || w(s))
            return ((s = ja(s, g.mode, S, null)), (s.return = g), s);
          if (typeof s.then == "function") return _(g, Uc(s), S);
          if (s.$$typeof === M) return _(g, Dc(g, s), S);
          Hc(g, s);
        }
        return null;
      }
      function h(g, s, S, z) {
        var L = s !== null ? s.key : null;
        if (
          (typeof S == "string" && S !== "") ||
          typeof S == "number" ||
          typeof S == "bigint"
        )
          return L !== null ? null : f(g, s, "" + S, z);
        if (typeof S == "object" && S !== null) {
          switch (S.$$typeof) {
            case Ke:
              return S.key === L ? o(g, s, S, z) : null;
            case $e:
              return S.key === L ? E(g, s, S, z) : null;
            case P:
              return ((S = Ka(S)), h(g, s, S, z));
          }
          if (le(S) || w(S)) return L !== null ? null : p(g, s, S, z, null);
          if (typeof S.then == "function") return h(g, s, Uc(S), z);
          if (S.$$typeof === M) return h(g, s, Dc(g, S), z);
          Hc(g, S);
        }
        return null;
      }
      function b(g, s, S, z, L) {
        if (
          (typeof z == "string" && z !== "") ||
          typeof z == "number" ||
          typeof z == "bigint"
        )
          return ((g = g.get(S) || null), f(s, g, "" + z, L));
        if (typeof z == "object" && z !== null) {
          switch (z.$$typeof) {
            case Ke:
              return (
                (g = g.get(z.key === null ? S : z.key) || null),
                o(s, g, z, L)
              );
            case $e:
              return (
                (g = g.get(z.key === null ? S : z.key) || null),
                E(s, g, z, L)
              );
            case P:
              return ((z = Ka(z)), b(g, s, S, z, L));
          }
          if (le(z) || w(z))
            return ((g = g.get(S) || null), p(s, g, z, L, null));
          if (typeof z.then == "function") return b(g, s, S, Uc(z), L);
          if (z.$$typeof === M) return b(g, s, S, Dc(s, z), L);
          Hc(s, z);
        }
        return null;
      }
      function U(g, s, S, z) {
        for (
          var L = null, pe = null, W = s, ae = (s = 0), ot = null;
          W !== null && ae < S.length;
          ae++
        ) {
          W.index > ae ? ((ot = W), (W = null)) : (ot = W.sibling);
          var ze = h(g, W, S[ae], z);
          if (ze === null) {
            W === null && (W = ot);
            break;
          }
          (e && W && ze.alternate === null && t(g, W),
            (s = u(ze, s, ae)),
            pe === null ? (L = ze) : (pe.sibling = ze),
            (pe = ze),
            (W = ot));
        }
        if (ae === S.length) return (l(g, W), ve && kl(g, ae), L);
        if (W === null) {
          for (; ae < S.length; ae++)
            ((W = _(g, S[ae], z)),
              W !== null &&
                ((s = u(W, s, ae)),
                pe === null ? (L = W) : (pe.sibling = W),
                (pe = W)));
          return (ve && kl(g, ae), L);
        }
        for (W = a(W); ae < S.length; ae++)
          ((ot = b(W, g, ae, S[ae], z)),
            ot !== null &&
              (e &&
                ((ze = ot.alternate),
                ze !== null && W.delete(ze.key === null ? ae : ze.key)),
              (s = u(ot, s, ae)),
              pe === null ? (L = ot) : (pe.sibling = ot),
              (pe = ot)));
        return (
          e &&
            W.forEach(function (Ma) {
              return t(g, Ma);
            }),
          ve && kl(g, ae),
          L
        );
      }
      function J(g, s, S, z) {
        if (S == null) throw Error(d(151));
        for (
          var L = null,
            pe = null,
            W = s,
            ae = (s = 0),
            ot = null,
            ze = S.next();
          W !== null && !ze.done;
          ae++, ze = S.next()
        ) {
          W.index > ae ? ((ot = W), (W = null)) : (ot = W.sibling);
          var Ma = h(g, W, ze.value, z);
          if (Ma === null) {
            W === null && (W = ot);
            break;
          }
          (e && W && Ma.alternate === null && t(g, W),
            (s = u(Ma, s, ae)),
            pe === null ? (L = Ma) : (pe.sibling = Ma),
            (pe = Ma),
            (W = ot));
        }
        if (ze.done) return (l(g, W), ve && kl(g, ae), L);
        if (W === null) {
          for (; !ze.done; ae++, ze = S.next())
            ((ze = _(g, ze.value, z)),
              ze !== null &&
                ((s = u(ze, s, ae)),
                pe === null ? (L = ze) : (pe.sibling = ze),
                (pe = ze)));
          return (ve && kl(g, ae), L);
        }
        for (W = a(W); !ze.done; ae++, ze = S.next())
          ((ze = b(W, g, ae, ze.value, z)),
            ze !== null &&
              (e &&
                ((ot = ze.alternate),
                ot !== null && W.delete(ot.key === null ? ae : ot.key)),
              (s = u(ze, s, ae)),
              pe === null ? (L = ze) : (pe.sibling = ze),
              (pe = ze)));
        return (
          e &&
            W.forEach(function (rg) {
              return t(g, rg);
            }),
          ve && kl(g, ae),
          L
        );
      }
      function re(g, s, S, z) {
        if (
          (typeof S == "object" &&
            S !== null &&
            S.type === We &&
            S.key === null &&
            S.props.ref === void 0 &&
            (S = S.props.children),
          typeof S == "object" && S !== null)
        ) {
          switch (S.$$typeof) {
            case Ke:
              e: {
                for (var L = S.key; s !== null; ) {
                  if (s.key === L) {
                    if (((L = S.type), L === We)) {
                      if (s.tag === 7) {
                        (l(g, s.sibling),
                          (z = n(s, S.props.children)),
                          sa(z, S),
                          (z.return = g),
                          (g = z));
                        break e;
                      }
                    } else if (
                      s.elementType === L ||
                      (typeof L == "object" &&
                        L !== null &&
                        L.$$typeof === P &&
                        Ka(L) === s.type)
                    ) {
                      (l(g, s.sibling),
                        (z = n(s, S.props)),
                        sa(z, S),
                        (z.return = g),
                        (g = z));
                      break e;
                    }
                    l(g, s);
                    break;
                  } else t(g, s);
                  s = s.sibling;
                }
                S.type === We
                  ? ((z = ja(S.props.children, g.mode, z, S.key)),
                    sa(z, S),
                    (z.return = g),
                    (g = z))
                  : ((z = Tc(S.type, S.key, S.props, null, g.mode, z)),
                    sa(z, S),
                    (z.return = g),
                    (g = z));
              }
              return i(g);
            case $e:
              e: {
                for (L = S.key; s !== null; ) {
                  if (s.key === L)
                    if (
                      s.tag === 4 &&
                      s.stateNode.containerInfo === S.containerInfo &&
                      s.stateNode.implementation === S.implementation
                    ) {
                      (l(g, s.sibling),
                        (z = n(s, S.children || [])),
                        (z.return = g),
                        (g = z));
                      break e;
                    } else {
                      l(g, s);
                      break;
                    }
                  else t(g, s);
                  s = s.sibling;
                }
                ((z = Sf(S, g.mode, z)), (z.return = g), (g = z));
              }
              return i(g);
            case P:
              return ((S = Ka(S)), re(g, s, S, z));
          }
          if (le(S)) return U(g, s, S, z);
          if (w(S)) {
            if (((L = w(S)), typeof L != "function")) throw Error(d(150));
            return ((S = L.call(S)), J(g, s, S, z));
          }
          if (typeof S.then == "function") return re(g, s, Uc(S), z);
          if (S.$$typeof === M) return re(g, s, Dc(g, S), z);
          Hc(g, S);
        }
        return (typeof S == "string" && S !== "") ||
          typeof S == "number" ||
          typeof S == "bigint"
          ? ((S = "" + S),
            s !== null && s.tag === 6
              ? (l(g, s.sibling), (z = n(s, S)), (z.return = g), (g = z))
              : (l(g, s), (z = Ef(S, g.mode, z)), (z.return = g), (g = z)),
            i(g))
          : l(g, s);
      }
      return function (g, s, S, z) {
        try {
          Tu = 0;
          var L = re(g, s, S, z);
          return ((An = null), L);
        } catch (W) {
          if (W === _n || W === Mc) throw W;
          var pe = xt(29, W, null, g.mode);
          return ((pe.lanes = z), (pe.return = g), pe);
        }
      };
    }
    var ka = Mm(!0),
      Rm = Mm(!1),
      ma = !1;
    function Of(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Mf(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function da(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function va(e, t, l) {
      var a = e.updateQueue;
      if (a === null) return null;
      if (((a = a.shared), (Oe & 2) !== 0)) {
        var n = a.pending;
        return (
          n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
          (a.pending = t),
          (t = pc(e)),
          vm(e, null, l),
          t
        );
      }
      return (bc(e, a, t, l), pc(e));
    }
    function Nu(e, t, l) {
      if (
        ((t = t.updateQueue),
        t !== null && ((t = t.shared), (l & 4194048) !== 0))
      ) {
        var a = t.lanes;
        ((a &= e.pendingLanes), (l |= a), (t.lanes = l), Es(e, l));
      }
    }
    function Rf(e, t) {
      var l = e.updateQueue,
        a = e.alternate;
      if (a !== null && ((a = a.updateQueue), l === a)) {
        var n = null,
          u = null;
        if (((l = l.firstBaseUpdate), l !== null)) {
          do {
            var i = {
              lane: l.lane,
              tag: l.tag,
              payload: l.payload,
              callback: null,
              next: null,
            };
            (u === null ? (n = u = i) : (u = u.next = i), (l = l.next));
          } while (l !== null);
          u === null ? (n = u = t) : (u = u.next = t);
        } else n = u = t;
        ((l = {
          baseState: a.baseState,
          firstBaseUpdate: n,
          lastBaseUpdate: u,
          shared: a.shared,
          callbacks: a.callbacks,
        }),
          (e.updateQueue = l));
        return;
      }
      ((e = l.lastBaseUpdate),
        e === null ? (l.firstBaseUpdate = t) : (e.next = t),
        (l.lastBaseUpdate = t));
    }
    var Uf = !1;
    function zu() {
      if (Uf) {
        var e = zn;
        if (e !== null) throw e;
      }
    }
    function _u(e, t, l, a) {
      Uf = !1;
      var n = e.updateQueue;
      ma = !1;
      var u = n.firstBaseUpdate,
        i = n.lastBaseUpdate,
        f = n.shared.pending;
      if (f !== null) {
        n.shared.pending = null;
        var o = f,
          E = o.next;
        ((o.next = null), i === null ? (u = E) : (i.next = E), (i = o));
        var p = e.alternate;
        p !== null &&
          ((p = p.updateQueue),
          (f = p.lastBaseUpdate),
          f !== i &&
            (f === null ? (p.firstBaseUpdate = E) : (f.next = E),
            (p.lastBaseUpdate = o)));
      }
      if (u !== null) {
        var _ = n.baseState;
        ((i = 0), (p = E = o = null), (f = u));
        do {
          var h = f.lane & -536870913,
            b = h !== f.lane;
          if (b ? (be & h) === h : (a & h) === h) {
            (h !== 0 && h === Za && (Uf = !0),
              p !== null &&
                (p = p.next =
                  {
                    lane: 0,
                    tag: f.tag,
                    payload: f.payload,
                    callback: null,
                    next: null,
                  }));
            e: {
              var U = e,
                J = f;
              h = t;
              var re = l;
              switch (J.tag) {
                case 1:
                  if (((U = J.payload), typeof U == "function")) {
                    _ = U.call(re, _, h);
                    break e;
                  }
                  _ = U;
                  break e;
                case 3:
                  U.flags = (U.flags & -65537) | 128;
                case 0:
                  if (
                    ((U = J.payload),
                    (h = typeof U == "function" ? U.call(re, _, h) : U),
                    h == null)
                  )
                    break e;
                  _ = F({}, _, h);
                  break e;
                case 2:
                  ma = !0;
              }
            }
            ((h = f.callback),
              h !== null &&
                ((e.flags |= 64),
                b && (e.flags |= 8192),
                (b = n.callbacks),
                b === null ? (n.callbacks = [h]) : b.push(h)));
          } else
            ((b = {
              lane: h,
              tag: f.tag,
              payload: f.payload,
              callback: f.callback,
              next: null,
            }),
              p === null ? ((E = p = b), (o = _)) : (p = p.next = b),
              (i |= h));
          if (((f = f.next), f === null)) {
            if (((f = n.shared.pending), f === null)) break;
            ((b = f),
              (f = b.next),
              (b.next = null),
              (n.lastBaseUpdate = b),
              (n.shared.pending = null));
          }
        } while (!0);
        (p === null && (o = _),
          (n.baseState = o),
          (n.firstBaseUpdate = E),
          (n.lastBaseUpdate = p),
          u === null && (n.shared.lanes = 0),
          (pa |= i),
          (e.lanes = i),
          (e.memoizedState = _));
      }
    }
    function Um(e, t) {
      if (typeof e != "function") throw Error(d(191, e));
      e.call(t);
    }
    function Hm(e, t) {
      var l = e.callbacks;
      if (l !== null)
        for (e.callbacks = null, e = 0; e < l.length; e++) Um(l[e], t);
    }
    var ha = Je(null),
      qc = Je(0);
    function qm(e, t) {
      ((e = ta), Ne(qc, e), Ne(ha, t), (ta = e | t.baseLanes));
    }
    function Hf() {
      (Ne(qc, ta), Ne(ha, ha.current));
    }
    function qf() {
      ((ta = qc.current), Ze(ha), Ze(qc));
    }
    var zt = Je(null),
      Ot = null;
    function ya(e) {
      var t = e.alternate;
      (Ne(_t, _t.current & 1),
        Ne(zt, e),
        Ot === null &&
          (t === null || ha.current !== null || t.memoizedState !== null) &&
          (Ot = e));
    }
    function Bf(e) {
      (Ne(_t, _t.current), Ne(zt, e), Ot === null && (Ot = e));
    }
    function Bm(e) {
      e.tag === 22
        ? (Ne(_t, _t.current), Ne(zt, e), Ot === null && (Ot = e))
        : ga();
    }
    function ga() {
      (Ne(_t, _t.current), Ne(zt, zt.current));
    }
    function Ft(e) {
      (Ze(zt), Ot === e && (Ot = null), Ze(_t));
    }
    var _t = Je(0);
    function Au(e, t) {
      (Ne(zt, zt.current), Ne(_t, t));
    }
    function Yf(e) {
      (Ze(_t), Ze(zt), Ot === e && (Ot = null));
    }
    function Bc(e) {
      for (var t = e; t !== null; ) {
        if (t.tag === 13) {
          var l = t.memoizedState;
          if (l !== null && ((l = l.dehydrated), l === null || ur(l) || cr(l)))
            return t;
        } else if (
          t.tag === 19 &&
          t.memoizedProps.revealOrder !== "independent"
        ) {
          if ((t.flags & 128) !== 0) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var Wl = 0,
      oe = null,
      Ye = null,
      it = null,
      Yc = !1,
      Cn = !1,
      Fa = !1,
      Gc = 0,
      Cu = 0,
      Dn = null,
      Ry = 0;
    function Ie() {
      throw Error(d(321));
    }
    function Gf(e, t) {
      if (t === null) return !1;
      for (var l = 0; l < t.length && l < e.length; l++)
        if (!kt(e[l], t[l])) return !1;
      return !0;
    }
    function xf(e, t, l, a, n, u) {
      return (
        (Wl = u),
        (oe = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (Y.H = e === null || e.memoizedState === null ? Ed : Sd),
        (Fa = !1),
        (u = l(a, n)),
        (Fa = !1),
        Cn && (u = Gm(t, l, a, n)),
        Ym(e),
        u
      );
    }
    function Ym(e) {
      Y.H = Zc;
      var t = Ye !== null && Ye.next !== null;
      if (
        ((Wl = 0), (it = Ye = oe = null), (Yc = !1), (Cu = 0), (Dn = null), t)
      )
        throw Error(d(300));
      e === null ||
        ft ||
        ((e = e.dependencies), e !== null && Cc(e) && (ft = !0));
    }
    function Gm(e, t, l, a) {
      oe = e;
      var n = 0;
      do {
        if ((Cn && (Dn = null), (Cu = 0), (Cn = !1), 25 <= n))
          throw Error(d(301));
        if (((n += 1), (it = Ye = null), e.updateQueue != null)) {
          var u = e.updateQueue;
          ((u.lastEffect = null),
            (u.events = null),
            (u.stores = null),
            u.memoCache != null && (u.memoCache.index = 0));
        }
        ((Y.H = jy), (u = t(l, a)));
      } while (Cn);
      return u;
    }
    function Uy() {
      var e = Y.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == "function" ? Du(t) : t),
        (e = e.useState()[0]),
        (Ye !== null ? Ye.memoizedState : null) !== e && (oe.flags |= 1024),
        t
      );
    }
    function jf() {
      var e = Gc !== 0;
      return ((Gc = 0), e);
    }
    function Vf(e, t, l) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l));
    }
    function Lf(e) {
      if (Yc) {
        for (e = e.memoizedState; e !== null; ) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        Yc = !1;
      }
      ((Wl = 0), (it = Ye = oe = null), (Cn = !1), (Cu = Gc = 0), (Dn = null));
    }
    function qt() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        it === null ? (oe.memoizedState = it = e) : (it = it.next = e),
        it
      );
    }
    function at() {
      if (Ye === null) {
        var e = oe.alternate;
        e = e !== null ? e.memoizedState : null;
      } else e = Ye.next;
      var t = it === null ? oe.memoizedState : it.next;
      if (t !== null) ((it = t), (Ye = e));
      else {
        if (e === null)
          throw oe.alternate === null ? Error(d(467)) : Error(d(310));
        ((Ye = e),
          (e = {
            memoizedState: Ye.memoizedState,
            baseState: Ye.baseState,
            baseQueue: Ye.baseQueue,
            queue: Ye.queue,
            next: null,
          }),
          it === null ? (oe.memoizedState = it = e) : (it = it.next = e));
      }
      return it;
    }
    function xc() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function Du(e) {
      var t = Cu;
      return (
        (Cu += 1),
        Dn === null && (Dn = []),
        (e = Cm(Dn, e, t)),
        (t = oe),
        (it === null ? t.memoizedState : it.next) === null &&
          ((t = t.alternate),
          (Y.H = t === null || t.memoizedState === null ? Ed : Sd)),
        e
      );
    }
    function jc(e) {
      if (e !== null && typeof e == "object") {
        if (typeof e.then == "function") return Du(e);
        if (e.$$typeof === A) return;
        if (e.$$typeof === M) return Nt(e);
      }
      throw Error(d(438, String(e)));
    }
    function Qf(e) {
      var t = null,
        l = oe.updateQueue;
      if ((l !== null && (t = l.memoCache), t == null)) {
        var a = oe.alternate;
        a !== null &&
          ((a = a.updateQueue),
          a !== null &&
            ((a = a.memoCache),
            a != null &&
              (t = {
                data: a.data.map(function (n) {
                  return n.slice();
                }),
                index: 0,
              })));
      }
      if (
        (t == null && (t = { data: [], index: 0 }),
        l === null && ((l = xc()), (oe.updateQueue = l)),
        (l.memoCache = t),
        (l = t.data[t.index]),
        l === void 0)
      )
        for (l = t.data[t.index] = Array(e), a = 0; a < e; a++) l[a] = Dt;
      return (t.index++, l);
    }
    function Il(e, t) {
      return typeof t == "function" ? t(e) : t;
    }
    function Vc(e) {
      var t = at();
      return Xf(t, Ye, e);
    }
    function Xf(e, t, l) {
      var a = e.queue;
      if (a === null) throw Error(d(311));
      a.lastRenderedReducer = l;
      var n = e.baseQueue,
        u = a.pending;
      if (u !== null) {
        if (n !== null) {
          var i = n.next;
          ((n.next = u.next), (u.next = i));
        }
        ((t.baseQueue = n = u), (a.pending = null));
      }
      if (((u = e.baseState), n === null)) e.memoizedState = u;
      else {
        t = n.next;
        var f = (i = null),
          o = null,
          E = t,
          p = !1;
        do {
          var _ = E.lane & -536870913;
          if (_ !== E.lane ? (be & _) === _ : (Wl & _) === _) {
            var h = E.revertLane;
            if (h === 0)
              (o !== null &&
                (o = o.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: E.action,
                    hasEagerState: E.hasEagerState,
                    eagerState: E.eagerState,
                    next: null,
                  }),
                _ === Za && (p = !0));
            else if ((Wl & h) === h) {
              ((E = E.next), h === Za && (p = !0));
              continue;
            } else
              ((_ = {
                lane: 0,
                revertLane: E.revertLane,
                gesture: null,
                action: E.action,
                hasEagerState: E.hasEagerState,
                eagerState: E.eagerState,
                next: null,
              }),
                o === null ? ((f = o = _), (i = u)) : (o = o.next = _),
                (oe.lanes |= h),
                (pa |= h));
            ((_ = E.action),
              Fa && l(u, _),
              (u = E.hasEagerState ? E.eagerState : l(u, _)));
          } else
            ((h = {
              lane: _,
              revertLane: E.revertLane,
              gesture: E.gesture,
              action: E.action,
              hasEagerState: E.hasEagerState,
              eagerState: E.eagerState,
              next: null,
            }),
              o === null ? ((f = o = h), (i = u)) : (o = o.next = h),
              (oe.lanes |= _),
              (pa |= _));
          E = E.next;
        } while (E !== null && E !== t);
        if (
          (o === null ? (i = u) : (o.next = f),
          !kt(u, e.memoizedState) && ((ft = !0), p && ((l = zn), l !== null)))
        )
          throw l;
        ((e.memoizedState = u),
          (e.baseState = i),
          (e.baseQueue = o),
          (a.lastRenderedState = u));
      }
      return (n === null && (a.lanes = 0), [e.memoizedState, a.dispatch]);
    }
    function Zf(e) {
      var t = at(),
        l = t.queue;
      if (l === null) throw Error(d(311));
      l.lastRenderedReducer = e;
      var a = l.dispatch,
        n = l.pending,
        u = t.memoizedState;
      if (n !== null) {
        l.pending = null;
        var i = (n = n.next);
        do ((u = e(u, i.action)), (i = i.next));
        while (i !== n);
        (kt(u, t.memoizedState) || (ft = !0),
          (t.memoizedState = u),
          t.baseQueue === null && (t.baseState = u),
          (l.lastRenderedState = u));
      }
      return [u, a];
    }
    function xm(e, t, l) {
      var a = oe,
        n = at(),
        u = ve;
      if (u) {
        if (l === void 0) throw Error(d(407));
        l = l();
      } else l = t();
      var i = !kt((Ye || n).memoizedState, l);
      if (
        (i && ((n.memoizedState = l), (ft = !0)),
        (n = n.queue),
        Jf(Lm.bind(null, a, n, e), [e]),
        (e =
          n.getSnapshot !== t ||
          i ||
          (it !== null && (it.memoizedState.tag & 1) !== 0)),
        On(e ? 9 : 8, { destroy: void 0 }, Vm.bind(null, a, n, l, t), null),
        e)
      ) {
        if (((a.flags |= 2048), xe === null)) throw Error(d(349));
        u || (Wl & 127) !== 0 || jm(a, t, l);
      }
      return l;
    }
    function jm(e, t, l) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: l }),
        (t = oe.updateQueue),
        t === null
          ? ((t = xc()), (oe.updateQueue = t), (t.stores = [e]))
          : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e)));
    }
    function Vm(e, t, l, a) {
      ((t.value = l), (t.getSnapshot = a), Qm(t) && Xm(e));
    }
    function Lm(e, t, l) {
      return l(function () {
        Qm(t) && Xm(e);
      });
    }
    function Qm(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var l = t();
        return !kt(e, l);
      } catch {
        return !0;
      }
    }
    function Xm(e) {
      var t = xa(e, 2);
      t !== null && Qt(t, e, 2);
    }
    function wf(e) {
      var t = qt();
      if (typeof e == "function") {
        var l = e;
        if (((e = l()), Fa)) {
          je(!0);
          try {
            l();
          } finally {
            je(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Il,
          lastRenderedState: e,
        }),
        t
      );
    }
    function Zm(e, t, l, a) {
      return ((e.baseState = l), Xf(e, Ye, typeof a == "function" ? a : Il));
    }
    function Hy(e, t, l, a, n) {
      if (Xc(e)) throw Error(d(485));
      if (((e = t.action), e !== null)) {
        var u = {
          payload: n,
          action: e,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (i) {
            u.listeners.push(i);
          },
        };
        (Y.T !== null ? l(!0) : (u.isTransition = !1),
          a(u),
          (l = t.pending),
          l === null
            ? ((u.next = t.pending = u), wm(t, u))
            : ((u.next = l.next), (t.pending = l.next = u)));
      }
    }
    function wm(e, t) {
      var l = t.action,
        a = t.payload,
        n = e.state;
      if (t.isTransition) {
        var u = Y.T,
          i = {};
        ((i.types = u !== null ? u.types : null), (Y.T = i));
        try {
          var f = l(n, a),
            o = Y.S;
          (o !== null && o(i, f), Km(e, t, f));
        } catch (E) {
          Kf(e, t, E);
        } finally {
          (u !== null && i.types !== null && (u.types = i.types), (Y.T = u));
        }
      } else
        try {
          ((u = l(n, a)), Km(e, t, u));
        } catch (E) {
          Kf(e, t, E);
        }
    }
    function Km(e, t, l) {
      l !== null && typeof l == "object" && typeof l.then == "function"
        ? l.then(
            function (a) {
              Jm(e, t, a);
            },
            function (a) {
              return Kf(e, t, a);
            },
          )
        : Jm(e, t, l);
    }
    function Jm(e, t, l) {
      ((t.status = "fulfilled"),
        (t.value = l),
        km(t),
        (e.state = l),
        (t = e.pending),
        t !== null &&
          ((l = t.next),
          l === t
            ? (e.pending = null)
            : ((l = l.next), (t.next = l), wm(e, l))));
    }
    function Kf(e, t, l) {
      var a = e.pending;
      if (((e.pending = null), a !== null)) {
        a = a.next;
        do ((t.status = "rejected"), (t.reason = l), km(t), (t = t.next));
        while (t !== a);
      }
      e.action = null;
    }
    function km(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function Fm(e, t) {
      return t;
    }
    function $m(e, t) {
      if (ve) {
        var l = xe.formState;
        if (l !== null) {
          e: {
            var a = oe;
            if (ve) {
              if (Ve) {
                t: {
                  for (var n = Ve, u = fl; n.nodeType !== 8; ) {
                    if (!u) {
                      n = null;
                      break t;
                    }
                    if (((n = rl(n.nextSibling)), n === null)) {
                      n = null;
                      break t;
                    }
                  }
                  ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
                }
                if (n) {
                  ((Ve = rl(n.nextSibling)), (a = n.data === "F!"));
                  break e;
                }
              }
              oa(a);
            }
            a = !1;
          }
          a && (t = l[0]);
        }
      }
      return (
        (l = qt()),
        (l.memoizedState = l.baseState = t),
        (a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Fm,
          lastRenderedState: t,
        }),
        (l.queue = a),
        (l = hd.bind(null, oe, a)),
        (a.dispatch = l),
        (a = wf(!1)),
        (u = If.bind(null, oe, !1, a.queue)),
        (a = qt()),
        (n = { state: t, dispatch: null, action: e, pending: null }),
        (a.queue = n),
        (l = Hy.bind(null, oe, n, u, l)),
        (n.dispatch = l),
        (a.memoizedState = e),
        [t, l, !1]
      );
    }
    function Wm(e) {
      var t = at();
      return Im(t, Ye, e);
    }
    function Im(e, t, l) {
      if (
        ((t = Xf(e, t, Fm)[0]),
        (e = Vc(Il)[0]),
        typeof t == "object" && t !== null && typeof t.then == "function")
      )
        try {
          var a = Du(t);
        } catch (i) {
          throw i === _n ? Mc : i;
        }
      else a = t;
      t = at();
      var n = t.queue,
        u = n.dispatch;
      return (
        l !== t.memoizedState &&
          ((oe.flags |= 2048),
          On(9, { destroy: void 0 }, qy.bind(null, n, l), null)),
        [a, u, e]
      );
    }
    function qy(e, t) {
      e.action = t;
    }
    function Pm(e) {
      var t = at(),
        l = Ye;
      if (l !== null) return Im(t, l, e);
      (at(), (t = t.memoizedState), (l = at()));
      var a = l.queue.dispatch;
      return ((l.memoizedState = e), [t, a, !1]);
    }
    function On(e, t, l, a) {
      return (
        (e = { tag: e, create: l, deps: a, inst: t, next: null }),
        (t = oe.updateQueue),
        t === null && ((t = xc()), (oe.updateQueue = t)),
        (l = t.lastEffect),
        l === null
          ? (t.lastEffect = e.next = e)
          : ((a = l.next), (l.next = e), (e.next = a), (t.lastEffect = e)),
        e
      );
    }
    function ed() {
      return at().memoizedState;
    }
    function Lc(e, t, l, a) {
      var n = qt();
      ((oe.flags |= e),
        (n.memoizedState = On(
          1 | t,
          { destroy: void 0 },
          l,
          a === void 0 ? null : a,
        )));
    }
    function Qc(e, t, l, a) {
      var n = at();
      a = a === void 0 ? null : a;
      var u = n.memoizedState.inst;
      Ye !== null && a !== null && Gf(a, Ye.memoizedState.deps)
        ? (n.memoizedState = On(t, u, l, a))
        : ((oe.flags |= e), (n.memoizedState = On(1 | t, u, l, a)));
    }
    function td(e, t) {
      Lc(8390656, 8, e, t);
    }
    function Jf(e, t) {
      Qc(2048, 8, e, t);
    }
    function By(e) {
      oe.flags |= 4;
      var t = oe.updateQueue;
      if (t === null) ((t = xc()), (oe.updateQueue = t), (t.events = [e]));
      else {
        var l = t.events;
        l === null ? (t.events = [e]) : l.push(e);
      }
    }
    function ld(e) {
      var t = at().memoizedState;
      return (
        By({ ref: t, nextImpl: e }),
        function () {
          if ((Oe & 2) !== 0) throw Error(d(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function ad(e, t) {
      return Qc(4, 2, e, t);
    }
    function nd(e, t) {
      return Qc(4, 4, e, t);
    }
    function ud(e, t) {
      if (typeof t == "function") {
        e = e();
        var l = t(e);
        return function () {
          typeof l == "function" ? l() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function cd(e, t, l) {
      ((l = l != null ? l.concat([e]) : null),
        Qc(4, 4, ud.bind(null, t, e), l));
    }
    function kf() {}
    function id(e, t) {
      var l = at();
      t = t === void 0 ? null : t;
      var a = l.memoizedState;
      return t !== null && Gf(t, a[1]) ? a[0] : ((l.memoizedState = [e, t]), e);
    }
    function fd(e, t) {
      var l = at();
      t = t === void 0 ? null : t;
      var a = l.memoizedState;
      if (t !== null && Gf(t, a[1])) return a[0];
      if (((a = e()), Fa)) {
        je(!0);
        try {
          e();
        } finally {
          je(!1);
        }
      }
      return ((l.memoizedState = [a, t]), a);
    }
    function Ff(e, t, l) {
      return l === void 0 || ((Wl & 1073741824) !== 0 && (be & 261930) === 0)
        ? (e.memoizedState = t)
        : ((e.memoizedState = l), (e = E0()), (oe.lanes |= e), (pa |= e), l);
    }
    function od(e, t, l, a) {
      return kt(l, t)
        ? l
        : ha.current !== null
          ? ((e = Ff(e, l, a)), kt(e, t) || (ft = !0), e)
          : (Wl & 106) === 0 || ((Wl & 1073741824) !== 0 && (be & 261930) === 0)
            ? ((ft = !0), (e.memoizedState = l))
            : ((e = E0()), (oe.lanes |= e), (pa |= e), t);
    }
    function rd(e, t, l, a, n) {
      var u = I.p;
      I.p = u !== 0 && 8 > u ? u : 8;
      var i = Y.T,
        f = {};
      ((f.types = i !== null ? i.types : null), (Y.T = f), If(e, !1, t, l));
      try {
        var o = n(),
          E = Y.S;
        if (
          (E !== null && E(f, o),
          o !== null && typeof o == "object" && typeof o.then == "function")
        ) {
          var p = My(o, a);
          Ou(e, t, p, Pt(e));
        } else Ou(e, t, a, Pt(e));
      } catch (_) {
        Ou(e, t, { then: function () {}, status: "rejected", reason: _ }, Pt());
      } finally {
        ((I.p = u),
          i !== null && f.types !== null && (i.types = f.types),
          (Y.T = i));
      }
    }
    function Yy() {}
    function $f(e, t, l, a) {
      if (e.tag !== 5) throw Error(d(476));
      var n = sd(e).queue;
      rd(
        e,
        n,
        t,
        st,
        l === null
          ? Yy
          : function () {
              return (md(e), l(a));
            },
      );
    }
    function sd(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: st,
        baseState: st,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Il,
          lastRenderedState: st,
        },
        next: null,
      };
      var l = {};
      return (
        (t.next = {
          memoizedState: l,
          baseState: l,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Il,
            lastRenderedState: l,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function md(e) {
      var t = sd(e);
      (t.next === null && (t = e.alternate.memoizedState),
        Ou(e, t.next.queue, {}, Pt()));
    }
    function Wf() {
      return Nt(kn);
    }
    function dd() {
      return at().memoizedState;
    }
    function vd() {
      return at().memoizedState;
    }
    function Gy(e) {
      for (var t = e.return; t !== null; ) {
        switch (t.tag) {
          case 24:
          case 3:
            var l = Pt();
            e = da(l);
            var a = va(t, e, l);
            (a !== null && (Qt(a, t, l), Nu(a, t, l)),
              (t = { cache: _f() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function xy(e, t, l) {
      var a = Pt();
      ((l = {
        lane: a,
        revertLane: 0,
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        Xc(e)
          ? yd(t, l)
          : ((l = yf(e, t, l, a)), l !== null && (Qt(l, e, a), gd(l, t, a))));
    }
    function hd(e, t, l) {
      var a = Pt();
      Ou(e, t, l, a);
    }
    function Ou(e, t, l, a) {
      var n = {
        lane: a,
        revertLane: 0,
        gesture: null,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (Xc(e)) yd(t, n);
      else {
        var u = e.alternate;
        if (
          e.lanes === 0 &&
          (u === null || u.lanes === 0) &&
          ((u = t.lastRenderedReducer), u !== null)
        )
          try {
            var i = t.lastRenderedState,
              f = u(i, l);
            if (((n.hasEagerState = !0), (n.eagerState = f), kt(f, i)))
              return (bc(e, t, n, 0), xe === null && Sc(), !1);
          } catch {}
        if (((l = yf(e, t, n, a)), l !== null))
          return (Qt(l, e, a), gd(l, t, a), !0);
      }
      return !1;
    }
    function If(e, t, l, a) {
      if (
        ((a = {
          lane: 2,
          revertLane: Xo(),
          gesture: null,
          action: a,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        Xc(e))
      ) {
        if (t) throw Error(d(479));
      } else ((t = yf(e, l, a, 2)), t !== null && Qt(t, e, 2));
    }
    function Xc(e) {
      var t = e.alternate;
      return e === oe || (t !== null && t === oe);
    }
    function yd(e, t) {
      Cn = Yc = !0;
      var l = e.pending;
      (l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
        (e.pending = t));
    }
    function gd(e, t, l) {
      if ((l & 4194048) !== 0) {
        var a = t.lanes;
        ((a &= e.pendingLanes), (l |= a), (t.lanes = l), Es(e, l));
      }
    }
    var Zc = {
        readContext: Nt,
        use: jc,
        useCallback: Ie,
        useContext: Ie,
        useEffect: Ie,
        useImperativeHandle: Ie,
        useLayoutEffect: Ie,
        useInsertionEffect: Ie,
        useMemo: Ie,
        useReducer: Ie,
        useRef: Ie,
        useState: Ie,
        useDebugValue: Ie,
        useDeferredValue: Ie,
        useTransition: Ie,
        useSyncExternalStore: Ie,
        useId: Ie,
        useHostTransitionStatus: Ie,
        useFormState: Ie,
        useActionState: Ie,
        useOptimistic: Ie,
        useMemoCache: Ie,
        useCacheRefresh: Ie,
        useEffectEvent: Ie,
      },
      Ed = {
        readContext: Nt,
        use: jc,
        useCallback: function (e, t) {
          return ((qt().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: Nt,
        useEffect: td,
        useImperativeHandle: function (e, t, l) {
          ((l = l != null ? l.concat([e]) : null),
            Lc(4194308, 4, ud.bind(null, t, e), l));
        },
        useLayoutEffect: function (e, t) {
          return Lc(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Lc(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var l = qt();
          t = t === void 0 ? null : t;
          var a = e();
          if (Fa) {
            je(!0);
            try {
              e();
            } finally {
              je(!1);
            }
          }
          return ((l.memoizedState = [a, t]), a);
        },
        useReducer: function (e, t, l) {
          var a = qt();
          if (l !== void 0) {
            var n = l(t);
            if (Fa) {
              je(!0);
              try {
                l(t);
              } finally {
                je(!1);
              }
            }
          } else n = t;
          return (
            (a.memoizedState = a.baseState = n),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: n,
            }),
            (a.queue = e),
            (e = e.dispatch = xy.bind(null, oe, e)),
            [a.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = qt();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = wf(e);
          var t = e.queue,
            l = hd.bind(null, oe, t);
          return ((t.dispatch = l), [e.memoizedState, l]);
        },
        useDebugValue: kf,
        useDeferredValue: function (e, t) {
          var l = qt();
          return Ff(l, e, t);
        },
        useTransition: function () {
          var e = wf(!1);
          return (
            (e = rd.bind(null, oe, e.queue, !0, !1)),
            (qt().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, l) {
          var a = oe,
            n = qt();
          if (ve) {
            if (l === void 0) throw Error(d(407));
            l = l();
          } else {
            if (((l = t()), xe === null)) throw Error(d(349));
            (be & 127) !== 0 || jm(a, t, l);
          }
          n.memoizedState = l;
          var u = { value: l, getSnapshot: t };
          return (
            (n.queue = u),
            td(Lm.bind(null, a, u, e), [e]),
            (a.flags |= 2048),
            On(9, { destroy: void 0 }, Vm.bind(null, a, u, l, t), null),
            l
          );
        },
        useId: function () {
          var e = qt(),
            t = xe.identifierPrefix;
          if (ve) {
            var l = Ml,
              a = Ol;
            ((l = (a & ~(1 << (32 - lt(a) - 1))).toString(32) + l),
              (t = "_" + t + "R_" + l),
              (l = Gc++),
              0 < l && (t += "H" + l.toString(32)),
              (t += "_"));
          } else ((l = Ry++), (t = "_" + t + "r_" + l.toString(32) + "_"));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: Wf,
        useFormState: $m,
        useActionState: $m,
        useOptimistic: function (e) {
          var t = qt();
          t.memoizedState = t.baseState = e;
          var l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = l),
            (t = If.bind(null, oe, !0, l)),
            (l.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: Qf,
        useCacheRefresh: function () {
          return (qt().memoizedState = Gy.bind(null, oe));
        },
        useEffectEvent: function (e) {
          var t = qt(),
            l = { impl: e };
          return (
            (t.memoizedState = l),
            function () {
              if ((Oe & 2) !== 0) throw Error(d(440));
              return l.impl.apply(void 0, arguments);
            }
          );
        },
      },
      Sd = {
        readContext: Nt,
        use: jc,
        useCallback: id,
        useContext: Nt,
        useEffect: Jf,
        useImperativeHandle: cd,
        useInsertionEffect: ad,
        useLayoutEffect: nd,
        useMemo: fd,
        useReducer: Vc,
        useRef: ed,
        useState: function () {
          return Vc(Il);
        },
        useDebugValue: kf,
        useDeferredValue: function (e, t) {
          var l = at();
          return od(l, Ye.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Vc(Il)[0],
            t = at().memoizedState;
          return [typeof e == "boolean" ? e : Du(e), t];
        },
        useSyncExternalStore: xm,
        useId: dd,
        useHostTransitionStatus: Wf,
        useFormState: Wm,
        useActionState: Wm,
        useOptimistic: function (e, t) {
          var l = at();
          return Zm(l, Ye, e, t);
        },
        useMemoCache: Qf,
        useCacheRefresh: vd,
        useEffectEvent: ld,
      },
      jy = {
        readContext: Nt,
        use: jc,
        useCallback: id,
        useContext: Nt,
        useEffect: Jf,
        useImperativeHandle: cd,
        useInsertionEffect: ad,
        useLayoutEffect: nd,
        useMemo: fd,
        useReducer: Zf,
        useRef: ed,
        useState: function () {
          return Zf(Il);
        },
        useDebugValue: kf,
        useDeferredValue: function (e, t) {
          var l = at();
          return Ye === null ? Ff(l, e, t) : od(l, Ye.memoizedState, e, t);
        },
        useTransition: function () {
          var e = Zf(Il)[0],
            t = at().memoizedState;
          return [typeof e == "boolean" ? e : Du(e), t];
        },
        useSyncExternalStore: xm,
        useId: dd,
        useHostTransitionStatus: Wf,
        useFormState: Pm,
        useActionState: Pm,
        useOptimistic: function (e, t) {
          var l = at();
          return Ye !== null
            ? Zm(l, Ye, e, t)
            : ((l.baseState = e), [e, l.queue.dispatch]);
        },
        useMemoCache: Qf,
        useCacheRefresh: vd,
        useEffectEvent: ld,
      };
    function Pf(e, t, l, a) {
      ((t = e.memoizedState),
        (l = l(a, t)),
        (l = l == null ? t : F({}, t, l)),
        (e.memoizedState = l),
        e.lanes === 0 && (e.updateQueue.baseState = l));
    }
    var eo = {
      enqueueSetState: function (e, t, l) {
        e = e._reactInternals;
        var a = Pt(),
          n = da(a);
        ((n.payload = t),
          l != null && (n.callback = l),
          (t = va(e, n, a)),
          t !== null && (Qt(t, e, a), Nu(t, e, a)));
      },
      enqueueReplaceState: function (e, t, l) {
        e = e._reactInternals;
        var a = Pt(),
          n = da(a);
        ((n.tag = 1),
          (n.payload = t),
          l != null && (n.callback = l),
          (t = va(e, n, a)),
          t !== null && (Qt(t, e, a), Nu(t, e, a)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var l = Pt(),
          a = da(l);
        ((a.tag = 2),
          t != null && (a.callback = t),
          (t = va(e, a, l)),
          t !== null && (Qt(t, e, l), Nu(t, e, l)));
      },
    };
    function bd(e, t, l, a, n, u, i) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == "function"
          ? e.shouldComponentUpdate(a, u, i)
          : t.prototype && t.prototype.isPureReactComponent
            ? !hu(l, a) || !hu(n, u)
            : !0
      );
    }
    function pd(e, t, l, a) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == "function" &&
          t.componentWillReceiveProps(l, a),
        typeof t.UNSAFE_componentWillReceiveProps == "function" &&
          t.UNSAFE_componentWillReceiveProps(l, a),
        t.state !== e && eo.enqueueReplaceState(t, t.state, null));
    }
    function $a(e, t) {
      var l = t;
      if ("ref" in t) {
        l = {};
        for (var a in t) a !== "ref" && (l[a] = t[a]);
      }
      if ((e = e.defaultProps)) {
        l === t && (l = F({}, l));
        for (var n in e) l[n] === void 0 && (l[n] = e[n]);
      }
      return l;
    }
    function Td(e) {
      Ec(e);
    }
    function Nd(e) {
      console.error(e);
    }
    function zd(e) {
      Ec(e);
    }
    function wc(e, t) {
      try {
        var l = e.onUncaughtError;
        l(t.value, { componentStack: t.stack });
      } catch (a) {
        setTimeout(function () {
          throw a;
        });
      }
    }
    function _d(e, t, l) {
      try {
        var a = e.onCaughtError;
        a(l.value, {
          componentStack: l.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (n) {
        setTimeout(function () {
          throw n;
        });
      }
    }
    function to(e, t, l) {
      return (
        (l = da(l)),
        (l.tag = 3),
        (l.payload = { element: null }),
        (l.callback = function () {
          wc(e, t);
        }),
        l
      );
    }
    function Ad(e) {
      return ((e = da(e)), (e.tag = 3), e);
    }
    function Cd(e, t, l, a) {
      var n = l.type.getDerivedStateFromError;
      if (typeof n == "function") {
        var u = a.value;
        ((e.payload = function () {
          return n(u);
        }),
          (e.callback = function () {
            _d(t, l, a);
          }));
      }
      var i = l.stateNode;
      i !== null &&
        typeof i.componentDidCatch == "function" &&
        (e.callback = function () {
          (_d(t, l, a),
            typeof n != "function" &&
              (Ta === null ? (Ta = new Set([this])) : Ta.add(this)));
          var f = a.stack;
          this.componentDidCatch(a.value, {
            componentStack: f !== null ? f : "",
          });
        });
    }
    function Vy(e, t, l, a, n) {
      if (
        ((l.flags |= 32768),
        a !== null && typeof a == "object" && typeof a.then == "function")
      ) {
        if (
          ((t = l.alternate),
          t !== null && Qa(t, l, n, !0),
          (l = zt.current),
          l !== null)
        ) {
          switch (l.tag) {
            case 31:
            case 13:
            case 19:
              return (
                Ot === null
                  ? mi()
                  : l.alternate === null && Pe === 0 && (Pe = 3),
                (l.flags &= -257),
                (l.flags |= 65536),
                (l.lanes = n),
                a === Rc
                  ? (l.flags |= 16384)
                  : ((t = l.updateQueue),
                    t === null ? (l.updateQueue = new Set([a])) : t.add(a),
                    Vo(e, a, n)),
                !1
              );
            case 22:
              return (
                (l.flags |= 65536),
                a === Rc
                  ? (l.flags |= 16384)
                  : ((t = l.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([a]),
                        }),
                        (l.updateQueue = t))
                      : ((l = t.retryQueue),
                        l === null ? (t.retryQueue = new Set([a])) : l.add(a)),
                    Vo(e, a, n)),
                !1
              );
          }
          throw Error(d(435, l.tag));
        }
        return (Vo(e, a, n), mi(), !1);
      }
      if (ve)
        return (
          (t = zt.current),
          t !== null
            ? ((t.flags & 65536) === 0 && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = n),
              a !== pf && ((e = Error(d(422), { cause: a })), Eu(ul(e, l))))
            : (a !== pf && ((t = Error(d(423), { cause: a })), Eu(ul(t, l))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (n &= -n),
              (e.lanes |= n),
              (a = ul(a, l)),
              (n = to(e.stateNode, a, n)),
              Rf(e, n),
              Pe !== 4 && (Pe = 2)),
          !1
        );
      var u = Error(d(520), { cause: a });
      if (
        ((u = ul(u, l)),
        Gu === null ? (Gu = [u]) : Gu.push(u),
        Pe !== 4 && (Pe = 2),
        t === null)
      )
        return !0;
      ((a = ul(a, l)), (l = t));
      do {
        switch (l.tag) {
          case 3:
            return (
              (l.flags |= 65536),
              (e = n & -n),
              (l.lanes |= e),
              (e = to(l.stateNode, a, e)),
              Rf(l, e),
              !1
            );
          case 1:
            if (
              ((t = l.type),
              (u = l.stateNode),
              (l.flags & 128) === 0 &&
                (typeof t.getDerivedStateFromError == "function" ||
                  (u !== null &&
                    typeof u.componentDidCatch == "function" &&
                    (Ta === null || !Ta.has(u)))))
            )
              return (
                (l.flags |= 65536),
                (n &= -n),
                (l.lanes |= n),
                (n = Ad(n)),
                Cd(n, e, l, a),
                Rf(l, n),
                !1
              );
            break;
          case 22:
            if (l.memoizedState !== null) return ((l.flags |= 65536), !1);
        }
        l = l.return;
      } while (l !== null);
      return !1;
    }
    var lo = Error(d(461)),
      ft = !1;
    function dt(e, t, l, a) {
      t.child = e === null ? Rm(t, null, l, a) : ka(t, e.child, l, a);
    }
    function Dd(e, t, l, a, n) {
      l = l.render;
      var u = t.ref;
      if ("ref" in a) {
        var i = {};
        for (var f in a) f !== "ref" && (i[f] = a[f]);
      } else i = a;
      return (
        Xa(t),
        (a = xf(e, t, l, i, u, n)),
        (f = jf()),
        e !== null && !ft
          ? (Vf(e, t, n), Pl(e, t, n))
          : (ve && f && zc(t), (t.flags |= 1), dt(e, t, a, n), t.child)
      );
    }
    function Od(e, t, l, a, n) {
      if (e === null) {
        var u = l.type;
        return typeof u == "function" &&
          !gf(u) &&
          u.defaultProps === void 0 &&
          l.compare === null
          ? ((t.tag = 15), (t.type = u), Md(e, t, u, a, n))
          : ((e = Tc(l.type, null, a, t, t.mode, n)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((u = e.child), !ro(e, n))) {
        var i = u.memoizedProps;
        if (
          ((l = l.compare),
          (l = l !== null ? l : hu),
          l(i, a) && e.ref === t.ref)
        )
          return Pl(e, t, n);
      }
      return (
        (t.flags |= 1),
        (e = Jl(u, a)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Md(e, t, l, a, n) {
      if (e !== null) {
        var u = e.memoizedProps;
        if (hu(u, a) && e.ref === t.ref)
          if (((ft = !1), (t.pendingProps = a = u), ro(e, n)))
            (e.flags & 131072) !== 0 && (ft = !0);
          else return ((t.lanes = e.lanes), Pl(e, t, n));
      }
      return ao(e, t, l, a, n);
    }
    function Rd(e, t, l, a) {
      var n = a.children,
        u = e !== null ? e.memoizedState : null;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        a.mode === "hidden")
      ) {
        if ((t.flags & 128) !== 0) {
          if (((u = u !== null ? u.baseLanes | l : l), e !== null)) {
            for (a = t.child = e.child, n = 0; a !== null; )
              ((n = n | a.lanes | a.childLanes), (a = a.sibling));
            a = n & ~u;
          } else ((a = 0), (t.child = null));
          return Ud(e, t, u, l, a);
        }
        if ((l & 536870912) !== 0)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Oc(t, u !== null ? u.cachePool : null),
            u !== null ? qm(t, u) : Hf(),
            Bm(t));
        else
          return (
            (a = t.lanes = 536870912),
            Ud(e, t, u !== null ? u.baseLanes | l : l, l, a)
          );
      } else
        u !== null
          ? (Oc(t, u.cachePool), qm(t, u), ga(), (t.memoizedState = null))
          : (e !== null && Oc(t, null), Hf(), ga());
      return (dt(e, t, n, l), t.child);
    }
    function Mu(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function Ud(e, t, l, a, n) {
      var u = Cf();
      return (
        (u = u === null ? null : { parent: ct._currentValue, pool: u }),
        (t.memoizedState = { baseLanes: l, cachePool: u }),
        e !== null && Oc(t, null),
        Hf(),
        Bm(t),
        e !== null && Qa(e, t, a, !0),
        (t.childLanes = n),
        null
      );
    }
    function Kc(e, t) {
      return (
        (t = Jc({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Hd(e, t, l) {
      return (
        ka(t, e.child, null, l),
        (e = Kc(t, t.pendingProps)),
        (e.flags |= 2),
        Ft(t),
        (t.memoizedState = null),
        e
      );
    }
    function Ly(e, t, l) {
      var a = t.pendingProps,
        n = (t.flags & 128) !== 0;
      if (((t.flags &= -129), e === null)) {
        if (ve) {
          if (a.mode === "hidden")
            return (
              (e = Kc(t, a)),
              (t.lanes = 536870912),
              (e.memoizedState = { baseLanes: 0, cachePool: null }),
              Mu(null, e)
            );
          if (
            (Bf(t),
            (e = Ve)
              ? ((e = uv(e, fl)),
                (e = e !== null && e.data === "&" ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ia !== null ? { id: Ol, overflow: Ml } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (l = ym(e)),
                  (l.return = t),
                  (t.child = l),
                  (gt = t),
                  (Ve = null)))
              : (e = null),
            e === null)
          )
            throw oa(t);
          return ((t.lanes = 536870912), null);
        }
        return Kc(t, a);
      }
      var u = e.memoizedState;
      if (u !== null) {
        var i = u.dehydrated;
        if ((Bf(t), n))
          if (t.flags & 256) ((t.flags &= -257), (t = Hd(e, t, l)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(d(558));
        else if (
          (ft || Qa(e, t, l, !1), (n = (l & e.childLanes) !== 0), ft || n)
        ) {
          if (ha.current === null) {
            if (
              ((a = xe),
              a !== null && ((i = Ss(a, l)), i !== 0 && i !== u.retryLane))
            )
              throw ((u.retryLane = i), xa(e, i), Qt(a, e, i), lo);
            mi();
          }
          t = Hd(e, t, l);
        } else
          ((e = u.treeContext),
            (Ve = rl(i.nextSibling)),
            (gt = t),
            (ve = !0),
            (fa = null),
            (fl = !1),
            e !== null && Sm(t, e),
            (t = Kc(t, a)),
            (t.flags |= 134221824));
        return t;
      }
      return (
        (e = Jl(e.child, { mode: a.mode, children: a.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Mn(e, t) {
      var l = t.ref;
      if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof l != "function" && typeof l != "object") throw Error(d(284));
        (e === null || e.ref !== l) && (t.flags |= 4194816);
      }
    }
    function ao(e, t, l, a, n) {
      return (
        Xa(t),
        (l = xf(e, t, l, a, void 0, n)),
        (a = jf()),
        e !== null && !ft
          ? (Vf(e, t, n), Pl(e, t, n))
          : (ve && a && zc(t), (t.flags |= 1), dt(e, t, l, n), t.child)
      );
    }
    function qd(e, t, l, a, n, u) {
      return (
        Xa(t),
        (t.updateQueue = null),
        (l = Gm(t, a, l, n)),
        Ym(e),
        (a = jf()),
        e !== null && !ft
          ? (Vf(e, t, u), Pl(e, t, u))
          : (ve && a && zc(t), (t.flags |= 1), dt(e, t, l, u), t.child)
      );
    }
    function Bd(e, t, l, a, n) {
      if ((Xa(t), t.stateNode === null)) {
        var u = bn,
          i = l.contextType;
        (typeof i == "object" && i !== null && (u = Nt(i)),
          (u = new l(a, u)),
          (t.memoizedState =
            u.state !== null && u.state !== void 0 ? u.state : null),
          (u.updater = eo),
          (t.stateNode = u),
          (u._reactInternals = t),
          (u = t.stateNode),
          (u.props = a),
          (u.state = t.memoizedState),
          (u.refs = {}),
          Of(t),
          (i = l.contextType),
          (u.context = typeof i == "object" && i !== null ? Nt(i) : bn),
          (u.state = t.memoizedState),
          (i = l.getDerivedStateFromProps),
          typeof i == "function" &&
            (Pf(t, l, i, a), (u.state = t.memoizedState)),
          typeof l.getDerivedStateFromProps == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function" ||
            (typeof u.UNSAFE_componentWillMount != "function" &&
              typeof u.componentWillMount != "function") ||
            ((i = u.state),
            typeof u.componentWillMount == "function" && u.componentWillMount(),
            typeof u.UNSAFE_componentWillMount == "function" &&
              u.UNSAFE_componentWillMount(),
            i !== u.state && eo.enqueueReplaceState(u, u.state, null),
            _u(t, a, u, n),
            zu(),
            (u.state = t.memoizedState)),
          typeof u.componentDidMount == "function" && (t.flags |= 4194308),
          (a = !0));
      } else if (e === null) {
        u = t.stateNode;
        var f = t.memoizedProps,
          o = $a(l, f);
        u.props = o;
        var E = u.context,
          p = l.contextType;
        ((i = bn), typeof p == "object" && p !== null && (i = Nt(p)));
        var _ = l.getDerivedStateFromProps;
        ((p =
          typeof _ == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function"),
          (f = t.pendingProps !== f),
          p ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((f || E !== i) && pd(t, u, a, i)),
          (ma = !1));
        var h = t.memoizedState;
        ((u.state = h),
          _u(t, a, u, n),
          zu(),
          (E = t.memoizedState),
          f || h !== E || ma
            ? (typeof _ == "function" &&
                (Pf(t, l, _, a), (E = t.memoizedState)),
              (o = ma || bd(t, l, o, a, h, E, i))
                ? (p ||
                    (typeof u.UNSAFE_componentWillMount != "function" &&
                      typeof u.componentWillMount != "function") ||
                    (typeof u.componentWillMount == "function" &&
                      u.componentWillMount(),
                    typeof u.UNSAFE_componentWillMount == "function" &&
                      u.UNSAFE_componentWillMount()),
                  typeof u.componentDidMount == "function" &&
                    (t.flags |= 4194308))
                : (typeof u.componentDidMount == "function" &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = a),
                  (t.memoizedState = E)),
              (u.props = a),
              (u.state = E),
              (u.context = i),
              (a = o))
            : (typeof u.componentDidMount == "function" && (t.flags |= 4194308),
              (a = !1)));
      } else {
        ((u = t.stateNode),
          Mf(e, t),
          (i = t.memoizedProps),
          (p = $a(l, i)),
          (u.props = p),
          (_ = t.pendingProps),
          (h = u.context),
          (E = l.contextType),
          (o = bn),
          typeof E == "object" && E !== null && (o = Nt(E)),
          (f = l.getDerivedStateFromProps),
          (E =
            typeof f == "function" ||
            typeof u.getSnapshotBeforeUpdate == "function") ||
            (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
              typeof u.componentWillReceiveProps != "function") ||
            ((i !== _ || h !== o) && pd(t, u, a, o)),
          (ma = !1),
          (h = t.memoizedState),
          (u.state = h),
          _u(t, a, u, n),
          zu());
        var b = t.memoizedState;
        i !== _ ||
        h !== b ||
        ma ||
        (e !== null && e.dependencies !== null && Cc(e.dependencies))
          ? (typeof f == "function" && (Pf(t, l, f, a), (b = t.memoizedState)),
            (p =
              ma ||
              bd(t, l, p, a, h, b, o) ||
              (e !== null && e.dependencies !== null && Cc(e.dependencies)))
              ? (E ||
                  (typeof u.UNSAFE_componentWillUpdate != "function" &&
                    typeof u.componentWillUpdate != "function") ||
                  (typeof u.componentWillUpdate == "function" &&
                    u.componentWillUpdate(a, b, o),
                  typeof u.UNSAFE_componentWillUpdate == "function" &&
                    u.UNSAFE_componentWillUpdate(a, b, o)),
                typeof u.componentDidUpdate == "function" && (t.flags |= 4),
                typeof u.getSnapshotBeforeUpdate == "function" &&
                  (t.flags |= 1024))
              : (typeof u.componentDidUpdate != "function" ||
                  (i === e.memoizedProps && h === e.memoizedState) ||
                  (t.flags |= 4),
                typeof u.getSnapshotBeforeUpdate != "function" ||
                  (i === e.memoizedProps && h === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = a),
                (t.memoizedState = b)),
            (u.props = a),
            (u.state = b),
            (u.context = o),
            (a = p))
          : (typeof u.componentDidUpdate != "function" ||
              (i === e.memoizedProps && h === e.memoizedState) ||
              (t.flags |= 4),
            typeof u.getSnapshotBeforeUpdate != "function" ||
              (i === e.memoizedProps && h === e.memoizedState) ||
              (t.flags |= 1024),
            (a = !1));
      }
      return (
        (u = a),
        Mn(e, t),
        (a = (t.flags & 128) !== 0),
        u || a
          ? ((u = t.stateNode),
            (l =
              a && typeof l.getDerivedStateFromError != "function"
                ? null
                : u.render()),
            (t.flags |= 1),
            e !== null && a
              ? ((t.child = ka(t, e.child, null, n)),
                (t.child = ka(t, null, l, n)))
              : dt(e, t, l, n),
            (t.memoizedState = u.state),
            (e = t.child))
          : (e = Pl(e, t, n)),
        e
      );
    }
    function Yd(e, t, l, a) {
      return (Va(), (t.flags |= 256), dt(e, t, l, a), t.child);
    }
    var no = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function uo(e) {
      return { baseLanes: e, cachePool: _m() };
    }
    function co(e, t, l) {
      return ((e = e !== null ? e.childLanes & ~l : 0), t && (e |= It), e);
    }
    function Gd(e, t, l) {
      var a = t.pendingProps,
        n = !1,
        u = (t.flags & 128) !== 0,
        i;
      if (
        ((i = u) ||
          (i =
            e !== null && e.memoizedState === null
              ? !1
              : (_t.current & 2) !== 0),
        i && ((n = !0), (t.flags &= -129)),
        (i = (t.flags & 32) !== 0),
        (t.flags &= -33),
        e === null)
      ) {
        if (ve) {
          if (
            (n ? ya(t) : ga(),
            (e = Ve)
              ? ((e = uv(e, fl)),
                (e = e !== null && e.data !== "&" ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: ia !== null ? { id: Ol, overflow: Ml } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (l = ym(e)),
                  (l.return = t),
                  (t.child = l),
                  (gt = t),
                  (Ve = null)))
              : (e = null),
            e === null)
          )
            throw oa(t);
          return (cr(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
        }
        return (
          (u = a.children),
          (a = a.fallback),
          n
            ? (ga(),
              (n = t.mode),
              (u = Jc({ mode: "hidden", children: u }, n)),
              (a = ja(a, n, l, null)),
              (u.return = t),
              (a.return = t),
              (u.sibling = a),
              (t.child = u),
              (a = t.child),
              (a.memoizedState = uo(l)),
              (a.childLanes = co(e, i, l)),
              (t.memoizedState = no),
              Mu(null, a))
            : (ya(t), io(t, u))
        );
      }
      var f = e.memoizedState;
      if (f !== null) {
        var o = f.dehydrated;
        if (o !== null) return Qy(e, t, u, i, a, o, f, l);
      }
      return n
        ? (ga(),
          (n = a.fallback),
          (u = t.mode),
          (f = e.child),
          (o = f.sibling),
          (a = Jl(f, { mode: "hidden", children: a.children })),
          (a.subtreeFlags = f.subtreeFlags & 1206910976),
          o !== null
            ? (n = Jl(o, n))
            : ((n = ja(n, u, l, null)), (n.flags |= 2)),
          (n.return = t),
          (a.return = t),
          (a.sibling = n),
          (t.child = a),
          Mu(null, a),
          (a = t.child),
          (n = e.child.memoizedState),
          n === null
            ? (n = uo(l))
            : ((u = n.cachePool),
              u !== null
                ? ((f = ct._currentValue),
                  (u = u.parent !== f ? { parent: f, pool: f } : u))
                : (u = _m()),
              (n = { baseLanes: n.baseLanes | l, cachePool: u })),
          (a.memoizedState = n),
          (a.childLanes = co(e, i, l)),
          (t.memoizedState = no),
          Mu(e.child, a))
        : (ya(t),
          (l = e.child),
          (e = l.sibling),
          (l = Jl(l, { mode: "visible", children: a.children })),
          (l.return = t),
          (l.sibling = null),
          e !== null &&
            ((i = t.deletions),
            i === null ? ((t.deletions = [e]), (t.flags |= 16)) : i.push(e)),
          (t.child = l),
          (t.memoizedState = null),
          l);
    }
    function io(e, t) {
      return (
        (t = Jc({ mode: "visible", children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Jc(e, t) {
      return ((e = xt(22, e, null, t)), (e.lanes = 0), e);
    }
    function kc(e, t, l) {
      return (
        ka(t, e.child, null, l),
        (e = io(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function Qy(e, t, l, a, n, u, i, f) {
      if (l)
        return t.flags & 256
          ? (ya(t), (t.flags &= -257), kc(e, t, f))
          : t.memoizedState !== null
            ? (ga(), (t.child = e.child), (t.flags |= 128), null)
            : (ga(),
              (u = n.fallback),
              (i = t.mode),
              (n = Jc({ mode: "visible", children: n.children }, i)),
              (u = ja(u, i, f, null)),
              (u.flags |= 2),
              (n.return = t),
              (u.return = t),
              (n.sibling = u),
              (t.child = n),
              ka(t, e.child, null, f),
              (n = t.child),
              (n.memoizedState = uo(f)),
              (n.childLanes = co(e, a, f)),
              (t.memoizedState = no),
              Mu(null, n));
      if ((ya(t), cr(u))) {
        if (((a = u.nextSibling && u.nextSibling.dataset), a)) var o = a.dgst;
        return (
          (a = o),
          a !== "" &&
            ((n = Error(d(419))),
            (n.stack = ""),
            (n.digest = a),
            Eu({ value: n, source: null, stack: null })),
          kc(e, t, f)
        );
      }
      if ((ft || Qa(e, t, f, !1), (a = (f & e.childLanes) !== 0), ft || a)) {
        if (ha.current !== null) return kc(e, t, f);
        if (
          ((a = xe),
          a !== null && ((n = Ss(a, f)), n !== 0 && n !== i.retryLane))
        )
          throw ((i.retryLane = n), xa(e, n), Qt(a, e, n), lo);
        return (ur(u) || mi(), kc(e, t, f));
      }
      return ur(u)
        ? ((t.flags |= 192), (t.child = e.child), null)
        : ((e = i.treeContext),
          (Ve = rl(u.nextSibling)),
          (gt = t),
          (ve = !0),
          (fa = null),
          (fl = !1),
          e !== null && Sm(t, e),
          (t = io(t, n.children)),
          (t.flags |= 134221824),
          t);
    }
    function xd(e, t, l) {
      e.lanes |= t;
      var a = e.alternate;
      (a !== null && (a.lanes |= t), Ac(e.return, t, l));
    }
    function jd(e) {
      for (var t = null; e !== null; ) {
        var l = e.alternate;
        (l !== null && Bc(l) === null && (t = e), (e = e.sibling));
      }
      return t;
    }
    function Fc(e, t, l, a, n, u) {
      var i = e.memoizedState;
      i === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: a,
            tail: l,
            tailMode: n,
            treeForkCount: u,
          })
        : ((i.isBackwards = t),
          (i.rendering = null),
          (i.renderingStartTime = 0),
          (i.last = a),
          (i.tail = l),
          (i.tailMode = n),
          (i.treeForkCount = u));
    }
    function fo(e) {
      var t = e.child;
      for (e.child = null; t !== null; ) {
        var l = t.sibling;
        ((t.sibling = e.child), (e.child = t), (t = l));
      }
    }
    function oo(e, t, l) {
      var a = t.pendingProps,
        n = a.revealOrder,
        u = a.tail;
      a = a.children;
      var i = _t.current;
      if (t.flags & 128) return (Au(t, i), null);
      var f = (i & 2) !== 0;
      if (
        (f ? ((i = (i & 1) | 2), (t.flags |= 128)) : (i &= 1),
        Au(t, i),
        n === "backwards" && e !== null
          ? (fo(e), dt(e, t, a, l), fo(e))
          : dt(e, t, a, l),
        (a = ve ? gu : 0),
        !f && e !== null && (e.flags & 128) !== 0)
      )
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && xd(e, l, t);
          else if (e.tag === 19) xd(e, l, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (n) {
        case "backwards":
          ((l = jd(t.child)),
            l === null
              ? ((n = t.child), (t.child = null))
              : ((n = l.sibling), (l.sibling = null), fo(t)),
            Fc(t, !0, n, null, u, a));
          break;
        case "unstable_legacy-backwards":
          for (l = null, n = t.child, t.child = null; n !== null; ) {
            if (((e = n.alternate), e !== null && Bc(e) === null)) {
              t.child = n;
              break;
            }
            ((e = n.sibling), (n.sibling = l), (l = n), (n = e));
          }
          Fc(t, !0, l, null, u, a);
          break;
        case "together":
          Fc(t, !1, null, null, void 0, a);
          break;
        case "independent":
          t.memoizedState = null;
          break;
        default:
          ((l = jd(t.child)),
            l === null
              ? ((n = t.child), (t.child = null))
              : ((n = l.sibling), (l.sibling = null)),
            Fc(t, !1, n, l, u, a));
      }
      return t.child;
    }
    function Vd(e, t, l) {
      var a = t.pendingProps;
      return (ra(t, t.type, a.value), dt(e, t, a.children, l), t.child);
    }
    function Pl(e, t, l) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (pa |= t.lanes),
        (l & t.childLanes) === 0)
      )
        if (e !== null) {
          if ((Qa(e, t, l, !1), (l & t.childLanes) === 0)) return null;
        } else return null;
      if (e !== null && t.child !== e.child) throw Error(d(153));
      if (t.child !== null) {
        for (
          e = t.child, l = Jl(e, e.pendingProps), t.child = l, l.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (l = l.sibling = Jl(e, e.pendingProps)),
            (l.return = t));
        l.sibling = null;
      }
      return t.child;
    }
    function ro(e, t) {
      return (e.lanes & t) !== 0
        ? !0
        : ((e = e.dependencies), !!(e !== null && Cc(e)));
    }
    function Xy(e, t, l) {
      switch (t.tag) {
        case 3:
          (dl(t, t.stateNode.containerInfo),
            ra(t, ct, e.memoizedState.cache),
            Va());
          break;
        case 27:
        case 5:
          Ll(t);
          break;
        case 4:
          dl(t, t.stateNode.containerInfo);
          break;
        case 10:
          ra(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), Bf(t), null);
          break;
        case 13:
          var a = t.memoizedState;
          if (a !== null) {
            if (a.dehydrated !== null) return (ya(t), (t.flags |= 128), null);
            a = Qa(e, t, l, !1);
            var n = t.child.childLanes;
            return a || (l & n) !== 0
              ? Gd(e, t, l)
              : (ya(t), (e = Pl(e, t, l)), e !== null ? e.sibling : null);
          }
          ya(t);
          break;
        case 19:
          if (t.flags & 128) return oo(e, t, l);
          if (
            ((n = (e.flags & 128) !== 0),
            (a = (l & t.childLanes) !== 0),
            a || (Qa(e, t, l, !1), (a = (l & t.childLanes) !== 0)),
            n)
          ) {
            if (a) return oo(e, t, l);
            t.flags |= 128;
          }
          if (
            ((n = t.memoizedState),
            n !== null &&
              ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
            Au(t, _t.current),
            a)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), Rd(e, t, l, t.pendingProps));
        case 24:
          ra(t, ct, e.memoizedState.cache);
      }
      return Pl(e, t, l);
    }
    function Ld(e, t, l) {
      if (e !== null)
        if (e.memoizedProps !== t.pendingProps) ft = !0;
        else {
          if (!ro(e, l) && (t.flags & 128) === 0)
            return ((ft = !1), Xy(e, t, l));
          ft = (e.flags & 131072) !== 0;
        }
      else ((ft = !1), ve && (t.flags & 1048576) !== 0 && Em(t, gu, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          e: {
            var a = t.pendingProps;
            if (((e = Ka(t.elementType)), (t.type = e), typeof e == "function"))
              gf(e)
                ? ((a = $a(e, a)), (t.tag = 1), (t = Bd(null, t, e, a, l)))
                : ((t.tag = 0), (t = ao(null, t, e, a, l)));
            else {
              if (e != null) {
                var n = e.$$typeof;
                if (n === D) {
                  ((t.tag = 11), (t = Dd(null, t, e, a, l)));
                  break e;
                } else if (n === Ee) {
                  ((t.tag = 14), (t = Od(null, t, e, a, l)));
                  break e;
                } else if (n === M) {
                  ((t.tag = 10), (t.type = e), (t = Vd(null, t, l)));
                  break e;
                }
              }
              throw ((t = me(e) || e), Error(d(306, t, "")));
            }
          }
          return t;
        case 0:
          return ao(e, t, t.type, t.pendingProps, l);
        case 1:
          return ((a = t.type), (n = $a(a, t.pendingProps)), Bd(e, t, a, n, l));
        case 3:
          e: {
            if ((dl(t, t.stateNode.containerInfo), e === null))
              throw Error(d(387));
            a = t.pendingProps;
            var u = t.memoizedState;
            ((n = u.element), Mf(e, t), _u(t, a, null, l));
            var i = t.memoizedState;
            if (
              ((a = i.cache),
              ra(t, ct, a),
              a !== u.cache && zf(t, [ct], l, !0),
              zu(),
              (a = i.element),
              u.isDehydrated)
            )
              if (
                ((u = { element: a, isDehydrated: !1, cache: i.cache }),
                (t.updateQueue.baseState = u),
                (t.memoizedState = u),
                t.flags & 256)
              ) {
                t = Yd(e, t, a, l);
                break e;
              } else if (a !== n) {
                ((n = ul(Error(d(424)), t)), Eu(n), (t = Yd(e, t, a, l)));
                break e;
              } else
                for (
                  e = t.stateNode.containerInfo,
                    e.nodeType === 9
                      ? (e = e.body)
                      : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                    Ve = rl(e.firstChild),
                    gt = t,
                    ve = !0,
                    fa = null,
                    fl = !0,
                    l = Rm(t, null, a, l),
                    t.child = l;
                  l;
                )
                  ((l.flags = (l.flags & -3) | 134221824), (l = l.sibling));
            else {
              if ((Va(), a === n)) {
                t = Pl(e, t, l);
                break e;
              }
              dt(e, t, a, l);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            Mn(e, t),
            e === null
              ? (l = mv(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = l)
                : ve ||
                  (t.stateNode = w0(t.type, t.pendingProps, mt.current, t))
              : (t.memoizedState = mv(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Ll(t),
            e === null &&
              ve &&
              ((a = t.stateNode = fv(t.type, t.pendingProps, mt.current)),
              (gt = t),
              (fl = !0),
              (n = Ve),
              _a(t.type) ? ((ir = n), (Ve = rl(a.firstChild))) : (Ve = n)),
            dt(e, t, t.pendingProps.children, l),
            Mn(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              ve &&
              ((n = a = Ve) &&
                ((a = G1(a, t.type, t.pendingProps, fl)),
                a !== null
                  ? ((t.stateNode = a),
                    (gt = t),
                    (Ve = rl(a.firstChild)),
                    (fl = !1),
                    (n = !0))
                  : (n = !1)),
              n || oa(t)),
            Ll(t),
            (n = t.type),
            (u = t.pendingProps),
            (i = e !== null ? e.memoizedProps : null),
            (a = u.children),
            Io(n, u) ? (a = null) : i !== null && Io(n, i) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((n = xf(e, t, Uy, null, null, l)), (kn._currentValue = n)),
            Mn(e, t),
            dt(e, t, a, l),
            t.child
          );
        case 6:
          return (
            e === null &&
              ve &&
              ((e = l = Ve) &&
                ((l = x1(l, t.pendingProps, fl)),
                l !== null
                  ? ((t.stateNode = l), (gt = t), (Ve = null), (e = !0))
                  : (e = !1)),
              e || oa(t)),
            null
          );
        case 13:
          return Gd(e, t, l);
        case 4:
          return (
            dl(t, t.stateNode.containerInfo),
            (a = t.pendingProps),
            e === null ? (t.child = ka(t, null, a, l)) : dt(e, t, a, l),
            t.child
          );
        case 11:
          return Dd(e, t, t.type, t.pendingProps, l);
        case 7:
          return ((a = t.pendingProps), Mn(e, t), dt(e, t, a, l), t.child);
        case 8:
          return (dt(e, t, t.pendingProps.children, l), t.child);
        case 12:
          return (dt(e, t, t.pendingProps.children, l), t.child);
        case 10:
          return Vd(e, t, l);
        case 9:
          return (
            (n = t.type._context),
            (a = t.pendingProps.children),
            Xa(t),
            (n = Nt(n)),
            (a = a(n)),
            (t.flags |= 1),
            dt(e, t, a, l),
            t.child
          );
        case 14:
          return Od(e, t, t.type, t.pendingProps, l);
        case 15:
          return Md(e, t, t.type, t.pendingProps, l);
        case 19:
          return oo(e, t, l);
        case 31:
          return Ly(e, t, l);
        case 22:
          return Rd(e, t, l, t.pendingProps);
        case 24:
          return (
            Xa(t),
            (a = Nt(ct)),
            e === null
              ? ((n = Cf()),
                n === null &&
                  ((n = xe),
                  (u = _f()),
                  (n.pooledCache = u),
                  u.refCount++,
                  u !== null && (n.pooledCacheLanes |= l),
                  (n = u)),
                (t.memoizedState = { parent: a, cache: n }),
                Of(t),
                ra(t, ct, n))
              : ((e.lanes & l) !== 0 && (Mf(e, t), _u(t, null, null, l), zu()),
                (n = e.memoizedState),
                (u = t.memoizedState),
                n.parent !== a
                  ? ((n = { parent: a, cache: a }),
                    (t.memoizedState = n),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = n),
                    ra(t, ct, a))
                  : ((a = u.cache),
                    ra(t, ct, a),
                    a !== n.cache && zf(t, [ct], l, !0))),
            dt(e, t, t.pendingProps.children, l),
            t.child
          );
        case 30:
          return (
            t.stateNode === null &&
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (a = t.pendingProps),
            a.name != null && a.name !== "auto"
              ? (t.flags |= e === null ? 18882560 : 18874368)
              : ve && zc(t),
            e !== null && e.memoizedProps.name !== a.name
              ? (t.flags |= 4194816)
              : Mn(e, t),
            dt(e, t, a.children, l),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(d(156, t.tag));
    }
    function ea(e) {
      e.flags |= 4;
    }
    function so(e, t, l, a, n) {
      var u;
      if (
        ((u = (e.mode & 32) !== 0) &&
          (u =
            l === null
              ? yv(t, a)
              : yv(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)),
        u)
      ) {
        if (((e.flags |= 16777216), (n & 335544128) === n))
          if (e.stateNode.complete) e.flags |= 8192;
          else if (T0()) e.flags |= 8192;
          else throw ((Ja = Rc), Df);
      } else e.flags &= -16777217;
    }
    function Qd(e, t) {
      if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
        e.flags &= -16777217;
      else if (((e.flags |= 16777216), !gv(t)))
        if (T0()) e.flags |= 8192;
        else throw ((Ja = Rc), Df);
    }
    function $c(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag !== 22 ? ys() : 536870912), (e.lanes |= t), (Bn |= t)));
    }
    function Ru(e, t) {
      if (!ve)
        switch (e.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var l = e.tail, a = null; l !== null; )
              (l.alternate !== null && (a = l), (l = l.sibling));
            a === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (a.sibling = null);
            break;
          default:
            for (t = e.tail, l = null; t !== null; )
              (t.alternate !== null && (l = t), (t = t.sibling));
            l === null ? (e.tail = null) : (l.sibling = null);
        }
    }
    function Le(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        l = 0,
        a = 0;
      if (t)
        for (var n = e.child; n !== null; )
          ((l |= n.lanes | n.childLanes),
            (a |= n.subtreeFlags & 1206910976),
            (a |= n.flags & 1206910976),
            (n.return = e),
            (n = n.sibling));
      else
        for (n = e.child; n !== null; )
          ((l |= n.lanes | n.childLanes),
            (a |= n.subtreeFlags),
            (a |= n.flags),
            (n.return = e),
            (n = n.sibling));
      return ((e.subtreeFlags |= a), (e.childLanes = l), t);
    }
    function Zy(e, t, l) {
      var a = t.pendingProps;
      switch ((bf(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (Le(t), null);
        case 1:
          return (Le(t), null);
        case 3:
          return (
            (l = t.stateNode),
            (a = null),
            e !== null && (a = e.memoizedState.cache),
            t.memoizedState.cache !== a && (t.flags |= 2048),
            $l(ct),
            Rt(),
            l.pendingContext &&
              ((l.context = l.pendingContext), (l.pendingContext = null)),
            (e === null || e.child === null) &&
              (Nn(t)
                ? ea(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                  ((t.flags |= 1024), Tf())),
            Le(t),
            null
          );
        case 26:
          var n = t.type,
            u = t.memoizedState;
          return (
            e === null
              ? (ea(t),
                u !== null ? (Le(t), Qd(t, u)) : (Le(t), so(t, n, null, a, l)))
              : u
                ? u !== e.memoizedState
                  ? (ea(t), Le(t), Qd(t, u))
                  : (Le(t), (t.flags &= -16777217))
                : ((e = e.memoizedProps),
                  e !== a && ea(t),
                  Le(t),
                  so(t, n, e, a, l)),
            null
          );
        case 27:
          if (
            (Zt(t),
            (l = mt.current),
            (n = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== a && ea(t);
          else {
            if (!a) {
              if (t.stateNode === null) throw Error(d(166));
              return (Le(t), (t.subtreeFlags &= -33554433), null);
            }
            ((e = Se.current),
              Nn(t) ? bm(t) : ((e = fv(n, a, l)), (t.stateNode = e), ea(t)));
          }
          return (Le(t), (t.subtreeFlags &= -33554433), null);
        case 5:
          if ((Zt(t), (n = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== a && ea(t);
          else {
            if (!a) {
              if (t.stateNode === null) throw Error(d(166));
              return (Le(t), (t.subtreeFlags &= -33554433), null);
            }
            if (((u = Se.current), Nn(t))) bm(t);
            else {
              var i = Qu(mt.current);
              switch (u) {
                case 1:
                  u = i.createElementNS("http://www.w3.org/2000/svg", n);
                  break;
                case 2:
                  u = i.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    n,
                  );
                  break;
                default:
                  switch (n) {
                    case "svg":
                      u = i.createElementNS("http://www.w3.org/2000/svg", n);
                      break;
                    case "math":
                      u = i.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        n,
                      );
                      break;
                    case "script":
                      ((u = i.createElement("div")),
                        (u.innerHTML = "<script><\/script>"),
                        (u = u.removeChild(u.firstChild)));
                      break;
                    case "select":
                      ((u =
                        typeof a.is == "string"
                          ? i.createElement("select", { is: a.is })
                          : i.createElement("select")),
                        a.multiple
                          ? (u.multiple = !0)
                          : a.size && (u.size = a.size));
                      break;
                    default:
                      u =
                        typeof a.is == "string"
                          ? i.createElement(n, { is: a.is })
                          : i.createElement(n);
                  }
              }
              ((u[Tt] = t), (u[Gt] = a));
              e: for (i = t.child; i !== null; ) {
                if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
                else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                  ((i.child.return = i), (i = i.child));
                  continue;
                }
                if (i === t) break e;
                for (; i.sibling === null; ) {
                  if (i.return === null || i.return === t) break e;
                  i = i.return;
                }
                ((i.sibling.return = i.return), (i = i.sibling));
              }
              t.stateNode = u;
              e: switch ((Ct(u, n, a), n)) {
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
              a && ea(t);
            }
          }
          return (
            Le(t),
            (t.subtreeFlags &= -33554433),
            so(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              l,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== a && ea(t);
          else {
            if (typeof a != "string" && t.stateNode === null)
              throw Error(d(166));
            if (((e = mt.current), Nn(t))) {
              if (
                ((e = t.stateNode),
                (l = t.memoizedProps),
                (a = null),
                (n = gt),
                n !== null)
              )
                switch (n.tag) {
                  case 27:
                  case 5:
                    a = n.memoizedProps;
                }
              ((e[Tt] = t),
                (e = !!(
                  e.nodeValue === l ||
                  (a !== null && a.suppressHydrationWarning === !0) ||
                  L0(e.nodeValue, l)
                )),
                e || oa(t, !0));
            } else
              ((e = Qu(e).createTextNode(a)), (e[Tt] = t), (t.stateNode = e));
          }
          return (Le(t), null);
        case 31:
          if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((a = Nn(t)), l !== null)) {
              if (e === null) {
                if (!a) throw Error(d(318));
                if (
                  ((e = t.memoizedState),
                  (e = e !== null ? e.dehydrated : null),
                  !e)
                )
                  throw Error(d(557));
                e[Tt] = t;
              } else
                (Va(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (Le(t), (e = !1));
            } else
              ((l = Tf()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = l),
                (e = !0));
            if (!e) return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
            if ((t.flags & 128) !== 0) throw Error(d(558));
          }
          return (Le(t), null);
        case 13:
          if (
            ((a = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((n = Nn(t)), a !== null && a.dehydrated !== null)) {
              if (e === null) {
                if (!n) throw Error(d(318));
                if (
                  ((n = t.memoizedState),
                  (n = n !== null ? n.dehydrated : null),
                  !n)
                )
                  throw Error(d(317));
                n[Tt] = t;
              } else
                (Va(),
                  (t.flags & 128) === 0 && (t.memoizedState = null),
                  (t.flags |= 4));
              (Le(t), (n = !1));
            } else
              ((n = Tf()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (n = !0));
            if (!n) return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
          }
          return (
            Ft(t),
            (t.flags & 128) !== 0
              ? ((t.lanes = l), t)
              : ((l = a !== null),
                (e = e !== null && e.memoizedState !== null),
                l &&
                  ((a = t.child),
                  (n = null),
                  a.alternate !== null &&
                    a.alternate.memoizedState !== null &&
                    a.alternate.memoizedState.cachePool !== null &&
                    (n = a.alternate.memoizedState.cachePool.pool),
                  (u = null),
                  a.memoizedState !== null &&
                    a.memoizedState.cachePool !== null &&
                    (u = a.memoizedState.cachePool.pool),
                  u !== n && (a.flags |= 2048)),
                l !== e && l && (t.child.flags |= 8192),
                $c(t, t.updateQueue),
                Le(t),
                null)
          );
        case 4:
          return (
            Rt(),
            e === null && Jo(t.stateNode.containerInfo),
            (t.flags |= 67108864),
            Le(t),
            null
          );
        case 10:
          return ($l(t.type), Le(t), null);
        case 19:
          if ((Yf(t), (a = t.memoizedState), a === null)) return (Le(t), null);
          if (((n = (t.flags & 128) !== 0), (u = a.rendering), u === null))
            if (n) Ru(a, !1);
            else {
              if (Pe !== 0 || (e !== null && (e.flags & 128) !== 0))
                for (e = t.child; e !== null; ) {
                  if (((u = Bc(e)), u !== null)) {
                    for (
                      t.flags |= 128,
                        Ru(a, !1),
                        e = u.updateQueue,
                        t.updateQueue = e,
                        $c(t, e),
                        t.subtreeFlags = 0,
                        e = l,
                        l = t.child;
                      l !== null;
                    )
                      (hm(l, e), (l = l.sibling));
                    return (
                      Au(t, (_t.current & 1) | 2),
                      ve && kl(t, a.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              a.tail !== null &&
                ut() > fi &&
                ((t.flags |= 128), (n = !0), Ru(a, !1), (t.lanes = 4194304));
            }
          else {
            if (!n)
              if (((e = Bc(u)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (n = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  $c(t, e),
                  Ru(a, !0),
                  a.tail === null &&
                    a.tailMode !== "collapsed" &&
                    a.tailMode !== "visible" &&
                    !u.alternate &&
                    !ve)
                )
                  return (Le(t), null);
              } else
                2 * ut() - a.renderingStartTime > fi &&
                  l !== 536870912 &&
                  ((t.flags |= 128), (n = !0), Ru(a, !1), (t.lanes = 4194304));
            a.isBackwards
              ? ((u.sibling = t.child), (t.child = u))
              : ((e = a.last),
                e !== null ? (e.sibling = u) : (t.child = u),
                (a.last = u));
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
            return (
              (a.rendering = e),
              (a.tail = e.sibling),
              (a.renderingStartTime = ut()),
              (e.sibling = null),
              (u = _t.current),
              (u = n ? (u & 1) | 2 : u & 1),
              a.tailMode === "visible" || a.tailMode === "collapsed" || !l || ve
                ? Au(t, u)
                : ((l = u), Ne(zt, t), Ne(_t, l), Ot === null && (Ot = t)),
              ve && kl(t, a.treeForkCount),
              e
            );
          }
          return (Le(t), null);
        case 22:
        case 23:
          return (
            Ft(t),
            qf(),
            (a = t.memoizedState !== null),
            e !== null
              ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
              : a && (t.flags |= 8192),
            a
              ? (l & 536870912) !== 0 &&
                (t.flags & 128) === 0 &&
                (Le(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : Le(t),
            (l = t.updateQueue),
            l !== null && $c(t, l.retryQueue),
            (l = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (l = e.memoizedState.cachePool.pool),
            (a = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (a = t.memoizedState.cachePool.pool),
            a !== l && (t.flags |= 2048),
            e !== null && Ze(wa),
            null
          );
        case 24:
          return (
            (l = null),
            e !== null && (l = e.memoizedState.cache),
            t.memoizedState.cache !== l && (t.flags |= 2048),
            $l(ct),
            Le(t),
            null
          );
        case 25:
          return null;
        case 30:
          return ((t.flags |= 33554432), Le(t), null);
      }
      throw Error(d(156, t.tag));
    }
    function wy(e, t) {
      switch ((bf(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            $l(ct),
            Rt(),
            (e = t.flags),
            (e & 65536) !== 0 && (e & 128) === 0
              ? ((t.flags = (e & -65537) | 128), t)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (Zt(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((Ft(t), t.alternate === null)) throw Error(d(340));
            Va();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Ft(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(d(340));
            Va();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (
            Yf(t),
            (e = t.flags),
            e & 65536
              ? ((t.flags = (e & -65537) | 128),
                (e = t.memoizedState),
                e !== null && ((e.rendering = null), (e.tail = null)),
                (t.flags |= 4),
                t)
              : null
          );
        case 4:
          return (Rt(), null);
        case 10:
          return ($l(t.type), null);
        case 22:
        case 23:
          return (
            Ft(t),
            qf(),
            e !== null && Ze(wa),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return ($l(ct), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function Xd(e, t) {
      switch ((bf(t), t.tag)) {
        case 3:
          ($l(ct), Rt());
          break;
        case 26:
        case 27:
        case 5:
          Zt(t);
          break;
        case 4:
          Rt();
          break;
        case 31:
          t.memoizedState !== null && Ft(t);
          break;
        case 13:
          Ft(t);
          break;
        case 19:
          Yf(t);
          break;
        case 10:
          $l(t.type);
          break;
        case 22:
        case 23:
          (Ft(t), qf(), e !== null && Ze(wa));
          break;
        case 24:
          $l(ct);
      }
    }
    function Uu(e, t) {
      try {
        var l = t.updateQueue,
          a = l !== null ? l.lastEffect : null;
        if (a !== null) {
          var n = a.next;
          l = n;
          do {
            if ((l.tag & e) === e) {
              a = void 0;
              var u = l.create,
                i = l.inst;
              ((a = u()), (i.destroy = a));
            }
            l = l.next;
          } while (l !== n);
        }
      } catch (f) {
        qe(t, t.return, f);
      }
    }
    function Ea(e, t, l) {
      try {
        var a = t.updateQueue,
          n = a !== null ? a.lastEffect : null;
        if (n !== null) {
          var u = n.next;
          a = u;
          do {
            if ((a.tag & e) === e) {
              var i = a.inst,
                f = i.destroy;
              if (f !== void 0) {
                ((i.destroy = void 0), (n = t));
                var o = l,
                  E = f;
                try {
                  E();
                } catch (p) {
                  qe(n, o, p);
                }
              }
            }
            a = a.next;
          } while (a !== u);
        }
      } catch (p) {
        qe(t, t.return, p);
      }
    }
    function Zd(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var l = e.stateNode;
        try {
          Hm(t, l);
        } catch (a) {
          qe(e, e.return, a);
        }
      }
    }
    function wd(e, t, l) {
      ((l.props = $a(e.type, e.memoizedProps)), (l.state = e.memoizedState));
      try {
        l.componentWillUnmount();
      } catch (a) {
        qe(e, t, a);
      }
    }
    function Rl(e, t) {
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
              var n = e.stateNode,
                u = wl(e.memoizedProps, n);
              ((n.ref === null || n.ref.name !== u) && (n.ref = I0(u)),
                (a = n.ref));
              break;
            case 7:
              if (e.stateNode === null) {
                var i = new el(e);
                (T(e.child, !1, B1, i, void 0, void 0), (e.stateNode = i));
              }
              a = e.stateNode;
              break;
            default:
              a = e.stateNode;
          }
          typeof l == "function" ? (e.refCleanup = l(a)) : (l.current = a);
        }
      } catch (f) {
        qe(e, t, f);
      }
    }
    function At(e, t) {
      var l = e.ref,
        a = e.refCleanup;
      if (l !== null)
        if (typeof a == "function")
          try {
            a();
          } catch (n) {
            qe(e, t, n);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof l == "function")
          try {
            l(null);
          } catch (n) {
            qe(e, t, n);
          }
        else l.current = null;
    }
    function Wc(e, t) {
      if (
        (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
        e.alternate === null &&
        t !== null
      )
        for (var l = 0; l < t.length; l++) nv(e.stateNode, t[l]);
    }
    function Kd(e) {
      for (
        var t = e.return;
        t !== null && (vo(t) && nv(e.stateNode, t.stateNode), !mo(t));
      )
        t = t.return;
    }
    function Hu(e) {
      for (
        var t = e.return;
        t !== null && (vo(t) && Y1(e.stateNode, t.stateNode), !mo(t));
      )
        t = t.return;
    }
    function mo(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function vo(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function ho(e) {
      var t = e.type,
        l = e.memoizedProps,
        a = e.stateNode;
      try {
        e: switch (t) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            l.autoFocus && a.focus();
            break e;
          case "img":
            l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
        }
      } catch (n) {
        qe(e, e.return, n);
      }
    }
    function yo(e, t, l) {
      try {
        var a = e.stateNode;
        (g1(a, e.type, l, t), (a[Gt] = t));
      } catch (n) {
        qe(e, e.return, n);
      }
    }
    function Jd(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && _a(e.type)) ||
        e.tag === 4
      );
    }
    function go(e) {
      e: for (;;) {
        for (; e.sibling === null; ) {
          if (e.return === null || Jd(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && _a(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue e;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Eo(e, t, l, a) {
      var n = e.tag;
      if (n === 5 || n === 6)
        ((n = e.stateNode),
          t
            ? (l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l
              ).insertBefore(n, t)
            : ((t =
                l.nodeType === 9
                  ? l.body
                  : l.nodeName === "HTML"
                    ? l.ownerDocument.body
                    : l),
              t.appendChild(n),
              (l = l._reactRootContainer),
              l != null || t.onclick !== null || (t.onclick = Dl)),
          Wc(e, a),
          (Ce = !0));
      else if (
        n !== 4 &&
        (n === 27 &&
          (Wc(e, a), (a = null), _a(e.type) && ((l = e.stateNode), (t = null))),
        (e = e.child),
        e !== null)
      )
        for (Eo(e, t, l, a), e = e.sibling; e !== null; )
          (Eo(e, t, l, a), (e = e.sibling));
    }
    function Ic(e, t, l, a) {
      var n = e.tag;
      if (n === 5 || n === 6)
        ((n = e.stateNode),
          t ? l.insertBefore(n, t) : l.appendChild(n),
          Wc(e, a),
          (Ce = !0));
      else if (
        n !== 4 &&
        (n === 27 && (Wc(e, a), (a = null), _a(e.type) && (l = e.stateNode)),
        (e = e.child),
        e !== null)
      )
        for (Ic(e, t, l, a), e = e.sibling; e !== null; )
          (Ic(e, t, l, a), (e = e.sibling));
    }
    function kd(e) {
      var t = e.stateNode,
        l = e.memoizedProps;
      try {
        for (var a = e.type, n = t.attributes; n.length; )
          t.removeAttributeNode(n[0]);
        (Ct(t, a, l), (t[Tt] = e), (t[Gt] = l));
      } catch (u) {
        qe(e, e.return, u);
      }
    }
    var Pc = !1,
      $t = null;
    function Fd(e) {
      (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Pc = !0);
    }
    var Ul = null;
    function $d() {
      var e = Ul;
      return ((Ul = null), e);
    }
    var jt = 0;
    function Rn(e, t, l, a, n) {
      return ((jt = 0), Wd(e.child, t, l, a, n));
    }
    function Wd(e, t, l, a, n) {
      for (var u = !1; e !== null; ) {
        if (e.tag === 5) {
          var i = e.stateNode;
          if (a !== null) {
            var f = tr(i);
            (a.push(f), f.view && (u = !0));
          } else u || (tr(i).view && (u = !0));
          ((Pc = !0), $0(i, jt === 0 ? t : t + "_" + jt, l), jt++);
        } else
          (e.tag !== 22 || e.memoizedState === null) &&
            ((e.tag === 30 && n) || (Wd(e.child, t, l, a, n) && (u = !0)));
        e = e.sibling;
      }
      return u;
    }
    function Hl(e, t) {
      for (; e !== null; )
        (e.tag === 5
          ? W0(e.stateNode, e.memoizedProps)
          : (e.tag !== 22 || e.memoizedState === null) &&
            ((e.tag === 30 && t) || Hl(e.child, t)),
          (e = e.sibling));
    }
    function ei(e) {
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (
            (e.tag !== 22 || e.memoizedState === null) &&
            (ei(e),
            e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)
          ) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === "auto") throw Error(d(544));
            var l = t.name;
            ((t = Kl(t.default, t.share)),
              t !== "none" && (Rn(e, l, t, null, !1) || Hl(e.child, !1)));
          }
          e = e.sibling;
        }
    }
    function So(e, t) {
      if (e.tag === 30) {
        var l = e.stateNode,
          a = e.memoizedProps,
          n = wl(a, l),
          u = Kl(a.default, l.paired ? a.share : a.enter);
        u !== "none"
          ? Rn(e, n, u, null, !1)
            ? (ei(e), l.paired || t || jn(e, a.onEnter))
            : Hl(e.child, !1)
          : ei(e);
      } else if ((e.subtreeFlags & 33554432) !== 0)
        for (e = e.child; e !== null; ) (So(e, t), (e = e.sibling));
      else ei(e);
    }
    function bo(e) {
      if ($t !== null && $t.size !== 0) {
        var t = $t;
        if ((e.subtreeFlags & 18874368) !== 0)
          for (e = e.child; e !== null; ) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && (e.flags & 18874368) !== 0) {
                var l = e.memoizedProps,
                  a = l.name;
                if (a != null && a !== "auto") {
                  var n = t.get(a);
                  if (n !== void 0) {
                    var u = Kl(l.default, l.share);
                    if (
                      (u !== "none" &&
                        (Rn(e, a, u, null, !1)
                          ? ((u = e.stateNode),
                            (n.paired = u),
                            (u.paired = n),
                            jn(e, l.onShare))
                          : Hl(e.child, !1)),
                      t.delete(a),
                      t.size === 0)
                    )
                      break;
                  }
                }
              }
              bo(e);
            }
            e = e.sibling;
          }
      }
    }
    function po(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          l = wl(t, e.stateNode),
          a = $t !== null ? $t.get(l) : void 0,
          n = Kl(t.default, a !== void 0 ? t.share : t.exit);
        (n !== "none" &&
          (Rn(e, l, n, null, !1)
            ? a !== void 0
              ? ((n = e.stateNode),
                (a.paired = n),
                (n.paired = a),
                $t.delete(l),
                jn(e, t.onShare))
              : jn(e, t.onExit)
            : Hl(e.child, !1)),
          $t !== null && bo(e));
      } else if ((e.subtreeFlags & 33554432) !== 0)
        for (e = e.child; e !== null; ) (po(e), (e = e.sibling));
      else $t !== null && bo(e);
    }
    function Id(e) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var t = e.memoizedProps,
            l = wl(t, e.stateNode);
          ((t = Kl(t.default, t.update)),
            (e.flags &= -5),
            t !== "none" && Rn(e, l, t, (e.memoizedState = []), !1));
        } else (e.subtreeFlags & 33554432) !== 0 && Id(e);
        e = e.sibling;
      }
    }
    function To(e) {
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var t = e.stateNode;
              t.paired !== null && ((t.paired = null), Hl(e.child, !1));
            }
            To(e);
          }
          e = e.sibling;
        }
    }
    function ti(e) {
      if (e.tag === 30) ((e.stateNode.paired = null), Hl(e.child, !1), To(e));
      else if ((e.subtreeFlags & 33554432) !== 0)
        for (e = e.child; e !== null; ) (ti(e), (e = e.sibling));
      else To(e);
    }
    function Pd(e) {
      for (e = e.child; e !== null; )
        (e.tag === 30
          ? Hl(e.child, !1)
          : (e.subtreeFlags & 33554432) !== 0 && Pd(e),
          (e = e.sibling));
    }
    function No(e, t, l, a, n, u, i) {
      for (var f = !1; t !== null; ) {
        if (t.tag === 5) {
          var o = t.stateNode;
          if (u !== null && jt < u.length) {
            var E = u[jt],
              p = tr(o);
            (E.view || p.view) && (f = !0);
            var _;
            if ((_ = (e.flags & 4) === 0))
              if (p.clip) _ = !0;
              else {
                _ = E.rect;
                var h = p.rect;
                _ =
                  _.y !== h.y ||
                  _.x !== h.x ||
                  _.height !== h.height ||
                  _.width !== h.width;
              }
            (_ && (e.flags |= 4),
              p.abs
                ? (p = !E.abs)
                : ((E = E.rect),
                  (p = p.rect),
                  (p = E.height !== p.height || E.width !== p.width)),
              p && (e.flags |= 32));
          } else e.flags |= 32;
          ((e.flags & 4) !== 0 && $0(o, jt === 0 ? l : l + "_" + jt, n),
            (f && (e.flags & 4) !== 0) ||
              (Ul === null && (Ul = []),
              Ul.push(o, jt === 0 ? a : a + "_" + jt, t.memoizedProps)),
            jt++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            (t.tag === 30 && i
              ? (e.flags |= t.flags & 32)
              : No(e, t.child, l, a, n, u, i) && (f = !0));
        t = t.sibling;
      }
      return f;
    }
    function e0(e, t) {
      for (e = e.child; e !== null; ) {
        if (e.tag === 30) {
          var l = e.memoizedProps,
            a = e.stateNode,
            n = wl(l, a),
            u = Kl(l.default, l.update),
            i;
          ((i = e.memoizedState), (e.memoizedState = null), (a = e));
          var f = e.child;
          ((jt = 0),
            (n = No(a, f, n, n, u, i, !1)),
            (e.flags & 4) !== 0 && n && jn(e, l.onUpdate));
        } else (e.subtreeFlags & 33554432) !== 0 && e0(e);
        e = e.sibling;
      }
    }
    var Et = !1,
      Ue = !1,
      ql = !1,
      zo = !1,
      t0 = typeof WeakSet == "function" ? WeakSet : Set,
      St = null,
      Bl = !1,
      qu = !1,
      li = !1,
      _o = !1;
    function Ky(e, t, l) {
      if (((e = e.containerInfo), ($o = Fn), (e = um(e)), rf(e))) {
        if ("selectionStart" in e)
          var a = { start: e.selectionStart, end: e.selectionEnd };
        else
          e: {
            a = ((a = e.ownerDocument) && a.defaultView) || window;
            var n = a.getSelection && a.getSelection();
            if (n && n.rangeCount !== 0) {
              a = n.anchorNode;
              var u = n.anchorOffset,
                i = n.focusNode;
              n = n.focusOffset;
              try {
                (a.nodeType, i.nodeType);
              } catch {
                a = null;
                break e;
              }
              var f = 0,
                o = -1,
                E = -1,
                p = 0,
                _ = 0,
                h = e,
                b = null;
              t: for (;;) {
                for (
                  var U;
                  h !== a || (u !== 0 && h.nodeType !== 3) || (o = f + u),
                    h !== i || (n !== 0 && h.nodeType !== 3) || (E = f + n),
                    h.nodeType === 3 && (f += h.nodeValue.length),
                    (U = h.firstChild) !== null;
                )
                  ((b = h), (h = U));
                for (;;) {
                  if (h === e) break t;
                  if (
                    (b === a && ++p === u && (o = f),
                    b === i && ++_ === n && (E = f),
                    (U = h.nextSibling) !== null)
                  )
                    break;
                  ((h = b), (b = h.parentNode));
                }
                h = U;
              }
              a = o === -1 || E === -1 ? null : { start: o, end: E };
            } else a = null;
          }
        a = a || { start: 0, end: 0 };
      } else a = null;
      for (
        Wo = { focusedElem: e, selectionRange: a },
          Fn = !1,
          l = (l & 335544064) === l,
          St = t,
          t = l ? 9270 : 1024;
        St !== null;
      ) {
        if (((e = St), l && ((a = e.deletions), a !== null)))
          for (u = 0; u < a.length; u++) l && po(a[u]);
        if (e.alternate === null && (e.flags & 2) !== 0) (l && Fd(e), ai(l));
        else {
          if (e.tag === 22) {
            if (((a = e.alternate), e.memoizedState !== null)) {
              (a !== null && a.memoizedState === null && l && po(a), ai(l));
              continue;
            } else if (a !== null && a.memoizedState !== null) {
              (l && Fd(e), ai(l));
              continue;
            }
          }
          ((a = e.child),
            (e.subtreeFlags & t) !== 0 && a !== null
              ? ((a.return = e), (St = a))
              : (l && Id(e), ai(l)));
        }
      }
      $t = null;
    }
    function ai(e) {
      for (; St !== null; ) {
        var t = St,
          l = e,
          a = t.alternate,
          n = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((n & 1024) !== 0 && a !== null) {
              ((l = void 0), (n = a.memoizedProps), (a = a.memoizedState));
              var u = t.stateNode;
              try {
                var i = $a(t.type, n);
                ((l = u.getSnapshotBeforeUpdate(i, a)),
                  (u.__reactInternalSnapshotBeforeUpdate = l));
              } catch (f) {
                qe(t, t.return, f);
              }
            }
            break;
          case 3:
            if ((n & 1024) !== 0) {
              if (((a = t.stateNode.containerInfo), (l = a.nodeType), l === 9))
                nr(a);
              else if (l === 1)
                switch (a.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    nr(a);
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
            l &&
              a !== null &&
              ((l = wl(a.memoizedProps, a.stateNode)),
              (n = t.memoizedProps),
              (n = Kl(n.default, n.update)),
              n !== "none" && Rn(a, l, n, (a.memoizedState = []), !0));
            break;
          default:
            if ((n & 1024) !== 0) throw Error(d(163));
        }
        if (((a = t.sibling), a !== null)) {
          ((a.return = t.return), (St = a));
          break;
        }
        St = t.return;
      }
    }
    function l0(e, t, l) {
      var a = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          (Yl(e, l), a & 4 && Uu(5, l));
          break;
        case 1:
          if ((Yl(e, l), a & 4))
            if (((e = l.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (i) {
                qe(l, l.return, i);
              }
            else {
              var n = $a(l.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  n,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (i) {
                qe(l, l.return, i);
              }
            }
          (a & 64 && Zd(l), a & 512 && Rl(l, l.return));
          break;
        case 3:
          if ((Yl(e, l), a & 64 && ((e = l.updateQueue), e !== null))) {
            if (((t = null), l.child !== null))
              switch (l.child.tag) {
                case 27:
                case 5:
                  t = l.child.stateNode;
                  break;
                case 1:
                  t = l.child.stateNode;
              }
            try {
              Hm(e, t);
            } catch (i) {
              qe(l, l.return, i);
            }
          }
          break;
        case 27:
          t === null && a & 4 && kd(l);
        case 26:
        case 5:
          (Yl(e, l), t === null && a & 4 && ho(l), a & 512 && Rl(l, l.return));
          break;
        case 12:
          Yl(e, l);
          break;
        case 31:
          (Yl(e, l), a & 4 && c0(e, l));
          break;
        case 13:
          (Yl(e, l),
            a & 4 && i0(e, l),
            a & 64 &&
              ((e = l.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((l = n1.bind(null, l)), j1(e, l)))));
          break;
        case 22:
          if (((a = l.memoizedState !== null || Et), !a)) {
            var u = (t !== null && t.memoizedState !== null) || Ue;
            ((t = Et),
              (n = Ue),
              (Et = a),
              (Ue = u) && !n
                ? ((a = 2),
                  (l.subtreeFlags & 8772) !== 0 && (a |= 1),
                  bl(e, l, a))
                : Yl(e, l),
              (Et = t),
              (Ue = n));
          }
          break;
        case 30:
          (Yl(e, l), a & 512 && Rl(l, l.return));
          break;
        case 7:
          a & 512 && Rl(l, l.return);
        default:
          Yl(e, l);
      }
    }
    function Ao(e, t) {
      for (e = e.child; e !== null; ) (a0(e, t), (e = e.sibling));
    }
    function a0(e, t) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var l = e.stateNode;
            if (t) {
              var a = l.style;
              typeof a.setProperty == "function"
                ? a.setProperty("display", "none", "important")
                : (a.display = "none");
            } else {
              var n = e.stateNode,
                u = e.memoizedProps.style,
                i = u != null && u.hasOwnProperty("display") ? u.display : null;
              n.style.display =
                i == null || typeof i == "boolean" ? "" : ("" + i).trim();
            }
          } catch (o) {
            qe(e, e.return, o);
          }
          Co(e, t);
          break;
        case 6:
          try {
            ((e.stateNode.nodeValue = t ? "" : e.memoizedProps), (Ce = !0));
          } catch (o) {
            qe(e, e.return, o);
          }
          break;
        case 18:
          try {
            var f = e.stateNode;
            t ? F0(f, !0) : F0(e.stateNode, !1);
          } catch (o) {
            qe(e, e.return, o);
          }
          break;
        case 22:
        case 23:
          e.memoizedState === null && Ao(e, t);
          break;
        default:
          Ao(e, t);
      }
    }
    function Co(e, t) {
      if (e.subtreeFlags & 67108864)
        for (e = e.child; e !== null; ) {
          e: {
            var l = e,
              a = t;
            switch (l.tag) {
              case 4:
                a0(l, a);
                break e;
              case 22:
                l.memoizedState === null && Co(l, a);
                break e;
              default:
                Co(l, a);
            }
          }
          e = e.sibling;
        }
    }
    function n0(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), n0(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && fc(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var we = null,
      Vt = !1;
    function El(e, t, l) {
      for (l = l.child; l !== null; ) (u0(e, t, l), (l = l.sibling));
    }
    function u0(e, t, l) {
      if ($ && typeof $.onCommitFiberUnmount == "function")
        try {
          $.onCommitFiberUnmount(O, l);
        } catch {}
      switch (l.tag) {
        case 26:
          (Ue || At(l, t),
            El(e, t, l),
            l.memoizedState
              ? l.memoizedState.count--
              : l.stateNode &&
                !Ue &&
                ((l = l.stateNode), l.parentNode.removeChild(l)));
          break;
        case 27:
          (Ue || At(l, t), Hu(l));
          var a = we,
            n = Vt;
          (_a(l.type) && ((we = l.stateNode), (Vt = !1)),
            El(e, t, l),
            ov(l.stateNode, l.type, l.memoizedProps),
            (we = a),
            (Vt = n));
          break;
        case 5:
          (Ue || At(l, t), Hu(l));
        case 6:
          if (
            (l.tag === 6 && Hu(l),
            (a = we),
            (n = Vt),
            (we = null),
            El(e, t, l),
            (we = a),
            (Vt = n),
            we !== null)
          )
            if (Vt)
              try {
                ((we.nodeType === 9
                  ? we.body
                  : we.nodeName === "HTML"
                    ? we.ownerDocument.body
                    : we
                ).removeChild(l.stateNode),
                  (Ce = !0));
              } catch (u) {
                qe(l, t, u);
              }
            else
              try {
                (we.removeChild(l.stateNode), (Ce = !0));
              } catch (u) {
                qe(l, t, u);
              }
          break;
        case 18:
          we !== null &&
            (Vt
              ? ((e = we),
                k0(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === "HTML"
                      ? e.ownerDocument.body
                      : e,
                  l.stateNode,
                ),
                $n(e))
              : k0(we, l.stateNode));
          break;
        case 4:
          ((a = we),
            (n = Vt),
            (we = l.stateNode.containerInfo),
            (Vt = !0),
            El(e, t, l),
            (we = a),
            (Vt = n));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (Ea(2, l, t), Ue || Ea(4, l, t), El(e, t, l));
          break;
        case 1:
          (Ue ||
            (At(l, t),
            (a = l.stateNode),
            typeof a.componentWillUnmount == "function" && wd(l, t, a)),
            El(e, t, l));
          break;
        case 21:
          El(e, t, l);
          break;
        case 22:
          ((Ue = (a = Ue) || l.memoizedState !== null), El(e, t, l), (Ue = a));
          break;
        case 30:
          (At(l, t), El(e, t, l));
          break;
        case 7:
          (Ue || At(l, t), El(e, t, l));
          break;
        default:
          El(e, t, l);
      }
    }
    function c0(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          $n(e);
        } catch (l) {
          qe(t, t.return, l);
        }
      }
    }
    function i0(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          $n(e);
        } catch (l) {
          qe(t, t.return, l);
        }
    }
    function Jy(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new t0()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new t0()),
            t
          );
        default:
          throw Error(d(435, e.tag));
      }
    }
    function ni(e, t) {
      var l = Jy(e);
      t.forEach(function (a) {
        if (!l.has(a)) {
          l.add(a);
          var n = u1.bind(null, e, a);
          a.then(n, n);
        }
      });
    }
    function Bt(e, t, l) {
      var a = t.deletions;
      if (a !== null)
        for (var n = 0; n < a.length; n++) {
          var u = a[n],
            i = e,
            f = t,
            o = f;
          e: for (; o !== null; ) {
            switch (o.tag) {
              case 27:
                if (_a(o.type)) {
                  ((we = o.stateNode), (Vt = !1));
                  break e;
                }
                break;
              case 5:
                ((we = o.stateNode), (Vt = !1));
                break e;
              case 3:
              case 4:
                ((we = o.stateNode.containerInfo), (Vt = !0));
                break e;
            }
            o = o.return;
          }
          if (we === null) throw Error(d(160));
          (u0(i, f, u),
            (we = null),
            (Vt = !1),
            (i = u.alternate),
            i !== null && (i.return = null),
            (u.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null; ) (f0(t, e, l), (t = t.sibling));
    }
    var Sl = null;
    function f0(e, t, l) {
      var a = e.alternate,
        n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            n & 4 &&
            ((a = e.updateQueue),
            (a = a !== null ? a.events : null),
            a !== null)
          )
            for (var u = 0; u < a.length; u++) {
              var i = a[u];
              i.ref.impl = i.nextImpl;
            }
          (Bt(t, e, l),
            Yt(e),
            n & 4 && (Ea(3, e, e.return), Uu(3, e), Ea(5, e, e.return)));
          break;
        case 1:
          (Bt(t, e, l),
            Yt(e),
            n & 512 && (Ue || a === null || At(a, a.return)),
            n & 64 &&
              Et &&
              ((e = e.updateQueue),
              e !== null &&
                ((t = e.callbacks),
                t !== null &&
                  ((l = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = l === null ? t : l.concat(t))))));
          break;
        case 26:
          if (
            ((u = Sl),
            Bt(t, e, l),
            Yt(e),
            n & 512 && (Ue || a === null || At(a, a.return)),
            n & 4)
          )
            if (
              ((n = a !== null ? a.memoizedState : null),
              (l = e.memoizedState),
              a === null)
            )
              if (l === null)
                if (e.stateNode === null)
                  if (Et)
                    e.stateNode = w0(
                      e.type,
                      e.memoizedProps,
                      t.containerInfo,
                      e,
                    );
                  else {
                    e: {
                      ((t = e.type),
                        (l = e.memoizedProps),
                        (n = u.ownerDocument || u));
                      t: switch (t) {
                        case "title":
                          ((a = n.getElementsByTagName("title")[0]),
                            (!a ||
                              a[cu] ||
                              a[Tt] ||
                              a.namespaceURI === "http://www.w3.org/2000/svg" ||
                              a.hasAttribute("itemprop")) &&
                              ((a = n.createElement(t)),
                              n.head.insertBefore(
                                a,
                                n.querySelector("head > title"),
                              )),
                            Ct(a, t, l),
                            (a[Tt] = e),
                            yt(a),
                            (t = a));
                          break e;
                        case "link":
                          if (
                            (u = hv("link", "href", n).get(t + (l.href || "")))
                          ) {
                            for (i = 0; i < u.length; i++)
                              if (
                                ((a = u[i]),
                                a.getAttribute("href") ===
                                  (l.href == null || l.href === ""
                                    ? null
                                    : l.href) &&
                                  a.getAttribute("rel") ===
                                    (l.rel == null ? null : l.rel) &&
                                  a.getAttribute("title") ===
                                    (l.title == null ? null : l.title) &&
                                  a.getAttribute("crossorigin") ===
                                    (l.crossOrigin == null
                                      ? null
                                      : l.crossOrigin))
                              ) {
                                u.splice(i, 1);
                                break t;
                              }
                          }
                          ((a = n.createElement(t)),
                            Ct(a, t, l),
                            n.head.appendChild(a));
                          break;
                        case "meta":
                          if (
                            (u = hv("meta", "content", n).get(
                              t + (l.content || ""),
                            ))
                          ) {
                            for (i = 0; i < u.length; i++)
                              if (
                                ((a = u[i]),
                                a.getAttribute("content") ===
                                  (l.content == null ? null : "" + l.content) &&
                                  a.getAttribute("name") ===
                                    (l.name == null ? null : l.name) &&
                                  a.getAttribute("property") ===
                                    (l.property == null ? null : l.property) &&
                                  a.getAttribute("http-equiv") ===
                                    (l.httpEquiv == null
                                      ? null
                                      : l.httpEquiv) &&
                                  a.getAttribute("charset") ===
                                    (l.charSet == null ? null : l.charSet))
                              ) {
                                u.splice(i, 1);
                                break t;
                              }
                          }
                          ((a = n.createElement(t)),
                            Ct(a, t, l),
                            n.head.appendChild(a));
                          break;
                        default:
                          throw Error(d(468, t));
                      }
                      ((a[Tt] = e), yt(a), (t = a));
                    }
                    e.stateNode = t;
                  }
                else Et || sr(u, e.type, e.stateNode);
              else e.stateNode = vv(u, l, e.memoizedProps);
            else
              n !== l
                ? (n === null
                    ? ((t = a.stateNode),
                      t === null || Ue || t.parentNode.removeChild(t))
                    : n.count--,
                  l === null
                    ? Et || sr(u, e.type, e.stateNode)
                    : vv(u, l, e.memoizedProps))
                : l === null &&
                  e.stateNode !== null &&
                  yo(e, e.memoizedProps, a.memoizedProps);
          break;
        case 27:
          (Bt(t, e, l),
            Yt(e),
            n & 512 && (Ue || a === null || At(a, a.return)),
            a !== null && n & 4 && yo(e, e.memoizedProps, a.memoizedProps));
          break;
        case 5:
          if (
            ((u = ql),
            (ql = !1),
            Bt(t, e, l),
            (ql = u),
            Yt(e),
            n & 512 && (Ue || a === null || At(a, a.return)),
            e.flags & 32)
          ) {
            t = e.stateNode;
            try {
              (dn(t, ""), (Ce = !0));
            } catch (p) {
              qe(e, e.return, p);
            }
          }
          (n & 4 &&
            e.stateNode != null &&
            ((t = e.memoizedProps), yo(e, t, a !== null ? a.memoizedProps : t)),
            n & 1024 && (zo = !0));
          break;
        case 6:
          if ((Bt(t, e, l), Yt(e), n & 4)) {
            if (e.stateNode === null) throw Error(d(162));
            ((t = e.memoizedProps), (l = e.stateNode));
            try {
              ((l.nodeValue = t), (Ce = !0));
            } catch (p) {
              qe(e, e.return, p);
            }
          }
          break;
        case 3:
          if (
            ((Ce = !1),
            (Si = null),
            (u = Sl),
            (Sl = Xu(t.containerInfo)),
            Bt(t, e, l),
            (Sl = u),
            Yt(e),
            n & 4 && a !== null && a.memoizedState.isDehydrated)
          )
            try {
              $n(t.containerInfo);
            } catch (p) {
              qe(e, e.return, p);
            }
          (zo && ((zo = !1), o0(e)), (Ce = !1));
          break;
        case 4:
          ((n = ql),
            (ql = Et),
            (a = Os()),
            (u = Sl),
            (Sl = Xu(e.stateNode.containerInfo)),
            Bt(t, e, l),
            Yt(e),
            (Sl = u),
            Ce && qu && (li = !0),
            (Ce = a),
            (ql = n));
          break;
        case 12:
          (Bt(t, e, l), Yt(e));
          break;
        case 31:
          (Bt(t, e, l),
            Yt(e),
            n & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ni(e, t))));
          break;
        case 13:
          (Bt(t, e, l),
            Yt(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (a !== null && a.memoizedState !== null) &&
              (ii = ut()),
            n & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ni(e, t))));
          break;
        case 22:
          ((u = e.memoizedState !== null),
            (i = a !== null && a.memoizedState !== null));
          var f = Et,
            o = Ue,
            E = ql;
          ((Et = f || u),
            (ql = E || u),
            (Ue = o || i),
            Bt(t, e, l),
            (Ue = o),
            (ql = E),
            (Et = f),
            Yt(e),
            n & 8192 &&
              ((t = e.stateNode),
              (t._visibility = u ? t._visibility & -2 : t._visibility | 1),
              !u ||
                a === null ||
                i ||
                Et ||
                Ue ||
                ((t = i || Ue),
                (l = Et),
                (a = Ue),
                (Et = u || Et),
                (Ue = t),
                Sa(e, 2),
                (Et = l),
                (Ue = a)),
              (!u && ql) || Ao(e, u)),
            n & 4 &&
              ((t = e.updateQueue),
              t !== null &&
                ((l = t.retryQueue),
                l !== null && ((t.retryQueue = null), ni(e, l)))));
          break;
        case 19:
          (Bt(t, e, l),
            Yt(e),
            n & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), ni(e, t))));
          break;
        case 30:
          (n & 512 && (Ue || a === null || At(a, a.return)),
            (n = Os()),
            (u = qu),
            (i = (l & 335544064) === l),
            (f = e.memoizedProps),
            (qu = i && Kl(f.default, f.update) !== "none"),
            Bt(t, e, l),
            Yt(e),
            i && a !== null && Ce && (e.flags |= 4),
            (qu = u),
            (Ce = n));
          break;
        case 21:
          break;
        case 7:
          (n & 512 && (Ue || a === null || At(a, a.return)),
            a && a.stateNode !== null && (a.stateNode._fragmentFiber = e));
        default:
          (Bt(t, e, l), Yt(e));
      }
    }
    function Yt(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var l, a = e.return; a !== null; ) {
            if (Jd(a)) {
              l = a;
              break;
            }
            a = a.return;
          }
          a = null;
          for (var n = e.return; n !== null; ) {
            if (vo(n)) {
              var u = n.stateNode;
              a === null ? (a = [u]) : a.push(u);
            }
            if (mo(n)) break;
            n = n.return;
          }
          var i = a;
          if (l == null) throw Error(d(160));
          switch (l.tag) {
            case 27:
              var f = l.stateNode,
                o = go(e);
              Ic(e, o, f, i);
              break;
            case 5:
              var E = l.stateNode;
              l.flags & 32 && (dn(E, ""), (l.flags &= -33));
              var p = go(e);
              Ic(e, p, E, i);
              break;
            case 3:
            case 4:
              var _ = l.stateNode.containerInfo,
                h = go(e);
              Eo(e, h, _, i);
              break;
            default:
              throw Error(d(161));
          }
        } catch (b) {
          qe(e, e.return, b);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function o0(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null; ) {
          var t = e;
          (o0(t),
            t.tag === 5 &&
              t.flags & 1024 &&
              ((t = t.stateNode), (Fn = !0), t.reset(), (Fn = !1)),
            (e = e.sibling));
        }
    }
    function Un(e, t) {
      if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null; ) (r0(t, e), (t = t.sibling));
      else e0(t);
    }
    function r0(e, t) {
      var l = e.alternate;
      if (l === null) So(e, !1);
      else
        switch (e.tag) {
          case 3:
            if (((_o = Bl = !1), $d(), Un(t, e), !Bl && !li)) {
              if (((e = Ul), e !== null))
                for (var a = 0; a < e.length; a += 3) {
                  l = e[a];
                  var n = e[a + 1];
                  (W0(l, e[a + 2]),
                    (l = l.ownerDocument.documentElement),
                    l !== null &&
                      l.animate(
                        { opacity: [0, 0], pointerEvents: ["none", "none"] },
                        {
                          duration: 0,
                          fill: "forwards",
                          pseudoElement: "::view-transition-group(" + n + ")",
                        },
                      ));
                }
              ((e = t.containerInfo),
                (e =
                  e.nodeType === 9
                    ? e.documentElement
                    : e.ownerDocument.documentElement),
                e !== null &&
                  e.style.viewTransitionName === "" &&
                  ((e.style.viewTransitionName = "none"),
                  e.animate(
                    { opacity: [0, 0], pointerEvents: ["none", "none"] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition-group(root)",
                    },
                  ),
                  e.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition",
                    },
                  )),
                (_o = !0));
            }
            Ul = null;
            break;
          case 5:
            Un(t, e);
            break;
          case 4:
            ((a = Bl), (Bl = !1), Un(t, e), Bl && (li = !0), (Bl = a));
            break;
          case 22:
            e.memoizedState === null &&
              (l.memoizedState !== null ? So(e, !1) : Un(t, e));
            break;
          case 30:
            ((a = Bl), (n = $d()), (Bl = !1), Un(t, e), Bl && (e.flags |= 4));
            var u = e.memoizedProps,
              i = e.stateNode;
            ((t = wl(u, i)), (i = wl(l.memoizedProps, i)));
            var f = Kl(u.default, u.update);
            (f === "none"
              ? (t = !1)
              : ((u = l.memoizedState),
                (l.memoizedState = null),
                (l = e.child),
                (jt = 0),
                (t = No(e, l, t, i, f, u, !0)),
                jt !== (u === null ? 0 : u.length) && (e.flags |= 32)),
              (e.flags & 4) !== 0 && t
                ? (jn(e, e.memoizedProps.onUpdate), (Ul = n))
                : n !== null && (n.push.apply(n, Ul), (Ul = n)),
              (Bl = (e.flags & 32) !== 0 ? !0 : a));
            break;
          default:
            Un(t, e);
        }
    }
    function Yl(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null; )
          (l0(e, t.alternate, t), (t = t.sibling));
    }
    function Sa(e, t) {
      for (e = e.child; e !== null; ) {
        var l = e,
          a = t;
        switch (l.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (Ea(4, l, l.return), Sa(l, a));
            break;
          case 1:
            At(l, l.return);
            var n = l.stateNode;
            (typeof n.componentWillUnmount == "function" && wd(l, l.return, n),
              Sa(l, a));
            break;
          case 27:
            (a & 2) !== 0 && ov(l.stateNode, l.type, l.memoizedProps);
          case 5:
            (At(l, l.return), (l.tag !== 5 && l.tag !== 27) || Hu(l), Sa(l, a));
            break;
          case 6:
            Hu(l);
            break;
          case 26:
            (At(l, l.return),
              (n = l.stateNode),
              l.memoizedState !== null ||
                n === null ||
                Ue ||
                n.parentNode.removeChild(n),
              Sa(l, a));
            break;
          case 22:
            l.memoizedState === null && Sa(l, a);
            break;
          case 30:
            (At(l, l.return), Sa(l, a));
            break;
          case 7:
            At(l, l.return);
          default:
            Sa(l, a);
        }
        e = e.sibling;
      }
    }
    function bl(e, t, l) {
      for (
        l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child;
        t !== null;
      ) {
        var a = t.alternate,
          n = e,
          u = t,
          i = u.flags,
          f = (l & 1) !== 0;
        switch (u.tag) {
          case 0:
          case 11:
          case 15:
            (bl(n, u, l), Uu(4, u));
            break;
          case 1:
            if (
              (bl(n, u, l),
              (a = u),
              (n = a.stateNode),
              typeof n.componentDidMount == "function")
            )
              try {
                n.componentDidMount();
              } catch (p) {
                qe(a, a.return, p);
              }
            if (((a = u), (n = a.updateQueue), n !== null)) {
              var o = a.stateNode;
              try {
                var E = n.shared.hiddenCallbacks;
                if (E !== null)
                  for (
                    n.shared.hiddenCallbacks = null, n = 0;
                    n < E.length;
                    n++
                  )
                    Um(E[n], o);
              } catch (p) {
                qe(a, a.return, p);
              }
            }
            (f && i & 64 && Zd(u), Rl(u, u.return));
            break;
          case 27:
            (l & 2) !== 0 && kd(u);
          case 5:
            ((u.tag !== 5 && u.tag !== 27) || Kd(u),
              bl(n, u, l),
              f && a === null && i & 4 && ho(u),
              Rl(u, u.return));
            break;
          case 6:
            Kd(u);
            break;
          case 26:
            ((o = u.stateNode),
              u.memoizedState !== null ||
                o === null ||
                Et ||
                sr(Xu(o.ownerDocument), u.type, o),
              bl(n, u, l),
              f && a === null && i & 4 && ho(u),
              Rl(u, u.return));
            break;
          case 12:
            bl(n, u, l);
            break;
          case 31:
            (bl(n, u, l), f && i & 4 && c0(n, u));
            break;
          case 13:
            (bl(n, u, l), f && i & 4 && i0(n, u));
            break;
          case 22:
            (u.memoizedState === null && bl(n, u, l), Rl(u, u.return));
            break;
          case 30:
            (bl(n, u, l), Rl(u, u.return));
            break;
          case 7:
            Rl(u, u.return);
          default:
            bl(n, u, l);
        }
        t = t.sibling;
      }
    }
    function Do(e, t) {
      var l = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (l = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== l && (e != null && e.refCount++, l != null && Su(l)));
    }
    function Oo(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && Su(e)));
    }
    function ol(e, t, l, a) {
      var n = (l & 335544064) === l;
      if (t.subtreeFlags & (n ? 10262 : 10256))
        for (t = t.child; t !== null; ) (s0(e, t, l, a), (t = t.sibling));
      else n && Pd(t);
    }
    function s0(e, t, l, a) {
      var n = (l & 335544064) === l;
      n &&
        t.alternate === null &&
        t.return !== null &&
        t.return.alternate !== null &&
        ti(t);
      var u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (ol(e, t, l, a), u & 2048 && Uu(9, t));
          break;
        case 1:
          ol(e, t, l, a);
          break;
        case 3:
          (ol(e, t, l, a),
            n &&
              _o &&
              ((e = e.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e),
              e.style.viewTransitionName === "root" &&
                (e.style.viewTransitionName = ""),
              (e = e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === "none" &&
                (e.style.viewTransitionName = "")),
            u & 2048 &&
              ((u = null),
              t.alternate !== null && (u = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== u && (t.refCount++, u != null && Su(u))));
          break;
        case 12:
          if (u & 2048) {
            (ol(e, t, l, a), (u = t.stateNode));
            try {
              var i = t.memoizedProps,
                f = i.id,
                o = i.onPostCommit;
              typeof o == "function" &&
                o(
                  f,
                  t.alternate === null ? "mount" : "update",
                  u.passiveEffectDuration,
                  -0,
                );
            } catch (E) {
              qe(t, t.return, E);
            }
          } else ol(e, t, l, a);
          break;
        case 31:
          ol(e, t, l, a);
          break;
        case 13:
          ol(e, t, l, a);
          break;
        case 23:
          break;
        case 22:
          ((i = t.stateNode),
            (f = t.alternate),
            t.memoizedState !== null
              ? (n && f !== null && f.memoizedState === null && ti(f),
                i._visibility & 2 ? ol(e, t, l, a) : Bu(e, t))
              : (n && f !== null && f.memoizedState !== null && ti(t),
                i._visibility & 2
                  ? ol(e, t, l, a)
                  : ((i._visibility |= 2),
                    Hn(e, t, l, a, (t.subtreeFlags & 10256) !== 0 || !1))),
            u & 2048 && Do(f, t));
          break;
        case 24:
          (ol(e, t, l, a), u & 2048 && Oo(t.alternate, t));
          break;
        case 30:
          (n &&
            ((u = t.alternate),
            u !== null && (Hl(u.child, !0), Hl(t.child, !0))),
            ol(e, t, l, a));
          break;
        default:
          ol(e, t, l, a);
      }
    }
    function Hn(e, t, l, a, n) {
      for (
        n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
        t !== null;
      ) {
        var u = e,
          i = t,
          f = l,
          o = a,
          E = i.flags;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (Hn(u, i, f, o, n), Uu(8, i));
            break;
          case 23:
            break;
          case 22:
            var p = i.stateNode;
            (i.memoizedState !== null
              ? p._visibility & 2
                ? Hn(u, i, f, o, n)
                : Bu(u, i)
              : ((p._visibility |= 2), Hn(u, i, f, o, n)),
              n && E & 2048 && Do(i.alternate, i));
            break;
          case 24:
            (Hn(u, i, f, o, n), n && E & 2048 && Oo(i.alternate, i));
            break;
          default:
            Hn(u, i, f, o, n);
        }
        t = t.sibling;
      }
    }
    function Bu(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null; ) {
          var l = e,
            a = t,
            n = a.flags;
          switch (a.tag) {
            case 22:
              (Bu(l, a), n & 2048 && Do(a.alternate, a));
              break;
            case 24:
              (Bu(l, a), n & 2048 && Oo(a.alternate, a));
              break;
            default:
              Bu(l, a);
          }
          t = t.sibling;
        }
    }
    var Wa = 8192;
    function Ia(e, t, l) {
      if (e.subtreeFlags & Wa)
        for (e = e.child; e !== null; ) (m0(e, t, l), (e = e.sibling));
    }
    function m0(e, t, l) {
      switch (e.tag) {
        case 26:
          (Ia(e, t, l),
            e.flags & Wa &&
              (e.memoizedState !== null
                ? P1(l, Sl, e.memoizedState, e.memoizedProps)
                : ((e = e.stateNode), (t & 335544128) === t && Sv(l, e))));
          break;
        case 5:
          (Ia(e, t, l),
            e.flags & Wa &&
              ((e = e.stateNode), (t & 335544128) === t && Sv(l, e)));
          break;
        case 3:
        case 4:
          var a = Sl;
          ((Sl = Xu(e.stateNode.containerInfo)), Ia(e, t, l), (Sl = a));
          break;
        case 22:
          e.memoizedState === null &&
            ((a = e.alternate),
            a !== null && a.memoizedState !== null
              ? ((a = Wa), (Wa = 16777216), Ia(e, t, l), (Wa = a))
              : Ia(e, t, l));
          break;
        case 30:
          if (
            (e.flags & Wa) !== 0 &&
            ((a = e.memoizedProps.name), a != null && a !== "auto")
          ) {
            var n = e.stateNode;
            ((n.paired = null), $t === null && ($t = new Map()), $t.set(a, n));
          }
          Ia(e, t, l);
          break;
        default:
          Ia(e, t, l);
      }
    }
    function d0(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function Yu(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var l = 0; l < t.length; l++) {
            var a = t[l];
            ((St = a), h0(a, e));
          }
        d0(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null; ) (v0(e), (e = e.sibling));
    }
    function v0(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Yu(e), e.flags & 2048 && Ea(9, e, e.return));
          break;
        case 3:
          Yu(e);
          break;
        case 12:
          Yu(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), ui(e))
            : Yu(e);
          break;
        default:
          Yu(e);
      }
    }
    function ui(e) {
      var t = e.deletions;
      if ((e.flags & 16) !== 0) {
        if (t !== null)
          for (var l = 0; l < t.length; l++) {
            var a = t[l];
            ((St = a), h0(a, e));
          }
        d0(e);
      }
      for (e = e.child; e !== null; ) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (Ea(8, t, t.return), ui(t));
            break;
          case 22:
            ((l = t.stateNode),
              l._visibility & 2 && ((l._visibility &= -3), ui(t)));
            break;
          default:
            ui(t);
        }
        e = e.sibling;
      }
    }
    function h0(e, t) {
      for (; St !== null; ) {
        var l = St;
        switch (l.tag) {
          case 0:
          case 11:
          case 15:
            Ea(8, l, t);
            break;
          case 23:
          case 22:
            if (
              l.memoizedState !== null &&
              l.memoizedState.cachePool !== null
            ) {
              var a = l.memoizedState.cachePool.pool;
              a != null && a.refCount++;
            }
            break;
          case 24:
            Su(l.memoizedState.cache);
        }
        if (((a = l.child), a !== null)) ((a.return = l), (St = a));
        else
          e: for (l = e; St !== null; ) {
            a = St;
            var n = a.sibling,
              u = a.return;
            if ((n0(a), a === l)) {
              St = null;
              break e;
            }
            if (n !== null) {
              ((n.return = u), (St = n));
              break e;
            }
            St = u;
          }
      }
    }
    var ky = {
        getCacheForType: function (e) {
          var t = Nt(ct),
            l = t.data.get(e);
          return (l === void 0 && ((l = e()), t.data.set(e, l)), l);
        },
        cacheSignal: function () {
          return Nt(ct).controller.signal;
        },
      },
      Fy = typeof WeakMap == "function" ? WeakMap : Map,
      Oe = 0,
      xe = null,
      ye = null,
      be = 0,
      He = 0,
      Wt = null,
      ba = !1,
      qn = !1,
      Mo = !1,
      ta = 0,
      Pe = 0,
      pa = 0,
      Pa = 0,
      ci = 0,
      It = 0,
      Bn = 0,
      Gu = null,
      Lt = null,
      Ro = !1,
      ii = 0,
      y0 = 0,
      fi = 1 / 0,
      oi = null,
      Ta = null,
      ke = 0,
      pl = null,
      en = null,
      Gl = 0,
      Uo = 0,
      Ho = null,
      g0 = null,
      Yn = null,
      Gn = null,
      xn = null,
      xu = 0,
      ri = null;
    function Pt() {
      return (Oe & 2) !== 0 && be !== 0 ? be & -be : Y.T !== null ? Xo() : bs();
    }
    function E0() {
      if (It === 0)
        if ((be & 536870912) === 0 || ve) {
          var e = nc;
          ((nc <<= 1), (nc & 3932160) === 0 && (nc = 262144), (It = e));
        } else It = 536870912;
      return ((e = zt.current), e !== null && (e.flags |= 32), It);
    }
    function jn(e, t) {
      if (t != null) {
        var l = e.stateNode,
          a = l.ref;
        (a === null && (a = l.ref = I0(wl(e.memoizedProps, l))),
          Gn === null && (Gn = []),
          Gn.push(t.bind(null, a)));
      }
    }
    function Qt(e, t, l) {
      (((e === xe && (He === 2 || He === 9)) ||
        e.cancelPendingCommit !== null) &&
        (Vn(e, 0), Na(e, be, It, !1)),
        uu(e, l),
        ((Oe & 2) === 0 || e !== xe) &&
          (e === xe &&
            ((Oe & 2) === 0 && (Pa |= l), Pe === 4 && Na(e, be, It, !1)),
          xl(e)));
    }
    function S0(e, t, l) {
      if ((Oe & 6) !== 0) throw Error(d(327));
      var a = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || nu(e, t),
        n = a ? Iy(e, t) : Bo(e, t, !0),
        u = a;
      do {
        if (n === 0) {
          qn && !a && Na(e, t, 0, !1);
          break;
        } else {
          if (((l = e.current.alternate), u && !$y(l))) {
            ((n = Bo(e, t, !1)), (u = !1));
            continue;
          }
          if (n === 2) {
            if (((u = t), e.errorRecoveryDisabledLanes & u)) var i = 0;
            else
              ((i = e.pendingLanes & -536870913),
                (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
            if (i !== 0) {
              t = i;
              e: {
                var f = e;
                n = Gu;
                var o = f.current.memoizedState.isDehydrated;
                if (
                  (o && (Vn(f, i).flags |= 256),
                  (i = Bo(f, i, !1)),
                  i !== 2 && i !== 6)
                ) {
                  if (Mo && !o) {
                    ((f.errorRecoveryDisabledLanes |= u), (Pa |= u), (n = 4));
                    break e;
                  }
                  ((u = Lt),
                    (Lt = n),
                    u !== null &&
                      (Lt === null ? (Lt = u) : Lt.push.apply(Lt, u)));
                }
                n = i;
              }
              if (((u = !1), n !== 2)) continue;
            }
          }
          if (n === 1) {
            (Vn(e, 0), Na(e, t, 0, !0));
            break;
          }
          e: {
            switch (((a = e), (u = n), u)) {
              case 0:
              case 1:
                throw Error(d(345));
              case 4:
                if ((t & 4194048) !== t && (t & 62914560) !== t) break;
              case 6:
                Na(a, t, It, !ba);
                break e;
              case 2:
                Lt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(d(329));
            }
            if ((t & 62914560) === t && ((n = ii + 300 - ut()), 10 < n)) {
              if ((Na(a, t, It, !ba), cc(a, 0, !0) !== 0)) break e;
              ((Gl = t),
                (a.timeoutHandle = er(
                  b0.bind(
                    null,
                    a,
                    l,
                    Lt,
                    oi,
                    Ro,
                    t,
                    It,
                    Pa,
                    Bn,
                    ba,
                    u,
                    "Throttled",
                    -0,
                    0,
                  ),
                  n,
                )));
              break e;
            }
            b0(a, l, Lt, oi, Ro, t, It, Pa, Bn, ba, u, null, -0, 0);
          }
        }
        break;
      } while (!0);
      xl(e);
    }
    function b0(e, t, l, a, n, u, i, f, o, E, p, _, h, b) {
      e.timeoutHandle = -1;
      var U = t.subtreeFlags,
        J = (u & 335544064) === u;
      if (
        ((_ = null),
        (J || U & 8192 || (U & 16785408) === 16785408) &&
          ((_ = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: Dl,
          }),
          ($t = null),
          m0(t, u, _),
          J &&
            ((U = _),
            (J = e.containerInfo),
            (J = (J.nodeType === 9 ? J : J.ownerDocument)
              .__reactViewTransition),
            J != null &&
              (U.count++,
              (U.waitingForViewTransition = !0),
              (U = Ku.bind(U)),
              J.finished.then(U, U))),
          (U =
            (u & 62914560) === u
              ? ii - ut()
              : (u & 4194048) === u
                ? y0 - ut()
                : 0),
          (U = eg(_, U)),
          U !== null))
      ) {
        ((Gl = u),
          (e.cancelPendingCommit = U(
            D0.bind(null, e, t, u, l, a, n, i, f, o, E, p, _, null, h, b),
          )),
          Na(e, u, i, !E));
        return;
      }
      D0(e, t, u, l, a, n, i, f, o, E, p, _);
    }
    function $y(e) {
      for (var t = e; ; ) {
        var l = t.tag;
        if (
          (l === 0 || l === 11 || l === 15) &&
          t.flags & 16384 &&
          ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
        )
          for (var a = 0; a < l.length; a++) {
            var n = l[a],
              u = n.getSnapshot;
            n = n.value;
            try {
              if (!kt(u(), n)) return !1;
            } catch {
              return !1;
            }
          }
        if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
          ((l.return = t), (t = l));
        else {
          if (t === e) break;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Na(e, t, l, a) {
      ((t = hs(e, t)),
        (t &= ~ci),
        (t &= ~Pa),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        a && (e.warmLanes |= t),
        (a = e.expirationTimes));
      for (var n = t; 0 < n; ) {
        var u = 31 - lt(n),
          i = 1 << u;
        ((a[u] = -1), (n &= ~i));
      }
      l !== 0 && gs(e, l, t);
    }
    function si() {
      return (Oe & 6) === 0 ? (ju(0), !1) : !0;
    }
    function qo() {
      if (ye !== null) {
        if (He === 0) var e = ye.return;
        else
          ((e = ye), (Fl = La = null), Lf(e), (An = null), (Tu = 0), (e = ye));
        for (; e !== null; ) (Xd(e.alternate, e), (e = e.return));
        ye = null;
      }
    }
    function Vn(e, t) {
      var l = e.timeoutHandle;
      return (
        l !== -1 && ((e.timeoutHandle = -1), b1(l)),
        (l = e.cancelPendingCommit),
        l !== null && ((e.cancelPendingCommit = null), l()),
        (Gl = 0),
        qo(),
        (xe = e),
        (ye = l = Jl(e.current, null)),
        (be = t),
        (He = 0),
        (Wt = null),
        (ba = !1),
        (qn = nu(e, t)),
        (Mo = !1),
        (Bn = It = ci = Pa = pa = Pe = 0),
        (Lt = Gu = null),
        (Ro = !1),
        (ta = hs(e, t)),
        Sc(),
        l
      );
    }
    function p0(e, t) {
      ((oe = null),
        (Y.H = Zc),
        t === _n || t === Mc
          ? ((t = Dm()), (He = 3))
          : t === Df
            ? ((t = Dm()), (He = 4))
            : (He =
                t === lo
                  ? 8
                  : t !== null &&
                      typeof t == "object" &&
                      typeof t.then == "function"
                    ? 6
                    : 1),
        (Wt = t),
        ye === null && ((Pe = 1), wc(e, ul(t, e.current))));
    }
    function T0() {
      var e = zt.current;
      return e === null
        ? !0
        : (be & 4194048) === be
          ? Ot === null
          : (be & 62914560) === be || (be & 536870912) !== 0
            ? e === Ot
            : !1;
    }
    function N0() {
      var e = Y.H;
      return ((Y.H = Zc), e === null ? Zc : e);
    }
    function z0() {
      var e = Y.A;
      return ((Y.A = ky), e);
    }
    function mi() {
      ((Pe = 4),
        ba || ((be & 4194048) !== be && zt.current !== null) || (qn = !0),
        ((pa & 134217727) === 0 && (Pa & 134217727) === 0) ||
          xe === null ||
          Na(xe, be, It, !1));
    }
    function Bo(e, t, l) {
      var a = Oe;
      Oe |= 2;
      var n = N0(),
        u = z0();
      ((xe !== e || be !== t) && ((oi = null), Vn(e, t)), (t = !1));
      var i = Pe;
      e: do
        try {
          if (He !== 0 && ye !== null) {
            var f = ye,
              o = Wt;
            switch (He) {
              case 8:
                (qo(), (i = 6));
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                zt.current === null && (t = !0);
                var E = He;
                if (((He = 0), (Wt = null), Ln(e, f, o, E), l && qn)) {
                  i = 0;
                  break e;
                }
                break;
              default:
                ((E = He), (He = 0), (Wt = null), Ln(e, f, o, E));
            }
          }
          (Wy(), (i = Pe));
          break;
        } catch (p) {
          p0(e, p);
        }
      while (!0);
      return (
        t && e.shellSuspendCounter++,
        (Fl = La = null),
        (Oe = a),
        (Y.H = n),
        (Y.A = u),
        ye === null && ((xe = null), (be = 0), Sc()),
        i
      );
    }
    function Wy() {
      for (; ye !== null; ) _0(ye);
    }
    function Iy(e, t) {
      var l = Oe;
      Oe |= 2;
      var a = N0(),
        n = z0();
      xe !== e || be !== t
        ? ((oi = null), (fi = ut() + 500), Vn(e, t))
        : (qn = nu(e, t));
      e: do
        try {
          if (He !== 0 && ye !== null) {
            t = ye;
            var u = Wt;
            t: switch (He) {
              case 1:
                ((He = 0), (Wt = null), Ln(e, t, u, 1));
                break;
              case 2:
              case 9:
                if (Am(u)) {
                  ((He = 0), (Wt = null), A0(t));
                  break;
                }
                ((t = function () {
                  ((He !== 2 && He !== 9) || xe !== e || (He = 7), xl(e));
                }),
                  u.then(t, t));
                break e;
              case 3:
                He = 7;
                break e;
              case 4:
                He = 5;
                break e;
              case 7:
                Am(u)
                  ? ((He = 0), (Wt = null), A0(t))
                  : ((He = 0), (Wt = null), Ln(e, t, u, 7));
                break;
              case 5:
                var i = null;
                switch (ye.tag) {
                  case 26:
                    i = ye.memoizedState;
                  case 5:
                  case 27:
                    var f = ye;
                    if (i ? gv(i) : f.stateNode.complete) {
                      ((He = 0), (Wt = null));
                      var o = f.sibling;
                      if (o !== null) ye = o;
                      else {
                        var E = f.return;
                        E !== null ? ((ye = E), di(E)) : (ye = null);
                      }
                      break t;
                    }
                }
                ((He = 0), (Wt = null), Ln(e, t, u, 5));
                break;
              case 6:
                ((He = 0), (Wt = null), Ln(e, t, u, 6));
                break;
              case 8:
                (qo(), (Pe = 6));
                break e;
              default:
                throw Error(d(462));
            }
          }
          Py();
          break;
        } catch (p) {
          p0(e, p);
        }
      while (!0);
      return (
        (Fl = La = null),
        (Y.H = a),
        (Y.A = n),
        (Oe = l),
        ye !== null ? 0 : ((xe = null), (be = 0), Sc(), Pe)
      );
    }
    function Py() {
      for (; ye !== null && !Al(); ) _0(ye);
    }
    function _0(e) {
      var t = Ld(e.alternate, e, ta);
      ((e.memoizedProps = e.pendingProps), t === null ? di(e) : (ye = t));
    }
    function A0(e) {
      var t = e,
        l = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = qd(l, t, t.pendingProps, t.type, void 0, be);
          break;
        case 11:
          t = qd(l, t, t.pendingProps, t.type.render, t.ref, be);
          break;
        case 5:
          Lf(t);
          var a = t;
          a === gt &&
            (ve
              ? (_c(a),
                a.tag === 5 && a.stateNode != null && (Ve = a.stateNode))
              : (_c(a), (ve = !0)));
        default:
          (Xd(l, t), (t = ye = hm(t, ta)), (t = Ld(l, t, ta)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? di(e) : (ye = t));
    }
    function Ln(e, t, l, a) {
      ((Fl = La = null), Lf(t), (An = null), (Tu = 0));
      var n = t.return;
      try {
        if (Vy(e, n, t, l, be)) {
          ((Pe = 1), wc(e, ul(l, e.current)), (ye = null));
          return;
        }
      } catch (u) {
        if (n !== null) throw ((ye = n), u);
        ((Pe = 1), wc(e, ul(l, e.current)), (ye = null));
        return;
      }
      t.flags & 32768
        ? (ve || a === 1
            ? (e = !0)
            : qn || (be & 536870912) !== 0
              ? (e = !1)
              : ((ba = e = !0),
                (a === 2 || a === 9 || a === 3 || a === 6) &&
                  ((a = zt.current),
                  a !== null && a.tag === 13 && (a.flags |= 16384))),
          C0(t, e))
        : di(t);
    }
    function di(e) {
      var t = e;
      do {
        if ((t.flags & 32768) !== 0) {
          C0(t, ba);
          return;
        }
        e = t.return;
        var l = Zy(t.alternate, t, ta);
        if (l !== null) {
          ye = l;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          ye = t;
          return;
        }
        ye = t = e;
      } while (t !== null);
      Pe === 0 && (Pe = 5);
    }
    function C0(e, t) {
      do {
        var l = wy(e.alternate, e);
        if (l !== null) {
          ((l.flags &= 32767), (ye = l));
          return;
        }
        if (
          ((l = e.return),
          l !== null &&
            ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          ye = e;
          return;
        }
        ye = e = l;
      } while (e !== null);
      ((Pe = 6), (ye = null));
    }
    function D0(e, t, l, a, n, u, i, f, o, E, p, _) {
      e.cancelPendingCommit = null;
      do vi();
      while (ke !== 0);
      if ((Oe & 6) !== 0) throw Error(d(327));
      if (t !== null) {
        if (t === e.current) throw Error(d(177));
        (e === xe && ((ye = xe = null), (be = 0)),
          (en = t),
          (pl = e),
          (Gl = l),
          (Ho = n),
          (g0 = a),
          e1(e, t, l, i, f, o, _));
      }
    }
    function e1(e, t, l, a, n, u, i) {
      var f = t.lanes | t.childLanes;
      if (
        ((Uo = f),
        (f |= hf),
        Ah(e, l, f, a, n, u),
        (Gn = null),
        (l & 335544064) === l
          ? ((xn = Dy(e)), (a = 10262))
          : ((xn = null), (a = 10256)),
        (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            c1(ne, function () {
              return (jo(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (Pc = !1),
        (a = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = Y.T), (Y.T = null), (n = I.p), (I.p = 2), (u = Oe), (Oe |= 4));
        try {
          Ky(e, t, l);
        } finally {
          ((Oe = u), (I.p = n), (Y.T = a));
        }
      }
      ((ke = 1),
        Pc
          ? (Yn = A1(i, e.containerInfo, xn, Yo, Go, l1, xo, jo, t1))
          : (Yo(), Go(), xo()));
    }
    function t1(e) {
      if (ke !== 0) {
        var t = pl.onRecoverableError;
        t(e, { componentStack: null });
      }
    }
    function l1() {
      ke === 3 && ((ke = 0), r0(en, pl), (ke = 4));
    }
    function Yo() {
      if (ke === 1) {
        ke = 0;
        var e = pl,
          t = en,
          l = Gl,
          a = (t.flags & 13878) !== 0;
        if ((t.subtreeFlags & 13878) !== 0 || a) {
          ((a = Y.T), (Y.T = null));
          var n = I.p;
          I.p = 2;
          var u = Oe;
          Oe |= 4;
          try {
            ((qu = li = !1), f0(t, e, l), (l = Wo));
            var i = um(e.containerInfo),
              f = l.focusedElem,
              o = l.selectionRange;
            if (
              i !== f &&
              f &&
              f.ownerDocument &&
              nm(f.ownerDocument.documentElement, f)
            ) {
              if (o !== null && rf(f)) {
                var E = o.start,
                  p = o.end;
                if ((p === void 0 && (p = E), "selectionStart" in f))
                  ((f.selectionStart = E),
                    (f.selectionEnd = Math.min(p, f.value.length)));
                else {
                  var _ = f.ownerDocument || document,
                    h = (_ && _.defaultView) || window;
                  if (h.getSelection) {
                    var b = h.getSelection(),
                      U = f.textContent.length,
                      J = Math.min(o.start, U),
                      re = o.end === void 0 ? J : Math.min(o.end, U);
                    !b.extend && J > re && ((i = re), (re = J), (J = i));
                    var g = am(f, J),
                      s = am(f, re);
                    if (
                      g &&
                      s &&
                      (b.rangeCount !== 1 ||
                        b.anchorNode !== g.node ||
                        b.anchorOffset !== g.offset ||
                        b.focusNode !== s.node ||
                        b.focusOffset !== s.offset)
                    ) {
                      var S = _.createRange();
                      (S.setStart(g.node, g.offset),
                        b.removeAllRanges(),
                        J > re
                          ? (b.addRange(S), b.extend(s.node, s.offset))
                          : (S.setEnd(s.node, s.offset), b.addRange(S)));
                    }
                  }
                }
              }
              for (_ = [], b = f; (b = b.parentNode); )
                b.nodeType === 1 &&
                  _.push({ element: b, left: b.scrollLeft, top: b.scrollTop });
              for (
                typeof f.focus == "function" && f.focus(), f = 0;
                f < _.length;
                f++
              ) {
                var z = _[f];
                ((z.element.scrollLeft = z.left),
                  (z.element.scrollTop = z.top));
              }
            }
            ((Fn = !!$o), (Wo = $o = null));
          } finally {
            ((Oe = u), (I.p = n), (Y.T = a));
          }
        }
        ((e.current = t), (ke = 2));
      }
    }
    function Go() {
      if (ke === 2) {
        ke = 0;
        var e = pl,
          t = en,
          l = (t.flags & 8772) !== 0;
        if ((t.subtreeFlags & 8772) !== 0 || l) {
          ((l = Y.T), (Y.T = null));
          var a = I.p;
          I.p = 2;
          var n = Oe;
          Oe |= 4;
          try {
            l0(e, t.alternate, t);
          } finally {
            ((Oe = n), (I.p = a), (Y.T = l));
          }
        }
        ke = 3;
      }
    }
    function xo() {
      if (ke === 4 || ke === 3) {
        ke = 0;
        var e = Yn;
        ((Yn = null), yl());
        var t = pl,
          l = en,
          a = Gl,
          n = g0,
          u = (a & 335544064) === a ? 10262 : 10256;
        if (
          ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0
            ? (ke = 5)
            : ((ke = 0), (en = pl = null), O0(t, t.pendingLanes)),
          (u = t.pendingLanes),
          u === 0 && (Ta = null),
          wi(a),
          (l = l.stateNode),
          $ && typeof $.onCommitFiberRoot == "function")
        )
          try {
            $.onCommitFiberRoot(O, l, void 0, (l.current.flags & 128) === 128);
          } catch {}
        if (n !== null) {
          ((l = Y.T), (u = I.p), (I.p = 2), (Y.T = null));
          try {
            for (var i = t.onRecoverableError, f = 0; f < n.length; f++) {
              var o = n[f];
              i(o.value, { componentStack: o.stack });
            }
          } finally {
            ((Y.T = l), (I.p = u));
          }
        }
        if (
          ((n = Gn),
          (i = xn),
          (xn = null),
          n !== null && ((Gn = null), i === null && (i = []), e !== null))
        )
          for (o = 0; o < n.length; o++)
            ((l = (0, n[o])(i)), l !== void 0 && e.finished.finally(l));
        ((Gl & 3) !== 0 && vi(),
          xl(t),
          (u = t.pendingLanes),
          (a & 261930) !== 0 && (u & 42) !== 0
            ? t === ri
              ? xu++
              : ((xu = 0), (ri = t))
            : ((xu = 0), (ri = null)),
          ju(0));
      }
    }
    function O0(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), Su(t)));
    }
    function vi() {
      return (
        Yn !== null && (Yn.skipTransition(), (Yn = null)),
        Yo(),
        Go(),
        xo(),
        jo()
      );
    }
    function jo() {
      if (ke !== 5) return !1;
      var e = pl,
        t = Uo;
      Uo = 0;
      var l = wi(Gl),
        a = Y.T,
        n = I.p;
      try {
        ((I.p = 32 > l ? 32 : l), (Y.T = null), (l = Ho), (Ho = null));
        var u = pl,
          i = Gl;
        if (((ke = 0), (en = pl = null), (Gl = 0), (Oe & 6) !== 0))
          throw Error(d(331));
        var f = Oe;
        if (
          ((Oe |= 4),
          v0(u.current),
          s0(u, u.current, i, l),
          (Oe = f),
          ju(0, !1),
          $ && typeof $.onPostCommitFiberRoot == "function")
        )
          try {
            $.onPostCommitFiberRoot(O, u);
          } catch {}
        return !0;
      } finally {
        ((I.p = n), (Y.T = a), O0(e, t));
      }
    }
    function M0(e, t, l) {
      ((t = ul(l, t)),
        (t = to(e.stateNode, t, 2)),
        (e = va(e, t, 2)),
        e !== null && (uu(e, 2), xl(e)));
    }
    function qe(e, t, l) {
      if (e.tag === 3) M0(e, e, l);
      else
        for (; t !== null; ) {
          if (t.tag === 3) {
            M0(t, e, l);
            break;
          } else if (t.tag === 1) {
            var a = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == "function" ||
              (typeof a.componentDidCatch == "function" &&
                (Ta === null || !Ta.has(a)))
            ) {
              ((e = ul(l, e)),
                (l = Ad(2)),
                (a = va(t, l, 2)),
                a !== null && (Cd(l, a, t, e), uu(a, 2), xl(a)));
              break;
            }
          }
          t = t.return;
        }
    }
    function Vo(e, t, l) {
      var a = e.pingCache;
      if (a === null) {
        a = e.pingCache = new Fy();
        var n = new Set();
        a.set(t, n);
      } else ((n = a.get(t)), n === void 0 && ((n = new Set()), a.set(t, n)));
      n.has(l) ||
        ((Mo = !0), n.add(l), (e = a1.bind(null, e, t, l)), t.then(e, e));
    }
    function a1(e, t, l) {
      var a = e.pingCache;
      (a !== null && a.delete(t),
        (e.pingedLanes |= e.suspendedLanes & l),
        (e.warmLanes &= ~l),
        xe === e &&
          (be & l) === l &&
          ((Pe === 4 ||
            (Pe === 3 && (be & 62914560) === be && 300 > ut() - ii)) &&
          (Oe & 2) === 0
            ? Vn(e, 0)
            : (ci |= l),
          Bn === be && (Bn = 0)),
        xl(e));
    }
    function R0(e, t) {
      (t === 0 && (t = ys()), (e = xa(e, t)), e !== null && (uu(e, t), xl(e)));
    }
    function n1(e) {
      var t = e.memoizedState,
        l = 0;
      (t !== null && (l = t.retryLane), R0(e, l));
    }
    function u1(e, t) {
      var l = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var a = e.stateNode,
            n = e.memoizedState;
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
      (a !== null && a.delete(t), R0(e, l));
    }
    function c1(e, t) {
      return Ua(e, t);
    }
    var Qn = null,
      Xn = null,
      Lo = !1,
      hi = !1,
      Qo = !1,
      za = 0;
    function xl(e) {
      (e !== Xn &&
        e.next === null &&
        (Xn === null ? (Qn = Xn = e) : (Xn = Xn.next = e)),
        (hi = !0),
        Lo || ((Lo = !0), f1()));
    }
    function ju(e, t) {
      if (!Qo && hi) {
        Qo = !0;
        do
          for (var l = !1, a = Qn; a !== null; ) {
            if (e !== 0) {
              var n = a.pendingLanes;
              if (n === 0) var u = 0;
              else {
                var i = a.suspendedLanes,
                  f = a.pingedLanes;
                ((u = (1 << (31 - lt(42 | e) + 1)) - 1),
                  (u &= n & ~(i & ~f)),
                  (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
              }
              u !== 0 && ((l = !0), B0(a, u));
            } else
              ((u = be),
                (u = cc(
                  a,
                  a === xe ? u : 0,
                  a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
                )),
                (u & 3) === 0 || nu(a, u) || ((l = !0), B0(a, u)));
            a = a.next;
          }
        while (l);
        Qo = !1;
      }
    }
    function i1() {
      U0();
    }
    function U0() {
      hi = Lo = !1;
      var e = 0;
      za !== 0 && S1() && (e = za);
      for (var t = ut(), l = null, a = Qn; a !== null; ) {
        var n = a.next,
          u = H0(a, t);
        (u === 0
          ? ((a.next = null),
            l === null ? (Qn = n) : (l.next = n),
            n === null && (Xn = l))
          : ((l = a), (e !== 0 || (u & 3) !== 0) && (hi = !0)),
          (a = n));
      }
      ((ke !== 0 && ke !== 5) || ju(e), za !== 0 && (za = 0));
    }
    function H0(e, t) {
      for (
        var l = e.suspendedLanes,
          a = e.pingedLanes,
          n = e.expirationTimes,
          u = e.pendingLanes & -62914561;
        0 < u;
      ) {
        var i = 31 - lt(u),
          f = 1 << i,
          o = n[i];
        (o === -1
          ? ((f & l) === 0 || (f & a) !== 0) && (n[i] = _h(f, t))
          : o <= t && (e.expiredLanes |= f),
          (u &= ~f));
      }
      if (
        ((t = xe),
        (l = be),
        (l = cc(
          e,
          e === t ? l : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (a = e.callbackNode),
        l === 0 ||
          (e === t && (He === 2 || He === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          a !== null && a !== null && hl(a),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if ((l & 3) === 0 || nu(e, l)) {
        if (((t = l & -l), t === e.callbackPriority)) return t;
        switch ((a !== null && hl(a), wi(l))) {
          case 2:
          case 8:
            l = q;
            break;
          case 32:
            l = ne;
            break;
          case 268435456:
            l = ll;
            break;
          default:
            l = ne;
        }
        return (
          (a = q0.bind(null, e)),
          (l = Ua(l, a)),
          (e.callbackPriority = t),
          (e.callbackNode = l),
          t
        );
      }
      return (
        a !== null && a !== null && hl(a),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function q0(e, t) {
      if (ke !== 0 && ke !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var l = e.callbackNode;
      if (vi() && e.callbackNode !== l) return null;
      var a = be;
      return (
        (a = cc(
          e,
          e === xe ? a : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        a === 0
          ? null
          : (S0(e, a, t),
            H0(e, ut()),
            e.callbackNode != null && e.callbackNode === l
              ? q0.bind(null, e)
              : null)
      );
    }
    function B0(e, t) {
      if (vi()) return null;
      S0(e, t, !0);
    }
    function f1() {
      p1(function () {
        (Oe & 6) !== 0 ? Ua(r, i1) : U0();
      });
    }
    function Xo() {
      if (za === 0) {
        var e = Za;
        (e === 0 && ((e = ac), (ac <<= 1), (ac & 261888) === 0 && (ac = 256)),
          (za = e));
      }
      return za;
    }
    function Y0(e) {
      return e == null || typeof e == "symbol" || typeof e == "boolean"
        ? null
        : typeof e == "function"
          ? e
          : sc(e);
    }
    function o1(e, t, l, a, n) {
      if (t === "submit" && l && l.stateNode === n) {
        var u = Y0((n[Gt] || null).action),
          i = a.submitter;
        i &&
          ((t = (t = i[Gt] || null)
            ? Y0(t.formAction)
            : i.getAttribute("formAction")),
          t !== null && ((u = t), (i = null)));
        var f = new hc("action", "action", null, a, n);
        e.push({
          event: f,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (a.defaultPrevented) {
                  if (za !== 0) {
                    var o = new FormData(n, i);
                    $f(
                      l,
                      { pending: !0, data: o, method: n.method, action: u },
                      null,
                      o,
                    );
                  }
                } else
                  typeof u == "function" &&
                    (f.preventDefault(),
                    (o = new FormData(n, i)),
                    $f(
                      l,
                      { pending: !0, data: o, method: n.method, action: u },
                      u,
                      o,
                    ));
              },
              currentTarget: n,
            },
          ],
        });
      }
    }
    for (var Zo = 0; Zo < vf.length; Zo++) {
      var wo = vf[Zo],
        r1 = wo.toLowerCase(),
        s1 = wo[0].toUpperCase() + wo.slice(1);
      gl(r1, "on" + s1);
    }
    (gl(fm, "onAnimationEnd"),
      gl(om, "onAnimationIteration"),
      gl(rm, "onAnimationStart"),
      gl("dblclick", "onDoubleClick"),
      gl("focusin", "onFocus"),
      gl("focusout", "onBlur"),
      gl(by, "onTransitionRun"),
      gl(py, "onTransitionStart"),
      gl(Ty, "onTransitionCancel"),
      gl(sm, "onTransitionEnd"),
      sn("onMouseEnter", ["mouseout", "mouseover"]),
      sn("onMouseLeave", ["mouseout", "mouseover"]),
      sn("onPointerEnter", ["pointerout", "pointerover"]),
      sn("onPointerLeave", ["pointerout", "pointerover"]),
      Ba(
        "onChange",
        "change click focusin focusout input keydown keyup selectionchange".split(
          " ",
        ),
      ),
      Ba(
        "onSelect",
        "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
          " ",
        ),
      ),
      Ba("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
      Ba(
        "onCompositionEnd",
        "compositionend focusout keydown keypress keyup mousedown".split(" "),
      ),
      Ba(
        "onCompositionStart",
        "compositionstart focusout keydown keypress keyup mousedown".split(" "),
      ),
      Ba(
        "onCompositionUpdate",
        "compositionupdate focusout keydown keypress keyup mousedown".split(
          " ",
        ),
      ));
    var Vu =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      m1 = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Vu),
      );
    function G0(e, t) {
      t = (t & 4) !== 0;
      for (var l = 0; l < e.length; l++) {
        var a = e[l],
          n = a.event;
        a = a.listeners;
        e: {
          var u = void 0;
          if (t)
            for (var i = a.length - 1; 0 <= i; i--) {
              var f = a[i],
                o = f.instance,
                E = f.currentTarget;
              if (((f = f.listener), o !== u && n.isPropagationStopped()))
                break e;
              ((u = f), (n.currentTarget = E));
              try {
                u(n);
              } catch (p) {
                Ec(p);
              }
              ((n.currentTarget = null), (u = o));
            }
          else
            for (i = 0; i < a.length; i++) {
              if (
                ((f = a[i]),
                (o = f.instance),
                (E = f.currentTarget),
                (f = f.listener),
                o !== u && n.isPropagationStopped())
              )
                break e;
              ((u = f), (n.currentTarget = E));
              try {
                u(n);
              } catch (p) {
                Ec(p);
              }
              ((n.currentTarget = null), (u = o));
            }
        }
      }
    }
    function ge(e, t) {
      var l = t[Ts];
      l === void 0 && (l = t[Ts] = new Set());
      var a = e + "__bubble";
      l.has(a) || (x0(t, e, 2, !1), l.add(a));
    }
    function Ko(e, t, l) {
      var a = 0;
      (t && (a |= 4), x0(l, e, a, t));
    }
    var yi = "_reactListening" + Math.random().toString(36).slice(2);
    function Jo(e) {
      if (!e[yi]) {
        ((e[yi] = !0),
          _s.forEach(function (l) {
            l !== "selectionchange" &&
              (m1.has(l) || Ko(l, !1, e), Ko(l, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[yi] || ((t[yi] = !0), Ko("selectionchange", !1, t));
      }
    }
    function x0(e, t, l, a) {
      switch (Cv(t)) {
        case 2:
          var n = ng;
          break;
        case 8:
          n = ug;
          break;
        default:
          n = dr;
      }
      ((l = n.bind(null, t, l, e)),
        (n = void 0),
        !Pi ||
          (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
          (n = !0),
        a
          ? n !== void 0
            ? e.addEventListener(t, l, { capture: !0, passive: n })
            : e.addEventListener(t, l, !0)
          : n !== void 0
            ? e.addEventListener(t, l, { passive: n })
            : e.addEventListener(t, l, !1));
    }
    function ko(e, t, l, a, n) {
      var u = a;
      if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
        e: for (;;) {
          if (a === null) return;
          var i = a.tag;
          if (i === 3 || i === 4) {
            var f = a.stateNode.containerInfo;
            if (f === n) break;
            if (i === 4)
              for (i = a.return; i !== null; ) {
                var o = i.tag;
                if ((o === 3 || o === 4) && i.stateNode.containerInfo === n)
                  return;
                i = i.return;
              }
            for (; f !== null; ) {
              if (((i = qa(f)), i === null)) return;
              if (((o = i.tag), o === 5 || o === 6 || o === 26 || o === 27)) {
                a = u = i;
                continue e;
              }
              f = f.parentNode;
            }
          }
          a = a.return;
        }
      xs(function () {
        var E = u,
          p = Wi(l),
          _ = [];
        e: {
          var h = mm.get(e);
          if (h !== void 0) {
            var b = hc,
              U = e;
            switch (e) {
              case "keypress":
                if (dc(l) === 0) break e;
              case "keydown":
              case "keyup":
                b = $h;
                break;
              case "focusin":
                ((U = "focus"), (b = af));
                break;
              case "focusout":
                ((U = "blur"), (b = af));
                break;
              case "beforeblur":
              case "afterblur":
                b = af;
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
                b = Ls;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                b = xh;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                b = ty;
                break;
              case fm:
              case om:
              case rm:
                b = Lh;
                break;
              case sm:
                b = ay;
                break;
              case "scroll":
              case "scrollend":
                b = Yh;
                break;
              case "wheel":
                b = uy;
                break;
              case "copy":
              case "cut":
              case "paste":
                b = Xh;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                b = Xs;
                break;
              case "submit":
                b = Ph;
                break;
              case "toggle":
              case "beforetoggle":
                b = iy;
            }
            var J = (t & 4) !== 0,
              re = !J && (e === "scroll" || e === "scrollend"),
              g = J ? (h !== null ? h + "Capture" : null) : h;
            J = [];
            for (var s = E, S; s !== null; ) {
              var z = s;
              if (
                ((S = z.stateNode),
                (z = z.tag),
                (z !== 5 && z !== 26 && z !== 27) ||
                  S === null ||
                  g === null ||
                  ((z = fu(s, g)), z != null && J.push(Lu(s, z, S))),
                re)
              )
                break;
              s = s.return;
            }
            0 < J.length &&
              ((h = new b(h, U, null, l, p)),
              _.push({ event: h, listeners: J }));
          }
        }
        if ((t & 7) === 0) {
          e: {
            if (
              ((b = e === "mouseover" || e === "pointerover"),
              (h = e === "mouseout" || e === "pointerout"),
              b &&
                l !== $i &&
                (U = l.relatedTarget || l.fromElement) &&
                (qa(U) || U[fn]))
            )
              break e;
            (h || b) &&
              ((U =
                p.window === p
                  ? p
                  : (b = p.ownerDocument)
                    ? b.defaultView || b.parentWindow
                    : window),
              h
                ? ((b = l.relatedTarget || l.toElement),
                  (h = E),
                  (b = b ? qa(b) : null),
                  b !== null &&
                    ((re = he(b)),
                    (J = b.tag),
                    b !== re || (J !== 5 && J !== 27 && J !== 6)) &&
                    (b = null))
                : ((h = null), (b = E)),
              h !== b &&
                ((J = Ls),
                (z = "onMouseLeave"),
                (g = "onMouseEnter"),
                (s = "mouse"),
                (e === "pointerout" || e === "pointerover") &&
                  ((J = Xs),
                  (z = "onPointerLeave"),
                  (g = "onPointerEnter"),
                  (s = "pointer")),
                (re = h == null ? U : iu(h)),
                (S = b == null ? U : iu(b)),
                (U = new J(z, s + "leave", h, l, p)),
                (U.target = re),
                (U.relatedTarget = S),
                (z = null),
                qa(p) === E &&
                  ((J = new J(g, s + "enter", b, l, p)),
                  (J.target = S),
                  (J.relatedTarget = re),
                  (z = J)),
                (re = z),
                (J = h && b ? X(h, b, d1) : null),
                h !== null && j0(_, U, h, J, !1),
                b !== null && re !== null && j0(_, re, b, J, !0)));
          }
          e: {
            if (
              ((h = E ? iu(E) : window),
              (b = h.nodeName && h.nodeName.toLowerCase()),
              b === "select" || (b === "input" && h.type === "file"))
            )
              var L = Ws;
            else if (Fs(h))
              if (Is) L = gy;
              else {
                L = hy;
                var pe = vy;
              }
            else
              ((b = h.nodeName),
                !b ||
                b.toLowerCase() !== "input" ||
                (h.type !== "checkbox" && h.type !== "radio")
                  ? E && Fi(E.elementType) && (L = Ws)
                  : (L = yy));
            if (L && (L = L(e, E))) {
              $s(_, L, l, p);
              break e;
            }
            pe && pe(e, h, E);
          }
          switch (((pe = E ? iu(E) : window), e)) {
            case "focusin":
              (Fs(pe) || pe.contentEditable === "true") &&
                ((gn = pe), (sf = E), (yu = null));
              break;
            case "focusout":
              yu = sf = gn = null;
              break;
            case "mousedown":
              mf = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((mf = !1), cm(_, l, p));
              break;
            case "selectionchange":
              if (Sy) break;
            case "keydown":
            case "keyup":
              cm(_, l, p);
          }
          var W;
          if (uf)
            e: {
              switch (e) {
                case "compositionstart":
                  var ae = "onCompositionStart";
                  break e;
                case "compositionend":
                  ae = "onCompositionEnd";
                  break e;
                case "compositionupdate":
                  ae = "onCompositionUpdate";
                  break e;
              }
              ae = void 0;
            }
          else
            yn
              ? Js(e, l) && (ae = "onCompositionEnd")
              : e === "keydown" &&
                l.keyCode === 229 &&
                (ae = "onCompositionStart");
          (ae &&
            (Zs &&
              l.locale !== "ko" &&
              (yn || ae !== "onCompositionStart"
                ? ae === "onCompositionEnd" && yn && (W = js())
                : ((ua = p),
                  (ef = "value" in ua ? ua.value : ua.textContent),
                  (yn = !0))),
            (pe = gi(E, ae)),
            0 < pe.length &&
              ((ae = new Qs(ae, e, null, l, p)),
              _.push({ event: ae, listeners: pe }),
              W ? (ae.data = W) : ((W = ks(l)), W !== null && (ae.data = W)))),
            (W = oy ? ry(e, l) : sy(e, l)) &&
              ((ae = gi(E, "onBeforeInput")),
              0 < ae.length &&
                ((pe = new Qs("onBeforeInput", "beforeinput", null, l, p)),
                _.push({ event: pe, listeners: ae }),
                (pe.data = W))),
            o1(_, e, E, l, p));
        }
        G0(_, t);
      });
    }
    function Lu(e, t, l) {
      return { instance: e, listener: t, currentTarget: l };
    }
    function gi(e, t) {
      for (var l = t + "Capture", a = []; e !== null; ) {
        var n = e,
          u = n.stateNode;
        if (
          ((n = n.tag),
          (n !== 5 && n !== 26 && n !== 27) ||
            u === null ||
            ((n = fu(e, l)),
            n != null && a.unshift(Lu(e, n, u)),
            (n = fu(e, t)),
            n != null && a.push(Lu(e, n, u))),
          e.tag === 3)
        )
          return a;
        e = e.return;
      }
      return [];
    }
    function d1(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function j0(e, t, l, a, n) {
      for (var u = t._reactName, i = []; l !== null && l !== a; ) {
        var f = l,
          o = f.alternate,
          E = f.stateNode;
        if (((f = f.tag), o !== null && o === a)) break;
        ((f !== 5 && f !== 26 && f !== 27) ||
          E === null ||
          ((o = E),
          n
            ? ((E = fu(l, u)), E != null && i.unshift(Lu(l, E, o)))
            : n || ((E = fu(l, u)), E != null && i.push(Lu(l, E, o)))),
          (l = l.return));
      }
      i.length !== 0 && e.push({ event: t, listeners: i });
    }
    var v1 = /\r\n?/g,
      h1 = /\u0000|\uFFFD/g;
    function V0(e) {
      return (typeof e == "string" ? e : "" + e)
        .replace(
          v1,
          `
`,
        )
        .replace(h1, "");
    }
    function L0(e, t) {
      return ((t = V0(t)), V0(e) === t);
    }
    function Be(e, t, l, a, n, u) {
      switch (l) {
        case "children":
          if (typeof a == "string")
            t === "body" || (t === "textarea" && a === "") || dn(e, a);
          else if (typeof a == "number" || typeof a == "bigint")
            t !== "body" && dn(e, "" + a);
          else return;
          break;
        case "className":
          rc(e, "class", a);
          break;
        case "tabIndex":
          rc(e, "tabindex", a);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          rc(e, l, a);
          break;
        case "style":
          Ys(e, a, u);
          return;
        case "data":
          if (t !== "object") {
            rc(e, "data", a);
            break;
          }
        case "src":
        case "href":
          if (a === "" && (t !== "a" || l !== "href")) {
            e.removeAttribute(l);
            break;
          }
          if (
            a == null ||
            typeof a == "function" ||
            typeof a == "symbol" ||
            typeof a == "boolean"
          ) {
            e.removeAttribute(l);
            break;
          }
          ((a = sc(a)), e.setAttribute(l, a));
          break;
        case "action":
        case "formAction":
          if (typeof a == "function") {
            e.setAttribute(
              l,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof u == "function" &&
              (l === "formAction"
                ? (t !== "input" && Be(e, t, "name", n.name, n, null),
                  Be(e, t, "formEncType", n.formEncType, n, null),
                  Be(e, t, "formMethod", n.formMethod, n, null),
                  Be(e, t, "formTarget", n.formTarget, n, null))
                : (Be(e, t, "encType", n.encType, n, null),
                  Be(e, t, "method", n.method, n, null),
                  Be(e, t, "target", n.target, n, null)));
          if (a == null || typeof a == "symbol" || typeof a == "boolean") {
            e.removeAttribute(l);
            break;
          }
          ((a = sc(a)), e.setAttribute(l, a));
          break;
        case "onClick":
          a != null && (e.onclick = Dl);
          return;
        case "onScroll":
          a != null && ge("scroll", e);
          return;
        case "onScrollEnd":
          a != null && ge("scrollend", e);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(d(61));
            if (((l = a.__html), l != null)) {
              if (n.children != null) throw Error(d(60));
              u?.__html !== l && (e.innerHTML = l);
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
          if (
            a == null ||
            typeof a == "function" ||
            typeof a == "boolean" ||
            typeof a == "symbol"
          ) {
            e.removeAttribute("xlink:href");
            break;
          }
          ((l = sc(a)),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          a != null && typeof a != "function" && typeof a != "symbol"
            ? e.setAttribute(l, a)
            : e.removeAttribute(l);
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
          a && typeof a != "function" && typeof a != "symbol"
            ? e.setAttribute(l, "")
            : e.removeAttribute(l);
          break;
        case "capture":
        case "download":
          a === !0
            ? e.setAttribute(l, "")
            : a !== !1 &&
                a != null &&
                typeof a != "function" &&
                typeof a != "symbol"
              ? e.setAttribute(l, a)
              : e.removeAttribute(l);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          a != null &&
          typeof a != "function" &&
          typeof a != "symbol" &&
          !isNaN(a) &&
          1 <= a
            ? e.setAttribute(l, a)
            : e.removeAttribute(l);
          break;
        case "rowSpan":
        case "start":
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          isNaN(a)
            ? e.removeAttribute(l)
            : e.setAttribute(l, a);
          break;
        case "popover":
          (ge("beforetoggle", e), ge("toggle", e), oc(e, "popover", a));
          break;
        case "xlinkActuate":
          Xl(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
          break;
        case "xlinkArcrole":
          Xl(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
          break;
        case "xlinkRole":
          Xl(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
          break;
        case "xlinkShow":
          Xl(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
          break;
        case "xlinkTitle":
          Xl(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
          break;
        case "xlinkType":
          Xl(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
          break;
        case "xmlBase":
          Xl(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
          break;
        case "xmlLang":
          Xl(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
          break;
        case "xmlSpace":
          Xl(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
          break;
        case "is":
          oc(e, "is", a);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (
            !(2 < l.length) ||
            (l[0] !== "o" && l[0] !== "O") ||
            (l[1] !== "n" && l[1] !== "N")
          )
            ((l = qh.get(l) || l), oc(e, l, a));
          else return;
      }
      Ce = !0;
    }
    function Fo(e, t, l, a, n, u) {
      switch (l) {
        case "style":
          Ys(e, a, u);
          return;
        case "dangerouslySetInnerHTML":
          if (a != null) {
            if (typeof a != "object" || !("__html" in a)) throw Error(d(61));
            if (((l = a.__html), l != null)) {
              if (n.children != null) throw Error(d(60));
              u?.__html !== l && (e.innerHTML = l);
            }
          }
          break;
        case "children":
          if (typeof a == "string") dn(e, a);
          else if (typeof a == "number" || typeof a == "bigint") dn(e, "" + a);
          else return;
          break;
        case "onScroll":
          a != null && ge("scroll", e);
          return;
        case "onScrollEnd":
          a != null && ge("scrollend", e);
          return;
        case "onClick":
          a != null && (e.onclick = Dl);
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
          if (!As.hasOwnProperty(l))
            e: {
              if (
                l[0] === "o" &&
                l[1] === "n" &&
                ((n = l.endsWith("Capture")),
                (u = l.slice(2, n ? l.length - 7 : void 0)),
                (t = e[Gt] || null),
                (t = t != null ? t[l] : null),
                typeof t == "function" && e.removeEventListener(u, t, n),
                typeof a == "function")
              ) {
                (typeof t != "function" &&
                  t !== null &&
                  (l in e
                    ? (e[l] = null)
                    : e.hasAttribute(l) && e.removeAttribute(l)),
                  e.addEventListener(u, a, n));
                break e;
              }
              ((Ce = !0),
                l in e
                  ? (e[l] = a)
                  : a === !0
                    ? e.setAttribute(l, "")
                    : oc(e, l, a));
            }
          return;
      }
      Ce = !0;
    }
    function Ct(e, t, l) {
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
          (ge("error", e), ge("load", e));
          var a = !1,
            n = !1,
            u;
          for (u in l)
            if (l.hasOwnProperty(u)) {
              var i = l[u];
              if (i != null)
                switch (u) {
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
                    Be(e, t, u, i, l, null);
                }
            }
          (n && Be(e, t, "srcSet", l.srcSet, l, null),
            a && Be(e, t, "src", l.src, l, null));
          return;
        case "input":
          ge("invalid", e);
          var f = (u = i = n = null),
            o = null,
            E = null;
          for (a in l)
            if (l.hasOwnProperty(a)) {
              var p = l[a];
              if (p != null)
                switch (a) {
                  case "name":
                    n = p;
                    break;
                  case "type":
                    i = p;
                    break;
                  case "checked":
                    o = p;
                    break;
                  case "defaultChecked":
                    E = p;
                    break;
                  case "value":
                    u = p;
                    break;
                  case "defaultValue":
                    f = p;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (p != null) throw Error(d(137, t));
                    break;
                  default:
                    Be(e, t, a, p, l, null);
                }
            }
          Us(e, u, f, o, E, i, n, !1);
          return;
        case "select":
          (ge("invalid", e), (a = i = u = null));
          for (n in l)
            if (l.hasOwnProperty(n) && ((f = l[n]), f != null))
              switch (n) {
                case "value":
                  u = f;
                  break;
                case "defaultValue":
                  i = f;
                  break;
                case "multiple":
                  a = f;
                default:
                  Be(e, t, n, f, l, null);
              }
          ((t = u),
            (l = i),
            (e.multiple = !!a),
            t != null ? mn(e, !!a, t, !1) : l != null && mn(e, !!a, l, !0));
          return;
        case "textarea":
          (ge("invalid", e), (u = n = a = null));
          for (i in l)
            if (l.hasOwnProperty(i) && ((f = l[i]), f != null))
              switch (i) {
                case "value":
                  a = f;
                  break;
                case "defaultValue":
                  n = f;
                  break;
                case "children":
                  u = f;
                  break;
                case "dangerouslySetInnerHTML":
                  if (f != null) throw Error(d(91));
                  break;
                default:
                  Be(e, t, i, f, l, null);
              }
          qs(e, a, n, u);
          return;
        case "option":
          for (o in l)
            l.hasOwnProperty(o) &&
              ((a = l[o]), a != null) &&
              (o === "selected"
                ? (e.selected =
                    a && typeof a != "function" && typeof a != "symbol")
                : Be(e, t, o, a, l, null));
          return;
        case "dialog":
          (ge("beforetoggle", e),
            ge("toggle", e),
            ge("cancel", e),
            ge("close", e));
          break;
        case "iframe":
        case "object":
          ge("load", e);
          break;
        case "video":
        case "audio":
          for (a = 0; a < Vu.length; a++) ge(Vu[a], e);
          break;
        case "image":
          (ge("error", e), ge("load", e));
          break;
        case "details":
          ge("toggle", e);
          break;
        case "embed":
        case "source":
        case "link":
          (ge("error", e), ge("load", e));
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
          for (E in l)
            if (l.hasOwnProperty(E) && ((a = l[E]), a != null))
              switch (E) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(d(137, t));
                default:
                  Be(e, t, E, a, l, null);
              }
          return;
        default:
          if (Fi(t)) {
            for (p in l)
              l.hasOwnProperty(p) &&
                ((a = l[p]), a !== void 0 && Fo(e, t, p, a, l, void 0));
            return;
          }
      }
      for (f in l)
        l.hasOwnProperty(f) &&
          ((a = l[f]), a != null && Be(e, t, f, a, l, null));
    }
    var y1 = {};
    function g1(e, t, l, a) {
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
          var n = null,
            u = null,
            i = null,
            f = null,
            o = null,
            E = null,
            p = null;
          for (b in l) {
            var _ = l[b];
            if (l.hasOwnProperty(b) && _ != null)
              switch (b) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  o = _;
                default:
                  a.hasOwnProperty(b) || Be(e, t, b, null, a, _);
              }
          }
          for (var h in a) {
            var b = a[h];
            if (((_ = l[h]), a.hasOwnProperty(h) && (b != null || _ != null)))
              switch (h) {
                case "type":
                  (b !== _ && (Ce = !0), (u = b));
                  break;
                case "name":
                  (b !== _ && (Ce = !0), (n = b));
                  break;
                case "checked":
                  (b !== _ && (Ce = !0), (E = b));
                  break;
                case "defaultChecked":
                  (b !== _ && (Ce = !0), (p = b));
                  break;
                case "value":
                  (b !== _ && (Ce = !0), (i = b));
                  break;
                case "defaultValue":
                  (b !== _ && (Ce = !0), (f = b));
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (b != null) throw Error(d(137, t));
                  break;
                default:
                  b !== _ && Be(e, t, h, b, a, _);
              }
          }
          Ji(e, i, f, o, E, p, u, n);
          return;
        case "select":
          b = i = f = h = null;
          for (u in l)
            if (((o = l[u]), l.hasOwnProperty(u) && o != null))
              switch (u) {
                case "value":
                  break;
                case "multiple":
                  b = o;
                default:
                  a.hasOwnProperty(u) || Be(e, t, u, null, a, o);
              }
          for (n in a)
            if (
              ((u = a[n]),
              (o = l[n]),
              a.hasOwnProperty(n) && (u != null || o != null))
            )
              switch (n) {
                case "value":
                  (u !== o && (Ce = !0), (h = u));
                  break;
                case "defaultValue":
                  (u !== o && (Ce = !0), (f = u));
                  break;
                case "multiple":
                  (u !== o && (Ce = !0), (i = u));
                default:
                  u !== o && Be(e, t, n, u, a, o);
              }
          ((t = f),
            (l = i),
            (a = b),
            h != null
              ? mn(e, !!l, h, !1)
              : !!a != !!l &&
                (t != null ? mn(e, !!l, t, !0) : mn(e, !!l, l ? [] : "", !1)));
          return;
        case "textarea":
          b = h = null;
          for (f in l)
            if (
              ((n = l[f]),
              l.hasOwnProperty(f) && n != null && !a.hasOwnProperty(f))
            )
              switch (f) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  Be(e, t, f, null, a, n);
              }
          for (i in a)
            if (
              ((n = a[i]),
              (u = l[i]),
              a.hasOwnProperty(i) && (n != null || u != null))
            )
              switch (i) {
                case "value":
                  (n !== u && (Ce = !0), (h = n));
                  break;
                case "defaultValue":
                  (n !== u && (Ce = !0), (b = n));
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (n != null) throw Error(d(91));
                  break;
                default:
                  n !== u && Be(e, t, i, n, a, u);
              }
          Hs(e, h, b);
          return;
        case "option":
          for (var U in l)
            ((h = l[U]),
              l.hasOwnProperty(U) &&
                h != null &&
                !a.hasOwnProperty(U) &&
                (U === "selected"
                  ? (e.selected = !1)
                  : Be(e, t, U, null, a, h)));
          for (o in a)
            ((h = a[o]),
              (b = l[o]),
              a.hasOwnProperty(o) &&
                h !== b &&
                (h != null || b != null) &&
                (o === "selected"
                  ? (h !== b && (Ce = !0),
                    (e.selected =
                      h && typeof h != "function" && typeof h != "symbol"))
                  : Be(e, t, o, h, a, b)));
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
            ((h = l[J]),
              l.hasOwnProperty(J) &&
                h != null &&
                !a.hasOwnProperty(J) &&
                Be(e, t, J, null, a, h));
          for (E in a)
            if (
              ((h = a[E]),
              (b = l[E]),
              a.hasOwnProperty(E) && h !== b && (h != null || b != null))
            )
              switch (E) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (h != null) throw Error(d(137, t));
                  break;
                default:
                  Be(e, t, E, h, a, b);
              }
          return;
        default:
          if (Fi(t)) {
            for (var re in l)
              ((h = l[re]),
                l.hasOwnProperty(re) &&
                  h !== void 0 &&
                  !a.hasOwnProperty(re) &&
                  Fo(e, t, re, void 0, a, h));
            for (p in a)
              ((h = a[p]),
                (b = l[p]),
                !a.hasOwnProperty(p) ||
                  h === b ||
                  (h === void 0 && b === void 0) ||
                  Fo(e, t, p, h, a, b));
            return;
          }
      }
      for (var g in l)
        ((h = l[g]),
          l.hasOwnProperty(g) &&
            h != null &&
            !a.hasOwnProperty(g) &&
            Be(e, t, g, null, a, h));
      for (_ in a)
        ((h = a[_]),
          (b = l[_]),
          !a.hasOwnProperty(_) ||
            h === b ||
            (h == null && b == null) ||
            Be(e, t, _, h, a, b));
    }
    function Q0(e) {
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
    function E1() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0;
          a < l.length;
          a++
        ) {
          var n = l[a],
            u = n.transferSize,
            i = n.initiatorType,
            f = n.duration;
          if (u && f && Q0(i)) {
            for (i = 0, f = n.responseEnd, a += 1; a < l.length; a++) {
              var o = l[a],
                E = o.startTime;
              if (E > f) break;
              var p = o.transferSize,
                _ = o.initiatorType;
              p &&
                Q0(_) &&
                ((o = o.responseEnd),
                (i += p * (o < f ? 1 : (f - E) / (o - E))));
            }
            if ((--a, (t += (8 * (u + i)) / (n.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == "number")
        ? e
        : 5;
    }
    var $o = null,
      Wo = null;
    function Qu(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function X0(e) {
      switch (e) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function Z0(e, t) {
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
    function w0(e, t, l, a) {
      return (
        (l = Qu(l).createElement(e)),
        (l[Tt] = a),
        (l[Gt] = t),
        Ct(l, e, t),
        yt(l),
        l
      );
    }
    function Io(e, t) {
      return (
        e === "textarea" ||
        e === "noscript" ||
        typeof t.children == "string" ||
        typeof t.children == "number" ||
        typeof t.children == "bigint" ||
        (typeof t.dangerouslySetInnerHTML == "object" &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Po = null;
    function S1() {
      var e = window.event;
      return e && e.type === "popstate"
        ? e === Po
          ? !1
          : ((Po = e), !0)
        : ((Po = null), !1);
    }
    var er = typeof setTimeout == "function" ? setTimeout : void 0,
      b1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
      K0 = typeof Promise == "function" ? Promise : void 0,
      J0 =
        typeof requestAnimationFrame == "function" ? requestAnimationFrame : er,
      p1 =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof K0 < "u"
            ? function (e) {
                return K0.resolve(null).then(e).catch(T1);
              }
            : er;
    function T1(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function _a(e) {
      return e === "head";
    }
    function k0(e, t) {
      var l = t,
        a = 0;
      do {
        var n = l.nextSibling;
        if ((e.removeChild(l), n && n.nodeType === 8))
          if (((l = n.data), l === "/$" || l === "/&")) {
            if (a === 0) {
              (e.removeChild(n), $n(t));
              return;
            }
            a--;
          } else if (
            l === "$" ||
            l === "$?" ||
            l === "$~" ||
            l === "$!" ||
            l === "&"
          )
            a++;
          else if (l === "html") fr(e.ownerDocument.documentElement);
          else if (l === "head") {
            ((l = e.ownerDocument.head), fr(l));
            for (var u = l.firstChild; u; ) {
              var i = u.nextSibling,
                f = u.nodeName;
              (u[cu] ||
                f === "SCRIPT" ||
                f === "STYLE" ||
                (f === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
                l.removeChild(u),
                (u = i));
            }
          } else l === "body" && fr(e.ownerDocument.body);
        l = n;
      } while (l);
      $n(t);
    }
    function F0(e, t) {
      var l = e;
      e = 0;
      do {
        var a = l.nextSibling;
        if (
          (l.nodeType === 1
            ? t
              ? ((l._stashedDisplay = l.style.display),
                (l.style.display = "none"))
              : ((l.style.display = l._stashedDisplay || ""),
                l.getAttribute("style") === "" && l.removeAttribute("style"))
            : l.nodeType === 3 &&
              (t
                ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
                : (l.nodeValue = l._stashedText || "")),
          a && a.nodeType === 8)
        )
          if (((l = a.data), l === "/$")) {
            if (e === 0) break;
            e--;
          } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
        l = a;
      } while (l);
    }
    function $0(e, t, l) {
      if (
        ((t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t),
        (e.style.viewTransitionName = t),
        l != null && (e.style.viewTransitionClass = l),
        (l = getComputedStyle(e)),
        l.display === "inline")
      ) {
        if (((t = e.getClientRects()), t.length === 1)) var a = 1;
        else
          for (var n = (a = 0); n < t.length; n++) {
            var u = t[n];
            0 < u.width && 0 < u.height && a++;
          }
        a === 1 &&
          ((e = e.style),
          (e.display = t.length === 1 ? "inline-block" : "block"),
          (e.marginTop = "-" + l.paddingTop),
          (e.marginBottom = "-" + l.paddingBottom));
      }
    }
    function W0(e, t) {
      ((e = e.style), (t = t.style));
      var l =
        t != null
          ? t.hasOwnProperty("viewTransitionName")
            ? t.viewTransitionName
            : t.hasOwnProperty("view-transition-name")
              ? t["view-transition-name"]
              : null
          : null;
      ((e.viewTransitionName =
        l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
        (l =
          t != null
            ? t.hasOwnProperty("viewTransitionClass")
              ? t.viewTransitionClass
              : t.hasOwnProperty("view-transition-class")
                ? t["view-transition-class"]
                : null
            : null),
        (e.viewTransitionClass =
          l == null || typeof l == "boolean" ? "" : ("" + l).trim()),
        e.display === "inline-block" &&
          (t == null
            ? (e.display = e.margin = "")
            : ((l = t.display),
              (e.display = l == null || typeof l == "boolean" ? "" : l),
              (l = t.margin),
              l != null
                ? (e.margin = l)
                : ((l = t.hasOwnProperty("marginTop")
                    ? t.marginTop
                    : t["margin-top"]),
                  (e.marginTop = l == null || typeof l == "boolean" ? "" : l),
                  (t = t.hasOwnProperty("marginBottom")
                    ? t.marginBottom
                    : t["margin-bottom"]),
                  (e.marginBottom =
                    t == null || typeof t == "boolean" ? "" : t)))));
    }
    function N1(e, t, l) {
      return (
        (l = l.ownerDocument.defaultView),
        {
          rect: e,
          abs: t.position === "absolute" || t.position === "fixed",
          clip:
            t.clipPath !== "none" ||
            t.overflow !== "visible" ||
            t.filter !== "none" ||
            t.mask !== "none" ||
            t.mask !== "none" ||
            t.borderRadius !== "0px",
          view:
            0 <= e.bottom &&
            0 <= e.right &&
            e.top <= l.innerHeight &&
            e.left <= l.innerWidth,
        }
      );
    }
    function tr(e) {
      var t = e.getBoundingClientRect(),
        l = getComputedStyle(e);
      return N1(t, l, e);
    }
    function z1(e) {
      return e.documentElement.clientHeight;
    }
    function _1(e) {
      (this.addEventListener("load", e), this.addEventListener("error", e));
    }
    function A1(e, t, l, a, n, u, i, f, o) {
      var E = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var p = E.startViewTransition({
          update: function () {
            var h = E.defaultView,
              b = h.navigation && h.navigation.transition,
              U = E.fonts.status;
            a();
            var J = [];
            if (
              (U === "loaded" &&
                (z1(E), E.fonts.status === "loading" && J.push(E.fonts.ready)),
              (U = J.length),
              e !== null)
            )
              for (
                var re = e.suspenseyImages, g = 0, s = 0;
                s < re.length;
                s++
              ) {
                var S = re[s];
                if (!S.complete) {
                  var z = S.getBoundingClientRect();
                  if (
                    0 < z.bottom &&
                    0 < z.right &&
                    z.top < h.innerHeight &&
                    z.left < h.innerWidth
                  ) {
                    if (((g += Ev(S)), g > bi)) {
                      J.length = U;
                      break;
                    }
                    ((S = new Promise(_1.bind(S))), J.push(S));
                  }
                }
              }
            if (0 < J.length)
              return (
                (h = Promise.race([
                  Promise.all(J),
                  new Promise(function (L) {
                    return setTimeout(L, 500);
                  }),
                ]).then(n, n)),
                (b ? Promise.allSettled([b.finished, h]) : h).then(u, u)
              );
            if ((n(), b)) return b.finished.then(u, u);
            u();
          },
          types: l,
        });
        E.__reactViewTransition = p;
        var _ = [];
        return (
          p.ready.then(
            function () {
              for (
                var h = E.documentElement.getAnimations({ subtree: !0 }), b = 0;
                b < h.length;
                b++
              ) {
                var U = h[b],
                  J = U.effect,
                  re = J.pseudoElement;
                if (re != null && re.startsWith("::view-transition")) {
                  (_.push(U), (U = J.getKeyframes()));
                  for (
                    var g = (re = void 0), s = !0, S = 0;
                    S < U.length;
                    S++
                  ) {
                    var z = U[S],
                      L = z.width;
                    if (re === void 0) re = L;
                    else if (re !== L) {
                      s = !1;
                      break;
                    }
                    if (((L = z.height), g === void 0)) g = L;
                    else if (g !== L) {
                      s = !1;
                      break;
                    }
                    (delete z.width,
                      delete z.height,
                      z.transform === "none" && delete z.transform);
                  }
                  s &&
                    re !== void 0 &&
                    g !== void 0 &&
                    (J.setKeyframes(U),
                    (s = getComputedStyle(J.target, J.pseudoElement)),
                    s.width !== re || s.height !== g) &&
                    ((s = U[0]),
                    (s.width = re),
                    (s.height = g),
                    (s = U[U.length - 1]),
                    (s.width = re),
                    (s.height = g),
                    J.setKeyframes(U));
                }
              }
              i();
            },
            function (h) {
              E.__reactViewTransition === p && (E.__reactViewTransition = null);
              try {
                (typeof h == "object" &&
                  h !== null &&
                  h.name === "InvalidStateError" &&
                  (h.message ===
                    "View transition was skipped because document visibility state is hidden." ||
                    h.message ===
                      "Skipping view transition because document visibility state has become hidden." ||
                    h.message ===
                      "Skipping view transition because viewport size changed." ||
                    h.message ===
                      "Transition was aborted because of invalid state") &&
                  (h = null),
                  h !== null && o(h));
              } finally {
                (a(), n(), i());
              }
            },
          ),
          p.finished.finally(function () {
            for (var h = 0; h < _.length; h++) _[h].cancel();
            (E.__reactViewTransition === p && (E.__reactViewTransition = null),
              f());
          }),
          p
        );
      } catch {
        return (a(), n(), i(), null);
      }
    }
    function tn(e, t) {
      ((this._scope = document.documentElement),
        (this._selector = "::view-transition-" + e + "(" + t + ")"));
    }
    ((tn.prototype.animate = function (e, t) {
      return (
        (t = typeof t == "number" ? { duration: t } : F({}, t)),
        (t.pseudoElement = this._selector),
        this._scope.animate(e, t)
      );
    }),
      (tn.prototype.getAnimations = function () {
        for (
          var e = this._scope,
            t = this._selector,
            l = e.getAnimations({ subtree: !0 }),
            a = [],
            n = 0;
          n < l.length;
          n++
        ) {
          var u = l[n].effect;
          u !== null && u.target === e && u.pseudoElement === t && a.push(l[n]);
        }
        return a;
      }),
      (tn.prototype.getComputedStyle = function () {
        return getComputedStyle(this._scope, this._selector);
      }));
    function I0(e) {
      return {
        name: e,
        group: new tn("group", e),
        imagePair: new tn("image-pair", e),
        old: new tn("old", e),
        new: new tn("new", e),
      };
    }
    function el(e) {
      ((this._fragmentFiber = e),
        (this._observers = this._eventListeners = null));
    }
    el.prototype.addEventListener = function (e, t, l) {
      var a = null,
        n = null;
      if (
        !(
          l != null &&
          typeof l != "boolean" &&
          ((a = l.signal || null), a !== null && a.aborted)
        )
      ) {
        this._eventListeners === null && (this._eventListeners = []);
        var u = this._eventListeners;
        if (ev(u, e, t, l) === -1) {
          var i = this,
            f = t;
          (l != null &&
            typeof l != "boolean" &&
            l.once === !0 &&
            (f = function (o) {
              (i.removeEventListener(e, t, l),
                typeof t == "function" ? t.call(this, o) : t.handleEvent(o));
            }),
            a !== null &&
              ((n = i.removeEventListener.bind(i, e, t, l)),
              a.addEventListener("abort", n, { once: !0 }),
              (n = a.removeEventListener.bind(a, "abort", n))),
            (a = Zn(l)),
            u.push({
              type: e,
              listener: t,
              optionsOrUseCapture: l,
              attachedListener: f,
              cleanup: n,
            }),
            T(this._fragmentFiber.child, !1, C1, e, f, a));
        }
        this._eventListeners = u;
      }
    };
    function C1(e, t, l, a) {
      return (B(e).addEventListener(t, l, a), !1);
    }
    el.prototype.removeEventListener = function (e, t, l) {
      var a = this._eventListeners;
      if (a !== null && ((t = ev(a, e, t, l)), t !== -1)) {
        var n = a[t];
        l = n.attachedListener;
        var u = n.cleanup;
        ((n = Zn(n.optionsOrUseCapture)),
          T(this._fragmentFiber.child, !1, D1, e, l, n),
          a.splice(t, 1),
          u !== null && u());
      }
    };
    function D1(e, t, l, a) {
      return (B(e).removeEventListener(t, l, a), !1);
    }
    function Zn(e) {
      return e != null &&
        typeof e != "boolean" &&
        (e.once === !0 || e.signal instanceof AbortSignal)
        ? { capture: e.capture, passive: e.passive }
        : e;
    }
    function P0(e) {
      return e == null
        ? "c=0"
        : typeof e == "boolean"
          ? "c=" + (e ? "1" : "0")
          : "c=" + (e.capture ? "1" : "0");
    }
    function ev(e, t, l, a) {
      if (e.length === 0) return -1;
      a = P0(a);
      for (var n = 0; n < e.length; n++) {
        var u = e[n];
        if (u.type === t && u.listener === l && P0(u.optionsOrUseCapture) === a)
          return n;
      }
      return -1;
    }
    ((el.prototype.dispatchEvent = function (e) {
      var t = R(this._fragmentFiber);
      if (t === null) return !0;
      t = B(t);
      var l = this._eventListeners;
      if ((l !== null && 0 < l.length) || !e.bubbles) {
        var a =
          t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
        if (l)
          for (var n = 0; n < l.length; n++) {
            var u = l[n];
            a.addEventListener(
              u.type,
              u.attachedListener,
              Zn(u.optionsOrUseCapture),
            );
          }
        if ((t.appendChild(a), (e = a.dispatchEvent(e)), l))
          for (n = 0; n < l.length; n++)
            ((u = l[n]),
              a.removeEventListener(
                u.type,
                u.attachedListener,
                Zn(u.optionsOrUseCapture),
              ));
        return (t.removeChild(a), e);
      }
      return t.dispatchEvent(e);
    }),
      (el.prototype.focus = function (e) {
        T(this._fragmentFiber.child, !0, tv, e, void 0, void 0);
      }));
    function tv(e, t) {
      return e.tag === 6 ? !1 : ((e = B(e)), V1(e, t));
    }
    el.prototype.focusLast = function (e) {
      var t = [];
      T(this._fragmentFiber.child, !0, lr, t, void 0, void 0);
      for (var l = t.length - 1; 0 <= l && !tv(t[l], e); l--);
    };
    function lr(e, t) {
      return (t.push(e), !1);
    }
    el.prototype.blur = function () {
      var e = R(this._fragmentFiber);
      e !== null &&
        ((e = B(e)),
        (e = Qu(e).activeElement),
        e !== null && T(this._fragmentFiber.child, !1, O1, e, void 0, void 0));
    };
    function O1(e, t) {
      return e.tag === 6
        ? !1
        : ((e = B(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1);
    }
    el.prototype.observeUsing = function (e) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(e),
        T(this._fragmentFiber.child, !1, M1, e, void 0, void 0));
    };
    function M1(e, t) {
      return (e.tag === 6 || ((e = B(e)), t.observe(e)), !1);
    }
    el.prototype.unobserveUsing = function (e) {
      var t = this._observers;
      if (t !== null && t.has(e)) {
        (t.delete(e), T(this._fragmentFiber.child, !1, R1, e, void 0, void 0));
        for (var l = (t = 0); l < Tl.length; l++) {
          var a = Tl[l];
          a.fragmentInstance === this && a.observer === e
            ? e.unobserve(a.instance)
            : (Tl[t++] = a);
        }
        Tl.length = t;
      }
    };
    function R1(e, t) {
      return (e.tag === 6 || ((e = B(e)), t.unobserve(e)), !1);
    }
    var Tl = [],
      ar = !1;
    function U1(e, t, l) {
      (Tl.push({ fragmentInstance: e, observer: t, instance: l }),
        ar ||
          ((ar = !0),
          L1(function () {
            ar = !1;
            var a = Tl;
            Tl = [];
            for (var n = 0; n < a.length; n++) {
              var u = a[n];
              u.observer.unobserve(u.instance);
            }
          })));
    }
    el.prototype.getClientRects = function () {
      var e = [];
      return (T(this._fragmentFiber.child, !1, H1, e, void 0, void 0), e);
    };
    function H1(e, t) {
      if (e.tag === 6) {
        e = e.stateNode;
        var l = e.ownerDocument.createRange();
        (l.selectNodeContents(e), t.push.apply(t, l.getClientRects()));
      } else ((e = B(e)), t.push.apply(t, e.getClientRects()));
      return !1;
    }
    ((el.prototype.getRootNode = function (e) {
      var t = R(this._fragmentFiber);
      return t === null ? this : B(t).getRootNode(e);
    }),
      (el.prototype.compareDocumentPosition = function (e) {
        var t = R(this._fragmentFiber);
        if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var l = [];
        T(this._fragmentFiber.child, !1, lr, l, void 0, void 0);
        var a = B(t);
        if (l.length === 0) {
          if (((l = a), fe(this._fragmentFiber))) {
            e: {
              for (t = this._fragmentFiber.return; t !== null; ) {
                if (t.tag === 4) {
                  t = t.stateNode.containerInfo;
                  break e;
                }
                if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
                t = t.return;
              }
              t = null;
            }
            t != null && (l = t);
          }
          t = this._fragmentFiber;
          var n = (a = l.compareDocumentPosition(e));
          return (
            l === e
              ? (n = Node.DOCUMENT_POSITION_CONTAINS)
              : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
                ((l = V(t)[1]),
                l === null
                  ? (n = Node.DOCUMENT_POSITION_PRECEDING)
                  : ((e = B(l).compareDocumentPosition(e)),
                    (n =
                      e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                        ? Node.DOCUMENT_POSITION_FOLLOWING
                        : Node.DOCUMENT_POSITION_PRECEDING))),
            (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
          );
        }
        ((t = B(l[0])), (n = B(l[l.length - 1])));
        var u = fe(this._fragmentFiber) ? t.parentElement : a;
        if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        ((a =
          u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
          (u =
            u.compareDocumentPosition(n) &
            Node.DOCUMENT_POSITION_CONTAINED_BY));
        var i = t.compareDocumentPosition(e),
          f = n.compareDocumentPosition(e),
          o =
            i & Node.DOCUMENT_POSITION_CONTAINED_BY ||
            f & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return (
          (f =
            a &&
            u &&
            i & Node.DOCUMENT_POSITION_FOLLOWING &&
            f & Node.DOCUMENT_POSITION_PRECEDING),
          (t =
            (a && t === e) || (u && n === e) || o || f
              ? Node.DOCUMENT_POSITION_CONTAINED_BY
              : (!a && t === e) || (!u && n === e)
                ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
                : i),
          t & Node.DOCUMENT_POSITION_DISCONNECTED ||
          t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
          q1(t, this._fragmentFiber, l[0], l[l.length - 1], e)
            ? t
            : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
        );
      }));
    function q1(e, t, l, a, n) {
      var u = qa(n);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((l = !!u))
          e: {
            for (; u !== null; ) {
              if (u.tag === 7 && (u === t || u.alternate === t)) {
                l = !0;
                break e;
              }
              u = u.return;
            }
            l = !1;
          }
        return l;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (u === null)
          return (
            (u = n.ownerDocument),
            n === u || n === u.documentElement || n === u.body
          );
        e: {
          for (u = t, t = R(t); u !== null; ) {
            if (
              !(
                (u.tag !== 5 && u.tag !== 3 && u.tag !== 27) ||
                (u !== t && u.alternate !== t)
              )
            ) {
              u = !0;
              break e;
            }
            u = u.return;
          }
          u = !1;
        }
        return u;
      }
      return e & Node.DOCUMENT_POSITION_PRECEDING
        ? ((t = !!u) &&
            !(t = u === l) &&
            ((t = X(l, u, Me)),
            t === null
              ? (t = !1)
              : (T(t, !0, pt, u, l), (u = tt), (tt = null), (t = u !== null))),
          t)
        : e & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((t = !!u) &&
              !(t = u === a) &&
              ((t = X(a, u, Me)),
              t === null
                ? (t = !1)
                : (T(t, !0, ee, u, a),
                  (u = tt),
                  (Ae = tt = null),
                  (t = u !== null))),
            t)
          : !1;
    }
    function lv(e, t) {
      var l = e.ownerDocument.createRange();
      (l.selectNodeContents(e),
        (e = l.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + e.left,
          t
            ? window.scrollY + e.top
            : window.scrollY + e.bottom - window.innerHeight,
        ));
    }
    el.prototype.scrollIntoView = function (e) {
      if (typeof e == "object") throw Error(d(566));
      var t = [];
      T(this._fragmentFiber.child, !1, lr, t, void 0, void 0);
      var l = e !== !1;
      if (t.length === 0) {
        var a = V(this._fragmentFiber);
        if (
          ((a = l ? a[1] || a[0] || R(this._fragmentFiber) : a[0] || a[1]),
          a === null)
        )
          return;
        if (a.tag === 6) {
          ((e = B(a)), lv(e, l));
          return;
        }
        if (((a = B(a)), a.nodeType !== 9)) {
          if (a.nodeType === 11) {
            ((l = "host" in a ? a.host : null),
              l !== null && l.scrollIntoView(e));
            return;
          }
          a.scrollIntoView(e);
        }
      }
      for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
        var n = t[a];
        (n.tag === 6 ? ((n = B(n)), lv(n, l)) : B(n).scrollIntoView(e),
          (a += l ? -1 : 1));
      }
    };
    function B1(e, t) {
      return ((e = B(e)), av(e, t), !1);
    }
    function av(e, t) {
      (e.reactFragments == null && (e.reactFragments = new Set()),
        e.reactFragments.add(t));
    }
    function nv(e, t) {
      var l = t._eventListeners;
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var n = l[a];
          e.addEventListener(
            n.type,
            n.attachedListener,
            Zn(n.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((l = t._observers),
        l !== null &&
          l.forEach(function (u) {
            for (var i = 0, f = 0; f < Tl.length; f++) {
              var o = Tl[f];
              (o.fragmentInstance !== t ||
                o.observer !== u ||
                o.instance !== e) &&
                (Tl[i++] = o);
            }
            ((Tl.length = i), u.observe(e));
          }),
        av(e, t));
    }
    function Y1(e, t) {
      var l = t._eventListeners;
      if (l !== null)
        for (var a = 0; a < l.length; a++) {
          var n = l[a];
          e.removeEventListener(
            n.type,
            n.attachedListener,
            Zn(n.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((l = t._observers),
        l !== null &&
          l.forEach(function (u) {
            typeof u.rootMargin == "string" ? U1(t, u, e) : u.unobserve(e);
          }),
        e.reactFragments != null && e.reactFragments.delete(t));
    }
    function nr(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
        var l = t;
        switch (((t = t.nextSibling), l.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (nr(l), fc(l));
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
    function G1(e, t, l, a) {
      for (; e.nodeType === 1; ) {
        var n = l;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
        } else if (a) {
          if (!e[cu])
            switch (t) {
              case "meta":
                if (!e.hasAttribute("itemprop")) break;
                return e;
              case "link":
                if (
                  ((u = e.getAttribute("rel")),
                  u === "stylesheet" && e.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  u !== n.rel ||
                  e.getAttribute("href") !==
                    (n.href == null || n.href === "" ? null : n.href) ||
                  e.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin) ||
                  e.getAttribute("title") !== (n.title == null ? null : n.title)
                )
                  break;
                return e;
              case "style":
                if (e.hasAttribute("data-precedence")) break;
                return e;
              case "script":
                if (
                  ((u = e.getAttribute("src")),
                  (u !== (n.src == null ? null : n.src) ||
                    e.getAttribute("type") !==
                      (n.type == null ? null : n.type) ||
                    e.getAttribute("crossorigin") !==
                      (n.crossOrigin == null ? null : n.crossOrigin)) &&
                    u &&
                    e.hasAttribute("async") &&
                    !e.hasAttribute("itemprop"))
                )
                  break;
                return e;
              default:
                return e;
            }
        } else if (t === "input" && e.type === "hidden") {
          var u = n.name == null ? null : "" + n.name;
          if (n.type === "hidden" && e.getAttribute("name") === u) return e;
        } else return e;
        if (((e = rl(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function x1(e, t, l) {
      if (t === "") return null;
      for (; e.nodeType !== 3; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== "INPUT" ||
            e.type !== "hidden") &&
            !l) ||
          ((e = rl(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function uv(e, t) {
      for (; e.nodeType !== 8; )
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== "INPUT" ||
            e.type !== "hidden") &&
            !t) ||
          ((e = rl(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function ur(e) {
      return e.data === "$?" || e.data === "$~";
    }
    function cr(e) {
      return (
        e.data === "$!" ||
        (e.data === "$?" && e.ownerDocument.readyState !== "loading")
      );
    }
    function j1(e, t) {
      var l = e.ownerDocument;
      if (e.data === "$~") e._reactRetry = t;
      else if (e.data !== "$?" || l.readyState !== "loading") t();
      else {
        var a = function () {
          (t(), l.removeEventListener("DOMContentLoaded", a));
        };
        (l.addEventListener("DOMContentLoaded", a), (e._reactRetry = a));
      }
    }
    function rl(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === "$" ||
              t === "$!" ||
              t === "$?" ||
              t === "$~" ||
              t === "&" ||
              t === "F!" ||
              t === "F")
          )
            break;
          if (t === "/$" || t === "/&") return null;
        }
      }
      return e;
    }
    var ir = null;
    function cv(e) {
      e = e.nextSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var l = e.data;
          if (l === "/$" || l === "/&") {
            if (t === 0) return rl(e.nextSibling);
            t--;
          } else
            (l !== "$" &&
              l !== "$!" &&
              l !== "$?" &&
              l !== "$~" &&
              l !== "&") ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function iv(e) {
      e = e.previousSibling;
      for (var t = 0; e; ) {
        if (e.nodeType === 8) {
          var l = e.data;
          if (
            l === "$" ||
            l === "$!" ||
            l === "$?" ||
            l === "$~" ||
            l === "&"
          ) {
            if (t === 0) return e;
            t--;
          } else (l !== "/$" && l !== "/&") || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function V1(e, t) {
      function l() {
        a = !0;
      }
      if (e.ownerDocument.activeElement === e) return !0;
      var a = !1;
      try {
        (e.ownerDocument.addEventListener("focus", l, !0),
          (e.focus || HTMLElement.prototype.focus).call(e, t));
      } finally {
        e.ownerDocument.removeEventListener("focus", l, !0);
      }
      return a;
    }
    function L1(e) {
      J0(function () {
        J0(function (t) {
          return e(t);
        });
      });
    }
    function fv(e, t, l) {
      switch (((t = Qu(l)), e)) {
        case "html":
          if (((e = t.documentElement), !e)) throw Error(d(452));
          return e;
        case "head":
          if (((e = t.head), !e)) throw Error(d(453));
          return e;
        case "body":
          if (((e = t.body), !e)) throw Error(d(454));
          return e;
        default:
          throw Error(d(451));
      }
    }
    function ov(e, t, l) {
      for (var a in l) {
        var n = l[a];
        l.hasOwnProperty(a) && n != null && Be(e, t, a, null, y1, n);
      }
      (l.dangerouslySetInnerHTML != null && (e.textContent = ""),
        e.onclick === Dl && (e.onclick = null),
        fc(e));
    }
    function fr(e) {
      for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
      fc(e);
    }
    var sl = new Map(),
      rv = new Set();
    function Xu(e) {
      if (typeof e.getRootNode == "function") {
        var t = e.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) return t;
      }
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    var la = I.d;
    I.d = { f: Q1, r: X1, D: Z1, C: w1, L: K1, m: J1, X: F1, S: k1, M: $1 };
    function Q1() {
      var e = la.f(),
        t = si();
      return e || t;
    }
    function X1(e) {
      var t = on(e);
      t !== null && t.tag === 5 && t.type === "form" ? md(t) : la.r(e);
    }
    var wn = typeof document > "u" ? null : document;
    function sv(e, t, l) {
      var a = wn;
      if (a && typeof t == "string" && t) {
        var n = al(t);
        ((n = 'link[rel="' + e + '"][href="' + n + '"]'),
          typeof l == "string" && (n += '[crossorigin="' + l + '"]'),
          rv.has(n) ||
            (rv.add(n),
            (e = { rel: e, crossOrigin: l, href: t }),
            a.querySelector(n) === null &&
              ((t = a.createElement("link")),
              Ct(t, "link", e),
              yt(t),
              a.head.appendChild(t))));
      }
    }
    function Z1(e) {
      (la.D(e), sv("dns-prefetch", e, null));
    }
    function w1(e, t) {
      (la.C(e, t), sv("preconnect", e, t));
    }
    function K1(e, t, l) {
      la.L(e, t, l);
      var a = wn;
      if (a && e && t) {
        var n = 'link[rel="preload"][as="' + al(t) + '"]';
        t === "image" && l && l.imageSrcSet
          ? ((n += '[imagesrcset="' + al(l.imageSrcSet) + '"]'),
            typeof l.imageSizes == "string" &&
              (n += '[imagesizes="' + al(l.imageSizes) + '"]'))
          : (n += '[href="' + al(e) + '"]');
        var u = n;
        switch (t) {
          case "style":
            u = Kn(e);
            break;
          case "script":
            u = Jn(e);
        }
        if (
          !(
            sl.has(u) ||
            ((e = F(
              {
                rel: "preload",
                href: t === "image" && l && l.imageSrcSet ? void 0 : e,
                as: t,
              },
              l,
            )),
            sl.set(u, e),
            a.querySelector(n) !== null ||
              (t === "style" && a.querySelector(Zu(u))) ||
              (t === "script" && a.querySelector(wu(u))))
          )
        ) {
          var i = a.createElement("link");
          (Ct(i, "link", e),
            t === "style" &&
              ((i[ic] = !0),
              (i.onload = i.onerror =
                function () {
                  zs(i);
                })),
            yt(i),
            a.head.appendChild(i));
        }
      }
    }
    function J1(e, t) {
      la.m(e, t);
      var l = wn;
      if (l && e) {
        var a = t && typeof t.as == "string" ? t.as : "script",
          n =
            'link[rel="modulepreload"][as="' +
            al(a) +
            '"][href="' +
            al(e) +
            '"]',
          u = n;
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            u = Jn(e);
        }
        if (
          !sl.has(u) &&
          ((e = F({ rel: "modulepreload", href: e }, t)),
          sl.set(u, e),
          l.querySelector(n) === null)
        ) {
          switch (a) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (l.querySelector(wu(u))) return;
          }
          ((a = l.createElement("link")),
            Ct(a, "link", e),
            yt(a),
            l.head.appendChild(a));
        }
      }
    }
    function k1(e, t, l) {
      la.S(e, t, l);
      var a = wn;
      if (a && e) {
        var n = rn(a).hoistableStyles,
          u = Kn(e);
        t = t || "default";
        var i = n.get(u);
        if (!i) {
          var f = { loading: 0, preload: null };
          if ((i = a.querySelector(Zu(u)))) f.loading = 5;
          else {
            ((e = F({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
              (l = sl.get(u)) && or(e, l));
            var o = (i = a.createElement("link"));
            (yt(o),
              Ct(o, "link", e),
              (o._p = new Promise(function (E, p) {
                ((o.onload = E), (o.onerror = p));
              })),
              o.addEventListener("load", function () {
                f.loading |= 1;
              }),
              o.addEventListener("error", function () {
                f.loading |= 2;
              }),
              (f.loading |= 4),
              Ei(i, t, a));
          }
          ((i = { type: "stylesheet", instance: i, count: 1, state: f }),
            n.set(u, i));
        }
      }
    }
    function F1(e, t) {
      la.X(e, t);
      var l = wn;
      if (l && e) {
        var a = rn(l).hoistableScripts,
          n = Jn(e),
          u = a.get(n);
        u ||
          ((u = l.querySelector(wu(n))),
          u ||
            ((e = F({ src: e, async: !0 }, t)),
            (t = sl.get(n)) && rr(e, t),
            (u = l.createElement("script")),
            yt(u),
            Ct(u, "link", e),
            l.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          a.set(n, u));
      }
    }
    function $1(e, t) {
      la.M(e, t);
      var l = wn;
      if (l && e) {
        var a = rn(l).hoistableScripts,
          n = Jn(e),
          u = a.get(n);
        u ||
          ((u = l.querySelector(wu(n))),
          u ||
            ((e = F({ src: e, async: !0, type: "module" }, t)),
            (t = sl.get(n)) && rr(e, t),
            (u = l.createElement("script")),
            yt(u),
            Ct(u, "link", e),
            l.head.appendChild(u)),
          (u = { type: "script", instance: u, count: 1, state: null }),
          a.set(n, u));
      }
    }
    function mv(e, t, l, a) {
      var n = (n = mt.current) ? Xu(n) : null;
      if (!n) throw Error(d(446));
      switch (e) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof l.precedence == "string" && typeof l.href == "string"
            ? ((l = Kn(l.href)),
              (t = rn(n).hoistableStyles),
              (a = t.get(l)),
              a ||
                ((a = { type: "style", instance: null, count: 0, state: null }),
                t.set(l, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            l.rel === "stylesheet" &&
            typeof l.href == "string" &&
            typeof l.precedence == "string"
          ) {
            e = Kn(l.href);
            var u = rn(n).hoistableStyles,
              i = u.get(e);
            if (
              (i ||
                ((n = n.ownerDocument || n),
                (i = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                u.set(e, i),
                (u = n.querySelector(Zu(e)))
                  ? u._p || ((i.instance = u), (i.state.loading = 5))
                  : ((u = sl.get(e)),
                    u ||
                      ((u = {
                        rel: "preload",
                        as: "style",
                        href: l.href,
                        crossOrigin: l.crossOrigin,
                        integrity: l.integrity,
                        media: l.media,
                        hrefLang: l.hrefLang,
                        referrerPolicy: l.referrerPolicy,
                      }),
                      sl.set(e, u)),
                    W1(n, e, u, i.state))),
              t && a === null)
            )
              throw Error(d(528, ""));
            return i;
          }
          if (t && a !== null) throw Error(d(529, ""));
          return null;
        case "script":
          return (
            (t = l.async),
            (l = l.src),
            typeof l == "string" &&
            t &&
            typeof t != "function" &&
            typeof t != "symbol"
              ? ((l = Jn(l)),
                (t = rn(n).hoistableScripts),
                (a = t.get(l)),
                a ||
                  ((a = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  t.set(l, a)),
                a)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(d(444, e));
      }
    }
    function Kn(e) {
      return 'href="' + al(e) + '"';
    }
    function Zu(e) {
      return 'link[rel="stylesheet"][' + e + "]";
    }
    function dv(e) {
      return F({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function W1(e, t, l, a) {
      if ((t = e.querySelector('link[rel="preload"][as="style"][' + t + "]"))) {
        if (t[ic] !== !0) {
          a.loading = 1;
          return;
        }
      } else
        ((t = e.createElement("link")),
          (t[ic] = !0),
          (t.onload = t.onerror = zs.bind(null, t)),
          Ct(t, "link", l),
          yt(t),
          e.head.appendChild(t));
      ((a.preload = t),
        t.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (a.loading |= 2);
        }));
    }
    function Jn(e) {
      return '[src="' + al(e) + '"]';
    }
    function wu(e) {
      return "script[async]" + e;
    }
    function vv(e, t, l) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case "style":
            var a = e.querySelector('style[data-href~="' + al(l.href) + '"]');
            if (a) return ((t.instance = a), yt(a), a);
            var n = F({}, l, {
              "data-href": l.href,
              "data-precedence": l.precedence,
              href: null,
              precedence: null,
            });
            return (
              (a = (e.ownerDocument || e).createElement("style")),
              yt(a),
              Ct(a, "style", n),
              Ei(a, l.precedence, e),
              (t.instance = a)
            );
          case "stylesheet":
            n = Kn(l.href);
            var u = e.querySelector(Zu(n));
            if (u) return ((t.state.loading |= 4), (t.instance = u), yt(u), u);
            ((a = dv(l)),
              (n = sl.get(n)) && or(a, n),
              (u = (e.ownerDocument || e).createElement("link")),
              yt(u));
            var i = u;
            return (
              (i._p = new Promise(function (f, o) {
                ((i.onload = f), (i.onerror = o));
              })),
              Ct(u, "link", a),
              (t.state.loading |= 4),
              Ei(u, l.precedence, e),
              (t.instance = u)
            );
          case "script":
            return (
              (u = Jn(l.src)),
              (n = e.querySelector(wu(u)))
                ? ((t.instance = n), yt(n), n)
                : ((a = l),
                  (n = sl.get(u)) && ((a = F({}, l)), rr(a, n)),
                  (e = e.ownerDocument || e),
                  (n = e.createElement("script")),
                  yt(n),
                  Ct(n, "link", a),
                  e.head.appendChild(n),
                  (t.instance = n))
            );
          case "void":
            return null;
          default:
            throw Error(d(443, t.type));
        }
      else
        t.type === "stylesheet" &&
          (t.state.loading & 4) === 0 &&
          ((a = t.instance), (t.state.loading |= 4), Ei(a, l.precedence, e));
      return t.instance;
    }
    function Ei(e, t, l) {
      for (
        var a = l.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          n = a.length ? a[a.length - 1] : null,
          u = n,
          i = 0;
        i < a.length;
        i++
      ) {
        var f = a[i];
        if (f.dataset.precedence === t) u = f;
        else if (u !== n) break;
      }
      u
        ? u.parentNode.insertBefore(e, u.nextSibling)
        : ((t = l.nodeType === 9 ? l.head : l),
          t.insertBefore(e, t.firstChild));
    }
    function or(e, t) {
      (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title));
    }
    function rr(e, t) {
      (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity));
    }
    var Si = null;
    function hv(e, t, l) {
      if (Si === null) {
        var a = new Map(),
          n = (Si = new Map());
        n.set(l, a);
      } else ((n = Si), (a = n.get(l)), a || ((a = new Map()), n.set(l, a)));
      if (a.has(e)) return a;
      for (
        a.set(e, null), l = l.getElementsByTagName(e), n = 0;
        n < l.length;
        n++
      ) {
        var u = l[n];
        if (
          !(
            u[cu] ||
            u[Tt] ||
            (e === "link" && u.getAttribute("rel") === "stylesheet")
          ) &&
          u.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var i = u.getAttribute(t) || "";
          i = e + i;
          var f = a.get(i);
          f ? f.push(u) : a.set(i, [u]);
        }
      }
      return a;
    }
    function sr(e, t, l) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          l,
          t === "title" ? e.querySelector("head > title") : null,
        ));
    }
    function I1(e, t, l) {
      if (l === 1 || t.itemProp != null) return !1;
      switch (e) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof t.precedence != "string" ||
            typeof t.href != "string" ||
            t.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof t.rel != "string" ||
            typeof t.href != "string" ||
            t.href === "" ||
            t.onLoad ||
            t.onError
          )
            break;
          return t.rel === "stylesheet"
            ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
            : !0;
        case "script":
          if (
            t.async &&
            typeof t.async != "function" &&
            typeof t.async != "symbol" &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function yv(e, t) {
      return (
        e === "img" &&
        t.src != null &&
        t.src !== "" &&
        t.onLoad == null &&
        t.loading !== "lazy"
      );
    }
    function gv(e) {
      return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
    }
    function Ev(e) {
      return (
        (e.width || 100) *
        (e.height || 100) *
        (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
        0.25
      );
    }
    function Sv(e, t) {
      typeof t.decode == "function" &&
        (e.imgCount++,
        t.complete || ((e.imgBytes += Ev(t)), e.suspenseyImages.push(t)),
        (e = tg.bind(e)),
        t.decode().then(e, e));
    }
    function P1(e, t, l, a) {
      if (
        l.type === "stylesheet" &&
        (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
        (l.state.loading & 4) === 0
      ) {
        if (l.instance === null) {
          var n = Kn(a.href),
            u = t.querySelector(Zu(n));
          if (u) {
            ((t = u._p),
              t !== null &&
                typeof t == "object" &&
                typeof t.then == "function" &&
                (e.count++, (e = Ku.bind(e)), t.then(e, e)),
              (l.state.loading |= 4),
              (l.instance = u),
              yt(u));
            return;
          }
          ((u = t.ownerDocument || t),
            (a = dv(a)),
            (n = sl.get(n)) && or(a, n),
            (u = u.createElement("link")),
            yt(u));
          var i = u;
          ((i._p = new Promise(function (f, o) {
            ((i.onload = f), (i.onerror = o));
          })),
            Ct(u, "link", a),
            (l.instance = u));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(l, t),
          (t = l.state.preload) &&
            (l.state.loading & 3) === 0 &&
            (e.count++,
            (l = Ku.bind(e)),
            t.addEventListener("load", l),
            t.addEventListener("error", l)));
      }
    }
    var bi = 0;
    function eg(e, t) {
      return (
        e.stylesheets && e.count === 0 && Ti(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (l) {
              var a = setTimeout(function () {
                if ((e.stylesheets && Ti(e, e.stylesheets), e.unsuspend)) {
                  var u = e.unsuspend;
                  ((e.unsuspend = null), u());
                }
              }, 6e4 + t);
              0 < e.imgBytes && bi === 0 && (bi = 62500 * E1());
              var n = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && Ti(e, e.stylesheets), e.unsuspend))
                  ) {
                    var u = e.unsuspend;
                    ((e.unsuspend = null), u());
                  }
                },
                (e.imgBytes > bi ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = l),
                function () {
                  ((e.unsuspend = null), clearTimeout(a), clearTimeout(n));
                }
              );
            }
          : null
      );
    }
    function bv(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) Ti(e, e.stylesheets);
        else if (e.unsuspend) {
          var t = e.unsuspend;
          ((e.unsuspend = null), t());
        }
      }
    }
    function Ku() {
      (this.count--, bv(this));
    }
    function tg() {
      (this.imgCount--, bv(this));
    }
    var pi = null;
    function Ti(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (pi = new Map()),
          t.forEach(lg, e),
          (pi = null),
          Ku.call(e)));
    }
    function lg(e, t) {
      if (!(t.state.loading & 4)) {
        var l = pi.get(e);
        if (l) var a = l.get(null);
        else {
          ((l = new Map()), pi.set(e, l));
          for (
            var n = e.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              u = 0;
            u < n.length;
            u++
          ) {
            var i = n[u];
            (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
              (l.set(i.dataset.precedence, i), (a = i));
          }
          a && l.set(null, a);
        }
        ((n = t.instance),
          (i = n.getAttribute("data-precedence")),
          (u = l.get(i) || a),
          u === a && l.set(null, n),
          l.set(i, n),
          this.count++,
          (a = Ku.bind(this)),
          n.addEventListener("load", a),
          n.addEventListener("error", a),
          u
            ? u.parentNode.insertBefore(n, u.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(n, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var kn = {
      $$typeof: M,
      Provider: null,
      Consumer: null,
      _currentValue: st,
      _currentValue2: st,
      _threadCount: 0,
    };
    function ag(e, t, l, a, n, u, i, f, o) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = Xi(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = Xi(0)),
        (this.hiddenUpdates = Xi(null)),
        (this.identifierPrefix = a),
        (this.onUncaughtError = n),
        (this.onCaughtError = u),
        (this.onRecoverableError = i),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = o),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function pv(e, t, l, a, n, u, i, f, o, E, p, _) {
      return (
        (e = new ag(e, t, l, i, o, E, p, _, f)),
        (t = 1),
        u === !0 && (t |= 24),
        (u = xt(3, null, null, t)),
        (e.current = u),
        (u.stateNode = e),
        (t = _f()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (u.memoizedState = { element: a, isDehydrated: l, cache: t }),
        Of(u),
        e
      );
    }
    function Tv(e) {
      return e ? ((e = bn), e) : bn;
    }
    function Nv(e, t, l, a, n, u) {
      ((n = Tv(n)),
        a.context === null ? (a.context = n) : (a.pendingContext = n),
        (a = da(t)),
        (a.payload = { element: l }),
        (u = u === void 0 ? null : u),
        u !== null && (a.callback = u),
        (l = va(e, a, t)),
        l !== null && (Qt(l, e, t), Nu(l, e, t)));
    }
    function zv(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var l = e.retryLane;
        e.retryLane = l !== 0 && l < t ? l : t;
      }
    }
    function mr(e, t) {
      (zv(e, t), (e = e.alternate) && zv(e, t));
    }
    function _v(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = xa(e, 67108864);
        (t !== null && Qt(t, e, 67108864), mr(e, 67108864));
      }
    }
    function Av(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Pt();
        t = Zi(t);
        var l = xa(e, t);
        (l !== null && Qt(l, e, t), mr(e, t));
      }
    }
    var Fn = !0;
    function ng(e, t, l, a) {
      var n = Y.T;
      Y.T = null;
      var u = I.p;
      try {
        ((I.p = 2), dr(e, t, l, a));
      } finally {
        ((I.p = u), (Y.T = n));
      }
    }
    function ug(e, t, l, a) {
      var n = Y.T;
      Y.T = null;
      var u = I.p;
      try {
        ((I.p = 8), dr(e, t, l, a));
      } finally {
        ((I.p = u), (Y.T = n));
      }
    }
    function dr(e, t, l, a) {
      if (Fn) {
        var n = vr(a);
        if (n === null) (ko(e, t, a, Ni, l), Dv(e, a));
        else if (ig(n, e, t, l, a)) a.stopPropagation();
        else if ((Dv(e, a), t & 4 && -1 < cg.indexOf(e))) {
          for (; n !== null; ) {
            var u = on(n);
            if (u !== null)
              switch (u.tag) {
                case 3:
                  if (
                    ((u = u.stateNode), u.current.memoizedState.isDehydrated)
                  ) {
                    var i = Ha(u.pendingLanes);
                    if (i !== 0) {
                      var f = u;
                      for (f.pendingLanes |= 2, f.entangledLanes |= 2; i; ) {
                        var o = 1 << (31 - lt(i));
                        ((f.entanglements[1] |= o), (i &= ~o));
                      }
                      (xl(u), (Oe & 6) === 0 && ((fi = ut() + 500), ju(0)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((f = xa(u, 2)), f !== null && Qt(f, u, 2), si(), mr(u, 2));
              }
            if (((u = vr(a)), u === null && ko(e, t, a, Ni, l), u === n)) break;
            n = u;
          }
          n !== null && a.stopPropagation();
        } else ko(e, t, a, null, l);
      }
    }
    function vr(e) {
      return ((e = Wi(e)), hr(e));
    }
    var Ni = null;
    function hr(e) {
      if (((Ni = null), (e = qa(e)), e !== null)) {
        var t = he(e);
        if (t === null) e = null;
        else {
          var l = t.tag;
          if (l === 13) {
            if (((e = ie(t)), e !== null)) return e;
            e = null;
          } else if (l === 31) {
            if (((e = _e(t)), e !== null)) return e;
            e = null;
          } else if (l === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((Ni = e), null);
    }
    function Cv(e) {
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
          switch (cn()) {
            case r:
              return 2;
            case q:
              return 8;
            case ne:
            case De:
              return 32;
            case ll:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var yr = !1,
      Aa = null,
      Ca = null,
      Da = null,
      Ju = new Map(),
      ku = new Map(),
      Oa = [],
      cg =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function Dv(e, t) {
      switch (e) {
        case "focusin":
        case "focusout":
          Aa = null;
          break;
        case "dragenter":
        case "dragleave":
          Ca = null;
          break;
        case "mouseover":
        case "mouseout":
          Da = null;
          break;
        case "pointerover":
        case "pointerout":
          Ju.delete(t.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          ku.delete(t.pointerId);
      }
    }
    function Fu(e, t, l, a, n, u) {
      return e === null || e.nativeEvent !== u
        ? ((e = {
            blockedOn: t,
            domEventName: l,
            eventSystemFlags: a,
            nativeEvent: u,
            targetContainers: [n],
          }),
          t !== null && ((t = on(t)), t !== null && _v(t)),
          e)
        : ((e.eventSystemFlags |= a),
          (t = e.targetContainers),
          n !== null && t.indexOf(n) === -1 && t.push(n),
          e);
    }
    function ig(e, t, l, a, n) {
      switch (t) {
        case "focusin":
          return ((Aa = Fu(Aa, e, t, l, a, n)), !0);
        case "dragenter":
          return ((Ca = Fu(Ca, e, t, l, a, n)), !0);
        case "mouseover":
          return ((Da = Fu(Da, e, t, l, a, n)), !0);
        case "pointerover":
          var u = n.pointerId;
          return (Ju.set(u, Fu(Ju.get(u) || null, e, t, l, a, n)), !0);
        case "gotpointercapture":
          return (
            (u = n.pointerId),
            ku.set(u, Fu(ku.get(u) || null, e, t, l, a, n)),
            !0
          );
      }
      return !1;
    }
    function Ov(e) {
      var t = qa(e.target);
      if (t !== null) {
        var l = he(t);
        if (l !== null) {
          if (((t = l.tag), t === 13)) {
            if (((t = ie(l)), t !== null)) {
              ((e.blockedOn = t),
                ps(e.priority, function () {
                  Av(l);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = _e(l)), t !== null)) {
              ((e.blockedOn = t),
                ps(e.priority, function () {
                  Av(l);
                }));
              return;
            }
          } else if (
            t === 3 &&
            l.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function zi(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length; ) {
        var l = vr(e.nativeEvent);
        if (l === null) {
          l = e.nativeEvent;
          var a = new l.constructor(l.type, l);
          (($i = a), l.target.dispatchEvent(a), ($i = null));
        } else return ((t = on(l)), t !== null && _v(t), (e.blockedOn = l), !1);
        t.shift();
      }
      return !0;
    }
    function Mv(e, t, l) {
      zi(e) && l.delete(t);
    }
    function fg() {
      ((yr = !1),
        Aa !== null && zi(Aa) && (Aa = null),
        Ca !== null && zi(Ca) && (Ca = null),
        Da !== null && zi(Da) && (Da = null),
        Ju.forEach(Mv),
        ku.forEach(Mv));
    }
    function _i(e, t) {
      e.blockedOn === t &&
        ((e.blockedOn = null),
        yr ||
          ((yr = !0),
          y.unstable_scheduleCallback(y.unstable_NormalPriority, fg)));
    }
    var Ai = null;
    function Rv(e) {
      Ai !== e &&
        ((Ai = e),
        y.unstable_scheduleCallback(y.unstable_NormalPriority, function () {
          Ai === e && (Ai = null);
          for (var t = 0; t < e.length; t += 3) {
            var l = e[t],
              a = e[t + 1],
              n = e[t + 2];
            if (typeof a != "function") {
              if (hr(a || l) === null) continue;
              break;
            }
            var u = on(l);
            u !== null &&
              (e.splice(t, 3),
              (t -= 3),
              $f(
                u,
                { pending: !0, data: n, method: l.method, action: a },
                a,
                n,
              ));
          }
        }));
    }
    function $n(e) {
      function t(o) {
        return _i(o, e);
      }
      (Aa !== null && _i(Aa, e),
        Ca !== null && _i(Ca, e),
        Da !== null && _i(Da, e),
        Ju.forEach(t),
        ku.forEach(t));
      for (var l = 0; l < Oa.length; l++) {
        var a = Oa[l];
        a.blockedOn === e && (a.blockedOn = null);
      }
      for (; 0 < Oa.length && ((l = Oa[0]), l.blockedOn === null); )
        (Ov(l), l.blockedOn === null && Oa.shift());
      if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
        for (a = 0; a < l.length; a += 3) {
          var n = l[a],
            u = l[a + 1],
            i = n[Gt] || null;
          if (typeof u == "function") i || Rv(l);
          else if (i) {
            var f = null;
            if (u && u.hasAttribute("formAction")) {
              if (((n = u), (i = u[Gt] || null))) f = i.formAction;
              else if (hr(n) !== null) continue;
            } else f = i.action;
            (typeof f == "function"
              ? (l[a + 1] = f)
              : (l.splice(a, 3), (a -= 3)),
              Rv(l));
          }
        }
    }
    function Uv() {
      function e(u) {
        u.canIntercept &&
          u.info === "react-transition" &&
          u.intercept({
            handler: function () {
              return new Promise(function (i) {
                return (n = i);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function t() {
        (n !== null && (n(), (n = null)), a || setTimeout(l, 20));
      }
      function l() {
        if (!a && !navigation.transition) {
          var u = navigation.currentEntry;
          u &&
            u.url != null &&
            navigation.navigate(u.url, {
              state: u.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var a = !1,
          n = null;
        return (
          navigation.addEventListener("navigate", e),
          navigation.addEventListener("navigatesuccess", t),
          navigation.addEventListener("navigateerror", t),
          setTimeout(l, 100),
          function () {
            ((a = !0),
              navigation.removeEventListener("navigate", e),
              navigation.removeEventListener("navigatesuccess", t),
              navigation.removeEventListener("navigateerror", t),
              n !== null && (n(), (n = null)));
          }
        );
      }
    }
    function gr(e) {
      this._internalRoot = e;
    }
    ((Ci.prototype.render = gr.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(d(409));
        var l = t.current,
          a = Pt();
        Nv(l, a, e, t, null, null);
      }),
      (Ci.prototype.unmount = gr.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (Nv(e.current, 2, null, e, null, null), si(), (t[fn] = null));
          }
        }));
    function Ci(e) {
      this._internalRoot = e;
    }
    Ci.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = bs();
        e = { blockedOn: null, target: e, priority: t };
        for (var l = 0; l < Oa.length && t !== 0 && t < Oa[l].priority; l++);
        (Oa.splice(l, 0, e), l === 0 && Ov(e));
      }
    };
    var Hv = N.version;
    if (Hv !== "19.3.1") throw Error(d(527, Hv, "19.3.1"));
    I.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == "function"
          ? Error(d(188))
          : ((e = Object.keys(e).join(",")), Error(d(268, e)));
      return (
        (e = Te(t)),
        (e = e !== null ? x(e) : null),
        (e = e === null ? null : e.stateNode),
        e
      );
    };
    var og = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: Y,
      reconcilerVersion: "19.3.1",
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
      var Di = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Di.isDisabled && Di.supportsFiber)
        try {
          ((O = Di.inject(og)), ($ = Di));
        } catch {}
    }
    return (
      (lu.createRoot = function (e, t) {
        if (!te(e)) throw Error(d(299));
        var l = !1,
          a = "",
          n = Td,
          u = Nd,
          i = zd;
        return (
          t != null &&
            (t.unstable_strictMode === !0 && (l = !0),
            t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
            t.onUncaughtError !== void 0 && (n = t.onUncaughtError),
            t.onCaughtError !== void 0 && (u = t.onCaughtError),
            t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
          (t = pv(e, 1, !1, null, null, l, a, null, n, u, i, Uv)),
          (e[fn] = t.current),
          Jo(e),
          new gr(t)
        );
      }),
      (lu.hydrateRoot = function (e, t, l) {
        if (!te(e)) throw Error(d(299));
        var a = !1,
          n = "",
          u = Td,
          i = Nd,
          f = zd,
          o = null;
        return (
          l != null &&
            (l.unstable_strictMode === !0 && (a = !0),
            l.identifierPrefix !== void 0 && (n = l.identifierPrefix),
            l.onUncaughtError !== void 0 && (u = l.onUncaughtError),
            l.onCaughtError !== void 0 && (i = l.onCaughtError),
            l.onRecoverableError !== void 0 && (f = l.onRecoverableError),
            l.formState !== void 0 && (o = l.formState)),
          (t = pv(e, 1, !0, t, l ?? null, a, n, o, u, i, f, Uv)),
          (t.context = Tv(null)),
          (l = t.current),
          (a = Pt()),
          (a = Zi(a)),
          (n = da(a)),
          (n.callback = null),
          va(l, n, a),
          (l = a),
          (t.current.lanes = l),
          uu(t, l),
          xl(t),
          (e[fn] = t.current),
          Jo(e),
          new Ci(t)
        );
      }),
      (lu.version = "19.3.1"),
      lu
    );
  }
  var ss;
  function Eh() {
    if (ss) return xi.exports;
    ss = 1;
    function y() {
      if (
        !(
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
          typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
        )
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y);
        } catch (N) {
          console.error(N);
        }
    }
    return (y(), (xi.exports = gh()), xi.exports);
  }
  var Sh = Eh();
  const bh = [
      "Pedras sobre a toalha verde",
      "Guilherme Pinheiro",
      "Luz natural na sala de massagem",
      "Maca e poltronas junto à janela",
      "Sala de atendimento",
      "Quadros sobre a maca",
      "Entrada do espaço",
      "Detalhe da sala",
    ],
    Nl = ["Massagem relaxante", "Drenagem linfática"],
    ms = [
      "Movimentos lentos e contínuos para relaxar o corpo e aliviar a tensão muscular do dia a dia.",
      "Toques leves e ritmados que ajudam a movimentar a linfa e podem aliviar alguns tipos de inchaço.",
    ],
    Qi = "https://www.instagram.com/guilhermepinheiroespaco/",
    jl = (y) =>
      c.createElement("img", { src: "image/" + y + ".jpg", alt: bh[y] });
  function tc() {
    return c.createElement(
      "a",
      { className: "logo", href: "#inicio" },
      c.createElement(
        "svg",
        {
          width: "49",
          height: "48",
          viewBox: "0 0 50 48",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.35",
        },
        c.createElement("path", {
          d: "M3 30Q18 25 31 31T48 30M6 35Q17 31 29 36T45 35M13 40Q21 39 31 42M14 27a11 11 0 0 1 22 0",
        }),
        Array.from({ length: 11 }, (y, N) =>
          c.createElement("path", {
            key: N,
            d: "M25 5V12",
            transform: "rotate(" + (N * 16 - 80) + " 25 27)",
          }),
        ),
      ),
      c.createElement(
        "span",
        null,
        "Guilherme Pinheiro",
        c.createElement("small", null, "Espaço de Bem-Estar"),
      ),
    );
  }
  const au = (y) =>
    Fe(y).toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  function Vl(y, N) {
    try {
      return JSON.parse(localStorage.getItem("gp9-" + y) || "null") ?? N;
    } catch {
      return N;
    }
  }
  function ds() {
    const y = Vl("agenda", null);
    return Array.isArray(y)
      ? y
          .map((N) => ({ ...N, day: et(N.day) }))
          .filter((N) => Number.isFinite(N.day))
      : [
          {
            day: 0,
            time: "16:30",
            name: "Lucas T.",
            service: 0,
            price: 198,
            status: "Cancelado",
          },
          {
            day: -2,
            time: "14:00",
            name: "Rita B.",
            service: 0,
            price: 198,
            status: "Realizado",
          },
          {
            day: -3,
            time: "18:00",
            name: "Lia C.",
            service: 1,
            price: 198,
            status: "Realizado",
            paid: se(-3),
            method: "Débito",
          },
          {
            day: -5,
            time: "10:30",
            name: "cliente",
            service: 0,
            price: 198,
            status: "Realizado",
            paid: se(-5),
            method: "Pix",
          },
          {
            day: Fe(0).getDay() ? 0 : -1,
            time: "09:00",
            name: "Ana M.",
            service: 1,
            status: "Realizado",
            paid: se(0),
            method: "Pix",
            price: 198,
          },
          {
            day: Fe(0).getDay() ? 0 : -1,
            time: "14:00",
            name: "Paula R.",
            service: 0,
            price: 198,
          },
          {
            day: Fe(0).getDay() ? 0 : -1,
            time: "18:00",
            name: "Pedro F.",
            service: 1,
            price: 198,
          },
          {
            day: Fe(1).getDay() ? 1 : 2,
            time: "10:30",
            name: "Marina S.",
            service: 0,
            price: 198,
          },
        ];
  }
  const un = () => location.hash.slice(1) || "inicio",
    ml = (y) => {
      location.hash = y;
    },
    vs = (y, N) => y.day === N.day && y.time === N.time;
  function lc(y) {
    (y.preventDefault(),
      document
        .querySelector(y.currentTarget.hash)
        ?.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        }));
  }
  function ph() {
    const [y, N] = K.useState(0),
      G = Array.from({ length: 60 }, (v, O) => y + 1 + O),
      d = [...new Set(G.map((v) => se(v).slice(0, 7)))];
    K.useEffect(() => {
      const v = () => N(et(new Date().toLocaleDateString("sv-SE"))),
        O = setInterval(v, 15e3);
      return (
        window.addEventListener("focus", v),
        () => {
          (clearInterval(O), window.removeEventListener("focus", v));
        }
      );
    }, []);
    const [te, he] = K.useState(un),
      [ie, _e] = K.useState(
        () =>
          Vl("dark", null) ??
          matchMedia("(prefers-color-scheme: dark)").matches,
      ),
      [ue, Te] = K.useState(3),
      [x, T] = K.useState(Vl("dark", null) === null);
    function R(v) {
      (_e(v), T(!1), tl("dark", v));
    }
    K.useEffect(() => {
      if (!x) return;
      const v = matchMedia("(prefers-color-scheme: dark)"),
        O = () => _e(v.matches);
      return (
        O(),
        v.addEventListener("change", O),
        () => v.removeEventListener("change", O)
      );
    }, [x]);
    const [fe, V] = K.useState(() => Vl("waiting", []));
    function k(v) {
      (V(v), tl("waiting", v));
    }
    const [B, tt] = K.useState(""),
      [Ae, pt] = K.useState(0),
      ee = K.useRef(0),
      Me = [3, 2, 0, 4, 6, 5, 7];
    function X(v) {
      Te(Me[(Me.indexOf(ue) + v + 7) % 7]);
    }
    const F = K.useRef(null),
      [Z, Ke] = K.useState(""),
      [$e, We] = K.useState(!1),
      [Re, ht] = K.useState(!1),
      [C, M] = K.useState(""),
      [D, j] = K.useState(""),
      [H, Ee] = K.useState(ds),
      [P, rt] = K.useState(G[0]),
      [Qe, Dt] = K.useState(""),
      [m, A] = K.useState(0),
      [Q, w] = K.useState(null),
      [de, me] = K.useState(null),
      [le, Y] = K.useState(Iu);
    function I(v) {
      return v &&
        (v.dim ||
          v.pressure ||
          v.quiet ||
          v.check ||
          v.avoid.trim() ||
          v.note.trim())
        ? c.createElement(
            "details",
            { className: "notes" },
            c.createElement("summary", null, "Preferências da sessão"),
            v.dim && c.createElement("p", null, "Luz baixa"),
            v.pressure &&
              c.createElement("p", null, "Pressão ", v.pressure.toLowerCase()),
            v.quiet &&
              c.createElement(
                "p",
                null,
                "Prefiro silêncio durante a massagem.",
              ),
            v.check &&
              c.createElement(
                "p",
                null,
                "Por favor, pergunte antes de tocar em cada região.",
              ),
            v.avoid.trim() &&
              c.createElement(
                "p",
                null,
                c.createElement("b", null, "Evitar toque em"),
                " ",
                v.avoid,
              ),
            v.note.trim() && c.createElement("p", null, v.note),
          )
        : null;
    }
    const [st, Xt] = K.useState(!1),
      Xe = te === "agenda-gp",
      Je = te === "agendar",
      Ze = te === "horarios",
      Ne = !Je && !Ze && !Xe && te !== "entrar",
      [Se, Mt] = K.useState(() => Vl("settings", ts)),
      mt = Se.hours,
      nt = (v, O) => !G.includes(v) || !eu(H, Se, v, O),
      dl = G.find((v) => mt.some((O) => !nt(v, O))),
      Rt = dl && mt.find((v) => !nt(dl, v)),
      Ll = H.filter(
        (v) => v.name === Z && !v.manual && v.status === "Realizado",
      ).sort((v, O) => O.day - v.day),
      Zt = (v) => Pn(Se, v) && wt(v) && mt.every((O) => nt(v, O));
    function wt(v) {
      return mt.some((O) => eu([], Se, v, O));
    }
    function zl(v) {
      return (
        v.find((O) => mt.some(($) => !nt(O, $))) ?? v.find(wt) ?? v[0] ?? G[0]
      );
    }
    K.useEffect(() => {
      (!G.includes(P) || (Je && !wt(P) && G.some(wt))) && vl(zl(G));
    }, [y, Je, Se]);
    const Ut = H.filter(
      (v) =>
        Z &&
        !v.manual &&
        v.name === Z &&
        v.service >= 0 &&
        !v.status &&
        v.day >= y,
    ).sort((v, O) => v.day - O.day || v.time.localeCompare(O.time));
    function tl(v, O) {
      try {
        localStorage.setItem("gp9-" + v, JSON.stringify(O));
      } catch {
        Xt(!0);
      }
    }
    function _l(v) {
      (Ee(v),
        tl(
          "agenda",
          v.map(({ prefs: O, ...$ }) => ({ ...$, day: se($.day) })),
        ));
    }
    K.useEffect(() => {
      Vl("agenda", null) === null && _l(H);
    }, []);
    function vl(v) {
      (rt(v), Dt(""), M(""));
    }
    function Kt(v = 0, O = null) {
      (w(O),
        Y(O?.prefs ?? Iu),
        A(v),
        vl(O && G.includes(O.day) && wt(O.day) ? O.day : zl(G)),
        ml("agendar"));
    }
    (K.useEffect(() => {
      function v() {
        (F.current?.close(),
          he(un()),
          M(""),
          ht(!1),
          me(null),
          un() !== "agenda-gp" && We(!1),
          un() !== "horarios" && j(""),
          un() !== "agendar" && un() !== "entrar" && (w(null), Y(Iu), Dt("")));
      }
      function O(je) {
        (je.ctrlKey || je.metaKey) &&
          je.key.toLowerCase() === "g" &&
          (je.preventDefault(), ml("agenda-gp"));
      }
      function $(je) {
        (je.key === "gp9-settings" && Mt(Vl("settings", ts)),
          je.key === "gp9-agenda" && Ee(ds()));
      }
      return (
        window.addEventListener("hashchange", v),
        window.addEventListener("keydown", O),
        window.addEventListener("storage", $),
        () => {
          (window.removeEventListener("hashchange", v),
            window.removeEventListener("keydown", O),
            window.removeEventListener("storage", $));
        }
      );
    }, []),
      K.useEffect(() => {
        document.documentElement.dataset.theme = ie ? "dark" : "light";
      }, [ie]),
      K.useEffect(() => {
        if (Je && Z && Qe) {
          document.getElementById("revisao")?.scrollIntoView({ block: "end" });
          return;
        }
        const v = document.getElementById(te);
        v ? v.scrollIntoView({ behavior: "smooth" }) : window.scrollTo(0, 0);
      }, [te, $e, Z]));
    function na(v) {
      v.preventDefault();
      const O = new FormData(v.currentTarget),
        $ = String(O.get("alias")).trim().toLowerCase(),
        je = O.get("pin");
      if (Xe) {
        if ($ !== "gui" || je !== "8726")
          return M("Confira o usuário e o código.");
        (Ke(""), We(!0), vl(G[0]));
        return;
      }
      if (je !== "1234") return M("Use o código de teste 1234.");
      const lt = Vl("accounts", ["cliente"]);
      if (Re) {
        if (!/^[a-z][a-z0-9_]{2,19}$/.test($) || $ === "gui")
          return M(
            "Use outro apelido, com 3 a 20 letras sem acento ou números, começando por letra.",
          );
        if (lt.includes($)) return M("Apelido já cadastrado. Entre na conta.");
        tl("accounts", [...lt, $]);
      } else if (!lt.includes($))
        return M("Apelido não encontrado. Use cliente ou crie uma conta.");
      if ((Ke($), Qe === "espera")) {
        (Dt(""), ml("agendar"));
        return;
      }
      ml(te === "entrar" && Qe ? "agendar" : "horarios");
    }
    function Ua() {
      if (!Z) {
        ml("entrar");
        return;
      }
      if (P <= et(new Date().toLocaleDateString("sv-SE")) || !Qe || nt(P, Qe))
        return M("Esse horário não está mais livre. Escolha outro.");
      if (Q && !H.some((v) => vs(v, Q) && v.name === Z && !v.status))
        return M("A reserva original mudou. Confira Meus horários.");
      (k(fe.filter((v) => v.user !== Z || v.day !== se(P))),
        _l([
          ...H.filter((v) => v.status || !Q || !vs(v, Q)),
          {
            day: P,
            time: Qe,
            name: Z,
            service: m,
            prefs: le,
            price: Se.prices[m],
          },
        ]),
        j(Q ? "Horário alterado." : "Horário marcado."),
        ml("horarios"));
    }
    const hl = c.createElement(
        "section",
        { className: "login" },
        Xe
          ? c.createElement(
              "div",
              { className: "welcome" },
              c.createElement(tc, null),
              c.createElement(
                "p",
                null,
                "Gui, entre um atendimento e outro, reserve uma pausa pra você também.",
              ),
            )
          : c.createElement("div", null, jl(3)),
        c.createElement(
          "form",
          { onSubmit: na, autoComplete: "off" },
          c.createElement("small", null, "Ambiente de demonstração"),
          c.createElement(
            "h1",
            null,
            Xe
              ? "Agenda do Gui"
              : Re
                ? "Criar conta"
                : Ze
                  ? "Meus horários"
                  : "Entrar",
          ),
          !Xe &&
            c.createElement(
              "p",
              null,
              Re
                ? "Escolha um apelido fictício."
                : "Para testar, use o apelido cliente.",
              " ",
              "Código de teste ",
              c.createElement("b", null, "1234"),
              ".",
            ),
          c.createElement(
            "label",
            null,
            Xe ? "Usuário" : "Apelido",
            c.createElement("input", {
              required: !0,
              name: "alias",
              autoCapitalize: "none",
              maxLength: 20,
            }),
          ),
          c.createElement(
            "label",
            null,
            "Código",
            c.createElement("input", {
              required: !0,
              name: "pin",
              type: "password",
              inputMode: "numeric",
              maxLength: 4,
              autoComplete: "off",
            }),
          ),
          C && c.createElement("p", { role: "alert" }, C),
          c.createElement(
            "button",
            { className: "cta" },
            Re ? "Criar conta" : "Entrar",
            " ",
            c.createElement(an, null),
          ),
          !Xe &&
            c.createElement(
              "button",
              {
                className: "link",
                type: "button",
                onClick: () => {
                  (ht(!Re), M(""));
                },
              },
              Re ? "Já tenho conta" : "Criar conta",
            ),
        ),
      ),
      Al = d.indexOf(se(P).slice(0, 7)),
      yl = (v) => G.filter((O) => se(O).startsWith(d[v])),
      ut = new Date(Fe(P).getFullYear(), Fe(P).getMonth(), 1),
      cn = c.createElement(
        "div",
        { className: "cal" },
        c.createElement(
          "div",
          { className: "line" },
          c.createElement(
            "button",
            {
              "aria-label": "Mês anterior",
              disabled: Al <= 0,
              onClick: () => vl(zl(yl(Al - 1))),
            },
            c.createElement(Wu, null),
          ),
          c.createElement(
            "b",
            null,
            ut.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }),
          ),
          c.createElement(
            "button",
            {
              "aria-label": "Próximo mês",
              disabled: Al === d.length - 1,
              onClick: () => vl(zl(yl(Al + 1))),
            },
            c.createElement(Wn, null),
          ),
        ),
        c.createElement(
          "div",
          { className: "week" },
          "DSTQQSS"
            .split("")
            .map((v, O) => c.createElement("span", { key: O }, v)),
          Array.from({ length: ut.getDay() }, (v, O) =>
            c.createElement("span", { key: "x" + O }),
          ),
          Array.from(
            {
              length: new Date(
                ut.getFullYear(),
                ut.getMonth() + 1,
                0,
              ).getDate(),
            },
            (v, O) => {
              const $ = yl(Al).find((je) => Fe(je).getDate() === O + 1);
              return c.createElement(
                "button",
                {
                  key: "day" + O,
                  className: $ && Zt($) ? "full9" : "",
                  "aria-label": $
                    ? au($) + (Zt($) ? " · lista de espera" : "")
                    : String(O + 1),
                  disabled: !$ || (!Xe && (!Pn(Se, $) || !wt($))),
                  "aria-pressed": $ === P,
                  onClick: () => $ && vl($),
                },
                O + 1,
              );
            },
          ),
        ),
      );
    function r(v) {
      return de === v
        ? c.createElement(
            "div",
            { className: "actions" },
            c.createElement(
              "button",
              {
                onClick: () => {
                  (_l(
                    H.map((O) =>
                      O === v
                        ? { ...O, status: "Cancelado", prefs: void 0 }
                        : O,
                    ),
                  ),
                    me(null),
                    j("Agendamento cancelado."));
                },
              },
              "Confirmar cancelamento",
            ),
            c.createElement("button", { onClick: () => me(null) }, "Manter"),
          )
        : c.createElement(
            "button",
            { onClick: () => me(v) },
            c.createElement(Fr, null),
            "Cancelar",
          );
    }
    const q = c.createElement(
        "div",
        { className: "clock" },
        c.createElement("h3", null, au(P)),
        !wt(P) &&
          c.createElement(
            "p",
            null,
            "Sem atendimento neste dia. Escolha outra data ou avance para o próximo mês.",
          ),
        Zt(P) &&
          c.createElement(
            "div",
            { className: "wait9" },
            c.createElement(
              "p",
              null,
              "Dia lotado. A lista de espera não garante uma reserva.",
            ),
            Z
              ? fe.some((v) => v.user === Z && v.day === se(P))
                ? c.createElement(
                    "a",
                    { href: "#horarios" },
                    "Ver minha espera",
                  )
                : c.createElement(
                    "button",
                    {
                      className: "link",
                      onClick: () => {
                        (k([
                          ...fe,
                          { id: Date.now(), user: Z, day: se(P), service: m },
                        ]),
                          ml("horarios"));
                      },
                    },
                    "Entrar na lista de espera",
                  )
              : c.createElement(
                  "button",
                  {
                    className: "link",
                    onClick: () => {
                      (Dt("espera"), ml("entrar"));
                    },
                  },
                  "Entrar para aguardar vaga",
                ),
          ),
        c.createElement(
          c.Fragment,
          null,
          ["Manhã", "Tarde", "Noite"].map((v, O) =>
            c.createElement(
              "div",
              { key: v },
              c.createElement("p", null, v),
              c.createElement(
                "div",
                { className: "times" },
                mt
                  .filter(($) => ($ < "12:00" ? 0 : $ < "18:00" ? 1 : 2) === O)
                  .map(($) =>
                    c.createElement(
                      "button",
                      {
                        key: $,
                        disabled: !!nt(P, $),
                        "aria-pressed": Qe === $,
                        onClick: () => {
                          (Dt($), M(""));
                        },
                      },
                      $,
                    ),
                  ),
              ),
            ),
          ),
        ),
      ),
      ne = c.createElement(
        "aside",
        { id: "revisao" },
        c.createElement("h2", null, "Confira sua sessão"),
        c.createElement(
          "div",
          { className: "receipt" },
          c.createElement(
            "div",
            null,
            c.createElement("small", null, "Massagem"),
            c.createElement("b", null, Nl[m]),
          ),
          c.createElement(
            "div",
            null,
            c.createElement("small", null, "Data e horário"),
            c.createElement("b", null, au(P)),
            c.createElement(
              "p",
              null,
              Qe === "espera" ? "Lista de espera" : Qe || "Escolha um horário",
              " ",
              "· 60 min",
            ),
          ),
          c.createElement(
            "div",
            null,
            c.createElement("small", null, "Total"),
            c.createElement("b", null, aa(Se.prices[m])),
          ),
        ),
        I(le),
        C && c.createElement("p", { role: "alert" }, C),
        c.createElement(
          "div",
          { className: "end" },
          c.createElement(
            "p",
            null,
            "Simulação local. Nenhuma reserva real será feita.",
          ),
          c.createElement(
            "button",
            { disabled: !Qe || !!nt(P, Qe), className: "cta", onClick: Ua },
            Z
              ? Q
                ? "Confirmar alteração"
                : "Confirmar horário"
              : "Entrar para confirmar",
            c.createElement(an, null),
          ),
        ),
      ),
      De = (v) =>
        c.createElement(
          "div",
          { className: "title" },
          c.createElement(
            "div",
            null,
            c.createElement(
              "small",
              null,
              Xe ? "Guilherme Pinheiro" : Z ? "Olá, " + Z : "Massoterapia",
            ),
            c.createElement("h1", null, v),
          ),
          Ze
            ? c.createElement(
                "button",
                { className: "cta", onClick: () => Kt() },
                "Novo horário ",
                c.createElement(an, null),
              )
            : c.createElement(
                "a",
                { href: Xe ? "#inicio" : "#horarios" },
                Xe ? "Sair do painel" : "Meus horários",
                " ",
                c.createElement($u, null),
              ),
        ),
      ll = c.createElement(
        c.Fragment,
        null,
        c.createElement(
          "section",
          { className: "hero" },
          jl(3),
          c.createElement(
            "div",
            { className: "intro" },
            c.createElement("h1", null, "Uma hora só sua."),
            c.createElement(
              "p",
              null,
              "Massagem relaxante e drenagem linfática",
              c.createElement("br", null),
              "com Guilherme Pinheiro.",
            ),
            c.createElement(
              "div",
              { className: "heroActions" },
              c.createElement(
                "button",
                { className: "cta", onClick: () => Kt() },
                "Agendar horário",
              ),
              c.createElement("a", { href: "#espaco" }, "Conhecer o espaço"),
            ),
          ),
          c.createElement(
            "a",
            {
              className: "down",
              href: "#massagens",
              "aria-label": "Ver massagens",
            },
            c.createElement(kv, null),
          ),
        ),
        c.createElement(
          "section",
          { className: "services", id: "massagens" },
          c.createElement("h2", null, "Massagens"),
          c.createElement(
            "div",
            { className: "catalog" },
            Nl.map((v, O) =>
              c.createElement(
                "button",
                { key: v, onClick: () => Kt(O) },
                c.createElement("h3", null, v),
                c.createElement("p", null, ms[O]),
                c.createElement(
                  "span",
                  null,
                  "60 min · ",
                  aa(Se.prices[O]),
                  " ",
                  c.createElement($u, null),
                ),
              ),
            ),
          ),
        ),
        c.createElement(
          "section",
          { id: "sobre" },
          jl(1),
          c.createElement(
            "div",
            null,
            c.createElement("small", null, "Quem atende"),
            c.createElement("h2", null, "Prazer, sou o Guilherme."),
            c.createElement(
              "p",
              null,
              "Gosto de receber você com um chá e saber como está se sentindo. Assim, posso adaptar a massagem ao que você precisa naquele dia.",
            ),
            c.createElement(
              "p",
              null,
              "Se quiser conversar, estou aqui. Se preferir fechar os olhos e descansar em silêncio, fique à vontade.",
            ),
            c.createElement(
              "a",
              { className: "link", href: Qi },
              "Fale comigo no Instagram ",
              c.createElement($u, null),
            ),
          ),
        ),
        c.createElement(
          "section",
          { className: "experience9" },
          jl(0),
          c.createElement(
            "div",
            null,
            c.createElement("small", null, "Sua primeira visita"),
            c.createElement("h2", null, "Uma hora no seu ritmo."),
            c.createElement("h3", null, "01   Quando você chega"),
            c.createElement(
              "p",
              null,
              "A gente começa com um chá. É uma boa hora pra me contar onde sente mais tensão ou se há alguma região que prefere evitar.",
            ),
            c.createElement("h3", null, "02   Durante a massagem"),
            c.createElement(
              "p",
              null,
              "A música fica ao fundo. Se quiser mudar a pressão, pedir uma pausa ou só ficar em silêncio, pode me dizer a qualquer momento.",
            ),
            c.createElement("h3", null, "03   Na hora de ir"),
            c.createElement(
              "p",
              null,
              "Abra os olhos devagar e levante quando se sentir à vontade. Se ficou alguma dúvida sobre a sessão, a gente conversa antes de você sair.",
            ),
            c.createElement(
              "button",
              { className: "link", onClick: () => Kt() },
              "Escolher minha sessão ",
              c.createElement(an, null),
            ),
          ),
        ),
        c.createElement(
          "section",
          { className: "info8" },
          c.createElement("h2", null, "Dúvidas frequentes"),
          c.createElement(
            "details",
            null,
            c.createElement("summary", null, "Quanto tempo dura a sessão?"),
            c.createElement(
              "p",
              null,
              "Os dois atendimentos duram 60 minutos.",
            ),
          ),
          c.createElement(
            "details",
            null,
            c.createElement(
              "summary",
              null,
              "Posso escolher uma sessão em silêncio?",
            ),
            c.createElement(
              "p",
              null,
              "Sim. Marque essa preferência em Observações ao agendar.",
            ),
          ),
          c.createElement(
            "details",
            null,
            c.createElement("summary", null, "Como remarcar ou cancelar?"),
            c.createElement(
              "p",
              null,
              Se.policy ||
                "Entre em Meus horários e escolha Remarcar ou Cancelar na sessão desejada.",
            ),
          ),
          c.createElement(
            "details",
            null,
            c.createElement("summary", null, "Posso presentear alguém?"),
            c.createElement(
              "p",
              null,
              "Monte uma prévia e fale com o Gui pelo Instagram para combinar os detalhes.",
            ),
            c.createElement(
              "label",
              null,
              "Para quem? Use um apelido fictício",
              c.createElement("input", {
                maxLength: 30,
                value: B,
                onChange: (v) => tt(v.target.value),
              }),
            ),
            c.createElement(
              "select",
              {
                "aria-label": "Massagem do presente",
                value: Ae,
                onChange: (v) => pt(+v.target.value),
              },
              Nl.map((v, O) =>
                c.createElement("option", { key: O, value: O }, v),
              ),
            ),
            c.createElement(
              "div",
              { className: "gift9" },
              c.createElement(
                "small",
                null,
                "Guilherme Pinheiro · Vale-presente",
              ),
              c.createElement("h2", null, B || "Uma hora só sua"),
              Nl[Ae],
              " · 60 min",
              c.createElement(
                "p",
                null,
                "Prévia de demonstração · Sem valor comercial",
              ),
            ),
            c.createElement(
              "button",
              { className: "link", onClick: () => window.print() },
              "Imprimir ou salvar em PDF",
            ),
          ),
          c.createElement(
            "details",
            null,
            c.createElement("summary", null, "Como reconhecer a entrada?"),
            c.createElement(
              "div",
              { className: "facade9" },
              jl(6),
              c.createElement(
                "p",
                null,
                Se.address ||
                  "Procure a porta de vidro junto ao jardim. Confirme o endereço com o Gui antes de sair.",
              ),
            ),
          ),
          c.createElement(
            "div",
            { className: "checks" },
            c.createElement("a", { href: Qi }, "Instagram ↗"),
            Se.whatsapp &&
              c.createElement(
                "a",
                { href: "https://wa.me/" + Se.whatsapp },
                "WhatsApp ↗",
              ),
            Se.address &&
              c.createElement(
                "a",
                {
                  href:
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(Se.address),
                },
                "Como chegar ↗",
              ),
          ),
          c.createElement(
            "label",
            null,
            c.createElement("input", {
              type: "checkbox",
              checked: x,
              onChange: () => {
                x ? R(ie) : (T(!0), tl("dark", null));
              },
            }),
            " ",
            "Usar o tema do dispositivo",
          ),
        ),
        c.createElement(
          "section",
          { id: "espaco" },
          c.createElement("h2", null, "O espaço"),
          c.createElement(
            "div",
            { className: "gallery" },
            Me.map((v) =>
              c.createElement(
                "button",
                {
                  key: v,
                  onClick: () => {
                    (Te(v), F.current?.showModal());
                  },
                },
                jl(v),
              ),
            ),
          ),
        ),
        c.createElement(
          "dialog",
          {
            "aria-label": "Foto do espaço",
            ref: F,
            onKeyDown: (v) => {
              (v.key === "ArrowRight" && X(1), v.key === "ArrowLeft" && X(-1));
            },
            onTouchStart: (v) => (ee.current = v.touches[0].clientX),
            onTouchEnd: (v) => {
              const O = v.changedTouches[0].clientX - ee.current;
              Math.abs(O) > 40 && X(O < 0 ? 1 : -1);
            },
            onClick: (v) => {
              v.target === F.current && F.current.close();
            },
          },
          c.createElement(
            "button",
            { "aria-label": "Fechar foto", onClick: () => F.current?.close() },
            c.createElement(qi, null),
          ),
          jl(ue),
          c.createElement(
            "button",
            {
              className: "prev9",
              "aria-label": "Foto anterior",
              onClick: () => X(-1),
            },
            c.createElement(Wu, null),
          ),
          c.createElement(
            "button",
            {
              className: "next9",
              "aria-label": "Próxima foto",
              onClick: () => X(1),
            },
            c.createElement(Wn, null),
          ),
        ),
      ),
      Cl = K.useRef([]);
    return Xe && $e
      ? c.createElement(mh, {
          entries: H,
          waiting: fe,
          setWaiting: k,
          update: _l,
          config: Se,
          setConfig: Mt,
          services: Nl,
          read: Vl,
          save: tl,
          notes: I,
          dark: ie,
          theme: R,
          storageError: st,
          logo: c.createElement(tc, null),
        })
      : c.createElement(
          c.Fragment,
          null,
          c.createElement(
            "header",
            { className: Ne ? "front" : "" },
            c.createElement(tc, null),
            c.createElement(
              "nav",
              null,
              c.createElement("a", { href: "#massagens" }, "Massagens"),
              c.createElement("a", { href: "#espaco" }, "O espaço"),
              c.createElement(
                "a",
                { "aria-current": Je, className: "bookNav", href: "#agendar" },
                "Agendar",
              ),
              c.createElement(
                "a",
                { "aria-current": Ze, href: "#horarios" },
                "Meus horários ",
                Ut.length ? "(" + Ut.length + ")" : "",
              ),
            ),
            c.createElement(
              "div",
              { className: "actions" },
              c.createElement(
                "button",
                {
                  className: "mode",
                  "aria-label": ie ? "Tema claro" : "Tema escuro",
                  title: ie ? "Tema claro" : "Tema escuro",
                  onClick: () => R(!ie),
                },
                ie ? c.createElement(Jr, null) : c.createElement(jr, null),
              ),
              !Xe &&
                c.createElement(
                  "button",
                  {
                    className: "account",
                    "aria-label": Z ? "Sair" : "Entrar",
                    onClick: () => {
                      Z ? (Ke(""), w(null), Y(Iu), ml("inicio")) : ml("entrar");
                    },
                  },
                  Z ? c.createElement(Gr, null) : c.createElement(th, null),
                  c.createElement("span", null, Z ? "Sair" : "Entrar"),
                ),
            ),
          ),
          st &&
            c.createElement(
              "p",
              { role: "alert" },
              "Armazenamento local indisponível. As alterações duram até recarregar.",
            ),
          c.createElement(
            "main",
            { key: Ne ? "home" : te + $e + Z },
            Ne
              ? ll
              : Je
                ? c.createElement(
                    c.Fragment,
                    null,
                    De(Q ? "Remarcar sessão" : "Agendar horário"),
                    c.createElement(
                      "div",
                      { className: "layout" },
                      c.createElement(
                        "div",
                        { className: "progress8" },
                        c.createElement(
                          "a",
                          { href: "#tipo", onClick: lc },
                          "Massagem",
                        ),
                        c.createElement(
                          "a",
                          { href: "#quando", onClick: lc },
                          "Horário ",
                          Qe && "✓",
                        ),
                        c.createElement(
                          "a",
                          { href: "#preferencias", onClick: lc },
                          "Preferências",
                        ),
                        c.createElement(
                          "a",
                          { href: "#revisao", onClick: lc },
                          "Revisão",
                        ),
                      ),
                      c.createElement(
                        "div",
                        { className: "steps" },
                        c.createElement(
                          "fieldset",
                          { id: "tipo" },
                          c.createElement("legend", null, "Tipo de massagem"),
                          c.createElement(
                            "div",
                            { className: "options" },
                            Nl.map((v, O) =>
                              c.createElement(
                                "label",
                                { key: v },
                                c.createElement("input", {
                                  type: "radio",
                                  name: "service",
                                  checked: m === O,
                                  onChange: () => {
                                    (A(O), Y({ ...le, pressure: "" }));
                                  },
                                }),
                                c.createElement(
                                  "span",
                                  null,
                                  v,
                                  c.createElement(
                                    "span",
                                    { className: "desc" },
                                    ms[O],
                                  ),
                                  c.createElement(
                                    "em",
                                    null,
                                    "60 min · ",
                                    aa(Se.prices[O]),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                        c.createElement(
                          "section",
                          null,
                          c.createElement("h2", { id: "quando" }, "Horários"),
                          Rt
                            ? c.createElement(
                                "button",
                                {
                                  className: "quick",
                                  onClick: () => {
                                    (rt(dl), Dt(Rt), M(""));
                                  },
                                },
                                "Primeiro horário livre · ",
                                vt(dl),
                                " às ",
                                Rt,
                                " ",
                                c.createElement(an, null),
                              )
                            : c.createElement(
                                "p",
                                null,
                                "Sem vagas nos próximos 60 dias.",
                              ),
                          G.some(Zt) &&
                            c.createElement(
                              "p",
                              null,
                              "Dias sublinhados estão lotados. Toque na data para entrar na lista de espera.",
                            ),
                          c.createElement(
                            "div",
                            { className: "schedule" },
                            cn,
                            q,
                          ),
                        ),
                        c.createElement(
                          "section",
                          null,
                          c.createElement(
                            "h2",
                            null,
                            "Observações ",
                            c.createElement("span", null, "Opcional"),
                          ),
                          c.createElement(
                            "div",
                            { className: "preferences", id: "preferencias" },
                            m === 0 &&
                              c.createElement(
                                "label",
                                null,
                                "Pressão da massagem",
                                c.createElement(
                                  "select",
                                  {
                                    value: le.pressure,
                                    onChange: (v) =>
                                      Y({ ...le, pressure: v.target.value }),
                                  },
                                  ["", "Leve", "Média", "Firme"].map((v) =>
                                    c.createElement(
                                      "option",
                                      { key: v, value: v },
                                      v || "Combinar na sessão",
                                    ),
                                  ),
                                ),
                              ),
                            c.createElement(
                              "label",
                              null,
                              c.createElement("input", {
                                type: "checkbox",
                                checked: le.dim,
                                onChange: (v) =>
                                  Y({ ...le, dim: v.target.checked }),
                              }),
                              "Prefiro luz baixa.",
                            ),
                            c.createElement(
                              "p",
                              null,
                              "O que deixaria você mais à vontade? Não precisa explicar o motivo.",
                            ),
                            c.createElement(
                              "label",
                              null,
                              c.createElement("input", {
                                type: "checkbox",
                                checked: le.quiet,
                                onChange: (v) =>
                                  Y({ ...le, quiet: v.target.checked }),
                              }),
                              "Prefiro ficar em silêncio durante a massagem.",
                            ),
                            c.createElement(
                              "label",
                              null,
                              c.createElement("input", {
                                type: "checkbox",
                                checked: le.check,
                                onChange: (v) =>
                                  Y({ ...le, check: v.target.checked }),
                              }),
                              "Quero que me pergunte antes de tocar em cada região.",
                            ),
                            c.createElement(
                              "label",
                              null,
                              "Onde você prefere que não haja toque?",
                              c.createElement("textarea", {
                                rows: 2,
                                maxLength: 180,
                                value: le.avoid,
                                onChange: (v) =>
                                  Y({ ...le, avoid: v.target.value }),
                                placeholder: "Ex. pés e abdômen",
                              }),
                            ),
                            c.createElement(
                              "label",
                              null,
                              "Algo mais que o Gui deva saber?",
                              c.createElement("textarea", {
                                rows: 3,
                                maxLength: 400,
                                value: le.note,
                                onChange: (v) =>
                                  Y({ ...le, note: v.target.value }),
                                placeholder:
                                  "Ex. prefiro começar pelos ombros.",
                              }),
                            ),
                            c.createElement(
                              "p",
                              { className: "privacy" },
                              "Use só exemplos fictícios. As preferências aparecem nesta aba para o cliente e o Gui e somem ao recarregar a página.",
                            ),
                          ),
                        ),
                      ),
                      ne,
                    ),
                  )
                : Ze && Z
                  ? c.createElement(
                      c.Fragment,
                      null,
                      De("Meus horários"),
                      D &&
                        c.createElement(
                          "p",
                          { className: "success8", role: "status" },
                          c.createElement(Dr, null),
                          D,
                        ),
                      fe
                        .filter((v) => v.user === Z)
                        .map((v) =>
                          c.createElement(
                            "section",
                            { key: v.id, className: "reservation" },
                            c.createElement(
                              "div",
                              null,
                              c.createElement("small", null, "Lista de espera"),
                              c.createElement("h3", null, Nl[v.service]),
                              c.createElement("p", null, au(et(v.day))),
                            ),
                            c.createElement(
                              "div",
                              { className: "manage" },
                              et(v.day) > y &&
                                mt.some((O) => !nt(et(v.day), O)) &&
                                c.createElement(
                                  "button",
                                  {
                                    onClick: () => {
                                      (Kt(v.service), vl(et(v.day)));
                                    },
                                  },
                                  "Ver vagas",
                                ),
                              c.createElement(
                                "button",
                                {
                                  onClick: () =>
                                    k(fe.filter((O) => O.id !== v.id)),
                                },
                                "Sair da lista",
                              ),
                            ),
                          ),
                        ),
                      Ut.length
                        ? Ut.map((v, O) =>
                            c.createElement(
                              "section",
                              { className: "reservation", key: v.day + v.time },
                              jl(v.service ? 4 : 2),
                              c.createElement(
                                "div",
                                null,
                                c.createElement(
                                  "small",
                                  null,
                                  O ? "Agendado" : "Próxima sessão",
                                ),
                                c.createElement("h3", null, Nl[v.service]),
                                c.createElement(
                                  "b",
                                  null,
                                  au(v.day),
                                  " às ",
                                  v.time,
                                ),
                                c.createElement(
                                  "p",
                                  null,
                                  "Guilherme Pinheiro · 60 min ·",
                                  " ",
                                  aa(v.price ?? Se.prices[v.service]),
                                ),
                                I(v.prefs),
                              ),
                              c.createElement(
                                "div",
                                { className: "manage" },
                                de !== v &&
                                  c.createElement(
                                    "button",
                                    { onClick: () => Kt(v.service, v) },
                                    c.createElement(Qr, null),
                                    "Remarcar",
                                  ),
                                c.createElement(
                                  "button",
                                  {
                                    onClick: () =>
                                      ls(
                                        v.day,
                                        v.time,
                                        Nl[v.service] +
                                          " com Guilherme (simulação)",
                                      ),
                                  },
                                  c.createElement(zr, null),
                                  "Calendário",
                                ),
                                r(v),
                              ),
                            ),
                          )
                        : c.createElement(
                            "div",
                            { className: "empty" },
                            jl(3),
                            c.createElement(
                              "div",
                              null,
                              c.createElement(
                                "h2",
                                null,
                                "Sua agenda está livre.",
                              ),
                              c.createElement(
                                "a",
                                { className: "link", href: "#agendar" },
                                "Ver horários disponíveis ",
                                c.createElement(an, null),
                              ),
                            ),
                          ),
                      !!Ll.length &&
                        c.createElement(
                          "section",
                          { className: "past9" },
                          c.createElement("h3", null, "Sessões anteriores"),
                          Ll.map((v, O) =>
                            c.createElement(
                              "div",
                              { className: "row9", key: O },
                              c.createElement(
                                "span",
                                null,
                                Nl[v.service],
                                " · ",
                                vt(v.day),
                              ),
                              c.createElement(
                                "button",
                                {
                                  className: "link",
                                  onClick: () => Kt(v.service),
                                },
                                "Agendar novamente",
                              ),
                            ),
                          ),
                        ),
                    )
                  : hl,
            !Ne &&
              !Je &&
              c.createElement(
                "p",
                { className: "hint" },
                "Demonstração local · Nenhuma reserva real será feita.",
              ),
          ),
          !Je &&
            c.createElement(
              "footer",
              null,
              c.createElement(
                "div",
                {
                  onClick: (v) => {
                    v.preventDefault();
                    const O = Date.now();
                    ((Cl.current = [
                      ...Cl.current.filter(($) => O - $ < 3e3),
                      O,
                    ]),
                      Cl.current.length >= 5 &&
                        ((Cl.current = []),
                        setTimeout(() => ml("agenda-gp"), 0)));
                  },
                },
                c.createElement(tc, null),
              ),
              c.createElement("a", { href: Qi }, "@guilhermepinheiroespaco ↗"),
            ),
        );
  }
  Sh.createRoot(document.getElementById("root")).render(
    c.createElement(ph, null),
  );
})();
