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
const sr = 2, nr = "[", or = "]", Qe = {}, W = Symbol(), ii = false, J = 2, vi = 4, kt = 8, Gt = 16, _e = 32, Ie = 64, pt = 128, Y = 256, bt = 512, H = 1024, Ce = 2048, We = 4096, vt = 8192, St = 16384, ar = 32768, lr = 65536, ur = 1 << 19, mi = 1 << 20, dt = Symbol("$state"), dr = Symbol("legacy props");
var wi = Array.isArray, cr = Array.prototype.indexOf, hr = Array.from, mt = Object.keys, wt = Object.defineProperty, ze = Object.getOwnPropertyDescriptor, fr = Object.getOwnPropertyDescriptors, pr = Object.prototype, br = Array.prototype, gi = Object.getPrototypeOf;
function yi(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
let tt = [], zt = [];
function xi() {
  var t = tt;
  tt = [], yi(t);
}
function vr() {
  var t = zt;
  zt = [], yi(t);
}
function Ht(t) {
  tt.length === 0 && queueMicrotask(xi), tt.push(t);
}
function ri() {
  tt.length > 0 && xi(), zt.length > 0 && vr();
}
function _i(t) {
  return t === this.v;
}
function mr(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function wr(t) {
  return !mr(t, this.v);
}
function gr(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function yr() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function xr(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function _r() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Cr() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Er() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function kr() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Sr() {
  throw new Error("https://svelte.dev/e/state_unsafe_local_read");
}
function Dr() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
let Tr = false;
function ne(t, e) {
  var i = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: _i,
    rv: 0,
    wv: 0
  };
  return i;
}
function Mt(t) {
  return /* @__PURE__ */ Rr(ne(t));
}
// @__NO_SIDE_EFFECTS__
function Ci(t, e = false) {
  const i = ne(t);
  return e || (i.equals = wr), i;
}
// @__NO_SIDE_EFFECTS__
function Rr(t) {
  return k !== null && !Z && (k.f & J) !== 0 && (oe === null ? Mr([t]) : oe.push(t)), t;
}
function G(t, e) {
  return k !== null && !Z && Gi() && (k.f & (J | Gt)) !== 0 && // If the source was created locally within the current derived, then
  // we allow the mutation.
  (oe === null || !oe.includes(t)) && Dr(), Or(t, e);
}
function Or(t, e) {
  return t.equals(e) || (t.v, t.v = e, t.wv = Mi(), Ei(t, Ce), D !== null && (D.f & H) !== 0 && (D.f & (_e | Ie)) === 0 && (de === null ? Pr([t]) : de.push(t))), e;
}
function Ei(t, e) {
  var i = t.reactions;
  if (i !== null)
    for (var r = i.length, s = 0; s < r; s++) {
      var n = i[s], d = n.f;
      (d & Ce) === 0 && (he(n, e), (d & (H | Y)) !== 0 && ((d & J) !== 0 ? Ei(
        /** @type {Derived} */
        n,
        We
      ) : Zt(
        /** @type {Effect} */
        n
      )));
    }
}
// @__NO_SIDE_EFFECTS__
function ki(t) {
  var e = J | Ce, i = k !== null && (k.f & J) !== 0 ? (
    /** @type {Derived} */
    k
  ) : null;
  return D === null || i !== null && (i.f & Y) !== 0 ? e |= Y : D.f |= mi, {
    ctx: B,
    deps: null,
    effects: null,
    equals: _i,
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
function Si(t) {
  var e = t.effects;
  if (e !== null) {
    t.effects = null;
    for (var i = 0; i < e.length; i += 1)
      xe(
        /** @type {Effect} */
        e[i]
      );
  }
}
function Ar(t) {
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
function $r(t) {
  var e, i = D;
  ye(Ar(t));
  try {
    Si(t), e = Fi(t);
  } finally {
    ye(i);
  }
  return e;
}
function Di(t) {
  var e = $r(t), i = (we || (t.f & Y) !== 0) && t.deps !== null ? We : H;
  he(t, i), t.equals(e) || (t.v = e, t.wv = Mi());
}
function jt(t) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let Q = false;
function at(t) {
  Q = t;
}
let I;
function gt(t) {
  if (t === null)
    throw jt(), Qe;
  return I = t;
}
function Ti() {
  return gt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Dt(I)
  );
}
function Pt(t) {
  if (Q) {
    if (/* @__PURE__ */ Dt(I) !== null)
      throw jt(), Qe;
    I = t;
  }
}
function De(t, e = null, i) {
  if (typeof t != "object" || t === null || dt in t)
    return t;
  const r = gi(t);
  if (r !== pr && r !== br)
    return t;
  var s = /* @__PURE__ */ new Map(), n = wi(t), d = ne(0);
  n && s.set("length", ne(
    /** @type {any[]} */
    t.length
  ));
  var c;
  return new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(h, p, b) {
        (!("value" in b) || b.configurable === false || b.enumerable === false || b.writable === false) && Er();
        var m = s.get(p);
        return m === void 0 ? (m = ne(b.value), s.set(p, m)) : G(m, De(b.value, c)), true;
      },
      deleteProperty(h, p) {
        var b = s.get(p);
        if (b === void 0)
          p in h && s.set(p, ne(W));
        else {
          if (n && typeof p == "string") {
            var m = (
              /** @type {Source<number>} */
              s.get("length")
            ), o = Number(p);
            Number.isInteger(o) && o < m.v && G(m, o);
          }
          G(b, W), si(d);
        }
        return true;
      },
      get(h, p, b) {
        var _a2;
        if (p === dt)
          return t;
        var m = s.get(p), o = p in h;
        if (m === void 0 && (!o || ((_a2 = ze(h, p)) == null ? void 0 : _a2.writable)) && (m = ne(De(o ? h[p] : W, c)), s.set(p, m)), m !== void 0) {
          var l = U(m);
          return l === W ? void 0 : l;
        }
        return Reflect.get(h, p, b);
      },
      getOwnPropertyDescriptor(h, p) {
        var b = Reflect.getOwnPropertyDescriptor(h, p);
        if (b && "value" in b) {
          var m = s.get(p);
          m && (b.value = U(m));
        } else if (b === void 0) {
          var o = s.get(p), l = o == null ? void 0 : o.v;
          if (o !== void 0 && l !== W)
            return {
              enumerable: true,
              configurable: true,
              value: l,
              writable: true
            };
        }
        return b;
      },
      has(h, p) {
        var _a2;
        if (p === dt)
          return true;
        var b = s.get(p), m = b !== void 0 && b.v !== W || Reflect.has(h, p);
        if (b !== void 0 || D !== null && (!m || ((_a2 = ze(h, p)) == null ? void 0 : _a2.writable))) {
          b === void 0 && (b = ne(m ? De(h[p], c) : W), s.set(p, b));
          var o = U(b);
          if (o === W)
            return false;
        }
        return m;
      },
      set(h, p, b, m) {
        var _a2;
        var o = s.get(p), l = p in h;
        if (n && p === "length")
          for (var a = b; a < /** @type {Source<number>} */
          o.v; a += 1) {
            var u = s.get(a + "");
            u !== void 0 ? G(u, W) : a in h && (u = ne(W), s.set(a + "", u));
          }
        o === void 0 ? (!l || ((_a2 = ze(h, p)) == null ? void 0 : _a2.writable)) && (o = ne(void 0), G(o, De(b, c)), s.set(p, o)) : (l = o.v !== W, G(o, De(b, c)));
        var f = Reflect.getOwnPropertyDescriptor(h, p);
        if ((f == null ? void 0 : f.set) && f.set.call(m, b), !l) {
          if (n && typeof p == "string") {
            var O = (
              /** @type {Source<number>} */
              s.get("length")
            ), A = Number(p);
            Number.isInteger(A) && A >= O.v && G(O, A + 1);
          }
          si(d);
        }
        return true;
      },
      ownKeys(h) {
        U(d);
        var p = Reflect.ownKeys(h).filter((o) => {
          var l = s.get(o);
          return l === void 0 || l.v !== W;
        });
        for (var [b, m] of s)
          m.v !== W && !(b in h) && p.push(b);
        return p;
      },
      setPrototypeOf() {
        kr();
      }
    }
  );
}
function si(t, e = 1) {
  G(t, t.v + e);
}
var ni, Ri, Oi, Ai;
function It() {
  if (ni === void 0) {
    ni = window, Ri = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype;
    Oi = ze(e, "firstChild").get, Ai = ze(e, "nextSibling").get, t.__click = void 0, t.__className = void 0, t.__attributes = null, t.__styles = null, t.__e = void 0, Text.prototype.__t = void 0;
  }
}
function $i(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function yt(t) {
  return Oi.call(t);
}
// @__NO_SIDE_EFFECTS__
function Dt(t) {
  return Ai.call(t);
}
function Ft(t, e) {
  if (!Q)
    return /* @__PURE__ */ yt(t);
  var i = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ yt(I)
  );
  return i === null && (i = I.appendChild($i())), gt(i), i;
}
function Lr(t) {
  t.textContent = "";
}
let ct = false, xt = false, _t = null, ht = false, Yt = false;
function oi(t) {
  Yt = t;
}
let et = [];
let k = null, Z = false;
function ge(t) {
  k = t;
}
let D = null;
function ye(t) {
  D = t;
}
let oe = null;
function Mr(t) {
  oe = t;
}
let N = null, q = 0, de = null;
function Pr(t) {
  de = t;
}
let Li = 1, Ct = 0, we = false;
function Mi() {
  return ++Li;
}
function Tt(t) {
  var _a2;
  var e = t.f;
  if ((e & Ce) !== 0)
    return true;
  if ((e & We) !== 0) {
    var i = t.deps, r = (e & Y) !== 0;
    if (i !== null) {
      var s, n, d = (e & bt) !== 0, c = r && D !== null && !we, h = i.length;
      if (d || c) {
        var p = (
          /** @type {Derived} */
          t
        ), b = p.parent;
        for (s = 0; s < h; s++)
          n = i[s], (d || !((_a2 = n == null ? void 0 : n.reactions) == null ? void 0 : _a2.includes(p))) && (n.reactions ?? (n.reactions = [])).push(p);
        d && (p.f ^= bt), c && b !== null && (b.f & Y) === 0 && (p.f ^= Y);
      }
      for (s = 0; s < h; s++)
        if (n = i[s], Tt(
          /** @type {Derived} */
          n
        ) && Di(
          /** @type {Derived} */
          n
        ), n.wv > t.wv)
          return true;
    }
    (!r || D !== null && !we) && he(t, H);
  }
  return false;
}
function Fr(t, e) {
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
  throw ct = false, t;
}
function Nr(t) {
  return (t.f & St) === 0 && (t.parent === null || (t.parent.f & pt) === 0);
}
function Rt(t, e, i, r) {
  if (ct) {
    if (i === null && (ct = false), Nr(e))
      throw t;
    return;
  }
  i !== null && (ct = true);
  {
    Fr(t, e);
    return;
  }
}
function Pi(t, e, i = true) {
  var r = t.reactions;
  if (r !== null)
    for (var s = 0; s < r.length; s++) {
      var n = r[s];
      (n.f & J) !== 0 ? Pi(
        /** @type {Derived} */
        n,
        e,
        false
      ) : e === n && (i ? he(n, Ce) : (n.f & H) !== 0 && he(n, We), Zt(
        /** @type {Effect} */
        n
      ));
    }
}
function Fi(t) {
  var _a2;
  var e = N, i = q, r = de, s = k, n = we, d = oe, c = B, h = Z, p = t.f;
  N = /** @type {null | Value[]} */
  null, q = 0, de = null, we = (p & Y) !== 0 && (Z || !ht || k === null), k = (p & (_e | Ie)) === 0 ? t : null, oe = null, ai(t.ctx), Z = false, Ct++;
  try {
    var b = (
      /** @type {Function} */
      (0, t.fn)()
    ), m = t.deps;
    if (N !== null) {
      var o;
      if (Et(t, q), m !== null && q > 0)
        for (m.length = q + N.length, o = 0; o < N.length; o++)
          m[q + o] = N[o];
      else
        t.deps = m = N;
      if (!we)
        for (o = q; o < m.length; o++)
          ((_a2 = m[o]).reactions ?? (_a2.reactions = [])).push(t);
    } else m !== null && q < m.length && (Et(t, q), m.length = q);
    if (Gi() && de !== null && !Z && m !== null && (t.f & (J | We | Ce)) === 0)
      for (o = 0; o < /** @type {Source[]} */
      de.length; o++)
        Pi(
          de[o],
          /** @type {Effect} */
          t
        );
    return s !== null && Ct++, b;
  } finally {
    N = e, q = i, de = r, k = s, we = n, oe = d, ai(c), Z = h;
  }
}
function Ur(t, e) {
  let i = e.reactions;
  if (i !== null) {
    var r = cr.call(i, t);
    if (r !== -1) {
      var s = i.length - 1;
      s === 0 ? i = e.reactions = null : (i[r] = i[s], i.pop());
    }
  }
  i === null && (e.f & J) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (N === null || !N.includes(e)) && (he(e, We), (e.f & (Y | bt)) === 0 && (e.f ^= bt), Si(
    /** @type {Derived} **/
    e
  ), Et(
    /** @type {Derived} **/
    e,
    0
  ));
}
function Et(t, e) {
  var i = t.deps;
  if (i !== null)
    for (var r = e; r < i.length; r++)
      Ur(t, i[r]);
}
function Xt(t) {
  var e = t.f;
  if ((e & St) === 0) {
    he(t, H);
    var i = D, r = B, s = ht;
    D = t, ht = true;
    try {
      (e & Gt) !== 0 ? Jr(t) : zi(t), Bi(t);
      var n = Fi(t);
      t.teardown = typeof n == "function" ? n : null, t.wv = Li;
      var d = t.deps, c;
      ii && Tr && t.f & Ce;
    } catch (h) {
      Rt(h, t, i, r || t.ctx);
    } finally {
      ht = s, D = i;
    }
  }
}
function Br() {
  try {
    _r();
  } catch (t) {
    if (_t !== null)
      Rt(t, _t, null);
    else
      throw t;
  }
}
function Ni() {
  try {
    for (var t = 0; et.length > 0; ) {
      t++ > 1e3 && Br();
      var e = et, i = e.length;
      et = [];
      for (var r = 0; r < i; r++) {
        var s = e[r];
        (s.f & H) === 0 && (s.f ^= H);
        var n = Ir(s);
        zr(n);
      }
    }
  } finally {
    xt = false, _t = null;
  }
}
function zr(t) {
  var e = t.length;
  if (e !== 0)
    for (var i = 0; i < e; i++) {
      var r = t[i];
      if ((r.f & (St | vt)) === 0)
        try {
          Tt(r) && (Xt(r), r.deps === null && r.first === null && r.nodes_start === null && (r.teardown === null ? Ii(r) : r.fn = null));
        } catch (s) {
          Rt(s, r, null, r.ctx);
        }
    }
}
function Zt(t) {
  xt || (xt = true, queueMicrotask(Ni));
  for (var e = _t = t; e.parent !== null; ) {
    e = e.parent;
    var i = e.f;
    if ((i & (Ie | _e)) !== 0) {
      if ((i & H) === 0) return;
      e.f ^= H;
    }
  }
  et.push(e);
}
function Ir(t) {
  for (var e = [], i = t.first; i !== null; ) {
    var r = i.f, s = (r & _e) !== 0, n = s && (r & H) !== 0;
    if (!n && (r & vt) === 0) {
      if ((r & vi) !== 0)
        e.push(i);
      else if (s)
        i.f ^= H;
      else {
        var d = k;
        try {
          k = i, Tt(i) && Xt(i);
        } catch (p) {
          Rt(p, i, null, i.ctx);
        } finally {
          k = d;
        }
      }
      var c = i.first;
      if (c !== null) {
        i = c;
        continue;
      }
    }
    var h = i.parent;
    for (i = i.next; i === null && h !== null; )
      i = h.next, h = h.parent;
  }
  return e;
}
function Ye(t) {
  var e;
  for (ri(); et.length > 0; )
    xt = true, Ni(), ri();
  return (
    /** @type {T} */
    e
  );
}
function U(t) {
  var e = t.f, i = (e & J) !== 0;
  if (k !== null && !Z) {
    oe !== null && oe.includes(t) && Sr();
    var r = k.deps;
    t.rv < Ct && (t.rv = Ct, N === null && r !== null && r[q] === t ? q++ : N === null ? N = [t] : (!we || !N.includes(t)) && N.push(t));
  } else if (i && /** @type {Derived} */
  t.deps === null && /** @type {Derived} */
  t.effects === null) {
    var s = (
      /** @type {Derived} */
      t
    ), n = s.parent;
    n !== null && (n.f & Y) === 0 && (s.f ^= Y);
  }
  return i && (s = /** @type {Derived} */
  t, Tt(s) && Di(s)), t.v;
}
function Ot(t) {
  var e = Z;
  try {
    return Z = true, t();
  } finally {
    Z = e;
  }
}
const Wr = -7169;
function he(t, e) {
  t.f = t.f & Wr | e;
}
function Kr(t) {
  D === null && k === null && xr(), k !== null && (k.f & Y) !== 0 && D === null && yr(), Yt && gr();
}
function Vr(t, e) {
  var i = e.last;
  i === null ? e.last = e.first = t : (i.next = t, t.prev = i, e.last = t);
}
function Te(t, e, i, r = true) {
  var s = (t & Ie) !== 0, n = D, d = {
    ctx: B,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: t | Ce,
    first: null,
    fn: e,
    last: null,
    next: null,
    parent: s ? null : n,
    prev: null,
    teardown: null,
    transitions: null,
    wv: 0
  };
  if (i)
    try {
      Xt(d), d.f |= ar;
    } catch (p) {
      throw xe(d), p;
    }
  else e !== null && Zt(d);
  var c = i && d.deps === null && d.first === null && d.nodes_start === null && d.teardown === null && (d.f & (mi | pt)) === 0;
  if (!c && !s && r && (n !== null && Vr(d, n), k !== null && (k.f & J) !== 0)) {
    var h = (
      /** @type {Derived} */
      k
    );
    (h.effects ?? (h.effects = [])).push(d);
  }
  return d;
}
function qr(t) {
  const e = Te(kt, null, false);
  return he(e, H), e.teardown = t, e;
}
function Gr(t) {
  Kr();
  var e = D !== null && (D.f & _e) !== 0 && B !== null && !B.m;
  if (e) {
    var i = (
      /** @type {ComponentContext} */
      B
    );
    (i.e ?? (i.e = [])).push({
      fn: t,
      effect: D,
      reaction: k
    });
  } else {
    var r = Jt(t);
    return r;
  }
}
function Hr(t) {
  const e = Te(Ie, t, true);
  return () => {
    xe(e);
  };
}
function jr(t) {
  const e = Te(Ie, t, true);
  return (i = {}) => new Promise((r) => {
    i.outro ? Qr(e, () => {
      xe(e), r(void 0);
    }) : (xe(e), r(void 0));
  });
}
function Jt(t) {
  return Te(vi, t, false);
}
function Ui(t) {
  return Te(kt, t, true);
}
function Yr(t, e = [], i = ki) {
  const r = e.map(i);
  return Xr(() => t(...r.map(U)));
}
function Xr(t, e = 0) {
  return Te(kt | Gt | e, t, true);
}
function Zr(t, e = true) {
  return Te(kt | _e, t, true, e);
}
function Bi(t) {
  var e = t.teardown;
  if (e !== null) {
    const i = Yt, r = k;
    oi(true), ge(null);
    try {
      e.call(null);
    } finally {
      oi(i), ge(r);
    }
  }
}
function zi(t, e = false) {
  var i = t.first;
  for (t.first = t.last = null; i !== null; ) {
    var r = i.next;
    xe(i, e), i = r;
  }
}
function Jr(t) {
  for (var e = t.first; e !== null; ) {
    var i = e.next;
    (e.f & _e) === 0 && xe(e), e = i;
  }
}
function xe(t, e = true) {
  var i = false;
  if ((e || (t.f & ur) !== 0) && t.nodes_start !== null) {
    for (var r = t.nodes_start, s = t.nodes_end; r !== null; ) {
      var n = r === s ? null : (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Dt(r)
      );
      r.remove(), r = n;
    }
    i = true;
  }
  zi(t, e && !i), Et(t, 0), he(t, St);
  var d = t.transitions;
  if (d !== null)
    for (const h of d)
      h.stop();
  Bi(t);
  var c = t.parent;
  c !== null && c.first !== null && Ii(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes_start = t.nodes_end = null;
}
function Ii(t) {
  var e = t.parent, i = t.prev, r = t.next;
  i !== null && (i.next = r), r !== null && (r.prev = i), e !== null && (e.first === t && (e.first = r), e.last === t && (e.last = i));
}
function Qr(t, e) {
  var i = [];
  Wi(t, i, true), es(i, () => {
    xe(t), e && e();
  });
}
function es(t, e) {
  var i = t.length;
  if (i > 0) {
    var r = () => --i || e();
    for (var s of t)
      s.out(r);
  } else
    e();
}
function Wi(t, e, i) {
  if ((t.f & vt) === 0) {
    if (t.f ^= vt, t.transitions !== null)
      for (const d of t.transitions)
        (d.is_global || i) && e.push(d);
    for (var r = t.first; r !== null; ) {
      var s = r.next, n = (r.f & lr) !== 0 || (r.f & _e) !== 0;
      Wi(r, e, n ? i : false), r = s;
    }
  }
}
function Ki(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
let B = null;
function ai(t) {
  B = t;
}
function Vi(t, e = false, i) {
  B = {
    p: B,
    c: null,
    e: null,
    m: false,
    s: t,
    x: null,
    l: null
  };
}
function qi(t) {
  const e = B;
  if (e !== null) {
    t !== void 0 && (e.x = t);
    const d = e.e;
    if (d !== null) {
      var i = D, r = k;
      e.e = null;
      try {
        for (var s = 0; s < d.length; s++) {
          var n = d[s];
          ye(n.effect), ge(n.reaction), Jt(n.fn);
        }
      } finally {
        ye(i), ge(r);
      }
    }
    B = e.p, e.m = true;
  }
  return t || /** @type {T} */
  {};
}
function Gi() {
  return true;
}
const ts = ["touchstart", "touchmove"];
function is(t) {
  return ts.includes(t);
}
function rs(t) {
  var e = k, i = D;
  ge(null), ye(null);
  try {
    return t();
  } finally {
    ge(e), ye(i);
  }
}
const Hi = /* @__PURE__ */ new Set(), Wt = /* @__PURE__ */ new Set();
function ss(t, e, i, r = {}) {
  function s(n) {
    if (r.capture || Xe.call(e, n), !n.cancelBubble)
      return rs(() => i == null ? void 0 : i.call(this, n));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Ht(() => {
    e.addEventListener(t, s, r);
  }) : e.addEventListener(t, s, r), s;
}
function lt(t, e, i, r, s) {
  var n = { capture: r, passive: s }, d = ss(t, e, i, n);
  (e === document.body || e === window || e === document) && qr(() => {
    e.removeEventListener(t, d, n);
  });
}
function ns(t) {
  for (var e = 0; e < t.length; e++)
    Hi.add(t[e]);
  for (var i of Wt)
    i(t);
}
function Xe(t) {
  var _a2;
  var e = this, i = (
    /** @type {Node} */
    e.ownerDocument
  ), r = t.type, s = ((_a2 = t.composedPath) == null ? void 0 : _a2.call(t)) || [], n = (
    /** @type {null | Element} */
    s[0] || t.target
  ), d = 0, c = t.__root;
  if (c) {
    var h = s.indexOf(c);
    if (h !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t.__root = e;
      return;
    }
    var p = s.indexOf(e);
    if (p === -1)
      return;
    h <= p && (d = h);
  }
  if (n = /** @type {Element} */
  s[d] || t.target, n !== e) {
    wt(t, "currentTarget", {
      configurable: true,
      get() {
        return n || i;
      }
    });
    var b = k, m = D;
    ge(null), ye(null);
    try {
      for (var o, l = []; n !== null; ) {
        var a = n.assignedSlot || n.parentNode || /** @type {any} */
        n.host || null;
        try {
          var u = n["__" + r];
          if (u !== void 0 && (!/** @type {any} */
          n.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          t.target === n))
            if (wi(u)) {
              var [f, ...O] = u;
              f.apply(n, [t, ...O]);
            } else
              u.call(n, t);
        } catch (A) {
          o ? l.push(A) : o = A;
        }
        if (t.cancelBubble || a === e || a === null)
          break;
        n = a;
      }
      if (o) {
        for (let A of l)
          queueMicrotask(() => {
            throw A;
          });
        throw o;
      }
    } finally {
      t.__root = e, delete t.currentTarget, ge(b), ye(m);
    }
  }
}
function os(t) {
  var e = document.createElement("template");
  return e.innerHTML = t, e.content;
}
function Kt(t, e) {
  var i = (
    /** @type {Effect} */
    D
  );
  i.nodes_start === null && (i.nodes_start = t, i.nodes_end = e);
}
// @__NO_SIDE_EFFECTS__
function as(t, e) {
  var i = (e & sr) !== 0, r, s = !t.startsWith("<!>");
  return () => {
    if (Q)
      return Kt(I, null), I;
    r === void 0 && (r = os(s ? t : "<!>" + t), r = /** @type {Node} */
    /* @__PURE__ */ yt(r));
    var n = (
      /** @type {TemplateNode} */
      i || Ri ? document.importNode(r, true) : r.cloneNode(true)
    );
    return Kt(n, n), n;
  };
}
function ji(t, e) {
  if (Q) {
    D.nodes_end = I, Ti();
    return;
  }
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
function Yi(t, e) {
  return Xi(t, e);
}
function ls(t, e) {
  It(), e.intro = e.intro ?? false;
  const i = e.target, r = Q, s = I;
  try {
    for (var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ yt(i)
    ); n && (n.nodeType !== 8 || /** @type {Comment} */
    n.data !== nr); )
      n = /** @type {TemplateNode} */
      /* @__PURE__ */ Dt(n);
    if (!n)
      throw Qe;
    at(true), gt(
      /** @type {Comment} */
      n
    ), Ti();
    const d = Xi(t, { ...e, anchor: n });
    if (I === null || I.nodeType !== 8 || /** @type {Comment} */
    I.data !== or)
      throw jt(), Qe;
    return at(false), /**  @type {Exports} */
    d;
  } catch (d) {
    if (d === Qe)
      return e.recover === false && Cr(), It(), Lr(i), at(false), Yi(t, e);
    throw d;
  } finally {
    at(r), gt(s);
  }
}
const Ue = /* @__PURE__ */ new Map();
function Xi(t, { target: e, anchor: i, props: r = {}, events: s, context: n, intro: d = true }) {
  It();
  var c = /* @__PURE__ */ new Set(), h = (m) => {
    for (var o = 0; o < m.length; o++) {
      var l = m[o];
      if (!c.has(l)) {
        c.add(l);
        var a = is(l);
        e.addEventListener(l, Xe, { passive: a });
        var u = Ue.get(l);
        u === void 0 ? (document.addEventListener(l, Xe, { passive: a }), Ue.set(l, 1)) : Ue.set(l, u + 1);
      }
    }
  };
  h(hr(Hi)), Wt.add(h);
  var p = void 0, b = jr(() => {
    var m = i ?? e.appendChild($i());
    return Zr(() => {
      if (n) {
        Vi({});
        var o = (
          /** @type {ComponentContext} */
          B
        );
        o.c = n;
      }
      s && (r.$$events = s), Q && Kt(
        /** @type {TemplateNode} */
        m,
        null
      ), p = t(m, r) || {}, Q && (D.nodes_end = I), n && qi();
    }), () => {
      var _a2;
      for (var o of c) {
        e.removeEventListener(o, Xe);
        var l = (
          /** @type {number} */
          Ue.get(o)
        );
        --l === 0 ? (document.removeEventListener(o, Xe), Ue.delete(o)) : Ue.set(o, l);
      }
      Wt.delete(h), m !== i && ((_a2 = m.parentNode) == null ? void 0 : _a2.removeChild(m));
    };
  });
  return Vt.set(p, b), p;
}
let Vt = /* @__PURE__ */ new WeakMap();
function us(t, e) {
  const i = Vt.get(t);
  return i ? (Vt.delete(t), i(e)) : Promise.resolve();
}
function ds(t, e) {
  Ht(() => {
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
      const s = document.createElement("style");
      s.id = e.hash, s.textContent = e.code, r.appendChild(s);
    }
  });
}
const li = [...` 	
\r\f\xA0\v\uFEFF`];
function cs(t, e, i) {
  var r = t == null ? "" : "" + t;
  if (r = r ? r + " " + e : e, i) {
    for (var s in i)
      if (i[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var n = s.length, d = 0; (d = r.indexOf(s, d)) >= 0; ) {
          var c = d + n;
          (d === 0 || li.includes(r[d - 1])) && (c === r.length || li.includes(r[c])) ? r = (d === 0 ? "" : r.substring(0, d)) + r.substring(c + 1) : d = c;
        }
  }
  return r === "" ? null : r;
}
function hs(t, e, i, r, s, n) {
  var d = t.__className;
  if (Q || d !== i) {
    var c = cs(i, r, n);
    (!Q || c !== t.getAttribute("class")) && (c == null ? t.removeAttribute("class") : t.className = c), t.__className = i;
  } else if (n)
    for (var h in n) {
      var p = !!n[h];
      (s == null || p !== !!s[h]) && t.classList.toggle(h, p);
    }
  return n;
}
function ui(t, e, i, r) {
  var s = t.__attributes ?? (t.__attributes = {});
  Q && (s[e] = t.getAttribute(e)), s[e] !== (s[e] = i) && ("__styles" in t && (t.__styles = {}), i == null ? t.removeAttribute(e) : typeof i != "string" && fs(t).includes(e) ? t[e] = i : t.setAttribute(e, i));
}
var di = /* @__PURE__ */ new Map();
function fs(t) {
  var e = di.get(t.nodeName);
  if (e) return e;
  di.set(t.nodeName, e = []);
  for (var i, r = t, s = Element.prototype; s !== r; ) {
    i = fr(r);
    for (var n in i)
      i[n].set && e.push(n);
    r = gi(r);
  }
  return e;
}
function ci(t, e) {
  return t === e || (t == null ? void 0 : t[dt]) === e;
}
function Nt(t = {}, e, i, r) {
  return Jt(() => {
    var s, n;
    return Ui(() => {
      s = n, n = [], Ot(() => {
        t !== i(...n) && (e(t, ...n), s && ci(i(...s), t) && e(null, ...s));
      });
    }), () => {
      Ht(() => {
        n && ci(i(...n), t) && e(null, ...n);
      });
    };
  }), t;
}
function Zi(t) {
  B === null && Ki(), Gr(() => {
    const e = Ot(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
function ps(t) {
  B === null && Ki(), Zi(() => () => Ot(t));
}
function ut(t, e, i, r) {
  var s;
  s = /** @type {V} */
  t[e];
  var n = (
    /** @type {V} */
    r
  ), d = true, c = false, h = () => (c = true, d && (d = false, n = /** @type {V} */
  r), n), p;
  p = () => {
    var l = (
      /** @type {V} */
      t[e]
    );
    return l === void 0 ? h() : (d = true, c = false, l);
  };
  var b = false, m = /* @__PURE__ */ Ci(s), o = /* @__PURE__ */ ki(() => {
    var l = p(), a = U(m);
    return b ? (b = false, a) : m.v = l;
  });
  return function(l, a) {
    if (arguments.length > 0) {
      const u = a ? U(o) : l;
      return o.equals(u) || (b = true, G(m, u), c && n !== void 0 && (n = u), Ot(() => U(o))), l;
    }
    return U(o);
  };
}
function bs(t) {
  return new vs(t);
}
class vs {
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
    var i = /* @__PURE__ */ new Map(), r = (n, d) => {
      var c = /* @__PURE__ */ Ci(d);
      return i.set(n, c), c;
    };
    const s = new Proxy(
      { ...e.props || {}, $$events: {} },
      {
        get(n, d) {
          return U(i.get(d) ?? r(d, Reflect.get(n, d)));
        },
        has(n, d) {
          return d === dr ? true : (U(i.get(d) ?? r(d, Reflect.get(n, d))), Reflect.has(n, d));
        },
        set(n, d, c) {
          return G(i.get(d) ?? r(d, c), c), Reflect.set(n, d, c);
        }
      }
    );
    __privateSet(this, _e2, (e.hydrate ? ls : Yi)(e.component, {
      target: e.target,
      anchor: e.anchor,
      props: s,
      context: e.context,
      intro: e.intro ?? false,
      recover: e.recover
    })), (!((_a2 = e == null ? void 0 : e.props) == null ? void 0 : _a2.$$host) || e.sync === false) && Ye(), __privateSet(this, _t2, s.$$events);
    for (const n of Object.keys(__privateGet(this, _e2)))
      n === "$set" || n === "$destroy" || n === "$on" || wt(this, n, {
        get() {
          return __privateGet(this, _e2)[n];
        },
        /** @param {any} value */
        set(d) {
          __privateGet(this, _e2)[n] = d;
        },
        enumerable: true
      });
    __privateGet(this, _e2).$set = /** @param {Record<string, any>} next */
    (n) => {
      Object.assign(s, n);
    }, __privateGet(this, _e2).$destroy = () => {
      us(__privateGet(this, _e2));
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
    const r = (...s) => i.call(this, ...s);
    return __privateGet(this, _t2)[e].push(r), () => {
      __privateGet(this, _t2)[e] = __privateGet(this, _t2)[e].filter(
        /** @param {any} fn */
        (s) => s !== r
      );
    };
  }
  $destroy() {
    __privateGet(this, _e2).$destroy();
  }
}
_t2 = new WeakMap();
_e2 = new WeakMap();
let Ji;
typeof HTMLElement == "function" && (Ji = class extends HTMLElement {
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
        return (s) => {
          const n = document.createElement("slot");
          r !== "default" && (n.name = r), ji(s, n);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const e = {}, i = ms(this);
      for (const r of this.$$s)
        r in i && (r === "default" && !this.$$d.children ? (this.$$d.children = t(r), e.default = true) : e[r] = t(r));
      for (const r of this.attributes) {
        const s = this.$$g_p(r.name);
        s in this.$$d || (this.$$d[s] = ft(s, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d)
        !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = bs({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: e,
          $$host: this
        }
      }), this.$$me = Hr(() => {
        Ui(() => {
          var _a2;
          this.$$r = true;
          for (const r of mt(this.$$c)) {
            if (!((_a2 = this.$$p_d[r]) == null ? void 0 : _a2.reflect)) continue;
            this.$$d[r] = this.$$c[r];
            const s = ft(
              r,
              this.$$d[r],
              this.$$p_d,
              "toAttribute"
            );
            s == null ? this.removeAttribute(this.$$p_d[r].attribute || r) : this.setAttribute(this.$$p_d[r].attribute || r, s);
          }
          this.$$r = false;
        });
      });
      for (const r in this.$$l)
        for (const s of this.$$l[r]) {
          const n = this.$$c.$on(r, s);
          this.$$l_u.set(s, n);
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
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = ft(t, i, this.$$p_d, "toProp"), (_a2 = this.$$c) == null ? void 0 : _a2.$set({ [t]: this.$$d[t] }));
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
    return mt(this.$$p_d).find(
      (e) => this.$$p_d[e].attribute === t || !this.$$p_d[e].attribute && e.toLowerCase() === t
    ) || t;
  }
});
function ft(t, e, i, r) {
  var _a2;
  const s = (_a2 = i[t]) == null ? void 0 : _a2.type;
  if (e = s === "Boolean" && typeof e != "boolean" ? e != null : e, !r || !i[t])
    return e;
  if (r === "toAttribute")
    switch (s) {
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
    switch (s) {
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
function ms(t) {
  const e = {};
  return t.childNodes.forEach((i) => {
    e[
      /** @type {Element} node */
      i.slot || "default"
    ] = true;
  }), e;
}
function ws(t, e, i, r, s, n) {
  let d = class extends Ji {
    constructor() {
      super(t, i, s), this.$$p_d = e;
    }
    static get observedAttributes() {
      return mt(e).map(
        (c) => (e[c].attribute || c).toLowerCase()
      );
    }
  };
  return mt(e).forEach((c) => {
    wt(d.prototype, c, {
      get() {
        return this.$$c && c in this.$$c ? this.$$c[c] : this.$$d[c];
      },
      set(h) {
        var _a2;
        h = ft(c, h, e), this.$$d[c] = h;
        var p = this.$$c;
        if (p) {
          var b = (_a2 = ze(p, c)) == null ? void 0 : _a2.get;
          b ? p[c] = h : p.$set({ [c]: h });
        }
      }
    });
  }), r.forEach((c) => {
    wt(d.prototype, c, {
      get() {
        var _a2;
        return (_a2 = this.$$c) == null ? void 0 : _a2[c];
      }
    });
  }), n && (d = n(d)), t.element = /** @type {any} */
  d, d;
}
class gs {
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
const L = new gs();
function ys(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var Ze = { exports: {} }, xs = Ze.exports, hi;
function _s() {
  return hi || (hi = 1, (function(t, e) {
    (function(i, r) {
      var s = "1.0.41", n = "", d = "?", c = "function", h = "undefined", p = "object", b = "string", m = "major", o = "model", l = "name", a = "type", u = "vendor", f = "version", O = "architecture", A = "console", w = "mobile", y = "tablet", $ = "smarttv", M = "wearable", ee = "embedded", ae = 500, Ee = "Amazon", fe = "Apple", it = "ASUS", rt = "BlackBerry", te = "Browser", Re = "Chrome", At = "Edge", Oe = "Firefox", Ae = "Google", Ke = "Honor", st = "Huawei", $t = "Lenovo", $e = "LG", Ve = "Microsoft", qe = "Motorola", Le = "Nvidia", nt = "OnePlus", ke = "Opera", pe = "OPPO", be = "Samsung", Ge = "Sharp", ie = "Sony", le = "Xiaomi", Me = "Zebra", Pe = "Facebook", j = "Chromium OS", v = "Mac OS", T = " Browser", P = function(_, C) {
        var x = {};
        for (var S in _)
          C[S] && C[S].length % 2 === 0 ? x[S] = C[S].concat(_[S]) : x[S] = _[S];
        return x;
      }, R = function(_) {
        for (var C = {}, x = 0; x < _.length; x++)
          C[_[x].toUpperCase()] = _[x];
        return C;
      }, z = function(_, C) {
        return typeof _ === b ? F(C).indexOf(F(_)) !== -1 : false;
      }, F = function(_) {
        return _.toLowerCase();
      }, ve = function(_) {
        return typeof _ === b ? _.replace(/[^\d\.]/g, n).split(".")[0] : r;
      }, Fe = function(_, C) {
        if (typeof _ === b)
          return _ = _.replace(/^\s\s*/, n), typeof C === h ? _ : _.substring(0, ae);
      }, He = function(_, C) {
        for (var x = 0, S, ue, re, E, g, se; x < C.length && !g; ) {
          var Lt = C[x], ti = C[x + 1];
          for (S = ue = 0; S < Lt.length && !g && Lt[S]; )
            if (g = Lt[S++].exec(_), g)
              for (re = 0; re < ti.length; re++)
                se = g[++ue], E = ti[re], typeof E === p && E.length > 0 ? E.length === 2 ? typeof E[1] == c ? this[E[0]] = E[1].call(this, se) : this[E[0]] = E[1] : E.length === 3 ? typeof E[1] === c && !(E[1].exec && E[1].test) ? this[E[0]] = se ? E[1].call(this, se, E[2]) : r : this[E[0]] = se ? se.replace(E[1], E[2]) : r : E.length === 4 && (this[E[0]] = se ? E[3].call(this, se.replace(E[1], E[2])) : r) : this[E] = se || r;
          x += 2;
        }
      }, je = function(_, C) {
        for (var x in C)
          if (typeof C[x] === p && C[x].length > 0) {
            for (var S = 0; S < C[x].length; S++)
              if (z(C[x][S], _))
                return x === d ? r : x;
          } else if (z(C[x], _))
            return x === d ? r : x;
        return C.hasOwnProperty("*") ? C["*"] : _;
      }, rr = {
        "1.0": "/8",
        "1.2": "/1",
        "1.3": "/3",
        "2.0": "/412",
        "2.0.2": "/416",
        "2.0.3": "/417",
        "2.0.4": "/419",
        "?": "/"
      }, Qt = {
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
      }, ei = {
        browser: [
          [
            /\b(?:crmo|crios)\/([\w\.]+)/i
            // Chrome for Android/iOS
          ],
          [f, [l, "Chrome"]],
          [
            /edg(?:e|ios|a)?\/([\w\.]+)/i
            // Microsoft Edge
          ],
          [f, [l, "Edge"]],
          [
            // Presto based
            /(opera mini)\/([-\w\.]+)/i,
            // Opera Mini
            /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
            // Opera Mobi/Tablet
            /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
            // Opera
          ],
          [l, f],
          [
            /opios[\/ ]+([\w\.]+)/i
            // Opera mini on iphone >= 8.0
          ],
          [f, [l, ke + " Mini"]],
          [
            /\bop(?:rg)?x\/([\w\.]+)/i
            // Opera GX
          ],
          [f, [l, ke + " GX"]],
          [
            /\bopr\/([\w\.]+)/i
            // Opera Webkit
          ],
          [f, [l, ke]],
          [
            // Mixed
            /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
            // Baidu
          ],
          [f, [l, "Baidu"]],
          [
            /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
            // Maxthon
          ],
          [f, [l, "Maxthon"]],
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
          [l, f],
          [
            /quark(?:pc)?\/([-\w\.]+)/i
            // Quark
          ],
          [f, [l, "Quark"]],
          [
            /\bddg\/([\w\.]+)/i
            // DuckDuckGo
          ],
          [f, [l, "DuckDuckGo"]],
          [
            /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
            // UCBrowser
          ],
          [f, [l, "UC" + te]],
          [
            /microm.+\bqbcore\/([\w\.]+)/i,
            // WeChat Desktop for Windows Built-in Browser
            /\bqbcore\/([\w\.]+).+microm/i,
            /micromessenger\/([\w\.]+)/i
            // WeChat
          ],
          [f, [l, "WeChat"]],
          [
            /konqueror\/([\w\.]+)/i
            // Konqueror
          ],
          [f, [l, "Konqueror"]],
          [
            /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
            // IE11
          ],
          [f, [l, "IE"]],
          [
            /ya(?:search)?browser\/([\w\.]+)/i
            // Yandex
          ],
          [f, [l, "Yandex"]],
          [
            /slbrowser\/([\w\.]+)/i
            // Smart Lenovo Browser
          ],
          [f, [l, "Smart Lenovo " + te]],
          [
            /(avast|avg)\/([\w\.]+)/i
            // Avast/AVG Secure Browser
          ],
          [[l, /(.+)/, "$1 Secure " + te], f],
          [
            /\bfocus\/([\w\.]+)/i
            // Firefox Focus
          ],
          [f, [l, Oe + " Focus"]],
          [
            /\bopt\/([\w\.]+)/i
            // Opera Touch
          ],
          [f, [l, ke + " Touch"]],
          [
            /coc_coc\w+\/([\w\.]+)/i
            // Coc Coc Browser
          ],
          [f, [l, "Coc Coc"]],
          [
            /dolfin\/([\w\.]+)/i
            // Dolphin
          ],
          [f, [l, "Dolphin"]],
          [
            /coast\/([\w\.]+)/i
            // Opera Coast
          ],
          [f, [l, ke + " Coast"]],
          [
            /miuibrowser\/([\w\.]+)/i
            // MIUI Browser
          ],
          [f, [l, "MIUI" + T]],
          [
            /fxios\/([\w\.-]+)/i
            // Firefox for iOS
          ],
          [f, [l, Oe]],
          [
            /\bqihoobrowser\/?([\w\.]*)/i
            // 360
          ],
          [f, [l, "360"]],
          [
            /\b(qq)\/([\w\.]+)/i
            // QQ
          ],
          [[l, /(.+)/, "$1Browser"], f],
          [
            /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
          ],
          [[l, /(.+)/, "$1" + T], f],
          [
            // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
            /samsungbrowser\/([\w\.]+)/i
            // Samsung Internet
          ],
          [f, [l, be + " Internet"]],
          [
            /metasr[\/ ]?([\d\.]+)/i
            // Sogou Explorer
          ],
          [f, [l, "Sogou Explorer"]],
          [
            /(sogou)mo\w+\/([\d\.]+)/i
            // Sogou Mobile
          ],
          [[l, "Sogou Mobile"], f],
          [
            /(electron)\/([\w\.]+) safari/i,
            // Electron-based App
            /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
            // Tesla
            /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
            // QQ/2345
          ],
          [l, f],
          [
            /(lbbrowser|rekonq)/i,
            // LieBao Browser/Rekonq
            /\[(linkedin)app\]/i
            // LinkedIn App for iOS & Android
          ],
          [l],
          [
            /ome\/([\w\.]+) \w* ?(iron) saf/i,
            // Iron
            /ome\/([\w\.]+).+qihu (360)[es]e/i
            // 360
          ],
          [f, l],
          [
            // WebView
            /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
            // Facebook App for iOS & Android
          ],
          [[l, Pe], f],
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
          [l, f],
          [
            /\bgsa\/([\w\.]+) .*safari\//i
            // Google Search Appliance on iOS
          ],
          [f, [l, "GSA"]],
          [
            /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
            // TikTok
          ],
          [f, [l, "TikTok"]],
          [
            /headlesschrome(?:\/([\w\.]+)| )/i
            // Chrome Headless
          ],
          [f, [l, Re + " Headless"]],
          [
            / wv\).+(chrome)\/([\w\.]+)/i
            // Chrome WebView
          ],
          [[l, Re + " WebView"], f],
          [
            /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
            // Android Browser
          ],
          [f, [l, "Android " + te]],
          [
            /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
            // Chrome/OmniWeb/Arora/Tizen/Nokia
          ],
          [l, f],
          [
            /version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i
            // Mobile Safari
          ],
          [f, [l, "Mobile Safari"]],
          [
            /version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i
            // Safari & Safari Mobile
          ],
          [f, l],
          [
            /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
            // Safari < 3.0
          ],
          [l, [f, je, rr]],
          [
            /(webkit|khtml)\/([\w\.]+)/i
          ],
          [l, f],
          [
            // Gecko based
            /(navigator|netscape\d?)\/([-\w\.]+)/i
            // Netscape
          ],
          [[l, "Netscape"], f],
          [
            /(wolvic|librewolf)\/([\w\.]+)/i
            // Wolvic/LibreWolf
          ],
          [l, f],
          [
            /mobile vr; rv:([\w\.]+)\).+firefox/i
            // Firefox Reality
          ],
          [f, [l, Oe + " Reality"]],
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
          [l, [f, /_/g, "."]],
          [
            /(cobalt)\/([\w\.]+)/i
            // Cobalt
          ],
          [l, [f, /master.|lts./, ""]]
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
          [[O, /ower/, n, F]],
          [
            / sun4\w[;\)]/i
            // SPARC
          ],
          [[O, "sparc"]],
          [
            /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
            // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
          ],
          [[O, F]]
        ],
        device: [
          [
            //////////////////////////
            // MOBILES & TABLETS
            /////////////////////////
            // Samsung
            /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
          ],
          [o, [u, be], [a, y]],
          [
            /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
            /samsung[- ]((?!sm-[lr])[-\w]+)/i,
            /sec-(sgh\w+)/i
          ],
          [o, [u, be], [a, w]],
          [
            // Apple
            /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
            // iPod/iPhone
          ],
          [o, [u, fe], [a, w]],
          [
            /\((ipad);[-\w\),; ]+apple/i,
            // iPad
            /applecoremedia\/[\w\.]+ \((ipad)/i,
            /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
          ],
          [o, [u, fe], [a, y]],
          [
            /(macintosh);/i
          ],
          [o, [u, fe]],
          [
            // Sharp
            /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
          ],
          [o, [u, Ge], [a, w]],
          [
            // Honor
            /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
          ],
          [o, [u, Ke], [a, y]],
          [
            /honor([-\w ]+)[;\)]/i
          ],
          [o, [u, Ke], [a, w]],
          [
            // Huawei
            /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
          ],
          [o, [u, st], [a, y]],
          [
            /(?:huawei)([-\w ]+)[;\)]/i,
            /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
          ],
          [o, [u, st], [a, w]],
          [
            // Xiaomi
            /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
            /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
            // Mi Pad tablets
          ],
          [[o, /_/g, " "], [u, le], [a, y]],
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
          [[o, /_/g, " "], [u, le], [a, w]],
          [
            // OPPO
            /; (\w+) bui.+ oppo/i,
            /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
          ],
          [o, [u, pe], [a, w]],
          [
            /\b(opd2(\d{3}a?))(?: bui|\))/i
          ],
          [o, [u, je, { OnePlus: ["304", "403", "203"], "*": pe }], [a, y]],
          [
            // Vivo
            /vivo (\w+)(?: bui|\))/i,
            /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
          ],
          [o, [u, "Vivo"], [a, w]],
          [
            // Realme
            /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
          ],
          [o, [u, "Realme"], [a, w]],
          [
            // Motorola
            /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
            /\bmot(?:orola)?[- ](\w*)/i,
            /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i
          ],
          [o, [u, qe], [a, w]],
          [
            /\b(mz60\d|xoom[2 ]{0,2}) build\//i
          ],
          [o, [u, qe], [a, y]],
          [
            // LG
            /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
          ],
          [o, [u, $e], [a, y]],
          [
            /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
            /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i,
            /\blg-?([\d\w]+) bui/i
          ],
          [o, [u, $e], [a, w]],
          [
            // Lenovo
            /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
            /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
          ],
          [o, [u, $t], [a, y]],
          [
            // Nokia
            /(nokia) (t[12][01])/i
          ],
          [u, o, [a, y]],
          [
            /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
            /nokia[-_ ]?(([-\w\. ]*))/i
          ],
          [[o, /_/g, " "], [a, w], [u, "Nokia"]],
          [
            // Google
            /(pixel (c|tablet))\b/i
            // Google Pixel C/Tablet
          ],
          [o, [u, Ae], [a, y]],
          [
            /droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i
            // Google Pixel
          ],
          [o, [u, Ae], [a, w]],
          [
            // Sony
            /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
          ],
          [o, [u, ie], [a, w]],
          [
            /sony tablet [ps]/i,
            /\b(?:sony)?sgp\w+(?: bui|\))/i
          ],
          [[o, "Xperia Tablet"], [u, ie], [a, y]],
          [
            // OnePlus
            / (kb2005|in20[12]5|be20[12][59])\b/i,
            /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
          ],
          [o, [u, nt], [a, w]],
          [
            // Amazon
            /(alexa)webm/i,
            /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
            // Kindle Fire without Silk / Echo Show
            /(kf[a-z]+)( bui|\)).+silk\//i
            // Kindle Fire HD
          ],
          [o, [u, Ee], [a, y]],
          [
            /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
            // Fire Phone
          ],
          [[o, /(.+)/g, "Fire Phone $1"], [u, Ee], [a, w]],
          [
            // BlackBerry
            /(playbook);[-\w\),; ]+(rim)/i
            // BlackBerry PlayBook
          ],
          [o, u, [a, y]],
          [
            /\b((?:bb[a-f]|st[hv])100-\d)/i,
            /\(bb10; (\w+)/i
            // BlackBerry 10
          ],
          [o, [u, rt], [a, w]],
          [
            // Asus
            /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
          ],
          [o, [u, it], [a, y]],
          [
            / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
          ],
          [o, [u, it], [a, w]],
          [
            // HTC
            /(nexus 9)/i
            // HTC Nexus 9
          ],
          [o, [u, "HTC"], [a, y]],
          [
            /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
            // HTC
            // ZTE
            /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
            /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
            // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
          ],
          [u, [o, /_/g, " "], [a, w]],
          [
            // TCL
            /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i
          ],
          [o, [u, "TCL"], [a, y]],
          [
            // itel
            /(itel) ((\w+))/i
          ],
          [[u, F], o, [a, je, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
          [
            // Acer
            /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
          ],
          [o, [u, "Acer"], [a, y]],
          [
            // Meizu
            /droid.+; (m[1-5] note) bui/i,
            /\bmz-([-\w]{2,})/i
          ],
          [o, [u, "Meizu"], [a, w]],
          [
            // Ulefone
            /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
          ],
          [o, [u, "Ulefone"], [a, w]],
          [
            // Energizer
            /; (energy ?\w+)(?: bui|\))/i,
            /; energizer ([\w ]+)(?: bui|\))/i
          ],
          [o, [u, "Energizer"], [a, w]],
          [
            // Cat
            /; cat (b35);/i,
            /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
          ],
          [o, [u, "Cat"], [a, w]],
          [
            // Smartfren
            /((?:new )?andromax[\w- ]+)(?: bui|\))/i
          ],
          [o, [u, "Smartfren"], [a, w]],
          [
            // Nothing
            /droid.+; (a(?:015|06[35]|142p?))/i
          ],
          [o, [u, "Nothing"], [a, w]],
          [
            // Archos
            /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
            /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
          ],
          [o, [u, "Archos"], [a, y]],
          [
            /archos ([\w ]+)( b|\))/i,
            /; (ac[3-6]\d\w{2,8})( b|\))/i
          ],
          [o, [u, "Archos"], [a, w]],
          [
            // MIXED
            /(imo) (tab \w+)/i,
            // IMO
            /(infinix) (x1101b?)/i
            // Infinix XPad
          ],
          [u, o, [a, y]],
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
          [u, o, [a, w]],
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
          [u, o, [a, y]],
          [
            /(surface duo)/i
            // Surface Duo
          ],
          [o, [u, Ve], [a, y]],
          [
            /droid [\d\.]+; (fp\du?)(?: b|\))/i
            // Fairphone
          ],
          [o, [u, "Fairphone"], [a, w]],
          [
            /(u304aa)/i
            // AT&T
          ],
          [o, [u, "AT&T"], [a, w]],
          [
            /\bsie-(\w*)/i
            // Siemens
          ],
          [o, [u, "Siemens"], [a, w]],
          [
            /\b(rct\w+) b/i
            // RCA Tablets
          ],
          [o, [u, "RCA"], [a, y]],
          [
            /\b(venue[\d ]{2,7}) b/i
            // Dell Venue Tablets
          ],
          [o, [u, "Dell"], [a, y]],
          [
            /\b(q(?:mv|ta)\w+) b/i
            // Verizon Tablet
          ],
          [o, [u, "Verizon"], [a, y]],
          [
            /\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i
            // Barnes & Noble Tablet
          ],
          [o, [u, "Barnes & Noble"], [a, y]],
          [
            /\b(tm\d{3}\w+) b/i
          ],
          [o, [u, "NuVision"], [a, y]],
          [
            /\b(k88) b/i
            // ZTE K Series Tablet
          ],
          [o, [u, "ZTE"], [a, y]],
          [
            /\b(nx\d{3}j) b/i
            // ZTE Nubia
          ],
          [o, [u, "ZTE"], [a, w]],
          [
            /\b(gen\d{3}) b.+49h/i
            // Swiss GEN Mobile
          ],
          [o, [u, "Swiss"], [a, w]],
          [
            /\b(zur\d{3}) b/i
            // Swiss ZUR Tablet
          ],
          [o, [u, "Swiss"], [a, y]],
          [
            /\b((zeki)?tb.*\b) b/i
            // Zeki Tablets
          ],
          [o, [u, "Zeki"], [a, y]],
          [
            /\b([yr]\d{2}) b/i,
            /\b(dragon[- ]+touch |dt)(\w{5}) b/i
            // Dragon Touch Tablet
          ],
          [[u, "Dragon Touch"], o, [a, y]],
          [
            /\b(ns-?\w{0,9}) b/i
            // Insignia Tablets
          ],
          [o, [u, "Insignia"], [a, y]],
          [
            /\b((nxa|next)-?\w{0,9}) b/i
            // NextBook Tablets
          ],
          [o, [u, "NextBook"], [a, y]],
          [
            /\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i
            // Voice Xtreme Phones
          ],
          [[u, "Voice"], o, [a, w]],
          [
            /\b(lvtel\-)?(v1[12]) b/i
            // LvTel Phones
          ],
          [[u, "LvTel"], o, [a, w]],
          [
            /\b(ph-1) /i
            // Essential PH-1
          ],
          [o, [u, "Essential"], [a, w]],
          [
            /\b(v(100md|700na|7011|917g).*\b) b/i
            // Envizen Tablets
          ],
          [o, [u, "Envizen"], [a, y]],
          [
            /\b(trio[-\w\. ]+) b/i
            // MachSpeed Tablets
          ],
          [o, [u, "MachSpeed"], [a, y]],
          [
            /\btu_(1491) b/i
            // Rotor Tablets
          ],
          [o, [u, "Rotor"], [a, y]],
          [
            /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
            // Nvidia Tablets
          ],
          [o, [u, Le], [a, y]],
          [
            /(sprint) (\w+)/i
            // Sprint Phones
          ],
          [u, o, [a, w]],
          [
            /(kin\.[onetw]{3})/i
            // Microsoft Kin
          ],
          [[o, /\./g, " "], [u, Ve], [a, w]],
          [
            /droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
            // Zebra
          ],
          [o, [u, Me], [a, y]],
          [
            /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
          ],
          [o, [u, Me], [a, w]],
          [
            ///////////////////
            // SMARTTVS
            ///////////////////
            /smart-tv.+(samsung)/i
            // Samsung
          ],
          [u, [a, $]],
          [
            /hbbtv.+maple;(\d+)/i
          ],
          [[o, /^/, "SmartTV"], [u, be], [a, $]],
          [
            /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
            // LG SmartTV
          ],
          [[u, $e], [a, $]],
          [
            /(apple) ?tv/i
            // Apple TV
          ],
          [u, [o, fe + " TV"], [a, $]],
          [
            /crkey/i
            // Google Chromecast
          ],
          [[o, Re + "cast"], [u, Ae], [a, $]],
          [
            /droid.+aft(\w+)( bui|\))/i
            // Fire TV
          ],
          [o, [u, Ee], [a, $]],
          [
            /(shield \w+ tv)/i
            // Nvidia Shield TV
          ],
          [o, [u, Le], [a, $]],
          [
            /\(dtv[\);].+(aquos)/i,
            /(aquos-tv[\w ]+)\)/i
            // Sharp
          ],
          [o, [u, Ge], [a, $]],
          [
            /(bravia[\w ]+)( bui|\))/i
            // Sony
          ],
          [o, [u, ie], [a, $]],
          [
            /(mi(tv|box)-?\w+) bui/i
            // Xiaomi
          ],
          [o, [u, le], [a, $]],
          [
            /Hbbtv.*(technisat) (.*);/i
            // TechniSAT
          ],
          [u, o, [a, $]],
          [
            /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
            // Roku
            /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
            // HbbTV devices
          ],
          [[u, Fe], [o, Fe], [a, $]],
          [
            // SmartTV from Unidentified Vendors
            /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
          ],
          [o, [a, $]],
          [
            /\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i
          ],
          [[a, $]],
          [
            ///////////////////
            // CONSOLES
            ///////////////////
            /(ouya)/i,
            // Ouya
            /(nintendo) ([wids3utch]+)/i
            // Nintendo
          ],
          [u, o, [a, A]],
          [
            /droid.+; (shield)( bui|\))/i
            // Nvidia Portable
          ],
          [o, [u, Le], [a, A]],
          [
            /(playstation \w+)/i
            // Playstation
          ],
          [o, [u, ie], [a, A]],
          [
            /\b(xbox(?: one)?(?!; xbox))[\); ]/i
            // Microsoft Xbox
          ],
          [o, [u, Ve], [a, A]],
          [
            ///////////////////
            // WEARABLES
            ///////////////////
            /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
            // Samsung Galaxy Watch
          ],
          [o, [u, be], [a, M]],
          [
            /((pebble))app/i,
            // Pebble
            /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
            // Asus ZenWatch / LG Watch / Pixel Watch
          ],
          [u, o, [a, M]],
          [
            /(ow(?:19|20)?we?[1-3]{1,3})/i
            // Oppo Watch
          ],
          [o, [u, pe], [a, M]],
          [
            /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
            // Apple Watch
          ],
          [o, [u, fe], [a, M]],
          [
            /(opwwe\d{3})/i
            // OnePlus Watch
          ],
          [o, [u, nt], [a, M]],
          [
            /(moto 360)/i
            // Motorola 360
          ],
          [o, [u, qe], [a, M]],
          [
            /(smartwatch 3)/i
            // Sony SmartWatch
          ],
          [o, [u, ie], [a, M]],
          [
            /(g watch r)/i
            // LG G Watch R
          ],
          [o, [u, $e], [a, M]],
          [
            /droid.+; (wt63?0{2,3})\)/i
          ],
          [o, [u, Me], [a, M]],
          [
            ///////////////////
            // XR
            ///////////////////
            /droid.+; (glass) \d/i
            // Google Glass
          ],
          [o, [u, Ae], [a, M]],
          [
            /(pico) (4|neo3(?: link|pro)?)/i
            // Pico
          ],
          [u, o, [a, M]],
          [
            /; (quest( \d| pro)?)/i
            // Oculus Quest
          ],
          [o, [u, Pe], [a, M]],
          [
            ///////////////////
            // EMBEDDED
            ///////////////////
            /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
            // Tesla
          ],
          [u, [a, ee]],
          [
            /(aeobc)\b/i
            // Echo Dot
          ],
          [o, [u, Ee], [a, ee]],
          [
            /(homepod).+mac os/i
            // Apple HomePod
          ],
          [o, [u, fe], [a, ee]],
          [
            /windows iot/i
          ],
          [[a, ee]],
          [
            ////////////////////
            // MIXED (GENERIC)
            ///////////////////
            /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i
            // Android Phones from Unidentified Vendors
          ],
          [o, [a, w]],
          [
            /droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i
            // Android Tablets from Unidentified Vendors
          ],
          [o, [a, y]],
          [
            /\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i
            // Unidentifiable Tablet
          ],
          [[a, y]],
          [
            /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i
            // Unidentifiable Mobile
          ],
          [[a, w]],
          [
            /droid .+?; ([\w\. -]+)( bui|\))/i
            // Generic Android Device
          ],
          [o, [u, "Generic"]]
        ],
        engine: [
          [
            /windows.+ edge\/([\w\.]+)/i
            // EdgeHTML
          ],
          [f, [l, At + "HTML"]],
          [
            /(arkweb)\/([\w\.]+)/i
            // ArkWeb
          ],
          [l, f],
          [
            /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
            // Blink
          ],
          [f, [l, "Blink"]],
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
          [l, f],
          [
            /ladybird\//i
          ],
          [[l, "LibWeb"]],
          [
            /rv\:([\w\.]{1,9})\b.+(gecko)/i
            // Gecko
          ],
          [f, l]
        ],
        os: [
          [
            // Windows
            /microsoft (windows) (vista|xp)/i
            // Windows (iTunes)
          ],
          [l, f],
          [
            /(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i
            // Windows Phone
          ],
          [l, [f, je, Qt]],
          [
            /windows nt 6\.2; (arm)/i,
            // Windows RT
            /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
            /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i
          ],
          [[f, je, Qt], [l, "Windows"]],
          [
            // iOS/macOS
            /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
            // iOS
            /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
            /cfnetwork\/.+darwin/i
          ],
          [[f, /_/g, "."], [l, "iOS"]],
          [
            /(mac os x) ?([\w\. ]*)/i,
            /(macintosh|mac_powerpc\b)(?!.+haiku)/i
            // Mac OS
          ],
          [[l, v], [f, /_/g, "."]],
          [
            // Mobile OSes
            /droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i
            // Android-x86/HarmonyOS
          ],
          [f, l],
          [
            /(ubuntu) ([\w\.]+) like android/i
            // Ubuntu Touch
          ],
          [[l, /(.+)/, "$1 Touch"], f],
          [
            // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
            /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i
          ],
          [l, f],
          [
            /\(bb(10);/i
            // BlackBerry 10
          ],
          [f, [l, rt]],
          [
            /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
            // Symbian
          ],
          [f, [l, "Symbian"]],
          [
            /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
            // Firefox OS
          ],
          [f, [l, Oe + " OS"]],
          [
            /web0s;.+rt(tv)/i,
            /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i
            // WebOS
          ],
          [f, [l, "webOS"]],
          [
            /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
            // watchOS
          ],
          [f, [l, "watchOS"]],
          [
            // Google Chromecast
            /crkey\/([\d\.]+)/i
            // Google Chromecast
          ],
          [f, [l, Re + "cast"]],
          [
            /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
            // Chromium OS
          ],
          [[l, j], f],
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
          [l, f],
          [
            /(sunos) ?([\w\.\d]*)/i
            // Solaris
          ],
          [[l, "Solaris"], f],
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
          [l, f]
        ]
      }, X = function(_, C) {
        if (typeof _ === p && (C = _, _ = r), !(this instanceof X))
          return new X(_, C).getResult();
        var x = typeof i !== h && i.navigator ? i.navigator : r, S = _ || (x && x.userAgent ? x.userAgent : n), ue = x && x.userAgentData ? x.userAgentData : r, re = C ? P(ei, C) : ei, E = x && x.userAgent == S;
        return this.getBrowser = function() {
          var g = {};
          return g[l] = r, g[f] = r, He.call(g, S, re.browser), g[m] = ve(g[f]), E && x && x.brave && typeof x.brave.isBrave == c && (g[l] = "Brave"), g;
        }, this.getCPU = function() {
          var g = {};
          return g[O] = r, He.call(g, S, re.cpu), g;
        }, this.getDevice = function() {
          var g = {};
          return g[u] = r, g[o] = r, g[a] = r, He.call(g, S, re.device), E && !g[a] && ue && ue.mobile && (g[a] = w), E && g[o] == "Macintosh" && x && typeof x.standalone !== h && x.maxTouchPoints && x.maxTouchPoints > 2 && (g[o] = "iPad", g[a] = y), g;
        }, this.getEngine = function() {
          var g = {};
          return g[l] = r, g[f] = r, He.call(g, S, re.engine), g;
        }, this.getOS = function() {
          var g = {};
          return g[l] = r, g[f] = r, He.call(g, S, re.os), E && !g[l] && ue && ue.platform && ue.platform != "Unknown" && (g[l] = ue.platform.replace(/chrome os/i, j).replace(/macos/i, v)), g;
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
          return S = typeof g === b && g.length > ae ? Fe(g, ae) : g, this;
        }, this.setUA(S), this;
      };
      X.VERSION = s, X.BROWSER = R([l, f, m]), X.CPU = R([O]), X.DEVICE = R([o, u, a, A, w, $, y, M, ee]), X.ENGINE = X.OS = R([l, f]), t.exports && (e = t.exports = X), e.UAParser = X;
      var Ne = typeof i !== h && (i.jQuery || i.Zepto);
      if (Ne && !Ne.ua) {
        var ot = new X();
        Ne.ua = ot.getResult(), Ne.ua.get = function() {
          return ot.getUA();
        }, Ne.ua.set = function(_) {
          ot.setUA(_);
          var C = ot.getResult();
          for (var x in C)
            Ne.ua[x] = C[x];
        };
      }
    })(typeof window == "object" ? window : xs);
  })(Ze, Ze.exports)), Ze.exports;
}
var Cs = _s();
const Es = /* @__PURE__ */ ys(Cs), ks = new Es(), Qi = ks.getResult(), Ss = (_a = Qi.engine.name) == null ? void 0 : _a.toLowerCase(), fi = Number((_b = Qi.engine.version) == null ? void 0 : _b.split(".")[0]), Ut = {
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
}, pi = {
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
}, Ds = {
  "0x0054": "PrintScreen",
  "0xE020": "VolumeMute",
  // The documentation says it's 'AudioVolumeMute', but the actual test shows that it's 'VolumeMute'.
  "0xE02E": "VolumeDown",
  "0xE030": "VolumeUp",
  "0xE05B": fi > 117 ? "MetaLeft" : "OSLeft",
  "0xE05C": fi > 117 ? "MetaRight" : "OSRight"
}, Ts = {
  blink: Bt({ ...Ut, ...pi }),
  gecko: Bt({ ...Ut, ...Ds }),
  webkit: Bt({ ...Ut, ...pi })
};
function Bt(t) {
  const e = {};
  for (const [i, r] of Object.entries(t))
    e[r] = i;
  return e;
}
const bi = function(t) {
  const e = Ts[Ss];
  return parseInt(e[t], 16);
};
var qt = /* @__PURE__ */ ((t) => (t.CTRL_LEFT = "ControlLeft", t.SHIFT_LEFT = "ShiftLeft", t.SHIFT_RIGHT = "ShiftRight", t.ALT_LEFT = "AltLeft", t.CTRL_RIGHT = "ControlRight", t.ALT_RIGHT = "AltRight", t.ControlLeft = "ControlLeft", t.ShiftLeft = "ShiftLeft", t.ShiftRight = "ShiftRight", t.AltLeft = "AltLeft", t.ControlRight = "ControlRight", t.AltRight = "AltRight", t))(qt || {}), Be = /* @__PURE__ */ ((t) => (t.CAPS_LOCK = "CapsLock", t.NUM_LOCK = "NumLock", t.SCROLL_LOCK = "ScrollLock", t.KANA_MODE = "KanaMode", t.CapsLock = "CapsLock", t.ScrollLock = "ScrollLock", t.NumLock = "NumLock", t.KanaMode = "KanaMode", t))(Be || {}), ce = /* @__PURE__ */ ((t) => (t[t.CTRL_ALT_DEL = 0] = "CTRL_ALT_DEL", t[t.META = 1] = "META", t[t.CTRL_C = 2] = "CTRL_C", t[t.CTRL_V = 3] = "CTRL_V", t))(ce || {}), me = /* @__PURE__ */ ((t) => (t[t.Fit = 1] = "Fit", t[t.Full = 2] = "Full", t[t.Real = 3] = "Real", t))(me || {}), Je = /* @__PURE__ */ ((t) => (t[t.Pixel = 0] = "Pixel", t[t.Line = 1] = "Line", t[t.Page = 2] = "Page", t))(Je || {});
class Rs {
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
class Os {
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
   * @param username - The username to use for authentication
   * @returns The builder instance for method chaining
   */
  withUsername(e) {
    return this.username = e, this;
  }
  /**
   * Optional parameter
   *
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
    return new Rs(e, i, r);
  }
}
class Se {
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
class As {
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
    __publicField(this, "sessionStartedObservable", new Se());
    /// Published when the session ends: shut down, or its run() returned.
    __publicField(this, "sessionEndedObservable", new Se());
    __publicField(this, "resizeObservable", new Se());
    __publicField(this, "connectionGeneration", 0);
    __publicField(this, "session");
    __publicField(this, "modifierKeyPressed", []);
    __publicField(this, "mousePositionObservable", new Se());
    __publicField(this, "changeVisibilityObservable", new Se());
    __publicField(this, "scaleObservable", new Se());
    __publicField(this, "dynamicResizeObservable", new Se());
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
    ].filter(([s]) => (e.buttons & s) === 0).map(([, s]) => this.module.DeviceEvent.mouseButtonReleased(s));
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
    const s = i ? this.module.DeviceEvent.mouseButtonPressed : this.module.DeviceEvent.mouseButtonReleased;
    this.doTransactionFromDeviceEvents([s(e.button)]);
  }
  updateMousePosition(e) {
    this.doTransactionFromDeviceEvents([this.module.DeviceEvent.mouseMove(e.x, e.y)]), this.mousePositionObservable.publish(e);
  }
  configBuilder() {
    return new Os();
  }
  async connect(e) {
    var _a2;
    const i = ++this.connectionGeneration, r = this.session;
    r && (this.session = void 0, this.sessionEndedObservable.publish(null), r.shutdown());
    const s = () => i === this.connectionGeneration && this.session !== void 0, n = new this.module.SessionBuilder();
    if (n.proxyAddress(e.proxyAddress), n.webSocketProtocols(e.webSocketProtocols ?? []), n.destination(e.destination), n.serverDomain(e.serverDomain), n.password(e.password), n.authToken(e.authToken), n.username(e.username), n.renderCanvas(this.canvas), n.setCursorStyleCallbackContext(this), n.setCursorStyleCallback(this.setCursorStyleCallback), e.extensions.forEach((h) => {
      n.extension(h);
    }), this.onRemoteClipboardChanged != null && this.enableClipboard && n.remoteClipboardChangedCallback((h) => {
      var _a3;
      s() && ((_a3 = this.onRemoteClipboardChanged) == null ? void 0 : _a3.call(this, h));
    }), this.onForceClipboardUpdate != null && this.enableClipboard && n.forceClipboardUpdateCallback(() => {
      var _a3;
      if (s()) return (_a3 = this.onForceClipboardUpdate) == null ? void 0 : _a3.call(this);
    }), this.fileTransferProvider != null && this.enableClipboard)
      for (const h of this.fileTransferProvider.getBuilderExtensions())
        n.extension(h);
    this.onCanvasResized != null && n.canvasResizedCallback(this.onCanvasResized), e.desktopSize != null && n.desktopSize(
      new this.module.DesktopSize(e.desktopSize.width, e.desktopSize.height)
    );
    const d = await n.connect();
    if (i !== this.connectionGeneration)
      throw d.shutdown(), new Error("The connection was replaced or closed.");
    this.session = d, (_a2 = this.fileTransferProvider) == null ? void 0 : _a2.setSession(d), this.resizeObservable.publish({
      desktopSize: d.desktopSize(),
      sessionId: 0
    }), this.sessionStartedObservable.publish(null);
    const c = async () => {
      try {
        return L.info("Starting the session."), await d.run();
      } finally {
        s() && (this.session = void 0, this.sessionEndedObservable.publish(null), this.setVisibility(false));
      }
    };
    return {
      sessionId: 0,
      initialDesktopSize: d.desktopSize(),
      websocketPort: 0,
      run: c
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
        return Je.Pixel;
      case e.DOM_DELTA_LINE:
        return Je.Line;
      case e.DOM_DELTA_PAGE:
        return Je.Page;
      default:
        return Je.Pixel;
    }
  }
  mouseWheel(e) {
    const i = e.deltaY !== 0, r = i ? e.deltaY : e.deltaX, s = this.rotation_unit_from_wheel_event(e);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.wheelRotations(i, -r, s)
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
  resizeDynamic(e, i, r) {
    var _a2;
    this.dynamicResizeObservable.publish({ width: e, height: i }), (_a2 = this.session) == null ? void 0 : _a2.resize(e, i, r);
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
    (_a2 = this.session) == null ? void 0 : _a2.invokeExtension(e);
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
    let s = true;
    if (!this.supportsUnicodeKeyboardShortcuts()) {
      for (const c of ["Alt", "Control", "Meta", "AltGraph", "OS"])
        if (e.getModifierState(c)) {
          s = false;
          break;
        }
    }
    const n = e.code in qt, d = e.code in Be;
    if (n && this.updateModifierKeyState(e), d && this.syncModifier(e), !e.repeat || !n && !d) {
      const c = bi(e.code), h = Number.isNaN(c);
      if (!this.keyboardUnicodeMode && i && !h) {
        this.doTransactionFromDeviceEvents([i(c)]);
        return;
      }
      if (this.keyboardUnicodeMode && r && i) {
        if (["Dead", "Unidentified"].indexOf(e.key) != -1)
          return;
        const p = bi(e.key);
        Number.isNaN(p) && e.key.length === 1 && !n && s ? this.doTransactionFromDeviceEvents([r(e.key)]) : h || this.doTransactionFromDeviceEvents([i(c)]);
        return;
      }
    }
  }
  setCursorStyleCallback(e, i, r, s) {
    let n;
    switch (e) {
      case "hidden": {
        n = "none";
        break;
      }
      case "default": {
        n = "default";
        break;
      }
      case "url": {
        if (i == null || r == null || s == null) {
          console.error("Invalid custom cursor parameters.");
          return;
        }
        const d = new Image();
        d.src = i;
        const c = Math.round(r), h = Math.round(s);
        n = `url(${i}) ${c} ${h}, default`;
        break;
      }
      default: {
        console.error(`Unsupported cursor style: ${e}.`);
        return;
      }
    }
    this.lastCursorStyle = n, this.cursorHasOverride || (this.canvas.style.cursor = n);
  }
  syncModifier(e) {
    var _a2;
    const i = e.getModifierState(Be.CAPS_LOCK), r = e.getModifierState(Be.NUM_LOCK), s = e.getModifierState(Be.SCROLL_LOCK), n = e.getModifierState(Be.KANA_MODE);
    (_a2 = this.session) == null ? void 0 : _a2.synchronizeLockKeys(
      s,
      r,
      i,
      n
    );
  }
  updateModifierKeyState(e) {
    const i = qt[e.code];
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
class $s {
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
  resize(e, i, r) {
    this.remoteDesktopService.resizeDynamic(e, i, r);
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
    this.remoteDesktopService.invokeExtension(e);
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
var V = /* @__PURE__ */ ((t) => (t[t.Full = 0] = "Full", t[t.TextOnly = 1] = "TextOnly", t[t.TextOnlyServerOnly = 2] = "TextOnlyServerOnly", t[t.None = 3] = "None", t))(V || {}), er = /* @__PURE__ */ ((t) => (t[t.General = 0] = "General", t[t.WrongPassword = 1] = "WrongPassword", t[t.LogonFailure = 2] = "LogonFailure", t[t.AccessDenied = 3] = "AccessDenied", t[t.RDCleanPath = 4] = "RDCleanPath", t[t.ProxyConnect = 5] = "ProxyConnect", t[t.NegotiationFailure = 6] = "NegotiationFailure", t))(er || {});
const Ls = 100;
function K(t) {
  throw {
    kind: () => er.General,
    backtrace: () => t
  };
}
class Ms {
  constructor(e, i) {
    __publicField(this, "remoteDesktopService");
    __publicField(this, "module");
    __publicField(this, "ClipboardApiSupported", V.None);
    __publicField(this, "lastClientClipboardItems", {});
    __publicField(this, "lastReceivedClipboardData", {});
    __publicField(this, "lastSentClipboardData", null);
    __publicField(this, "clipboardDataToSave", null);
    __publicField(this, "lastClipboardMonitorLoopError", null);
    // When true, the clipboard monitoring loop skips reading/sending clipboard updates.
    // Used to prevent the monitoring loop from clobbering an active file upload's
    // FormatList with a text/image clipboard update.
    __publicField(this, "monitoringSuppressed", false);
    // The monitoring loop and the clipboard write waiting for focus belong to this component: a page can hold several,
    // and one being destroyed must not stop the others.
    __publicField(this, "disposed", false);
    __publicField(this, "monitoringActive", false);
    __publicField(this, "monitoringGeneration", 0);
    // A queued write or retry can finish after a newer copy, pause or disconnect.
    __publicField(this, "remoteCopyRevision", 0);
    __publicField(this, "monitorTimer");
    // Aborting it removes the listener that restarts monitoring once the `clipboard-read` permission is granted.
    __publicField(this, "resumeOnGrant");
    // Only the latest remote clipboard content is written once the window has the focus again.
    __publicField(this, "pendingFocus", null);
    // While paused (see setPaused), the clipboard goes neither way.
    __publicField(this, "paused", false);
    // Whether the latest clipboard announced to the server is the one this side sent, as far as this side knows: the
    // server's own copies are known only by the content the session fetches of them.
    __publicField(this, "offeredLatest", false);
    // Whether pausing withdrew what this side had offered, which resuming offers again.
    __publicField(this, "withdrawn", false);
    // Firefox v126 and below does not support `navigator.clipboard.read` and `navigator.clipboard.write`.
    // So, we need to define specific methods to handle text-only clipboard.
    //
    // Also, Firefox v124 and below does not support `navigator.clipboard.readText`.
    // Because of this, we cannot read the data from the clipboard at all.
    __publicField(this, "ffClipboardDataToSave", null);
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
        this.withdrawn && (this.withdrawn = false, this.lastClientClipboardItems = {});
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
    this.monitoringGeneration++, this.monitoringActive = false, (_a2 = this.resumeOnGrant) == null ? void 0 : _a2.abort(), this.resumeOnGrant = void 0, clearTimeout(this.monitorTimer), this.monitorTimer = void 0, this.clearRemoteCopy(), this.lastClientClipboardItems = {}, this.lastReceivedClipboardData = {}, this.lastSentClipboardData = null, this.lastClipboardMonitorLoopError = null, this.offeredLatest = false, this.withdrawn = false;
  }
  clearRemoteCopy() {
    this.remoteCopyRevision++, this.pendingFocus = null, this.clipboardDataToSave = null, this.ffClipboardDataToSave = null;
  }
  hasRemoteClipboardData() {
    return this.clipboardDataToSave !== null || this.ffClipboardDataToSave !== null;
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
    navigator.clipboard != null && (navigator.clipboard.read != null && navigator.clipboard.write != null ? this.ClipboardApiSupported = V.Full : navigator.clipboard.readText != null ? (this.ClipboardApiSupported = V.TextOnly, this.remoteDesktopService.emitWarningEvent(
      "Clipboard is limited to text-only data types due to an outdated browser version!"
    )) : navigator.clipboard.writeText != null && (this.ClipboardApiSupported = V.TextOnlyServerOnly, this.remoteDesktopService.emitWarningEvent(
      "Clipboard reading is not supported and writing is limited to text-only data types due to an outdated browser version!"
    )));
    let e = null;
    if (this.ClipboardApiSupported === V.Full && (e = await this.queryClipboardReadPermission(), !e))
      if (/AppleWebKit\//.test(navigator.userAgent) && !/Chrome|Chromium|Android/.test(navigator.userAgent))
        this.remoteDesktopService.autoClipboard && (this.ClipboardApiSupported = V.TextOnly);
      else
        try {
          await navigator.clipboard.read();
        } catch {
          this.ClipboardApiSupported = V.TextOnly;
        }
    if (this.ClipboardApiSupported === V.None) {
      this.remoteDesktopService.emitWarningEvent(
        "Clipboard is not supported due to an outdated browser version!"
      );
      return;
    }
    this.disposed || (this.remoteDesktopService.sessionEndedObservable.subscribe(() => this.stopMonitoring()), this.remoteDesktopService.setOnForceClipboardUpdate(this.onForceClipboardUpdate.bind(this)), this.ClipboardApiSupported === V.Full ? this.remoteDesktopService.autoClipboard ? (this.remoteDesktopService.setOnRemoteClipboardChanged(this.onRemoteClipboardChangedAutoMode.bind(this)), this.remoteDesktopService.sessionStartedObservable.subscribe(() => {
      this.disposed || (this.monitoringActive = true, (e == null ? void 0 : e.state) === "denied" ? this.resumeMonitoringOnceGranted(e, this.monitoringGeneration) : this.scheduleOnMonitorClipboardUpdate());
    })) : this.remoteDesktopService.setOnRemoteClipboardChanged(
      this.onRemoteClipboardChangedManualMode.bind(this)
    ) : this.remoteDesktopService.setOnRemoteClipboardChanged(this.ffOnRemoteClipboardChanged.bind(this)));
  }
  // Copies clipboard content received from the server to the local clipboard.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async saveRemoteClipboardData() {
    if (this.ClipboardApiSupported !== V.Full)
      return await this.ffSaveRemoteClipboardData();
    this.clipboardDataToSave == null && K("The server did not send the clipboard data.");
    try {
      const e = this.remoteCopyRevision, i = this.clipboardDataToSave, r = this.clipboardDataToRecord(i), s = new ClipboardItem(r);
      await navigator.clipboard.write([s]), e === this.remoteCopyRevision && (this.lastReceivedClipboardData = this.clipboardDataToClipboardItemsRecord(i), this.clipboardDataToSave = null);
    } catch (e) {
      K("Failed to write to the clipboard: " + e);
    }
  }
  // Sends local clipboard's content to the server.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async sendClipboardData() {
    const e = this.monitoringGeneration;
    if (this.paused && K("The clipboard is paused."), this.ClipboardApiSupported !== V.Full)
      return await this.ffSendClipboardData(e);
    const i = await navigator.clipboard.read().catch((n) => {
      K("Failed to read from the clipboard: " + n);
    });
    i.length == 0 && K("The clipboard has no data.");
    const r = i[0];
    r.types.some((n) => n.startsWith("text/") || n.startsWith("image/png")) || K("The clipboard has no data of supported type (text or image).");
    const s = new this.module.ClipboardData();
    for (const n of r.types) {
      const d = n.startsWith("text/"), c = await r.getType(n);
      d ? s.addText(n, await c.text()) : s.addBinary(n, new Uint8Array(await c.arrayBuffer()));
    }
    (this.paused || this.disposed || e !== this.monitoringGeneration) && K("The clipboard is paused or the session has ended."), s.isEmpty() || (this.lastSentClipboardData = s, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(s));
  }
  scheduleOnMonitorClipboardUpdate() {
    clearTimeout(this.monitorTimer), this.monitorTimer = this.monitoringActive && !this.disposed ? setTimeout(() => {
      this.monitorTimer = void 0, this.onMonitorClipboard();
    }, Ls) : void 0;
  }
  // With several sessions on a page, the automatic clipboard sync belongs to the one with the keyboard focus: the
  // others neither send the local clipboard nor overwrite it.
  isFocused() {
    return document.hasFocus() && this.remoteDesktopService.hasFocus();
  }
  runWhenWindowFocused(e) {
    if (this.disposed)
      return;
    const i = this.remoteCopyRevision;
    this.isFocused() ? Promise.resolve().then(() => {
      if (i === this.remoteCopyRevision) {
        if (!this.isFocused()) {
          this.pendingFocus = e;
          return;
        }
        return e();
      }
    }).catch((r) => console.error("Failed to set client clipboard: " + r)) : this.pendingFocus = e;
  }
  /**
   * Runs the clipboard write that waited for this session to have the focus (the component calls it on focus).
   */
  flushFocused() {
    if (!this.isFocused())
      return;
    const e = this.pendingFocus;
    this.pendingFocus = null, e && this.runWhenWindowFocused(e);
  }
  // This function is required to convert `ClipboardData` to an object that can be used
  // with `ClipboardItem` API.
  clipboardDataToRecord(e) {
    const i = {};
    for (const r of e.items()) {
      const s = r.mimeType();
      i[s] = new Blob([r.value()], { type: s });
    }
    return i;
  }
  clipboardDataToClipboardItemsRecord(e) {
    const i = {};
    for (const r of e.items()) {
      const s = r.mimeType();
      i[s] = r.value();
    }
    return i;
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
    this.serverCopied() || (this.clipboardDataToSave = e, this.remoteDesktopService.emitClipboardRemoteUpdateEvent());
  }
  // This callback is required to update client clipboard state when remote side has changed.
  onRemoteClipboardChangedAutoMode(e) {
    if (this.serverCopied()) return;
    const i = this.remoteCopyRevision;
    this.runWhenWindowFocused(async () => {
      try {
        const r = new ClipboardItem(this.clipboardDataToRecord(e));
        await navigator.clipboard.write([r]), i === this.remoteCopyRevision && (this.lastReceivedClipboardData = this.clipboardDataToClipboardItemsRecord(e));
      } catch {
        i === this.remoteCopyRevision && (this.clipboardDataToSave = e, this.remoteDesktopService.emitClipboardRemoteUpdateEvent());
      }
    });
  }
  isCurrentMonitor(e) {
    return !this.disposed && this.monitoringActive && e === this.monitoringGeneration;
  }
  // Called periodically to monitor clipboard changes
  async onMonitorClipboard() {
    const e = this.monitoringGeneration;
    let i = false;
    try {
      if (!this.isCurrentMonitor(e) || this.monitoringSuppressed || this.paused || !this.isFocused())
        return;
      const r = await navigator.clipboard.read();
      if (r.length == 0)
        return;
      const s = r[0];
      if (!s.types.some((c) => c.startsWith("text/") || c.startsWith("image/png")))
        return;
      const n = {};
      let d = true;
      for (const c of s.types) {
        const h = c.startsWith("text/"), p = await s.getType(c), b = h ? await p.text() : new Uint8Array(await p.arrayBuffer()), m = h ? function(l, a) {
          return l === a;
        } : function(l, a) {
          return !(l instanceof Uint8Array) || !(a instanceof Uint8Array) ? false : l.length === a.length && l.every((u, f) => u === a[f]);
        };
        if (!this.isCurrentMonitor(e))
          return;
        const o = this.lastClientClipboardItems[c];
        m(o, b) || (m(this.lastReceivedClipboardData[c], b) ? this.lastClientClipboardItems[c] = this.lastReceivedClipboardData[c] : d = false), n[c] = b;
      }
      if (!d && this.isCurrentMonitor(e) && !this.monitoringSuppressed && !this.paused && this.isFocused()) {
        this.lastClientClipboardItems = n;
        const c = new this.module.ClipboardData();
        Object.entries(n).forEach(([h, p]) => {
          p != null && (h.startsWith("text/") && typeof p == "string" ? c.addText(h, p) : h.startsWith("image/") && p instanceof Uint8Array && c.addBinary(h, p));
        }), c.isEmpty() || (this.lastSentClipboardData = c, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(c));
      }
    } catch (r) {
      if (!this.isCurrentMonitor(e))
        return;
      if (r instanceof DOMException && r.name === "NotAllowedError" && document.hasFocus()) {
        const s = await this.queryClipboardReadPermission();
        if (!this.isCurrentMonitor(e))
          return;
        if ((s == null ? void 0 : s.state) !== "granted") {
          console.warn(`Clipboard monitoring disabled: ${r.message}`), s != null && this.resumeMonitoringOnceGranted(s, e), i = true;
          return;
        }
      }
      r instanceof Error && ((this.lastClipboardMonitorLoopError === null || this.lastClipboardMonitorLoopError.toString() !== r.toString()) && console.error("Clipboard monitoring error: " + r), this.lastClipboardMonitorLoopError = r);
    } finally {
      !i && this.isCurrentMonitor(e) && this.scheduleOnMonitorClipboardUpdate();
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
    i !== "" && (this.ffClipboardDataToSave = i, this.remoteDesktopService.emitClipboardRemoteUpdateEvent());
  }
  // Firefox specific function. We are using text-only clipboard API here.
  //
  // Copies clipboard content received from the server to the local clipboard.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async ffSaveRemoteClipboardData() {
    this.ffClipboardDataToSave == null && K("The server did not send the clipboard data.");
    try {
      const e = this.remoteCopyRevision;
      await navigator.clipboard.writeText(this.ffClipboardDataToSave), e === this.remoteCopyRevision && (this.ffClipboardDataToSave = null);
    } catch (e) {
      K("Failed to write to the clipboard: " + e);
    }
  }
  // Firefox specific function. We are using text-only clipboard API here.
  //
  // Sends local clipboard's content to the server.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async ffSendClipboardData(e) {
    this.ClipboardApiSupported !== V.TextOnly && K("The browser does not support clipboard read.");
    const i = await navigator.clipboard.readText().catch((s) => {
      K("Failed to read from the clipboard: " + s);
    });
    i.length == 0 && K("The clipboard has no data.");
    const r = new this.module.ClipboardData();
    r.addText("text/plain", i), (this.paused || this.disposed || e !== this.monitoringGeneration) && K("The clipboard is paused or the session has ended."), r.isEmpty() || (this.lastSentClipboardData = r, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(r));
  }
}
function tr(t = window) {
  const e = t.document.documentElement, i = t.document.getElementsByTagName("body")[0];
  return {
    x: t.innerWidth ?? e.clientWidth ?? i.clientWidth,
    y: t.innerHeight ?? e.clientHeight ?? i.clientHeight
  };
}
function Ps(t, e = window) {
  if (t) {
    const i = t.getBoundingClientRect();
    if (i.width > 0 && i.height > 0)
      return { x: i.right, y: i.bottom };
  }
  return tr(e);
}
var Fs = (t, e) => e(t, true), Ns = (t, e) => e(t, false), Us = (t) => t.preventDefault(), Bs = /* @__PURE__ */ as('<div class="svelte-1v9cu6x"><div><div class="screen-viewer svelte-1v9cu6x"><canvas id="renderer" tabindex="0" class="svelte-1v9cu6x"></canvas></div></div></div>');
const zs = {
  hash: "svelte-1v9cu6x",
  code: `.screen-wrapper.svelte-1v9cu6x {position:relative;}.capturing-inputs.svelte-1v9cu6x {outline:1px solid rgba(0, 97, 166, 0.7);outline-offset:-1px;}canvas.svelte-1v9cu6x {
        /* Not inline: an inline canvas sits on a text baseline, so its line box runs a few pixels past it. */display:block;width:100%;height:100%;}.svelte-1v9cu6x::selection {background-color:transparent;}.screen-wrapper.hidden.svelte-1v9cu6x {pointer-events:none !important;position:absolute !important;visibility:hidden;height:100%;width:100%;transform:translate(-100%, -100%);}`
};
function ir(t, e) {
  Vi(e, true), ds(t, zs);
  let i = ut(e, "scale"), r = ut(e, "verbose"), s = ut(e, "flexcenter"), n = ut(e, "module"), d = Mt(false), c = () => {
    var _a2, _b2;
    return L.info(`
            capturingInputs: ${document.activeElement === b}
            current active element: ${document.activeElement}
        `), ((_b2 = (_a2 = document.activeElement) == null ? void 0 : _a2.shadowRoot) == null ? void 0 : _b2.firstElementChild) === h;
  }, h, p, b, m = Mt(""), o = Mt(""), l = new As(n()), a = new Ms(l, n()), u = new $s(l, a), f = me.Fit, O = false, A;
  function w(v) {
    c() && Ve(v);
  }
  function y() {
    fe(), it(), window.addEventListener("keydown", w, false), window.addEventListener("keyup", w, false), window.addEventListener("focus", pe), window.addEventListener("focusin", pe), window.addEventListener("blur", be), document.addEventListener("visibilitychange", Ge);
  }
  function $() {
    s() === "true" && (h.style.flexGrow = "", h.style.display = "", h.style.justifyContent = "", h.style.alignItems = "");
  }
  function M(v) {
    s() === "true" && (h.style.flexGrow = "1", h.style.display = "flex", h.style.justifyContent = "center", h.style.alignItems = "center");
  }
  function ee(v, T, P) {
    let R = `height: ${v}; width: ${T}`;
    R = `${R}; max-height: ${v}; max-width: ${T}; min-height: ${v}; min-width: ${T}`, G(m, De(R));
  }
  function ae(v, T, P) {
    G(o, `height: ${v}; width: ${T}; overflow: ${P}`);
  }
  const Ee = (v) => {
    te(i());
  };
  function fe() {
    l.resizeObservable.subscribe((v) => {
      L.info(`Resize canvas to: ${v.desktopSize.width}x${v.desktopSize.height}`), b.width = v.desktopSize.width, b.height = v.desktopSize.height, te(i());
    });
  }
  function it() {
    window.addEventListener("resize", Ee), l.scaleObservable.subscribe((v) => {
      L.info("Change scale!"), te(v);
    }), l.dynamicResizeObservable.subscribe((v) => {
      L.info(`Dynamic resize!, width: ${v.width}, height: ${v.height}`), ee(v.height.toString() + "px", v.width.toString() + "px");
    }), l.changeVisibilityObservable.subscribe((v) => {
      G(d, De(v)), v && (ae("100%", "100%", "hidden"), clearTimeout(A), A = setTimeout(() => te(i()), 150));
    });
  }
  function rt() {
    te(f);
  }
  function te(v) {
    if (!O && ($(), U(d)))
      switch (v) {
        case "fit":
        case me.Fit:
          L.info("Size to fit"), f = me.Fit, i("fit"), At();
          break;
        case "full":
        case me.Full:
          L.info("Size to full"), f = me.Full, Re(), i("full");
          break;
        case "real":
        case me.Real:
          L.info("Size to real"), f = me.Real, Oe(), i("real");
          break;
      }
  }
  function Re() {
    const v = qe(), T = v.x, P = v.y;
    let R = b.width, z = b.height;
    const F = Math.min(T / b.width, P / b.height);
    R = R * F, z = z * F, ae(`${P}px`, `${T}px`, "hidden"), R = R > 0 ? R : 0, z = z > 0 ? z : 0, ee(`${z}px`, `${R}px`);
  }
  function At(v = false) {
    const T = Le(), P = p.getBoundingClientRect(), R = T.x - P.x, z = T.y - P.y;
    let F = b.width, ve = b.height;
    if (!v || R < b.width || z < b.height) {
      const Fe = Math.min(R / b.width, z / b.height);
      F = F * Fe, ve = ve * Fe;
    }
    F = F > 0 ? F : 0, ve = ve > 0 ? ve : 0, ae("initial", "initial", "hidden"), ee(`${ve}px`, `${F}px`), M();
  }
  function Oe() {
    const v = Le(), T = p.getBoundingClientRect(), P = v.x - T.x, R = v.y - T.y;
    P < b.width || R < b.height ? ae(`${Math.min(R, b.height)}px`, `${Math.min(P, b.width)}px`, "auto") : ae("initial", "initial", "initial"), ee(`${b.height}px`, `${b.width}px`), M();
  }
  function Ae(v) {
    const T = b == null ? void 0 : b.getBoundingClientRect(), P = (b == null ? void 0 : b.width) / T.width, R = (b == null ? void 0 : b.height) / T.height, z = {
      x: Math.round((v.clientX - T.left) * P),
      y: Math.round((v.clientY - T.top) * R)
    };
    l.updateMousePosition(z);
  }
  function Ke(v, T) {
    l.mouseButtonState(v, T, true);
  }
  function st(v) {
    l.mouseWheel(v);
  }
  function $t(v) {
    b.focus({ preventScroll: true }), l.mouseIn(v);
  }
  function $e(v) {
    l.mouseOut(v);
  }
  function Ve(v) {
    return l.sendKeyboardEvent(v), true;
  }
  function qe() {
    return tr();
  }
  function Le() {
    return Ps(e.$$host);
  }
  async function nt() {
    L.info("Start canvas initialization..."), b.width = 800, b.height = 600, l.setCanvas(b), l.setOnCanvasResized(rt), y();
  }
  function ke() {
    let v = {
      irgUserInteraction: u.getExposedFunctions()
    };
    L.info("Component ready"), L.info("Dispatching ready event"), h.dispatchEvent(new CustomEvent("ready", {
      detail: v,
      bubbles: true,
      composed: true
    }));
  }
  function pe() {
    a.flushFocused();
  }
  function be() {
    l.focusLost();
  }
  function Ge() {
    document.visibilityState === "hidden" && l.focusLost();
  }
  Zi(async () => {
    if (L.verbose = r() === "true", L.info("Dom ready"), await nt(), !O) {
      try {
        await a.initClipboard();
      } catch (v) {
        L.error("Clipboard initialization failed: " + v);
      }
      O || ke();
    }
  }), ps(() => {
    O = true, clearTimeout(A), a.dispose(), window.removeEventListener("resize", Ee), window.removeEventListener("keydown", w, false), window.removeEventListener("keyup", w, false), window.removeEventListener("focus", pe), window.removeEventListener("focusin", pe), window.removeEventListener("blur", be), document.removeEventListener("visibilitychange", Ge);
  });
  var ie = Bs(), le = Ft(ie);
  let Me;
  var Pe = Ft(le), j = Ft(Pe);
  return j.__mousemove = Ae, j.__mousedown = [Fs, Ke], j.__mouseup = [Ns, Ke], j.__contextmenu = [Us], Nt(j, (v) => b = v, () => b), Pt(Pe), Pt(le), Nt(le, (v) => p = v, () => p), Pt(ie), Nt(ie, (v) => h = v, () => h), Yr(() => {
    Me = hs(le, 1, `screen-wrapper scale-${i() ?? ""}`, "svelte-1v9cu6x", Me, {
      hidden: !U(d),
      "capturing-inputs": c
    }), ui(le, "style", U(o)), ui(Pe, "style", U(m));
  }), lt("mouseleave", j, (v) => {
    $e(v);
  }), lt("mouseenter", j, (v) => {
    $t(v);
  }), lt("wheel", j, st), lt("selectstart", j, (v) => {
    v.preventDefault();
  }), ji(t, ie), qi({
    get scale() {
      return i();
    },
    set scale(v) {
      i(v), Ye();
    },
    get verbose() {
      return r();
    },
    set verbose(v) {
      r(v), Ye();
    },
    get flexcenter() {
      return s();
    },
    set flexcenter(v) {
      s(v), Ye();
    },
    get module() {
      return n();
    },
    set module(v) {
      n(v), Ye();
    }
  });
}
ns([
  "mousemove",
  "mousedown",
  "mouseup",
  "contextmenu"
]);
customElements.define("iron-remote-desktop", ws(
  ir,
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
const Is = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ir
}, Symbol.toStringTag, { value: "Module" }));
export {
  Rs as Config,
  Os as ConfigBuilder,
  Is as default
};
