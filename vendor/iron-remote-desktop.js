var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var _t2, _e2, _a, _b;
typeof window < "u" && (window.__svelte || (window.__svelte = { v: /* @__PURE__ */ new Set() })).v.add("5");
const ur = 2, dr = "[", cr = "]", Je = {}, W = Symbol(), si = false, J = 2, yi = 4, Et = 8, Ht = 16, Ce = 32, ze = 64, pt = 128, Y = 256, bt = 512, G = 1024, ke = 2048, Ie = 4096, vt = 8192, St = 16384, hr = 32768, fr = 65536, pr = 1 << 19, xi = 1 << 20, ut = Symbol("$state"), br = Symbol("legacy props");
var _i = Array.isArray, vr = Array.prototype.indexOf, wr = Array.from, wt = Object.keys, mt = Object.defineProperty, Be = Object.getOwnPropertyDescriptor, mr = Object.getOwnPropertyDescriptors, gr = Object.prototype, yr = Array.prototype, Ci = Object.getPrototypeOf;
function ki(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
let tt = [], Kt = [];
function Ei() {
  var t = tt;
  tt = [], ki(t);
}
function xr() {
  var t = Kt;
  Kt = [], ki(t);
}
function Yt(t) {
  tt.length === 0 && queueMicrotask(Ei), tt.push(t);
}
function ni() {
  tt.length > 0 && Ei(), Kt.length > 0 && xr();
}
function Si(t) {
  return t === this.v;
}
function _r(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function Cr(t) {
  return !_r(t, this.v);
}
function kr(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Er() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Sr(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Dr() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Rr() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Tr() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Or() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ar() {
  throw new Error("https://svelte.dev/e/state_unsafe_local_read");
}
function $r() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
let Lr = false;
function ne(t, e) {
  var i = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: Si,
    rv: 0,
    wv: 0
  };
  return i;
}
function Pt(t) {
  return /* @__PURE__ */ Mr(ne(t));
}
// @__NO_SIDE_EFFECTS__
function Di(t, e = false) {
  const i = ne(t);
  return e || (i.equals = Cr), i;
}
// @__NO_SIDE_EFFECTS__
function Mr(t) {
  return E !== null && !Z && (E.f & J) !== 0 && (oe === null ? Br([t]) : oe.push(t)), t;
}
function q(t, e) {
  return E !== null && !Z && Xi() && (E.f & (J | Ht)) !== 0 && // If the source was created locally within the current derived, then
  // we allow the mutation.
  (oe === null || !oe.includes(t)) && $r(), Pr(t, e);
}
function Pr(t, e) {
  return t.equals(e) || (t.v, t.v = e, t.wv = Ui(), Ri(t, ke), D !== null && (D.f & G) !== 0 && (D.f & (Ce | ze)) === 0 && (de === null ? zr([t]) : de.push(t))), e;
}
function Ri(t, e) {
  var i = t.reactions;
  if (i !== null)
    for (var r = i.length, n = 0; n < r; n++) {
      var s = i[n], a = s.f;
      (a & ke) === 0 && (he(s, e), (a & (G | Y)) !== 0 && ((a & J) !== 0 ? Ri(
        /** @type {Derived} */
        s,
        Ie
      ) : Qt(
        /** @type {Effect} */
        s
      )));
    }
}
// @__NO_SIDE_EFFECTS__
function Ti(t) {
  var e = J | ke, i = E !== null && (E.f & J) !== 0 ? (
    /** @type {Derived} */
    E
  ) : null;
  return D === null || i !== null && (i.f & Y) !== 0 ? e |= Y : D.f |= xi, {
    ctx: U,
    deps: null,
    effects: null,
    equals: Si,
    f: e,
    fn: t,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      null
    ),
    wv: 0,
    parent: i ?? D
  };
}
function Oi(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var i = 0; i < e.length; i += 1)
      _e(
        /** @type {Effect} */
        e[i]
      );
  }
}
function Fr(t) {
  for (var e = t.parent; e !== null; ) {
    if ((e.f & J) === 0)
      return (
        /** @type {Effect} */
        e
      );
    e = e.parent;
  }
  return null;
}
function Nr(t) {
  var e, i = D;
  xe(Fr(t));
  try {
    Oi(t), e = zi(t);
  } finally {
    xe(i);
  }
  return e;
}
function Ai(t) {
  var e = Nr(t), i = (ge || (t.f & Y) !== 0) && t.deps !== null ? Ie : G;
  he(t, i), t.equals(e) || (t.v = e, t.wv = Ui());
}
function Xt(t) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let Q = false;
function ot(t) {
  Q = t;
}
let z;
function gt(t) {
  if (t === null)
    throw Xt(), Je;
  return z = t;
}
function $i() {
  return gt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Dt(z)
  );
}
function Ft(t) {
  if (Q) {
    if (/* @__PURE__ */ Dt(z) !== null)
      throw Xt(), Je;
    z = t;
  }
}
function Te(t, e = null, i) {
  if (typeof t != "object" || t === null || ut in t)
    return t;
  const r = Ci(t);
  if (r !== gr && r !== yr)
    return t;
  var n = /* @__PURE__ */ new Map(), s = _i(t), a = ne(0);
  s && n.set("length", ne(
    /** @type {any[]} */
    t.length
  ));
  var h;
  return new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(c, p, f) {
        (!("value" in f) || f.configurable === false || f.enumerable === false || f.writable === false) && Tr();
        var w = n.get(p);
        return w === void 0 ? (w = ne(f.value), n.set(p, w)) : q(w, Te(f.value, h)), true;
      },
      deleteProperty(c, p) {
        var f = n.get(p);
        if (f === void 0)
          p in c && n.set(p, ne(W));
        else {
          if (s && typeof p == "string") {
            var w = (
              /** @type {Source<number>} */
              n.get("length")
            ), o = Number(p);
            Number.isInteger(o) && o < w.v && q(w, o);
          }
          q(f, W), oi(a);
        }
        return true;
      },
      get(c, p, f) {
        var _a2;
        if (p === ut)
          return t;
        var w = n.get(p), o = p in c;
        if (w === void 0 && (!o || ((_a2 = Be(c, p)) == null ? void 0 : _a2.writable)) && (w = ne(Te(o ? c[p] : W, h)), n.set(p, w)), w !== void 0) {
          var u = N(w);
          return u === W ? void 0 : u;
        }
        return Reflect.get(c, p, f);
      },
      getOwnPropertyDescriptor(c, p) {
        var f = Reflect.getOwnPropertyDescriptor(c, p);
        if (f && "value" in f) {
          var w = n.get(p);
          w && (f.value = N(w));
        } else if (f === void 0) {
          var o = n.get(p), u = o == null ? void 0 : o.v;
          if (o !== void 0 && u !== W)
            return {
              enumerable: true,
              configurable: true,
              value: u,
              writable: true
            };
        }
        return f;
      },
      has(c, p) {
        var _a2;
        if (p === ut)
          return true;
        var f = n.get(p), w = f !== void 0 && f.v !== W || Reflect.has(c, p);
        if (f !== void 0 || D !== null && (!w || ((_a2 = Be(c, p)) == null ? void 0 : _a2.writable))) {
          f === void 0 && (f = ne(w ? Te(c[p], h) : W), n.set(p, f));
          var o = N(f);
          if (o === W)
            return false;
        }
        return w;
      },
      set(c, p, f, w) {
        var _a2;
        var o = n.get(p), u = p in c;
        if (s && p === "length")
          for (var l = f; l < /** @type {Source<number>} */
          o.v; l += 1) {
            var d = n.get(l + "");
            d !== void 0 ? q(d, W) : l in c && (d = ne(W), n.set(l + "", d));
          }
        o === void 0 ? (!u || ((_a2 = Be(c, p)) == null ? void 0 : _a2.writable)) && (o = ne(void 0), q(o, Te(f, h)), n.set(p, o)) : (u = o.v !== W, q(o, Te(f, h)));
        var b = Reflect.getOwnPropertyDescriptor(c, p);
        if ((b == null ? void 0 : b.set) && b.set.call(w, f), !u) {
          if (s && typeof p == "string") {
            var O = (
              /** @type {Source<number>} */
              n.get("length")
            ), A = Number(p);
            Number.isInteger(A) && A >= O.v && q(O, A + 1);
          }
          oi(a);
        }
        return true;
      },
      ownKeys(c) {
        N(a);
        var p = Reflect.ownKeys(c).filter((o) => {
          var u = n.get(o);
          return u === void 0 || u.v !== W;
        });
        for (var [f, w] of n)
          w.v !== W && !(f in c) && p.push(f);
        return p;
      },
      setPrototypeOf() {
        Or();
      }
    }
  );
}
function oi(t, e = 1) {
  q(t, t.v + e);
}
var ai, Li, Mi, Pi;
function Wt() {
  if (ai === void 0) {
    ai = window, Li = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype;
    Mi = Be(e, "firstChild").get, Pi = Be(e, "nextSibling").get, t.__click = void 0, t.__className = void 0, t.__attributes = null, t.__styles = null, t.__e = void 0, Text.prototype.__t = void 0;
  }
}
function Fi(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function yt(t) {
  return Mi.call(t);
}
// @__NO_SIDE_EFFECTS__
function Dt(t) {
  return Pi.call(t);
}
function Nt(t, e) {
  if (!Q)
    return /* @__PURE__ */ yt(t);
  var i = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ yt(z)
  );
  return i === null && (i = z.appendChild(Fi())), gt(i), i;
}
function Ur(t) {
  t.textContent = "";
}
let dt = false, xt = false, _t = null, ct = false, Zt = false;
function li(t) {
  Zt = t;
}
let Qe = [];
let E = null, Z = false;
function ye(t) {
  E = t;
}
let D = null;
function xe(t) {
  D = t;
}
let oe = null;
function Br(t) {
  oe = t;
}
let F = null, V = 0, de = null;
function zr(t) {
  de = t;
}
let Ni = 1, Ct = 0, ge = false;
function Ui() {
  return ++Ni;
}
function Rt(t) {
  var _a2;
  var e = t.f;
  if ((e & ke) !== 0)
    return true;
  if ((e & Ie) !== 0) {
    var i = t.deps, r = (e & Y) !== 0;
    if (i !== null) {
      var n, s, a = (e & bt) !== 0, h = r && D !== null && !ge, c = i.length;
      if (a || h) {
        var p = (
          /** @type {Derived} */
          t
        ), f = p.parent;
        for (n = 0; n < c; n++)
          s = i[n], (a || !((_a2 = s == null ? void 0 : s.reactions) == null ? void 0 : _a2.includes(p))) && (s.reactions ?? (s.reactions = [])).push(p);
        a && (p.f ^= bt), h && f !== null && (f.f & Y) === 0 && (p.f ^= Y);
      }
      for (n = 0; n < c; n++)
        if (s = i[n], Rt(
          /** @type {Derived} */
          s
        ) && Ai(
          /** @type {Derived} */
          s
        ), s.wv > t.wv)
          return true;
    }
    (!r || D !== null && !ge) && he(t, G);
  }
  return false;
}
function Ir(t, e) {
  for (var i = e; i !== null; ) {
    if ((i.f & pt) !== 0)
      try {
        i.fn(t);
        return;
      } catch {
        i.f ^= pt;
      }
    i = i.parent;
  }
  throw dt = false, t;
}
function Kr(t) {
  return (t.f & St) === 0 && (t.parent === null || (t.parent.f & pt) === 0);
}
function Tt(t, e, i, r) {
  if (dt) {
    if (i === null && (dt = false), Kr(e))
      throw t;
    return;
  }
  i !== null && (dt = true);
  {
    Ir(t, e);
    return;
  }
}
function Bi(t, e, i = true) {
  var r = t.reactions;
  if (r !== null)
    for (var n = 0; n < r.length; n++) {
      var s = r[n];
      (s.f & J) !== 0 ? Bi(
        /** @type {Derived} */
        s,
        e,
        false
      ) : e === s && (i ? he(s, ke) : (s.f & G) !== 0 && he(s, Ie), Qt(
        /** @type {Effect} */
        s
      ));
    }
}
function zi(t) {
  var _a2;
  var e = F, i = V, r = de, n = E, s = ge, a = oe, h = U, c = Z, p = t.f;
  F = /** @type {null | Value[]} */
  null, V = 0, de = null, ge = (p & Y) !== 0 && (Z || !ct || E === null), E = (p & (Ce | ze)) === 0 ? t : null, oe = null, ui(t.ctx), Z = false, Ct++;
  try {
    var f = (
      /** @type {Function} */
      (0, t.fn)()
    ), w = t.deps;
    if (F !== null) {
      var o;
      if (kt(t, V), w !== null && V > 0)
        for (w.length = V + F.length, o = 0; o < F.length; o++)
          w[V + o] = F[o];
      else
        t.deps = w = F;
      if (!ge)
        for (o = V; o < w.length; o++)
          ((_a2 = w[o]).reactions ?? (_a2.reactions = [])).push(t);
    } else w !== null && V < w.length && (kt(t, V), w.length = V);
    if (Xi() && de !== null && !Z && w !== null && (t.f & (J | Ie | ke)) === 0)
      for (o = 0; o < /** @type {Source[]} */
      de.length; o++)
        Bi(
          de[o],
          /** @type {Effect} */
          t
        );
    return n !== null && Ct++, f;
  } finally {
    F = e, V = i, de = r, E = n, ge = s, oe = a, ui(h), Z = c;
  }
}
function Wr(t, e) {
  let i = e.reactions;
  if (i !== null) {
    var r = vr.call(i, t);
    if (r !== -1) {
      var n = i.length - 1;
      n === 0 ? i = e.reactions = null : (i[r] = i[n], i.pop());
    }
  }
  i === null && (e.f & J) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (F === null || !F.includes(e)) && (he(e, Ie), (e.f & (Y | bt)) === 0 && (e.f ^= bt), Oi(
    /** @type {Derived} **/
    e
  ), kt(
    /** @type {Derived} **/
    e,
    0
  ));
}
function kt(t, e) {
  var i = t.deps;
  if (i !== null)
    for (var r = e; r < i.length; r++)
      Wr(t, i[r]);
}
function Jt(t) {
  var e = t.f;
  if ((e & St) === 0) {
    he(t, G);
    var i = D, r = U, n = ct;
    D = t, ct = true;
    try {
      (e & Ht) !== 0 ? rs(t) : Vi(t), Wi(t);
      var s = zi(t);
      t.teardown = typeof s == "function" ? s : null, t.wv = Ni;
      var a = t.deps, h;
      si && Lr && t.f & ke;
    } catch (c) {
      Tt(c, t, i, r || t.ctx);
    } finally {
      ct = n, D = i;
    }
  }
}
function Vr() {
  try {
    Dr();
  } catch (t) {
    if (_t !== null)
      Tt(t, _t, null);
    else
      throw t;
  }
}
function Ii() {
  try {
    for (var t = 0; Qe.length > 0; ) {
      t++ > 1e3 && Vr();
      var e = Qe, i = e.length;
      Qe = [];
      for (var r = 0; r < i; r++) {
        var n = e[r];
        (n.f & G) === 0 && (n.f ^= G);
        var s = Gr(n);
        qr(s);
      }
    }
  } finally {
    xt = false, _t = null;
  }
}
function qr(t) {
  var e = t.length;
  if (e !== 0)
    for (var i = 0; i < e; i++) {
      var r = t[i];
      if ((r.f & (St | vt)) === 0)
        try {
          Rt(r) && (Jt(r), r.deps === null && r.first === null && r.nodes_start === null && (r.teardown === null ? qi(r) : r.fn = null));
        } catch (n) {
          Tt(n, r, null, r.ctx);
        }
    }
}
function Qt(t) {
  xt || (xt = true, queueMicrotask(Ii));
  for (var e = _t = t; e.parent !== null; ) {
    e = e.parent;
    var i = e.f;
    if ((i & (ze | Ce)) !== 0) {
      if ((i & G) === 0) return;
      e.f ^= G;
    }
  }
  Qe.push(e);
}
function Gr(t) {
  for (var e = [], i = t.first; i !== null; ) {
    var r = i.f, n = (r & Ce) !== 0, s = n && (r & G) !== 0;
    if (!s && (r & vt) === 0) {
      if ((r & yi) !== 0)
        e.push(i);
      else if (n)
        i.f ^= G;
      else {
        var a = E;
        try {
          E = i, Rt(i) && Jt(i);
        } catch (p) {
          Tt(p, i, null, i.ctx);
        } finally {
          E = a;
        }
      }
      var h = i.first;
      if (h !== null) {
        i = h;
        continue;
      }
    }
    var c = i.parent;
    for (i = i.next; i === null && c !== null; )
      i = c.next, c = c.parent;
  }
  return e;
}
function He(t) {
  var e;
  for (ni(); Qe.length > 0; )
    xt = true, Ii(), ni();
  return (
    /** @type {T} */
    e
  );
}
function N(t) {
  var e = t.f, i = (e & J) !== 0;
  if (E !== null && !Z) {
    oe !== null && oe.includes(t) && Ar();
    var r = E.deps;
    t.rv < Ct && (t.rv = Ct, F === null && r !== null && r[V] === t ? V++ : F === null ? F = [t] : (!ge || !F.includes(t)) && F.push(t));
  } else if (i && /** @type {Derived} */
  t.deps === null && /** @type {Derived} */
  t.effects === null) {
    var n = (
      /** @type {Derived} */
      t
    ), s = n.parent;
    s !== null && (s.f & Y) === 0 && (n.f ^= Y);
  }
  return i && (n = /** @type {Derived} */
  t, Rt(n) && Ai(n)), t.v;
}
function Ot(t) {
  var e = Z;
  try {
    return Z = true, t();
  } finally {
    Z = e;
  }
}
const jr = -7169;
function he(t, e) {
  t.f = t.f & jr | e;
}
function Hr(t) {
  D === null && E === null && Sr(), E !== null && (E.f & Y) !== 0 && D === null && Er(), Zt && kr();
}
function Yr(t, e) {
  var i = e.last;
  i === null ? e.last = e.first = t : (i.next = t, t.prev = i, e.last = t);
}
function Oe(t, e, i, r = true) {
  var n = (t & ze) !== 0, s = D, a = {
    ctx: U,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: t | ke,
    first: null,
    fn: e,
    last: null,
    next: null,
    parent: n ? null : s,
    prev: null,
    teardown: null,
    transitions: null,
    wv: 0
  };
  if (i)
    try {
      Jt(a), a.f |= hr;
    } catch (p) {
      throw _e(a), p;
    }
  else e !== null && Qt(a);
  var h = i && a.deps === null && a.first === null && a.nodes_start === null && a.teardown === null && (a.f & (xi | pt)) === 0;
  if (!h && !n && r && (s !== null && Yr(a, s), E !== null && (E.f & J) !== 0)) {
    var c = (
      /** @type {Derived} */
      E
    );
    (c.effects ?? (c.effects = [])).push(a);
  }
  return a;
}
function Xr(t) {
  const e = Oe(Et, null, false);
  return he(e, G), e.teardown = t, e;
}
function Zr(t) {
  Hr();
  var e = D !== null && (D.f & Ce) !== 0 && U !== null && !U.m;
  if (e) {
    var i = (
      /** @type {ComponentContext} */
      U
    );
    (i.e ?? (i.e = [])).push({
      fn: t,
      effect: D,
      reaction: E
    });
  } else {
    var r = ei(t);
    return r;
  }
}
function Jr(t) {
  const e = Oe(ze, t, true);
  return () => {
    _e(e);
  };
}
function Qr(t) {
  const e = Oe(ze, t, true);
  return (i = {}) => new Promise((r) => {
    i.outro ? ss(e, () => {
      _e(e), r(void 0);
    }) : (_e(e), r(void 0));
  });
}
function ei(t) {
  return Oe(yi, t, false);
}
function Ki(t) {
  return Oe(Et, t, true);
}
function es(t, e = [], i = Ti) {
  const r = e.map(i);
  return ts(() => t(...r.map(N)));
}
function ts(t, e = 0) {
  return Oe(Et | Ht | e, t, true);
}
function is(t, e = true) {
  return Oe(Et | Ce, t, true, e);
}
function Wi(t) {
  var e = t.teardown;
  if (e !== null) {
    const i = Zt, r = E;
    li(true), ye(null);
    try {
      e.call(null);
    } finally {
      li(i), ye(r);
    }
  }
}
function Vi(t, e = false) {
  var i = t.first;
  for (t.first = t.last = null; i !== null; ) {
    var r = i.next;
    _e(i, e), i = r;
  }
}
function rs(t) {
  for (var e = t.first; e !== null; ) {
    var i = e.next;
    (e.f & Ce) === 0 && _e(e), e = i;
  }
}
function _e(t, e = true) {
  var i = false;
  if ((e || (t.f & pr) !== 0) && t.nodes_start !== null) {
    for (var r = t.nodes_start, n = t.nodes_end; r !== null; ) {
      var s = r === n ? null : (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Dt(r)
      );
      r.remove(), r = s;
    }
    i = true;
  }
  Vi(t, e && !i), kt(t, 0), he(t, St);
  var a = t.transitions;
  if (a !== null)
    for (const c of a)
      c.stop();
  Wi(t);
  var h = t.parent;
  h !== null && h.first !== null && qi(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes_start = t.nodes_end = null;
}
function qi(t) {
  var e = t.parent, i = t.prev, r = t.next;
  i !== null && (i.next = r), r !== null && (r.prev = i), e !== null && (e.first === t && (e.first = r), e.last === t && (e.last = i));
}
function ss(t, e) {
  var i = [];
  Gi(t, i, true), ns(i, () => {
    _e(t), e && e();
  });
}
function ns(t, e) {
  var i = t.length;
  if (i > 0) {
    var r = () => --i || e();
    for (var n of t)
      n.out(r);
  } else
    e();
}
function Gi(t, e, i) {
  if ((t.f & vt) === 0) {
    if (t.f ^= vt, t.transitions !== null)
      for (const a of t.transitions)
        (a.is_global || i) && e.push(a);
    for (var r = t.first; r !== null; ) {
      var n = r.next, s = (r.f & fr) !== 0 || (r.f & Ce) !== 0;
      Gi(r, e, s ? i : false), r = n;
    }
  }
}
function ji(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
let U = null;
function ui(t) {
  U = t;
}
function Hi(t, e = false, i) {
  U = {
    p: U,
    c: null,
    e: null,
    m: false,
    s: t,
    x: null,
    l: null
  };
}
function Yi(t) {
  const e = U;
  if (e !== null) {
    t !== void 0 && (e.x = t);
    const a = e.e;
    if (a !== null) {
      var i = D, r = E;
      e.e = null;
      try {
        for (var n = 0; n < a.length; n++) {
          var s = a[n];
          xe(s.effect), ye(s.reaction), ei(s.fn);
        }
      } finally {
        xe(i), ye(r);
      }
    }
    U = e.p, e.m = true;
  }
  return t || /** @type {T} */
  {};
}
function Xi() {
  return true;
}
const os = ["touchstart", "touchmove"];
function as(t) {
  return os.includes(t);
}
function ls(t) {
  var e = E, i = D;
  ye(null), xe(null);
  try {
    return t();
  } finally {
    ye(e), xe(i);
  }
}
const Zi = /* @__PURE__ */ new Set(), Vt = /* @__PURE__ */ new Set();
function us(t, e, i, r = {}) {
  function n(s) {
    if (r.capture || Ye.call(e, s), !s.cancelBubble)
      return ls(() => i == null ? void 0 : i.call(this, s));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Yt(() => {
    e.addEventListener(t, n, r);
  }) : e.addEventListener(t, n, r), n;
}
function at(t, e, i, r, n) {
  var s = { capture: r, passive: n }, a = us(t, e, i, s);
  (e === document.body || e === window || e === document) && Xr(() => {
    e.removeEventListener(t, a, s);
  });
}
function ds(t) {
  for (var e = 0; e < t.length; e++)
    Zi.add(t[e]);
  for (var i of Vt)
    i(t);
}
function Ye(t) {
  var _a2;
  var e = this, i = (
    /** @type {Node} */
    e.ownerDocument
  ), r = t.type, n = ((_a2 = t.composedPath) == null ? void 0 : _a2.call(t)) || [], s = (
    /** @type {null | Element} */
    n[0] || t.target
  ), a = 0, h = t.__root;
  if (h) {
    var c = n.indexOf(h);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t.__root = e;
      return;
    }
    var p = n.indexOf(e);
    if (p === -1)
      return;
    c <= p && (a = c);
  }
  if (s = /** @type {Element} */
  n[a] || t.target, s !== e) {
    mt(t, "currentTarget", {
      configurable: true,
      get() {
        return s || i;
      }
    });
    var f = E, w = D;
    ye(null), xe(null);
    try {
      for (var o, u = []; s !== null; ) {
        var l = s.assignedSlot || s.parentNode || /** @type {any} */
        s.host || null;
        try {
          var d = s["__" + r];
          if (d !== void 0 && (!/** @type {any} */
          s.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === s))
            if (_i(d)) {
              var [b, ...O] = d;
              b.apply(s, [t, ...O]);
            } else
              d.call(s, t);
        } catch (A) {
          o ? u.push(A) : o = A;
        }
        if (t.cancelBubble || l === e || l === null)
          break;
        s = l;
      }
      if (o) {
        for (let A of u)
          queueMicrotask(() => {
            throw A;
          });
        throw o;
      }
    } finally {
      t.__root = e, delete t.currentTarget, ye(f), xe(w);
    }
  }
}
function cs(t) {
  var e = document.createElement("template");
  return e.innerHTML = t, e.content;
}
function qt(t, e) {
  var i = (
    /** @type {Effect} */
    D
  );
  i.nodes_start === null && (i.nodes_start = t, i.nodes_end = e);
}
// @__NO_SIDE_EFFECTS__
function hs(t, e) {
  var i = (e & ur) !== 0, r, n = !t.startsWith("<!>");
  return () => {
    if (Q)
      return qt(z, null), z;
    r === void 0 && (r = cs(n ? t : "<!>" + t), r = /** @type {Node} */
    /* @__PURE__ */ yt(r));
    var s = (
      /** @type {TemplateNode} */
      i || Li ? document.importNode(r, true) : r.cloneNode(true)
    );
    return qt(s, s), s;
  };
}
function Ji(t, e) {
  if (Q) {
    D.nodes_end = z, $i();
    return;
  }
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
function Qi(t, e) {
  return er(t, e);
}
function fs(t, e) {
  Wt(), e.intro = e.intro ?? false;
  const i = e.target, r = Q, n = z;
  try {
    for (var s = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ yt(i)
    ); s && (s.nodeType !== 8 || /** @type {Comment} */
    s.data !== dr); )
      s = /** @type {TemplateNode} */
      /* @__PURE__ */ Dt(s);
    if (!s)
      throw Je;
    ot(true), gt(
      /** @type {Comment} */
      s
    ), $i();
    const a = er(t, { ...e, anchor: s });
    if (z === null || z.nodeType !== 8 || /** @type {Comment} */
    z.data !== cr)
      throw Xt(), Je;
    return ot(false), /**  @type {Exports} */
    a;
  } catch (a) {
    if (a === Je)
      return e.recover === false && Rr(), Wt(), Ur(i), ot(false), Qi(t, e);
    throw a;
  } finally {
    ot(r), gt(n);
  }
}
const Ne = /* @__PURE__ */ new Map();
function er(t, { target: e, anchor: i, props: r = {}, events: n, context: s, intro: a = true }) {
  Wt();
  var h = /* @__PURE__ */ new Set(), c = (w) => {
    for (var o = 0; o < w.length; o++) {
      var u = w[o];
      if (!h.has(u)) {
        h.add(u);
        var l = as(u);
        e.addEventListener(u, Ye, { passive: l });
        var d = Ne.get(u);
        d === void 0 ? (document.addEventListener(u, Ye, { passive: l }), Ne.set(u, 1)) : Ne.set(u, d + 1);
      }
    }
  };
  c(wr(Zi)), Vt.add(c);
  var p = void 0, f = Qr(() => {
    var w = i ?? e.appendChild(Fi());
    return is(() => {
      if (s) {
        Hi({});
        var o = (
          /** @type {ComponentContext} */
          U
        );
        o.c = s;
      }
      n && (r.$$events = n), Q && qt(
        /** @type {TemplateNode} */
        w,
        null
      ), p = t(w, r) || {}, Q && (D.nodes_end = z), s && Yi();
    }), () => {
      var _a2;
      for (var o of h) {
        e.removeEventListener(o, Ye);
        var u = (
          /** @type {number} */
          Ne.get(o)
        );
        --u === 0 ? (document.removeEventListener(o, Ye), Ne.delete(o)) : Ne.set(o, u);
      }
      Vt.delete(c), w !== i && ((_a2 = w.parentNode) == null ? void 0 : _a2.removeChild(w));
    };
  });
  return Gt.set(p, f), p;
}
let Gt = /* @__PURE__ */ new WeakMap();
function ps(t, e) {
  const i = Gt.get(t);
  return i ? (Gt.delete(t), i(e)) : Promise.resolve();
}
function bs(t, e) {
  Yt(() => {
    var i = t.getRootNode(), r = (
      /** @type {ShadowRoot} */
      i.host ? (
        /** @type {ShadowRoot} */
        i
      ) : (
        /** @type {Document} */
        i.head ?? /** @type {Document} */
        i.ownerDocument.head
      )
    );
    if (!r.querySelector("#" + e.hash)) {
      const n = document.createElement("style");
      n.id = e.hash, n.textContent = e.code, r.appendChild(n);
    }
  });
}
const di = [...` 	
\r\f\xA0\v\uFEFF`];
function vs(t, e, i) {
  var r = t == null ? "" : "" + t;
  if (r = r ? r + " " + e : e, i) {
    for (var n in i)
      if (i[n])
        r = r ? r + " " + n : n;
      else if (r.length)
        for (var s = n.length, a = 0; (a = r.indexOf(n, a)) >= 0; ) {
          var h = a + s;
          (a === 0 || di.includes(r[a - 1])) && (h === r.length || di.includes(r[h])) ? r = (a === 0 ? "" : r.substring(0, a)) + r.substring(h + 1) : a = h;
        }
  }
  return r === "" ? null : r;
}
function ws(t, e, i, r, n, s) {
  var a = t.__className;
  if (Q || a !== i) {
    var h = vs(i, r, s);
    (!Q || h !== t.getAttribute("class")) && (h == null ? t.removeAttribute("class") : t.className = h), t.__className = i;
  } else if (s)
    for (var c in s) {
      var p = !!s[c];
      (n == null || p !== !!n[c]) && t.classList.toggle(c, p);
    }
  return s;
}
function ci(t, e, i, r) {
  var n = t.__attributes ?? (t.__attributes = {});
  Q && (n[e] = t.getAttribute(e)), n[e] !== (n[e] = i) && ("__styles" in t && (t.__styles = {}), i == null ? t.removeAttribute(e) : typeof i != "string" && ms(t).includes(e) ? t[e] = i : t.setAttribute(e, i));
}
var hi = /* @__PURE__ */ new Map();
function ms(t) {
  var e = hi.get(t.nodeName);
  if (e) return e;
  hi.set(t.nodeName, e = []);
  for (var i, r = t, n = Element.prototype; n !== r; ) {
    i = mr(r);
    for (var s in i)
      i[s].set && e.push(s);
    r = Ci(r);
  }
  return e;
}
function fi(t, e) {
  return t === e || (t == null ? void 0 : t[ut]) === e;
}
function Ut(t = {}, e, i, r) {
  return ei(() => {
    var n, s;
    return Ki(() => {
      n = s, s = [], Ot(() => {
        t !== i(...s) && (e(t, ...s), n && fi(i(...n), t) && e(null, ...n));
      });
    }), () => {
      Yt(() => {
        s && fi(i(...s), t) && e(null, ...s);
      });
    };
  }), t;
}
function tr(t) {
  U === null && ji(), Zr(() => {
    const e = Ot(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
function gs(t) {
  U === null && ji(), tr(() => () => Ot(t));
}
function lt(t, e, i, r) {
  var n;
  n = /** @type {V} */
  t[e];
  var s = (
    /** @type {V} */
    r
  ), a = true, h = false, c = () => (h = true, a && (a = false, s = /** @type {V} */
  r), s), p;
  p = () => {
    var u = (
      /** @type {V} */
      t[e]
    );
    return u === void 0 ? c() : (a = true, h = false, u);
  };
  var f = false, w = /* @__PURE__ */ Di(n), o = /* @__PURE__ */ Ti(() => {
    var u = p(), l = N(w);
    return f ? (f = false, l) : w.v = u;
  });
  return function(u, l) {
    if (arguments.length > 0) {
      const d = l ? N(o) : u;
      return o.equals(d) || (f = true, q(w, d), h && s !== void 0 && (s = d), Ot(() => N(o))), u;
    }
    return N(o);
  };
}
function ys(t) {
  return new xs(t);
}
class xs {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(e) {
    /** @type {any} */
    __privateAdd(this, _t2);
    /** @type {Record<string, any>} */
    __privateAdd(this, _e2);
    var _a2;
    var i = /* @__PURE__ */ new Map(), r = (s, a) => {
      var h = /* @__PURE__ */ Di(a);
      return i.set(s, h), h;
    };
    const n = new Proxy(
      { ...e.props || {}, $$events: {} },
      {
        get(s, a) {
          return N(i.get(a) ?? r(a, Reflect.get(s, a)));
        },
        has(s, a) {
          return a === br ? true : (N(i.get(a) ?? r(a, Reflect.get(s, a))), Reflect.has(s, a));
        },
        set(s, a, h) {
          return q(i.get(a) ?? r(a, h), h), Reflect.set(s, a, h);
        }
      }
    );
    __privateSet(this, _e2, (e.hydrate ? fs : Qi)(e.component, {
      target: e.target,
      anchor: e.anchor,
      props: n,
      context: e.context,
      intro: e.intro ?? false,
      recover: e.recover
    })), (!((_a2 = e == null ? void 0 : e.props) == null ? void 0 : _a2.$$host) || e.sync === false) && He(), __privateSet(this, _t2, n.$$events);
    for (const s of Object.keys(__privateGet(this, _e2)))
      s === "$set" || s === "$destroy" || s === "$on" || mt(this, s, {
        get() {
          return __privateGet(this, _e2)[s];
        },
        /** @param {any} value */
        set(a) {
          __privateGet(this, _e2)[s] = a;
        },
        enumerable: true
      });
    __privateGet(this, _e2).$set = /** @param {Record<string, any>} next */
    (s) => {
      Object.assign(n, s);
    }, __privateGet(this, _e2).$destroy = () => {
      ps(__privateGet(this, _e2));
    };
  }
  /** @param {Record<string, any>} props */
  $set(e) {
    __privateGet(this, _e2).$set(e);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(e, i) {
    __privateGet(this, _t2)[e] = __privateGet(this, _t2)[e] || [];
    const r = (...n) => i.call(this, ...n);
    return __privateGet(this, _t2)[e].push(r), () => {
      __privateGet(this, _t2)[e] = __privateGet(this, _t2)[e].filter(
        /** @param {any} fn */
        (n) => n !== r
      );
    };
  }
  $destroy() {
    __privateGet(this, _e2).$destroy();
  }
}
_t2 = new WeakMap();
_e2 = new WeakMap();
let ir;
typeof HTMLElement == "function" && (ir = class extends HTMLElement {
  /**
   * @param {*} $$componentCtor
   * @param {*} $$slots
   * @param {*} use_shadow_dom
   */
  constructor(t, e, i) {
    super();
    /** The Svelte component constructor */
    __publicField(this, "$$ctor");
    /** Slots */
    __publicField(this, "$$s");
    /** @type {any} The Svelte component instance */
    __publicField(this, "$$c");
    /** Whether or not the custom element is connected */
    __publicField(this, "$$cn", false);
    /** @type {Record<string, any>} Component props data */
    __publicField(this, "$$d", {});
    /** `true` if currently in the process of reflecting component props back to attributes */
    __publicField(this, "$$r", false);
    /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
    __publicField(this, "$$p_d", {});
    /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
    __publicField(this, "$$l", {});
    /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
    __publicField(this, "$$l_u", /* @__PURE__ */ new Map());
    /** @type {any} The managed render effect for reflecting attributes */
    __publicField(this, "$$me");
    this.$$ctor = t, this.$$s = e, i && this.attachShadow({ mode: "open" });
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  addEventListener(t, e, i) {
    if (this.$$l[t] = this.$$l[t] || [], this.$$l[t].push(e), this.$$c) {
      const r = this.$$c.$on(t, e);
      this.$$l_u.set(e, r);
    }
    super.addEventListener(t, e, i);
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  removeEventListener(t, e, i) {
    if (super.removeEventListener(t, e, i), this.$$c) {
      const r = this.$$l_u.get(e);
      r && (r(), this.$$l_u.delete(e));
    }
  }
  async connectedCallback() {
    if (this.$$cn = true, !this.$$c) {
      let t = function(r) {
        return (n) => {
          const s = document.createElement("slot");
          r !== "default" && (s.name = r), Ji(n, s);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const e = {}, i = _s(this);
      for (const r of this.$$s)
        r in i && (r === "default" && !this.$$d.children ? (this.$$d.children = t(r), e.default = true) : e[r] = t(r));
      for (const r of this.attributes) {
        const n = this.$$g_p(r.name);
        n in this.$$d || (this.$$d[n] = ht(n, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d)
        !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = ys({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: e,
          $$host: this
        }
      }), this.$$me = Jr(() => {
        Ki(() => {
          var _a2;
          this.$$r = true;
          for (const r of wt(this.$$c)) {
            if (!((_a2 = this.$$p_d[r]) == null ? void 0 : _a2.reflect)) continue;
            this.$$d[r] = this.$$c[r];
            const n = ht(
              r,
              this.$$d[r],
              this.$$p_d,
              "toAttribute"
            );
            n == null ? this.removeAttribute(this.$$p_d[r].attribute || r) : this.setAttribute(this.$$p_d[r].attribute || r, n);
          }
          this.$$r = false;
        });
      });
      for (const r in this.$$l)
        for (const n of this.$$l[r]) {
          const s = this.$$c.$on(r, n);
          this.$$l_u.set(n, s);
        }
      this.$$l = {};
    }
  }
  // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
  // and setting attributes through setAttribute etc, this is helpful
  /**
   * @param {string} attr
   * @param {string} _oldValue
   * @param {string} newValue
   */
  attributeChangedCallback(t, e, i) {
    var _a2;
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = ht(t, i, this.$$p_d, "toProp"), (_a2 = this.$$c) == null ? void 0 : _a2.$set({ [t]: this.$$d[t] }));
  }
  disconnectedCallback() {
    this.$$cn = false, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  /**
   * @param {string} attribute_name
   */
  $$g_p(t) {
    return wt(this.$$p_d).find(
      (e) => this.$$p_d[e].attribute === t || !this.$$p_d[e].attribute && e.toLowerCase() === t
    ) || t;
  }
});
function ht(t, e, i, r) {
  var _a2;
  const n = (_a2 = i[t]) == null ? void 0 : _a2.type;
  if (e = n === "Boolean" && typeof e != "boolean" ? e != null : e, !r || !i[t])
    return e;
  if (r === "toAttribute")
    switch (n) {
      case "Object":
      case "Array":
        return e == null ? null : JSON.stringify(e);
      case "Boolean":
        return e ? "" : null;
      case "Number":
        return e ?? null;
      default:
        return e;
    }
  else
    switch (n) {
      case "Object":
      case "Array":
        return e && JSON.parse(e);
      case "Boolean":
        return e;
      // conversion already handled above
      case "Number":
        return e != null ? +e : e;
      default:
        return e;
    }
}
function _s(t) {
  const e = {};
  return t.childNodes.forEach((i) => {
    e[
      /** @type {Element} node */
      i.slot || "default"
    ] = true;
  }), e;
}
function Cs(t, e, i, r, n, s) {
  let a = class extends ir {
    constructor() {
      super(t, i, n), this.$$p_d = e;
    }
    static get observedAttributes() {
      return wt(e).map(
        (h) => (e[h].attribute || h).toLowerCase()
      );
    }
  };
  return wt(e).forEach((h) => {
    mt(a.prototype, h, {
      get() {
        return this.$$c && h in this.$$c ? this.$$c[h] : this.$$d[h];
      },
      set(c) {
        var _a2;
        c = ht(h, c, e), this.$$d[h] = c;
        var p = this.$$c;
        if (p) {
          var f = (_a2 = Be(p, h)) == null ? void 0 : _a2.get;
          f ? p[h] = c : p.$set({ [h]: c });
        }
      }
    });
  }), r.forEach((h) => {
    mt(a.prototype, h, {
      get() {
        var _a2;
        return (_a2 = this.$$c) == null ? void 0 : _a2[h];
      }
    });
  }), s && (a = s(a)), t.element = /** @type {any} */
  a, a;
}
class ks {
  constructor() {
    __publicField(this, "verbose", false);
  }
  info(e) {
    this.verbose && console.log(e);
  }
  error(e, i) {
    this.verbose && console.error(e, i);
  }
}
const L = new ks();
function Es(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var Xe = { exports: {} }, Ss = Xe.exports, pi;
function Ds() {
  return pi || (pi = 1, (function(t, e) {
    (function(i, r) {
      var n = "1.0.41", s = "", a = "?", h = "function", c = "undefined", p = "object", f = "string", w = "major", o = "model", u = "name", l = "type", d = "vendor", b = "version", O = "architecture", A = "console", m = "mobile", y = "tablet", $ = "smarttv", M = "wearable", ee = "embedded", ae = 500, Ee = "Amazon", fe = "Apple", it = "ASUS", rt = "BlackBerry", te = "Browser", Ae = "Chrome", At = "Edge", $e = "Firefox", Le = "Google", Ke = "Honor", st = "Huawei", $t = "Lenovo", Me = "LG", We = "Microsoft", Ve = "Motorola", qe = "Nvidia", Se = "OnePlus", pe = "Opera", Pe = "OPPO", ie = "Samsung", be = "Sharp", ve = "Sony", De = "Xiaomi", I = "Zebra", v = "Facebook", R = "Chromium OS", P = "Mac OS", T = " Browser", K = function(_, C) {
        var x = {};
        for (var S in _)
          C[S] && C[S].length % 2 === 0 ? x[S] = C[S].concat(_[S]) : x[S] = _[S];
        return x;
      }, B = function(_) {
        for (var C = {}, x = 0; x < _.length; x++)
          C[_[x].toUpperCase()] = _[x];
        return C;
      }, le = function(_, C) {
        return typeof _ === f ? we(C).indexOf(we(_)) !== -1 : false;
      }, we = function(_) {
        return _.toLowerCase();
      }, ar = function(_) {
        return typeof _ === f ? _.replace(/[^\d\.]/g, s).split(".")[0] : r;
      }, Lt = function(_, C) {
        if (typeof _ === f)
          return _ = _.replace(/^\s\s*/, s), typeof C === c ? _ : _.substring(0, ae);
      }, Ge = function(_, C) {
        for (var x = 0, S, ue, re, k, g, se; x < C.length && !g; ) {
          var Mt = C[x], ri = C[x + 1];
          for (S = ue = 0; S < Mt.length && !g && Mt[S]; )
            if (g = Mt[S++].exec(_), g)
              for (re = 0; re < ri.length; re++)
                se = g[++ue], k = ri[re], typeof k === p && k.length > 0 ? k.length === 2 ? typeof k[1] == h ? this[k[0]] = k[1].call(this, se) : this[k[0]] = k[1] : k.length === 3 ? typeof k[1] === h && !(k[1].exec && k[1].test) ? this[k[0]] = se ? k[1].call(this, se, k[2]) : r : this[k[0]] = se ? se.replace(k[1], k[2]) : r : k.length === 4 && (this[k[0]] = se ? k[3].call(this, se.replace(k[1], k[2])) : r) : this[k] = se || r;
          x += 2;
        }
      }, je = function(_, C) {
        for (var x in C)
          if (typeof C[x] === p && C[x].length > 0) {
            for (var S = 0; S < C[x].length; S++)
              if (le(C[x][S], _))
                return x === a ? r : x;
          } else if (le(C[x], _))
            return x === a ? r : x;
        return C.hasOwnProperty("*") ? C["*"] : _;
      }, lr = {
        "1.0": "/8",
        "1.2": "/1",
        "1.3": "/3",
        "2.0": "/412",
        "2.0.2": "/416",
        "2.0.3": "/417",
        "2.0.4": "/419",
        "?": "/"
      }, ti = {
        ME: "4.90",
        "NT 3.11": "NT3.51",
        "NT 4.0": "NT4.0",
        2e3: "NT 5.0",
        XP: ["NT 5.1", "NT 5.2"],
        Vista: "NT 6.0",
        7: "NT 6.1",
        8: "NT 6.2",
        "8.1": "NT 6.3",
        10: ["NT 6.4", "NT 10.0"],
        RT: "ARM"
      }, ii = {
        browser: [
          [
            /\b(?:crmo|crios)\/([\w\.]+)/i
            // Chrome for Android/iOS
          ],
          [b, [u, "Chrome"]],
          [
            /edg(?:e|ios|a)?\/([\w\.]+)/i
            // Microsoft Edge
          ],
          [b, [u, "Edge"]],
          [
            // Presto based
            /(opera mini)\/([-\w\.]+)/i,
            // Opera Mini
            /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
            // Opera Mobi/Tablet
            /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
            // Opera
          ],
          [u, b],
          [
            /opios[\/ ]+([\w\.]+)/i
            // Opera mini on iphone >= 8.0
          ],
          [b, [u, pe + " Mini"]],
          [
            /\bop(?:rg)?x\/([\w\.]+)/i
            // Opera GX
          ],
          [b, [u, pe + " GX"]],
          [
            /\bopr\/([\w\.]+)/i
            // Opera Webkit
          ],
          [b, [u, pe]],
          [
            // Mixed
            /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
            // Baidu
          ],
          [b, [u, "Baidu"]],
          [
            /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
            // Maxthon
          ],
          [b, [u, "Maxthon"]],
          [
            /(kindle)\/([\w\.]+)/i,
            // Kindle
            /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
            // Lunascape/Maxthon/Netfront/Jasmine/Blazer/Sleipnir
            // Trident based
            /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
            // Avant/IEMobile/SlimBrowser/SlimBoat/Slimjet
            /(?:ms|\()(ie) ([\w\.]+)/i,
            // Internet Explorer
            // Blink/Webkit/KHTML based                                         // Flock/RockMelt/Midori/Epiphany/Silk/Skyfire/Bolt/Iron/Iridium/PhantomJS/Bowser/QupZilla/Falkon
            /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i,
            // Rekonq/Puffin/Brave/Whale/QQBrowserLite/QQ//Vivaldi/DuckDuckGo/Klar/Helio/Dragon
            /(heytap|ovi|115)browser\/([\d\.]+)/i,
            // HeyTap/Ovi/115
            /(weibo)__([\d\.]+)/i
            // Weibo
          ],
          [u, b],
          [
            /quark(?:pc)?\/([-\w\.]+)/i
            // Quark
          ],
          [b, [u, "Quark"]],
          [
            /\bddg\/([\w\.]+)/i
            // DuckDuckGo
          ],
          [b, [u, "DuckDuckGo"]],
          [
            /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
            // UCBrowser
          ],
          [b, [u, "UC" + te]],
          [
            /microm.+\bqbcore\/([\w\.]+)/i,
            // WeChat Desktop for Windows Built-in Browser
            /\bqbcore\/([\w\.]+).+microm/i,
            /micromessenger\/([\w\.]+)/i
            // WeChat
          ],
          [b, [u, "WeChat"]],
          [
            /konqueror\/([\w\.]+)/i
            // Konqueror
          ],
          [b, [u, "Konqueror"]],
          [
            /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
            // IE11
          ],
          [b, [u, "IE"]],
          [
            /ya(?:search)?browser\/([\w\.]+)/i
            // Yandex
          ],
          [b, [u, "Yandex"]],
          [
            /slbrowser\/([\w\.]+)/i
            // Smart Lenovo Browser
          ],
          [b, [u, "Smart Lenovo " + te]],
          [
            /(avast|avg)\/([\w\.]+)/i
            // Avast/AVG Secure Browser
          ],
          [[u, /(.+)/, "$1 Secure " + te], b],
          [
            /\bfocus\/([\w\.]+)/i
            // Firefox Focus
          ],
          [b, [u, $e + " Focus"]],
          [
            /\bopt\/([\w\.]+)/i
            // Opera Touch
          ],
          [b, [u, pe + " Touch"]],
          [
            /coc_coc\w+\/([\w\.]+)/i
            // Coc Coc Browser
          ],
          [b, [u, "Coc Coc"]],
          [
            /dolfin\/([\w\.]+)/i
            // Dolphin
          ],
          [b, [u, "Dolphin"]],
          [
            /coast\/([\w\.]+)/i
            // Opera Coast
          ],
          [b, [u, pe + " Coast"]],
          [
            /miuibrowser\/([\w\.]+)/i
            // MIUI Browser
          ],
          [b, [u, "MIUI" + T]],
          [
            /fxios\/([\w\.-]+)/i
            // Firefox for iOS
          ],
          [b, [u, $e]],
          [
            /\bqihoobrowser\/?([\w\.]*)/i
            // 360
          ],
          [b, [u, "360"]],
          [
            /\b(qq)\/([\w\.]+)/i
            // QQ
          ],
          [[u, /(.+)/, "$1Browser"], b],
          [
            /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
          ],
          [[u, /(.+)/, "$1" + T], b],
          [
            // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
            /samsungbrowser\/([\w\.]+)/i
            // Samsung Internet
          ],
          [b, [u, ie + " Internet"]],
          [
            /metasr[\/ ]?([\d\.]+)/i
            // Sogou Explorer
          ],
          [b, [u, "Sogou Explorer"]],
          [
            /(sogou)mo\w+\/([\d\.]+)/i
            // Sogou Mobile
          ],
          [[u, "Sogou Mobile"], b],
          [
            /(electron)\/([\w\.]+) safari/i,
            // Electron-based App
            /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
            // Tesla
            /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
            // QQ/2345
          ],
          [u, b],
          [
            /(lbbrowser|rekonq)/i,
            // LieBao Browser/Rekonq
            /\[(linkedin)app\]/i
            // LinkedIn App for iOS & Android
          ],
          [u],
          [
            /ome\/([\w\.]+) \w* ?(iron) saf/i,
            // Iron
            /ome\/([\w\.]+).+qihu (360)[es]e/i
            // 360
          ],
          [b, u],
          [
            // WebView
            /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
            // Facebook App for iOS & Android
          ],
          [[u, v], b],
          [
            /(Klarna)\/([\w\.]+)/i,
            // Klarna Shopping Browser for iOS & Android
            /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
            // Kakao App
            /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
            // Naver InApp
            /(daum)apps[\/ ]([\w\.]+)/i,
            // Daum App
            /safari (line)\/([\w\.]+)/i,
            // Line App for iOS
            /\b(line)\/([\w\.]+)\/iab/i,
            // Line App for Android
            /(alipay)client\/([\w\.]+)/i,
            // Alipay
            /(twitter)(?:and| f.+e\/([\w\.]+))/i,
            // Twitter
            /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i
            // Chromium/Instagram/Snapchat
          ],
          [u, b],
          [
            /\bgsa\/([\w\.]+) .*safari\//i
            // Google Search Appliance on iOS
          ],
          [b, [u, "GSA"]],
          [
            /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
            // TikTok
          ],
          [b, [u, "TikTok"]],
          [
            /headlesschrome(?:\/([\w\.]+)| )/i
            // Chrome Headless
          ],
          [b, [u, Ae + " Headless"]],
          [
            / wv\).+(chrome)\/([\w\.]+)/i
            // Chrome WebView
          ],
          [[u, Ae + " WebView"], b],
          [
            /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
            // Android Browser
          ],
          [b, [u, "Android " + te]],
          [
            /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
            // Chrome/OmniWeb/Arora/Tizen/Nokia
          ],
          [u, b],
          [
            /version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i
            // Mobile Safari
          ],
          [b, [u, "Mobile Safari"]],
          [
            /version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i
            // Safari & Safari Mobile
          ],
          [b, u],
          [
            /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
            // Safari < 3.0
          ],
          [u, [b, je, lr]],
          [
            /(webkit|khtml)\/([\w\.]+)/i
          ],
          [u, b],
          [
            // Gecko based
            /(navigator|netscape\d?)\/([-\w\.]+)/i
            // Netscape
          ],
          [[u, "Netscape"], b],
          [
            /(wolvic|librewolf)\/([\w\.]+)/i
            // Wolvic/LibreWolf
          ],
          [u, b],
          [
            /mobile vr; rv:([\w\.]+)\).+firefox/i
            // Firefox Reality
          ],
          [b, [u, $e + " Reality"]],
          [
            /ekiohf.+(flow)\/([\w\.]+)/i,
            // Flow
            /(swiftfox)/i,
            // Swiftfox
            /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
            // IceDragon/Iceweasel/Camino/Chimera/Fennec/Maemo/Minimo/Conkeror
            /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
            // Firefox/SeaMonkey/K-Meleon/IceCat/IceApe/Firebird/Phoenix
            /(firefox)\/([\w\.]+)/i,
            // Other Firefox-based
            /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
            // Mozilla
            // Other
            /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
            // Polaris/Lynx/Dillo/iCab/Doris/Amaya/w3m/NetSurf/Obigo/Mosaic/Go/ICE/UP.Browser/Ladybird
            /\b(links) \(([\w\.]+)/i
            // Links
          ],
          [u, [b, /_/g, "."]],
          [
            /(cobalt)\/([\w\.]+)/i
            // Cobalt
          ],
          [u, [b, /master.|lts./, ""]]
        ],
        cpu: [
          [
            /\b((amd|x|x86[-_]?|wow|win)64)\b/i
            // AMD64 (x64)
          ],
          [[O, "amd64"]],
          [
            /(ia32(?=;))/i,
            // IA32 (quicktime)
            /\b((i[346]|x)86)(pc)?\b/i
            // IA32 (x86)
          ],
          [[O, "ia32"]],
          [
            /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
            // ARM64
          ],
          [[O, "arm64"]],
          [
            /\b(arm(v[67])?ht?n?[fl]p?)\b/i
            // ARMHF
          ],
          [[O, "armhf"]],
          [
            // PocketPC mistakenly identified as PowerPC
            /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
          ],
          [[O, "arm"]],
          [
            /((ppc|powerpc)(64)?)( mac|;|\))/i
            // PowerPC
          ],
          [[O, /ower/, s, we]],
          [
            / sun4\w[;\)]/i
            // SPARC
          ],
          [[O, "sparc"]],
          [
            /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
            // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
          ],
          [[O, we]]
        ],
        device: [
          [
            //////////////////////////
            // MOBILES & TABLETS
            /////////////////////////
            // Samsung
            /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
          ],
          [o, [d, ie], [l, y]],
          [
            /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
            /samsung[- ]((?!sm-[lr])[-\w]+)/i,
            /sec-(sgh\w+)/i
          ],
          [o, [d, ie], [l, m]],
          [
            // Apple
            /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
            // iPod/iPhone
          ],
          [o, [d, fe], [l, m]],
          [
            /\((ipad);[-\w\),; ]+apple/i,
            // iPad
            /applecoremedia\/[\w\.]+ \((ipad)/i,
            /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
          ],
          [o, [d, fe], [l, y]],
          [
            /(macintosh);/i
          ],
          [o, [d, fe]],
          [
            // Sharp
            /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
          ],
          [o, [d, be], [l, m]],
          [
            // Honor
            /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
          ],
          [o, [d, Ke], [l, y]],
          [
            /honor([-\w ]+)[;\)]/i
          ],
          [o, [d, Ke], [l, m]],
          [
            // Huawei
            /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
          ],
          [o, [d, st], [l, y]],
          [
            /(?:huawei)([-\w ]+)[;\)]/i,
            /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
          ],
          [o, [d, st], [l, m]],
          [
            // Xiaomi
            /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
            /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
            // Mi Pad tablets
          ],
          [[o, /_/g, " "], [d, De], [l, y]],
          [
            /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
            // Xiaomi POCO
            /\b; (\w+) build\/hm\1/i,
            // Xiaomi Hongmi 'numeric' models
            /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
            // Xiaomi Hongmi
            /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
            // Xiaomi Redmi
            /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
            // Xiaomi Redmi 'numeric' models
            /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
            // Xiaomi Mi
            / ([\w ]+) miui\/v?\d/i
          ],
          [[o, /_/g, " "], [d, De], [l, m]],
          [
            // OPPO
            /; (\w+) bui.+ oppo/i,
            /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
          ],
          [o, [d, Pe], [l, m]],
          [
            /\b(opd2(\d{3}a?))(?: bui|\))/i
          ],
          [o, [d, je, { OnePlus: ["304", "403", "203"], "*": Pe }], [l, y]],
          [
            // Vivo
            /vivo (\w+)(?: bui|\))/i,
            /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
          ],
          [o, [d, "Vivo"], [l, m]],
          [
            // Realme
            /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
          ],
          [o, [d, "Realme"], [l, m]],
          [
            // Motorola
            /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
            /\bmot(?:orola)?[- ](\w*)/i,
            /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i
          ],
          [o, [d, Ve], [l, m]],
          [
            /\b(mz60\d|xoom[2 ]{0,2}) build\//i
          ],
          [o, [d, Ve], [l, y]],
          [
            // LG
            /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
          ],
          [o, [d, Me], [l, y]],
          [
            /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
            /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i,
            /\blg-?([\d\w]+) bui/i
          ],
          [o, [d, Me], [l, m]],
          [
            // Lenovo
            /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
            /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
          ],
          [o, [d, $t], [l, y]],
          [
            // Nokia
            /(nokia) (t[12][01])/i
          ],
          [d, o, [l, y]],
          [
            /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
            /nokia[-_ ]?(([-\w\. ]*))/i
          ],
          [[o, /_/g, " "], [l, m], [d, "Nokia"]],
          [
            // Google
            /(pixel (c|tablet))\b/i
            // Google Pixel C/Tablet
          ],
          [o, [d, Le], [l, y]],
          [
            /droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i
            // Google Pixel
          ],
          [o, [d, Le], [l, m]],
          [
            // Sony
            /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
          ],
          [o, [d, ve], [l, m]],
          [
            /sony tablet [ps]/i,
            /\b(?:sony)?sgp\w+(?: bui|\))/i
          ],
          [[o, "Xperia Tablet"], [d, ve], [l, y]],
          [
            // OnePlus
            / (kb2005|in20[12]5|be20[12][59])\b/i,
            /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
          ],
          [o, [d, Se], [l, m]],
          [
            // Amazon
            /(alexa)webm/i,
            /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
            // Kindle Fire without Silk / Echo Show
            /(kf[a-z]+)( bui|\)).+silk\//i
            // Kindle Fire HD
          ],
          [o, [d, Ee], [l, y]],
          [
            /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
            // Fire Phone
          ],
          [[o, /(.+)/g, "Fire Phone $1"], [d, Ee], [l, m]],
          [
            // BlackBerry
            /(playbook);[-\w\),; ]+(rim)/i
            // BlackBerry PlayBook
          ],
          [o, d, [l, y]],
          [
            /\b((?:bb[a-f]|st[hv])100-\d)/i,
            /\(bb10; (\w+)/i
            // BlackBerry 10
          ],
          [o, [d, rt], [l, m]],
          [
            // Asus
            /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
          ],
          [o, [d, it], [l, y]],
          [
            / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
          ],
          [o, [d, it], [l, m]],
          [
            // HTC
            /(nexus 9)/i
            // HTC Nexus 9
          ],
          [o, [d, "HTC"], [l, y]],
          [
            /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
            // HTC
            // ZTE
            /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
            /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
            // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
          ],
          [d, [o, /_/g, " "], [l, m]],
          [
            // TCL
            /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i
          ],
          [o, [d, "TCL"], [l, y]],
          [
            // itel
            /(itel) ((\w+))/i
          ],
          [[d, we], o, [l, je, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
          [
            // Acer
            /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
          ],
          [o, [d, "Acer"], [l, y]],
          [
            // Meizu
            /droid.+; (m[1-5] note) bui/i,
            /\bmz-([-\w]{2,})/i
          ],
          [o, [d, "Meizu"], [l, m]],
          [
            // Ulefone
            /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
          ],
          [o, [d, "Ulefone"], [l, m]],
          [
            // Energizer
            /; (energy ?\w+)(?: bui|\))/i,
            /; energizer ([\w ]+)(?: bui|\))/i
          ],
          [o, [d, "Energizer"], [l, m]],
          [
            // Cat
            /; cat (b35);/i,
            /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
          ],
          [o, [d, "Cat"], [l, m]],
          [
            // Smartfren
            /((?:new )?andromax[\w- ]+)(?: bui|\))/i
          ],
          [o, [d, "Smartfren"], [l, m]],
          [
            // Nothing
            /droid.+; (a(?:015|06[35]|142p?))/i
          ],
          [o, [d, "Nothing"], [l, m]],
          [
            // Archos
            /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
            /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
          ],
          [o, [d, "Archos"], [l, y]],
          [
            /archos ([\w ]+)( b|\))/i,
            /; (ac[3-6]\d\w{2,8})( b|\))/i
          ],
          [o, [d, "Archos"], [l, m]],
          [
            // MIXED
            /(imo) (tab \w+)/i,
            // IMO
            /(infinix) (x1101b?)/i
            // Infinix XPad
          ],
          [d, o, [l, y]],
          [
            /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
            // BlackBerry/BenQ/Palm/Sony-Ericsson/Acer/Asus/Dell/Meizu/Motorola/Polytron/Infinix/Tecno/Micromax/Advan
            /; (hmd|imo) ([\w ]+?)(?: bui|\))/i,
            // HMD/IMO
            /(hp) ([\w ]+\w)/i,
            // HP iPAQ
            /(microsoft); (lumia[\w ]+)/i,
            // Microsoft Lumia
            /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i,
            // Lenovo
            /(oppo) ?([\w ]+) bui/i
            // OPPO
          ],
          [d, o, [l, m]],
          [
            /(kobo)\s(ereader|touch)/i,
            // Kobo
            /(hp).+(touchpad(?!.+tablet)|tablet)/i,
            // HP TouchPad
            /(kindle)\/([\w\.]+)/i,
            // Kindle
            /(nook)[\w ]+build\/(\w+)/i,
            // Nook
            /(dell) (strea[kpr\d ]*[\dko])/i,
            // Dell Streak
            /(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
            // Le Pan Tablets
            /(trinity)[- ]*(t\d{3}) bui/i,
            // Trinity Tablets
            /(gigaset)[- ]+(q\w{1,9}) bui/i,
            // Gigaset Tablets
            /(vodafone) ([\w ]+)(?:\)| bui)/i
            // Vodafone
          ],
          [d, o, [l, y]],
          [
            /(surface duo)/i
            // Surface Duo
          ],
          [o, [d, We], [l, y]],
          [
            /droid [\d\.]+; (fp\du?)(?: b|\))/i
            // Fairphone
          ],
          [o, [d, "Fairphone"], [l, m]],
          [
            /(u304aa)/i
            // AT&T
          ],
          [o, [d, "AT&T"], [l, m]],
          [
            /\bsie-(\w*)/i
            // Siemens
          ],
          [o, [d, "Siemens"], [l, m]],
          [
            /\b(rct\w+) b/i
            // RCA Tablets
          ],
          [o, [d, "RCA"], [l, y]],
          [
            /\b(venue[\d ]{2,7}) b/i
            // Dell Venue Tablets
          ],
          [o, [d, "Dell"], [l, y]],
          [
            /\b(q(?:mv|ta)\w+) b/i
            // Verizon Tablet
          ],
          [o, [d, "Verizon"], [l, y]],
          [
            /\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i
            // Barnes & Noble Tablet
          ],
          [o, [d, "Barnes & Noble"], [l, y]],
          [
            /\b(tm\d{3}\w+) b/i
          ],
          [o, [d, "NuVision"], [l, y]],
          [
            /\b(k88) b/i
            // ZTE K Series Tablet
          ],
          [o, [d, "ZTE"], [l, y]],
          [
            /\b(nx\d{3}j) b/i
            // ZTE Nubia
          ],
          [o, [d, "ZTE"], [l, m]],
          [
            /\b(gen\d{3}) b.+49h/i
            // Swiss GEN Mobile
          ],
          [o, [d, "Swiss"], [l, m]],
          [
            /\b(zur\d{3}) b/i
            // Swiss ZUR Tablet
          ],
          [o, [d, "Swiss"], [l, y]],
          [
            /\b((zeki)?tb.*\b) b/i
            // Zeki Tablets
          ],
          [o, [d, "Zeki"], [l, y]],
          [
            /\b([yr]\d{2}) b/i,
            /\b(dragon[- ]+touch |dt)(\w{5}) b/i
            // Dragon Touch Tablet
          ],
          [[d, "Dragon Touch"], o, [l, y]],
          [
            /\b(ns-?\w{0,9}) b/i
            // Insignia Tablets
          ],
          [o, [d, "Insignia"], [l, y]],
          [
            /\b((nxa|next)-?\w{0,9}) b/i
            // NextBook Tablets
          ],
          [o, [d, "NextBook"], [l, y]],
          [
            /\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i
            // Voice Xtreme Phones
          ],
          [[d, "Voice"], o, [l, m]],
          [
            /\b(lvtel\-)?(v1[12]) b/i
            // LvTel Phones
          ],
          [[d, "LvTel"], o, [l, m]],
          [
            /\b(ph-1) /i
            // Essential PH-1
          ],
          [o, [d, "Essential"], [l, m]],
          [
            /\b(v(100md|700na|7011|917g).*\b) b/i
            // Envizen Tablets
          ],
          [o, [d, "Envizen"], [l, y]],
          [
            /\b(trio[-\w\. ]+) b/i
            // MachSpeed Tablets
          ],
          [o, [d, "MachSpeed"], [l, y]],
          [
            /\btu_(1491) b/i
            // Rotor Tablets
          ],
          [o, [d, "Rotor"], [l, y]],
          [
            /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
            // Nvidia Tablets
          ],
          [o, [d, qe], [l, y]],
          [
            /(sprint) (\w+)/i
            // Sprint Phones
          ],
          [d, o, [l, m]],
          [
            /(kin\.[onetw]{3})/i
            // Microsoft Kin
          ],
          [[o, /\./g, " "], [d, We], [l, m]],
          [
            /droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
            // Zebra
          ],
          [o, [d, I], [l, y]],
          [
            /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
          ],
          [o, [d, I], [l, m]],
          [
            ///////////////////
            // SMARTTVS
            ///////////////////
            /smart-tv.+(samsung)/i
            // Samsung
          ],
          [d, [l, $]],
          [
            /hbbtv.+maple;(\d+)/i
          ],
          [[o, /^/, "SmartTV"], [d, ie], [l, $]],
          [
            /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
            // LG SmartTV
          ],
          [[d, Me], [l, $]],
          [
            /(apple) ?tv/i
            // Apple TV
          ],
          [d, [o, fe + " TV"], [l, $]],
          [
            /crkey/i
            // Google Chromecast
          ],
          [[o, Ae + "cast"], [d, Le], [l, $]],
          [
            /droid.+aft(\w+)( bui|\))/i
            // Fire TV
          ],
          [o, [d, Ee], [l, $]],
          [
            /(shield \w+ tv)/i
            // Nvidia Shield TV
          ],
          [o, [d, qe], [l, $]],
          [
            /\(dtv[\);].+(aquos)/i,
            /(aquos-tv[\w ]+)\)/i
            // Sharp
          ],
          [o, [d, be], [l, $]],
          [
            /(bravia[\w ]+)( bui|\))/i
            // Sony
          ],
          [o, [d, ve], [l, $]],
          [
            /(mi(tv|box)-?\w+) bui/i
            // Xiaomi
          ],
          [o, [d, De], [l, $]],
          [
            /Hbbtv.*(technisat) (.*);/i
            // TechniSAT
          ],
          [d, o, [l, $]],
          [
            /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
            // Roku
            /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
            // HbbTV devices
          ],
          [[d, Lt], [o, Lt], [l, $]],
          [
            // SmartTV from Unidentified Vendors
            /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
          ],
          [o, [l, $]],
          [
            /\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i
          ],
          [[l, $]],
          [
            ///////////////////
            // CONSOLES
            ///////////////////
            /(ouya)/i,
            // Ouya
            /(nintendo) ([wids3utch]+)/i
            // Nintendo
          ],
          [d, o, [l, A]],
          [
            /droid.+; (shield)( bui|\))/i
            // Nvidia Portable
          ],
          [o, [d, qe], [l, A]],
          [
            /(playstation \w+)/i
            // Playstation
          ],
          [o, [d, ve], [l, A]],
          [
            /\b(xbox(?: one)?(?!; xbox))[\); ]/i
            // Microsoft Xbox
          ],
          [o, [d, We], [l, A]],
          [
            ///////////////////
            // WEARABLES
            ///////////////////
            /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
            // Samsung Galaxy Watch
          ],
          [o, [d, ie], [l, M]],
          [
            /((pebble))app/i,
            // Pebble
            /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
            // Asus ZenWatch / LG Watch / Pixel Watch
          ],
          [d, o, [l, M]],
          [
            /(ow(?:19|20)?we?[1-3]{1,3})/i
            // Oppo Watch
          ],
          [o, [d, Pe], [l, M]],
          [
            /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
            // Apple Watch
          ],
          [o, [d, fe], [l, M]],
          [
            /(opwwe\d{3})/i
            // OnePlus Watch
          ],
          [o, [d, Se], [l, M]],
          [
            /(moto 360)/i
            // Motorola 360
          ],
          [o, [d, Ve], [l, M]],
          [
            /(smartwatch 3)/i
            // Sony SmartWatch
          ],
          [o, [d, ve], [l, M]],
          [
            /(g watch r)/i
            // LG G Watch R
          ],
          [o, [d, Me], [l, M]],
          [
            /droid.+; (wt63?0{2,3})\)/i
          ],
          [o, [d, I], [l, M]],
          [
            ///////////////////
            // XR
            ///////////////////
            /droid.+; (glass) \d/i
            // Google Glass
          ],
          [o, [d, Le], [l, M]],
          [
            /(pico) (4|neo3(?: link|pro)?)/i
            // Pico
          ],
          [d, o, [l, M]],
          [
            /; (quest( \d| pro)?)/i
            // Oculus Quest
          ],
          [o, [d, v], [l, M]],
          [
            ///////////////////
            // EMBEDDED
            ///////////////////
            /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
            // Tesla
          ],
          [d, [l, ee]],
          [
            /(aeobc)\b/i
            // Echo Dot
          ],
          [o, [d, Ee], [l, ee]],
          [
            /(homepod).+mac os/i
            // Apple HomePod
          ],
          [o, [d, fe], [l, ee]],
          [
            /windows iot/i
          ],
          [[l, ee]],
          [
            ////////////////////
            // MIXED (GENERIC)
            ///////////////////
            /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i
            // Android Phones from Unidentified Vendors
          ],
          [o, [l, m]],
          [
            /droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i
            // Android Tablets from Unidentified Vendors
          ],
          [o, [l, y]],
          [
            /\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i
            // Unidentifiable Tablet
          ],
          [[l, y]],
          [
            /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i
            // Unidentifiable Mobile
          ],
          [[l, m]],
          [
            /droid .+?; ([\w\. -]+)( bui|\))/i
            // Generic Android Device
          ],
          [o, [d, "Generic"]]
        ],
        engine: [
          [
            /windows.+ edge\/([\w\.]+)/i
            // EdgeHTML
          ],
          [b, [u, At + "HTML"]],
          [
            /(arkweb)\/([\w\.]+)/i
            // ArkWeb
          ],
          [u, b],
          [
            /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
            // Blink
          ],
          [b, [u, "Blink"]],
          [
            /(presto)\/([\w\.]+)/i,
            // Presto
            /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
            // WebKit/Trident/NetFront/NetSurf/Amaya/Lynx/w3m/Goanna/Servo
            /ekioh(flow)\/([\w\.]+)/i,
            // Flow
            /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
            // KHTML/Tasman/Links
            /(icab)[\/ ]([23]\.[\d\.]+)/i,
            // iCab
            /\b(libweb)/i
            // LibWeb
          ],
          [u, b],
          [
            /ladybird\//i
          ],
          [[u, "LibWeb"]],
          [
            /rv\:([\w\.]{1,9})\b.+(gecko)/i
            // Gecko
          ],
          [b, u]
        ],
        os: [
          [
            // Windows
            /microsoft (windows) (vista|xp)/i
            // Windows (iTunes)
          ],
          [u, b],
          [
            /(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i
            // Windows Phone
          ],
          [u, [b, je, ti]],
          [
            /windows nt 6\.2; (arm)/i,
            // Windows RT
            /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
            /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i
          ],
          [[b, je, ti], [u, "Windows"]],
          [
            // iOS/macOS
            /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
            // iOS
            /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
            /cfnetwork\/.+darwin/i
          ],
          [[b, /_/g, "."], [u, "iOS"]],
          [
            /(mac os x) ?([\w\. ]*)/i,
            /(macintosh|mac_powerpc\b)(?!.+haiku)/i
            // Mac OS
          ],
          [[u, P], [b, /_/g, "."]],
          [
            // Mobile OSes
            /droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i
            // Android-x86/HarmonyOS
          ],
          [b, u],
          [
            /(ubuntu) ([\w\.]+) like android/i
            // Ubuntu Touch
          ],
          [[u, /(.+)/, "$1 Touch"], b],
          [
            // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
            /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i
          ],
          [u, b],
          [
            /\(bb(10);/i
            // BlackBerry 10
          ],
          [b, [u, rt]],
          [
            /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
            // Symbian
          ],
          [b, [u, "Symbian"]],
          [
            /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
            // Firefox OS
          ],
          [b, [u, $e + " OS"]],
          [
            /web0s;.+rt(tv)/i,
            /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i
            // WebOS
          ],
          [b, [u, "webOS"]],
          [
            /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
            // watchOS
          ],
          [b, [u, "watchOS"]],
          [
            // Google Chromecast
            /crkey\/([\d\.]+)/i
            // Google Chromecast
          ],
          [b, [u, Ae + "cast"]],
          [
            /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
            // Chromium OS
          ],
          [[u, R], b],
          [
            // Smart TVs
            /panasonic;(viera)/i,
            // Panasonic Viera
            /(netrange)mmh/i,
            // Netrange
            /(nettv)\/(\d+\.[\w\.]+)/i,
            // NetTV
            // Console
            /(nintendo|playstation) ([wids345portablevuch]+)/i,
            // Nintendo/Playstation
            /(xbox); +xbox ([^\);]+)/i,
            // Microsoft Xbox (360, One, X, S, Series X, Series S)
            // Other
            /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
            // Joli/Palm
            /(mint)[\/\(\) ]?(\w*)/i,
            // Mint
            /(mageia|vectorlinux)[; ]/i,
            // Mageia/VectorLinux
            /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
            // Ubuntu/Debian/SUSE/Gentoo/Arch/Slackware/Fedora/Mandriva/CentOS/PCLinuxOS/RedHat/Zenwalk/Linpus/Raspbian/Plan9/Minix/RISCOS/Contiki/Deepin/Manjaro/elementary/Sabayon/Linspire
            /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i,
            // Hurd/Linux
            /(gnu) ?([\w\.]*)/i,
            // GNU
            /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
            // FreeBSD/NetBSD/OpenBSD/PC-BSD/GhostBSD/DragonFly
            /(haiku) (\w+)/i
            // Haiku
          ],
          [u, b],
          [
            /(sunos) ?([\w\.\d]*)/i
            // Solaris
          ],
          [[u, "Solaris"], b],
          [
            /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
            // Solaris
            /(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
            // AIX
            /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
            // BeOS/OS2/AmigaOS/MorphOS/OpenVMS/Fuchsia/HP-UX/SerenityOS
            /(unix) ?([\w\.]*)/i
            // UNIX
          ],
          [u, b]
        ]
      }, X = function(_, C) {
        if (typeof _ === p && (C = _, _ = r), !(this instanceof X))
          return new X(_, C).getResult();
        var x = typeof i !== c && i.navigator ? i.navigator : r, S = _ || (x && x.userAgent ? x.userAgent : s), ue = x && x.userAgentData ? x.userAgentData : r, re = C ? K(ii, C) : ii, k = x && x.userAgent == S;
        return this.getBrowser = function() {
          var g = {};
          return g[u] = r, g[b] = r, Ge.call(g, S, re.browser), g[w] = ar(g[b]), k && x && x.brave && typeof x.brave.isBrave == h && (g[u] = "Brave"), g;
        }, this.getCPU = function() {
          var g = {};
          return g[O] = r, Ge.call(g, S, re.cpu), g;
        }, this.getDevice = function() {
          var g = {};
          return g[d] = r, g[o] = r, g[l] = r, Ge.call(g, S, re.device), k && !g[l] && ue && ue.mobile && (g[l] = m), k && g[o] == "Macintosh" && x && typeof x.standalone !== c && x.maxTouchPoints && x.maxTouchPoints > 2 && (g[o] = "iPad", g[l] = y), g;
        }, this.getEngine = function() {
          var g = {};
          return g[u] = r, g[b] = r, Ge.call(g, S, re.engine), g;
        }, this.getOS = function() {
          var g = {};
          return g[u] = r, g[b] = r, Ge.call(g, S, re.os), k && !g[u] && ue && ue.platform && ue.platform != "Unknown" && (g[u] = ue.platform.replace(/chrome os/i, R).replace(/macos/i, P)), g;
        }, this.getResult = function() {
          return {
            ua: this.getUA(),
            browser: this.getBrowser(),
            engine: this.getEngine(),
            os: this.getOS(),
            device: this.getDevice(),
            cpu: this.getCPU()
          };
        }, this.getUA = function() {
          return S;
        }, this.setUA = function(g) {
          return S = typeof g === f && g.length > ae ? Lt(g, ae) : g, this;
        }, this.setUA(S), this;
      };
      X.VERSION = n, X.BROWSER = B([u, b, w]), X.CPU = B([O]), X.DEVICE = B([o, d, l, A, m, $, y, M, ee]), X.ENGINE = X.OS = B([u, b]), t.exports && (e = t.exports = X), e.UAParser = X;
      var Fe = typeof i !== c && (i.jQuery || i.Zepto);
      if (Fe && !Fe.ua) {
        var nt = new X();
        Fe.ua = nt.getResult(), Fe.ua.get = function() {
          return nt.getUA();
        }, Fe.ua.set = function(_) {
          nt.setUA(_);
          var C = nt.getResult();
          for (var x in C)
            Fe.ua[x] = C[x];
        };
      }
    })(typeof window == "object" ? window : Ss);
  })(Xe, Xe.exports)), Xe.exports;
}
var Rs = Ds();
const Ts = /* @__PURE__ */ Es(Rs), Os = new Ts(), rr = Os.getResult(), As = (_a = rr.engine.name) == null ? void 0 : _a.toLowerCase(), bi = Number((_b = rr.engine.version) == null ? void 0 : _b.split(".")[0]), Bt = {
  "0x0001": "Escape",
  "0x0002": "Digit1",
  "0x0003": "Digit2",
  "0x0004": "Digit3",
  "0x0005": "Digit4",
  "0x0006": "Digit5",
  "0x0007": "Digit6",
  "0x0008": "Digit7",
  "0x0009": "Digit8",
  "0x000A": "Digit9",
  "0x000B": "Digit0",
  "0x000C": "Minus",
  "0x000D": "Equal",
  "0x000E": "Backspace",
  "0x000F": "Tab",
  "0x0010": "KeyQ",
  "0x0011": "KeyW",
  "0x0012": "KeyE",
  "0x0013": "KeyR",
  "0x0014": "KeyT",
  "0x0015": "KeyY",
  "0x0016": "KeyU",
  "0x0017": "KeyI",
  "0x0018": "KeyO",
  "0x0019": "KeyP",
  "0x001A": "BracketLeft",
  "0x001B": "BracketRight",
  "0x001C": "Enter",
  "0x001D": "ControlLeft",
  "0x001E": "KeyA",
  "0x001F": "KeyS",
  "0x0020": "KeyD",
  "0x0021": "KeyF",
  "0x0022": "KeyG",
  "0x0023": "KeyH",
  "0x0024": "KeyJ",
  "0x0025": "KeyK",
  "0x0026": "KeyL",
  "0x0027": "Semicolon",
  "0x0028": "Quote",
  "0x0029": "Backquote",
  "0x002A": "ShiftLeft",
  "0x002B": "Backslash",
  "0x002C": "KeyZ",
  "0x002D": "KeyX",
  "0x002E": "KeyC",
  "0x002F": "KeyV",
  "0x0030": "KeyB",
  "0x0031": "KeyN",
  "0x0032": "KeyM",
  "0x0033": "Comma",
  "0x0034": "Period",
  "0x0035": "Slash",
  "0x0036": "ShiftRight",
  "0x0037": "NumpadMultiply",
  "0x0038": "AltLeft",
  "0x0039": "Space",
  "0x003A": "CapsLock",
  "0x003B": "F1",
  "0x003C": "F2",
  "0x003D": "F3",
  "0x003E": "F4",
  "0x003F": "F5",
  "0x0040": "F6",
  "0x0041": "F7",
  "0x0042": "F8",
  "0x0043": "F9",
  "0x0044": "F10",
  "0x0045": "Pause",
  "0x0046": "ScrollLock",
  "0x0047": "Numpad7",
  "0x0048": "Numpad8",
  "0x0049": "Numpad9",
  "0x004A": "NumpadSubtract",
  "0x004B": "Numpad4",
  "0x004C": "Numpad5",
  "0x004D": "Numpad6",
  "0x004E": "NumpadAdd",
  "0x004F": "Numpad1",
  "0x0050": "Numpad2",
  "0x0051": "Numpad3",
  "0x0052": "Numpad0",
  "0x0053": "NumpadDecimal",
  "0x0056": "IntlBackslash",
  "0x0057": "F11",
  "0x0058": "F12",
  "0x0059": "NumpadEqual",
  "0x0064": "F13",
  "0x0065": "F14",
  "0x0066": "F15",
  "0x0067": "F16",
  "0x0068": "F17",
  "0x0069": "F18",
  "0x006A": "F19",
  "0x006B": "F20",
  "0x006C": "F21",
  "0x006D": "F22",
  "0x006E": "F23",
  "0x0070": "KanaMode",
  "0x0071": "Lang2",
  "0x0072": "Lang1",
  "0x0073": "IntlRo",
  "0x0076": "F24",
  "0x0079": "Convert",
  "0x007B": "NonConvert",
  "0x007D": "IntlYen",
  "0x007E": "NumpadComma",
  "0xE010": "MediaTrackPrevious",
  "0xE019": "MediaTrackNext",
  "0xE01C": "NumpadEnter",
  "0xE01D": "ControlRight",
  "0xE021": "LaunchApp2",
  "0xE022": "MediaPlayPause",
  "0xE024": "MediaStop",
  "0xE032": "BrowserHome",
  "0xE035": "NumpadDivide",
  "0xE037": "PrintScreen",
  "0xE038": "AltRight",
  "0xE045": "NumLock",
  "0xE046": "Pause",
  "0xE047": "Home",
  "0xE048": "ArrowUp",
  "0xE049": "PageUp",
  "0xE04B": "ArrowLeft",
  "0xE04D": "ArrowRight",
  "0xE04F": "End",
  "0xE050": "ArrowDown",
  "0xE051": "PageDown",
  "0xE052": "Insert",
  "0xE053": "Delete",
  "0xE05D": "ContextMenu",
  "0xE05E": "Power",
  "0xE065": "BrowserSearch",
  "0xE066": "BrowserFavorites",
  "0xE067": "BrowserRefresh",
  "0xE068": "BrowserStop",
  "0xE069": "BrowserForward",
  "0xE06A": "BrowserBack",
  "0xE06B": "LaunchApp1",
  "0xE06C": "LaunchMail",
  "0xE06D": "MediaSelect"
}, vi = {
  "0x0077": "Lang4",
  "0x0078": "Lang3",
  "0xE008": "Undo",
  "0xE00A": "Paste",
  "0xE017": "Cut",
  "0xE018": "Copy",
  "0xE020": "AudioVolumeMute",
  "0xE02C": "Eject",
  "0xE02E": "AudioVolumeDown",
  "0xE030": "AudioVolumeUp",
  "0xE03B": "Help",
  "0xE05B": "MetaLeft",
  "0xE05C": "MetaRight",
  "0xE05F": "Sleep",
  "0xE063": "WakeUp"
}, $s = {
  "0x0054": "PrintScreen",
  "0xE020": "VolumeMute",
  // The documentation says it's 'AudioVolumeMute', but the actual test shows that it's 'VolumeMute'.
  "0xE02E": "VolumeDown",
  "0xE030": "VolumeUp",
  "0xE05B": bi > 117 ? "MetaLeft" : "OSLeft",
  "0xE05C": bi > 117 ? "MetaRight" : "OSRight"
}, Ls = {
  blink: zt({ ...Bt, ...vi }),
  gecko: zt({ ...Bt, ...$s }),
  webkit: zt({ ...Bt, ...vi })
};
function zt(t) {
  const e = {};
  for (const [i, r] of Object.entries(t))
    e[r] = i;
  return e;
}
const wi = function(t) {
  const e = Ls[As];
  return parseInt(e[t], 16);
};
var jt = /* @__PURE__ */ ((t) => (t.CTRL_LEFT = "ControlLeft", t.SHIFT_LEFT = "ShiftLeft", t.SHIFT_RIGHT = "ShiftRight", t.ALT_LEFT = "AltLeft", t.CTRL_RIGHT = "ControlRight", t.ALT_RIGHT = "AltRight", t.ControlLeft = "ControlLeft", t.ShiftLeft = "ShiftLeft", t.ShiftRight = "ShiftRight", t.AltLeft = "AltLeft", t.ControlRight = "ControlRight", t.AltRight = "AltRight", t))(jt || {}), Ue = /* @__PURE__ */ ((t) => (t.CAPS_LOCK = "CapsLock", t.NUM_LOCK = "NumLock", t.SCROLL_LOCK = "ScrollLock", t.KANA_MODE = "KanaMode", t.CapsLock = "CapsLock", t.ScrollLock = "ScrollLock", t.NumLock = "NumLock", t.KanaMode = "KanaMode", t))(Ue || {}), ce = /* @__PURE__ */ ((t) => (t[t.CTRL_ALT_DEL = 0] = "CTRL_ALT_DEL", t[t.META = 1] = "META", t[t.CTRL_C = 2] = "CTRL_C", t[t.CTRL_V = 3] = "CTRL_V", t))(ce || {}), me = /* @__PURE__ */ ((t) => (t[t.Fit = 1] = "Fit", t[t.Full = 2] = "Full", t[t.Real = 3] = "Real", t))(me || {}), Ze = /* @__PURE__ */ ((t) => (t[t.Pixel = 0] = "Pixel", t[t.Line = 1] = "Line", t[t.Page = 2] = "Page", t))(Ze || {});
class Ms {
  constructor(e, i, r) {
    __publicField(this, "username");
    __publicField(this, "password");
    __publicField(this, "destination");
    __publicField(this, "proxyAddress");
    __publicField(this, "webSocketProtocols");
    __publicField(this, "serverDomain");
    __publicField(this, "authToken");
    __publicField(this, "desktopSize");
    __publicField(this, "extensions");
    this.username = e.username, this.password = e.password, this.proxyAddress = i.address, this.authToken = i.authToken, this.destination = r.destination, this.serverDomain = r.serverDomain, this.webSocketProtocols = r.webSocketProtocols ?? [], this.extensions = r.extensions, this.desktopSize = r.desktopSize;
  }
}
class Ps {
  /**
   * Creates a new ConfigBuilder instance.
   */
  constructor() {
    __publicField(this, "username", "");
    __publicField(this, "password", "");
    __publicField(this, "destination", "");
    __publicField(this, "proxyAddress", "");
    __publicField(this, "webSocketProtocols", []);
    __publicField(this, "serverDomain", "");
    __publicField(this, "authToken", "");
    __publicField(this, "desktopSize");
    __publicField(this, "extensions", []);
  }
  /**
   * Optional parameter
   *
   * @deprecated Pass credentials through the backend's credentials callback extension.
   * @param username - The username to use for authentication
   * @returns The builder instance for method chaining
   */
  withUsername(e) {
    return this.username = e, this;
  }
  /**
   * Optional parameter
   *
   * @deprecated Pass credentials through the backend's credentials callback extension.
   * @param password - The password for authentication
   * @returns The builder instance for method chaining
   */
  withPassword(e) {
    return this.password = e, this;
  }
  /**
   * Required parameter
   *
   * @param destination - The destination address to connect to
   * @returns The builder instance for method chaining
   */
  withDestination(e) {
    return this.destination = e, this;
  }
  /**
   * Required parameter
   *
   * @param proxyAddress - The address of the proxy server
   * @returns The builder instance for method chaining
   */
  withProxyAddress(e) {
    return this.proxyAddress = e, this;
  }
  /**
   * Optional parameter
   *
   * @param protocols - The WebSocket subprotocols offered during the opening handshake
   * @returns The builder instance for method chaining
   */
  withWebSocketProtocols(e) {
    return this.webSocketProtocols = [...e], this;
  }
  /**
   * Optional parameter
   *
   * @deprecated Pass the domain through the backend's credentials callback extension.
   * @param serverDomain - The server domain to connect to
   * @returns The builder instance for method chaining
   */
  withServerDomain(e) {
    return this.serverDomain = e, this;
  }
  /**
   * Required parameter
   *
   * @param authToken - JWT token to connect to the proxy
   * @returns The builder instance for method chaining
   */
  withAuthToken(e) {
    return this.authToken = e, this;
  }
  /**
   * Optional parameter
   *
   * @param ext - The extension
   * @returns The builder instance for method chaining
   */
  withExtension(e) {
    return this.extensions.push(e), this;
  }
  /**
   * Optional
   *
   * @param desktopSize - The desktop size configuration object
   * @returns The builder instance for method chaining
   */
  withDesktopSize(e) {
    return this.desktopSize = e, this;
  }
  /**
   * Builds a new Config instance.
   *
   * @throws {Error} If required parameters (destination, proxyAddress, authToken) are not set
   * @returns A new Config instance with the configured values
   */
  build() {
    if (this.destination === "")
      throw new Error("destination has to be specified");
    if (this.proxyAddress === "")
      throw new Error("proxy address has to be specified");
    if (this.authToken === "")
      throw new Error("authentication token has to be specified");
    const e = { username: this.username, password: this.password }, i = { address: this.proxyAddress, authToken: this.authToken }, r = {
      destination: this.destination,
      serverDomain: this.serverDomain,
      webSocketProtocols: this.webSocketProtocols,
      extensions: this.extensions,
      desktopSize: this.desktopSize
    };
    return new Ms(e, i, r);
  }
}
class Re {
  constructor() {
    __publicField(this, "subscribers");
    this.subscribers = [];
  }
  subscribe(e) {
    this.subscribers.push(e);
  }
  publish(e) {
    for (const i of this.subscribers)
      i(e);
  }
}
class Fs {
  constructor(e) {
    __publicField(this, "module");
    __publicField(this, "canvas");
    __publicField(this, "keyboardUnicodeMode", false);
    __publicField(this, "backendSupportsUnicodeKeyboardShortcuts");
    __publicField(this, "onRemoteClipboardChanged");
    __publicField(this, "onForceClipboardUpdate");
    __publicField(this, "onCanvasResized");
    __publicField(this, "onWarningCallback");
    __publicField(this, "onClipboardRemoteUpdate");
    __publicField(this, "fileTransferProvider");
    __publicField(this, "cursorHasOverride", false);
    __publicField(this, "lastCursorStyle", "default");
    __publicField(this, "enableClipboard", true);
    __publicField(this, "_autoClipboard", true);
    __publicField(this, "sessionStartedObservable", new Re());
    /// Published when the session ends: shut down, or its run() returned.
    __publicField(this, "sessionEndedObservable", new Re());
    __publicField(this, "resizeObservable", new Re());
    __publicField(this, "connectionGeneration", 0);
    __publicField(this, "session");
    __publicField(this, "modifierKeyPressed", []);
    __publicField(this, "mousePositionObservable", new Re());
    __publicField(this, "changeVisibilityObservable", new Re());
    __publicField(this, "scaleObservable", new Re());
    __publicField(this, "dynamicResizeObservable", new Re());
    this.module = e, L.info("Web bridge initialized.");
  }
  get autoClipboard() {
    return this._autoClipboard;
  }
  // If set to false, the clipboard will not be enabled and the callbacks will not be registered to the Rust side
  setEnableClipboard(e) {
    this.enableClipboard = e;
  }
  // If set to true, automatic clipboard synchronization with the server is enabled.
  //
  // If set to false, then the client must invoke `PublicAPI.saveRemoteClipboardData` and
  // `PublicAPI.sendClipboardData` to write to clipboard and to send clipboard data to the server.
  setEnableAutoClipboard(e) {
    this._autoClipboard = e;
  }
  /// Callback to set the local clipboard content to data received from the remote.
  setOnRemoteClipboardChanged(e) {
    this.onRemoteClipboardChanged = e;
  }
  /// Callback which is called when the remote requests a forced clipboard update (e.g. on
  /// clipboard initialization sequence)
  setOnForceClipboardUpdate(e) {
    this.onForceClipboardUpdate = e;
  }
  /// Callback which is called when the canvas is resized.
  setOnCanvasResized(e) {
    this.onCanvasResized = e;
  }
  /// Callback which is called when the warning event is emitted.
  setOnWarningCallback(e) {
    this.onWarningCallback = e;
  }
  /// Callback which is called when the clipboard remote update event is emitted.
  setOnClipboardRemoteUpdate(e) {
    this.onClipboardRemoteUpdate = e;
  }
  /**
   * Enable file transfer support. Must be called before connect().
   * Implicitly enables clipboard (required for file transfer protocol).
   *
   * @param provider - Protocol-specific file transfer provider (e.g., RdpFileTransferProvider)
   * @returns The same provider, for chaining
   */
  enableFileTransfer(e) {
    var _a2;
    return (_a2 = this.fileTransferProvider) == null ? void 0 : _a2.dispose(), this.fileTransferProvider = e, this.enableClipboard = true, e;
  }
  mouseIn(e) {
    if (!this.session) return;
    this.syncModifier(e);
    const r = [
      [1, 0],
      // left button
      [2, 2],
      // right button
      [4, 1]
      // middle button
    ].filter(([n]) => (e.buttons & n) === 0).map(([, n]) => this.module.DeviceEvent.mouseButtonReleased(n));
    r.length > 0 && this.doTransactionFromDeviceEvents(r);
  }
  mouseOut(e) {
    this.releaseAllInputs();
  }
  focusLost() {
    this.releaseAllInputs();
  }
  sendKeyboardEvent(e) {
    this.sendKeyboard(e);
  }
  shutdown() {
    var _a2;
    this.connectionGeneration++;
    const e = this.session;
    this.session = void 0, this.sessionEndedObservable.publish(null), (_a2 = this.fileTransferProvider) == null ? void 0 : _a2.dispose(), e == null ? void 0 : e.shutdown(), this.setVisibility(false);
  }
  mouseButtonState(e, i, r) {
    r && e.preventDefault();
    const n = i ? this.module.DeviceEvent.mouseButtonPressed : this.module.DeviceEvent.mouseButtonReleased;
    this.doTransactionFromDeviceEvents([n(e.button)]);
  }
  updateMousePosition(e) {
    this.doTransactionFromDeviceEvents([this.module.DeviceEvent.mouseMove(e.x, e.y)]), this.mousePositionObservable.publish(e);
  }
  configBuilder() {
    return new Ps();
  }
  async connect(e) {
    var _a2, _b2;
    const i = ++this.connectionGeneration, r = this.session;
    r && (this.session = void 0, this.sessionEndedObservable.publish(null), r.shutdown());
    const n = () => i === this.connectionGeneration && this.session !== void 0, s = new this.module.SessionBuilder();
    if (s.proxyAddress(e.proxyAddress), s.webSocketProtocols(e.webSocketProtocols ?? []), s.destination(e.destination), s.serverDomain(e.serverDomain), s.password(e.password), s.authToken(e.authToken), s.username(e.username), s.renderCanvas(this.canvas), s.setCursorStyleCallbackContext(this), s.setCursorStyleCallback(this.setCursorStyleCallback), e.extensions.forEach((c) => {
      s.extension(c);
    }), this.onRemoteClipboardChanged != null && this.enableClipboard && s.remoteClipboardChangedCallback((c) => {
      var _a3;
      n() && ((_a3 = this.onRemoteClipboardChanged) == null ? void 0 : _a3.call(this, c));
    }), this.onForceClipboardUpdate != null && this.enableClipboard && s.forceClipboardUpdateCallback(() => {
      var _a3;
      if (n()) return (_a3 = this.onForceClipboardUpdate) == null ? void 0 : _a3.call(this);
    }), this.fileTransferProvider != null && this.enableClipboard)
      for (const c of this.fileTransferProvider.getBuilderExtensions())
        s.extension(c);
    this.onCanvasResized != null && s.canvasResizedCallback(this.onCanvasResized), e.desktopSize != null && s.desktopSize(
      new this.module.DesktopSize(e.desktopSize.width, e.desktopSize.height)
    );
    const a = await s.connect();
    if (i !== this.connectionGeneration) {
      try {
        a.shutdown();
      } finally {
        (_a2 = a.free) == null ? void 0 : _a2.call(a);
      }
      throw new Error("The connection was replaced or closed.");
    }
    this.session = a, (_b2 = this.fileTransferProvider) == null ? void 0 : _b2.setSession(a), this.resizeObservable.publish({
      desktopSize: a.desktopSize(),
      sessionId: 0
    }), this.sessionStartedObservable.publish(null);
    const h = async () => {
      try {
        return L.info("Starting the session."), await a.run();
      } finally {
        n() && (this.session = void 0, this.sessionEndedObservable.publish(null), this.setVisibility(false));
      }
    };
    return {
      sessionId: 0,
      initialDesktopSize: a.desktopSize(),
      websocketPort: 0,
      run: h
    };
  }
  sendSpecialCombination(e) {
    switch (e) {
      case ce.CTRL_ALT_DEL:
        this.ctrlAltDel();
        break;
      case ce.META:
        this.sendMeta();
        break;
      case ce.CTRL_C:
        this.sendCtrlC();
        break;
      case ce.CTRL_V:
        this.sendCtrlV();
        break;
    }
  }
  rotation_unit_from_wheel_event(e) {
    switch (e.deltaMode) {
      case e.DOM_DELTA_PIXEL:
        return Ze.Pixel;
      case e.DOM_DELTA_LINE:
        return Ze.Line;
      case e.DOM_DELTA_PAGE:
        return Ze.Page;
      default:
        return Ze.Pixel;
    }
  }
  mouseWheel(e) {
    const i = e.deltaY !== 0, r = i ? e.deltaY : e.deltaX, n = this.rotation_unit_from_wheel_event(e);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.wheelRotations(i, -r, n)
    ]);
  }
  emitWarningEvent(e) {
    var _a2;
    (_a2 = this.onWarningCallback) == null ? void 0 : _a2.call(this, e);
  }
  emitClipboardRemoteUpdateEvent() {
    var _a2;
    (_a2 = this.onClipboardRemoteUpdate) == null ? void 0 : _a2.call(this);
  }
  setVisibility(e) {
    this.changeVisibilityObservable.publish(e);
  }
  setScale(e) {
    this.scaleObservable.publish(e);
  }
  /// Whether this session's component has the keyboard focus within the page, which can show several sessions.
  hasFocus() {
    var _a2;
    const e = (_a2 = this.canvas) == null ? void 0 : _a2.getRootNode();
    return e instanceof ShadowRoot ? e.host === document.activeElement : true;
  }
  setCanvas(e) {
    this.canvas = e;
  }
  resizeDynamic(e, i, r, n, s) {
    var _a2;
    this.dynamicResizeObservable.publish({ width: e, height: i }), (_a2 = this.session) == null ? void 0 : _a2.resize(e, i, r, n, s);
  }
  /// Triggered by the browser when local clipboard is updated. Clipboard backend should
  /// cache the content and send it to the server when it is requested.
  onClipboardChanged(e) {
    return (async () => {
      var _a2;
      await ((_a2 = this.session) == null ? void 0 : _a2.onClipboardPaste(e));
    })();
  }
  onClipboardChangedEmpty() {
    return (async () => {
      var _a2;
      await ((_a2 = this.session) == null ? void 0 : _a2.onClipboardPaste(new this.module.ClipboardData()));
    })();
  }
  setKeyboardUnicodeMode(e) {
    this.keyboardUnicodeMode = e;
  }
  setCursorStyleOverride(e) {
    e == null ? (this.canvas.style.cursor = this.lastCursorStyle, this.cursorHasOverride = false) : (this.canvas.style.cursor = e, this.cursorHasOverride = true);
  }
  invokeExtension(e) {
    var _a2;
    return (_a2 = this.session) == null ? void 0 : _a2.invokeExtension(e);
  }
  releaseAllInputs() {
    var _a2;
    (_a2 = this.session) == null ? void 0 : _a2.releaseAllInputs();
  }
  supportsUnicodeKeyboardShortcuts() {
    var _a2, _b2;
    return this.backendSupportsUnicodeKeyboardShortcuts !== void 0 ? this.backendSupportsUnicodeKeyboardShortcuts : ((_a2 = this.session) == null ? void 0 : _a2.supportsUnicodeKeyboardShortcuts) ? (this.backendSupportsUnicodeKeyboardShortcuts = (_b2 = this.session) == null ? void 0 : _b2.supportsUnicodeKeyboardShortcuts(), this.backendSupportsUnicodeKeyboardShortcuts) : true;
  }
  sendKeyboard(e) {
    e.preventDefault();
    let i, r;
    e.type === "keydown" ? (i = this.module.DeviceEvent.keyPressed, r = this.module.DeviceEvent.unicodePressed) : e.type === "keyup" && (i = this.module.DeviceEvent.keyReleased, r = this.module.DeviceEvent.unicodeReleased);
    let n = true;
    if (!this.supportsUnicodeKeyboardShortcuts()) {
      for (const h of ["Alt", "Control", "Meta", "AltGraph", "OS"])
        if (e.getModifierState(h)) {
          n = false;
          break;
        }
    }
    const s = e.code in jt, a = e.code in Ue;
    if (s && this.updateModifierKeyState(e), a && this.syncModifier(e), !e.repeat || !s && !a) {
      const h = wi(e.code), c = Number.isNaN(h);
      if (!this.keyboardUnicodeMode && i && !c) {
        this.doTransactionFromDeviceEvents([i(h)]);
        return;
      }
      if (this.keyboardUnicodeMode && r && i) {
        if (["Dead", "Unidentified"].indexOf(e.key) != -1)
          return;
        const p = wi(e.key);
        Number.isNaN(p) && e.key.length === 1 && !s && n ? this.doTransactionFromDeviceEvents([r(e.key)]) : c || this.doTransactionFromDeviceEvents([i(h)]);
        return;
      }
    }
  }
  setCursorStyleCallback(e, i, r, n) {
    let s;
    switch (e) {
      case "hidden": {
        s = "none";
        break;
      }
      case "default": {
        s = "default";
        break;
      }
      case "url": {
        if (i == null || r == null || n == null) {
          console.error("Invalid custom cursor parameters.");
          return;
        }
        const a = new Image();
        a.src = i;
        const h = Math.round(r), c = Math.round(n);
        s = `url(${i}) ${h} ${c}, default`;
        break;
      }
      default: {
        console.error(`Unsupported cursor style: ${e}.`);
        return;
      }
    }
    this.lastCursorStyle = s, this.cursorHasOverride || (this.canvas.style.cursor = s);
  }
  syncModifier(e) {
    var _a2;
    const i = e.getModifierState(Ue.CAPS_LOCK), r = e.getModifierState(Ue.NUM_LOCK), n = e.getModifierState(Ue.SCROLL_LOCK), s = e.getModifierState(Ue.KANA_MODE);
    (_a2 = this.session) == null ? void 0 : _a2.synchronizeLockKeys(
      n,
      r,
      i,
      s
    );
  }
  updateModifierKeyState(e) {
    const i = jt[e.code];
    this.modifierKeyPressed.indexOf(i) === -1 ? this.modifierKeyPressed.push(i) : e.type === "keyup" && this.modifierKeyPressed.splice(this.modifierKeyPressed.indexOf(i), 1);
  }
  doTransactionFromDeviceEvents(e) {
    var _a2;
    const i = new this.module.InputTransaction();
    e.forEach((r) => i.addEvent(r)), (_a2 = this.session) == null ? void 0 : _a2.applyInputs(i);
  }
  ctrlAltDel() {
    const e = parseInt("0x001D", 16), i = parseInt("0x0038", 16), r = parseInt("0xE053", 16);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.keyPressed(e),
      this.module.DeviceEvent.keyPressed(i),
      this.module.DeviceEvent.keyPressed(r),
      this.module.DeviceEvent.keyReleased(e),
      this.module.DeviceEvent.keyReleased(i),
      this.module.DeviceEvent.keyReleased(r)
    ]);
  }
  sendMeta() {
    const e = parseInt("0xE05B", 16);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.keyPressed(e),
      this.module.DeviceEvent.keyReleased(e)
    ]);
  }
  sendCtrlC() {
    const e = parseInt("0x001D", 16), i = parseInt("0x002E", 16);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.keyPressed(e),
      this.module.DeviceEvent.keyPressed(i),
      this.module.DeviceEvent.keyReleased(i),
      this.module.DeviceEvent.keyReleased(e)
    ]);
  }
  sendCtrlV() {
    const e = parseInt("0x001D", 16), i = parseInt("0x002F", 16);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.keyPressed(e),
      this.module.DeviceEvent.keyPressed(i),
      this.module.DeviceEvent.keyReleased(i),
      this.module.DeviceEvent.keyReleased(e)
    ]);
  }
}
class Ns {
  constructor(e, i) {
    __publicField(this, "remoteDesktopService");
    __publicField(this, "clipboardService");
    this.remoteDesktopService = e, this.clipboardService = i;
  }
  configBuilder() {
    return this.remoteDesktopService.configBuilder();
  }
  connect(e) {
    return L.info("Initializing connection."), this.remoteDesktopService.connect(e);
  }
  ctrlAltDel() {
    this.remoteDesktopService.sendSpecialCombination(ce.CTRL_ALT_DEL);
  }
  metaKey() {
    this.remoteDesktopService.sendSpecialCombination(ce.META);
  }
  ctrlC() {
    this.remoteDesktopService.sendSpecialCombination(ce.CTRL_C);
  }
  ctrlV() {
    this.remoteDesktopService.sendSpecialCombination(ce.CTRL_V);
  }
  // Keys for this session whether or not its canvas has the focus, for a host that routes the keyboard itself (the
  // same keys to several sessions, for one). Handled as the canvas's own: codes as scancodes, modifiers kept in sync.
  sendKeyboardEvent(e) {
    this.remoteDesktopService.sendKeyboardEvent(e);
  }
  setVisibility(e) {
    L.info(`Change component visibility to: ${e}`), this.remoteDesktopService.setVisibility(e);
  }
  setScale(e) {
    this.remoteDesktopService.setScale(e);
  }
  shutdown() {
    this.remoteDesktopService.shutdown();
  }
  setKeyboardUnicodeMode(e) {
    this.remoteDesktopService.setKeyboardUnicodeMode(e);
  }
  setCursorStyleOverride(e) {
    this.remoteDesktopService.setCursorStyleOverride(e);
  }
  resize(e, i, r, n, s) {
    this.remoteDesktopService.resizeDynamic(e, i, r, n, s);
  }
  setEnableClipboard(e) {
    this.remoteDesktopService.setEnableClipboard(e);
  }
  setEnableAutoClipboard(e) {
    this.remoteDesktopService.setEnableAutoClipboard(e);
  }
  setOnWarningCallback(e) {
    this.remoteDesktopService.setOnWarningCallback(e);
  }
  setOnClipboardRemoteUpdateCallback(e) {
    this.remoteDesktopService.setOnClipboardRemoteUpdate(e);
  }
  async saveRemoteClipboardData() {
    return await this.clipboardService.saveRemoteClipboardData();
  }
  async sendClipboardData() {
    return await this.clipboardService.sendClipboardData();
  }
  async setClipboardPaused(e) {
    return await this.clipboardService.setPaused(e);
  }
  invokeExtension(e) {
    return this.remoteDesktopService.invokeExtension(e);
  }
  enableFileTransfer(e) {
    const i = e.onUploadStarted, r = e.onUploadFinished;
    return e.onUploadStarted = () => {
      i == null ? void 0 : i(), this.clipboardService.suppressMonitoring();
    }, e.onUploadFinished = () => {
      this.clipboardService.resumeMonitoring(), r == null ? void 0 : r();
    }, this.remoteDesktopService.enableFileTransfer(e);
  }
  getExposedFunctions() {
    return {
      setVisibility: this.setVisibility.bind(this),
      configBuilder: this.configBuilder.bind(this),
      connect: this.connect.bind(this),
      onWarningCallback: this.setOnWarningCallback.bind(this),
      onClipboardRemoteUpdateCallback: this.setOnClipboardRemoteUpdateCallback.bind(this),
      setScale: this.setScale.bind(this),
      ctrlAltDel: this.ctrlAltDel.bind(this),
      metaKey: this.metaKey.bind(this),
      ctrlC: this.ctrlC.bind(this),
      ctrlV: this.ctrlV.bind(this),
      sendKeyboardEvent: this.sendKeyboardEvent.bind(this),
      shutdown: this.shutdown.bind(this),
      setKeyboardUnicodeMode: this.setKeyboardUnicodeMode.bind(this),
      setCursorStyleOverride: this.setCursorStyleOverride.bind(this),
      resize: this.resize.bind(this),
      setEnableClipboard: this.setEnableClipboard.bind(this),
      setEnableAutoClipboard: this.setEnableAutoClipboard.bind(this),
      hasRemoteClipboardData: () => this.clipboardService.hasRemoteClipboardData(),
      saveRemoteClipboardData: this.saveRemoteClipboardData.bind(this),
      sendClipboardData: this.sendClipboardData.bind(this),
      setClipboardPaused: this.setClipboardPaused.bind(this),
      invokeExtension: this.invokeExtension.bind(this),
      enableFileTransfer: this.enableFileTransfer.bind(this)
    };
  }
}
var H = /* @__PURE__ */ ((t) => (t[t.Full = 0] = "Full", t[t.TextOnly = 1] = "TextOnly", t[t.TextOnlyServerOnly = 2] = "TextOnlyServerOnly", t[t.None = 3] = "None", t))(H || {}), sr = /* @__PURE__ */ ((t) => (t[t.General = 0] = "General", t[t.WrongPassword = 1] = "WrongPassword", t[t.LogonFailure = 2] = "LogonFailure", t[t.AccessDenied = 3] = "AccessDenied", t[t.RDCleanPath = 4] = "RDCleanPath", t[t.ProxyConnect = 5] = "ProxyConnect", t[t.NegotiationFailure = 6] = "NegotiationFailure", t))(sr || {});
const Us = 100, ft = "application/x-ironrdp-remote-clipboard", et = "web " + ft;
async function It() {
  const [t] = await navigator.clipboard.read();
  if (!t) return { contents: {} };
  if (t.types.includes(et)) {
    const i = await t.getType(et);
    return i.size === 36 ? { marker: await i.text() } : null;
  }
  if (!t.types.some((i) => i.startsWith("text/") || i === "image/png")) return null;
  const e = {};
  for (const i of t.types) {
    const r = await t.getType(i);
    e[i] = i.startsWith("text/") ? await r.text() : new Uint8Array(await r.arrayBuffer());
  }
  return { contents: e };
}
function Bs(t, e) {
  const i = Object.keys(t);
  return i.length === Object.keys(e).length && i.every((r) => {
    const n = t[r], s = e[r];
    return typeof n == "string" ? n === s : s instanceof Uint8Array && n.length === s.length && n.every((a, h) => a === s[h]);
  });
}
function zs(t, e) {
  return !t || !e ? false : "marker" in t ? "marker" in e && t.marker === e.marker : "contents" in e && Bs(t.contents, e.contents);
}
const mi = /* @__PURE__ */ new WeakMap();
function Is(t) {
  let e = mi.get(t);
  return e || (e = {
    writing: false,
    writeRevision: 0,
    observed: { entry: { contents: {} }, remote: false },
    markerRefused: false,
    pending: /* @__PURE__ */ new Map()
  }, mi.set(t, e)), e;
}
function j(t, e = false) {
  throw {
    kind: () => sr.General,
    backtrace: () => t,
    clipboardWriteBusy: e
  };
}
class Ks {
  constructor(e, i) {
    __publicField(this, "remoteDesktopService");
    __publicField(this, "module");
    __publicField(this, "ClipboardApiSupported", H.None);
    __publicField(this, "shared", Is(document));
    __publicField(this, "lastSentObserved", null);
    __publicField(this, "lastSentClipboardData", null);
    __publicField(this, "clipboardDataToSave", null);
    __publicField(this, "lastClipboardMonitorLoopError", null);
    // When true, the clipboard monitoring loop skips reading/sending clipboard updates.
    // Used to prevent the monitoring loop from clobbering an active file upload's
    // FormatList with a text/image clipboard update.
    __publicField(this, "monitoringSuppressed", false);
    // Each component owns its monitoring lifecycle. Disposing it leaves other panes' monitors and pending copies alone.
    __publicField(this, "disposed", false);
    __publicField(this, "monitoringActive", false);
    __publicField(this, "monitoringGeneration", 0);
    // A queued write or retry can finish after a newer copy, pause or disconnect.
    __publicField(this, "remoteCopyRevision", 0);
    __publicField(this, "monitorTimer");
    // Aborting it removes the listener that restarts monitoring once the `clipboard-read` permission is granted.
    __publicField(this, "resumeOnGrant");
    __publicField(this, "readPermission", null);
    // While paused (see setPaused), the clipboard goes neither way.
    __publicField(this, "paused", false);
    // Whether the latest clipboard announced to the server is the one this side sent, as far as this side knows: the
    // server's own copies are known only by the content the session fetches of them.
    __publicField(this, "offeredLatest", false);
    // Whether pausing withdrew what this side had offered, which resuming offers again.
    __publicField(this, "withdrawn", false);
    this.remoteDesktopService = e, this.module = i;
  }
  /**
   * Suppress clipboard monitoring. While suppressed, the 100ms monitoring
   * loop will skip reading the local clipboard and sending updates to the
   * remote. This prevents the monitor from clobbering a file upload's
   * FormatList announcement with a text/image clipboard update.
   */
  suppressMonitoring() {
    this.monitoringSuppressed = true;
  }
  /**
   * Resume clipboard monitoring after a previous {@link suppressMonitoring} call.
   */
  resumeMonitoring() {
    this.monitoringSuppressed = false;
  }
  /**
   * Pauses the clipboard both ways, or resumes it: for a session that is only watched, say. While paused, the local
   * clipboard is neither read nor sent, and what the server's clipboard gets is dropped, not kept for later. Pausing
   * withdraws what this side offered the server, if it is still the latest there (the server is sent an empty
   * clipboard), so that a paste there gets nothing from here; a copy of the server's own since then is left alone.
   * Resuming offers the local clipboard again if pausing withdrew it, else only once it changes, as usual.
   */
  async setPaused(e) {
    if (e !== this.paused) {
      if (this.paused = e, !e) {
        this.withdrawn && (this.withdrawn = false, this.lastSentObserved = null);
        return;
      }
      this.clearRemoteCopy(), this.offeredLatest && (this.offeredLatest = false, this.withdrawn = true, this.lastSentClipboardData = null, await this.remoteDesktopService.onClipboardChangedEmpty());
    }
  }
  /**
   * Stops the monitoring loop and drops the clipboard write waiting for focus, until the next session starts.
   */
  stopMonitoring() {
    var _a2;
    this.monitoringGeneration++, this.monitoringActive = false, (_a2 = this.resumeOnGrant) == null ? void 0 : _a2.abort(), this.resumeOnGrant = void 0, clearTimeout(this.monitorTimer), this.monitorTimer = void 0, this.clearRemoteCopy(), this.lastSentObserved = null, this.lastSentClipboardData = null, this.lastClipboardMonitorLoopError = null, this.offeredLatest = false, this.withdrawn = false;
  }
  clearRemoteCopy() {
    this.remoteCopyRevision++, this.shared.pending.delete(this), this.clipboardDataToSave !== null && (this.clipboardDataToSave = null, this.remoteDesktopService.emitClipboardRemoteUpdateEvent());
  }
  hasRemoteClipboardData() {
    return this.clipboardDataToSave !== null;
  }
  /**
   * For when the component is destroyed: nothing is read from or written to the clipboard anymore.
   */
  dispose() {
    this.disposed = true, this.stopMonitoring();
  }
  async initClipboard() {
    if (!window.isSecureContext) {
      this.remoteDesktopService.emitWarningEvent("Clipboard is available only in secure contexts (HTTPS).");
      return;
    }
    if (navigator.clipboard != null && (navigator.clipboard.read != null && navigator.clipboard.write != null ? this.ClipboardApiSupported = H.Full : navigator.clipboard.readText != null ? (this.ClipboardApiSupported = H.TextOnly, this.remoteDesktopService.emitWarningEvent(
      "Clipboard is limited to text-only data types due to an outdated browser version!"
    )) : navigator.clipboard.writeText != null && (this.ClipboardApiSupported = H.TextOnlyServerOnly, this.remoteDesktopService.emitWarningEvent(
      "Clipboard reading is not supported and writing is limited to text-only data types due to an outdated browser version!"
    ))), this.ClipboardApiSupported === H.Full && (this.readPermission = await this.queryClipboardReadPermission(), !this.readPermission))
      if (/AppleWebKit\//.test(navigator.userAgent) && !/Chrome|Chromium|Android/.test(navigator.userAgent))
        this.remoteDesktopService.autoClipboard && (this.ClipboardApiSupported = H.TextOnly);
      else
        try {
          await navigator.clipboard.read();
        } catch {
          this.ClipboardApiSupported = H.TextOnly;
        }
    if (this.ClipboardApiSupported === H.None) {
      this.remoteDesktopService.emitWarningEvent(
        "Clipboard is not supported due to an outdated browser version!"
      );
      return;
    }
    this.disposed || (this.remoteDesktopService.sessionEndedObservable.subscribe(() => this.stopMonitoring()), this.remoteDesktopService.setOnForceClipboardUpdate(this.onForceClipboardUpdate.bind(this)), this.ClipboardApiSupported === H.Full ? this.remoteDesktopService.autoClipboard ? (this.remoteDesktopService.setOnRemoteClipboardChanged(this.onRemoteClipboardChangedAutoMode.bind(this)), this.remoteDesktopService.sessionStartedObservable.subscribe(() => {
      var _a2;
      this.disposed || (this.monitoringActive = true, ((_a2 = this.readPermission) == null ? void 0 : _a2.state) === "denied" ? this.resumeMonitoringOnceGranted(this.readPermission, this.monitoringGeneration) : this.scheduleOnMonitorClipboardUpdate());
    })) : this.remoteDesktopService.setOnRemoteClipboardChanged(
      this.onRemoteClipboardChangedManualMode.bind(this)
    ) : this.remoteDesktopService.setOnRemoteClipboardChanged(this.ffOnRemoteClipboardChanged.bind(this)));
  }
  // Copies clipboard content received from the server to the local clipboard.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async saveRemoteClipboardData() {
    const e = this.clipboardDataToSave;
    e === null && j("The server did not send the clipboard data."), this.shared.writing && j("A clipboard write is in progress.", true);
    try {
      await this.writeRemoteCopy(e);
    } catch (i) {
      j("Failed to write to the clipboard: " + i);
    }
  }
  async writeRemoteCopy(e, i) {
    const r = this.remoteCopyRevision;
    this.shared.writing = true;
    const n = ++this.shared.writeRevision;
    try {
      const s = {};
      let a;
      if (typeof e == "string")
        s["text/plain"] = e, await navigator.clipboard.writeText(e);
      else {
        const c = {};
        for (const p of e.items()) {
          const f = p.mimeType(), w = p.value();
          s[f] = w, c[f] = new Blob([w], { type: f });
        }
        a = await this.writeClipboardItem(c, r, i);
      }
      const h = a ? { marker: a } : { contents: s };
      this.shared.observed = { entry: h, remote: true };
      for (const c of this.shared.pending.values())
        c.waitingForWrite === n && (c.expected = this.shared.observed, c.waitingForWrite = void 0);
      r === this.remoteCopyRevision && (this.clipboardDataToSave = null);
    } finally {
      this.shared.writing = false;
      for (const s of this.shared.pending.keys())
        s.flushFocused();
    }
  }
  async writeClipboardItem(e, i, r) {
    var _a2;
    const n = !this.shared.markerRefused && Object.keys(e).length > 0 && typeof crypto.randomUUID == "function" && ((_a2 = ClipboardItem.supports) == null ? void 0 : _a2.call(ClipboardItem, et));
    if (n) {
      const s = crypto.randomUUID();
      try {
        const a = new ClipboardItem({ ...e, [et]: new Blob([s], { type: ft }) });
        return await navigator.clipboard.write([a]), s;
      } catch (a) {
        const h = a instanceof TypeError || a instanceof DOMException && (a.name === "NotSupportedError" || a.name === "DataError" || a.message.includes(ft)), c = () => !this.paused && !this.disposed && i === this.remoteCopyRevision && (r === void 0 || this.isFocused());
        if (!h || !c()) throw a;
        if (r !== void 0) {
          const p = this.shared.writeRevision, f = await this.readClipboardForWrite(r);
          if (!c() || this.shared.writeRevision !== p || this.shared.observed !== r || !this.observeClipboard(f)) throw a;
        }
        a.message.includes(ft) && (this.shared.markerRefused = true);
      }
    }
    await navigator.clipboard.write([new ClipboardItem(e)]), n && (this.shared.markerRefused = true);
  }
  // Sends local clipboard's content to the server.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async sendClipboardData() {
    const e = this.monitoringGeneration;
    if (this.paused && j("The clipboard is paused."), this.ClipboardApiSupported !== H.Full)
      return await this.ffSendClipboardData(e);
    const i = await navigator.clipboard.read().catch((s) => {
      j("Failed to read from the clipboard: " + s);
    });
    i.length == 0 && j("The clipboard has no data.");
    const r = i[0];
    r.types.some((s) => s.startsWith("text/") || s.startsWith("image/png")) || j("The clipboard has no data of supported type (text or image).");
    const n = new this.module.ClipboardData();
    for (const s of r.types) {
      if (s === et) continue;
      const a = s.startsWith("text/"), h = await r.getType(s);
      a ? n.addText(s, await h.text()) : n.addBinary(s, new Uint8Array(await h.arrayBuffer()));
    }
    (this.paused || this.disposed || e !== this.monitoringGeneration) && j("The clipboard is paused or the session has ended."), n.isEmpty() || (this.lastSentClipboardData = n, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(n));
  }
  scheduleOnMonitorClipboardUpdate() {
    clearTimeout(this.monitorTimer), this.monitorTimer = this.monitoringActive && !this.disposed ? setTimeout(() => {
      this.monitorTimer = void 0, this.onMonitorClipboard();
    }, Us) : void 0;
  }
  // With several sessions on a page, the automatic clipboard sync belongs to the one with the keyboard focus: the
  // others neither send the local clipboard nor overwrite it.
  isFocused() {
    return document.hasFocus() && this.remoteDesktopService.hasFocus();
  }
  // An unavailable read or superseded expectation returns undefined. An opaque item is a real observation (null).
  async readClipboardForWrite(e) {
    if (e !== this.shared.observed) return;
    const i = e.entry ?? void 0, r = () => {
      var _a2;
      return !this.monitoringSuppressed && ((_a2 = this.readPermission) == null ? void 0 : _a2.state) !== "denied" && (!this.resumeOnGrant || this.resumeOnGrant.signal.aborted);
    };
    if (!r()) return i;
    const n = this.remoteCopyRevision, s = this.shared.writeRevision, a = document.defaultView;
    let h = false;
    const c = () => {
      h = true;
    };
    a == null ? void 0 : a.addEventListener("blur", c, true);
    try {
      const p = await It().catch((w) => {
        var _a2;
        if (w instanceof DOMException && w.name === "NotAllowedError" && ((_a2 = this.readPermission) == null ? void 0 : _a2.state) !== "granted")
          return i;
      });
      if (!h) return p;
      if (!this.isFocused() || !r() || n !== this.remoteCopyRevision || s !== this.shared.writeRevision || e !== this.shared.observed) return;
      h = false;
      const f = await It();
      return h ? void 0 : f;
    } catch {
      return;
    } finally {
      a == null ? void 0 : a.removeEventListener("blur", c, true);
    }
  }
  // Call only after the read's focus, session and document state have been rechecked.
  // Publish a changed entry for every pane. Two opaque clipboard items can never establish a match.
  observeClipboard(e) {
    if (e === void 0) return false;
    const i = this.shared.observed.entry;
    return e !== null && (i === e || zs(i, e)) ? true : (this.shared.observed = { entry: e, remote: false }, false);
  }
  /** Write the latest automatic copy once its session has the focus and the previous write has settled. */
  async flushFocused() {
    const e = this.shared.pending.get(this);
    if (!e || e.checking) return;
    if (this.shared.writing || !this.isFocused()) {
      e.deferred = true;
      return;
    }
    const i = this.remoteCopyRevision;
    if (e.deferred) {
      const r = this.shared.writeRevision, n = this.shared.observed;
      e.checking = true;
      const s = await this.readClipboardForWrite(e.expected);
      if (e.checking = false, this.shared.pending.get(this) !== e || !this.isFocused()) return;
      if (this.shared.writing || this.shared.writeRevision !== r || this.shared.observed !== n)
        return this.flushFocused();
      if (!this.observeClipboard(s)) {
        this.shared.pending.delete(this), this.offerRemoteCopy(e.data);
        return;
      }
    }
    this.shared.pending.delete(this);
    try {
      await this.writeRemoteCopy(e.data, e.expected);
    } catch {
      i === this.remoteCopyRevision && this.offerRemoteCopy(e.data);
    }
  }
  offerRemoteCopy(e) {
    this.clipboardDataToSave = e, this.remoteDesktopService.emitClipboardRemoteUpdateEvent();
  }
  // This callback is required to send initial clipboard state if available.
  async onForceClipboardUpdate() {
    try {
      if (this.disposed)
        return;
      this.lastSentClipboardData && !this.paused ? (this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(this.lastSentClipboardData)) : (this.withdrawn || (this.withdrawn = this.paused && this.lastSentClipboardData !== null), this.offeredLatest = false, await this.remoteDesktopService.onClipboardChangedEmpty());
    } catch (e) {
      console.error("Failed to send initial clipboard state: " + e);
    }
  }
  // The server copied something of its own: the latest there is no longer this side's, and nothing of this side's is
  // to be offered again on resuming. True when the copy is to be dropped: while paused.
  serverCopied() {
    return this.clearRemoteCopy(), this.offeredLatest = false, this.withdrawn = false, this.paused || this.disposed;
  }
  // This callback is required to update client clipboard state when remote side has changed.
  onRemoteClipboardChangedManualMode(e) {
    this.serverCopied() || e.isEmpty() || this.offerRemoteCopy(e);
  }
  // This callback is required to update client clipboard state when remote side has changed.
  onRemoteClipboardChangedAutoMode(e) {
    this.serverCopied() || e.isEmpty() || (this.shared.pending.set(this, {
      data: e,
      expected: this.shared.observed,
      waitingForWrite: this.shared.writing ? this.shared.writeRevision : void 0,
      deferred: this.shared.writing || !this.isFocused(),
      checking: false
    }), queueMicrotask(() => this.flushFocused()));
  }
  isCurrentMonitor(e) {
    return !this.disposed && this.monitoringActive && e === this.monitoringGeneration;
  }
  // Called periodically to monitor clipboard changes
  async onMonitorClipboard() {
    var _a2;
    const e = this.monitoringGeneration, i = this.shared.writeRevision, r = this.shared.observed, n = this.remoteCopyRevision;
    let s = false;
    try {
      if (!this.isCurrentMonitor(e) || this.monitoringSuppressed || this.paused || this.shared.writing || !this.isFocused())
        return;
      const a = await It();
      if (!this.isCurrentMonitor(e) || this.monitoringSuppressed || this.paused || !this.isFocused() || this.shared.writing || i !== this.shared.writeRevision || this.shared.observed !== r || n !== this.remoteCopyRevision) return;
      const h = this.observeClipboard(a);
      if (!a || "marker" in a || h && r.remote) {
        this.lastSentObserved = null;
        return;
      }
      if (h && ((_a2 = this.shared.pending.get(this)) == null ? void 0 : _a2.expected) === this.shared.observed || this.lastSentObserved === this.shared.observed) return;
      this.lastSentObserved = this.shared.observed;
      const c = new this.module.ClipboardData();
      for (const [p, f] of Object.entries(a.contents))
        p.startsWith("text/") && typeof f == "string" ? c.addText(p, f) : p.startsWith("image/") && f instanceof Uint8Array && c.addBinary(p, f);
      c.isEmpty() || (this.lastSentClipboardData = c, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(c));
    } catch (a) {
      if (!this.isCurrentMonitor(e))
        return;
      if (a instanceof DOMException && a.name === "NotAllowedError" && document.hasFocus()) {
        const h = await this.queryClipboardReadPermission();
        if (!this.isCurrentMonitor(e))
          return;
        if (this.readPermission = h, (h == null ? void 0 : h.state) !== "granted") {
          console.warn(`Clipboard monitoring disabled: ${a.message}`), h != null && this.resumeMonitoringOnceGranted(h, e), s = true;
          return;
        }
      }
      a instanceof Error && ((this.lastClipboardMonitorLoopError === null || this.lastClipboardMonitorLoopError.toString() !== a.toString()) && console.error("Clipboard monitoring error: " + a), this.lastClipboardMonitorLoopError = a);
    } finally {
      !s && this.isCurrentMonitor(e) && this.scheduleOnMonitorClipboardUpdate();
    }
  }
  // `null` where the Permissions API doesn't know `clipboard-read` (e.g. Firefox).
  async queryClipboardReadPermission() {
    try {
      return await navigator.permissions.query({ name: "clipboard-read" });
    } catch {
      return null;
    }
  }
  // Restarts monitoring when the user grants the permission (e.g. in the site settings), without a page reload.
  resumeMonitoringOnceGranted(e, i) {
    var _a2;
    (_a2 = this.resumeOnGrant) == null ? void 0 : _a2.abort();
    const r = new AbortController();
    this.resumeOnGrant = r, e.addEventListener(
      "change",
      () => {
        !this.isCurrentMonitor(i) || e.state !== "granted" || (r.abort(), this.scheduleOnMonitorClipboardUpdate());
      },
      { signal: r.signal }
    );
  }
  // Firefox v126 and below does not support `navigator.clipboard.read` and `navigator.clipboard.write`.
  // So, we need to define specific methods to handle text-only clipboard.
  //
  // Also, Firefox v124 and below does not support `navigator.clipboard.readText`.
  // Because of this, we cannot read the data from the clipboard at all.
  // This function is required to retrieve the text data from the `ClipboardData`.
  ffRetrieveTextData(e) {
    for (const i of e.items())
      if (i.mimeType().startsWith("text/")) {
        const r = i.value();
        if (typeof r == "string") return r;
      }
    return "";
  }
  // Firefox specific function.
  // This callback is required to update client clipboard state when remote side has changed.
  ffOnRemoteClipboardChanged(e) {
    if (this.serverCopied())
      return;
    const i = this.ffRetrieveTextData(e);
    i !== "" && this.offerRemoteCopy(i);
  }
  // Firefox specific function. We are using text-only clipboard API here.
  //
  // Sends local clipboard's content to the server.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async ffSendClipboardData(e) {
    this.ClipboardApiSupported !== H.TextOnly && j("The browser does not support clipboard read.");
    const i = await navigator.clipboard.readText().catch((n) => {
      j("Failed to read from the clipboard: " + n);
    });
    i.length == 0 && j("The clipboard has no data.");
    const r = new this.module.ClipboardData();
    r.addText("text/plain", i), (this.paused || this.disposed || e !== this.monitoringGeneration) && j("The clipboard is paused or the session has ended."), r.isEmpty() || (this.lastSentClipboardData = r, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(r));
  }
}
function nr() {
  return { x: window.innerWidth, y: window.innerHeight };
}
function gi(t) {
  if (t) {
    const e = t.getBoundingClientRect();
    if (e.width > 0 && e.height > 0)
      return { x: e.right, y: e.bottom };
  }
  return nr();
}
var Ws = (t, e) => e(t, true), Vs = (t, e) => e(t, false), qs = (t) => t.preventDefault(), Gs = /* @__PURE__ */ hs('<div class="svelte-1v9cu6x"><div><div class="screen-viewer svelte-1v9cu6x"><canvas id="renderer" tabindex="0" class="svelte-1v9cu6x"></canvas></div></div></div>');
const js = {
  hash: "svelte-1v9cu6x",
  code: `.screen-wrapper.svelte-1v9cu6x {position:relative;}.capturing-inputs.svelte-1v9cu6x {outline:1px solid rgba(0, 97, 166, 0.7);outline-offset:-1px;}canvas.svelte-1v9cu6x {
        /* Not inline: an inline canvas sits on a text baseline, so its line box runs a few pixels past it. */display:block;width:100%;height:100%;}.svelte-1v9cu6x::selection {background-color:transparent;}.screen-wrapper.hidden.svelte-1v9cu6x {pointer-events:none !important;position:absolute !important;visibility:hidden;height:100%;width:100%;transform:translate(-100%, -100%);}`
};
function or(t, e) {
  Hi(e, true), bs(t, js);
  let i = lt(e, "scale"), r = lt(e, "verbose"), n = lt(e, "flexcenter"), s = lt(e, "module"), a = Pt(false), h = () => {
    var _a2, _b2;
    return L.info(`
            capturingInputs: ${document.activeElement === f}
            current active element: ${document.activeElement}
        `), ((_b2 = (_a2 = document.activeElement) == null ? void 0 : _a2.shadowRoot) == null ? void 0 : _b2.firstElementChild) === c;
  }, c, p, f, w = Pt(""), o = Pt(""), u = new Fs(s()), l = new Ks(u, s()), d = new Ns(u, l), b = me.Fit, O = false, A;
  function m(v) {
    h() && We(v);
  }
  function y() {
    fe(), it(), window.addEventListener("keydown", m, false), window.addEventListener("keyup", m, false), window.addEventListener("focus", Se), window.addEventListener("focusin", Se), window.addEventListener("blur", pe), document.addEventListener("visibilitychange", Pe);
  }
  function $() {
    n() === "true" && (c.style.flexGrow = "", c.style.display = "", c.style.justifyContent = "", c.style.alignItems = "");
  }
  function M(v) {
    n() === "true" && (c.style.flexGrow = "1", c.style.display = "flex", c.style.justifyContent = "center", c.style.alignItems = "center");
  }
  function ee(v, R, P) {
    let T = `height: ${v}; width: ${R}`;
    T = `${T}; max-height: ${v}; max-width: ${R}; min-height: ${v}; min-width: ${R}`, q(w, Te(T));
  }
  function ae(v, R, P) {
    q(o, `height: ${v}; width: ${R}; overflow: ${P}`);
  }
  const Ee = (v) => {
    te(i());
  };
  function fe() {
    u.resizeObservable.subscribe((v) => {
      L.info(`Resize canvas to: ${v.desktopSize.width}x${v.desktopSize.height}`), f.width = v.desktopSize.width, f.height = v.desktopSize.height, te(i());
    });
  }
  function it() {
    window.addEventListener("resize", Ee), u.scaleObservable.subscribe((v) => {
      L.info("Change scale!"), te(v);
    }), u.dynamicResizeObservable.subscribe((v) => {
      L.info(`Dynamic resize!, width: ${v.width}, height: ${v.height}`), ee(v.height.toString() + "px", v.width.toString() + "px");
    }), u.changeVisibilityObservable.subscribe((v) => {
      q(a, Te(v)), v && (ae("100%", "100%", "hidden"), clearTimeout(A), A = setTimeout(() => te(i()), 150));
    });
  }
  function rt() {
    te(b);
  }
  function te(v) {
    if (!O && ($(), N(a)))
      switch (v) {
        case "fit":
        case me.Fit:
          L.info("Size to fit"), b = me.Fit, i("fit"), At();
          break;
        case "full":
        case me.Full:
          L.info("Size to full"), b = me.Full, Ae(), i("full");
          break;
        case "real":
        case me.Real:
          L.info("Size to real"), b = me.Real, $e(), i("real");
          break;
      }
  }
  function Ae() {
    const v = nr(), R = v.x, P = v.y;
    let T = f.width, K = f.height;
    const B = Math.min(R / f.width, P / f.height);
    T = T * B, K = K * B, ae(`${P}px`, `${R}px`, "hidden"), T = T > 0 ? T : 0, K = K > 0 ? K : 0, ee(`${K}px`, `${T}px`);
  }
  function At(v = false) {
    const R = gi(e.$$host), P = p.getBoundingClientRect(), T = R.x - P.x, K = R.y - P.y;
    let B = f.width, le = f.height;
    if (!v || T < f.width || K < f.height) {
      const we = Math.min(T / f.width, K / f.height);
      B = B * we, le = le * we;
    }
    B = B > 0 ? B : 0, le = le > 0 ? le : 0, ae("initial", "initial", "hidden"), ee(`${le}px`, `${B}px`), M();
  }
  function $e() {
    const v = gi(e.$$host), R = p.getBoundingClientRect(), P = v.x - R.x, T = v.y - R.y;
    P < f.width || T < f.height ? ae(`${Math.min(T, f.height)}px`, `${Math.min(P, f.width)}px`, "auto") : ae("initial", "initial", "initial"), ee(`${f.height}px`, `${f.width}px`), M();
  }
  function Le(v) {
    const R = f == null ? void 0 : f.getBoundingClientRect(), P = (f == null ? void 0 : f.width) / R.width, T = (f == null ? void 0 : f.height) / R.height, K = {
      x: Math.round((v.clientX - R.left) * P),
      y: Math.round((v.clientY - R.top) * T)
    };
    u.updateMousePosition(K);
  }
  function Ke(v, R) {
    u.mouseButtonState(v, R, true);
  }
  function st(v) {
    u.mouseWheel(v);
  }
  function $t(v) {
    f.focus({ preventScroll: true }), u.mouseIn(v);
  }
  function Me(v) {
    u.mouseOut(v);
  }
  function We(v) {
    return u.sendKeyboardEvent(v), true;
  }
  async function Ve() {
    L.info("Start canvas initialization..."), f.width = 800, f.height = 600, u.setCanvas(f), u.setOnCanvasResized(rt), y();
  }
  function qe() {
    let v = {
      irgUserInteraction: d.getExposedFunctions()
    };
    L.info("Component ready"), L.info("Dispatching ready event"), c.dispatchEvent(new CustomEvent("ready", {
      detail: v,
      bubbles: true,
      composed: true
    }));
  }
  function Se() {
    l.flushFocused();
  }
  function pe() {
    u.focusLost();
  }
  function Pe() {
    document.visibilityState === "hidden" && u.focusLost();
  }
  tr(async () => {
    if (L.verbose = r() === "true", L.info("Dom ready"), await Ve(), !O) {
      try {
        await l.initClipboard();
      } catch (v) {
        L.error("Clipboard initialization failed: " + v);
      }
      O || qe();
    }
  }), gs(() => {
    O = true, clearTimeout(A), l.dispose(), window.removeEventListener("resize", Ee), window.removeEventListener("keydown", m, false), window.removeEventListener("keyup", m, false), window.removeEventListener("focus", Se), window.removeEventListener("focusin", Se), window.removeEventListener("blur", pe), document.removeEventListener("visibilitychange", Pe);
  });
  var ie = Gs(), be = Nt(ie);
  let ve;
  var De = Nt(be), I = Nt(De);
  return I.__mousemove = Le, I.__mousedown = [Ws, Ke], I.__mouseup = [Vs, Ke], I.__contextmenu = [qs], Ut(I, (v) => f = v, () => f), Ft(De), Ft(be), Ut(be, (v) => p = v, () => p), Ft(ie), Ut(ie, (v) => c = v, () => c), es(() => {
    ve = ws(be, 1, `screen-wrapper scale-${i() ?? ""}`, "svelte-1v9cu6x", ve, {
      hidden: !N(a),
      "capturing-inputs": h
    }), ci(be, "style", N(o)), ci(De, "style", N(w));
  }), at("mouseleave", I, (v) => {
    Me(v);
  }), at("mouseenter", I, (v) => {
    $t(v);
  }), at("wheel", I, st), at("selectstart", I, (v) => {
    v.preventDefault();
  }), Ji(t, ie), Yi({
    get scale() {
      return i();
    },
    set scale(v) {
      i(v), He();
    },
    get verbose() {
      return r();
    },
    set verbose(v) {
      r(v), He();
    },
    get flexcenter() {
      return n();
    },
    set flexcenter(v) {
      n(v), He();
    },
    get module() {
      return s();
    },
    set module(v) {
      s(v), He();
    }
  });
}
ds([
  "mousemove",
  "mousedown",
  "mouseup",
  "contextmenu"
]);
customElements.define("iron-remote-desktop", Cs(
  or,
  {
    scale: {},
    verbose: {},
    flexcenter: {},
    module: {}
  },
  [],
  [],
  false,
  (t) => class extends t {
    constructor() {
      super(), this.attachShadow({ mode: "open", delegatesFocus: true });
    }
  }
));
const Hs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: or
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ms as Config,
  Ps as ConfigBuilder,
  Hs as default
};
