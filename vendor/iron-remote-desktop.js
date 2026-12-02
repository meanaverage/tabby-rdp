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
const ar = 2, lr = "[", ur = "]", et = {}, K = Symbol(), si = false, J = 2, gi = 4, Dt = 8, jt = 16, _e = 32, Ke = 64, vt = 128, Y = 256, mt = 512, q = 1024, Ce = 2048, We = 4096, wt = 8192, Tt = 16384, dr = 32768, cr = 65536, hr = 1 << 19, yi = 1 << 20, ct = Symbol("$state"), fr = Symbol("legacy props");
var xi = Array.isArray, pr = Array.prototype.indexOf, br = Array.from, gt = Object.keys, yt = Object.defineProperty, ze = Object.getOwnPropertyDescriptor, vr = Object.getOwnPropertyDescriptors, mr = Object.prototype, wr = Array.prototype, _i = Object.getPrototypeOf;
function Ci(t) {
  for (var e = 0; e < t.length; e++)
    t[e]();
}
let it = [], Kt = [];
function Ei() {
  var t = it;
  it = [], Ci(t);
}
function gr() {
  var t = Kt;
  Kt = [], Ci(t);
}
function Yt(t) {
  it.length === 0 && queueMicrotask(Ei), it.push(t);
}
function ni() {
  it.length > 0 && Ei(), Kt.length > 0 && gr();
}
function ki(t) {
  return t === this.v;
}
function yr(t, e) {
  return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function";
}
function xr(t) {
  return !yr(t, this.v);
}
function _r(t) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Cr() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Er(t) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function kr() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Sr() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function Dr() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Tr() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Rr() {
  throw new Error("https://svelte.dev/e/state_unsafe_local_read");
}
function Or() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
let Ar = false;
function ne(t, e) {
  var i = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: t,
    reactions: null,
    equals: ki,
    rv: 0,
    wv: 0
  };
  return i;
}
function Ft(t) {
  return /* @__PURE__ */ $r(ne(t));
}
// @__NO_SIDE_EFFECTS__
function Si(t, e = false) {
  const i = ne(t);
  return e || (i.equals = xr), i;
}
// @__NO_SIDE_EFFECTS__
function $r(t) {
  return k !== null && !Z && (k.f & J) !== 0 && (oe === null ? Nr([t]) : oe.push(t)), t;
}
function V(t, e) {
  return k !== null && !Z && Yi() && (k.f & (J | jt)) !== 0 && // If the source was created locally within the current derived, then
  // we allow the mutation.
  (oe === null || !oe.includes(t)) && Or(), Mr(t, e);
}
function Mr(t, e) {
  return t.equals(e) || (t.v, t.v = e, t.wv = Ni(), Di(t, Ce), D !== null && (D.f & q) !== 0 && (D.f & (_e | Ke)) === 0 && (de === null ? Ur([t]) : de.push(t))), e;
}
function Di(t, e) {
  var i = t.reactions;
  if (i !== null)
    for (var r = i.length, s = 0; s < r; s++) {
      var n = i[s], d = n.f;
      (d & Ce) === 0 && (he(n, e), (d & (q | Y)) !== 0 && ((d & J) !== 0 ? Di(
        /** @type {Derived} */
        n,
        We
      ) : Qt(
        /** @type {Effect} */
        n
      )));
    }
}
// @__NO_SIDE_EFFECTS__
function Ti(t) {
  var e = J | Ce, i = k !== null && (k.f & J) !== 0 ? (
    /** @type {Derived} */
    k
  ) : null;
  return D === null || i !== null && (i.f & Y) !== 0 ? e |= Y : D.f |= yi, {
    ctx: B,
    deps: null,
    effects: null,
    equals: ki,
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
function Ri(t) {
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
function Lr(t) {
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
function Pr(t) {
  var e, i = D;
  ye(Lr(t));
  try {
    Ri(t), e = Bi(t);
  } finally {
    ye(i);
  }
  return e;
}
function Oi(t) {
  var e = Pr(t), i = (we || (t.f & Y) !== 0) && t.deps !== null ? We : q;
  he(t, i), t.equals(e) || (t.v = e, t.wv = Ni());
}
function Xt(t) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let Q = false;
function lt(t) {
  Q = t;
}
let z;
function xt(t) {
  if (t === null)
    throw Xt(), et;
  return z = t;
}
function Ai() {
  return xt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ Rt(z)
  );
}
function Nt(t) {
  if (Q) {
    if (/* @__PURE__ */ Rt(z) !== null)
      throw Xt(), et;
    z = t;
  }
}
function De(t, e = null, i) {
  if (typeof t != "object" || t === null || ct in t)
    return t;
  const r = _i(t);
  if (r !== mr && r !== wr)
    return t;
  var s = /* @__PURE__ */ new Map(), n = xi(t), d = ne(0);
  n && s.set("length", ne(
    /** @type {any[]} */
    t.length
  ));
  var p;
  return new Proxy(
    /** @type {any} */
    t,
    {
      defineProperty(c, b, h) {
        (!("value" in h) || h.configurable === false || h.enumerable === false || h.writable === false) && Dr();
        var m = s.get(b);
        return m === void 0 ? (m = ne(h.value), s.set(b, m)) : V(m, De(h.value, p)), true;
      },
      deleteProperty(c, b) {
        var h = s.get(b);
        if (h === void 0)
          b in c && s.set(b, ne(K));
        else {
          if (n && typeof b == "string") {
            var m = (
              /** @type {Source<number>} */
              s.get("length")
            ), o = Number(b);
            Number.isInteger(o) && o < m.v && V(m, o);
          }
          V(h, K), oi(d);
        }
        return true;
      },
      get(c, b, h) {
        var _a2;
        if (b === ct)
          return t;
        var m = s.get(b), o = b in c;
        if (m === void 0 && (!o || ((_a2 = ze(c, b)) == null ? void 0 : _a2.writable)) && (m = ne(De(o ? c[b] : K, p)), s.set(b, m)), m !== void 0) {
          var l = U(m);
          return l === K ? void 0 : l;
        }
        return Reflect.get(c, b, h);
      },
      getOwnPropertyDescriptor(c, b) {
        var h = Reflect.getOwnPropertyDescriptor(c, b);
        if (h && "value" in h) {
          var m = s.get(b);
          m && (h.value = U(m));
        } else if (h === void 0) {
          var o = s.get(b), l = o == null ? void 0 : o.v;
          if (o !== void 0 && l !== K)
            return {
              enumerable: true,
              configurable: true,
              value: l,
              writable: true
            };
        }
        return h;
      },
      has(c, b) {
        var _a2;
        if (b === ct)
          return true;
        var h = s.get(b), m = h !== void 0 && h.v !== K || Reflect.has(c, b);
        if (h !== void 0 || D !== null && (!m || ((_a2 = ze(c, b)) == null ? void 0 : _a2.writable))) {
          h === void 0 && (h = ne(m ? De(c[b], p) : K), s.set(b, h));
          var o = U(h);
          if (o === K)
            return false;
        }
        return m;
      },
      set(c, b, h, m) {
        var _a2;
        var o = s.get(b), l = b in c;
        if (n && b === "length")
          for (var a = h; a < /** @type {Source<number>} */
          o.v; a += 1) {
            var u = s.get(a + "");
            u !== void 0 ? V(u, K) : a in c && (u = ne(K), s.set(a + "", u));
          }
        o === void 0 ? (!l || ((_a2 = ze(c, b)) == null ? void 0 : _a2.writable)) && (o = ne(void 0), V(o, De(h, p)), s.set(b, o)) : (l = o.v !== K, V(o, De(h, p)));
        var f = Reflect.getOwnPropertyDescriptor(c, b);
        if ((f == null ? void 0 : f.set) && f.set.call(m, h), !l) {
          if (n && typeof b == "string") {
            var O = (
              /** @type {Source<number>} */
              s.get("length")
            ), A = Number(b);
            Number.isInteger(A) && A >= O.v && V(O, A + 1);
          }
          oi(d);
        }
        return true;
      },
      ownKeys(c) {
        U(d);
        var b = Reflect.ownKeys(c).filter((o) => {
          var l = s.get(o);
          return l === void 0 || l.v !== K;
        });
        for (var [h, m] of s)
          m.v !== K && !(h in c) && b.push(h);
        return b;
      },
      setPrototypeOf() {
        Tr();
      }
    }
  );
}
function oi(t, e = 1) {
  V(t, t.v + e);
}
var ai, $i, Mi, Li;
function Wt() {
  if (ai === void 0) {
    ai = window, $i = /Firefox/.test(navigator.userAgent);
    var t = Element.prototype, e = Node.prototype;
    Mi = ze(e, "firstChild").get, Li = ze(e, "nextSibling").get, t.__click = void 0, t.__className = void 0, t.__attributes = null, t.__styles = null, t.__e = void 0, Text.prototype.__t = void 0;
  }
}
function Pi(t = "") {
  return document.createTextNode(t);
}
// @__NO_SIDE_EFFECTS__
function _t(t) {
  return Mi.call(t);
}
// @__NO_SIDE_EFFECTS__
function Rt(t) {
  return Li.call(t);
}
function Ut(t, e) {
  if (!Q)
    return /* @__PURE__ */ _t(t);
  var i = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ _t(z)
  );
  return i === null && (i = z.appendChild(Pi())), xt(i), i;
}
function Fr(t) {
  t.textContent = "";
}
let ht = false, Ct = false, Et = null, ft = false, Zt = false;
function li(t) {
  Zt = t;
}
let tt = [];
let k = null, Z = false;
function ge(t) {
  k = t;
}
let D = null;
function ye(t) {
  D = t;
}
let oe = null;
function Nr(t) {
  oe = t;
}
let N = null, W = 0, de = null;
function Ur(t) {
  de = t;
}
let Fi = 1, kt = 0, we = false;
function Ni() {
  return ++Fi;
}
function Ot(t) {
  var _a2;
  var e = t.f;
  if ((e & Ce) !== 0)
    return true;
  if ((e & We) !== 0) {
    var i = t.deps, r = (e & Y) !== 0;
    if (i !== null) {
      var s, n, d = (e & mt) !== 0, p = r && D !== null && !we, c = i.length;
      if (d || p) {
        var b = (
          /** @type {Derived} */
          t
        ), h = b.parent;
        for (s = 0; s < c; s++)
          n = i[s], (d || !((_a2 = n == null ? void 0 : n.reactions) == null ? void 0 : _a2.includes(b))) && (n.reactions ?? (n.reactions = [])).push(b);
        d && (b.f ^= mt), p && h !== null && (h.f & Y) === 0 && (b.f ^= Y);
      }
      for (s = 0; s < c; s++)
        if (n = i[s], Ot(
          /** @type {Derived} */
          n
        ) && Oi(
          /** @type {Derived} */
          n
        ), n.wv > t.wv)
          return true;
    }
    (!r || D !== null && !we) && he(t, q);
  }
  return false;
}
function Br(t, e) {
  for (var i = e; i !== null; ) {
    if ((i.f & vt) !== 0)
      try {
        i.fn(t);
        return;
      } catch {
        i.f ^= vt;
      }
    i = i.parent;
  }
  throw ht = false, t;
}
function Ir(t) {
  return (t.f & Tt) === 0 && (t.parent === null || (t.parent.f & vt) === 0);
}
function At(t, e, i, r) {
  if (ht) {
    if (i === null && (ht = false), Ir(e))
      throw t;
    return;
  }
  i !== null && (ht = true);
  {
    Br(t, e);
    return;
  }
}
function Ui(t, e, i = true) {
  var r = t.reactions;
  if (r !== null)
    for (var s = 0; s < r.length; s++) {
      var n = r[s];
      (n.f & J) !== 0 ? Ui(
        /** @type {Derived} */
        n,
        e,
        false
      ) : e === n && (i ? he(n, Ce) : (n.f & q) !== 0 && he(n, We), Qt(
        /** @type {Effect} */
        n
      ));
    }
}
function Bi(t) {
  var _a2;
  var e = N, i = W, r = de, s = k, n = we, d = oe, p = B, c = Z, b = t.f;
  N = /** @type {null | Value[]} */
  null, W = 0, de = null, we = (b & Y) !== 0 && (Z || !ft || k === null), k = (b & (_e | Ke)) === 0 ? t : null, oe = null, ui(t.ctx), Z = false, kt++;
  try {
    var h = (
      /** @type {Function} */
      (0, t.fn)()
    ), m = t.deps;
    if (N !== null) {
      var o;
      if (St(t, W), m !== null && W > 0)
        for (m.length = W + N.length, o = 0; o < N.length; o++)
          m[W + o] = N[o];
      else
        t.deps = m = N;
      if (!we)
        for (o = W; o < m.length; o++)
          ((_a2 = m[o]).reactions ?? (_a2.reactions = [])).push(t);
    } else m !== null && W < m.length && (St(t, W), m.length = W);
    if (Yi() && de !== null && !Z && m !== null && (t.f & (J | We | Ce)) === 0)
      for (o = 0; o < /** @type {Source[]} */
      de.length; o++)
        Ui(
          de[o],
          /** @type {Effect} */
          t
        );
    return s !== null && kt++, h;
  } finally {
    N = e, W = i, de = r, k = s, we = n, oe = d, ui(p), Z = c;
  }
}
function zr(t, e) {
  let i = e.reactions;
  if (i !== null) {
    var r = pr.call(i, t);
    if (r !== -1) {
      var s = i.length - 1;
      s === 0 ? i = e.reactions = null : (i[r] = i[s], i.pop());
    }
  }
  i === null && (e.f & J) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (N === null || !N.includes(e)) && (he(e, We), (e.f & (Y | mt)) === 0 && (e.f ^= mt), Ri(
    /** @type {Derived} **/
    e
  ), St(
    /** @type {Derived} **/
    e,
    0
  ));
}
function St(t, e) {
  var i = t.deps;
  if (i !== null)
    for (var r = e; r < i.length; r++)
      zr(t, i[r]);
}
function Jt(t) {
  var e = t.f;
  if ((e & Tt) === 0) {
    he(t, q);
    var i = D, r = B, s = ft;
    D = t, ft = true;
    try {
      (e & jt) !== 0 ? ts(t) : Wi(t), Ki(t);
      var n = Bi(t);
      t.teardown = typeof n == "function" ? n : null, t.wv = Fi;
      var d = t.deps, p;
      si && Ar && t.f & Ce;
    } catch (c) {
      At(c, t, i, r || t.ctx);
    } finally {
      ft = s, D = i;
    }
  }
}
function Kr() {
  try {
    kr();
  } catch (t) {
    if (Et !== null)
      At(t, Et, null);
    else
      throw t;
  }
}
function Ii() {
  try {
    for (var t = 0; tt.length > 0; ) {
      t++ > 1e3 && Kr();
      var e = tt, i = e.length;
      tt = [];
      for (var r = 0; r < i; r++) {
        var s = e[r];
        (s.f & q) === 0 && (s.f ^= q);
        var n = Vr(s);
        Wr(n);
      }
    }
  } finally {
    Ct = false, Et = null;
  }
}
function Wr(t) {
  var e = t.length;
  if (e !== 0)
    for (var i = 0; i < e; i++) {
      var r = t[i];
      if ((r.f & (Tt | wt)) === 0)
        try {
          Ot(r) && (Jt(r), r.deps === null && r.first === null && r.nodes_start === null && (r.teardown === null ? Vi(r) : r.fn = null));
        } catch (s) {
          At(s, r, null, r.ctx);
        }
    }
}
function Qt(t) {
  Ct || (Ct = true, queueMicrotask(Ii));
  for (var e = Et = t; e.parent !== null; ) {
    e = e.parent;
    var i = e.f;
    if ((i & (Ke | _e)) !== 0) {
      if ((i & q) === 0) return;
      e.f ^= q;
    }
  }
  tt.push(e);
}
function Vr(t) {
  for (var e = [], i = t.first; i !== null; ) {
    var r = i.f, s = (r & _e) !== 0, n = s && (r & q) !== 0;
    if (!n && (r & wt) === 0) {
      if ((r & gi) !== 0)
        e.push(i);
      else if (s)
        i.f ^= q;
      else {
        var d = k;
        try {
          k = i, Ot(i) && Jt(i);
        } catch (b) {
          At(b, i, null, i.ctx);
        } finally {
          k = d;
        }
      }
      var p = i.first;
      if (p !== null) {
        i = p;
        continue;
      }
    }
    var c = i.parent;
    for (i = i.next; i === null && c !== null; )
      i = c.next, c = c.parent;
  }
  return e;
}
function Xe(t) {
  var e;
  for (ni(); tt.length > 0; )
    Ct = true, Ii(), ni();
  return (
    /** @type {T} */
    e
  );
}
function U(t) {
  var e = t.f, i = (e & J) !== 0;
  if (k !== null && !Z) {
    oe !== null && oe.includes(t) && Rr();
    var r = k.deps;
    t.rv < kt && (t.rv = kt, N === null && r !== null && r[W] === t ? W++ : N === null ? N = [t] : (!we || !N.includes(t)) && N.push(t));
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
  t, Ot(s) && Oi(s)), t.v;
}
function $t(t) {
  var e = Z;
  try {
    return Z = true, t();
  } finally {
    Z = e;
  }
}
const qr = -7169;
function he(t, e) {
  t.f = t.f & qr | e;
}
function Gr(t) {
  D === null && k === null && Er(), k !== null && (k.f & Y) !== 0 && D === null && Cr(), Zt && _r();
}
function Hr(t, e) {
  var i = e.last;
  i === null ? e.last = e.first = t : (i.next = t, t.prev = i, e.last = t);
}
function Te(t, e, i, r = true) {
  var s = (t & Ke) !== 0, n = D, d = {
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
      Jt(d), d.f |= dr;
    } catch (b) {
      throw xe(d), b;
    }
  else e !== null && Qt(d);
  var p = i && d.deps === null && d.first === null && d.nodes_start === null && d.teardown === null && (d.f & (yi | vt)) === 0;
  if (!p && !s && r && (n !== null && Hr(d, n), k !== null && (k.f & J) !== 0)) {
    var c = (
      /** @type {Derived} */
      k
    );
    (c.effects ?? (c.effects = [])).push(d);
  }
  return d;
}
function jr(t) {
  const e = Te(Dt, null, false);
  return he(e, q), e.teardown = t, e;
}
function Yr(t) {
  Gr();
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
    var r = ei(t);
    return r;
  }
}
function Xr(t) {
  const e = Te(Ke, t, true);
  return () => {
    xe(e);
  };
}
function Zr(t) {
  const e = Te(Ke, t, true);
  return (i = {}) => new Promise((r) => {
    i.outro ? is(e, () => {
      xe(e), r(void 0);
    }) : (xe(e), r(void 0));
  });
}
function ei(t) {
  return Te(gi, t, false);
}
function zi(t) {
  return Te(Dt, t, true);
}
function Jr(t, e = [], i = Ti) {
  const r = e.map(i);
  return Qr(() => t(...r.map(U)));
}
function Qr(t, e = 0) {
  return Te(Dt | jt | e, t, true);
}
function es(t, e = true) {
  return Te(Dt | _e, t, true, e);
}
function Ki(t) {
  var e = t.teardown;
  if (e !== null) {
    const i = Zt, r = k;
    li(true), ge(null);
    try {
      e.call(null);
    } finally {
      li(i), ge(r);
    }
  }
}
function Wi(t, e = false) {
  var i = t.first;
  for (t.first = t.last = null; i !== null; ) {
    var r = i.next;
    xe(i, e), i = r;
  }
}
function ts(t) {
  for (var e = t.first; e !== null; ) {
    var i = e.next;
    (e.f & _e) === 0 && xe(e), e = i;
  }
}
function xe(t, e = true) {
  var i = false;
  if ((e || (t.f & hr) !== 0) && t.nodes_start !== null) {
    for (var r = t.nodes_start, s = t.nodes_end; r !== null; ) {
      var n = r === s ? null : (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Rt(r)
      );
      r.remove(), r = n;
    }
    i = true;
  }
  Wi(t, e && !i), St(t, 0), he(t, Tt);
  var d = t.transitions;
  if (d !== null)
    for (const c of d)
      c.stop();
  Ki(t);
  var p = t.parent;
  p !== null && p.first !== null && Vi(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes_start = t.nodes_end = null;
}
function Vi(t) {
  var e = t.parent, i = t.prev, r = t.next;
  i !== null && (i.next = r), r !== null && (r.prev = i), e !== null && (e.first === t && (e.first = r), e.last === t && (e.last = i));
}
function is(t, e) {
  var i = [];
  qi(t, i, true), rs(i, () => {
    xe(t), e && e();
  });
}
function rs(t, e) {
  var i = t.length;
  if (i > 0) {
    var r = () => --i || e();
    for (var s of t)
      s.out(r);
  } else
    e();
}
function qi(t, e, i) {
  if ((t.f & wt) === 0) {
    if (t.f ^= wt, t.transitions !== null)
      for (const d of t.transitions)
        (d.is_global || i) && e.push(d);
    for (var r = t.first; r !== null; ) {
      var s = r.next, n = (r.f & cr) !== 0 || (r.f & _e) !== 0;
      qi(r, e, n ? i : false), r = s;
    }
  }
}
function Gi(t) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
let B = null;
function ui(t) {
  B = t;
}
function Hi(t, e = false, i) {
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
function ji(t) {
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
          ye(n.effect), ge(n.reaction), ei(n.fn);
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
function Yi() {
  return true;
}
const ss = ["touchstart", "touchmove"];
function ns(t) {
  return ss.includes(t);
}
function os(t) {
  var e = k, i = D;
  ge(null), ye(null);
  try {
    return t();
  } finally {
    ge(e), ye(i);
  }
}
const Xi = /* @__PURE__ */ new Set(), Vt = /* @__PURE__ */ new Set();
function as(t, e, i, r = {}) {
  function s(n) {
    if (r.capture || Ze.call(e, n), !n.cancelBubble)
      return os(() => i == null ? void 0 : i.call(this, n));
  }
  return t.startsWith("pointer") || t.startsWith("touch") || t === "wheel" ? Yt(() => {
    e.addEventListener(t, s, r);
  }) : e.addEventListener(t, s, r), s;
}
function ut(t, e, i, r, s) {
  var n = { capture: r, passive: s }, d = as(t, e, i, n);
  (e === document.body || e === window || e === document) && jr(() => {
    e.removeEventListener(t, d, n);
  });
}
function ls(t) {
  for (var e = 0; e < t.length; e++)
    Xi.add(t[e]);
  for (var i of Vt)
    i(t);
}
function Ze(t) {
  var _a2;
  var e = this, i = (
    /** @type {Node} */
    e.ownerDocument
  ), r = t.type, s = ((_a2 = t.composedPath) == null ? void 0 : _a2.call(t)) || [], n = (
    /** @type {null | Element} */
    s[0] || t.target
  ), d = 0, p = t.__root;
  if (p) {
    var c = s.indexOf(p);
    if (c !== -1 && (e === document || e === /** @type {any} */
    window)) {
      t.__root = e;
      return;
    }
    var b = s.indexOf(e);
    if (b === -1)
      return;
    c <= b && (d = c);
  }
  if (n = /** @type {Element} */
  s[d] || t.target, n !== e) {
    yt(t, "currentTarget", {
      configurable: true,
      get() {
        return n || i;
      }
    });
    var h = k, m = D;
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
            if (xi(u)) {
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
      t.__root = e, delete t.currentTarget, ge(h), ye(m);
    }
  }
}
function us(t) {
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
function ds(t, e) {
  var i = (e & ar) !== 0, r, s = !t.startsWith("<!>");
  return () => {
    if (Q)
      return qt(z, null), z;
    r === void 0 && (r = us(s ? t : "<!>" + t), r = /** @type {Node} */
    /* @__PURE__ */ _t(r));
    var n = (
      /** @type {TemplateNode} */
      i || $i ? document.importNode(r, true) : r.cloneNode(true)
    );
    return qt(n, n), n;
  };
}
function Zi(t, e) {
  if (Q) {
    D.nodes_end = z, Ai();
    return;
  }
  t !== null && t.before(
    /** @type {Node} */
    e
  );
}
function Ji(t, e) {
  return Qi(t, e);
}
function cs(t, e) {
  Wt(), e.intro = e.intro ?? false;
  const i = e.target, r = Q, s = z;
  try {
    for (var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ _t(i)
    ); n && (n.nodeType !== 8 || /** @type {Comment} */
    n.data !== lr); )
      n = /** @type {TemplateNode} */
      /* @__PURE__ */ Rt(n);
    if (!n)
      throw et;
    lt(true), xt(
      /** @type {Comment} */
      n
    ), Ai();
    const d = Qi(t, { ...e, anchor: n });
    if (z === null || z.nodeType !== 8 || /** @type {Comment} */
    z.data !== ur)
      throw Xt(), et;
    return lt(false), /**  @type {Exports} */
    d;
  } catch (d) {
    if (d === et)
      return e.recover === false && Sr(), Wt(), Fr(i), lt(false), Ji(t, e);
    throw d;
  } finally {
    lt(r), xt(s);
  }
}
const Ue = /* @__PURE__ */ new Map();
function Qi(t, { target: e, anchor: i, props: r = {}, events: s, context: n, intro: d = true }) {
  Wt();
  var p = /* @__PURE__ */ new Set(), c = (m) => {
    for (var o = 0; o < m.length; o++) {
      var l = m[o];
      if (!p.has(l)) {
        p.add(l);
        var a = ns(l);
        e.addEventListener(l, Ze, { passive: a });
        var u = Ue.get(l);
        u === void 0 ? (document.addEventListener(l, Ze, { passive: a }), Ue.set(l, 1)) : Ue.set(l, u + 1);
      }
    }
  };
  c(br(Xi)), Vt.add(c);
  var b = void 0, h = Zr(() => {
    var m = i ?? e.appendChild(Pi());
    return es(() => {
      if (n) {
        Hi({});
        var o = (
          /** @type {ComponentContext} */
          B
        );
        o.c = n;
      }
      s && (r.$$events = s), Q && qt(
        /** @type {TemplateNode} */
        m,
        null
      ), b = t(m, r) || {}, Q && (D.nodes_end = z), n && ji();
    }), () => {
      var _a2;
      for (var o of p) {
        e.removeEventListener(o, Ze);
        var l = (
          /** @type {number} */
          Ue.get(o)
        );
        --l === 0 ? (document.removeEventListener(o, Ze), Ue.delete(o)) : Ue.set(o, l);
      }
      Vt.delete(c), m !== i && ((_a2 = m.parentNode) == null ? void 0 : _a2.removeChild(m));
    };
  });
  return Gt.set(b, h), b;
}
let Gt = /* @__PURE__ */ new WeakMap();
function hs(t, e) {
  const i = Gt.get(t);
  return i ? (Gt.delete(t), i(e)) : Promise.resolve();
}
function fs(t, e) {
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
      const s = document.createElement("style");
      s.id = e.hash, s.textContent = e.code, r.appendChild(s);
    }
  });
}
const di = [...` 	
\r\f\xA0\v\uFEFF`];
function ps(t, e, i) {
  var r = t == null ? "" : "" + t;
  if (r = r ? r + " " + e : e, i) {
    for (var s in i)
      if (i[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var n = s.length, d = 0; (d = r.indexOf(s, d)) >= 0; ) {
          var p = d + n;
          (d === 0 || di.includes(r[d - 1])) && (p === r.length || di.includes(r[p])) ? r = (d === 0 ? "" : r.substring(0, d)) + r.substring(p + 1) : d = p;
        }
  }
  return r === "" ? null : r;
}
function bs(t, e, i, r, s, n) {
  var d = t.__className;
  if (Q || d !== i) {
    var p = ps(i, r, n);
    (!Q || p !== t.getAttribute("class")) && (p == null ? t.removeAttribute("class") : t.className = p), t.__className = i;
  } else if (n)
    for (var c in n) {
      var b = !!n[c];
      (s == null || b !== !!s[c]) && t.classList.toggle(c, b);
    }
  return n;
}
function ci(t, e, i, r) {
  var s = t.__attributes ?? (t.__attributes = {});
  Q && (s[e] = t.getAttribute(e)), s[e] !== (s[e] = i) && ("__styles" in t && (t.__styles = {}), i == null ? t.removeAttribute(e) : typeof i != "string" && vs(t).includes(e) ? t[e] = i : t.setAttribute(e, i));
}
var hi = /* @__PURE__ */ new Map();
function vs(t) {
  var e = hi.get(t.nodeName);
  if (e) return e;
  hi.set(t.nodeName, e = []);
  for (var i, r = t, s = Element.prototype; s !== r; ) {
    i = vr(r);
    for (var n in i)
      i[n].set && e.push(n);
    r = _i(r);
  }
  return e;
}
function fi(t, e) {
  return t === e || (t == null ? void 0 : t[ct]) === e;
}
function Bt(t = {}, e, i, r) {
  return ei(() => {
    var s, n;
    return zi(() => {
      s = n, n = [], $t(() => {
        t !== i(...n) && (e(t, ...n), s && fi(i(...s), t) && e(null, ...s));
      });
    }), () => {
      Yt(() => {
        n && fi(i(...n), t) && e(null, ...n);
      });
    };
  }), t;
}
function er(t) {
  B === null && Gi(), Yr(() => {
    const e = $t(t);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
function ms(t) {
  B === null && Gi(), er(() => () => $t(t));
}
function dt(t, e, i, r) {
  var s;
  s = /** @type {V} */
  t[e];
  var n = (
    /** @type {V} */
    r
  ), d = true, p = false, c = () => (p = true, d && (d = false, n = /** @type {V} */
  r), n), b;
  b = () => {
    var l = (
      /** @type {V} */
      t[e]
    );
    return l === void 0 ? c() : (d = true, p = false, l);
  };
  var h = false, m = /* @__PURE__ */ Si(s), o = /* @__PURE__ */ Ti(() => {
    var l = b(), a = U(m);
    return h ? (h = false, a) : m.v = l;
  });
  return function(l, a) {
    if (arguments.length > 0) {
      const u = a ? U(o) : l;
      return o.equals(u) || (h = true, V(m, u), p && n !== void 0 && (n = u), $t(() => U(o))), l;
    }
    return U(o);
  };
}
function ws(t) {
  return new gs(t);
}
class gs {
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
      var p = /* @__PURE__ */ Si(d);
      return i.set(n, p), p;
    };
    const s = new Proxy(
      { ...e.props || {}, $$events: {} },
      {
        get(n, d) {
          return U(i.get(d) ?? r(d, Reflect.get(n, d)));
        },
        has(n, d) {
          return d === fr ? true : (U(i.get(d) ?? r(d, Reflect.get(n, d))), Reflect.has(n, d));
        },
        set(n, d, p) {
          return V(i.get(d) ?? r(d, p), p), Reflect.set(n, d, p);
        }
      }
    );
    __privateSet(this, _e2, (e.hydrate ? cs : Ji)(e.component, {
      target: e.target,
      anchor: e.anchor,
      props: s,
      context: e.context,
      intro: e.intro ?? false,
      recover: e.recover
    })), (!((_a2 = e == null ? void 0 : e.props) == null ? void 0 : _a2.$$host) || e.sync === false) && Xe(), __privateSet(this, _t2, s.$$events);
    for (const n of Object.keys(__privateGet(this, _e2)))
      n === "$set" || n === "$destroy" || n === "$on" || yt(this, n, {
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
      hs(__privateGet(this, _e2));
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
let tr;
typeof HTMLElement == "function" && (tr = class extends HTMLElement {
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
          r !== "default" && (n.name = r), Zi(s, n);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const e = {}, i = ys(this);
      for (const r of this.$$s)
        r in i && (r === "default" && !this.$$d.children ? (this.$$d.children = t(r), e.default = true) : e[r] = t(r));
      for (const r of this.attributes) {
        const s = this.$$g_p(r.name);
        s in this.$$d || (this.$$d[s] = pt(s, r.value, this.$$p_d, "toProp"));
      }
      for (const r in this.$$p_d)
        !(r in this.$$d) && this[r] !== void 0 && (this.$$d[r] = this[r], delete this[r]);
      this.$$c = ws({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: e,
          $$host: this
        }
      }), this.$$me = Xr(() => {
        zi(() => {
          var _a2;
          this.$$r = true;
          for (const r of gt(this.$$c)) {
            if (!((_a2 = this.$$p_d[r]) == null ? void 0 : _a2.reflect)) continue;
            this.$$d[r] = this.$$c[r];
            const s = pt(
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
    this.$$r || (t = this.$$g_p(t), this.$$d[t] = pt(t, i, this.$$p_d, "toProp"), (_a2 = this.$$c) == null ? void 0 : _a2.$set({ [t]: this.$$d[t] }));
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
    return gt(this.$$p_d).find(
      (e) => this.$$p_d[e].attribute === t || !this.$$p_d[e].attribute && e.toLowerCase() === t
    ) || t;
  }
});
function pt(t, e, i, r) {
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
function ys(t) {
  const e = {};
  return t.childNodes.forEach((i) => {
    e[
      /** @type {Element} node */
      i.slot || "default"
    ] = true;
  }), e;
}
function xs(t, e, i, r, s, n) {
  let d = class extends tr {
    constructor() {
      super(t, i, s), this.$$p_d = e;
    }
    static get observedAttributes() {
      return gt(e).map(
        (p) => (e[p].attribute || p).toLowerCase()
      );
    }
  };
  return gt(e).forEach((p) => {
    yt(d.prototype, p, {
      get() {
        return this.$$c && p in this.$$c ? this.$$c[p] : this.$$d[p];
      },
      set(c) {
        var _a2;
        c = pt(p, c, e), this.$$d[p] = c;
        var b = this.$$c;
        if (b) {
          var h = (_a2 = ze(b, p)) == null ? void 0 : _a2.get;
          h ? b[p] = c : b.$set({ [p]: c });
        }
      }
    });
  }), r.forEach((p) => {
    yt(d.prototype, p, {
      get() {
        var _a2;
        return (_a2 = this.$$c) == null ? void 0 : _a2[p];
      }
    });
  }), n && (d = n(d)), t.element = /** @type {any} */
  d, d;
}
class _s {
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
const M = new _s();
function Cs(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var Je = { exports: {} }, Es = Je.exports, pi;
function ks() {
  return pi || (pi = 1, (function(t, e) {
    (function(i, r) {
      var s = "1.0.41", n = "", d = "?", p = "function", c = "undefined", b = "object", h = "string", m = "major", o = "model", l = "name", a = "type", u = "vendor", f = "version", O = "architecture", A = "console", w = "mobile", y = "tablet", $ = "smarttv", L = "wearable", ee = "embedded", ae = 500, Ee = "Amazon", fe = "Apple", rt = "ASUS", st = "BlackBerry", te = "Browser", Re = "Chrome", Mt = "Edge", Oe = "Firefox", Ae = "Google", Ve = "Honor", nt = "Huawei", Lt = "Lenovo", $e = "LG", qe = "Microsoft", Ge = "Motorola", Me = "Nvidia", ot = "OnePlus", ke = "Opera", pe = "OPPO", be = "Samsung", He = "Sharp", ie = "Sony", le = "Xiaomi", Le = "Zebra", Pe = "Facebook", G = "Chromium OS", v = "Mac OS", T = " Browser", P = function(_, C) {
        var x = {};
        for (var S in _)
          C[S] && C[S].length % 2 === 0 ? x[S] = C[S].concat(_[S]) : x[S] = _[S];
        return x;
      }, R = function(_) {
        for (var C = {}, x = 0; x < _.length; x++)
          C[_[x].toUpperCase()] = _[x];
        return C;
      }, I = function(_, C) {
        return typeof _ === h ? F(C).indexOf(F(_)) !== -1 : false;
      }, F = function(_) {
        return _.toLowerCase();
      }, ve = function(_) {
        return typeof _ === h ? _.replace(/[^\d\.]/g, n).split(".")[0] : r;
      }, Fe = function(_, C) {
        if (typeof _ === h)
          return _ = _.replace(/^\s\s*/, n), typeof C === c ? _ : _.substring(0, ae);
      }, je = function(_, C) {
        for (var x = 0, S, ue, re, E, g, se; x < C.length && !g; ) {
          var Pt = C[x], ri = C[x + 1];
          for (S = ue = 0; S < Pt.length && !g && Pt[S]; )
            if (g = Pt[S++].exec(_), g)
              for (re = 0; re < ri.length; re++)
                se = g[++ue], E = ri[re], typeof E === b && E.length > 0 ? E.length === 2 ? typeof E[1] == p ? this[E[0]] = E[1].call(this, se) : this[E[0]] = E[1] : E.length === 3 ? typeof E[1] === p && !(E[1].exec && E[1].test) ? this[E[0]] = se ? E[1].call(this, se, E[2]) : r : this[E[0]] = se ? se.replace(E[1], E[2]) : r : E.length === 4 && (this[E[0]] = se ? E[3].call(this, se.replace(E[1], E[2])) : r) : this[E] = se || r;
          x += 2;
        }
      }, Ye = function(_, C) {
        for (var x in C)
          if (typeof C[x] === b && C[x].length > 0) {
            for (var S = 0; S < C[x].length; S++)
              if (I(C[x][S], _))
                return x === d ? r : x;
          } else if (I(C[x], _))
            return x === d ? r : x;
        return C.hasOwnProperty("*") ? C["*"] : _;
      }, or = {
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
          [l, [f, Ye, or]],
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
          [o, [u, He], [a, w]],
          [
            // Honor
            /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
          ],
          [o, [u, Ve], [a, y]],
          [
            /honor([-\w ]+)[;\)]/i
          ],
          [o, [u, Ve], [a, w]],
          [
            // Huawei
            /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
          ],
          [o, [u, nt], [a, y]],
          [
            /(?:huawei)([-\w ]+)[;\)]/i,
            /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
          ],
          [o, [u, nt], [a, w]],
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
          [o, [u, Ye, { OnePlus: ["304", "403", "203"], "*": pe }], [a, y]],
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
          [o, [u, Ge], [a, w]],
          [
            /\b(mz60\d|xoom[2 ]{0,2}) build\//i
          ],
          [o, [u, Ge], [a, y]],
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
          [o, [u, Lt], [a, y]],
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
          [o, [u, ot], [a, w]],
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
          [o, [u, st], [a, w]],
          [
            // Asus
            /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
          ],
          [o, [u, rt], [a, y]],
          [
            / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
          ],
          [o, [u, rt], [a, w]],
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
          [[u, F], o, [a, Ye, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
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
          [o, [u, qe], [a, y]],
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
          [o, [u, Me], [a, y]],
          [
            /(sprint) (\w+)/i
            // Sprint Phones
          ],
          [u, o, [a, w]],
          [
            /(kin\.[onetw]{3})/i
            // Microsoft Kin
          ],
          [[o, /\./g, " "], [u, qe], [a, w]],
          [
            /droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
            // Zebra
          ],
          [o, [u, Le], [a, y]],
          [
            /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
          ],
          [o, [u, Le], [a, w]],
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
          [o, [u, Me], [a, $]],
          [
            /\(dtv[\);].+(aquos)/i,
            /(aquos-tv[\w ]+)\)/i
            // Sharp
          ],
          [o, [u, He], [a, $]],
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
          [o, [u, Me], [a, A]],
          [
            /(playstation \w+)/i
            // Playstation
          ],
          [o, [u, ie], [a, A]],
          [
            /\b(xbox(?: one)?(?!; xbox))[\); ]/i
            // Microsoft Xbox
          ],
          [o, [u, qe], [a, A]],
          [
            ///////////////////
            // WEARABLES
            ///////////////////
            /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
            // Samsung Galaxy Watch
          ],
          [o, [u, be], [a, L]],
          [
            /((pebble))app/i,
            // Pebble
            /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
            // Asus ZenWatch / LG Watch / Pixel Watch
          ],
          [u, o, [a, L]],
          [
            /(ow(?:19|20)?we?[1-3]{1,3})/i
            // Oppo Watch
          ],
          [o, [u, pe], [a, L]],
          [
            /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
            // Apple Watch
          ],
          [o, [u, fe], [a, L]],
          [
            /(opwwe\d{3})/i
            // OnePlus Watch
          ],
          [o, [u, ot], [a, L]],
          [
            /(moto 360)/i
            // Motorola 360
          ],
          [o, [u, Ge], [a, L]],
          [
            /(smartwatch 3)/i
            // Sony SmartWatch
          ],
          [o, [u, ie], [a, L]],
          [
            /(g watch r)/i
            // LG G Watch R
          ],
          [o, [u, $e], [a, L]],
          [
            /droid.+; (wt63?0{2,3})\)/i
          ],
          [o, [u, Le], [a, L]],
          [
            ///////////////////
            // XR
            ///////////////////
            /droid.+; (glass) \d/i
            // Google Glass
          ],
          [o, [u, Ae], [a, L]],
          [
            /(pico) (4|neo3(?: link|pro)?)/i
            // Pico
          ],
          [u, o, [a, L]],
          [
            /; (quest( \d| pro)?)/i
            // Oculus Quest
          ],
          [o, [u, Pe], [a, L]],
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
          [f, [l, Mt + "HTML"]],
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
          [l, [f, Ye, ti]],
          [
            /windows nt 6\.2; (arm)/i,
            // Windows RT
            /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
            /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i
          ],
          [[f, Ye, ti], [l, "Windows"]],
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
          [f, [l, st]],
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
          [[l, G], f],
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
        if (typeof _ === b && (C = _, _ = r), !(this instanceof X))
          return new X(_, C).getResult();
        var x = typeof i !== c && i.navigator ? i.navigator : r, S = _ || (x && x.userAgent ? x.userAgent : n), ue = x && x.userAgentData ? x.userAgentData : r, re = C ? P(ii, C) : ii, E = x && x.userAgent == S;
        return this.getBrowser = function() {
          var g = {};
          return g[l] = r, g[f] = r, je.call(g, S, re.browser), g[m] = ve(g[f]), E && x && x.brave && typeof x.brave.isBrave == p && (g[l] = "Brave"), g;
        }, this.getCPU = function() {
          var g = {};
          return g[O] = r, je.call(g, S, re.cpu), g;
        }, this.getDevice = function() {
          var g = {};
          return g[u] = r, g[o] = r, g[a] = r, je.call(g, S, re.device), E && !g[a] && ue && ue.mobile && (g[a] = w), E && g[o] == "Macintosh" && x && typeof x.standalone !== c && x.maxTouchPoints && x.maxTouchPoints > 2 && (g[o] = "iPad", g[a] = y), g;
        }, this.getEngine = function() {
          var g = {};
          return g[l] = r, g[f] = r, je.call(g, S, re.engine), g;
        }, this.getOS = function() {
          var g = {};
          return g[l] = r, g[f] = r, je.call(g, S, re.os), E && !g[l] && ue && ue.platform && ue.platform != "Unknown" && (g[l] = ue.platform.replace(/chrome os/i, G).replace(/macos/i, v)), g;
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
          return S = typeof g === h && g.length > ae ? Fe(g, ae) : g, this;
        }, this.setUA(S), this;
      };
      X.VERSION = s, X.BROWSER = R([l, f, m]), X.CPU = R([O]), X.DEVICE = R([o, u, a, A, w, $, y, L, ee]), X.ENGINE = X.OS = R([l, f]), t.exports && (e = t.exports = X), e.UAParser = X;
      var Ne = typeof i !== c && (i.jQuery || i.Zepto);
      if (Ne && !Ne.ua) {
        var at = new X();
        Ne.ua = at.getResult(), Ne.ua.get = function() {
          return at.getUA();
        }, Ne.ua.set = function(_) {
          at.setUA(_);
          var C = at.getResult();
          for (var x in C)
            Ne.ua[x] = C[x];
        };
      }
    })(typeof window == "object" ? window : Es);
  })(Je, Je.exports)), Je.exports;
}
var Ss = ks();
const Ds = /* @__PURE__ */ Cs(Ss), Ts = new Ds(), ir = Ts.getResult(), Rs = (_a = ir.engine.name) == null ? void 0 : _a.toLowerCase(), bi = Number((_b = ir.engine.version) == null ? void 0 : _b.split(".")[0]), It = {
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
}, Os = {
  "0x0054": "PrintScreen",
  "0xE020": "VolumeMute",
  // The documentation says it's 'AudioVolumeMute', but the actual test shows that it's 'VolumeMute'.
  "0xE02E": "VolumeDown",
  "0xE030": "VolumeUp",
  "0xE05B": bi > 117 ? "MetaLeft" : "OSLeft",
  "0xE05C": bi > 117 ? "MetaRight" : "OSRight"
}, As = {
  blink: zt({ ...It, ...vi }),
  gecko: zt({ ...It, ...Os }),
  webkit: zt({ ...It, ...vi })
};
function zt(t) {
  const e = {};
  for (const [i, r] of Object.entries(t))
    e[r] = i;
  return e;
}
const mi = function(t) {
  const e = As[Rs];
  return parseInt(e[t], 16);
};
var Ht = /* @__PURE__ */ ((t) => (t.CTRL_LEFT = "ControlLeft", t.SHIFT_LEFT = "ShiftLeft", t.SHIFT_RIGHT = "ShiftRight", t.ALT_LEFT = "AltLeft", t.CTRL_RIGHT = "ControlRight", t.ALT_RIGHT = "AltRight", t.ControlLeft = "ControlLeft", t.ShiftLeft = "ShiftLeft", t.ShiftRight = "ShiftRight", t.AltLeft = "AltLeft", t.ControlRight = "ControlRight", t.AltRight = "AltRight", t))(Ht || {}), Ie = /* @__PURE__ */ ((t) => (t.CAPS_LOCK = "CapsLock", t.NUM_LOCK = "NumLock", t.SCROLL_LOCK = "ScrollLock", t.KANA_MODE = "KanaMode", t.CapsLock = "CapsLock", t.ScrollLock = "ScrollLock", t.NumLock = "NumLock", t.KanaMode = "KanaMode", t))(Ie || {}), ce = /* @__PURE__ */ ((t) => (t[t.CTRL_ALT_DEL = 0] = "CTRL_ALT_DEL", t[t.META = 1] = "META", t[t.CTRL_C = 2] = "CTRL_C", t[t.CTRL_V = 3] = "CTRL_V", t))(ce || {}), me = /* @__PURE__ */ ((t) => (t[t.Fit = 1] = "Fit", t[t.Full = 2] = "Full", t[t.Real = 3] = "Real", t))(me || {}), Qe = /* @__PURE__ */ ((t) => (t[t.Pixel = 0] = "Pixel", t[t.Line = 1] = "Line", t[t.Page = 2] = "Page", t))(Qe || {});
class $s {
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
class Ms {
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
    return new $s(e, i, r);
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
class Ls {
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
    this.module = e, M.info("Web bridge initialized.");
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
    return new Ms();
  }
  async connect(e) {
    var _a2, _b2;
    const i = ++this.connectionGeneration, r = this.session;
    r && (this.session = void 0, this.sessionEndedObservable.publish(null), r.shutdown());
    const s = () => i === this.connectionGeneration && this.session !== void 0, n = new this.module.SessionBuilder();
    if (n.proxyAddress(e.proxyAddress), n.webSocketProtocols(e.webSocketProtocols ?? []), n.destination(e.destination), n.serverDomain(e.serverDomain), n.password(e.password), n.authToken(e.authToken), n.username(e.username), n.renderCanvas(this.canvas), n.setCursorStyleCallbackContext(this), n.setCursorStyleCallback(this.setCursorStyleCallback), e.extensions.forEach((c) => {
      n.extension(c);
    }), this.onRemoteClipboardChanged != null && this.enableClipboard && n.remoteClipboardChangedCallback((c) => {
      var _a3;
      s() && ((_a3 = this.onRemoteClipboardChanged) == null ? void 0 : _a3.call(this, c));
    }), this.onForceClipboardUpdate != null && this.enableClipboard && n.forceClipboardUpdateCallback(() => {
      var _a3;
      if (s()) return (_a3 = this.onForceClipboardUpdate) == null ? void 0 : _a3.call(this);
    }), this.fileTransferProvider != null && this.enableClipboard)
      for (const c of this.fileTransferProvider.getBuilderExtensions())
        n.extension(c);
    this.onCanvasResized != null && n.canvasResizedCallback(this.onCanvasResized), e.desktopSize != null && n.desktopSize(
      new this.module.DesktopSize(e.desktopSize.width, e.desktopSize.height)
    );
    const d = await n.connect();
    if (i !== this.connectionGeneration) {
      try {
        d.shutdown();
      } finally {
        (_a2 = d.free) == null ? void 0 : _a2.call(d);
      }
      throw new Error("The connection was replaced or closed.");
    }
    this.session = d, (_b2 = this.fileTransferProvider) == null ? void 0 : _b2.setSession(d), this.resizeObservable.publish({
      desktopSize: d.desktopSize(),
      sessionId: 0
    }), this.sessionStartedObservable.publish(null);
    const p = async () => {
      try {
        return M.info("Starting the session."), await d.run();
      } finally {
        s() && (this.session = void 0, this.sessionEndedObservable.publish(null), this.setVisibility(false));
      }
    };
    return {
      sessionId: 0,
      initialDesktopSize: d.desktopSize(),
      websocketPort: 0,
      run: p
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
        return Qe.Pixel;
      case e.DOM_DELTA_LINE:
        return Qe.Line;
      case e.DOM_DELTA_PAGE:
        return Qe.Page;
      default:
        return Qe.Pixel;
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
      for (const p of ["Alt", "Control", "Meta", "AltGraph", "OS"])
        if (e.getModifierState(p)) {
          s = false;
          break;
        }
    }
    const n = e.code in Ht, d = e.code in Ie;
    if (n && this.updateModifierKeyState(e), d && this.syncModifier(e), !e.repeat || !n && !d) {
      const p = mi(e.code), c = Number.isNaN(p);
      if (!this.keyboardUnicodeMode && i && !c) {
        this.doTransactionFromDeviceEvents([i(p)]);
        return;
      }
      if (this.keyboardUnicodeMode && r && i) {
        if (["Dead", "Unidentified"].indexOf(e.key) != -1)
          return;
        const b = mi(e.key);
        Number.isNaN(b) && e.key.length === 1 && !n && s ? this.doTransactionFromDeviceEvents([r(e.key)]) : c || this.doTransactionFromDeviceEvents([i(p)]);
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
        const p = Math.round(r), c = Math.round(s);
        n = `url(${i}) ${p} ${c}, default`;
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
    const i = e.getModifierState(Ie.CAPS_LOCK), r = e.getModifierState(Ie.NUM_LOCK), s = e.getModifierState(Ie.SCROLL_LOCK), n = e.getModifierState(Ie.KANA_MODE);
    (_a2 = this.session) == null ? void 0 : _a2.synchronizeLockKeys(
      s,
      r,
      i,
      n
    );
  }
  updateModifierKeyState(e) {
    const i = Ht[e.code];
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
class Ps {
  constructor(e, i) {
    __publicField(this, "remoteDesktopService");
    __publicField(this, "clipboardService");
    this.remoteDesktopService = e, this.clipboardService = i;
  }
  configBuilder() {
    return this.remoteDesktopService.configBuilder();
  }
  connect(e) {
    return M.info("Initializing connection."), this.remoteDesktopService.connect(e);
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
    M.info(`Change component visibility to: ${e}`), this.remoteDesktopService.setVisibility(e);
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
var j = /* @__PURE__ */ ((t) => (t[t.Full = 0] = "Full", t[t.TextOnly = 1] = "TextOnly", t[t.TextOnlyServerOnly = 2] = "TextOnlyServerOnly", t[t.None = 3] = "None", t))(j || {}), rr = /* @__PURE__ */ ((t) => (t[t.General = 0] = "General", t[t.WrongPassword = 1] = "WrongPassword", t[t.LogonFailure = 2] = "LogonFailure", t[t.AccessDenied = 3] = "AccessDenied", t[t.RDCleanPath = 4] = "RDCleanPath", t[t.ProxyConnect = 5] = "ProxyConnect", t[t.NegotiationFailure = 6] = "NegotiationFailure", t))(rr || {});
const Fs = 100, bt = "application/x-ironrdp-remote-clipboard", Be = "web " + bt, wi = /* @__PURE__ */ new WeakMap();
function Ns(t) {
  let e = wi.get(t);
  return e || (e = { writing: false, lastWritten: { contents: {} }, markerRefused: false, pending: /* @__PURE__ */ new Map() }, wi.set(t, e)), e;
}
function H(t) {
  throw {
    kind: () => rr.General,
    backtrace: () => t
  };
}
class Us {
  constructor(e, i) {
    __publicField(this, "remoteDesktopService");
    __publicField(this, "module");
    __publicField(this, "ClipboardApiSupported", j.None);
    __publicField(this, "shared", Ns(document));
    __publicField(this, "lastClientClipboardItems", {});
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
    this.monitoringGeneration++, this.monitoringActive = false, (_a2 = this.resumeOnGrant) == null ? void 0 : _a2.abort(), this.resumeOnGrant = void 0, clearTimeout(this.monitorTimer), this.monitorTimer = void 0, this.clearRemoteCopy(), this.lastClientClipboardItems = {}, this.lastSentClipboardData = null, this.lastClipboardMonitorLoopError = null, this.offeredLatest = false, this.withdrawn = false;
  }
  clearRemoteCopy() {
    this.remoteCopyRevision++, this.shared.pending.delete(this), this.clipboardDataToSave = null;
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
    navigator.clipboard != null && (navigator.clipboard.read != null && navigator.clipboard.write != null ? this.ClipboardApiSupported = j.Full : navigator.clipboard.readText != null ? (this.ClipboardApiSupported = j.TextOnly, this.remoteDesktopService.emitWarningEvent(
      "Clipboard is limited to text-only data types due to an outdated browser version!"
    )) : navigator.clipboard.writeText != null && (this.ClipboardApiSupported = j.TextOnlyServerOnly, this.remoteDesktopService.emitWarningEvent(
      "Clipboard reading is not supported and writing is limited to text-only data types due to an outdated browser version!"
    )));
    let e = null;
    if (this.ClipboardApiSupported === j.Full && (e = await this.queryClipboardReadPermission(), !e))
      if (/AppleWebKit\//.test(navigator.userAgent) && !/Chrome|Chromium|Android/.test(navigator.userAgent))
        this.remoteDesktopService.autoClipboard && (this.ClipboardApiSupported = j.TextOnly);
      else
        try {
          await navigator.clipboard.read();
        } catch {
          this.ClipboardApiSupported = j.TextOnly;
        }
    if (this.ClipboardApiSupported === j.None) {
      this.remoteDesktopService.emitWarningEvent(
        "Clipboard is not supported due to an outdated browser version!"
      );
      return;
    }
    this.disposed || (this.remoteDesktopService.sessionEndedObservable.subscribe(() => this.stopMonitoring()), this.remoteDesktopService.setOnForceClipboardUpdate(this.onForceClipboardUpdate.bind(this)), this.ClipboardApiSupported === j.Full ? this.remoteDesktopService.autoClipboard ? (this.remoteDesktopService.setOnRemoteClipboardChanged(this.onRemoteClipboardChangedAutoMode.bind(this)), this.remoteDesktopService.sessionStartedObservable.subscribe(() => {
      this.disposed || (this.monitoringActive = true, (e == null ? void 0 : e.state) === "denied" ? this.resumeMonitoringOnceGranted(e, this.monitoringGeneration) : this.scheduleOnMonitorClipboardUpdate());
    })) : this.remoteDesktopService.setOnRemoteClipboardChanged(
      this.onRemoteClipboardChangedManualMode.bind(this)
    ) : this.remoteDesktopService.setOnRemoteClipboardChanged(this.ffOnRemoteClipboardChanged.bind(this)));
  }
  // Copies clipboard content received from the server to the local clipboard.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async saveRemoteClipboardData() {
    const e = this.clipboardDataToSave;
    e === null && H("The server did not send the clipboard data."), this.shared.writing && H("A clipboard write is in progress.");
    try {
      await this.writeRemoteCopy(e);
    } catch (i) {
      H("Failed to write to the clipboard: " + i);
    }
  }
  async writeRemoteCopy(e) {
    const i = this.remoteCopyRevision;
    this.shared.writing = true;
    try {
      const r = {};
      let s;
      if (typeof e == "string")
        r["text/plain"] = e, await navigator.clipboard.writeText(e);
      else {
        const n = {};
        for (const d of e.items()) {
          const p = d.mimeType(), c = d.value();
          r[p] = c, n[p] = new Blob([c], { type: p });
        }
        s = await this.writeClipboardItem(n);
      }
      this.shared.lastWritten = { contents: r, marker: s }, i === this.remoteCopyRevision && (this.clipboardDataToSave = null);
    } finally {
      this.shared.writing = false;
      for (const r of this.shared.pending.keys())
        r.flushFocused();
    }
  }
  async writeClipboardItem(e) {
    var _a2;
    const i = !this.shared.markerRefused && Object.keys(e).length > 0 && typeof crypto.randomUUID == "function" && ((_a2 = ClipboardItem.supports) == null ? void 0 : _a2.call(ClipboardItem, Be));
    if (i) {
      const r = crypto.randomUUID();
      try {
        const s = new ClipboardItem({ ...e, [Be]: new Blob([r], { type: bt }) });
        return await navigator.clipboard.write([s]), r;
      } catch (s) {
        if (!(s instanceof TypeError || s instanceof DOMException && (s.name === "NotSupportedError" || s.name === "DataError" || s.message.includes(bt)))) throw s;
        s.message.includes(bt) && (this.shared.markerRefused = true);
      }
    }
    await navigator.clipboard.write([new ClipboardItem(e)]), i && (this.shared.markerRefused = true);
  }
  // Sends local clipboard's content to the server.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async sendClipboardData() {
    const e = this.monitoringGeneration;
    if (this.paused && H("The clipboard is paused."), this.ClipboardApiSupported !== j.Full)
      return await this.ffSendClipboardData(e);
    const i = await navigator.clipboard.read().catch((n) => {
      H("Failed to read from the clipboard: " + n);
    });
    i.length == 0 && H("The clipboard has no data.");
    const r = i[0];
    r.types.some((n) => n.startsWith("text/") || n.startsWith("image/png")) || H("The clipboard has no data of supported type (text or image).");
    const s = new this.module.ClipboardData();
    for (const n of r.types) {
      if (n === Be) continue;
      const d = n.startsWith("text/"), p = await r.getType(n);
      d ? s.addText(n, await p.text()) : s.addBinary(n, new Uint8Array(await p.arrayBuffer()));
    }
    (this.paused || this.disposed || e !== this.monitoringGeneration) && H("The clipboard is paused or the session has ended."), s.isEmpty() || (this.lastSentClipboardData = s, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(s));
  }
  scheduleOnMonitorClipboardUpdate() {
    clearTimeout(this.monitorTimer), this.monitorTimer = this.monitoringActive && !this.disposed ? setTimeout(() => {
      this.monitorTimer = void 0, this.onMonitorClipboard();
    }, Fs) : void 0;
  }
  // With several sessions on a page, the automatic clipboard sync belongs to the one with the keyboard focus: the
  // others neither send the local clipboard nor overwrite it.
  isFocused() {
    return document.hasFocus() && this.remoteDesktopService.hasFocus();
  }
  /** Write the latest automatic copy once its session has the focus and the previous write has settled. */
  flushFocused() {
    const e = this.shared.pending.get(this);
    if (!e || this.shared.writing || this.paused || this.disposed || !this.isFocused()) return;
    this.shared.pending.delete(this);
    const i = this.remoteCopyRevision;
    this.writeRemoteCopy(e).catch(() => {
      i === this.remoteCopyRevision && (this.clipboardDataToSave = e, this.remoteDesktopService.emitClipboardRemoteUpdateEvent());
    });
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
    this.serverCopied() || (this.shared.pending.set(this, e), queueMicrotask(() => this.flushFocused()));
  }
  isCurrentMonitor(e) {
    return !this.disposed && this.monitoringActive && e === this.monitoringGeneration;
  }
  // Called periodically to monitor clipboard changes
  async onMonitorClipboard() {
    const e = this.monitoringGeneration, i = this.shared.lastWritten;
    let r = false;
    try {
      if (!this.isCurrentMonitor(e) || this.monitoringSuppressed || this.paused || this.shared.writing || !this.isFocused())
        return;
      const s = await navigator.clipboard.read();
      if (s.length == 0)
        return;
      const n = s[0];
      if (!n.types.some((c) => c.startsWith("text/") || c.startsWith("image/png")))
        return;
      if (i.marker && n.types.includes(Be)) {
        const c = await n.getType(Be);
        if (c.size === i.marker.length && await c.text() === i.marker) {
          this.isCurrentMonitor(e) && i === this.shared.lastWritten && (this.lastClientClipboardItems = {});
          return;
        }
      }
      const d = {};
      let p = true;
      for (const c of n.types) {
        if (c === Be) continue;
        const b = c.startsWith("text/"), h = await n.getType(c), m = b ? await h.text() : new Uint8Array(await h.arrayBuffer()), o = b ? function(a, u) {
          return a === u;
        } : function(a, u) {
          return !(a instanceof Uint8Array) || !(u instanceof Uint8Array) ? false : a.length === u.length && a.every((f, O) => f === u[O]);
        };
        if (!this.isCurrentMonitor(e) || this.shared.writing || i !== this.shared.lastWritten)
          return;
        const l = this.lastClientClipboardItems[c];
        o(l, m) || (o(i.contents[c], m) ? this.lastClientClipboardItems[c] = i.contents[c] : p = false), d[c] = m;
      }
      if (!p && this.isCurrentMonitor(e) && !this.monitoringSuppressed && !this.paused && this.isFocused()) {
        this.lastClientClipboardItems = d;
        const c = new this.module.ClipboardData();
        Object.entries(d).forEach(([b, h]) => {
          h != null && (b.startsWith("text/") && typeof h == "string" ? c.addText(b, h) : b.startsWith("image/") && h instanceof Uint8Array && c.addBinary(b, h));
        }), c.isEmpty() || (this.lastSentClipboardData = c, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(c));
      }
    } catch (s) {
      if (!this.isCurrentMonitor(e))
        return;
      if (s instanceof DOMException && s.name === "NotAllowedError" && document.hasFocus()) {
        const n = await this.queryClipboardReadPermission();
        if (!this.isCurrentMonitor(e))
          return;
        if ((n == null ? void 0 : n.state) !== "granted") {
          console.warn(`Clipboard monitoring disabled: ${s.message}`), n != null && this.resumeMonitoringOnceGranted(n, e), r = true;
          return;
        }
      }
      s instanceof Error && ((this.lastClipboardMonitorLoopError === null || this.lastClipboardMonitorLoopError.toString() !== s.toString()) && console.error("Clipboard monitoring error: " + s), this.lastClipboardMonitorLoopError = s);
    } finally {
      !r && this.isCurrentMonitor(e) && this.scheduleOnMonitorClipboardUpdate();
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
    i !== "" && (this.clipboardDataToSave = i, this.remoteDesktopService.emitClipboardRemoteUpdateEvent());
  }
  // Firefox specific function. We are using text-only clipboard API here.
  //
  // Sends local clipboard's content to the server.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async ffSendClipboardData(e) {
    this.ClipboardApiSupported !== j.TextOnly && H("The browser does not support clipboard read.");
    const i = await navigator.clipboard.readText().catch((s) => {
      H("Failed to read from the clipboard: " + s);
    });
    i.length == 0 && H("The clipboard has no data.");
    const r = new this.module.ClipboardData();
    r.addText("text/plain", i), (this.paused || this.disposed || e !== this.monitoringGeneration) && H("The clipboard is paused or the session has ended."), r.isEmpty() || (this.lastSentClipboardData = r, this.offeredLatest = true, await this.remoteDesktopService.onClipboardChanged(r));
  }
}
function sr(t = window) {
  const e = t.document.documentElement, i = t.document.getElementsByTagName("body")[0];
  return {
    x: t.innerWidth ?? e.clientWidth ?? i.clientWidth,
    y: t.innerHeight ?? e.clientHeight ?? i.clientHeight
  };
}
function Bs(t, e = window) {
  if (t) {
    const i = t.getBoundingClientRect();
    if (i.width > 0 && i.height > 0)
      return { x: i.right, y: i.bottom };
  }
  return sr(e);
}
var Is = (t, e) => e(t, true), zs = (t, e) => e(t, false), Ks = (t) => t.preventDefault(), Ws = /* @__PURE__ */ ds('<div class="svelte-1v9cu6x"><div><div class="screen-viewer svelte-1v9cu6x"><canvas id="renderer" tabindex="0" class="svelte-1v9cu6x"></canvas></div></div></div>');
const Vs = {
  hash: "svelte-1v9cu6x",
  code: `.screen-wrapper.svelte-1v9cu6x {position:relative;}.capturing-inputs.svelte-1v9cu6x {outline:1px solid rgba(0, 97, 166, 0.7);outline-offset:-1px;}canvas.svelte-1v9cu6x {
        /* Not inline: an inline canvas sits on a text baseline, so its line box runs a few pixels past it. */display:block;width:100%;height:100%;}.svelte-1v9cu6x::selection {background-color:transparent;}.screen-wrapper.hidden.svelte-1v9cu6x {pointer-events:none !important;position:absolute !important;visibility:hidden;height:100%;width:100%;transform:translate(-100%, -100%);}`
};
function nr(t, e) {
  Hi(e, true), fs(t, Vs);
  let i = dt(e, "scale"), r = dt(e, "verbose"), s = dt(e, "flexcenter"), n = dt(e, "module"), d = Ft(false), p = () => {
    var _a2, _b2;
    return M.info(`
            capturingInputs: ${document.activeElement === h}
            current active element: ${document.activeElement}
        `), ((_b2 = (_a2 = document.activeElement) == null ? void 0 : _a2.shadowRoot) == null ? void 0 : _b2.firstElementChild) === c;
  }, c, b, h, m = Ft(""), o = Ft(""), l = new Ls(n()), a = new Us(l, n()), u = new Ps(l, a), f = me.Fit, O = false, A;
  function w(v) {
    p() && qe(v);
  }
  function y() {
    fe(), rt(), window.addEventListener("keydown", w, false), window.addEventListener("keyup", w, false), window.addEventListener("focus", pe), window.addEventListener("focusin", pe), window.addEventListener("blur", be), document.addEventListener("visibilitychange", He);
  }
  function $() {
    s() === "true" && (c.style.flexGrow = "", c.style.display = "", c.style.justifyContent = "", c.style.alignItems = "");
  }
  function L(v) {
    s() === "true" && (c.style.flexGrow = "1", c.style.display = "flex", c.style.justifyContent = "center", c.style.alignItems = "center");
  }
  function ee(v, T, P) {
    let R = `height: ${v}; width: ${T}`;
    R = `${R}; max-height: ${v}; max-width: ${T}; min-height: ${v}; min-width: ${T}`, V(m, De(R));
  }
  function ae(v, T, P) {
    V(o, `height: ${v}; width: ${T}; overflow: ${P}`);
  }
  const Ee = (v) => {
    te(i());
  };
  function fe() {
    l.resizeObservable.subscribe((v) => {
      M.info(`Resize canvas to: ${v.desktopSize.width}x${v.desktopSize.height}`), h.width = v.desktopSize.width, h.height = v.desktopSize.height, te(i());
    });
  }
  function rt() {
    window.addEventListener("resize", Ee), l.scaleObservable.subscribe((v) => {
      M.info("Change scale!"), te(v);
    }), l.dynamicResizeObservable.subscribe((v) => {
      M.info(`Dynamic resize!, width: ${v.width}, height: ${v.height}`), ee(v.height.toString() + "px", v.width.toString() + "px");
    }), l.changeVisibilityObservable.subscribe((v) => {
      V(d, De(v)), v && (ae("100%", "100%", "hidden"), clearTimeout(A), A = setTimeout(() => te(i()), 150));
    });
  }
  function st() {
    te(f);
  }
  function te(v) {
    if (!O && ($(), U(d)))
      switch (v) {
        case "fit":
        case me.Fit:
          M.info("Size to fit"), f = me.Fit, i("fit"), Mt();
          break;
        case "full":
        case me.Full:
          M.info("Size to full"), f = me.Full, Re(), i("full");
          break;
        case "real":
        case me.Real:
          M.info("Size to real"), f = me.Real, Oe(), i("real");
          break;
      }
  }
  function Re() {
    const v = Ge(), T = v.x, P = v.y;
    let R = h.width, I = h.height;
    const F = Math.min(T / h.width, P / h.height);
    R = R * F, I = I * F, ae(`${P}px`, `${T}px`, "hidden"), R = R > 0 ? R : 0, I = I > 0 ? I : 0, ee(`${I}px`, `${R}px`);
  }
  function Mt(v = false) {
    const T = Me(), P = b.getBoundingClientRect(), R = T.x - P.x, I = T.y - P.y;
    let F = h.width, ve = h.height;
    if (!v || R < h.width || I < h.height) {
      const Fe = Math.min(R / h.width, I / h.height);
      F = F * Fe, ve = ve * Fe;
    }
    F = F > 0 ? F : 0, ve = ve > 0 ? ve : 0, ae("initial", "initial", "hidden"), ee(`${ve}px`, `${F}px`), L();
  }
  function Oe() {
    const v = Me(), T = b.getBoundingClientRect(), P = v.x - T.x, R = v.y - T.y;
    P < h.width || R < h.height ? ae(`${Math.min(R, h.height)}px`, `${Math.min(P, h.width)}px`, "auto") : ae("initial", "initial", "initial"), ee(`${h.height}px`, `${h.width}px`), L();
  }
  function Ae(v) {
    const T = h == null ? void 0 : h.getBoundingClientRect(), P = (h == null ? void 0 : h.width) / T.width, R = (h == null ? void 0 : h.height) / T.height, I = {
      x: Math.round((v.clientX - T.left) * P),
      y: Math.round((v.clientY - T.top) * R)
    };
    l.updateMousePosition(I);
  }
  function Ve(v, T) {
    l.mouseButtonState(v, T, true);
  }
  function nt(v) {
    l.mouseWheel(v);
  }
  function Lt(v) {
    h.focus({ preventScroll: true }), l.mouseIn(v);
  }
  function $e(v) {
    l.mouseOut(v);
  }
  function qe(v) {
    return l.sendKeyboardEvent(v), true;
  }
  function Ge() {
    return sr();
  }
  function Me() {
    return Bs(e.$$host);
  }
  async function ot() {
    M.info("Start canvas initialization..."), h.width = 800, h.height = 600, l.setCanvas(h), l.setOnCanvasResized(st), y();
  }
  function ke() {
    let v = {
      irgUserInteraction: u.getExposedFunctions()
    };
    M.info("Component ready"), M.info("Dispatching ready event"), c.dispatchEvent(new CustomEvent("ready", {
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
  function He() {
    document.visibilityState === "hidden" && l.focusLost();
  }
  er(async () => {
    if (M.verbose = r() === "true", M.info("Dom ready"), await ot(), !O) {
      try {
        await a.initClipboard();
      } catch (v) {
        M.error("Clipboard initialization failed: " + v);
      }
      O || ke();
    }
  }), ms(() => {
    O = true, clearTimeout(A), a.dispose(), window.removeEventListener("resize", Ee), window.removeEventListener("keydown", w, false), window.removeEventListener("keyup", w, false), window.removeEventListener("focus", pe), window.removeEventListener("focusin", pe), window.removeEventListener("blur", be), document.removeEventListener("visibilitychange", He);
  });
  var ie = Ws(), le = Ut(ie);
  let Le;
  var Pe = Ut(le), G = Ut(Pe);
  return G.__mousemove = Ae, G.__mousedown = [Is, Ve], G.__mouseup = [zs, Ve], G.__contextmenu = [Ks], Bt(G, (v) => h = v, () => h), Nt(Pe), Nt(le), Bt(le, (v) => b = v, () => b), Nt(ie), Bt(ie, (v) => c = v, () => c), Jr(() => {
    Le = bs(le, 1, `screen-wrapper scale-${i() ?? ""}`, "svelte-1v9cu6x", Le, {
      hidden: !U(d),
      "capturing-inputs": p
    }), ci(le, "style", U(o)), ci(Pe, "style", U(m));
  }), ut("mouseleave", G, (v) => {
    $e(v);
  }), ut("mouseenter", G, (v) => {
    Lt(v);
  }), ut("wheel", G, nt), ut("selectstart", G, (v) => {
    v.preventDefault();
  }), Zi(t, ie), ji({
    get scale() {
      return i();
    },
    set scale(v) {
      i(v), Xe();
    },
    get verbose() {
      return r();
    },
    set verbose(v) {
      r(v), Xe();
    },
    get flexcenter() {
      return s();
    },
    set flexcenter(v) {
      s(v), Xe();
    },
    get module() {
      return n();
    },
    set module(v) {
      n(v), Xe();
    }
  });
}
ls([
  "mousemove",
  "mousedown",
  "mouseup",
  "contextmenu"
]);
customElements.define("iron-remote-desktop", xs(
  nr,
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
const qs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: nr
}, Symbol.toStringTag, { value: "Module" }));
export {
  $s as Config,
  Ms as ConfigBuilder,
  qs as default
};
