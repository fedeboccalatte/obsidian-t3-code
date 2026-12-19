var Pw = Object.defineProperty,
  Dw = (t, e) => {
    let n = {};
    for (var r in t) Pw(n, r, { get: t[r], enumerable: !0 });
    return (e || Pw(n, Symbol.toStringTag, { value: "Module" }), n);
  };
function fn(t) {
  this.content = t;
}
fn.prototype = {
  constructor: fn,
  find: function (t) {
    for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === t) return e;
    return -1;
  },
  get: function (t) {
    var e = this.find(t);
    return e == -1 ? void 0 : this.content[e + 1];
  },
  update: function (t, e, n) {
    var r = n && n != t ? this.remove(n) : this,
      o = r.find(t),
      a = r.content.slice();
    return (
      o == -1 ? a.push(n || t, e) : ((a[o + 1] = e), n && (a[o] = n)),
      new fn(a)
    );
  },
  remove: function (t) {
    var e = this.find(t);
    if (e == -1) return this;
    var n = this.content.slice();
    return (n.splice(e, 2), new fn(n));
  },
  addToStart: function (t, e) {
    return new fn([t, e].concat(this.remove(t).content));
  },
  addToEnd: function (t, e) {
    var n = this.remove(t).content.slice();
    return (n.push(t, e), new fn(n));
  },
  addBefore: function (t, e, n) {
    var r = this.remove(e),
      o = r.content.slice(),
      a = r.find(t);
    return (o.splice(a == -1 ? o.length : a, 0, e, n), new fn(o));
  },
  forEach: function (t) {
    for (var e = 0; e < this.content.length; e += 2)
      t(this.content[e], this.content[e + 1]);
  },
  prepend: function (t) {
    return (
      (t = fn.from(t)),
      t.size ? new fn(t.content.concat(this.subtract(t).content)) : this
    );
  },
  append: function (t) {
    return (
      (t = fn.from(t)),
      t.size ? new fn(this.subtract(t).content.concat(t.content)) : this
    );
  },
  subtract: function (t) {
    var e = this;
    t = fn.from(t);
    for (var n = 0; n < t.content.length; n += 2) e = e.remove(t.content[n]);
    return e;
  },
  toObject: function () {
    var t = {};
    return (
      this.forEach(function (e, n) {
        t[e] = n;
      }),
      t
    );
  },
  get size() {
    return this.content.length >> 1;
  },
};
fn.from = function (t) {
  if (t instanceof fn) return t;
  var e = [];
  if (t) for (var n in t) e.push(n, t[n]);
  return new fn(e);
};
var Ry = fn;
function Kw(t, e, n) {
  for (let r = 0; ; r++) {
    if (r == t.childCount || r == e.childCount)
      return t.childCount == e.childCount ? null : n;
    let o = t.child(r),
      a = e.child(r);
    if (o == a) {
      n += o.nodeSize;
      continue;
    }
    if (!o.sameMarkup(a)) return n;
    if (o.isText && o.text != a.text) {
      let i = o.text,
        s = a.text,
        l = 0;
      for (; i[l] == s[l]; l++) n++;
      return (
        l &&
          l < i.length &&
          l < s.length &&
          Jw(i.charCodeAt(l - 1)) &&
          Xw(i.charCodeAt(l)) &&
          n--,
        n
      );
    }
    if (o.content.size || a.content.size) {
      let i = Kw(o.content, a.content, n + 1);
      if (i != null) return i;
    }
    n += o.nodeSize;
  }
}
function Gw(t, e, n, r) {
  for (let o = t.childCount, a = e.childCount; ;) {
    if (o == 0 || a == 0) return o == a ? null : { a: n, b: r };
    let i = t.child(--o),
      s = e.child(--a),
      l = i.nodeSize;
    if (i == s) {
      ((n -= l), (r -= l));
      continue;
    }
    if (!i.sameMarkup(s)) return { a: n, b: r };
    if (i.isText && i.text != s.text) {
      let u = i.text,
        c = s.text,
        d = u.length,
        f = c.length;
      for (; d > 0 && f > 0 && u[d - 1] == c[f - 1];) (d--, f--, n--, r--);
      return (
        d &&
          f &&
          d < u.length &&
          Jw(u.charCodeAt(d - 1)) &&
          Xw(u.charCodeAt(d)) &&
          (n++, r++),
        { a: n, b: r }
      );
    }
    if (i.content.size || s.content.size) {
      let u = Gw(i.content, s.content, n - 1, r - 1);
      if (u) return u;
    }
    ((n -= l), (r -= l));
  }
}
function Xw(t) {
  return t >= 56320 && t < 57344;
}
function Jw(t) {
  return t >= 55296 && t < 56320;
}
var U = class t {
  constructor(e, n) {
    if (((this.content = e), (this.size = n || 0), n == null))
      for (let r = 0; r < e.length; r++) this.size += e[r].nodeSize;
  }
  nodesBetween(e, n, r, o = 0, a) {
    for (let i = 0, s = 0; s < n; i++) {
      let l = this.content[i],
        u = s + l.nodeSize;
      if (u > e && r(l, o + s, a || null, i) !== !1 && l.content.size) {
        let c = s + 1;
        l.nodesBetween(
          Math.max(0, e - c),
          Math.min(l.content.size, n - c),
          r,
          o + c,
        );
      }
      s = u;
    }
  }
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  textBetween(e, n, r, o) {
    let a = "",
      i = !0;
    return (
      this.nodesBetween(
        e,
        n,
        (s, l) => {
          let u = s.isText
            ? s.text.slice(Math.max(e, l) - l, n - l)
            : s.isLeaf
              ? o
                ? typeof o == "function"
                  ? o(s)
                  : o
                : s.type.spec.leafText
                  ? s.type.spec.leafText(s)
                  : ""
              : "";
          (s.isBlock &&
            ((s.isLeaf && u) || s.isTextblock) &&
            r &&
            (i ? (i = !1) : (a += r)),
            (a += u));
        },
        0,
      ),
      a
    );
  }
  append(e) {
    if (!e.size) return this;
    if (!this.size) return e;
    let n = this.lastChild,
      r = e.firstChild,
      o = this.content.slice(),
      a = 0;
    for (
      n.isText &&
      n.sameMarkup(r) &&
      ((o[o.length - 1] = n.withText(n.text + r.text)), (a = 1));
      a < e.content.length;
      a++
    )
      o.push(e.content[a]);
    return new t(o, this.size + e.size);
  }
  cut(e, n = this.size) {
    if (e == 0 && n == this.size) return this;
    let r = [],
      o = 0;
    if (n > e)
      for (let a = 0, i = 0; i < n; a++) {
        let s = this.content[a],
          l = i + s.nodeSize;
        (l > e &&
          ((i < e || l > n) &&
            (s.isText
              ? (s = s.cut(Math.max(0, e - i), Math.min(s.text.length, n - i)))
              : (s = s.cut(
                  Math.max(0, e - i - 1),
                  Math.min(s.content.size, n - i - 1),
                ))),
          r.push(s),
          (o += s.nodeSize)),
          (i = l));
      }
    return new t(r, o);
  }
  cutByIndex(e, n) {
    return e == n
      ? t.empty
      : e == 0 && n == this.content.length
        ? this
        : new t(this.content.slice(e, n));
  }
  replaceChild(e, n) {
    let r = this.content[e];
    if (r == n) return this;
    let o = this.content.slice(),
      a = this.size + n.nodeSize - r.nodeSize;
    return ((o[e] = n), new t(o, a));
  }
  addToStart(e) {
    return new t([e].concat(this.content), this.size + e.nodeSize);
  }
  addToEnd(e) {
    return new t(this.content.concat(e), this.size + e.nodeSize);
  }
  eq(e) {
    if (this.content.length != e.content.length) return !1;
    for (let n = 0; n < this.content.length; n++)
      if (!this.content[n].eq(e.content[n])) return !1;
    return !0;
  }
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  get childCount() {
    return this.content.length;
  }
  child(e) {
    let n = this.content[e];
    if (!n) throw new RangeError("Index " + e + " out of range for " + this);
    return n;
  }
  maybeChild(e) {
    return this.content[e] || null;
  }
  forEach(e) {
    for (let n = 0, r = 0; n < this.content.length; n++) {
      let o = this.content[n];
      (e(o, r, n), (r += o.nodeSize));
    }
  }
  findDiffStart(e, n = 0) {
    return Kw(this, e, n);
  }
  findDiffEnd(e, n = this.size, r = e.size) {
    return Gw(this, e, n, r);
  }
  findIndex(e) {
    if (e == 0) return Zf(0, e);
    if (e == this.size) return Zf(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let n = 0, r = 0; ; n++) {
      let o = this.child(n),
        a = r + o.nodeSize;
      if (a >= e) return a == e ? Zf(n + 1, a) : Zf(n, r);
      r = a;
    }
  }
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  toStringInner() {
    return this.content.join(", ");
  }
  toJSON() {
    return this.content.length ? this.content.map((e) => e.toJSON()) : null;
  }
  static fromJSON(e, n) {
    if (!n) return t.empty;
    if (!Array.isArray(n))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return t.fromArray(n.map(e.nodeFromJSON));
  }
  static fromArray(e) {
    if (!e.length) return t.empty;
    let n,
      r = 0;
    for (let o = 0; o < e.length; o++) {
      let a = e[o];
      ((r += a.nodeSize),
        o && a.isText && e[o - 1].sameMarkup(a)
          ? (n || (n = e.slice(0, o)),
            (n[n.length - 1] = a.withText(n[n.length - 1].text + a.text)))
          : n && n.push(a));
    }
    return new t(n || e, r);
  }
  static from(e) {
    if (!e) return t.empty;
    if (e instanceof t) return e;
    if (Array.isArray(e)) return this.fromArray(e);
    if (e.attrs) return new t([e], e.nodeSize);
    throw new RangeError(
      "Can not convert " +
        e +
        " to a Fragment" +
        (e.nodesBetween
          ? " (looks like multiple versions of prosemirror-model were loaded)"
          : ""),
    );
  }
};
U.empty = new U([], 0);
var Oy = { index: 0, offset: 0 };
function Zf(t, e) {
  return ((Oy.index = t), (Oy.offset = e), Oy);
}
function np(t, e) {
  if (t === e) return !0;
  if (!(t && typeof t == "object") || !(e && typeof e == "object")) return !1;
  let n = Array.isArray(t);
  if (Array.isArray(e) != n) return !1;
  if (n) {
    if (t.length != e.length) return !1;
    for (let r = 0; r < t.length; r++) if (!np(t[r], e[r])) return !1;
  } else {
    for (let r in t) if (!(r in e) || !np(t[r], e[r])) return !1;
    for (let r in e) if (!(r in t)) return !1;
  }
  return !0;
}
var De = class t {
  constructor(e, n) {
    ((this.type = e), (this.attrs = n));
  }
  addToSet(e) {
    let n,
      r = !1;
    for (let o = 0; o < e.length; o++) {
      let a = e[o];
      if (this.eq(a)) return e;
      if (this.type.excludes(a.type)) n || (n = e.slice(0, o));
      else {
        if (a.type.excludes(this.type)) return e;
        (!r &&
          a.type.rank > this.type.rank &&
          (n || (n = e.slice(0, o)), n.push(this), (r = !0)),
          n && n.push(a));
      }
    }
    return (n || (n = e.slice()), r || n.push(this), n);
  }
  removeFromSet(e) {
    for (let n = 0; n < e.length; n++)
      if (this.eq(e[n])) return e.slice(0, n).concat(e.slice(n + 1));
    return e;
  }
  isInSet(e) {
    for (let n = 0; n < e.length; n++) if (this.eq(e[n])) return !0;
    return !1;
  }
  eq(e) {
    return this == e || (this.type == e.type && np(this.attrs, e.attrs));
  }
  toJSON() {
    let e = { type: this.type.name };
    for (let n in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  static fromJSON(e, n) {
    if (!n) throw new RangeError("Invalid input for Mark.fromJSON");
    let r = e.marks[n.type];
    if (!r)
      throw new RangeError(`There is no mark type ${n.type} in this schema`);
    return r.create(n.attrs);
  }
  static sameSet(e, n) {
    if (e == n) return !0;
    if (e.length != n.length) return !1;
    for (let r = 0; r < e.length; r++) if (!e[r].eq(n[r])) return !1;
    return !0;
  }
  static setFrom(e) {
    if (!e || (Array.isArray(e) && e.length == 0)) return t.none;
    if (e instanceof t) return [e];
    let n = e.slice();
    return (n.sort((r, o) => r.type.rank - o.type.rank), n);
  }
};
De.none = [];
var ka = class extends Error {},
  re = class t {
    constructor(e, n, r) {
      ((this.content = e), (this.openStart = n), (this.openEnd = r));
    }
    get size() {
      return this.content.size - this.openStart - this.openEnd;
    }
    insertAt(e, n) {
      let r = Yw(
        this.content,
        e + this.openStart,
        n,
        this.openStart + 1,
        this.openEnd + 1,
      );
      return r && new t(r, this.openStart, this.openEnd);
    }
    removeBetween(e, n) {
      return new t(
        Qw(this.content, e + this.openStart, n + this.openStart),
        this.openStart,
        this.openEnd,
      );
    }
    eq(e) {
      return (
        this.content.eq(e.content) &&
        this.openStart == e.openStart &&
        this.openEnd == e.openEnd
      );
    }
    toString() {
      return this.content + "(" + this.openStart + "," + this.openEnd + ")";
    }
    toJSON() {
      if (!this.content.size) return null;
      let e = { content: this.content.toJSON() };
      return (
        this.openStart > 0 && (e.openStart = this.openStart),
        this.openEnd > 0 && (e.openEnd = this.openEnd),
        e
      );
    }
    static fromJSON(e, n) {
      if (!n) return t.empty;
      let r = n.openStart || 0,
        o = n.openEnd || 0;
      if (typeof r != "number" || typeof o != "number")
        throw new RangeError("Invalid input for Slice.fromJSON");
      return new t(U.fromJSON(e, n.content), r, o);
    }
    static maxOpen(e, n = !0) {
      let r = 0,
        o = 0;
      for (
        let a = e.firstChild;
        a && !a.isLeaf && (n || !a.type.spec.isolating);
        a = a.firstChild
      )
        r++;
      for (
        let a = e.lastChild;
        a && !a.isLeaf && (n || !a.type.spec.isolating);
        a = a.lastChild
      )
        o++;
      return new t(e, r, o);
    }
  };
re.empty = new re(U.empty, 0, 0);
function Qw(t, e, n) {
  let { index: r, offset: o } = t.findIndex(e),
    a = t.maybeChild(r),
    { index: i, offset: s } = t.findIndex(n);
  if (o == e || a.isText) {
    if (s != n && !t.child(i).isText)
      throw new RangeError("Removing non-flat range");
    return t.cut(0, e).append(t.cut(n));
  }
  if (r != i) throw new RangeError("Removing non-flat range");
  return t.replaceChild(r, a.copy(Qw(a.content, e - o - 1, n - o - 1)));
}
function Yw(t, e, n, r, o, a) {
  let { index: i, offset: s } = t.findIndex(e),
    l = t.maybeChild(i);
  if (s == e || l.isText)
    return a && r <= 0 && o <= 0 && !a.canReplace(i, i, n)
      ? null
      : t.cut(0, e).append(n).append(t.cut(e));
  let u = Yw(
    l.content,
    e - s - 1,
    n,
    i == 0 ? r - 1 : 0,
    i == t.childCount - 1 ? o - 1 : 0,
    l,
  );
  return u && t.replaceChild(i, l.copy(u));
}
function OO(t, e, n) {
  if (n.openStart > t.depth)
    throw new ka("Inserted content deeper than insertion position");
  if (t.depth - n.openStart != e.depth - n.openEnd)
    throw new ka("Inconsistent open depths");
  return Zw(t, e, n, 0);
}
function Zw(t, e, n, r) {
  let o = t.index(r),
    a = t.node(r);
  if (o == e.index(r) && r < t.depth - n.openStart) {
    let i = Zw(t, e, n, r + 1);
    return a.copy(a.content.replaceChild(o, i));
  } else if (n.content.size)
    if (!n.openStart && !n.openEnd && t.depth == r && e.depth == r) {
      let i = t.parent,
        s = i.content;
      return yi(
        i,
        s
          .cut(0, t.parentOffset)
          .append(n.content)
          .append(s.cut(e.parentOffset)),
      );
    } else {
      let { start: i, end: s } = PO(n, t);
      return yi(a, tC(t, i, s, e, r));
    }
  else return yi(a, rp(t, e, r));
}
function eC(t, e) {
  if (!e.type.compatibleContent(t.type))
    throw new ka("Cannot join " + e.type.name + " onto " + t.type.name);
}
function Py(t, e, n) {
  let r = t.node(n);
  return (eC(r, e.node(n)), r);
}
function gi(t, e) {
  let n = e.length - 1;
  n >= 0 && t.isText && t.sameMarkup(e[n])
    ? (e[n] = t.withText(e[n].text + t.text))
    : e.push(t);
}
function cu(t, e, n, r) {
  let o = (e || t).node(n),
    a = 0,
    i = e ? e.index(n) : o.childCount;
  t &&
    ((a = t.index(n)),
    t.depth > n ? a++ : t.textOffset && (gi(t.nodeAfter, r), a++));
  for (let s = a; s < i; s++) gi(o.child(s), r);
  e && e.depth == n && e.textOffset && gi(e.nodeBefore, r);
}
function yi(t, e) {
  if (!t.type.validContent(e))
    throw new ka("Invalid content for node " + t.type.name);
  return t.copy(e);
}
function tC(t, e, n, r, o) {
  let a = t.depth > o && Py(t, e, o + 1),
    i = r.depth > o && Py(n, r, o + 1),
    s = [];
  return (
    cu(null, t, o, s),
    a && i && e.index(o) == n.index(o)
      ? (eC(a, i), gi(yi(a, tC(t, e, n, r, o + 1)), s))
      : (a && gi(yi(a, rp(t, e, o + 1)), s),
        cu(e, n, o, s),
        i && gi(yi(i, rp(n, r, o + 1)), s)),
    cu(r, null, o, s),
    new U(s)
  );
}
function rp(t, e, n) {
  let r = [];
  if ((cu(null, t, n, r), t.depth > n)) {
    let o = Py(t, e, n + 1);
    gi(yi(o, rp(t, e, n + 1)), r);
  }
  return (cu(e, null, n, r), new U(r));
}
function PO(t, e) {
  let n = e.depth - t.openStart,
    o = e.node(n).copy(t.content);
  for (let a = n - 1; a >= 0; a--) o = e.node(a).copy(U.from(o));
  return {
    start: o.resolveNoCache(t.openStart + n),
    end: o.resolveNoCache(o.content.size - t.openEnd - n),
  };
}
var op = class t {
    constructor(e, n, r) {
      ((this.pos = e),
        (this.path = n),
        (this.parentOffset = r),
        (this.depth = n.length / 3 - 1));
    }
    resolveDepth(e) {
      return e == null ? this.depth : e < 0 ? this.depth + e : e;
    }
    get parent() {
      return this.node(this.depth);
    }
    get doc() {
      return this.node(0);
    }
    node(e) {
      return this.path[this.resolveDepth(e) * 3];
    }
    index(e) {
      return this.path[this.resolveDepth(e) * 3 + 1];
    }
    indexAfter(e) {
      return (
        (e = this.resolveDepth(e)),
        this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1)
      );
    }
    start(e) {
      return (
        (e = this.resolveDepth(e)),
        e == 0 ? 0 : this.path[e * 3 - 1] + 1
      );
    }
    end(e) {
      return (
        (e = this.resolveDepth(e)),
        this.start(e) + this.node(e).content.size
      );
    }
    before(e) {
      if (((e = this.resolveDepth(e)), !e))
        throw new RangeError("There is no position before the top-level node");
      return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
    }
    after(e) {
      if (((e = this.resolveDepth(e)), !e))
        throw new RangeError("There is no position after the top-level node");
      return e == this.depth + 1
        ? this.pos
        : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
    }
    get textOffset() {
      return this.pos - this.path[this.path.length - 1];
    }
    get nodeAfter() {
      let e = this.parent,
        n = this.index(this.depth);
      if (n == e.childCount) return null;
      let r = this.pos - this.path[this.path.length - 1],
        o = e.child(n);
      return r ? e.child(n).cut(r) : o;
    }
    get nodeBefore() {
      let e = this.index(this.depth),
        n = this.pos - this.path[this.path.length - 1];
      return n
        ? this.parent.child(e).cut(0, n)
        : e == 0
          ? null
          : this.parent.child(e - 1);
    }
    posAtIndex(e, n) {
      n = this.resolveDepth(n);
      let r = this.path[n * 3],
        o = n == 0 ? 0 : this.path[n * 3 - 1] + 1;
      for (let a = 0; a < e; a++) o += r.child(a).nodeSize;
      return o;
    }
    marks() {
      let e = this.parent,
        n = this.index();
      if (e.content.size == 0) return De.none;
      if (this.textOffset) return e.child(n).marks;
      let r = e.maybeChild(n - 1),
        o = e.maybeChild(n);
      if (!r) {
        let s = r;
        ((r = o), (o = s));
      }
      let a = r.marks;
      for (var i = 0; i < a.length; i++)
        a[i].type.spec.inclusive === !1 &&
          (!o || !a[i].isInSet(o.marks)) &&
          (a = a[i--].removeFromSet(a));
      return a;
    }
    marksAcross(e) {
      let n = this.parent.maybeChild(this.index());
      if (!n || !n.isInline) return null;
      let r = n.marks,
        o = e.parent.maybeChild(e.index());
      for (var a = 0; a < r.length; a++)
        r[a].type.spec.inclusive === !1 &&
          (!o || !r[a].isInSet(o.marks)) &&
          (r = r[a--].removeFromSet(r));
      return r;
    }
    sharedDepth(e) {
      for (let n = this.depth; n > 0; n--)
        if (this.start(n) <= e && this.end(n) >= e) return n;
      return 0;
    }
    blockRange(e = this, n) {
      if (e.pos < this.pos) return e.blockRange(this);
      for (
        let r =
          this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0);
        r >= 0;
        r--
      )
        if (e.pos <= this.end(r) && (!n || n(this.node(r))))
          return new bi(this, e, r);
      return null;
    }
    sameParent(e) {
      return this.pos - this.parentOffset == e.pos - e.parentOffset;
    }
    max(e) {
      return e.pos > this.pos ? e : this;
    }
    min(e) {
      return e.pos < this.pos ? e : this;
    }
    toString() {
      let e = "";
      for (let n = 1; n <= this.depth; n++)
        e += (e ? "/" : "") + this.node(n).type.name + "_" + this.index(n - 1);
      return e + ":" + this.parentOffset;
    }
    static resolve(e, n) {
      if (!(n >= 0 && n <= e.content.size))
        throw new RangeError("Position " + n + " out of range");
      let r = [],
        o = 0,
        a = n;
      for (let i = e; ;) {
        let { index: s, offset: l } = i.content.findIndex(a),
          u = a - l;
        if ((r.push(i, s, o + l), !u || ((i = i.child(s)), i.isText))) break;
        ((a = u - 1), (o += l + 1));
      }
      return new t(n, r, a);
    }
    static resolveCached(e, n) {
      let r = _w.get(e);
      if (r)
        for (let a = 0; a < r.elts.length; a++) {
          let i = r.elts[a];
          if (i.pos == n) return i;
        }
      else _w.set(e, (r = new Dy()));
      let o = (r.elts[r.i] = t.resolve(e, n));
      return ((r.i = (r.i + 1) % DO), o);
    }
  },
  Dy = class {
    constructor() {
      ((this.elts = []), (this.i = 0));
    }
  },
  DO = 12,
  _w = new WeakMap(),
  bi = class {
    constructor(e, n, r) {
      ((this.$from = e), (this.$to = n), (this.depth = r));
    }
    get start() {
      return this.$from.before(this.depth + 1);
    }
    get end() {
      return this.$to.after(this.depth + 1);
    }
    get parent() {
      return this.$from.node(this.depth);
    }
    get startIndex() {
      return this.$from.index(this.depth);
    }
    get endIndex() {
      return this.$to.indexAfter(this.depth);
    }
  },
  _O = Object.create(null),
  _r = class t {
    constructor(e, n, r, o = De.none) {
      ((this.type = e),
        (this.attrs = n),
        (this.marks = o),
        (this.content = r || U.empty));
    }
    get children() {
      return this.content.content;
    }
    get nodeSize() {
      return this.isLeaf ? 1 : 2 + this.content.size;
    }
    get childCount() {
      return this.content.childCount;
    }
    child(e) {
      return this.content.child(e);
    }
    maybeChild(e) {
      return this.content.maybeChild(e);
    }
    forEach(e) {
      this.content.forEach(e);
    }
    nodesBetween(e, n, r, o = 0) {
      this.content.nodesBetween(e, n, r, o, this);
    }
    descendants(e) {
      this.nodesBetween(0, this.content.size, e);
    }
    get textContent() {
      return this.isLeaf && this.type.spec.leafText
        ? this.type.spec.leafText(this)
        : this.textBetween(0, this.content.size, "");
    }
    textBetween(e, n, r, o) {
      return this.content.textBetween(e, n, r, o);
    }
    get firstChild() {
      return this.content.firstChild;
    }
    get lastChild() {
      return this.content.lastChild;
    }
    eq(e) {
      return this == e || (this.sameMarkup(e) && this.content.eq(e.content));
    }
    sameMarkup(e) {
      return this.hasMarkup(e.type, e.attrs, e.marks);
    }
    hasMarkup(e, n, r) {
      return (
        this.type == e &&
        np(this.attrs, n || e.defaultAttrs || _O) &&
        De.sameSet(this.marks, r || De.none)
      );
    }
    copy(e = null) {
      return e == this.content
        ? this
        : new t(this.type, this.attrs, e, this.marks);
    }
    mark(e) {
      return e == this.marks
        ? this
        : new t(this.type, this.attrs, this.content, e);
    }
    cut(e, n = this.content.size) {
      return e == 0 && n == this.content.size
        ? this
        : this.copy(this.content.cut(e, n));
    }
    slice(e, n = this.content.size, r = !1) {
      if (e == n) return re.empty;
      let o = this.resolve(e),
        a = this.resolve(n),
        i = r ? 0 : o.sharedDepth(n),
        s = o.start(i),
        u = o.node(i).content.cut(o.pos - s, a.pos - s);
      return new re(u, o.depth - i, a.depth - i);
    }
    replace(e, n, r) {
      return OO(this.resolve(e), this.resolve(n), r);
    }
    nodeAt(e) {
      for (let n = this; ;) {
        let { index: r, offset: o } = n.content.findIndex(e);
        if (((n = n.maybeChild(r)), !n)) return null;
        if (o == e || n.isText) return n;
        e -= o + 1;
      }
    }
    childAfter(e) {
      let { index: n, offset: r } = this.content.findIndex(e);
      return { node: this.content.maybeChild(n), index: n, offset: r };
    }
    childBefore(e) {
      if (e == 0) return { node: null, index: 0, offset: 0 };
      let { index: n, offset: r } = this.content.findIndex(e);
      if (r < e) return { node: this.content.child(n), index: n, offset: r };
      let o = this.content.child(n - 1);
      return { node: o, index: n - 1, offset: r - o.nodeSize };
    }
    resolve(e) {
      return op.resolveCached(this, e);
    }
    resolveNoCache(e) {
      return op.resolve(this, e);
    }
    rangeHasMark(e, n, r) {
      let o = !1;
      return (
        n > e &&
          this.nodesBetween(e, n, (a) => (r.isInSet(a.marks) && (o = !0), !o)),
        o
      );
    }
    get isBlock() {
      return this.type.isBlock;
    }
    get isTextblock() {
      return this.type.isTextblock;
    }
    get inlineContent() {
      return this.type.inlineContent;
    }
    get isInline() {
      return this.type.isInline;
    }
    get isText() {
      return this.type.isText;
    }
    get isLeaf() {
      return this.type.isLeaf;
    }
    get isAtom() {
      return this.type.isAtom;
    }
    toString() {
      if (this.type.spec.toDebugString)
        return this.type.spec.toDebugString(this);
      let e = this.type.name;
      return (
        this.content.size && (e += "(" + this.content.toStringInner() + ")"),
        nC(this.marks, e)
      );
    }
    contentMatchAt(e) {
      let n = this.type.contentMatch.matchFragment(this.content, 0, e);
      if (!n)
        throw new Error("Called contentMatchAt on a node with invalid content");
      return n;
    }
    canReplace(e, n, r = U.empty, o = 0, a = r.childCount) {
      let i = this.contentMatchAt(e).matchFragment(r, o, a),
        s = i && i.matchFragment(this.content, n);
      if (!s || !s.validEnd) return !1;
      for (let l = o; l < a; l++)
        if (!this.type.allowsMarks(r.child(l).marks)) return !1;
      return !0;
    }
    canReplaceWith(e, n, r, o) {
      if (o && !this.type.allowsMarks(o)) return !1;
      let a = this.contentMatchAt(e).matchType(r),
        i = a && a.matchFragment(this.content, n);
      return i ? i.validEnd : !1;
    }
    canAppend(e) {
      return e.content.size
        ? this.canReplace(this.childCount, this.childCount, e.content)
        : this.type.compatibleContent(e.type);
    }
    check() {
      (this.type.checkContent(this.content),
        Fw(this.type.attrs, this.attrs, "node", this.type.name));
      let e = De.none;
      for (let n = 0; n < this.marks.length; n++) {
        let r = this.marks[n];
        (Fw(r.type.attrs, r.attrs, "mark", r.type.name), (e = r.addToSet(e)));
      }
      if (!De.sameSet(e, this.marks))
        throw new RangeError(
          `Invalid collection of marks for node ${this.type.name}: ${this.marks.map((n) => n.type.name)}`,
        );
      this.content.forEach((n) => n.check());
    }
    toJSON() {
      let e = { type: this.type.name };
      for (let n in this.attrs) {
        e.attrs = this.attrs;
        break;
      }
      return (
        this.content.size && (e.content = this.content.toJSON()),
        this.marks.length && (e.marks = this.marks.map((n) => n.toJSON())),
        e
      );
    }
    static fromJSON(e, n) {
      if (!n) throw new RangeError("Invalid input for Node.fromJSON");
      let r;
      if (n.marks) {
        if (!Array.isArray(n.marks))
          throw new RangeError("Invalid mark data for Node.fromJSON");
        r = n.marks.map(e.markFromJSON);
      }
      if (n.type == "text") {
        if (typeof n.text != "string")
          throw new RangeError("Invalid text node in JSON");
        return e.text(n.text, r);
      }
      let o = U.fromJSON(e, n.content);
      return e.nodeType(n.type).create(n.attrs, o, r);
    }
  };
_r.prototype.text = void 0;
var Bw = (() => {
    let { stack: t } = new Error("/");
    if (!t || !/\n\s*at\s/.test(t)) return (n) => n;
    let e = Object.create(null);
    return (n) => (e[n], n);
  })(),
  _y = class t extends _r {
    constructor(e, n, r, o) {
      if ((super(e, n, null, o), !r))
        throw new RangeError("Empty text nodes are not allowed");
      this.text = r;
    }
    toString() {
      return this.type.spec.toDebugString
        ? this.type.spec.toDebugString(this)
        : nC(this.marks, JSON.stringify(this.text));
    }
    get textContent() {
      return this.text;
    }
    textBetween(e, n) {
      return Bw(this.text.slice(e, n));
    }
    get nodeSize() {
      return this.text.length;
    }
    mark(e) {
      return e == this.marks
        ? this
        : new t(this.type, this.attrs, this.text, e);
    }
    withText(e) {
      return e == this.text
        ? this
        : new t(this.type, this.attrs, e, this.marks);
    }
    cut(e = 0, n = this.text.length) {
      return e == 0 && n == this.text.length
        ? this
        : this.withText(Bw(this.text.slice(e, n)));
    }
    eq(e) {
      return this.sameMarkup(e) && this.text == e.text;
    }
    toJSON() {
      let e = super.toJSON();
      return ((e.text = this.text), e);
    }
  };
function nC(t, e) {
  for (let n = t.length - 1; n >= 0; n--) e = t[n].type.name + "(" + e + ")";
  return e;
}
function Fw(t, e, n, r) {
  for (let o in e)
    if (!(o in t))
      throw new RangeError(`Unsupported attribute ${o} for ${n} of type ${r}`);
  for (let o in t) t[o].validate && t[o].validate(e[o]);
}
var vi = class t {
  constructor(e) {
    ((this.validEnd = e), (this.next = []), (this.wrapCache = []));
  }
  static parse(e, n) {
    let r = new By(e, n);
    if (r.next == null) return t.empty;
    let o = rC(r);
    r.next && r.err("Unexpected trailing text");
    let a = qO($O(o));
    return (WO(a, r), a);
  }
  matchType(e) {
    for (let n = 0; n < this.next.length; n++)
      if (this.next[n].type == e) return this.next[n].next;
    return null;
  }
  matchFragment(e, n = 0, r = e.childCount) {
    let o = this;
    for (let a = n; o && a < r; a++) o = o.matchType(e.child(a).type);
    return o;
  }
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  get defaultType() {
    for (let e = 0; e < this.next.length; e++) {
      let { type: n } = this.next[e];
      if (!(n.isText || n.hasRequiredAttrs())) return n;
    }
    return null;
  }
  compatible(e) {
    for (let n = 0; n < this.next.length; n++)
      for (let r = 0; r < e.next.length; r++)
        if (this.next[n].type == e.next[r].type) return !0;
    return !1;
  }
  fillBefore(e, n = !1, r = 0) {
    let o = [this];
    function a(i, s) {
      let l = i.matchFragment(e, r);
      if (l && (!n || l.validEnd))
        return U.from(s.map((u) => u.createAndFill()));
      for (let u = 0; u < i.next.length; u++) {
        let { type: c, next: d } = i.next[u];
        if (!(c.isText || c.hasRequiredAttrs()) && o.indexOf(d) == -1) {
          o.push(d);
          let f = a(d, s.concat(c));
          if (f) return f;
        }
      }
      return null;
    }
    return a(this, []);
  }
  findWrapping(e) {
    for (let r = 0; r < this.wrapCache.length; r += 2)
      if (this.wrapCache[r] == e) return this.wrapCache[r + 1];
    let n = this.computeWrapping(e);
    return (this.wrapCache.push(e, n), n);
  }
  computeWrapping(e) {
    let n = Object.create(null),
      r = [{ match: this, type: null, via: null }];
    for (; r.length;) {
      let o = r.shift(),
        a = o.match;
      if (a.matchType(e)) {
        let i = [];
        for (let s = o; s.type; s = s.via) i.push(s.type);
        return i.reverse();
      }
      for (let i = 0; i < a.next.length; i++) {
        let { type: s, next: l } = a.next[i];
        !s.isLeaf &&
          !s.hasRequiredAttrs() &&
          !(s.name in n) &&
          (!o.type || l.validEnd) &&
          (r.push({ match: s.contentMatch, type: s, via: o }),
          (n[s.name] = !0));
      }
    }
    return null;
  }
  get edgeCount() {
    return this.next.length;
  }
  edge(e) {
    if (e >= this.next.length)
      throw new RangeError(`There's no ${e}th edge in this content match`);
    return this.next[e];
  }
  toString() {
    let e = [];
    function n(r) {
      e.push(r);
      for (let o = 0; o < r.next.length; o++)
        e.indexOf(r.next[o].next) == -1 && n(r.next[o].next);
    }
    return (
      n(this),
      e.map((r, o) => {
        let a = o + (r.validEnd ? "*" : " ") + " ";
        for (let i = 0; i < r.next.length; i++)
          a +=
            (i ? ", " : "") +
            r.next[i].type.name +
            "->" +
            e.indexOf(r.next[i].next);
        return a;
      }).join(`
`)
    );
  }
};
vi.empty = new vi(!0);
var By = class {
  constructor(e, n) {
    ((this.string = e),
      (this.nodeTypes = n),
      (this.inline = null),
      (this.pos = 0),
      (this.tokens = e.split(/\s*(?=\b|\W|$)/)),
      this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(),
      this.tokens[0] == "" && this.tokens.shift());
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(e) {
    return this.next == e && (this.pos++ || !0);
  }
  err(e) {
    throw new SyntaxError(e + " (in content expression '" + this.string + "')");
  }
};
function rC(t) {
  let e = [];
  do e.push(BO(t));
  while (t.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function BO(t) {
  let e = [];
  do e.push(FO(t));
  while (t.next && t.next != ")" && t.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function FO(t) {
  let e = HO(t);
  for (;;)
    if (t.eat("+")) e = { type: "plus", expr: e };
    else if (t.eat("*")) e = { type: "star", expr: e };
    else if (t.eat("?")) e = { type: "opt", expr: e };
    else if (t.eat("{")) e = zO(t, e);
    else break;
  return e;
}
function zw(t) {
  /\D/.test(t.next) && t.err("Expected number, got '" + t.next + "'");
  let e = Number(t.next);
  return (t.pos++, e);
}
function zO(t, e) {
  let n = zw(t),
    r = n;
  return (
    t.eat(",") && (t.next != "}" ? (r = zw(t)) : (r = -1)),
    t.eat("}") || t.err("Unclosed braced range"),
    { type: "range", min: n, max: r, expr: e }
  );
}
function UO(t, e) {
  let n = t.nodeTypes,
    r = n[e];
  if (r) return [r];
  let o = [];
  for (let a in n) {
    let i = n[a];
    i.isInGroup(e) && o.push(i);
  }
  return (o.length == 0 && t.err("No node type or group '" + e + "' found"), o);
}
function HO(t) {
  if (t.eat("(")) {
    let e = rC(t);
    return (t.eat(")") || t.err("Missing closing paren"), e);
  } else if (/\W/.test(t.next)) t.err("Unexpected token '" + t.next + "'");
  else {
    let e = UO(t, t.next).map(
      (n) => (
        t.inline == null
          ? (t.inline = n.isInline)
          : t.inline != n.isInline && t.err("Mixing inline and block content"),
        { type: "name", value: n }
      ),
    );
    return (t.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e });
  }
}
function $O(t) {
  let e = [[]];
  return (o(a(t, 0), n()), e);
  function n() {
    return e.push([]) - 1;
  }
  function r(i, s, l) {
    let u = { term: l, to: s };
    return (e[i].push(u), u);
  }
  function o(i, s) {
    i.forEach((l) => (l.to = s));
  }
  function a(i, s) {
    if (i.type == "choice")
      return i.exprs.reduce((l, u) => l.concat(a(u, s)), []);
    if (i.type == "seq")
      for (let l = 0; ; l++) {
        let u = a(i.exprs[l], s);
        if (l == i.exprs.length - 1) return u;
        o(u, (s = n()));
      }
    else if (i.type == "star") {
      let l = n();
      return (r(s, l), o(a(i.expr, l), l), [r(l)]);
    } else if (i.type == "plus") {
      let l = n();
      return (o(a(i.expr, s), l), o(a(i.expr, l), l), [r(l)]);
    } else {
      if (i.type == "opt") return [r(s)].concat(a(i.expr, s));
      if (i.type == "range") {
        let l = s;
        for (let u = 0; u < i.min; u++) {
          let c = n();
          (o(a(i.expr, l), c), (l = c));
        }
        if (i.max == -1) o(a(i.expr, l), l);
        else
          for (let u = i.min; u < i.max; u++) {
            let c = n();
            (r(l, c), o(a(i.expr, l), c), (l = c));
          }
        return [r(l)];
      } else {
        if (i.type == "name") return [r(s, void 0, i.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function oC(t, e) {
  return e - t;
}
function Uw(t, e) {
  let n = [];
  return (r(e), n.sort(oC));
  function r(o) {
    let a = t[o];
    if (a.length == 1 && !a[0].term) return r(a[0].to);
    n.push(o);
    for (let i = 0; i < a.length; i++) {
      let { term: s, to: l } = a[i];
      !s && n.indexOf(l) == -1 && r(l);
    }
  }
}
function qO(t) {
  let e = Object.create(null);
  return n(Uw(t, 0));
  function n(r) {
    let o = [];
    r.forEach((i) => {
      t[i].forEach(({ term: s, to: l }) => {
        if (!s) return;
        let u;
        for (let c = 0; c < o.length; c++) o[c][0] == s && (u = o[c][1]);
        Uw(t, l).forEach((c) => {
          (u || o.push([s, (u = [])]), u.indexOf(c) == -1 && u.push(c));
        });
      });
    });
    let a = (e[r.join(",")] = new vi(r.indexOf(t.length - 1) > -1));
    for (let i = 0; i < o.length; i++) {
      let s = o[i][1].sort(oC);
      a.next.push({ type: o[i][0], next: e[s.join(",")] || n(s) });
    }
    return a;
  }
}
function WO(t, e) {
  for (let n = 0, r = [t]; n < r.length; n++) {
    let o = r[n],
      a = !o.validEnd,
      i = [];
    for (let s = 0; s < o.next.length; s++) {
      let { type: l, next: u } = o.next[s];
      (i.push(l.name),
        a && !(l.isText || l.hasRequiredAttrs()) && (a = !1),
        r.indexOf(u) == -1 && r.push(u));
    }
    a &&
      e.err(
        "Only non-generatable nodes (" +
          i.join(", ") +
          ") in a required position (see https://prosemirror.net/docs/guide/#generatable)",
      );
  }
}
function aC(t) {
  let e = Object.create(null);
  for (let n in t) {
    let r = t[n];
    if (!r.hasDefault) return null;
    e[n] = r.default;
  }
  return e;
}
function iC(t, e) {
  let n = Object.create(null);
  for (let r in t) {
    let o = t[r],
      a = e && e[r];
    if (a === void 0)
      if (o.hasDefault) a = o.default;
      else throw new RangeError("No value supplied for attribute " + r);
    else o.validate && o.validate(a);
    n[r] = a;
  }
  return n;
}
function sC(t, e) {
  let n = Object.create(null);
  if (e) for (let r in e) n[r] = new Fy(t, r, e[r]);
  return n;
}
var Ws = class t {
  constructor(e, n, r) {
    ((this.name = e),
      (this.schema = n),
      (this.spec = r),
      (this.markSet = null),
      (this.groups = r.group ? r.group.split(" ") : []),
      (this.attrs = sC(e, r.attrs)),
      (this.defaultAttrs = aC(this.attrs)),
      (this.contentMatch = null),
      (this.inlineContent = null),
      (this.isBlock = !(r.inline || e == "text")),
      (this.isText = e == "text"));
  }
  get isInline() {
    return !this.isBlock;
  }
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  get isLeaf() {
    return this.contentMatch == vi.empty;
  }
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  isInGroup(e) {
    return this.groups.indexOf(e) > -1;
  }
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  hasRequiredAttrs() {
    for (let e in this.attrs) if (this.attrs[e].isRequired) return !0;
    return !1;
  }
  compatibleContent(e) {
    return this == e || this.contentMatch.compatible(e.contentMatch);
  }
  computeAttrs(e) {
    return !e && this.defaultAttrs ? this.defaultAttrs : iC(this.attrs, e);
  }
  create(e = null, n, r) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new _r(this, this.computeAttrs(e), U.from(n), De.setFrom(r));
  }
  createChecked(e = null, n, r) {
    return (
      (n = U.from(n)),
      this.checkContent(n),
      new _r(this, this.computeAttrs(e), n, De.setFrom(r))
    );
  }
  createAndFill(e = null, n, r) {
    if (((e = this.computeAttrs(e)), (n = U.from(n)), n.size)) {
      let i = this.contentMatch.fillBefore(n);
      if (!i) return null;
      n = i.append(n);
    }
    let o = this.contentMatch.matchFragment(n),
      a = o && o.fillBefore(U.empty, !0);
    return a ? new _r(this, e, n.append(a), De.setFrom(r)) : null;
  }
  validContent(e) {
    let n = this.contentMatch.matchFragment(e);
    if (!n || !n.validEnd) return !1;
    for (let r = 0; r < e.childCount; r++)
      if (!this.allowsMarks(e.child(r).marks)) return !1;
    return !0;
  }
  checkContent(e) {
    if (!this.validContent(e))
      throw new RangeError(
        `Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`,
      );
  }
  checkAttrs(e) {}
  allowsMarkType(e) {
    return this.markSet == null || this.markSet.indexOf(e) > -1;
  }
  allowsMarks(e) {
    if (this.markSet == null) return !0;
    for (let n = 0; n < e.length; n++)
      if (!this.allowsMarkType(e[n].type)) return !1;
    return !0;
  }
  allowedMarks(e) {
    if (this.markSet == null) return e;
    let n;
    for (let r = 0; r < e.length; r++)
      this.allowsMarkType(e[r].type)
        ? n && n.push(e[r])
        : n || (n = e.slice(0, r));
    return n ? (n.length ? n : De.none) : e;
  }
  static compile(e, n) {
    let r = Object.create(null);
    e.forEach((a, i) => (r[a] = new t(a, n, i)));
    let o = n.spec.topNode || "doc";
    if (!r[o])
      throw new RangeError("Schema is missing its top node type ('" + o + "')");
    if (!r.text) throw new RangeError("Every schema needs a 'text' type");
    for (let a in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
};
function VO(t, e, n) {
  let r = n.split("|");
  return (o) => {
    let a = o === null ? "null" : typeof o;
    if (r.indexOf(a) < 0)
      throw new RangeError(
        `Expected value of type ${r} for attribute ${e} on type ${t}, got ${a}`,
      );
  };
}
var Fy = class {
    constructor(e, n, r) {
      ((this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default")),
        (this.default = r.default),
        (this.validate =
          typeof r.validate == "string" ? VO(e, n, r.validate) : r.validate));
    }
    get isRequired() {
      return !this.hasDefault;
    }
  },
  du = class t {
    constructor(e, n, r, o) {
      ((this.name = e),
        (this.rank = n),
        (this.schema = r),
        (this.spec = o),
        (this.attrs = sC(e, o.attrs)),
        (this.excluded = null));
      let a = aC(this.attrs);
      this.instance = a ? new De(this, a) : null;
    }
    create(e = null) {
      return !e && this.instance
        ? this.instance
        : new De(this, iC(this.attrs, e));
    }
    static compile(e, n) {
      let r = Object.create(null),
        o = 0;
      return (e.forEach((a, i) => (r[a] = new t(a, o++, n, i))), r);
    }
    removeFromSet(e) {
      for (var n = 0; n < e.length; n++)
        e[n].type == this && ((e = e.slice(0, n).concat(e.slice(n + 1))), n--);
      return e;
    }
    isInSet(e) {
      for (let n = 0; n < e.length; n++) if (e[n].type == this) return e[n];
    }
    excludes(e) {
      return this.excluded.indexOf(e) > -1;
    }
  },
  xi = class {
    constructor(e) {
      ((this.linebreakReplacement = null), (this.cached = Object.create(null)));
      let n = (this.spec = {});
      for (let o in e) n[o] = e[o];
      ((n.nodes = Ry.from(e.nodes)),
        (n.marks = Ry.from(e.marks || {})),
        (this.nodes = Ws.compile(this.spec.nodes, this)),
        (this.marks = du.compile(this.spec.marks, this)));
      let r = Object.create(null);
      for (let o in this.nodes) {
        if (o in this.marks)
          throw new RangeError(o + " can not be both a node and a mark");
        let a = this.nodes[o],
          i = a.spec.content || "",
          s = a.spec.marks;
        if (
          ((a.contentMatch = r[i] || (r[i] = vi.parse(i, this.nodes))),
          (a.inlineContent = a.contentMatch.inlineContent),
          a.spec.linebreakReplacement)
        ) {
          if (this.linebreakReplacement)
            throw new RangeError("Multiple linebreak nodes defined");
          if (!a.isInline || !a.isLeaf)
            throw new RangeError(
              "Linebreak replacement nodes must be inline leaf nodes",
            );
          this.linebreakReplacement = a;
        }
        a.markSet =
          s == "_"
            ? null
            : s
              ? Hw(this, s.split(" "))
              : s == "" || !a.inlineContent
                ? []
                : null;
      }
      for (let o in this.marks) {
        let a = this.marks[o],
          i = a.spec.excludes;
        a.excluded = i == null ? [a] : i == "" ? [] : Hw(this, i.split(" "));
      }
      ((this.nodeFromJSON = (o) => _r.fromJSON(this, o)),
        (this.markFromJSON = (o) => De.fromJSON(this, o)),
        (this.topNodeType = this.nodes[this.spec.topNode || "doc"]),
        (this.cached.wrappings = Object.create(null)));
    }
    node(e, n = null, r, o) {
      if (typeof e == "string") e = this.nodeType(e);
      else if (e instanceof Ws) {
        if (e.schema != this)
          throw new RangeError(
            "Node type from different schema used (" + e.name + ")",
          );
      } else throw new RangeError("Invalid node type: " + e);
      return e.createChecked(n, r, o);
    }
    text(e, n) {
      let r = this.nodes.text;
      return new _y(r, r.defaultAttrs, e, De.setFrom(n));
    }
    mark(e, n) {
      return (typeof e == "string" && (e = this.marks[e]), e.create(n));
    }
    nodeType(e) {
      let n = this.nodes[e];
      if (!n) throw new RangeError("Unknown node type: " + e);
      return n;
    }
  };
function Hw(t, e) {
  let n = [];
  for (let r = 0; r < e.length; r++) {
    let o = e[r],
      a = t.marks[o],
      i = a;
    if (a) n.push(a);
    else
      for (let s in t.marks) {
        let l = t.marks[s];
        (o == "_" ||
          (l.spec.group && l.spec.group.split(" ").indexOf(o) > -1)) &&
          n.push((i = l));
      }
    if (!i) throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return n;
}
function jO(t) {
  return t.tag != null;
}
function KO(t) {
  return t.style != null;
}
var Co = class t {
    constructor(e, n) {
      ((this.schema = e),
        (this.rules = n),
        (this.tags = []),
        (this.styles = []));
      let r = (this.matchedStyles = []);
      (n.forEach((o) => {
        if (jO(o)) this.tags.push(o);
        else if (KO(o)) {
          let a = /[^=]*/.exec(o.style)[0];
          (r.indexOf(a) < 0 && r.push(a), this.styles.push(o));
        }
      }),
        (this.normalizeLists = !this.tags.some((o) => {
          if (!/^(ul|ol)\b/.test(o.tag) || !o.node) return !1;
          let a = e.nodes[o.node];
          return a.contentMatch.matchType(a);
        })));
    }
    parse(e, n = {}) {
      let r = new ap(this, n, !1);
      return (r.addAll(e, De.none, n.from, n.to), r.finish());
    }
    parseSlice(e, n = {}) {
      let r = new ap(this, n, !0);
      return (r.addAll(e, De.none, n.from, n.to), re.maxOpen(r.finish()));
    }
    matchTag(e, n, r) {
      for (
        let o = r ? this.tags.indexOf(r) + 1 : 0;
        o < this.tags.length;
        o++
      ) {
        let a = this.tags[o];
        if (
          JO(e, a.tag) &&
          (a.namespace === void 0 || e.namespaceURI == a.namespace) &&
          (!a.context || n.matchesContext(a.context))
        ) {
          if (a.getAttrs) {
            let i = a.getAttrs(e);
            if (i === !1) continue;
            a.attrs = i || void 0;
          }
          return a;
        }
      }
    }
    matchStyle(e, n, r, o) {
      for (
        let a = o ? this.styles.indexOf(o) + 1 : 0;
        a < this.styles.length;
        a++
      ) {
        let i = this.styles[a],
          s = i.style;
        if (!(
          s.indexOf(e) != 0 ||
          (i.context && !r.matchesContext(i.context)) ||
          (s.length > e.length &&
            (s.charCodeAt(e.length) != 61 || s.slice(e.length + 1) != n))
        )) {
          if (i.getAttrs) {
            let l = i.getAttrs(n);
            if (l === !1) continue;
            i.attrs = l || void 0;
          }
          return i;
        }
      }
    }
    static schemaRules(e) {
      let n = [];
      function r(o) {
        let a = o.priority == null ? 50 : o.priority,
          i = 0;
        for (; i < n.length; i++) {
          let s = n[i];
          if ((s.priority == null ? 50 : s.priority) < a) break;
        }
        n.splice(i, 0, o);
      }
      for (let o in e.marks) {
        let a = e.marks[o].spec.parseDOM;
        a &&
          a.forEach((i) => {
            (r((i = qw(i))), i.mark || i.ignore || i.clearMark || (i.mark = o));
          });
      }
      for (let o in e.nodes) {
        let a = e.nodes[o].spec.parseDOM;
        a &&
          a.forEach((i) => {
            (r((i = qw(i))), i.node || i.ignore || i.mark || (i.node = o));
          });
      }
      return n;
    }
    static fromSchema(e) {
      return (
        e.cached.domParser || (e.cached.domParser = new t(e, t.schemaRules(e)))
      );
    }
  },
  lC = {
    address: !0,
    article: !0,
    aside: !0,
    blockquote: !0,
    body: !0,
    canvas: !0,
    dd: !0,
    div: !0,
    dl: !0,
    fieldset: !0,
    figcaption: !0,
    figure: !0,
    footer: !0,
    form: !0,
    h1: !0,
    h2: !0,
    h3: !0,
    h4: !0,
    h5: !0,
    h6: !0,
    header: !0,
    hgroup: !0,
    hr: !0,
    li: !0,
    noscript: !0,
    ol: !0,
    output: !0,
    p: !0,
    pre: !0,
    section: !0,
    table: !0,
    tfoot: !0,
    ul: !0,
  },
  GO = { head: !0, noscript: !0, object: !0, script: !0, style: !0, title: !0 },
  cC = { ol: !0, ul: !0 },
  fu = 1,
  zy = 2,
  uu = 4;
function $w(t, e, n) {
  return e != null
    ? (e ? fu : 0) | (e === "full" ? zy : 0)
    : t && t.whitespace == "pre"
      ? fu | zy
      : n & ~uu;
}
var qs = class {
    constructor(e, n, r, o, a, i) {
      ((this.type = e),
        (this.attrs = n),
        (this.marks = r),
        (this.solid = o),
        (this.options = i),
        (this.content = []),
        (this.activeMarks = De.none),
        (this.match = a || (i & uu ? null : e.contentMatch)));
    }
    findWrapping(e) {
      if (!this.match) {
        if (!this.type) return [];
        let n = this.type.contentMatch.fillBefore(U.from(e));
        if (n) this.match = this.type.contentMatch.matchFragment(n);
        else {
          let r = this.type.contentMatch,
            o;
          return (o = r.findWrapping(e.type)) ? ((this.match = r), o) : null;
        }
      }
      return this.match.findWrapping(e.type);
    }
    finish(e) {
      if (!(this.options & fu)) {
        let r = this.content[this.content.length - 1],
          o;
        if (r && r.isText && (o = /[ \t\r\n\u000c]+$/.exec(r.text))) {
          let a = r;
          r.text.length == o[0].length
            ? this.content.pop()
            : (this.content[this.content.length - 1] = a.withText(
                a.text.slice(0, a.text.length - o[0].length),
              ));
        }
      }
      let n = U.from(this.content);
      return (
        !e && this.match && (n = n.append(this.match.fillBefore(U.empty, !0))),
        this.type ? this.type.create(this.attrs, n, this.marks) : n
      );
    }
    inlineContext(e) {
      return this.type
        ? this.type.inlineContent
        : this.content.length
          ? this.content[0].isInline
          : e.parentNode &&
            !lC.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
    }
  },
  ap = class {
    constructor(e, n, r) {
      ((this.parser = e),
        (this.options = n),
        (this.isOpen = r),
        (this.open = 0),
        (this.localPreserveWS = !1));
      let o = n.topNode,
        a,
        i = $w(null, n.preserveWhitespace, 0) | (r ? uu : 0);
      (o
        ? (a = new qs(
            o.type,
            o.attrs,
            De.none,
            !0,
            n.topMatch || o.type.contentMatch,
            i,
          ))
        : r
          ? (a = new qs(null, null, De.none, !0, null, i))
          : (a = new qs(e.schema.topNodeType, null, De.none, !0, null, i)),
        (this.nodes = [a]),
        (this.find = n.findPositions),
        (this.needsBlock = !1));
    }
    get top() {
      return this.nodes[this.open];
    }
    addDOM(e, n) {
      e.nodeType == 3
        ? this.addTextNode(e, n)
        : e.nodeType == 1 && this.addElement(e, n);
    }
    addTextNode(e, n) {
      let r = e.nodeValue,
        o = this.top,
        a =
          o.options & zy
            ? "full"
            : this.localPreserveWS || (o.options & fu) > 0,
        { schema: i } = this.parser;
      if (a === "full" || o.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
        if (a)
          if (a === "full")
            r = r.replace(
              /\r\n?/g,
              `
`,
            );
          else if (
            i.linebreakReplacement &&
            /[\r\n]/.test(r) &&
            this.top.findWrapping(i.linebreakReplacement.create())
          ) {
            let s = r.split(/\r?\n|\r/);
            for (let l = 0; l < s.length; l++)
              (l && this.insertNode(i.linebreakReplacement.create(), n, !0),
                s[l] && this.insertNode(i.text(s[l]), n, !/\S/.test(s[l])));
            r = "";
          } else r = r.replace(/\r?\n|\r/g, " ");
        else if (
          ((r = r.replace(/[ \t\r\n\u000c]+/g, " ")),
          /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1)
        ) {
          let s = o.content[o.content.length - 1],
            l = e.previousSibling;
          (!s ||
            (l && l.nodeName == "BR") ||
            (s.isText && /[ \t\r\n\u000c]$/.test(s.text))) &&
            (r = r.slice(1));
        }
        (r && this.insertNode(i.text(r), n, !/\S/.test(r)), this.findInText(e));
      } else this.findInside(e);
    }
    addElement(e, n, r) {
      let o = this.localPreserveWS,
        a = this.top;
      (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) &&
        (this.localPreserveWS = !0);
      let i = e.nodeName.toLowerCase(),
        s;
      cC.hasOwnProperty(i) && this.parser.normalizeLists && XO(e);
      let l =
        (this.options.ruleFromNode && this.options.ruleFromNode(e)) ||
        (s = this.parser.matchTag(e, this, r));
      e: if (l ? l.ignore : GO.hasOwnProperty(i))
        (this.findInside(e), this.ignoreFallback(e, n));
      else if (!l || l.skip || l.closeParent) {
        l && l.closeParent
          ? (this.open = Math.max(0, this.open - 1))
          : l && l.skip.nodeType && (e = l.skip);
        let u,
          c = this.needsBlock;
        if (lC.hasOwnProperty(i))
          (a.content.length &&
            a.content[0].isInline &&
            this.open &&
            (this.open--, (a = this.top)),
            (u = !0),
            a.type || (this.needsBlock = !0));
        else if (!e.firstChild) {
          this.leafFallback(e, n);
          break e;
        }
        let d = l && l.skip ? n : this.readStyles(e, n);
        (d && this.addAll(e, d), u && this.sync(a), (this.needsBlock = c));
      } else {
        let u = this.readStyles(e, n);
        u && this.addElementByRule(e, l, u, l.consuming === !1 ? s : void 0);
      }
      this.localPreserveWS = o;
    }
    leafFallback(e, n) {
      e.nodeName == "BR" &&
        this.top.type &&
        this.top.type.inlineContent &&
        this.addTextNode(
          e.ownerDocument.createTextNode(`
`),
          n,
        );
    }
    ignoreFallback(e, n) {
      e.nodeName == "BR" &&
        (!this.top.type || !this.top.type.inlineContent) &&
        this.findPlace(this.parser.schema.text("-"), n, !0);
    }
    readStyles(e, n) {
      let r = e.style;
      if (r && r.length)
        for (let o = 0; o < this.parser.matchedStyles.length; o++) {
          let a = this.parser.matchedStyles[o],
            i = r.getPropertyValue(a);
          if (i)
            for (let s = void 0; ;) {
              let l = this.parser.matchStyle(a, i, this, s);
              if (!l) break;
              if (l.ignore) return null;
              if (
                (l.clearMark
                  ? (n = n.filter((u) => !l.clearMark(u)))
                  : (n = n.concat(
                      this.parser.schema.marks[l.mark].create(l.attrs),
                    )),
                l.consuming === !1)
              )
                s = l;
              else break;
            }
        }
      return n;
    }
    addElementByRule(e, n, r, o) {
      let a, i;
      if (n.node)
        if (((i = this.parser.schema.nodes[n.node]), i.isLeaf))
          this.insertNode(i.create(n.attrs), r, e.nodeName == "BR") ||
            this.leafFallback(e, r);
        else {
          let l = this.enter(i, n.attrs || null, r, n.preserveWhitespace);
          l && ((a = !0), (r = l));
        }
      else {
        let l = this.parser.schema.marks[n.mark];
        r = r.concat(l.create(n.attrs));
      }
      let s = this.top;
      if (i && i.isLeaf) this.findInside(e);
      else if (o) this.addElement(e, r, o);
      else if (n.getContent)
        (this.findInside(e),
          n
            .getContent(e, this.parser.schema)
            .forEach((l) => this.insertNode(l, r, !1)));
      else {
        let l = e;
        (typeof n.contentElement == "string"
          ? (l = e.querySelector(n.contentElement))
          : typeof n.contentElement == "function"
            ? (l = n.contentElement(e))
            : n.contentElement && (l = n.contentElement),
          this.findAround(e, l, !0),
          this.addAll(l, r),
          this.findAround(e, l, !1));
      }
      a && this.sync(s) && this.open--;
    }
    addAll(e, n, r, o) {
      let a = r || 0;
      for (
        let i = r ? e.childNodes[r] : e.firstChild,
          s = o == null ? null : e.childNodes[o];
        i != s;
        i = i.nextSibling, ++a
      )
        (this.findAtPoint(e, a), this.addDOM(i, n));
      this.findAtPoint(e, a);
    }
    findPlace(e, n, r) {
      let o, a;
      for (let i = this.open, s = 0; i >= 0; i--) {
        let l = this.nodes[i],
          u = l.findWrapping(e);
        if (
          u &&
          (!o || o.length > u.length + s) &&
          ((o = u), (a = l), !u.length)
        )
          break;
        if (l.solid) {
          if (r) break;
          s += 2;
        }
      }
      if (!o) return null;
      this.sync(a);
      for (let i = 0; i < o.length; i++) n = this.enterInner(o[i], null, n, !1);
      return n;
    }
    insertNode(e, n, r) {
      if (e.isInline && this.needsBlock && !this.top.type) {
        let a = this.textblockFromContext();
        a && (n = this.enterInner(a, null, n));
      }
      let o = this.findPlace(e, n, r);
      if (o) {
        this.closeExtra();
        let a = this.top;
        a.match && (a.match = a.match.matchType(e.type));
        let i = De.none;
        for (let s of o.concat(e.marks))
          (a.type ? a.type.allowsMarkType(s.type) : Ww(s.type, e.type)) &&
            (i = s.addToSet(i));
        return (a.content.push(e.mark(i)), !0);
      }
      return !1;
    }
    enter(e, n, r, o) {
      let a = this.findPlace(e.create(n), r, !1);
      return (a && (a = this.enterInner(e, n, r, !0, o)), a);
    }
    enterInner(e, n, r, o = !1, a) {
      this.closeExtra();
      let i = this.top;
      i.match = i.match && i.match.matchType(e);
      let s = $w(e, a, i.options);
      i.options & uu && i.content.length == 0 && (s |= uu);
      let l = De.none;
      return (
        (r = r.filter((u) =>
          (i.type ? i.type.allowsMarkType(u.type) : Ww(u.type, e))
            ? ((l = u.addToSet(l)), !1)
            : !0,
        )),
        this.nodes.push(new qs(e, n, l, o, null, s)),
        this.open++,
        r
      );
    }
    closeExtra(e = !1) {
      let n = this.nodes.length - 1;
      if (n > this.open) {
        for (; n > this.open; n--)
          this.nodes[n - 1].content.push(this.nodes[n].finish(e));
        this.nodes.length = this.open + 1;
      }
    }
    finish() {
      return (
        (this.open = 0),
        this.closeExtra(this.isOpen),
        this.nodes[0].finish(!!(this.isOpen || this.options.topOpen))
      );
    }
    sync(e) {
      for (let n = this.open; n >= 0; n--) {
        if (this.nodes[n] == e) return ((this.open = n), !0);
        this.localPreserveWS && (this.nodes[n].options |= fu);
      }
      return !1;
    }
    get currentPos() {
      this.closeExtra();
      let e = 0;
      for (let n = this.open; n >= 0; n--) {
        let r = this.nodes[n].content;
        for (let o = r.length - 1; o >= 0; o--) e += r[o].nodeSize;
        n && e++;
      }
      return e;
    }
    findAtPoint(e, n) {
      if (this.find)
        for (let r = 0; r < this.find.length; r++)
          this.find[r].node == e &&
            this.find[r].offset == n &&
            (this.find[r].pos = this.currentPos);
    }
    findInside(e) {
      if (this.find)
        for (let n = 0; n < this.find.length; n++)
          this.find[n].pos == null &&
            e.nodeType == 1 &&
            e.contains(this.find[n].node) &&
            (this.find[n].pos = this.currentPos);
    }
    findAround(e, n, r) {
      if (e != n && this.find)
        for (let o = 0; o < this.find.length; o++)
          this.find[o].pos == null &&
            e.nodeType == 1 &&
            e.contains(this.find[o].node) &&
            n.compareDocumentPosition(this.find[o].node) & (r ? 2 : 4) &&
            (this.find[o].pos = this.currentPos);
    }
    findInText(e) {
      if (this.find)
        for (let n = 0; n < this.find.length; n++)
          this.find[n].node == e &&
            (this.find[n].pos =
              this.currentPos - (e.nodeValue.length - this.find[n].offset));
    }
    matchesContext(e) {
      if (e.indexOf("|") > -1)
        return e.split(/\s*\|\s*/).some(this.matchesContext, this);
      let n = e.split("/"),
        r = this.options.context,
        o = !this.isOpen && (!r || r.parent.type == this.nodes[0].type),
        a = -(r ? r.depth + 1 : 0) + (o ? 0 : 1),
        i = (s, l) => {
          for (; s >= 0; s--) {
            let u = n[s];
            if (u == "") {
              if (s == n.length - 1 || s == 0) continue;
              for (; l >= a; l--) if (i(s - 1, l)) return !0;
              return !1;
            } else {
              let c =
                l > 0 || (l == 0 && o)
                  ? this.nodes[l].type
                  : r && l >= a
                    ? r.node(l - a).type
                    : null;
              if (!c || (c.name != u && !c.isInGroup(u))) return !1;
              l--;
            }
          }
          return !0;
        };
      return i(n.length - 1, this.open);
    }
    textblockFromContext() {
      let e = this.options.context;
      if (e)
        for (let n = e.depth; n >= 0; n--) {
          let r = e.node(n).contentMatchAt(e.indexAfter(n)).defaultType;
          if (r && r.isTextblock && r.defaultAttrs) return r;
        }
      for (let n in this.parser.schema.nodes) {
        let r = this.parser.schema.nodes[n];
        if (r.isTextblock && r.defaultAttrs) return r;
      }
    }
  };
function XO(t) {
  for (let e = t.firstChild, n = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && cC.hasOwnProperty(r) && n
      ? (n.appendChild(e), (e = n))
      : r == "li"
        ? (n = e)
        : r && (n = null);
  }
}
function JO(t, e) {
  return (
    t.matches ||
    t.msMatchesSelector ||
    t.webkitMatchesSelector ||
    t.mozMatchesSelector
  ).call(t, e);
}
function qw(t) {
  let e = {};
  for (let n in t) e[n] = t[n];
  return e;
}
function Ww(t, e) {
  let n = e.schema.nodes;
  for (let r in n) {
    let o = n[r];
    if (!o.allowsMarkType(t)) continue;
    let a = [],
      i = (s) => {
        a.push(s);
        for (let l = 0; l < s.edgeCount; l++) {
          let { type: u, next: c } = s.edge(l);
          if (u == e || (a.indexOf(c) < 0 && i(c))) return !0;
        }
      };
    if (i(o.contentMatch)) return !0;
  }
}
var Io = class t {
  constructor(e, n) {
    ((this.nodes = e), (this.marks = n));
  }
  serializeFragment(e, n = {}, r) {
    r || (r = ep(n).createDocumentFragment());
    let o = r,
      a = [];
    return (
      e.forEach((i) => {
        if (a.length || i.marks.length) {
          let s = 0,
            l = 0;
          for (; s < a.length && l < i.marks.length;) {
            let u = i.marks[l];
            if (!this.marks[u.type.name]) {
              l++;
              continue;
            }
            if (!u.eq(a[s][0]) || u.type.spec.spanning === !1) break;
            (s++, l++);
          }
          for (; s < a.length;) o = a.pop()[1];
          for (; l < i.marks.length;) {
            let u = i.marks[l++],
              c = this.serializeMark(u, i.isInline, n);
            c &&
              (a.push([u, o]),
              o.appendChild(c.dom),
              (o = c.contentDOM || c.dom));
          }
        }
        o.appendChild(this.serializeNodeInner(i, n));
      }),
      r
    );
  }
  serializeNodeInner(e, n) {
    if (e.isText) return ep(n).createTextNode(e.text);
    let { dom: r, contentDOM: o } = tp(
      ep(n),
      this.nodes[e.type.name](e),
      null,
      e.attrs,
    );
    if (o) {
      if (e.isLeaf)
        throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(e.content, n, o);
    }
    return r;
  }
  serializeNode(e, n = {}) {
    let r = this.serializeNodeInner(e, n);
    for (let o = e.marks.length - 1; o >= 0; o--) {
      let a = this.serializeMark(e.marks[o], e.isInline, n);
      a && ((a.contentDOM || a.dom).appendChild(r), (r = a.dom));
    }
    return r;
  }
  serializeMark(e, n, r = {}) {
    let o = this.marks[e.type.name];
    return o && tp(ep(r), o(e, n), null, e.attrs);
  }
  static renderSpec(e, n, r = null, o) {
    return typeof n == "string" ? { dom: e.createTextNode(n) } : tp(e, n, r, o);
  }
  static fromSchema(e) {
    return (
      e.cached.domSerializer ||
      (e.cached.domSerializer = new t(
        this.nodesFromSchema(e),
        this.marksFromSchema(e),
      ))
    );
  }
  static nodesFromSchema(e) {
    let n = Vw(e.nodes);
    return (n.text || (n.text = (r) => r.text), n);
  }
  static marksFromSchema(e) {
    return Vw(e.marks);
  }
};
function Vw(t) {
  let e = {};
  for (let n in t) {
    let r = t[n].spec.toDOM;
    r && (e[n] = r);
  }
  return e;
}
function ep(t) {
  return t.document || window.document;
}
var jw = new WeakMap();
function QO(t) {
  let e = jw.get(t);
  return (e === void 0 && jw.set(t, (e = YO(t))), e);
}
function YO(t) {
  let e = null;
  function n(r) {
    if (r && typeof r == "object")
      if (Array.isArray(r))
        if (typeof r[0] == "string") (e || (e = []), e.push(r));
        else for (let o = 0; o < r.length; o++) n(r[o]);
      else for (let o in r) n(r[o]);
  }
  return (n(t), e);
}
function tp(t, e, n, r) {
  if (e.nodeType == 1) return { dom: e };
  if (e.dom && e.dom.nodeType == 1) return e;
  let o = e[0],
    a;
  if (typeof o != "string")
    throw new RangeError("Invalid array passed to renderSpec");
  if (r && (a = QO(r)) && a.indexOf(e) > -1)
    throw new RangeError(
      "Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.",
    );
  let i = o.indexOf(" ");
  i > 0 && ((n = o.slice(0, i)), (o = o.slice(i + 1)));
  let s,
    l = n ? t.createElementNS(n, o) : t.createElement(o),
    u = e[1],
    c = 1;
  if (u && typeof u == "object" && u.nodeType == null && !Array.isArray(u)) {
    c = 2;
    for (let d in u)
      if (u[d] != null) {
        let f = d.indexOf(" ");
        f > 0
          ? l.setAttributeNS(d.slice(0, f), d.slice(f + 1), u[d])
          : d == "style" && l.style
            ? (l.style.cssText = u[d])
            : l.setAttribute(d, u[d]);
      }
  }
  for (let d = c; d < e.length; d++) {
    let f = e[d];
    if (f === 0) {
      if (d < e.length - 1 || d > c)
        throw new RangeError(
          "Content hole must be the only child of its parent node",
        );
      return { dom: l, contentDOM: l };
    } else if (typeof f == "string") l.appendChild(t.createTextNode(f));
    else {
      let { dom: p, contentDOM: h } = tp(t, f, n, r);
      if ((l.appendChild(p), h)) {
        if (s) throw new RangeError("Multiple content holes");
        s = h;
      }
    }
  }
  return { dom: l, contentDOM: s };
}
var hC = 65535,
  mC = Math.pow(2, 16);
function ZO(t, e) {
  return t + e * mC;
}
function uC(t) {
  return t & hC;
}
function eP(t) {
  return (t - (t & hC)) / mC;
}
var gC = 1,
  yC = 2,
  ip = 4,
  bC = 8,
  mu = class {
    constructor(e, n, r) {
      ((this.pos = e), (this.delInfo = n), (this.recover = r));
    }
    get deleted() {
      return (this.delInfo & bC) > 0;
    }
    get deletedBefore() {
      return (this.delInfo & (gC | ip)) > 0;
    }
    get deletedAfter() {
      return (this.delInfo & (yC | ip)) > 0;
    }
    get deletedAcross() {
      return (this.delInfo & ip) > 0;
    }
  },
  Eo = class t {
    constructor(e, n = !1) {
      if (((this.ranges = e), (this.inverted = n), !e.length && t.empty))
        return t.empty;
    }
    recover(e) {
      let n = 0,
        r = uC(e);
      if (!this.inverted)
        for (let o = 0; o < r; o++)
          n += this.ranges[o * 3 + 2] - this.ranges[o * 3 + 1];
      return this.ranges[r * 3] + n + eP(e);
    }
    mapResult(e, n = 1) {
      return this._map(e, n, !1);
    }
    map(e, n = 1) {
      return this._map(e, n, !0);
    }
    _map(e, n, r) {
      let o = 0,
        a = this.inverted ? 2 : 1,
        i = this.inverted ? 1 : 2;
      for (let s = 0; s < this.ranges.length; s += 3) {
        let l = this.ranges[s] - (this.inverted ? o : 0);
        if (l > e) break;
        let u = this.ranges[s + a],
          c = this.ranges[s + i],
          d = l + u;
        if (e <= d) {
          let f = u ? (e == l ? -1 : e == d ? 1 : n) : n,
            p = l + o + (f < 0 ? 0 : c);
          if (r) return p;
          let h = e == (n < 0 ? l : d) ? null : ZO(s / 3, e - l),
            m = 0;
          return (
            u &&
              ((m |= e == l ? yC : e == d ? gC : ip),
              (n < 0 ? e != l : e != d) && (m |= bC)),
            new mu(p, m, h)
          );
        }
        o += c - u;
      }
      return r ? e + o : new mu(e + o, 0, null);
    }
    touches(e, n) {
      let r = 0,
        o = uC(n),
        a = this.inverted ? 2 : 1,
        i = this.inverted ? 1 : 2;
      for (let s = 0; s < this.ranges.length; s += 3) {
        let l = this.ranges[s] - (this.inverted ? r : 0);
        if (l > e) break;
        let u = this.ranges[s + a],
          c = l + u;
        if (e <= c && s == o * 3) return !0;
        r += this.ranges[s + i] - u;
      }
      return !1;
    }
    forEach(e) {
      let n = this.inverted ? 2 : 1,
        r = this.inverted ? 1 : 2;
      for (let o = 0, a = 0; o < this.ranges.length; o += 3) {
        let i = this.ranges[o],
          s = i - (this.inverted ? a : 0),
          l = i + (this.inverted ? 0 : a),
          u = this.ranges[o + n],
          c = this.ranges[o + r];
        (e(s, s + u, l, l + c), (a += c - u));
      }
    }
    invert() {
      return new t(this.ranges, !this.inverted);
    }
    toString() {
      return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
    }
    static offset(e) {
      return e == 0 ? t.empty : new t(e < 0 ? [0, -e, 0] : [0, 0, e]);
    }
  };
Eo.empty = new Eo([]);
var gu = class t {
    constructor(e, n, r = 0, o = e ? e.length : 0) {
      ((this.mirror = n),
        (this.from = r),
        (this.to = o),
        (this._maps = e || []),
        (this.ownData = !(e || n)));
    }
    get maps() {
      return this._maps;
    }
    slice(e = 0, n = this.maps.length) {
      return new t(this._maps, this.mirror, e, n);
    }
    appendMap(e, n) {
      (this.ownData ||
        ((this._maps = this._maps.slice()),
        (this.mirror = this.mirror && this.mirror.slice()),
        (this.ownData = !0)),
        (this.to = this._maps.push(e)),
        n != null && this.setMirror(this._maps.length - 1, n));
    }
    appendMapping(e) {
      for (let n = 0, r = this._maps.length; n < e._maps.length; n++) {
        let o = e.getMirror(n);
        this.appendMap(e._maps[n], o != null && o < n ? r + o : void 0);
      }
    }
    getMirror(e) {
      if (this.mirror) {
        for (let n = 0; n < this.mirror.length; n++)
          if (this.mirror[n] == e) return this.mirror[n + (n % 2 ? -1 : 1)];
      }
    }
    setMirror(e, n) {
      (this.mirror || (this.mirror = []), this.mirror.push(e, n));
    }
    appendMappingInverted(e) {
      for (
        let n = e.maps.length - 1, r = this._maps.length + e._maps.length;
        n >= 0;
        n--
      ) {
        let o = e.getMirror(n);
        this.appendMap(
          e._maps[n].invert(),
          o != null && o > n ? r - o - 1 : void 0,
        );
      }
    }
    invert() {
      let e = new t();
      return (e.appendMappingInverted(this), e);
    }
    map(e, n = 1) {
      if (this.mirror) return this._map(e, n, !0);
      for (let r = this.from; r < this.to; r++) e = this._maps[r].map(e, n);
      return e;
    }
    mapResult(e, n = 1) {
      return this._map(e, n, !1);
    }
    _map(e, n, r) {
      let o = 0;
      for (let a = this.from; a < this.to; a++) {
        let i = this._maps[a],
          s = i.mapResult(e, n);
        if (s.recover != null) {
          let l = this.getMirror(a);
          if (l != null && l > a && l < this.to) {
            ((a = l), (e = this._maps[l].recover(s.recover)));
            continue;
          }
        }
        ((o |= s.delInfo), (e = s.pos));
      }
      return r ? e : new mu(e, o, null);
    }
  },
  Uy = Object.create(null),
  Lt = class {
    getMap() {
      return Eo.empty;
    }
    merge(e) {
      return null;
    }
    static fromJSON(e, n) {
      if (!n || !n.stepType)
        throw new RangeError("Invalid input for Step.fromJSON");
      let r = Uy[n.stepType];
      if (!r) throw new RangeError(`No step type ${n.stepType} defined`);
      return r.fromJSON(e, n);
    }
    static jsonID(e, n) {
      if (e in Uy) throw new RangeError("Duplicate use of step JSON ID " + e);
      return ((Uy[e] = n), (n.prototype.jsonID = e), n);
    }
  },
  Kt = class t {
    constructor(e, n) {
      ((this.doc = e), (this.failed = n));
    }
    static ok(e) {
      return new t(e, null);
    }
    static fail(e) {
      return new t(null, e);
    }
    static fromReplace(e, n, r, o) {
      try {
        return t.ok(e.replace(n, r, o));
      } catch (a) {
        if (a instanceof ka) return t.fail(a.message);
        throw a;
      }
    }
  };
function Wy(t, e, n) {
  let r = [];
  for (let o = 0; o < t.childCount; o++) {
    let a = t.child(o);
    (a.content.size && (a = a.copy(Wy(a.content, e, a))),
      a.isInline && (a = e(a, n, o)),
      r.push(a));
  }
  return U.fromArray(r);
}
var yu = class t extends Lt {
  constructor(e, n, r) {
    (super(), (this.from = e), (this.to = n), (this.mark = r));
  }
  apply(e) {
    let n = e.slice(this.from, this.to),
      r = e.resolve(this.from),
      o = r.node(r.sharedDepth(this.to)),
      a = new re(
        Wy(
          n.content,
          (i, s) =>
            !i.isAtom || !s.type.allowsMarkType(this.mark.type)
              ? i
              : i.mark(this.mark.addToSet(i.marks)),
          o,
        ),
        n.openStart,
        n.openEnd,
      );
    return Kt.fromReplace(e, this.from, this.to, a);
  }
  invert(e) {
    let n = [];
    return (
      e.nodesBetween(this.from, this.to, (r, o) => {
        if (r.isInline && r.isAtom) {
          let a = this.mark.addToSet(r.marks);
          if (!De.sameSet(a, r.marks)) {
            let i = Math.max(this.from, o),
              s = Math.min(this.to, o + r.nodeSize);
            sp(Sa, i, s, this.mark, n);
            for (let l of r.marks) l.isInSet(a) || sp(t, i, s, l, n);
          }
        }
      }),
      n.length == 1 ? n[0] : new bu(n)
    );
  }
  map(e) {
    let n = e.map(this.from, 1),
      r = e.map(this.to, -1);
    return n >= r ? null : new t(n, r, this.mark);
  }
  merge(e) {
    return e instanceof t &&
      e.mark.eq(this.mark) &&
      this.from <= e.to &&
      this.to >= e.from
      ? new t(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark)
      : null;
  }
  toJSON() {
    return {
      stepType: "addMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to,
    };
  }
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new t(n.from, n.to, e.markFromJSON(n.mark));
  }
};
Lt.jsonID("addMark", yu);
var Sa = class t extends Lt {
  constructor(e, n, r) {
    (super(), (this.from = e), (this.to = n), (this.mark = r));
  }
  apply(e) {
    let n = e.slice(this.from, this.to),
      r = new re(
        Wy(n.content, (o) => o.mark(this.mark.removeFromSet(o.marks)), e),
        n.openStart,
        n.openEnd,
      );
    return Kt.fromReplace(e, this.from, this.to, r);
  }
  invert(e) {
    let n = [];
    return (
      e.nodesBetween(this.from, this.to, (r, o) => {
        r.isInline &&
          r.isAtom &&
          this.mark.isInSet(r.marks) &&
          sp(
            yu,
            Math.max(this.from, o),
            Math.min(this.to, o + r.nodeSize),
            this.mark,
            n,
          );
      }),
      n.length == 1 ? n[0] : new bu(n)
    );
  }
  map(e) {
    let n = e.map(this.from, 1),
      r = e.map(this.to, -1);
    return n >= r ? null : new t(n, r, this.mark);
  }
  merge(e) {
    return e instanceof t &&
      e.mark.eq(this.mark) &&
      this.from <= e.to &&
      this.to >= e.from
      ? new t(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark)
      : null;
  }
  toJSON() {
    return {
      stepType: "removeMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to,
    };
  }
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new t(n.from, n.to, e.markFromJSON(n.mark));
  }
};
Lt.jsonID("removeMark", Sa);
function sp(t, e, n, r, o) {
  let a = o.length ? o[o.length - 1] : null;
  a && a instanceof t && a.to == e && a.mark.eq(r)
    ? (o[o.length - 1] = new t(a.from, n, r))
    : o.push(new t(e, n, r));
}
var bu = class t extends Lt {
  constructor(e) {
    (super(), (this.steps = e));
  }
  apply(e) {
    for (let n of this.steps) {
      let r = n.apply(e);
      if (!r.doc) return r;
      e = r.doc;
    }
    return new Kt(e, null);
  }
  invert(e) {
    return new t(this.steps.map((n) => n.invert(e)));
  }
  map(e) {
    let n = [];
    for (let r of this.steps) {
      let o = r.map(e);
      o && n.push(o);
    }
    return n.length ? new t(n) : null;
  }
  toJSON() {
    return { stepType: "markSet", steps: this.steps.map((e) => e.toJSON()) };
  }
  static fromJSON(e, n) {
    if (
      !Array.isArray(n.steps) ||
      !n.steps.every(
        (r) => r.stepType == "addMark" || r.stepType == "removeMark",
      )
    )
      throw new RangeError("Invalid JSON for MarkSetStep");
    return new t(n.steps.map((r) => Lt.fromJSON(e, r)));
  }
};
Lt.jsonID("markSet", bu);
var vu = class t extends Lt {
  constructor(e, n) {
    (super(), (this.pos = e), (this.mark = n));
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n) return Kt.fail("No node at mark step's position");
    let r = n.type.create(n.attrs, null, this.mark.addToSet(n.marks));
    return Kt.fromReplace(
      e,
      this.pos,
      this.pos + 1,
      new re(U.from(r), 0, n.isLeaf ? 0 : 1),
    );
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    if (n) {
      let r = this.mark.addToSet(n.marks);
      if (r.length == n.marks.length) {
        for (let o = 0; o < n.marks.length; o++)
          if (!n.marks[o].isInSet(r)) return new t(this.pos, n.marks[o]);
        return new t(this.pos, this.mark);
      }
    }
    return new Vs(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new t(n.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  static fromJSON(e, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new t(n.pos, e.markFromJSON(n.mark));
  }
};
Lt.jsonID("addNodeMark", vu);
var Vs = class t extends Lt {
  constructor(e, n) {
    (super(), (this.pos = e), (this.mark = n));
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n) return Kt.fail("No node at mark step's position");
    let r = n.type.create(n.attrs, null, this.mark.removeFromSet(n.marks));
    return Kt.fromReplace(
      e,
      this.pos,
      this.pos + 1,
      new re(U.from(r), 0, n.isLeaf ? 0 : 1),
    );
  }
  invert(e) {
    let n = e.nodeAt(this.pos);
    return !n || !this.mark.isInSet(n.marks)
      ? this
      : new vu(this.pos, this.mark);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new t(n.pos, this.mark);
  }
  toJSON() {
    return {
      stepType: "removeNodeMark",
      pos: this.pos,
      mark: this.mark.toJSON(),
    };
  }
  static fromJSON(e, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new t(n.pos, e.markFromJSON(n.mark));
  }
};
Lt.jsonID("removeNodeMark", Vs);
var Dt = class t extends Lt {
  constructor(e, n, r, o = !1) {
    (super(),
      (this.from = e),
      (this.to = n),
      (this.slice = r),
      (this.structure = o));
  }
  apply(e) {
    return this.structure && $y(e, this.from, this.to)
      ? Kt.fail("Structure replace would overwrite content")
      : Kt.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new Eo([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new t(
      this.from,
      this.from + this.slice.size,
      e.slice(this.from, this.to),
    );
  }
  map(e) {
    let n = e.mapResult(this.to, -1),
      r =
        this.from == this.to && t.MAP_BIAS < 0 ? n : e.mapResult(this.from, 1);
    return r.deletedAcross && n.deletedAcross
      ? null
      : new t(r.pos, Math.max(r.pos, n.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof t) || e.structure || this.structure) return null;
    if (
      this.from + this.slice.size == e.from &&
      !this.slice.openEnd &&
      !e.slice.openStart
    ) {
      let n =
        this.slice.size + e.slice.size == 0
          ? re.empty
          : new re(
              this.slice.content.append(e.slice.content),
              this.slice.openStart,
              e.slice.openEnd,
            );
      return new t(this.from, this.to + (e.to - e.from), n, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let n =
        this.slice.size + e.slice.size == 0
          ? re.empty
          : new re(
              e.slice.content.append(this.slice.content),
              e.slice.openStart,
              this.slice.openEnd,
            );
      return new t(e.from, this.to, n, this.structure);
    } else return null;
  }
  toJSON() {
    let e = { stepType: "replace", from: this.from, to: this.to };
    return (
      this.slice.size && (e.slice = this.slice.toJSON()),
      this.structure && (e.structure = !0),
      e
    );
  }
  static fromJSON(e, n) {
    if (typeof n.from != "number" || typeof n.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new t(n.from, n.to, re.fromJSON(e, n.slice), !!n.structure);
  }
};
Dt.MAP_BIAS = 1;
Lt.jsonID("replace", Dt);
var _t = class t extends Lt {
  constructor(e, n, r, o, a, i, s = !1) {
    (super(),
      (this.from = e),
      (this.to = n),
      (this.gapFrom = r),
      (this.gapTo = o),
      (this.slice = a),
      (this.insert = i),
      (this.structure = s));
  }
  apply(e) {
    if (
      this.structure &&
      ($y(e, this.from, this.gapFrom) || $y(e, this.gapTo, this.to))
    )
      return Kt.fail("Structure gap-replace would overwrite content");
    let n = e.slice(this.gapFrom, this.gapTo);
    if (n.openStart || n.openEnd) return Kt.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, n.content);
    return r
      ? Kt.fromReplace(e, this.from, this.to, r)
      : Kt.fail("Content does not fit in gap");
  }
  getMap() {
    return new Eo([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert,
    ]);
  }
  invert(e) {
    let n = this.gapTo - this.gapFrom;
    return new t(
      this.from,
      this.from + this.slice.size + n,
      this.from + this.insert,
      this.from + this.insert + n,
      e
        .slice(this.from, this.to)
        .removeBetween(this.gapFrom - this.from, this.gapTo - this.from),
      this.gapFrom - this.from,
      this.structure,
    );
  }
  map(e) {
    let n = e.mapResult(this.from, 1),
      r = e.mapResult(this.to, -1),
      o = this.from == this.gapFrom ? n.pos : e.map(this.gapFrom, -1),
      a = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return (n.deletedAcross && r.deletedAcross) ||
      o < n.pos ||
      a > r.pos ||
      o > a
      ? null
      : new t(n.pos, r.pos, o, a, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = {
      stepType: "replaceAround",
      from: this.from,
      to: this.to,
      gapFrom: this.gapFrom,
      gapTo: this.gapTo,
      insert: this.insert,
    };
    return (
      this.slice.size && (e.slice = this.slice.toJSON()),
      this.structure && (e.structure = !0),
      e
    );
  }
  static fromJSON(e, n) {
    if (
      typeof n.from != "number" ||
      typeof n.to != "number" ||
      typeof n.gapFrom != "number" ||
      typeof n.gapTo != "number" ||
      typeof n.insert != "number"
    )
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new t(
      n.from,
      n.to,
      n.gapFrom,
      n.gapTo,
      re.fromJSON(e, n.slice),
      n.insert,
      !!n.structure,
    );
  }
};
Lt.jsonID("replaceAround", _t);
function $y(t, e, n) {
  let r = t.resolve(e),
    o = n - e,
    a = r.depth;
  for (; o > 0 && a > 0 && r.indexAfter(a) == r.node(a).childCount;) (a--, o--);
  if (o > 0) {
    let i = r.node(a).maybeChild(r.indexAfter(a));
    for (; o > 0;) {
      if (!i || i.isLeaf) return !0;
      ((i = i.firstChild), o--);
    }
  }
  return !1;
}
function tP(t, e, n, r) {
  let o = [];
  (t.doc.nodesBetween(e, n, (a, i, s) => {
    if (!a.isInline) return;
    let l = a.marks;
    if (!r.isInSet(l) && s.type.allowsMarkType(r.type)) {
      let u = Math.max(i, e),
        c = Math.min(i + a.nodeSize, n);
      sp(yu, u, c, r, o);
    }
  }),
    o.forEach((a) => t.step(a)));
}
function nP(t, e, n, r) {
  let o = [],
    a = 0;
  (t.doc.nodesBetween(e, n, (i, s) => {
    if (!i.isInline || !i.isAtom) return;
    a++;
    let l = null;
    if (r instanceof du) {
      let u = i.marks,
        c;
      for (; (c = r.isInSet(u));)
        ((l || (l = [])).push(c), (u = c.removeFromSet(u)));
    } else r ? r.isInSet(i.marks) && (l = [r]) : (l = i.marks);
    if (l && l.length) {
      let u = Math.min(s + i.nodeSize, n);
      for (let c = 0; c < l.length; c++) {
        let d = l[c],
          f;
        for (let p = 0; p < o.length; p++) {
          let h = o[p];
          h.step == a - 1 && d.eq(o[p].style) && (f = h);
        }
        f
          ? ((f.to = u), (f.step = a))
          : o.push({ style: d, from: Math.max(s, e), to: u, step: a });
      }
    }
  }),
    o.forEach((i) => t.step(new Sa(i.from, i.to, i.style))));
}
function Vy(t, e, n, r = n.contentMatch, o = !0) {
  let a = t.doc.nodeAt(e),
    i = [],
    s = e + 1;
  for (let l = 0; l < a.childCount; l++) {
    let u = a.child(l),
      c = s + u.nodeSize,
      d = r.matchType(u.type);
    if (!d) i.push(new Dt(s, c, re.empty));
    else {
      r = d;
      for (let f = 0; f < u.marks.length; f++)
        n.allowsMarkType(u.marks[f].type) || t.step(new Sa(s, c, u.marks[f]));
      if (o && u.isText && n.whitespace != "pre") {
        let f,
          p = /\r?\n|\r/g,
          h;
        for (; (f = p.exec(u.text));)
          (h ||
            (h = new re(
              U.from(n.schema.text(" ", n.allowedMarks(u.marks))),
              0,
              0,
            )),
            i.push(new Dt(s + f.index, s + f.index + f[0].length, h)));
      }
    }
    s = c;
  }
  if (!r.validEnd) {
    let l = r.fillBefore(U.empty, !0);
    t.replace(s, s, new re(l, 0, 0));
  }
  for (let l = i.length - 1; l >= 0; l--) t.step(i[l]);
}
function rP(t, e, n) {
  return (
    (e == 0 || t.canReplace(e, t.childCount)) &&
    (n == t.childCount || t.canReplace(0, n))
  );
}
function Lo(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let r = t.depth, o = 0, a = 0; ; --r) {
    let i = t.$from.node(r),
      s = t.$from.index(r) + o,
      l = t.$to.indexAfter(r) - a;
    if (r < t.depth && i.canReplace(s, l, n)) return r;
    if (r == 0 || i.type.spec.isolating || !rP(i, s, l)) break;
    (s && (o = 1), l < i.childCount && (a = 1));
  }
  return null;
}
function oP(t, e, n) {
  let { $from: r, $to: o, depth: a } = e,
    i = r.before(a + 1),
    s = o.after(a + 1),
    l = i,
    u = s,
    c = U.empty,
    d = 0;
  for (let h = a, m = !1; h > n; h--)
    m || r.index(h) > 0
      ? ((m = !0), (c = U.from(r.node(h).copy(c))), d++)
      : l--;
  let f = U.empty,
    p = 0;
  for (let h = a, m = !1; h > n; h--)
    m || o.after(h + 1) < o.end(h)
      ? ((m = !0), (f = U.from(o.node(h).copy(f))), p++)
      : u++;
  t.step(new _t(l, u, i, s, new re(c.append(f), d, p), c.size - d, !0));
}
function Ks(t, e, n = null, r = t) {
  let o = aP(t, e),
    a = o && iP(r, e);
  return a ? o.map(dC).concat({ type: e, attrs: n }).concat(a.map(dC)) : null;
}
function dC(t) {
  return { type: t, attrs: null };
}
function aP(t, e) {
  let { parent: n, startIndex: r, endIndex: o } = t,
    a = n.contentMatchAt(r).findWrapping(e);
  if (!a) return null;
  let i = a.length ? a[0] : e;
  return n.canReplaceWith(r, o, i) ? a : null;
}
function iP(t, e) {
  let { parent: n, startIndex: r, endIndex: o } = t,
    a = n.child(r),
    i = e.contentMatch.findWrapping(a.type);
  if (!i) return null;
  let l = (i.length ? i[i.length - 1] : e).contentMatch;
  for (let u = r; l && u < o; u++) l = l.matchType(n.child(u).type);
  return !l || !l.validEnd ? null : i;
}
function sP(t, e, n) {
  let r = U.empty;
  for (let i = n.length - 1; i >= 0; i--) {
    if (r.size) {
      let s = n[i].type.contentMatch.matchFragment(r);
      if (!s || !s.validEnd)
        throw new RangeError(
          "Wrapper type given to Transform.wrap does not form valid content of its parent wrapper",
        );
    }
    r = U.from(n[i].type.create(n[i].attrs, r));
  }
  let o = e.start,
    a = e.end;
  t.step(new _t(o, a, o, a, new re(r, 0, 0), n.length, !0));
}
function lP(t, e, n, r, o) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let a = t.steps.length;
  t.doc.nodesBetween(e, n, (i, s) => {
    let l = typeof o == "function" ? o(i) : o;
    if (
      i.isTextblock &&
      !i.hasMarkup(r, l) &&
      cP(t.doc, t.mapping.slice(a).map(s), r)
    ) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let p = r.whitespace == "pre",
          h = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        p && !h ? (u = !1) : !p && h && (u = !0);
      }
      (u === !1 && xC(t, i, s, a),
        Vy(t, t.mapping.slice(a).map(s, 1), r, void 0, u === null));
      let c = t.mapping.slice(a),
        d = c.map(s, 1),
        f = c.map(s + i.nodeSize, 1);
      return (
        t.step(
          new _t(
            d,
            f,
            d + 1,
            f - 1,
            new re(U.from(r.create(l, null, i.marks)), 0, 0),
            1,
            !0,
          ),
        ),
        u === !0 && vC(t, i, s, a),
        !1
      );
    }
  });
}
function vC(t, e, n, r) {
  e.forEach((o, a) => {
    if (o.isText) {
      let i,
        s = /\r?\n|\r/g;
      for (; (i = s.exec(o.text));) {
        let l = t.mapping.slice(r).map(n + 1 + a + i.index);
        t.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function xC(t, e, n, r) {
  e.forEach((o, a) => {
    if (o.type == o.type.schema.linebreakReplacement) {
      let i = t.mapping.slice(r).map(n + 1 + a);
      t.replaceWith(
        i,
        i + 1,
        e.type.schema.text(`
`),
      );
    }
  });
}
function cP(t, e, n) {
  let r = t.resolve(e),
    o = r.index();
  return r.parent.canReplaceWith(o, o + 1, n);
}
function uP(t, e, n, r, o) {
  let a = t.doc.nodeAt(e);
  if (!a) throw new RangeError("No node at given position");
  n || (n = a.type);
  let i = n.create(r, null, o || a.marks);
  if (a.isLeaf) return t.replaceWith(e, e + a.nodeSize, i);
  if (!n.validContent(a.content))
    throw new RangeError("Invalid content for node type " + n.name);
  t.step(
    new _t(
      e,
      e + a.nodeSize,
      e + 1,
      e + a.nodeSize - 1,
      new re(U.from(i), 0, 0),
      1,
      !0,
    ),
  );
}
function gr(t, e, n = 1, r) {
  let o = t.resolve(e),
    a = o.depth - n,
    i = (r && r[r.length - 1]) || o.parent;
  if (
    a < 0 ||
    o.parent.type.spec.isolating ||
    !o.parent.canReplace(o.index(), o.parent.childCount) ||
    !i.type.validContent(
      o.parent.content.cutByIndex(o.index(), o.parent.childCount),
    )
  )
    return !1;
  for (let u = o.depth - 1, c = n - 2; u > a; u--, c--) {
    let d = o.node(u),
      f = o.index(u);
    if (d.type.spec.isolating) return !1;
    let p = d.content.cutByIndex(f, d.childCount),
      h = r && r[c + 1];
    h && (p = p.replaceChild(0, h.type.create(h.attrs)));
    let m = (r && r[c]) || d;
    if (!d.canReplace(f + 1, d.childCount) || !m.type.validContent(p))
      return !1;
  }
  let s = o.indexAfter(a),
    l = r && r[0];
  return o.node(a).canReplaceWith(s, s, l ? l.type : o.node(a + 1).type);
}
function dP(t, e, n = 1, r) {
  let o = t.doc.resolve(e),
    a = U.empty,
    i = U.empty;
  for (let s = o.depth, l = o.depth - n, u = n - 1; s > l; s--, u--) {
    a = U.from(o.node(s).copy(a));
    let c = r && r[u];
    i = U.from(c ? c.type.create(c.attrs, i) : o.node(s).copy(i));
  }
  t.step(new Dt(e, e, new re(a.append(i), n, n), !0));
}
function Br(t, e) {
  let n = t.resolve(e),
    r = n.index();
  return kC(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(r, r + 1);
}
function fP(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount),
    { linebreakReplacement: r } = t.type.schema;
  for (let o = 0; o < e.childCount; o++) {
    let a = e.child(o),
      i = a.type == r ? t.type.schema.nodes.text : a.type;
    if (((n = n.matchType(i)), !n || !t.type.allowsMarks(a.marks))) return !1;
  }
  return n.validEnd;
}
function kC(t, e) {
  return !!(t && e && !t.isLeaf && fP(t, e));
}
function Gs(t, e, n = -1) {
  let r = t.resolve(e);
  for (let o = r.depth; ; o--) {
    let a,
      i,
      s = r.index(o);
    if (
      (o == r.depth
        ? ((a = r.nodeBefore), (i = r.nodeAfter))
        : n > 0
          ? ((a = r.node(o + 1)), s++, (i = r.node(o).maybeChild(s)))
          : ((a = r.node(o).maybeChild(s - 1)), (i = r.node(o + 1))),
      a && !a.isTextblock && kC(a, i) && r.node(o).canReplace(s, s + 1))
    )
      return e;
    if (o == 0) break;
    e = n < 0 ? r.before(o) : r.after(o);
  }
}
function pP(t, e, n) {
  let r = null,
    { linebreakReplacement: o } = t.doc.type.schema,
    a = t.doc.resolve(e - n),
    i = a.node().type;
  if (o && i.inlineContent) {
    let c = i.whitespace == "pre",
      d = !!i.contentMatch.matchType(o);
    c && !d ? (r = !1) : !c && d && (r = !0);
  }
  let s = t.steps.length;
  if (r === !1) {
    let c = t.doc.resolve(e + n);
    xC(t, c.node(), c.before(), s);
  }
  i.inlineContent &&
    Vy(t, e + n - 1, i, a.node().contentMatchAt(a.index()), r == null);
  let l = t.mapping.slice(s),
    u = l.map(e - n);
  if ((t.step(new Dt(u, l.map(e + n, -1), re.empty, !0)), r === !0)) {
    let c = t.doc.resolve(u);
    vC(t, c.node(), c.before(), t.steps.length);
  }
  return t;
}
function hP(t, e, n) {
  let r = t.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), n)) return e;
  if (r.parentOffset == 0)
    for (let o = r.depth - 1; o >= 0; o--) {
      let a = r.index(o);
      if (r.node(o).canReplaceWith(a, a, n)) return r.before(o + 1);
      if (a > 0) return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let o = r.depth - 1; o >= 0; o--) {
      let a = r.indexAfter(o);
      if (r.node(o).canReplaceWith(a, a, n)) return r.after(o + 1);
      if (a < r.node(o).childCount) return null;
    }
  return null;
}
function up(t, e, n) {
  let r = t.resolve(e);
  if (!n.content.size) return e;
  let o = n.content;
  for (let a = 0; a < n.openStart; a++) o = o.firstChild.content;
  for (let a = 1; a <= (n.openStart == 0 && n.size ? 2 : 1); a++)
    for (let i = r.depth; i >= 0; i--) {
      let s =
          i == r.depth
            ? 0
            : r.pos <= (r.start(i + 1) + r.end(i + 1)) / 2
              ? -1
              : 1,
        l = r.index(i) + (s > 0 ? 1 : 0),
        u = r.node(i),
        c = !1;
      if (a == 1) c = u.canReplace(l, l, o);
      else {
        let d = u.contentMatchAt(l).findWrapping(o.firstChild.type);
        c = d && u.canReplaceWith(l, l, d[0]);
      }
      if (c) return s == 0 ? r.pos : s < 0 ? r.before(i + 1) : r.after(i + 1);
    }
  return null;
}
function xu(t, e, n = e, r = re.empty) {
  if (e == n && !r.size) return null;
  let o = t.resolve(e),
    a = t.resolve(n);
  return SC(o, a, r) ? new Dt(e, n, r) : new qy(o, a, r).fit();
}
function SC(t, e, n) {
  return (
    !n.openStart &&
    !n.openEnd &&
    t.start() == e.start() &&
    t.parent.canReplace(t.index(), e.index(), n.content)
  );
}
var qy = class {
  constructor(e, n, r) {
    ((this.$from = e),
      (this.$to = n),
      (this.unplaced = r),
      (this.frontier = []),
      (this.placed = U.empty));
    for (let o = 0; o <= e.depth; o++) {
      let a = e.node(o);
      this.frontier.push({
        type: a.type,
        match: a.contentMatchAt(e.indexAfter(o)),
      });
    }
    for (let o = e.depth; o > 0; o--)
      this.placed = U.from(e.node(o).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size;) {
      let u = this.findFittable();
      u ? this.placeNodes(u) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(),
      n = this.placed.size - this.depth - this.$from.depth,
      r = this.$from,
      o = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!o) return null;
    let a = this.placed,
      i = r.depth,
      s = o.depth;
    for (; i && s && a.childCount == 1;) ((a = a.firstChild.content), i--, s--);
    let l = new re(a, i, s);
    return e > -1
      ? new _t(r.pos, e, this.$to.pos, this.$to.end(), l, n)
      : l.size || r.pos != this.$to.pos
        ? new Dt(r.pos, o.pos, l)
        : null;
  }
  findFittable() {
    let e = this.unplaced.openStart;
    for (
      let n = this.unplaced.content, r = 0, o = this.unplaced.openEnd;
      r < e;
      r++
    ) {
      let a = n.firstChild;
      if ((n.childCount > 1 && (o = 0), a.type.spec.isolating && o <= r)) {
        e = r;
        break;
      }
      n = a.content;
    }
    for (let n = 1; n <= 2; n++)
      for (let r = n == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let o,
          a = null;
        r
          ? ((a = fC(this.unplaced.content, r - 1).firstChild), (o = a.content))
          : (o = this.unplaced.content);
        let i = o.firstChild;
        for (let s = this.depth; s >= 0; s--) {
          let { type: l, match: u } = this.frontier[s],
            c,
            d = null;
          if (
            n == 1 &&
            (i
              ? u.matchType(i.type) || (d = u.fillBefore(U.from(i), !1))
              : a && l.compatibleContent(a.type))
          )
            return { sliceDepth: r, frontierDepth: s, parent: a, inject: d };
          if (n == 2 && i && (c = u.findWrapping(i.type)))
            return { sliceDepth: r, frontierDepth: s, parent: a, wrap: c };
          if (a && u.matchType(a.type)) break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced;
    return pC(e, -1) <= n
      ? !1
      : (this.unplaced.size > 1 && pC(e, 1) > r && r++,
        (this.unplaced = new re(e, n + 1, r)),
        !0);
  }
  dropNode() {
    let { content: e, openStart: n, openEnd: r } = this.unplaced,
      o = fC(e, n);
    if (o.childCount <= 1 && n > 0) {
      let a = e.size - n <= n + o.size;
      this.unplaced = new re(pu(e, n - 1, 1), n - 1, a ? n - 1 : r);
    } else this.unplaced = new re(pu(e, n, 1), n, r);
  }
  placeNodes({
    sliceDepth: e,
    frontierDepth: n,
    parent: r,
    inject: o,
    wrap: a,
  }) {
    for (; this.depth > n;) this.closeFrontierNode();
    if (a) for (let m = 0; m < a.length; m++) this.openFrontierNode(a[m]);
    let i = this.unplaced,
      s = r ? r.content : i.content,
      l = i.openStart - e,
      u = 0,
      c = [],
      { match: d, type: f } = this.frontier[n];
    if (o) {
      for (let m = 0; m < o.childCount; m++) c.push(o.child(m));
      d = d.matchFragment(o);
    }
    let p = s.size + e - (i.content.size - i.openEnd);
    for (; u < s.childCount;) {
      let m = s.child(u),
        b = d.matchType(m.type);
      if (!b) break;
      (u++,
        (u > 1 || l == 0 || m.content.size) &&
          ((d = b),
          c.push(
            wC(
              m.mark(f.allowedMarks(m.marks)),
              u == 1 ? l : 0,
              u == s.childCount ? p : -1,
            ),
          )));
    }
    let h = u == s.childCount;
    (h || (p = -1),
      (this.placed = hu(this.placed, n, U.from(c))),
      (this.frontier[n].match = d),
      h &&
        p < 0 &&
        r &&
        r.type == this.frontier[this.depth].type &&
        this.frontier.length > 1 &&
        this.closeFrontierNode());
    for (let m = 0, b = c[c.length - 1]; b && m < p; m++)
      (this.frontier.push({
        type: b.type,
        match: b.contentMatchAt(b.childCount),
      }),
        (b = b.lastChild));
    this.unplaced = h
      ? e == 0
        ? re.empty
        : new re(pu(i.content, e - 1, 1), e - 1, p < 0 ? i.openEnd : e - 1)
      : new re(pu(i.content, e, u), e, i.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock) return -1;
    let e = this.frontier[this.depth],
      n;
    if (
      !e.type.isTextblock ||
      !Hy(this.$to, this.$to.depth, e.type, e.match, !1) ||
      (this.$to.depth == this.depth &&
        (n = this.findCloseLevel(this.$to)) &&
        n.depth == this.depth)
    )
      return -1;
    let { depth: r } = this.$to,
      o = this.$to.after(r);
    for (; r > 1 && o == this.$to.end(--r);) ++o;
    return o;
  }
  findCloseLevel(e) {
    e: for (let n = Math.min(this.depth, e.depth); n >= 0; n--) {
      let { match: r, type: o } = this.frontier[n],
        a = n < e.depth && e.end(n + 1) == e.pos + (e.depth - (n + 1)),
        i = Hy(e, n, o, r, a);
      if (i) {
        for (let s = n - 1; s >= 0; s--) {
          let { match: l, type: u } = this.frontier[s],
            c = Hy(e, s, u, l, !0);
          if (!c || c.childCount) continue e;
        }
        return {
          depth: n,
          fit: i,
          move: a ? e.doc.resolve(e.after(n + 1)) : e,
        };
      }
    }
  }
  close(e) {
    let n = this.findCloseLevel(e);
    if (!n) return null;
    for (; this.depth > n.depth;) this.closeFrontierNode();
    (n.fit.childCount && (this.placed = hu(this.placed, n.depth, n.fit)),
      (e = n.move));
    for (let r = n.depth + 1; r <= e.depth; r++) {
      let o = e.node(r),
        a = o.type.contentMatch.fillBefore(o.content, !0, e.index(r));
      this.openFrontierNode(o.type, o.attrs, a);
    }
    return e;
  }
  openFrontierNode(e, n = null, r) {
    let o = this.frontier[this.depth];
    ((o.match = o.match.matchType(e)),
      (this.placed = hu(this.placed, this.depth, U.from(e.create(n, r)))),
      this.frontier.push({ type: e, match: e.contentMatch }));
  }
  closeFrontierNode() {
    let n = this.frontier.pop().match.fillBefore(U.empty, !0);
    n.childCount && (this.placed = hu(this.placed, this.frontier.length, n));
  }
};
function pu(t, e, n) {
  return e == 0
    ? t.cutByIndex(n, t.childCount)
    : t.replaceChild(0, t.firstChild.copy(pu(t.firstChild.content, e - 1, n)));
}
function hu(t, e, n) {
  return e == 0
    ? t.append(n)
    : t.replaceChild(
        t.childCount - 1,
        t.lastChild.copy(hu(t.lastChild.content, e - 1, n)),
      );
}
function fC(t, e) {
  for (let n = 0; n < e; n++) t = t.firstChild.content;
  return t;
}
function wC(t, e, n) {
  if (e <= 0) return t;
  let r = t.content;
  return (
    e > 1 &&
      (r = r.replaceChild(
        0,
        wC(r.firstChild, e - 1, r.childCount == 1 ? n - 1 : 0),
      )),
    e > 0 &&
      ((r = t.type.contentMatch.fillBefore(r).append(r)),
      n <= 0 &&
        (r = r.append(
          t.type.contentMatch.matchFragment(r).fillBefore(U.empty, !0),
        ))),
    t.copy(r)
  );
}
function Hy(t, e, n, r, o) {
  let a = t.node(e),
    i = o ? t.indexAfter(e) : t.index(e);
  if (i == a.childCount && !n.compatibleContent(a.type)) return null;
  let s = r.fillBefore(a.content, !0, i);
  return s && !mP(n, a.content, i) ? s : null;
}
function mP(t, e, n) {
  for (let r = n; r < e.childCount; r++)
    if (!t.allowsMarks(e.child(r).marks)) return !0;
  return !1;
}
function gP(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function pC(t, e) {
  for (let n = 0; ; n++) {
    let r = e < 0 ? t.firstChild : t.lastChild;
    if (!r || r.isAtom) return n;
    t = r.content;
  }
}
function yP(t, e, n, r) {
  if (!r.size) return t.deleteRange(e, n);
  let o = t.doc.resolve(e),
    a = t.doc.resolve(n);
  if (SC(o, a, r)) return t.step(new Dt(e, n, r));
  let i = IC(o, a);
  i[i.length - 1] == 0 && i.pop();
  let s = -(o.depth + 1);
  i.unshift(s);
  for (let f = o.depth, p = o.pos - 1; f > 0; f--, p--) {
    let h = o.node(f).type.spec;
    if (h.defining || h.definingAsContext || h.isolating) break;
    i.indexOf(f) > -1 ? (s = f) : o.before(f) == p && i.splice(1, 0, -f);
  }
  let l = i.indexOf(s),
    u = [],
    c = r.openStart;
  for (let f = r.content, p = 0; ; p++) {
    let h = f.firstChild;
    if ((u.push(h), p == r.openStart)) break;
    f = h.content;
  }
  for (let f = c - 1; f >= 0; f--) {
    let p = u[f],
      h = gP(p.type);
    if (h && !p.sameMarkup(o.node(Math.abs(s) - 1))) c = f;
    else if (h || !p.type.isTextblock) break;
  }
  for (let f = r.openStart; f >= 0; f--) {
    let p = (f + c + 1) % (r.openStart + 1),
      h = u[p];
    if (h)
      for (let m = 0; m < i.length; m++) {
        let b = i[(m + l) % i.length],
          g = !0;
        b < 0 && ((g = !1), (b = -b));
        let v = o.node(b - 1),
          x = o.index(b - 1);
        if (v.canReplaceWith(x, x, h.type, h.marks))
          return t.replace(
            o.before(b),
            g ? a.after(b) : n,
            new re(CC(r.content, 0, r.openStart, p), p, r.openEnd),
          );
      }
  }
  let d = t.steps.length;
  for (
    let f = i.length - 1;
    f >= 0 && (t.replace(e, n, r), !(t.steps.length > d));
    f--
  ) {
    let p = i[f];
    p < 0 || ((e = o.before(p)), (n = a.after(p)));
  }
}
function CC(t, e, n, r, o) {
  if (e < n) {
    let a = t.firstChild;
    t = t.replaceChild(0, a.copy(CC(a.content, e + 1, n, r, a)));
  }
  if (e > r) {
    let a = o.contentMatchAt(0),
      i = a.fillBefore(t).append(t);
    t = i.append(a.matchFragment(i).fillBefore(U.empty, !0));
  }
  return t;
}
function bP(t, e, n, r) {
  if (!r.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let o = hP(t.doc, e, r.type);
    o != null && (e = n = o);
  }
  t.replaceRange(e, n, new re(U.from(r), 0, 0));
}
function vP(t, e, n) {
  let r = t.doc.resolve(e),
    o = t.doc.resolve(n);
  if (
    r.parent.isTextblock &&
    o.parent.isTextblock &&
    r.start() != o.start() &&
    r.parentOffset == 0 &&
    o.parentOffset == 0
  ) {
    let i = r.sharedDepth(n),
      s = !1;
    for (let l = r.depth; l > i; l--) r.node(l).type.spec.isolating && (s = !0);
    for (let l = o.depth; l > i; l--) o.node(l).type.spec.isolating && (s = !0);
    if (!s) {
      for (let l = r.depth; l > 0 && e == r.start(l); l--) e = r.before(l);
      for (let l = o.depth; l > 0 && n == o.start(l); l--) n = o.before(l);
      ((r = t.doc.resolve(e)), (o = t.doc.resolve(n)));
    }
  }
  let a = IC(r, o);
  for (let i = 0; i < a.length; i++) {
    let s = a[i],
      l = i == a.length - 1;
    if ((l && s == 0) || r.node(s).type.contentMatch.validEnd)
      return t.delete(r.start(s), o.end(s));
    if (
      s > 0 &&
      (l || r.node(s - 1).canReplace(r.index(s - 1), o.indexAfter(s - 1)))
    )
      return t.delete(r.before(s), o.after(s));
  }
  for (let i = 1; i <= r.depth && i <= o.depth; i++)
    if (
      e - r.start(i) == r.depth - i &&
      n > r.end(i) &&
      o.end(i) - n != o.depth - i &&
      r.start(i - 1) == o.start(i - 1) &&
      r.node(i - 1).canReplace(r.index(i - 1), o.index(i - 1))
    )
      return t.delete(r.before(i), n);
  t.delete(e, n);
}
function IC(t, e) {
  let n = [],
    r = Math.min(t.depth, e.depth);
  for (let o = r; o >= 0; o--) {
    let a = t.start(o);
    if (
      a < t.pos - (t.depth - o) ||
      e.end(o) > e.pos + (e.depth - o) ||
      t.node(o).type.spec.isolating ||
      e.node(o).type.spec.isolating
    )
      break;
    (a == e.start(o) ||
      (o == t.depth &&
        o == e.depth &&
        t.parent.inlineContent &&
        e.parent.inlineContent &&
        o &&
        e.start(o - 1) == a - 1)) &&
      n.push(o);
  }
  return n;
}
var lp = class t extends Lt {
  constructor(e, n, r) {
    (super(), (this.pos = e), (this.attr = n), (this.value = r));
  }
  apply(e) {
    let n = e.nodeAt(this.pos);
    if (!n) return Kt.fail("No node at attribute step's position");
    let r = Object.create(null);
    for (let a in n.attrs) r[a] = n.attrs[a];
    r[this.attr] = this.value;
    let o = n.type.create(r, null, n.marks);
    return Kt.fromReplace(
      e,
      this.pos,
      this.pos + 1,
      new re(U.from(o), 0, n.isLeaf ? 0 : 1),
    );
  }
  getMap() {
    return Eo.empty;
  }
  invert(e) {
    return new t(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let n = e.mapResult(this.pos, 1);
    return n.deletedAfter ? null : new t(n.pos, this.attr, this.value);
  }
  toJSON() {
    return {
      stepType: "attr",
      pos: this.pos,
      attr: this.attr,
      value: this.value,
    };
  }
  static fromJSON(e, n) {
    if (typeof n.pos != "number" || typeof n.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new t(n.pos, n.attr, n.value);
  }
};
Lt.jsonID("attr", lp);
var cp = class t extends Lt {
  constructor(e, n) {
    (super(), (this.attr = e), (this.value = n));
  }
  apply(e) {
    let n = Object.create(null);
    for (let o in e.attrs) n[o] = e.attrs[o];
    n[this.attr] = this.value;
    let r = e.type.create(n, e.content, e.marks);
    return Kt.ok(r);
  }
  getMap() {
    return Eo.empty;
  }
  invert(e) {
    return new t(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, n) {
    if (typeof n.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new t(n.attr, n.value);
  }
};
Lt.jsonID("docAttr", cp);
var js = class extends Error {};
js = function t(e) {
  let n = Error.call(this, e);
  return ((n.__proto__ = t.prototype), n);
};
js.prototype = Object.create(Error.prototype);
js.prototype.constructor = js;
js.prototype.name = "TransformError";
var ki = class {
  constructor(e) {
    ((this.doc = e),
      (this.steps = []),
      (this.docs = []),
      (this.mapping = new gu()));
  }
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  step(e) {
    let n = this.maybeStep(e);
    if (n.failed) throw new js(n.failed);
    return this;
  }
  maybeStep(e) {
    let n = e.apply(this.doc);
    return (n.failed || this.addStep(e, n.doc), n);
  }
  get docChanged() {
    return this.steps.length > 0;
  }
  changedRange() {
    let e = 1e9,
      n = -1e9;
    for (let r = 0; r < this.mapping.maps.length; r++) {
      let o = this.mapping.maps[r];
      (r && ((e = o.map(e, 1)), (n = o.map(n, -1))),
        o.forEach((a, i, s, l) => {
          ((e = Math.min(e, s)), (n = Math.max(n, l)));
        }));
    }
    return e == 1e9 ? null : { from: e, to: n };
  }
  addStep(e, n) {
    (this.docs.push(this.doc),
      this.steps.push(e),
      this.mapping.appendMap(e.getMap()),
      (this.doc = n));
  }
  replace(e, n = e, r = re.empty) {
    let o = xu(this.doc, e, n, r);
    return (o && this.step(o), this);
  }
  replaceWith(e, n, r) {
    return this.replace(e, n, new re(U.from(r), 0, 0));
  }
  delete(e, n) {
    return this.replace(e, n, re.empty);
  }
  insert(e, n) {
    return this.replaceWith(e, e, n);
  }
  replaceRange(e, n, r) {
    return (yP(this, e, n, r), this);
  }
  replaceRangeWith(e, n, r) {
    return (bP(this, e, n, r), this);
  }
  deleteRange(e, n) {
    return (vP(this, e, n), this);
  }
  lift(e, n) {
    return (oP(this, e, n), this);
  }
  join(e, n = 1) {
    return (pP(this, e, n), this);
  }
  wrap(e, n) {
    return (sP(this, e, n), this);
  }
  setBlockType(e, n = e, r, o = null) {
    return (lP(this, e, n, r, o), this);
  }
  setNodeMarkup(e, n, r = null, o) {
    return (uP(this, e, n, r, o), this);
  }
  setNodeAttribute(e, n, r) {
    return (this.step(new lp(e, n, r)), this);
  }
  setDocAttribute(e, n) {
    return (this.step(new cp(e, n)), this);
  }
  addNodeMark(e, n) {
    return (this.step(new vu(e, n)), this);
  }
  removeNodeMark(e, n) {
    let r = this.doc.nodeAt(e);
    if (!r) throw new RangeError("No node at position " + e);
    if (n instanceof De) n.isInSet(r.marks) && this.step(new Vs(e, n));
    else {
      let o = r.marks,
        a,
        i = [];
      for (; (a = n.isInSet(o));)
        (i.push(new Vs(e, a)), (o = a.removeFromSet(o)));
      for (let s = i.length - 1; s >= 0; s--) this.step(i[s]);
    }
    return this;
  }
  split(e, n = 1, r) {
    return (dP(this, e, n, r), this);
  }
  addMark(e, n, r) {
    return (tP(this, e, n, r), this);
  }
  removeMark(e, n, r) {
    return (nP(this, e, n, r), this);
  }
  clearIncompatible(e, n, r) {
    return (Vy(this, e, n, r), this);
  }
};
var jy = Object.create(null),
  ke = class {
    constructor(e, n, r) {
      ((this.$anchor = e),
        (this.$head = n),
        (this.ranges = r || [new fp(e.min(n), e.max(n))]));
    }
    get anchor() {
      return this.$anchor.pos;
    }
    get head() {
      return this.$head.pos;
    }
    get from() {
      return this.$from.pos;
    }
    get to() {
      return this.$to.pos;
    }
    get $from() {
      return this.ranges[0].$from;
    }
    get $to() {
      return this.ranges[0].$to;
    }
    get empty() {
      let e = this.ranges;
      for (let n = 0; n < e.length; n++)
        if (e[n].$from.pos != e[n].$to.pos) return !1;
      return !0;
    }
    content() {
      return this.$from.doc.slice(this.from, this.to, !0);
    }
    replace(e, n = re.empty) {
      let r = n.content.lastChild,
        o = null;
      for (let s = 0; s < n.openEnd; s++) ((o = r), (r = r.lastChild));
      let a = e.steps.length,
        i = this.ranges;
      for (let s = 0; s < i.length; s++) {
        let { $from: l, $to: u } = i[s],
          c = e.mapping.slice(a);
        (e.replaceRange(c.map(l.pos), c.map(u.pos), s ? re.empty : n),
          s == 0 && TC(e, a, (r ? r.isInline : o && o.isTextblock) ? -1 : 1));
      }
    }
    replaceWith(e, n) {
      let r = e.steps.length,
        o = this.ranges;
      for (let a = 0; a < o.length; a++) {
        let { $from: i, $to: s } = o[a],
          l = e.mapping.slice(r),
          u = l.map(i.pos),
          c = l.map(s.pos);
        a
          ? e.deleteRange(u, c)
          : (e.replaceRangeWith(u, c, n), TC(e, r, n.isInline ? -1 : 1));
      }
    }
    static findFrom(e, n, r = !1) {
      let o = e.parent.inlineContent
        ? new ue(e)
        : Xs(e.node(0), e.parent, e.pos, e.index(), n, r);
      if (o) return o;
      for (let a = e.depth - 1; a >= 0; a--) {
        let i =
          n < 0
            ? Xs(e.node(0), e.node(a), e.before(a + 1), e.index(a), n, r)
            : Xs(e.node(0), e.node(a), e.after(a + 1), e.index(a) + 1, n, r);
        if (i) return i;
      }
      return null;
    }
    static near(e, n = 1) {
      return this.findFrom(e, n) || this.findFrom(e, -n) || new En(e.node(0));
    }
    static atStart(e) {
      return Xs(e, e, 0, 0, 1) || new En(e);
    }
    static atEnd(e) {
      return Xs(e, e, e.content.size, e.childCount, -1) || new En(e);
    }
    static fromJSON(e, n) {
      if (!n || !n.type)
        throw new RangeError("Invalid input for Selection.fromJSON");
      let r = jy[n.type];
      if (!r) throw new RangeError(`No selection type ${n.type} defined`);
      return r.fromJSON(e, n);
    }
    static jsonID(e, n) {
      if (e in jy)
        throw new RangeError("Duplicate use of selection JSON ID " + e);
      return ((jy[e] = n), (n.prototype.jsonID = e), n);
    }
    getBookmark() {
      return ue.between(this.$anchor, this.$head).getBookmark();
    }
  };
ke.prototype.visible = !0;
var fp = class {
    constructor(e, n) {
      ((this.$from = e), (this.$to = n));
    }
  },
  EC = !1;
function LC(t) {
  !EC &&
    !t.parent.inlineContent &&
    ((EC = !0),
    console.warn(
      "TextSelection endpoint not pointing into a node with inline content (" +
        t.parent.type.name +
        ")",
    ));
}
var ue = class t extends ke {
  constructor(e, n = e) {
    (LC(e), LC(n), super(e, n));
  }
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, n) {
    let r = e.resolve(n.map(this.head));
    if (!r.parent.inlineContent) return ke.near(r);
    let o = e.resolve(n.map(this.anchor));
    return new t(o.parent.inlineContent ? o : r, r);
  }
  replace(e, n = re.empty) {
    if ((super.replace(e, n), n == re.empty)) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof t && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new pp(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  static fromJSON(e, n) {
    if (typeof n.anchor != "number" || typeof n.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new t(e.resolve(n.anchor), e.resolve(n.head));
  }
  static create(e, n, r = n) {
    let o = e.resolve(n);
    return new this(o, r == n ? o : e.resolve(r));
  }
  static between(e, n, r) {
    let o = e.pos - n.pos;
    if (((!r || o) && (r = o >= 0 ? 1 : -1), !n.parent.inlineContent)) {
      let a = ke.findFrom(n, r, !0) || ke.findFrom(n, -r, !0);
      if (a) n = a.$head;
      else return ke.near(n, r);
    }
    return (
      e.parent.inlineContent ||
        (o == 0
          ? (e = n)
          : ((e = (ke.findFrom(e, -r, !0) || ke.findFrom(e, r, !0)).$anchor),
            e.pos < n.pos != o < 0 && (e = n))),
      new t(e, n)
    );
  }
};
ke.jsonID("text", ue);
var pp = class t {
    constructor(e, n) {
      ((this.anchor = e), (this.head = n));
    }
    map(e) {
      return new t(e.map(this.anchor), e.map(this.head));
    }
    resolve(e) {
      return ue.between(e.resolve(this.anchor), e.resolve(this.head));
    }
  },
  pe = class t extends ke {
    constructor(e) {
      let n = e.nodeAfter,
        r = e.node(0).resolve(e.pos + n.nodeSize);
      (super(e, r), (this.node = n));
    }
    map(e, n) {
      let { deleted: r, pos: o } = n.mapResult(this.anchor),
        a = e.resolve(o);
      return r ? ke.near(a) : new t(a);
    }
    content() {
      return new re(U.from(this.node), 0, 0);
    }
    eq(e) {
      return e instanceof t && e.anchor == this.anchor;
    }
    toJSON() {
      return { type: "node", anchor: this.anchor };
    }
    getBookmark() {
      return new Gy(this.anchor);
    }
    static fromJSON(e, n) {
      if (typeof n.anchor != "number")
        throw new RangeError("Invalid input for NodeSelection.fromJSON");
      return new t(e.resolve(n.anchor));
    }
    static create(e, n) {
      return new t(e.resolve(n));
    }
    static isSelectable(e) {
      return !e.isText && e.type.spec.selectable !== !1;
    }
  };
pe.prototype.visible = !1;
ke.jsonID("node", pe);
var Gy = class t {
    constructor(e) {
      this.anchor = e;
    }
    map(e) {
      let { deleted: n, pos: r } = e.mapResult(this.anchor);
      return n ? new pp(r, r) : new t(r);
    }
    resolve(e) {
      let n = e.resolve(this.anchor),
        r = n.nodeAfter;
      return r && pe.isSelectable(r) ? new pe(n) : ke.near(n);
    }
  },
  En = class t extends ke {
    constructor(e) {
      super(e.resolve(0), e.resolve(e.content.size));
    }
    replace(e, n = re.empty) {
      if (n == re.empty) {
        e.delete(0, e.doc.content.size);
        let r = ke.atStart(e.doc);
        r.eq(e.selection) || e.setSelection(r);
      } else super.replace(e, n);
    }
    toJSON() {
      return { type: "all" };
    }
    static fromJSON(e) {
      return new t(e);
    }
    map(e) {
      return new t(e);
    }
    eq(e) {
      return e instanceof t;
    }
    getBookmark() {
      return xP;
    }
  };
ke.jsonID("all", En);
var xP = {
  map() {
    return this;
  },
  resolve(t) {
    return new En(t);
  },
};
function Xs(t, e, n, r, o, a = !1) {
  if (e.inlineContent) return ue.create(t, n);
  for (let i = r - (o > 0 ? 0 : 1); o > 0 ? i < e.childCount : i >= 0; i += o) {
    let s = e.child(i);
    if (s.isAtom) {
      if (!a && pe.isSelectable(s))
        return pe.create(t, n - (o < 0 ? s.nodeSize : 0));
    } else {
      let l = Xs(t, s, n + o, o < 0 ? s.childCount : 0, o, a);
      if (l) return l;
    }
    n += s.nodeSize * o;
  }
  return null;
}
function TC(t, e, n) {
  let r = t.steps.length - 1;
  if (r < e) return;
  let o = t.steps[r];
  if (!(o instanceof Dt || o instanceof _t)) return;
  let a = t.mapping.maps[r],
    i;
  (a.forEach((s, l, u, c) => {
    i == null && (i = c);
  }),
    t.setSelection(ke.near(t.doc.resolve(i), n)));
}
var AC = 1,
  dp = 2,
  MC = 4,
  Xy = class extends ki {
    constructor(e) {
      (super(e.doc),
        (this.curSelectionFor = 0),
        (this.updated = 0),
        (this.meta = Object.create(null)),
        (this.time = Date.now()),
        (this.curSelection = e.selection),
        (this.storedMarks = e.storedMarks));
    }
    get selection() {
      return (
        this.curSelectionFor < this.steps.length &&
          ((this.curSelection = this.curSelection.map(
            this.doc,
            this.mapping.slice(this.curSelectionFor),
          )),
          (this.curSelectionFor = this.steps.length)),
        this.curSelection
      );
    }
    setSelection(e) {
      if (e.$from.doc != this.doc)
        throw new RangeError(
          "Selection passed to setSelection must point at the current document",
        );
      return (
        (this.curSelection = e),
        (this.curSelectionFor = this.steps.length),
        (this.updated = (this.updated | AC) & ~dp),
        (this.storedMarks = null),
        this
      );
    }
    get selectionSet() {
      return (this.updated & AC) > 0;
    }
    setStoredMarks(e) {
      return ((this.storedMarks = e), (this.updated |= dp), this);
    }
    ensureMarks(e) {
      return (
        De.sameSet(this.storedMarks || this.selection.$from.marks(), e) ||
          this.setStoredMarks(e),
        this
      );
    }
    addStoredMark(e) {
      return this.ensureMarks(
        e.addToSet(this.storedMarks || this.selection.$head.marks()),
      );
    }
    removeStoredMark(e) {
      return this.ensureMarks(
        e.removeFromSet(this.storedMarks || this.selection.$head.marks()),
      );
    }
    get storedMarksSet() {
      return (this.updated & dp) > 0;
    }
    addStep(e, n) {
      (super.addStep(e, n),
        (this.updated = this.updated & ~dp),
        (this.storedMarks = null));
    }
    setTime(e) {
      return ((this.time = e), this);
    }
    replaceSelection(e) {
      return (this.selection.replace(this, e), this);
    }
    replaceSelectionWith(e, n = !0) {
      let r = this.selection;
      return (
        n &&
          (e = e.mark(
            this.storedMarks ||
              (r.empty
                ? r.$from.marks()
                : r.$from.marksAcross(r.$to) || De.none),
          )),
        r.replaceWith(this, e),
        this
      );
    }
    deleteSelection() {
      return (this.selection.replace(this), this);
    }
    insertText(e, n, r) {
      let o = this.doc.type.schema;
      if (n == null)
        return e
          ? this.replaceSelectionWith(o.text(e), !0)
          : this.deleteSelection();
      {
        if ((r == null && (r = n), !e)) return this.deleteRange(n, r);
        let a = this.storedMarks;
        if (!a) {
          let i = this.doc.resolve(n);
          a = r == n ? i.marks() : i.marksAcross(this.doc.resolve(r));
        }
        return (
          this.replaceRangeWith(n, r, o.text(e, a)),
          !this.selection.empty &&
            this.selection.to == n + e.length &&
            this.setSelection(ke.near(this.selection.$to)),
          this
        );
      }
    }
    setMeta(e, n) {
      return ((this.meta[typeof e == "string" ? e : e.key] = n), this);
    }
    getMeta(e) {
      return this.meta[typeof e == "string" ? e : e.key];
    }
    get isGeneric() {
      for (let e in this.meta) return !1;
      return !0;
    }
    scrollIntoView() {
      return ((this.updated |= MC), this);
    }
    get scrolledIntoView() {
      return (this.updated & MC) > 0;
    }
  };
function NC(t, e) {
  return !e || !t ? t : t.bind(e);
}
var Si = class {
    constructor(e, n, r) {
      ((this.name = e),
        (this.init = NC(n.init, r)),
        (this.apply = NC(n.apply, r)));
    }
  },
  kP = [
    new Si("doc", {
      init(t) {
        return t.doc || t.schema.topNodeType.createAndFill();
      },
      apply(t) {
        return t.doc;
      },
    }),
    new Si("selection", {
      init(t, e) {
        return t.selection || ke.atStart(e.doc);
      },
      apply(t) {
        return t.selection;
      },
    }),
    new Si("storedMarks", {
      init(t) {
        return t.storedMarks || null;
      },
      apply(t, e, n, r) {
        return r.selection.$cursor ? t.storedMarks : null;
      },
    }),
    new Si("scrollToSelection", {
      init() {
        return 0;
      },
      apply(t, e) {
        return t.scrolledIntoView ? e + 1 : e;
      },
    }),
  ],
  ku = class {
    constructor(e, n) {
      ((this.schema = e),
        (this.plugins = []),
        (this.pluginsByKey = Object.create(null)),
        (this.fields = kP.slice()),
        n &&
          n.forEach((r) => {
            if (this.pluginsByKey[r.key])
              throw new RangeError(
                "Adding different instances of a keyed plugin (" + r.key + ")",
              );
            (this.plugins.push(r),
              (this.pluginsByKey[r.key] = r),
              r.spec.state && this.fields.push(new Si(r.key, r.spec.state, r)));
          }));
    }
  },
  wi = class t {
    constructor(e) {
      this.config = e;
    }
    get schema() {
      return this.config.schema;
    }
    get plugins() {
      return this.config.plugins;
    }
    apply(e) {
      return this.applyTransaction(e).state;
    }
    filterTransaction(e, n = -1) {
      for (let r = 0; r < this.config.plugins.length; r++)
        if (r != n) {
          let o = this.config.plugins[r];
          if (
            o.spec.filterTransaction &&
            !o.spec.filterTransaction.call(o, e, this)
          )
            return !1;
        }
      return !0;
    }
    applyTransaction(e) {
      if (!this.filterTransaction(e)) return { state: this, transactions: [] };
      let n = [e],
        r = this.applyInner(e),
        o = null;
      for (;;) {
        let a = !1;
        for (let i = 0; i < this.config.plugins.length; i++) {
          let s = this.config.plugins[i];
          if (s.spec.appendTransaction) {
            let l = o ? o[i].n : 0,
              u = o ? o[i].state : this,
              c =
                l < n.length &&
                s.spec.appendTransaction.call(s, l ? n.slice(l) : n, u, r);
            if (c && r.filterTransaction(c, i)) {
              if ((c.setMeta("appendedTransaction", e), !o)) {
                o = [];
                for (let d = 0; d < this.config.plugins.length; d++)
                  o.push(
                    d < i ? { state: r, n: n.length } : { state: this, n: 0 },
                  );
              }
              (n.push(c), (r = r.applyInner(c)), (a = !0));
            }
            o && (o[i] = { state: r, n: n.length });
          }
        }
        if (!a) return { state: r, transactions: n };
      }
    }
    applyInner(e) {
      if (!e.before.eq(this.doc))
        throw new RangeError("Applying a mismatched transaction");
      let n = new t(this.config),
        r = this.config.fields;
      for (let o = 0; o < r.length; o++) {
        let a = r[o];
        n[a.name] = a.apply(e, this[a.name], this, n);
      }
      return n;
    }
    get tr() {
      return new Xy(this);
    }
    static create(e) {
      let n = new ku(e.doc ? e.doc.type.schema : e.schema, e.plugins),
        r = new t(n);
      for (let o = 0; o < n.fields.length; o++)
        r[n.fields[o].name] = n.fields[o].init(e, r);
      return r;
    }
    reconfigure(e) {
      let n = new ku(this.schema, e.plugins),
        r = n.fields,
        o = new t(n);
      for (let a = 0; a < r.length; a++) {
        let i = r[a].name;
        o[i] = this.hasOwnProperty(i) ? this[i] : r[a].init(e, o);
      }
      return o;
    }
    toJSON(e) {
      let n = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
      if (
        (this.storedMarks &&
          (n.storedMarks = this.storedMarks.map((r) => r.toJSON())),
        e && typeof e == "object")
      )
        for (let r in e) {
          if (r == "doc" || r == "selection")
            throw new RangeError(
              "The JSON fields `doc` and `selection` are reserved",
            );
          let o = e[r],
            a = o.spec.state;
          a && a.toJSON && (n[r] = a.toJSON.call(o, this[o.key]));
        }
      return n;
    }
    static fromJSON(e, n, r) {
      if (!n) throw new RangeError("Invalid input for EditorState.fromJSON");
      if (!e.schema)
        throw new RangeError("Required config field 'schema' missing");
      let o = new ku(e.schema, e.plugins),
        a = new t(o);
      return (
        o.fields.forEach((i) => {
          if (i.name == "doc") a.doc = _r.fromJSON(e.schema, n.doc);
          else if (i.name == "selection")
            a.selection = ke.fromJSON(a.doc, n.selection);
          else if (i.name == "storedMarks")
            n.storedMarks &&
              (a.storedMarks = n.storedMarks.map(e.schema.markFromJSON));
          else {
            if (r)
              for (let s in r) {
                let l = r[s],
                  u = l.spec.state;
                if (
                  l.key == i.name &&
                  u &&
                  u.fromJSON &&
                  Object.prototype.hasOwnProperty.call(n, s)
                ) {
                  a[i.name] = u.fromJSON.call(l, e, n[s], a);
                  return;
                }
              }
            a[i.name] = i.init(e, a);
          }
        }),
        a
      );
    }
  };
function RC(t, e, n) {
  for (let r in t) {
    let o = t[r];
    (o instanceof Function
      ? (o = o.bind(e))
      : r == "handleDOMEvents" && (o = RC(o, e, {})),
      (n[r] = o));
  }
  return n;
}
var Ae = class {
    constructor(e) {
      ((this.spec = e),
        (this.props = {}),
        e.props && RC(e.props, this, this.props),
        (this.key = e.key ? e.key.key : OC("plugin")));
    }
    getState(e) {
      return e[this.key];
    }
  },
  Ky = Object.create(null);
function OC(t) {
  return t in Ky ? t + "$" + ++Ky[t] : ((Ky[t] = 0), t + "$");
}
var We = class {
  constructor(e = "key") {
    this.key = OC(e);
  }
  get(e) {
    return e.config.pluginsByKey[this.key];
  }
  getState(e) {
    return e[this.key];
  }
};
var DC = (t, e) =>
  t.selection.empty
    ? !1
    : (e && e(t.tr.deleteSelection().scrollIntoView()), !0);
function _C(t, e) {
  let { $cursor: n } = t.selection;
  return !n || (e ? !e.endOfTextblock("backward", t) : n.parentOffset > 0)
    ? null
    : n;
}
var Qy = (t, e, n) => {
    let r = _C(t, n);
    if (!r) return !1;
    let o = Zy(r);
    if (!o) {
      let i = r.blockRange(),
        s = i && Lo(i);
      return s == null ? !1 : (e && e(t.tr.lift(i, s).scrollIntoView()), !0);
    }
    let a = o.nodeBefore;
    if (qC(t, o, e, -1)) return !0;
    if (r.parent.content.size == 0 && (Js(a, "end") || pe.isSelectable(a)))
      for (let i = r.depth; ; i--) {
        let s = xu(t.doc, r.before(i), r.after(i), re.empty);
        if (s && s.slice.size < s.to - s.from) {
          if (e) {
            let l = t.tr.step(s);
            (l.setSelection(
              Js(a, "end")
                ? ke.findFrom(l.doc.resolve(l.mapping.map(o.pos, -1)), -1)
                : pe.create(l.doc, o.pos - a.nodeSize),
            ),
              e(l.scrollIntoView()));
          }
          return !0;
        }
        if (i == 1 || r.node(i - 1).childCount > 1) break;
      }
    return a.isAtom && o.depth == r.depth - 1
      ? (e && e(t.tr.delete(o.pos - a.nodeSize, o.pos).scrollIntoView()), !0)
      : !1;
  },
  hp = (t, e, n) => {
    let r = _C(t, n);
    if (!r) return !1;
    let o = Zy(r);
    return o ? BC(t, o, e) : !1;
  },
  mp = (t, e, n) => {
    let r = FC(t, n);
    if (!r) return !1;
    let o = nb(r);
    return o ? BC(t, o, e) : !1;
  };
function BC(t, e, n) {
  let r = e.nodeBefore,
    o = r,
    a = e.pos - 1;
  for (; !o.isTextblock; a--) {
    if (o.type.spec.isolating) return !1;
    let c = o.lastChild;
    if (!c) return !1;
    o = c;
  }
  let i = e.nodeAfter,
    s = i,
    l = e.pos + 1;
  for (; !s.isTextblock; l++) {
    if (s.type.spec.isolating) return !1;
    let c = s.firstChild;
    if (!c) return !1;
    s = c;
  }
  let u = xu(t.doc, a, l, re.empty);
  if (!u || u.from != a || (u instanceof Dt && u.slice.size >= l - a))
    return !1;
  if (n) {
    let c = t.tr.step(u);
    (c.setSelection(ue.create(c.doc, a)), n(c.scrollIntoView()));
  }
  return !0;
}
function Js(t, e, n = !1) {
  for (let r = t; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock) return !0;
    if (n && r.childCount != 1) return !1;
  }
  return !1;
}
var Yy = (t, e, n) => {
  let { $head: r, empty: o } = t.selection,
    a = r;
  if (!o) return !1;
  if (r.parent.isTextblock) {
    if (n ? !n.endOfTextblock("backward", t) : r.parentOffset > 0) return !1;
    a = Zy(r);
  }
  let i = a && a.nodeBefore;
  return !i || !pe.isSelectable(i)
    ? !1
    : (e &&
        e(
          t.tr
            .setSelection(pe.create(t.doc, a.pos - i.nodeSize))
            .scrollIntoView(),
        ),
      !0);
};
function Zy(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      if (t.index(e) > 0) return t.doc.resolve(t.before(e + 1));
      if (t.node(e).type.spec.isolating) break;
    }
  return null;
}
function FC(t, e) {
  let { $cursor: n } = t.selection;
  return !n ||
    (e
      ? !e.endOfTextblock("forward", t)
      : n.parentOffset < n.parent.content.size)
    ? null
    : n;
}
var eb = (t, e, n) => {
    let r = FC(t, n);
    if (!r) return !1;
    let o = nb(r);
    if (!o) return !1;
    let a = o.nodeAfter;
    if (qC(t, o, e, 1)) return !0;
    if (r.parent.content.size == 0 && (Js(a, "start") || pe.isSelectable(a))) {
      let i = xu(t.doc, r.before(), r.after(), re.empty);
      if (i && i.slice.size < i.to - i.from) {
        if (e) {
          let s = t.tr.step(i);
          (s.setSelection(
            Js(a, "start")
              ? ke.findFrom(s.doc.resolve(s.mapping.map(o.pos)), 1)
              : pe.create(s.doc, s.mapping.map(o.pos)),
          ),
            e(s.scrollIntoView()));
        }
        return !0;
      }
    }
    return a.isAtom && o.depth == r.depth - 1
      ? (e && e(t.tr.delete(o.pos, o.pos + a.nodeSize).scrollIntoView()), !0)
      : !1;
  },
  tb = (t, e, n) => {
    let { $head: r, empty: o } = t.selection,
      a = r;
    if (!o) return !1;
    if (r.parent.isTextblock) {
      if (
        n
          ? !n.endOfTextblock("forward", t)
          : r.parentOffset < r.parent.content.size
      )
        return !1;
      a = nb(r);
    }
    let i = a && a.nodeAfter;
    return !i || !pe.isSelectable(i)
      ? !1
      : (e && e(t.tr.setSelection(pe.create(t.doc, a.pos)).scrollIntoView()),
        !0);
  };
function nb(t) {
  if (!t.parent.type.spec.isolating)
    for (let e = t.depth - 1; e >= 0; e--) {
      let n = t.node(e);
      if (t.index(e) + 1 < n.childCount) return t.doc.resolve(t.after(e + 1));
      if (n.type.spec.isolating) break;
    }
  return null;
}
var zC = (t, e) => {
    let n = t.selection,
      r = n instanceof pe,
      o;
    if (r) {
      if (n.node.isTextblock || !Br(t.doc, n.from)) return !1;
      o = n.from;
    } else if (((o = Gs(t.doc, n.from, -1)), o == null)) return !1;
    if (e) {
      let a = t.tr.join(o);
      (r &&
        a.setSelection(
          pe.create(a.doc, o - t.doc.resolve(o).nodeBefore.nodeSize),
        ),
        e(a.scrollIntoView()));
    }
    return !0;
  },
  UC = (t, e) => {
    let n = t.selection,
      r;
    if (n instanceof pe) {
      if (n.node.isTextblock || !Br(t.doc, n.to)) return !1;
      r = n.to;
    } else if (((r = Gs(t.doc, n.to, 1)), r == null)) return !1;
    return (e && e(t.tr.join(r).scrollIntoView()), !0);
  },
  HC = (t, e) => {
    let { $from: n, $to: r } = t.selection,
      o = n.blockRange(r),
      a = o && Lo(o);
    return a == null ? !1 : (e && e(t.tr.lift(o, a).scrollIntoView()), !0);
  },
  rb = (t, e) => {
    let { $head: n, $anchor: r } = t.selection;
    return !n.parent.type.spec.code || !n.sameParent(r)
      ? !1
      : (e &&
          e(
            t.tr
              .insertText(
                `
`,
              )
              .scrollIntoView(),
          ),
        !0);
  };
function ob(t) {
  for (let e = 0; e < t.edgeCount; e++) {
    let { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
var ab = (t, e) => {
    let { $head: n, $anchor: r } = t.selection;
    if (!n.parent.type.spec.code || !n.sameParent(r)) return !1;
    let o = n.node(-1),
      a = n.indexAfter(-1),
      i = ob(o.contentMatchAt(a));
    if (!i || !o.canReplaceWith(a, a, i)) return !1;
    if (e) {
      let s = n.after(),
        l = t.tr.replaceWith(s, s, i.createAndFill());
      (l.setSelection(ke.near(l.doc.resolve(s), 1)), e(l.scrollIntoView()));
    }
    return !0;
  },
  ib = (t, e) => {
    let n = t.selection,
      { $from: r, $to: o } = n;
    if (n instanceof En || r.parent.inlineContent || o.parent.inlineContent)
      return !1;
    let a = ob(o.parent.contentMatchAt(o.indexAfter()));
    if (!a || !a.isTextblock) return !1;
    if (e) {
      let i = (!r.parentOffset && o.index() < o.parent.childCount ? r : o).pos,
        s = t.tr.insert(i, a.createAndFill());
      (s.setSelection(ue.create(s.doc, i + 1)), e(s.scrollIntoView()));
    }
    return !0;
  },
  sb = (t, e) => {
    let { $cursor: n } = t.selection;
    if (!n || n.parent.content.size) return !1;
    if (n.depth > 1 && n.after() != n.end(-1)) {
      let a = n.before();
      if (gr(t.doc, a)) return (e && e(t.tr.split(a).scrollIntoView()), !0);
    }
    let r = n.blockRange(),
      o = r && Lo(r);
    return o == null ? !1 : (e && e(t.tr.lift(r, o).scrollIntoView()), !0);
  };
function SP(t) {
  return (e, n) => {
    if (e.selection instanceof pe && e.selection.node.isBlock) {
      let { $from: p } = e.selection;
      return !p.parentOffset || !gr(e.doc, p.pos)
        ? !1
        : (n && n(e.tr.split(p.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth) return !1;
    let r = e.tr;
    !e.selection.empty &&
      (e.selection instanceof ue || e.selection instanceof En) &&
      r.deleteSelection();
    let { $from: o } = r.selection,
      a = r.steps.length,
      i = [],
      s,
      l,
      u = !1,
      c = !1;
    for (let p = o.depth; ; p--)
      if (o.node(p).isBlock) {
        ((u = o.end(p) == o.pos + (o.depth - p)),
          (c = o.start(p) == o.pos - (o.depth - p)),
          (l = ob(o.node(p - 1).contentMatchAt(o.indexAfter(p - 1)))));
        let m = t && t(o.parent, u, o);
        (i.unshift(m || (u && l ? { type: l } : null)), (s = p));
        break;
      } else {
        if (p == 1) return !1;
        i.unshift(null);
      }
    let d = o.pos,
      f = gr(r.doc, d, i.length, i);
    if (
      (f || ((i[0] = l ? { type: l } : null), (f = gr(r.doc, d, i.length, i))),
      !f)
    )
      return !1;
    if ((r.split(d, i.length, i), !u && c && o.node(s).type != l)) {
      let p = r.mapping.slice(a),
        h = p.map(o.before(s)),
        m = r.doc.resolve(h);
      l &&
        o.node(s - 1).canReplaceWith(m.index(), m.index() + 1, l) &&
        r.setNodeMarkup(p.map(o.before(s)), l);
    }
    return (n && n(r.scrollIntoView()), !0);
  };
}
var wP = SP();
var $C = (t, e) => {
    let { $from: n, to: r } = t.selection,
      o,
      a = n.sharedDepth(r);
    return a == 0
      ? !1
      : ((o = n.before(a)), e && e(t.tr.setSelection(pe.create(t.doc, o))), !0);
  },
  CP = (t, e) => (e && e(t.tr.setSelection(new En(t.doc))), !0);
function IP(t, e, n) {
  let r = e.nodeBefore,
    o = e.nodeAfter,
    a = e.index();
  return !r || !o || !r.type.compatibleContent(o.type)
    ? !1
    : !r.content.size && e.parent.canReplace(a - 1, a)
      ? (n && n(t.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0)
      : !e.parent.canReplace(a, a + 1) || !(o.isTextblock || Br(t.doc, e.pos))
        ? !1
        : (n && n(t.tr.join(e.pos).scrollIntoView()), !0);
}
function qC(t, e, n, r) {
  let o = e.nodeBefore,
    a = e.nodeAfter,
    i,
    s,
    l = o.type.spec.isolating || a.type.spec.isolating;
  if (!l && IP(t, e, n)) return !0;
  let u = !l && e.parent.canReplace(e.index(), e.index() + 1);
  if (
    u &&
    (i = (s = o.contentMatchAt(o.childCount)).findWrapping(a.type)) &&
    s.matchType(i[0] || a.type).validEnd
  ) {
    if (n) {
      let p = e.pos + a.nodeSize,
        h = U.empty;
      for (let g = i.length - 1; g >= 0; g--) h = U.from(i[g].create(null, h));
      h = U.from(o.copy(h));
      let m = t.tr.step(
          new _t(e.pos - 1, p, e.pos, p, new re(h, 1, 0), i.length, !0),
        ),
        b = m.doc.resolve(p + 2 * i.length);
      (b.nodeAfter &&
        b.nodeAfter.type == o.type &&
        Br(m.doc, b.pos) &&
        m.join(b.pos),
        n(m.scrollIntoView()));
    }
    return !0;
  }
  let c = a.type.spec.isolating || (r > 0 && l) ? null : ke.findFrom(e, 1),
    d = c && c.$from.blockRange(c.$to),
    f = d && Lo(d);
  if (f != null && f >= e.depth)
    return (n && n(t.tr.lift(d, f).scrollIntoView()), !0);
  if (u && Js(a, "start", !0) && Js(o, "end")) {
    let p = o,
      h = [];
    for (; h.push(p), !p.isTextblock;) p = p.lastChild;
    let m = a,
      b = 1;
    for (; !m.isTextblock; m = m.firstChild) b++;
    if (p.canReplace(p.childCount, p.childCount, m.content)) {
      if (n) {
        let g = U.empty;
        for (let x = h.length - 1; x >= 0; x--) g = U.from(h[x].copy(g));
        let v = t.tr.step(
          new _t(
            e.pos - h.length,
            e.pos + a.nodeSize,
            e.pos + b,
            e.pos + a.nodeSize - b,
            new re(g, h.length, 0),
            0,
            !0,
          ),
        );
        n(v.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function WC(t) {
  return function (e, n) {
    let r = e.selection,
      o = t < 0 ? r.$from : r.$to,
      a = o.depth;
    for (; o.node(a).isInline;) {
      if (!a) return !1;
      a--;
    }
    return o.node(a).isTextblock
      ? (n &&
          n(e.tr.setSelection(ue.create(e.doc, t < 0 ? o.start(a) : o.end(a)))),
        !0)
      : !1;
  };
}
var lb = WC(-1),
  cb = WC(1);
function VC(t, e = null) {
  return function (n, r) {
    let { $from: o, $to: a } = n.selection,
      i = o.blockRange(a),
      s = i && Ks(i, t, e);
    return s ? (r && r(n.tr.wrap(i, s).scrollIntoView()), !0) : !1;
  };
}
function ub(t, e = null) {
  return function (n, r) {
    let o = !1;
    for (let a = 0; a < n.selection.ranges.length && !o; a++) {
      let {
        $from: { pos: i },
        $to: { pos: s },
      } = n.selection.ranges[a];
      n.doc.nodesBetween(i, s, (l, u) => {
        if (o) return !1;
        if (!(!l.isTextblock || l.hasMarkup(t, e)))
          if (l.type == t) o = !0;
          else {
            let c = n.doc.resolve(u),
              d = c.index();
            o = c.parent.canReplaceWith(d, d + 1, t);
          }
      });
    }
    if (!o) return !1;
    if (r) {
      let a = n.tr;
      for (let i = 0; i < n.selection.ranges.length; i++) {
        let {
          $from: { pos: s },
          $to: { pos: l },
        } = n.selection.ranges[i];
        a.setBlockType(s, l, t, e);
      }
      r(a.scrollIntoView());
    }
    return !0;
  };
}
function db(...t) {
  return function (e, n, r) {
    for (let o = 0; o < t.length; o++) if (t[o](e, n, r)) return !0;
    return !1;
  };
}
var Jy = db(DC, Qy, Yy),
  PC = db(DC, eb, tb),
  wa = {
    Enter: db(rb, ib, sb, wP),
    "Mod-Enter": ab,
    Backspace: Jy,
    "Mod-Backspace": Jy,
    "Shift-Backspace": Jy,
    Delete: PC,
    "Mod-Delete": PC,
    "Mod-a": CP,
  },
  EP = {
    "Ctrl-h": wa.Backspace,
    "Alt-Backspace": wa["Mod-Backspace"],
    "Ctrl-d": wa.Delete,
    "Ctrl-Alt-Backspace": wa["Mod-Delete"],
    "Alt-Delete": wa["Mod-Delete"],
    "Alt-d": wa["Mod-Delete"],
    "Ctrl-a": lb,
    "Ctrl-e": cb,
  };
for (let t in wa) EP[t] = wa[t];
var D9 =
  typeof navigator < "u"
    ? /Mac|iP(hone|[oa]d)/.test(navigator.platform)
    : typeof os < "u" && os.platform
      ? os.platform() == "darwin"
      : !1;
function jC(t, e = null) {
  return function (n, r) {
    let { $from: o, $to: a } = n.selection,
      i = o.blockRange(a);
    if (!i) return !1;
    let s = r ? n.tr : null;
    return LP(s, i, t, e) ? (r && r(s.scrollIntoView()), !0) : !1;
  };
}
function LP(t, e, n, r = null) {
  let o = !1,
    a = e,
    i = e.$from.doc;
  if (
    e.depth >= 2 &&
    e.$from.node(e.depth - 1).type.compatibleContent(n) &&
    e.startIndex == 0
  ) {
    if (e.$from.index(e.depth - 1) == 0) return !1;
    let l = i.resolve(e.start - 2);
    ((a = new bi(l, l, e.depth)),
      e.endIndex < e.parent.childCount &&
        (e = new bi(e.$from, i.resolve(e.$to.end(e.depth)), e.depth)),
      (o = !0));
  }
  let s = Ks(a, n, r, e);
  return s ? (t && TP(t, e, s, o, n), !0) : !1;
}
function TP(t, e, n, r, o) {
  let a = U.empty;
  for (let c = n.length - 1; c >= 0; c--)
    a = U.from(n[c].type.create(n[c].attrs, a));
  t.step(
    new _t(
      e.start - (r ? 2 : 0),
      e.end,
      e.start,
      e.end,
      new re(a, 0, 0),
      n.length,
      !0,
    ),
  );
  let i = 0;
  for (let c = 0; c < n.length; c++) n[c].type == o && (i = c + 1);
  let s = n.length - i,
    l = e.start + n.length - (r ? 2 : 0),
    u = e.parent;
  for (let c = e.startIndex, d = e.endIndex, f = !0; c < d; c++, f = !1)
    (!f && s && gr(t.doc, l, s) && (t.split(l, s), (l += 2 * s)),
      (l += u.child(c).nodeSize));
  return t;
}
function gp(t, e) {
  return t instanceof Ws ? e == t : t.indexOf(e) > -1;
}
function KC(t) {
  return function (e, n) {
    let { $from: r, $to: o } = e.selection,
      a = r.blockRange(o, (i) => i.childCount > 0 && gp(t, i.firstChild.type));
    return a
      ? n
        ? gp(t, r.node(a.depth - 1).type)
          ? AP(e, n, a)
          : MP(e, n, a)
        : !0
      : !1;
  };
}
function AP(t, e, n) {
  let r = t.tr,
    o = n.end,
    a = n.$to.end(n.depth),
    i = n.parent.child(n.endIndex - 1).type;
  o < a &&
    (r.step(
      new _t(
        o - 1,
        a,
        o,
        a,
        new re(U.from(i.create(null, n.parent.copy())), 1, 0),
        1,
        !0,
      ),
    ),
    (n = new bi(r.doc.resolve(n.$from.pos), r.doc.resolve(a), n.depth)));
  let s = Lo(n);
  if (s == null) return !1;
  r.lift(n, s);
  let l = r.doc.resolve(r.mapping.map(o, -1) - 1);
  return (
    Br(r.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && r.join(l.pos),
    e(r.scrollIntoView()),
    !0
  );
}
function MP(t, e, n) {
  let r = t.tr,
    o = n.parent;
  for (let p = n.end, h = n.endIndex - 1, m = n.startIndex; h > m; h--)
    ((p -= o.child(h).nodeSize), r.delete(p - 1, p + 1));
  let a = r.doc.resolve(n.start),
    i = a.nodeAfter;
  if (r.mapping.map(n.end) != n.start + a.nodeAfter.nodeSize) return !1;
  let s = n.startIndex == 0,
    l = n.endIndex == o.childCount,
    u = a.node(-1),
    c = a.index(-1);
  if (
    !u.canReplace(
      c + (s ? 0 : 1),
      c + 1,
      i.content.append(l ? U.empty : U.from(o)),
    )
  )
    return !1;
  let d = a.pos,
    f = d + i.nodeSize;
  return (
    r.step(
      new _t(
        d - (s ? 1 : 0),
        f + (l ? 1 : 0),
        d + 1,
        f - 1,
        new re(
          (s ? U.empty : U.from(o.copy(U.empty))).append(
            l ? U.empty : U.from(o.copy(U.empty)),
          ),
          s ? 0 : 1,
          l ? 0 : 1,
        ),
        s ? 0 : 1,
      ),
    ),
    e(r.scrollIntoView()),
    !0
  );
}
function GC(t) {
  return function (e, n) {
    let { $from: r, $to: o } = e.selection,
      a = r.blockRange(o, (u) => u.childCount > 0 && gp(t, u.firstChild.type));
    if (!a) return !1;
    let i = a.startIndex;
    if (i == 0) return !1;
    let s = a.parent,
      l = s.child(i - 1);
    if (!gp(t, l.type)) return !1;
    if (n) {
      let u = l.lastChild && l.lastChild.type == s.type,
        c = U.from(u ? l.lastChild.lastChild.type.create() : null),
        d = new re(
          U.from(l.type.create(null, U.from(s.type.create(null, c)))),
          u ? 3 : 1,
          0,
        ),
        f = a.start,
        p = a.end;
      n(e.tr.step(new _t(f - (u ? 3 : 1), p, f, p, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
var Zt = function (t) {
    for (var e = 0; ; e++) if (((t = t.previousSibling), !t)) return e;
  },
  el = function (t) {
    let e = t.assignedSlot || t.parentNode;
    return e && e.nodeType == 11 ? e.host : e;
  },
  gb = null,
  Ao = function (t, e, n) {
    let r = gb || (gb = document.createRange());
    return (r.setEnd(t, n ?? t.nodeValue.length), r.setStart(t, e || 0), r);
  },
  NP = function () {
    gb = null;
  },
  Mi = function (t, e, n, r) {
    return n && (XC(t, e, n, r, -1) || XC(t, e, n, r, 1));
  },
  RP = /^(img|br|input|textarea|hr)$/i;
function XC(t, e, n, r, o) {
  for (var a; ;) {
    if (t == n && e == r) return !0;
    if (e == (o < 0 ? 0 : hn(t))) {
      let i = t.parentNode;
      if (
        !i ||
        !me(i) ||
        Nu(t) ||
        RP.test(t.nodeName) ||
        t.contentEditable == "false"
      )
        return !1;
      ((e = Zt(t) + (o < 0 ? 0 : 1)), (t = i));
    } else if (me(t)) {
      let i = t.childNodes[e + (o < 0 ? -1 : 0)];
      if (me(i) && i.contentEditable == "false")
        if (
          !((a = i.pmViewDesc) === null || a === void 0) &&
          a.ignoreForSelection
        )
          e += o;
        else return !1;
      else ((t = i), (e = o < 0 ? hn(t) : 0));
    } else return !1;
  }
}
function hn(t) {
  return t.nodeType == 3 ? t.nodeValue.length : t.childNodes.length;
}
function me(t) {
  return t.nodeType == 1;
}
function $t(t) {
  return t.nodeType == 3;
}
function Ni(t, e) {
  return e ? t.contains(me(e) ? e : e.parentNode) : !1;
}
function OP(t, e) {
  for (;;) {
    if ($t(t) && e) return t;
    if (me(t) && e > 0) {
      if (t.contentEditable == "false") return null;
      ((t = t.childNodes[e - 1]), (e = hn(t)));
    } else if (t.parentNode && !Nu(t)) ((e = Zt(t)), (t = t.parentNode));
    else return null;
  }
}
function PP(t, e) {
  for (;;) {
    if ($t(t) && e < t.nodeValue.length) return t;
    if (me(t) && e < t.childNodes.length) {
      if (t.contentEditable == "false") return null;
      ((t = t.childNodes[e]), (e = 0));
    } else if (t.parentNode && !Nu(t)) ((e = Zt(t) + 1), (t = t.parentNode));
    else return null;
  }
}
function DP(t, e, n) {
  for (let r = e == 0, o = e == hn(t); r || o;) {
    if (t == n) return !0;
    let a = Zt(t);
    if (((t = t.parentNode), !t)) return !1;
    ((r = r && a == 0), (o = o && a == hn(t)));
  }
}
function Nu(t) {
  let e;
  for (let n = t; n && !(e = n.pmViewDesc); n = n.parentNode);
  return e && e.node && e.node.isBlock && (e.dom == t || e.contentDOM == t);
}
var Lp = function (t) {
  return (
    t.focusNode && Mi(t.focusNode, t.focusOffset, t.anchorNode, t.anchorOffset)
  );
};
function _P(t, e) {
  let n = document.createEvent("Event");
  return (
    n.initEvent("keydown", !0, !0),
    (n.keyCode = t),
    (n.key = n.code = e),
    n
  );
}
function BP(t) {
  let e = t.activeElement;
  for (; e && e.shadowRoot;) e = e.shadowRoot.activeElement;
  return e;
}
function FP(t, e, n) {
  if (t.caretPositionFromPoint)
    try {
      let r = t.caretPositionFromPoint(e, n);
      if (r)
        return {
          node: r.offsetNode,
          offset: Math.min(hn(r.offsetNode), r.offset),
        };
    } catch {}
  if (t.caretRangeFromPoint) {
    let r = t.caretRangeFromPoint(e, n);
    if (r)
      return {
        node: r.startContainer,
        offset: Math.min(hn(r.startContainer), r.startOffset),
      };
  }
}
var Jr = typeof navigator < "u" ? navigator : null,
  JC = typeof document < "u" ? document : null,
  Aa = (Jr && Jr.userAgent) || "",
  yb = /Edge\/(\d+)/.exec(Aa),
  I1 = /MSIE \d/.exec(Aa),
  bb = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(Aa),
  qn = !!(I1 || bb || yb),
  La = I1 ? document.documentMode : bb ? +bb[1] : yb ? +yb[1] : 0,
  tr = !qn && /gecko\/(\d+)/i.test(Aa);
tr && +(/Firefox\/(\d+)/.exec(Aa) || [0, 0])[1];
var vb = !qn && /Chrome\/(\d+)/.exec(Aa),
  en = !!vb,
  E1 = vb ? +vb[1] : 0,
  mn = !qn && !!Jr && /Apple Computer/.test(Jr.vendor),
  tl = mn && (/Mobile\/\w+/.test(Aa) || (!!Jr && Jr.maxTouchPoints > 2)),
  yr = tl || (Jr ? /Mac/.test(Jr.platform) : !1),
  L1 = Jr ? /Win/.test(Jr.platform) : !1,
  Mo = /Android \d/.test(Aa),
  Tp = !!JC && "webkitFontSmoothing" in JC.documentElement.style,
  zP = Tp
    ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1]
    : 0;
function UP(t) {
  let e = t.defaultView && t.defaultView.visualViewport;
  return e
    ? { left: 0, right: e.width, top: 0, bottom: e.height }
    : {
        left: 0,
        right: t.documentElement.clientWidth,
        top: 0,
        bottom: t.documentElement.clientHeight,
      };
}
function To(t, e) {
  return typeof t == "number" ? t : t[e];
}
function HP(t) {
  let e = t.getBoundingClientRect(),
    n = e.width / t.offsetWidth || 1,
    r = e.height / t.offsetHeight || 1;
  return {
    left: e.left,
    right: e.left + t.clientWidth * n,
    top: e.top,
    bottom: e.top + t.clientHeight * r,
  };
}
function QC(t, e, n) {
  if (!xb(e) && e.left == 0) return;
  let r = t.someProp("scrollThreshold") || 0,
    o = t.someProp("scrollMargin") || 5,
    a = t.dom.ownerDocument;
  for (let i = n || t.dom; i;) {
    if (!me(i)) {
      i = el(i);
      continue;
    }
    let s = i == a.body,
      l = s ? UP(a) : HP(i),
      u = 0,
      c = 0;
    if (
      (e.top < l.top + To(r, "top")
        ? (c = -(l.top - e.top + To(o, "top")))
        : e.bottom > l.bottom - To(r, "bottom") &&
          (c =
            e.bottom - e.top > l.bottom - l.top
              ? e.top + To(o, "top") - l.top
              : e.bottom - l.bottom + To(o, "bottom")),
      e.left < l.left + To(r, "left")
        ? (u = -(l.left - e.left + To(o, "left")))
        : e.right > l.right - To(r, "right") &&
          (u = e.right - l.right + To(o, "right")),
      u || c)
    )
      if (s) a.defaultView.scrollBy(u, c);
      else {
        let f = i.scrollLeft,
          p = i.scrollTop;
        (c && (i.scrollTop += c), u && (i.scrollLeft += u));
        let h = i.scrollLeft - f,
          m = i.scrollTop - p;
        e = {
          left: e.left - h,
          top: e.top - m,
          right: e.right - h,
          bottom: e.bottom - m,
        };
      }
    let d = s ? "fixed" : getComputedStyle(i).position;
    if (/^(fixed|sticky)$/.test(d)) break;
    i = d == "absolute" ? i.offsetParent : el(i);
  }
}
function $P(t) {
  let e = t.dom.getBoundingClientRect(),
    n = Math.max(0, e.top),
    r,
    o;
  for (
    let a = (e.left + e.right) / 2, i = n + 1;
    i < Math.min(innerHeight, e.bottom);
    i += 5
  ) {
    let s = t.root.elementFromPoint(a, i);
    if (!s || s == t.dom || !t.dom.contains(s)) continue;
    let l = s.getBoundingClientRect();
    if (l.top >= n - 20) {
      ((r = s), (o = l.top));
      break;
    }
  }
  return { refDOM: r, refTop: o, stack: T1(t.dom) };
}
function T1(t) {
  let e = [],
    n = t.ownerDocument;
  for (
    let r = t;
    r && (e.push({ dom: r, top: r.scrollTop, left: r.scrollLeft }), t != n);
    r = el(r)
  );
  return e;
}
function qP({ refDOM: t, refTop: e, stack: n }) {
  let r = t ? t.getBoundingClientRect().top : 0;
  A1(n, r == 0 ? 0 : r - e);
}
function A1(t, e) {
  for (let n = 0; n < t.length; n++) {
    let { dom: r, top: o, left: a } = t[n];
    (r.scrollTop != o + e && (r.scrollTop = o + e),
      r.scrollLeft != a && (r.scrollLeft = a));
  }
}
var Qs = null;
function WP(t) {
  if (t.setActive) return t.setActive();
  if (Qs) return t.focus(Qs);
  let e = T1(t);
  (t.focus(
    Qs == null
      ? {
          get preventScroll() {
            return ((Qs = { preventScroll: !0 }), !0);
          },
        }
      : void 0,
  ),
    Qs || ((Qs = !1), A1(e, 0)));
}
function M1(t, e) {
  let n,
    r = 2e8,
    o,
    a = 0,
    i = e.top,
    s = e.top,
    l,
    u;
  for (let c = t.firstChild, d = 0; c; c = c.nextSibling, d++) {
    let f;
    if (me(c)) f = c.getClientRects();
    else if ($t(c)) f = Ao(c).getClientRects();
    else continue;
    for (let p = 0; p < f.length; p++) {
      let h = f[p];
      if (h.top <= i && h.bottom >= s) {
        ((i = Math.max(h.bottom, i)), (s = Math.min(h.top, s)));
        let m =
          h.left > e.left
            ? h.left - e.left
            : h.right < e.left
              ? e.left - h.right
              : 0;
        if (m < r) {
          ((n = c),
            (r = m),
            (o =
              m && $t(n)
                ? { left: h.right < e.left ? h.right : h.left, top: e.top }
                : e),
            me(c) && m && (a = d + (e.left >= (h.left + h.right) / 2 ? 1 : 0)));
          continue;
        }
      } else
        h.top > e.top &&
          !l &&
          h.left <= e.left &&
          h.right >= e.left &&
          ((l = c),
          (u = {
            left: Math.max(h.left, Math.min(h.right, e.left)),
            top: h.top,
          }));
      !n &&
        ((e.left >= h.right && e.top >= h.top) ||
          (e.left >= h.left && e.top >= h.bottom)) &&
        (a = d + 1);
    }
  }
  return (
    !n && l && ((n = l), (o = u), (r = 0)),
    n && $t(n) ? VP(n, o) : !n || r ? { node: t, offset: a } : M1(n, o)
  );
}
function VP(t, e) {
  let n = t.nodeValue.length,
    r = document.createRange(),
    o;
  for (let a = 0; a < n; a++) {
    (r.setEnd(t, a + 1), r.setStart(t, a));
    let i = Ca(r, 1);
    if (i.top != i.bottom && _b(e, i)) {
      o = { node: t, offset: a + (e.left >= (i.left + i.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return (r.detach(), o || { node: t, offset: 0 });
}
function _b(t, e) {
  return (
    t.left >= e.left - 1 &&
    t.left <= e.right + 1 &&
    t.top >= e.top - 1 &&
    t.top <= e.bottom + 1
  );
}
function jP(t, e) {
  let n = t.parentNode;
  return n &&
    /^li$/i.test(n.nodeName) &&
    e.left < t.getBoundingClientRect().left
    ? n
    : t;
}
function KP(t, e, n) {
  let { node: r, offset: o } = M1(e, n),
    a = -1;
  if (me(r) && !r.firstChild) {
    let i = r.getBoundingClientRect();
    a = i.left != i.right && n.left > (i.left + i.right) / 2 ? 1 : -1;
  }
  return t.docView.posFromDOM(r, o, a);
}
function GP(t, e, n, r) {
  let o = -1;
  for (let a = e, i = !1; a != t.dom;) {
    let s = t.docView.nearestDesc(a, !0),
      l;
    if (!s) return null;
    if (
      me(s.dom) &&
      ((s.node.isBlock && s.parent) || !s.contentDOM) &&
      ((l = s.dom.getBoundingClientRect()).width || l.height) &&
      (s.node.isBlock &&
        s.parent &&
        !/^T(R|BODY|HEAD|FOOT)$/.test(s.dom.nodeName) &&
        ((!i && l.left > r.left) || l.top > r.top
          ? (o = s.posBefore)
          : ((!i && l.right < r.left) || l.bottom < r.top) && (o = s.posAfter),
        (i = !0)),
      !s.contentDOM && o < 0 && !s.node.isText)
    )
      return (
        s.node.isBlock
          ? r.top < (l.top + l.bottom) / 2
          : r.left < (l.left + l.right) / 2
      )
        ? s.posBefore
        : s.posAfter;
    a = s.dom.parentNode;
  }
  return o > -1 ? o : t.docView.posFromDOM(e, n, -1);
}
function N1(t, e, n) {
  let r = t.childNodes.length;
  if (r && n.top < n.bottom)
    for (
      let o = Math.max(
          0,
          Math.min(
            r - 1,
            Math.floor((r * (e.top - n.top)) / (n.bottom - n.top)) - 2,
          ),
        ),
        a = o;
      ;
    ) {
      let i = t.childNodes[a];
      if (me(i)) {
        let s = i.getClientRects();
        for (let l = 0; l < s.length; l++) {
          let u = s[l];
          if (_b(e, u)) return N1(i, e, u);
        }
      }
      if ((a = (a + 1) % r) == o) break;
    }
  return t;
}
function XP(t, e) {
  let n = t.dom.ownerDocument,
    r,
    o = 0,
    a = FP(n, e.left, e.top);
  a && ({ node: r, offset: o } = a);
  let i = (t.root.elementFromPoint ? t.root : n).elementFromPoint(
      e.left,
      e.top,
    ),
    s;
  if (!i || !t.dom.contains(i)) {
    let u = t.dom.getBoundingClientRect();
    if (!_b(e, u) || ((i = N1(t.dom, e, u)), !i)) return null;
  }
  if (mn) for (let u = i; r && u; u = el(u)) u.draggable && (r = void 0);
  if (((i = jP(i, e)), r)) {
    if (
      tr &&
      me(r) &&
      ((o = Math.min(o, r.childNodes.length)), o < r.childNodes.length)
    ) {
      let c = r.childNodes[o],
        d;
      c.nodeName == "IMG" &&
        (d = c.getBoundingClientRect()).right <= e.left &&
        d.bottom > e.top &&
        o++;
    }
    let u;
    (Tp &&
      o &&
      me(r) &&
      me((u = r.childNodes[o - 1])) &&
      u.contentEditable == "false" &&
      u.getBoundingClientRect().top >= e.top &&
      o--,
      r == t.dom &&
      o == r.childNodes.length - 1 &&
      me(r.lastChild) &&
      e.top > r.lastChild.getBoundingClientRect().bottom
        ? (s = t.state.doc.content.size)
        : (o == 0 || !me(r) || r.childNodes[o - 1].nodeName != "BR") &&
          (s = GP(t, r, o, e)));
  }
  s == null && (s = KP(t, i, e));
  let l = t.docView.nearestDesc(i, !0);
  return { pos: s, inside: l ? l.posAtStart - l.border : -1 };
}
function xb(t) {
  return t.top < t.bottom || t.left < t.right;
}
function Ca(t, e) {
  let n = t.getClientRects();
  if (n.length) {
    let r = n[e < 0 ? 0 : n.length - 1];
    if (xb(r)) return r;
  }
  return Array.prototype.find.call(n, xb) || t.getBoundingClientRect();
}
var JP = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function R1(t, e, n) {
  let { node: r, offset: o, atom: a } = t.docView.domFromPos(e, n < 0 ? -1 : 1),
    i = Tp || tr;
  if ($t(r))
    if (i && (JP.test(r.nodeValue) || (n < 0 ? !o : o == r.nodeValue.length))) {
      let l = Ca(Ao(r, o, o), n);
      if (tr && o && /\s/.test(r.nodeValue[o - 1]) && o < r.nodeValue.length) {
        let u = Ca(Ao(r, o - 1, o - 1), -1);
        if (u.top == l.top) {
          let c = Ca(Ao(r, o, o + 1), -1);
          if (c.top != l.top) return Su(c, c.left < u.left);
        }
      }
      return l;
    } else {
      let l = o,
        u = o,
        c = n < 0 ? 1 : -1;
      return (
        n < 0 && !o
          ? (u++, (c = -1))
          : n >= 0 && o == r.nodeValue.length
            ? (l--, (c = 1))
            : n < 0
              ? l--
              : u++,
        Su(Ca(Ao(r, l, u), c), c < 0)
      );
    }
  if (!t.state.doc.resolve(e - (a || 0)).parent.inlineContent) {
    if (a == null && o && (n < 0 || o == hn(r))) {
      let l = r.childNodes[o - 1];
      if (me(l)) return fb(l.getBoundingClientRect(), !1);
    }
    if (a == null && o < hn(r)) {
      let l = r.childNodes[o];
      if (me(l)) return fb(l.getBoundingClientRect(), !0);
    }
    return fb(r.getBoundingClientRect(), n >= 0);
  }
  if (a == null && o && (n < 0 || o == hn(r))) {
    let l = r.childNodes[o - 1],
      u = $t(l)
        ? Ao(l, hn(l) - (i ? 0 : 1))
        : me(l) && (l.nodeName != "BR" || !l.nextSibling)
          ? l
          : null;
    if (u) return Su(Ca(u, 1), !1);
  }
  if (a == null && o < hn(r)) {
    let l = r.childNodes[o];
    for (; l.pmViewDesc && l.pmViewDesc.ignoreForCoords;) l = l.nextSibling;
    let u = l ? ($t(l) ? Ao(l, 0, i ? 0 : 1) : me(l) ? l : null) : null;
    if (u) return Su(Ca(u, -1), !0);
  }
  return Su(Ca($t(r) ? Ao(r) : r, -n), n >= 0);
}
function Su(t, e) {
  if (t.width == 0) return t;
  let n = e ? t.left : t.right;
  return { top: t.top, bottom: t.bottom, left: n, right: n };
}
function fb(t, e) {
  if (t.height == 0) return t;
  let n = e ? t.top : t.bottom;
  return { top: n, bottom: n, left: t.left, right: t.right };
}
function O1(t, e, n) {
  let r = t.state,
    o = t.root.activeElement;
  (r != e && t.updateState(e), o != t.dom && t.focus());
  try {
    return n();
  } finally {
    (r != e && t.updateState(r), o != t.dom && o && o.focus());
  }
}
function QP(t, e, n) {
  let r = e.selection,
    o = n == "up" ? r.$from : r.$to;
  return O1(t, e, () => {
    let { node: a } = t.docView.domFromPos(o.pos, n == "up" ? -1 : 1);
    for (;;) {
      let s = t.docView.nearestDesc(a, !0);
      if (!s) break;
      if (s.node.isBlock) {
        a = s.contentDOM || s.dom;
        break;
      }
      a = s.dom.parentNode;
    }
    let i = R1(t, o.pos, 1);
    for (let s = a.firstChild; s; s = s.nextSibling) {
      let l;
      if (me(s)) l = s.getClientRects();
      else if ($t(s)) l = Ao(s, 0, s.nodeValue.length).getClientRects();
      else continue;
      for (let u = 0; u < l.length; u++) {
        let c = l[u];
        if (
          c.bottom > c.top + 1 &&
          (n == "up"
            ? i.top - c.top > (c.bottom - i.top) * 2
            : c.bottom - i.bottom > (i.bottom - c.top) * 2)
        )
          return !1;
      }
    }
    return !0;
  });
}
var YP = /[\u0590-\u08ac]/;
function ZP(t, e, n) {
  let { $head: r } = e.selection;
  if (!r.parent.isTextblock) return !1;
  let o = r.parentOffset,
    a = !o,
    i = o == r.parent.content.size,
    s = t.domSelection();
  return s
    ? !YP.test(r.parent.textContent) || !s.modify
      ? n == "left" || n == "backward"
        ? a
        : i
      : O1(t, e, () => {
          let {
              focusNode: l,
              focusOffset: u,
              anchorNode: c,
              anchorOffset: d,
            } = t.domSelectionRange(),
            f = s.caretBidiLevel;
          s.modify("move", n, "character");
          let p = r.depth ? t.docView.domAfterPos(r.before()) : t.dom,
            { focusNode: h, focusOffset: m } = t.domSelectionRange(),
            b = (h && !Ni(p, h)) || (l == h && u == m);
          try {
            (s.collapse(c, d),
              l && (l != c || u != d) && s.extend && s.extend(l, u));
          } catch {}
          return (f != null && (s.caretBidiLevel = f), b);
        })
    : r.pos == r.start() || r.pos == r.end();
}
var YC = null,
  ZC = null,
  e1 = !1;
function e2(t, e, n) {
  return YC == e && ZC == n
    ? e1
    : ((YC = e),
      (ZC = n),
      (e1 = n == "up" || n == "down" ? QP(t, e, n) : ZP(t, e, n)));
}
var br = 0,
  t1 = 1,
  Ci = 2,
  Fr = 3,
  Ri = class {
    constructor(e, n, r, o) {
      ((this.parent = e),
        (this.children = n),
        (this.dom = r),
        (this.contentDOM = o),
        (this.dirty = br),
        (r.pmViewDesc = this));
    }
    matchesWidget(e) {
      return !1;
    }
    matchesMark(e) {
      return !1;
    }
    matchesNode(e, n, r) {
      return !1;
    }
    matchesHack(e) {
      return !1;
    }
    parseRule(e) {
      return null;
    }
    stopEvent(e) {
      return !1;
    }
    get size() {
      let e = 0;
      for (let n = 0; n < this.children.length; n++) e += this.children[n].size;
      return e;
    }
    get border() {
      return 0;
    }
    destroy() {
      ((this.parent = void 0),
        this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0));
      for (let e = 0; e < this.children.length; e++) this.children[e].destroy();
    }
    posBeforeChild(e) {
      for (let n = 0, r = this.posAtStart; ; n++) {
        let o = this.children[n];
        if (o == e) return r;
        r += o.size;
      }
    }
    get posBefore() {
      return this.parent.posBeforeChild(this);
    }
    get posAtStart() {
      return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
    }
    get posAfter() {
      return this.posBefore + this.size;
    }
    get posAtEnd() {
      return this.posAtStart + this.size - 2 * this.border;
    }
    localPosFromDOM(e, n, r) {
      if (this.contentDOM && Ni(this.contentDOM, e))
        if (r < 0) {
          let a, i;
          if (e == this.contentDOM) a = e.childNodes[n - 1];
          else {
            for (; e.parentNode != this.contentDOM;) e = e.parentNode;
            a = e.previousSibling;
          }
          for (; a && !((i = a.pmViewDesc) && i.parent == this);)
            a = a.previousSibling;
          return a ? this.posBeforeChild(i) + i.size : this.posAtStart;
        } else {
          let a, i;
          if (e == this.contentDOM) a = e.childNodes[n];
          else {
            for (; e.parentNode != this.contentDOM;) e = e.parentNode;
            a = e.nextSibling;
          }
          for (; a && !((i = a.pmViewDesc) && i.parent == this);)
            a = a.nextSibling;
          return a ? this.posBeforeChild(i) : this.posAtEnd;
        }
      let o;
      if (e == this.dom && this.contentDOM) o = n > Zt(this.contentDOM);
      else if (
        this.contentDOM &&
        this.contentDOM != this.dom &&
        this.dom.contains(this.contentDOM)
      ) {
        let a = e.compareDocumentPosition(this.contentDOM);
        a & 16
          ? (o =
              n >
              Array.from(e.childNodes).findIndex((i) =>
                i.contains(this.contentDOM),
              ))
          : (o = !(a & 4));
      } else if (this.dom.firstChild) {
        if (n == 0)
          for (let a = e; ; a = a.parentNode) {
            if (a == this.dom) {
              o = !1;
              break;
            }
            if (a.previousSibling) break;
          }
        if (o == null && n == e.childNodes.length)
          for (let a = e; ; a = a.parentNode) {
            if (a == this.dom) {
              o = !0;
              break;
            }
            if (a.nextSibling) break;
          }
      }
      return (o ?? r > 0) ? this.posAtEnd : this.posAtStart;
    }
    nearestDesc(e, n = !1) {
      for (let r = !0, o = e; o; o = o.parentNode) {
        let a = this.getDesc(o),
          i;
        if (a && (!n || a.node))
          if (r && (i = a.nodeDOM) && !(me(i) ? Ni(i, e) : i == e)) r = !1;
          else return a;
      }
    }
    getDesc(e) {
      let n = e.pmViewDesc;
      for (let r = n; r; r = r.parent) if (r == this) return n;
    }
    posFromDOM(e, n, r) {
      for (let o = e; o; o = o.parentNode) {
        let a = this.getDesc(o);
        if (a) return a.localPosFromDOM(e, n, r);
      }
      return -1;
    }
    descAt(e) {
      for (let n = 0, r = 0; n < this.children.length; n++) {
        let o = this.children[n],
          a = r + o.size;
        if (r == e && a != r) {
          for (; !o.border && o.children.length;)
            for (let i = 0; i < o.children.length; i++) {
              let s = o.children[i];
              if (s.size) {
                o = s;
                break;
              }
            }
          return o;
        }
        if (e < a) return o.descAt(e - r - o.border);
        r = a;
      }
    }
    domFromPos(e, n) {
      if (!this.contentDOM) return { node: this.dom, offset: 0, atom: e + 1 };
      let r = 0,
        o = 0;
      for (let a = 0; r < this.children.length; r++) {
        let i = this.children[r],
          s = a + i.size;
        if (s > e) {
          o = e - a;
          break;
        }
        a = s;
      }
      if (o) return this.children[r].domFromPos(o - this.children[r].border, n);
      for (; r > 0; r--) {
        let a = this.children[r - 1];
        if (a.size || !(a instanceof vp || (a instanceof yp && a.side >= 0)))
          break;
      }
      if (n <= 0) {
        let a,
          i = !0;
        for (
          ;
          (a = r ? this.children[r - 1] : null),
            !(!a || a.dom.parentNode == this.contentDOM);
          r--, i = !1
        );
        return a && n && i && !a.border && !a.domAtom
          ? a.domFromPos(a.size, n)
          : { node: this.contentDOM, offset: a ? Zt(a.dom) + 1 : 0 };
      } else {
        let a,
          i = !0;
        for (
          ;
          (a = r < this.children.length ? this.children[r] : null),
            !(!a || a.dom.parentNode == this.contentDOM);
          r++, i = !1
        );
        return a && i && !a.border && !a.domAtom
          ? a.domFromPos(0, n)
          : {
              node: this.contentDOM,
              offset: a ? Zt(a.dom) : this.contentDOM.childNodes.length,
            };
      }
    }
    parseRange(e, n, r = 0) {
      if (this.children.length == 0)
        return {
          node: this.contentDOM,
          from: e,
          to: n,
          fromOffset: 0,
          toOffset: this.contentDOM.childNodes.length,
        };
      let o = -1,
        a = -1;
      for (let i = r, s = 0; ; s++) {
        let l = this.children[s],
          u = i + l.size;
        if (o == -1 && e <= u) {
          let c = i + l.border;
          if (
            e >= c &&
            n <= u - l.border &&
            l.node &&
            l.contentDOM &&
            this.contentDOM.contains(l.contentDOM)
          )
            return l.parseRange(e, n, c);
          e = i;
          for (let d = s; d > 0; d--) {
            let f = this.children[d - 1];
            if (
              f.size &&
              f.dom.parentNode == this.contentDOM &&
              !f.emptyChildAt(1)
            ) {
              o = Zt(f.dom) + 1;
              break;
            }
            e -= f.size;
          }
          o == -1 && (o = 0);
        }
        if (o > -1 && (u > n || s == this.children.length - 1)) {
          n = u;
          for (let c = s + 1; c < this.children.length; c++) {
            let d = this.children[c];
            if (
              d.size &&
              d.dom.parentNode == this.contentDOM &&
              !d.emptyChildAt(-1)
            ) {
              a = Zt(d.dom);
              break;
            }
            n += d.size;
          }
          a == -1 && (a = this.contentDOM.childNodes.length);
          break;
        }
        i = u;
      }
      return {
        node: this.contentDOM,
        from: e,
        to: n,
        fromOffset: o,
        toOffset: a,
      };
    }
    emptyChildAt(e) {
      if (this.border || !this.contentDOM || !this.children.length) return !1;
      let n = this.children[e < 0 ? 0 : this.children.length - 1];
      return n.size == 0 || n.emptyChildAt(e);
    }
    domAfterPos(e) {
      let { node: n, offset: r } = this.domFromPos(e, 0);
      if (!me(n) || r == n.childNodes.length)
        throw new RangeError("No node after pos " + e);
      return n.childNodes[r];
    }
    setSelection(e, n, r, o = !1) {
      let a = Math.min(e, n),
        i = Math.max(e, n);
      for (let p = 0, h = 0; p < this.children.length; p++) {
        let m = this.children[p],
          b = h + m.size;
        if (a > h && i < b)
          return m.setSelection(e - h - m.border, n - h - m.border, r, o);
        h = b;
      }
      let s = this.domFromPos(e, e ? -1 : 1),
        l = n == e ? s : this.domFromPos(n, n ? -1 : 1),
        u = r.root.getSelection(),
        c = r.domSelectionRange(),
        d = !1;
      if ((tr || mn) && e == n) {
        let { node: p, offset: h } = s;
        if ($t(p)) {
          if (
            ((d = !!(
              h &&
              p.nodeValue[h - 1] ==
                `
`
            )),
            d && h == p.nodeValue.length)
          )
            for (let m = p, b; m; m = m.parentNode) {
              if ((b = m.nextSibling)) {
                b.nodeName == "BR" &&
                  (s = l = { node: b.parentNode, offset: Zt(b) + 1 });
                break;
              }
              let g = m.pmViewDesc;
              if (g && g.node && g.node.isBlock) break;
            }
        } else {
          let m = p.childNodes[h - 1];
          d = m && (m.nodeName == "BR" || m.contentEditable == "false");
        }
      }
      if (tr && c.focusNode && c.focusNode != l.node && me(c.focusNode)) {
        let p = c.focusNode.childNodes[c.focusOffset];
        p && p.contentEditable == "false" && (o = !0);
      }
      if (
        !(o || (d && mn)) &&
        Mi(s.node, s.offset, c.anchorNode, c.anchorOffset) &&
        Mi(l.node, l.offset, c.focusNode, c.focusOffset)
      )
        return;
      let f = !1;
      if ((u.extend || e == n) && !(d && tr)) {
        u.collapse(s.node, s.offset);
        try {
          (e != n && u.extend(l.node, l.offset), (f = !0));
        } catch {}
      }
      if (!f) {
        if (e > n) {
          let h = s;
          ((s = l), (l = h));
        }
        let p = document.createRange();
        (p.setEnd(l.node, l.offset),
          p.setStart(s.node, s.offset),
          u.removeAllRanges(),
          u.addRange(p));
      }
    }
    ignoreMutation(e) {
      return !this.contentDOM && e.type != "selection";
    }
    get contentLost() {
      return (
        this.contentDOM &&
        this.contentDOM != this.dom &&
        !this.dom.contains(this.contentDOM)
      );
    }
    markDirty(e, n) {
      for (let r = 0, o = 0; o < this.children.length; o++) {
        let a = this.children[o],
          i = r + a.size;
        if (r == i ? e <= i && n >= r : e < i && n > r) {
          let s = r + a.border,
            l = i - a.border;
          if (e >= s && n <= l) {
            ((this.dirty = e == r || n == i ? Ci : t1),
              e == s &&
              n == l &&
              (a.contentLost || a.dom.parentNode != this.contentDOM)
                ? (a.dirty = Fr)
                : a.markDirty(e - s, n - s));
            return;
          } else
            a.dirty =
              a.dom == a.contentDOM &&
              a.dom.parentNode == this.contentDOM &&
              !a.children.length
                ? Ci
                : Fr;
        }
        r = i;
      }
      this.dirty = Ci;
    }
    markParentsDirty() {
      let e = 1;
      for (let n = this.parent; n; n = n.parent, e++) {
        let r = e == 1 ? Ci : t1;
        n.dirty < r && (n.dirty = r);
      }
    }
    get domAtom() {
      return !1;
    }
    get ignoreForCoords() {
      return !1;
    }
    get ignoreForSelection() {
      return !1;
    }
    isText(e) {
      return !1;
    }
  },
  yp = class extends Ri {
    constructor(e, n, r, o) {
      let a,
        i = n.type.toDOM;
      if (
        (typeof i == "function" &&
          (i = i(r, () => {
            if (!a) return o;
            if (a.parent) return a.parent.posBeforeChild(a);
          })),
        !n.type.spec.raw)
      ) {
        let s = me(i) ? i : document.createElement("span");
        (s != i && (s.appendChild(i), (i = s)),
          s.hasAttribute("contenteditable") || (s.contentEditable = "false"),
          s.classList.add("ProseMirror-widget"));
      }
      (super(e, [], i, null), (this.widget = n), (this.widget = n), (a = this));
    }
    matchesWidget(e) {
      return this.dirty == br && e.type.eq(this.widget.type);
    }
    parseRule() {
      return { ignore: !0 };
    }
    stopEvent(e) {
      let n = this.widget.spec.stopEvent;
      return n ? n(e) : !1;
    }
    ignoreMutation(e) {
      return e.type != "selection" || this.widget.spec.ignoreSelection;
    }
    destroy() {
      (this.widget.type.destroy(this.dom), super.destroy());
    }
    get domAtom() {
      return !0;
    }
    get ignoreForSelection() {
      return !!this.widget.type.spec.relaxedSide;
    }
    get side() {
      return this.widget.type.side;
    }
  },
  kb = class extends Ri {
    constructor(e, n, r, o) {
      (super(e, [], n, null), (this.textDOM = r), (this.text = o));
    }
    get size() {
      return this.text.length;
    }
    localPosFromDOM(e, n) {
      return e != this.textDOM
        ? this.posAtStart + (n ? this.size : 0)
        : this.posAtStart + n;
    }
    domFromPos(e) {
      return { node: this.textDOM, offset: e };
    }
    ignoreMutation(e) {
      return e.type === "characterData" && e.target.nodeValue == e.oldValue;
    }
  },
  Ei = class t extends Ri {
    constructor(e, n, r, o, a) {
      (super(e, [], r, o), (this.mark = n), (this.spec = a));
    }
    static create(e, n, r, o) {
      let a = o.nodeViews[n.type.name],
        i = a && a(n, o, r);
      return (
        (!i || !i.dom) &&
          (i = Io.renderSpec(document, n.type.spec.toDOM(n, r), null, n.attrs)),
        new t(e, n, i.dom, i.contentDOM || i.dom, i)
      );
    }
    parseRule() {
      return this.dirty & Fr || this.mark.type.spec.reparseInView
        ? null
        : {
            mark: this.mark.type.name,
            attrs: this.mark.attrs,
            contentElement: this.contentDOM,
          };
    }
    matchesMark(e) {
      return this.dirty != Fr && this.mark.eq(e);
    }
    markDirty(e, n) {
      if ((super.markDirty(e, n), this.dirty != br)) {
        let r = this.parent;
        for (; !r.node;) r = r.parent;
        (r.dirty < this.dirty && (r.dirty = this.dirty), (this.dirty = br));
      }
    }
    slice(e, n, r) {
      let o = t.create(this.parent, this.mark, !0, r),
        a = this.children,
        i = this.size;
      (n < i && (a = Ib(a, n, i, r)), e > 0 && (a = Ib(a, 0, e, r)));
      for (let s = 0; s < a.length; s++) a[s].parent = o;
      return ((o.children = a), o);
    }
    ignoreMutation(e) {
      return this.spec.ignoreMutation
        ? this.spec.ignoreMutation(e)
        : super.ignoreMutation(e);
    }
    destroy() {
      (this.spec.destroy && this.spec.destroy(), super.destroy());
    }
  },
  Ta = class t extends Ri {
    constructor(e, n, r, o, a, i, s) {
      (super(e, [], a, i),
        (this.node = n),
        (this.outerDeco = r),
        (this.innerDeco = o),
        (this.nodeDOM = s));
    }
    static create(e, n, r, o, a, i) {
      let s = a.nodeViews[n.type.name],
        l,
        u =
          s &&
          s(
            n,
            a,
            () => {
              if (!l) return i;
              if (l.parent) return l.parent.posBeforeChild(l);
            },
            r,
            o,
          ),
        c = u && u.dom,
        d = u && u.contentDOM;
      if (n.isText) {
        if (!c) c = document.createTextNode(n.text);
        else if (!$t(c))
          throw new RangeError("Text must be rendered as a DOM text node");
      } else
        c ||
          ({ dom: c, contentDOM: d } = Io.renderSpec(
            document,
            n.type.spec.toDOM(n),
            null,
            n.attrs,
          ));
      !d &&
        !n.isText &&
        c.nodeName != "BR" &&
        (c.hasAttribute("contenteditable") || (c.contentEditable = "false"),
        n.type.spec.draggable && (c.draggable = !0));
      let f = c;
      return (
        (c = _1(c, r, n)),
        u
          ? (l = new Sb(e, n, r, o, c, d || null, f, u))
          : n.isText
            ? new bp(e, n, r, o, c, f)
            : new t(e, n, r, o, c, d || null, f)
      );
    }
    parseRule(e) {
      if (this.node.type.spec.reparseInView) return null;
      let n = { node: this.node.type.name, attrs: this.node.attrs };
      if (
        (this.node.type.whitespace == "pre" && (n.preserveWhitespace = "full"),
        !this.contentDOM)
      )
        n.getContent = () => this.node.content;
      else if (!this.contentLost) n.contentElement = this.contentDOM;
      else {
        for (let r = this.children.length - 1; r >= 0; r--) {
          let o = this.children[r];
          if (this.dom.contains(o.dom.parentNode)) {
            n.contentElement = o.dom.parentNode;
            break;
          }
        }
        if (!n.contentElement) {
          let r =
            e &&
            e.find(
              (o) =>
                me(o) && e.indexOf(o.parentNode) < 0 && this.dom.contains(o),
            );
          r ? (n.contentElement = r) : (n.getContent = () => U.empty);
        }
      }
      return n;
    }
    matchesNode(e, n, r) {
      return (
        this.dirty == br &&
        e.eq(this.node) &&
        xp(n, this.outerDeco) &&
        r.eq(this.innerDeco)
      );
    }
    get size() {
      return this.node.nodeSize;
    }
    get border() {
      return this.node.isLeaf ? 0 : 1;
    }
    updateChildren(e, n) {
      let r = this.node.inlineContent,
        o = n,
        a = e.composing ? this.localCompositionInfo(e, n) : null,
        i = a && a.pos > -1 ? a : null,
        s = a && a.pos < 0,
        l = new Cb(this, i && i.node, e),
        u = this.node.inlineContent,
        c = u && this.node.isBlock;
      (o2(
        this.node,
        this.innerDeco,
        (d, f, p) => {
          (d.spec.marks
            ? l.syncToMarks(d.spec.marks, r, e, f)
            : d.type.side >= 0 &&
              !p &&
              l.syncToMarks(
                f == this.node.childCount ? De.none : this.node.child(f).marks,
                r,
                e,
                f,
              ),
            l.placeWidget(d, e, o));
        },
        (d, f, p, h) => {
          (l.syncToMarks(d.marks, r, e, h),
            c && d.isAtom && !d.isText && l.addHackNode("IMG", l.top));
          let m;
          (l.findNodeMatch(d, f, p, h) ||
            (s &&
              e.state.selection.from > o &&
              e.state.selection.to < o + d.nodeSize &&
              (m = l.findIndexWithChild(a.node)) > -1 &&
              l.updateNodeAt(d, f, p, m, e)) ||
            l.updateNextNode(d, f, p, e, h, o) ||
            l.addNode(d, f, p, e, o),
            (o += d.nodeSize),
            u && (c = d.isAtom && !d.isText));
        },
      ),
        l.syncToMarks([], r, e, 0),
        this.node.isTextblock && l.addTextblockHacks(),
        l.destroyRest(),
        (l.changed || this.dirty == Ci) &&
          (i && this.protectLocalComposition(e, i),
          P1(this.contentDOM, this.children, e),
          tl && a2(this.dom)));
    }
    localCompositionInfo(e, n) {
      let { from: r, to: o } = e.state.selection;
      if (
        !(e.state.selection instanceof ue) ||
        r < n ||
        o > n + this.node.content.size
      )
        return null;
      let a = e.input.compositionNode;
      if (!a || !this.dom.contains(a.parentNode)) return null;
      if (this.node.inlineContent) {
        let i = a.nodeValue,
          s = i2(this.node.content, i, r - n, o - n);
        return s < 0 ? null : { node: a, pos: s, text: i };
      } else return { node: a, pos: -1, text: "" };
    }
    protectLocalComposition(e, { node: n, pos: r, text: o }) {
      if (this.getDesc(n)) return;
      let a = n;
      for (; a.parentNode != this.contentDOM; a = a.parentNode) {
        for (; a.previousSibling;) a.parentNode.removeChild(a.previousSibling);
        for (; a.nextSibling;) a.parentNode.removeChild(a.nextSibling);
        a.pmViewDesc && (a.pmViewDesc = void 0);
      }
      let i = new kb(this, a, n, o);
      (e.input.compositionNodes.push(i),
        (this.children = Ib(this.children, r, r + o.length, e, i)));
    }
    update(e, n, r, o) {
      return this.dirty == Fr || !e.sameMarkup(this.node)
        ? !1
        : (this.updateInner(e, n, r, o), !0);
    }
    updateInner(e, n, r, o) {
      (this.updateOuterDeco(n),
        (this.node = e),
        (this.innerDeco = r),
        this.contentDOM && this.updateChildren(o, this.posAtStart),
        (this.dirty = br));
    }
    updateOuterDeco(e) {
      if (xp(e, this.outerDeco)) return;
      let n = !me(this.nodeDOM),
        r = this.dom;
      ((this.dom = D1(
        this.dom,
        this.nodeDOM,
        wb(this.outerDeco, this.node, n),
        wb(e, this.node, n),
      )),
        this.dom != r &&
          ((r.pmViewDesc = void 0), (this.dom.pmViewDesc = this)),
        (this.outerDeco = e));
    }
    selectNode() {
      me(this.nodeDOM) &&
        (this.nodeDOM.classList.add("ProseMirror-selectednode"),
        (this.contentDOM || !this.node.type.spec.draggable) &&
          (this.nodeDOM.draggable = !0));
    }
    deselectNode() {
      me(this.nodeDOM) &&
        (this.nodeDOM.classList.remove("ProseMirror-selectednode"),
        (this.contentDOM || !this.node.type.spec.draggable) &&
          this.nodeDOM.removeAttribute("draggable"));
    }
    get domAtom() {
      return this.node.isAtom;
    }
  };
function n1(t, e, n, r, o) {
  _1(r, e, t);
  let a = new Ta(void 0, t, e, n, r, r, r);
  return (a.contentDOM && a.updateChildren(o, 0), a);
}
var bp = class t extends Ta {
    constructor(e, n, r, o, a, i) {
      super(e, n, r, o, a, null, i);
    }
    parseRule() {
      let e = this.nodeDOM.parentNode;
      for (; e && e != this.dom && !e.pmIsDeco;) e = e.parentNode;
      return { skip: e || !0 };
    }
    update(e, n, r, o) {
      return this.dirty == Fr ||
        (this.dirty != br && !this.inParent()) ||
        !e.sameMarkup(this.node)
        ? !1
        : (this.updateOuterDeco(n),
          (this.dirty != br || e.text != this.node.text) &&
            e.text != this.nodeDOM.nodeValue &&
            ((this.nodeDOM.nodeValue = e.text),
            o.trackWrites == this.nodeDOM && (o.trackWrites = null)),
          (this.node = e),
          (this.dirty = br),
          !0);
    }
    inParent() {
      let e = this.parent.contentDOM;
      for (let n = this.nodeDOM; n; n = n.parentNode) if (n == e) return !0;
      return !1;
    }
    domFromPos(e) {
      return { node: this.nodeDOM, offset: e };
    }
    localPosFromDOM(e, n, r) {
      return e == this.nodeDOM
        ? this.posAtStart + Math.min(n, this.node.text.length)
        : super.localPosFromDOM(e, n, r);
    }
    ignoreMutation(e) {
      return e.type != "characterData" && e.type != "selection";
    }
    slice(e, n, r) {
      let o = this.node.cut(e, n),
        a = document.createTextNode(o.text);
      return new t(this.parent, o, this.outerDeco, this.innerDeco, a, a);
    }
    markDirty(e, n) {
      (super.markDirty(e, n),
        this.dom != this.nodeDOM &&
          (e == 0 || n == this.nodeDOM.nodeValue.length) &&
          (this.dirty = Fr));
    }
    get domAtom() {
      return !1;
    }
    isText(e) {
      return this.node.text == e;
    }
  },
  vp = class extends Ri {
    parseRule() {
      return { ignore: !0 };
    }
    matchesHack(e) {
      return this.dirty == br && this.dom.nodeName == e;
    }
    get domAtom() {
      return !0;
    }
    get ignoreForCoords() {
      return this.dom.nodeName == "IMG";
    }
  },
  Sb = class extends Ta {
    constructor(e, n, r, o, a, i, s, l) {
      (super(e, n, r, o, a, i, s), (this.spec = l));
    }
    update(e, n, r, o) {
      if (this.dirty == Fr) return !1;
      if (
        this.spec.update &&
        (this.node.type == e.type || this.spec.multiType)
      ) {
        let a = this.spec.update(e, n, r);
        return (a && this.updateInner(e, n, r, o), a);
      } else
        return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, n, r, o);
    }
    selectNode() {
      this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
    }
    deselectNode() {
      this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
    }
    setSelection(e, n, r, o) {
      this.spec.setSelection
        ? this.spec.setSelection(e, n, r.root)
        : super.setSelection(e, n, r, o);
    }
    destroy() {
      (this.spec.destroy && this.spec.destroy(), super.destroy());
    }
    stopEvent(e) {
      return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
    }
    ignoreMutation(e) {
      return this.spec.ignoreMutation
        ? this.spec.ignoreMutation(e)
        : super.ignoreMutation(e);
    }
  };
function P1(t, e, n) {
  let r = t.firstChild,
    o = !1;
  for (let a = 0; a < e.length; a++) {
    let i = e[a],
      s = i.dom;
    if (s.parentNode == t) {
      for (; s != r;) ((r = r1(r)), (o = !0));
      r = r.nextSibling;
    } else ((o = !0), t.insertBefore(s, r));
    if (i instanceof Ei) {
      let l = r ? r.previousSibling : t.lastChild;
      (P1(i.contentDOM, i.children, n), (r = l ? l.nextSibling : t.firstChild));
    }
  }
  for (; r;) ((r = r1(r)), (o = !0));
  o && n.trackWrites == t && (n.trackWrites = null);
}
var Cu = function (t) {
  t && (this.nodeName = t);
};
Cu.prototype = Object.create(null);
var Ii = [new Cu()];
function wb(t, e, n) {
  if (t.length == 0) return Ii;
  let r = n ? Ii[0] : new Cu(),
    o = [r];
  for (let a = 0; a < t.length; a++) {
    let i = t[a].type.attrs;
    if (i) {
      i.nodeName && o.push((r = new Cu(i.nodeName)));
      for (let s in i) {
        let l = i[s];
        l != null &&
          (n &&
            o.length == 1 &&
            o.push((r = new Cu(e.isInline ? "span" : "div"))),
          s == "class"
            ? (r.class = (r.class ? r.class + " " : "") + l)
            : s == "style"
              ? (r.style = (r.style ? r.style + ";" : "") + l)
              : s != "nodeName" && (r[s] = l));
      }
    }
  }
  return o;
}
function D1(t, e, n, r) {
  if (n == Ii && r == Ii) return e;
  let o = e;
  for (let a = 0; a < r.length; a++) {
    let i = r[a],
      s = n[a];
    if (a) {
      let l;
      ((s &&
        s.nodeName == i.nodeName &&
        o != t &&
        (l = o.parentNode) &&
        l.nodeName.toLowerCase() == i.nodeName) ||
        ((l = document.createElement(i.nodeName)),
        (l.pmIsDeco = !0),
        l.appendChild(o),
        (s = Ii[0])),
        (o = l));
    }
    t2(o, s || Ii[0], i);
  }
  return o;
}
function t2(t, e, n) {
  for (let r in e)
    r != "class" &&
      r != "style" &&
      r != "nodeName" &&
      !(r in n) &&
      t.removeAttribute(r);
  for (let r in n)
    r != "class" &&
      r != "style" &&
      r != "nodeName" &&
      n[r] != e[r] &&
      t.setAttribute(r, n[r]);
  if (e.class != n.class) {
    let r = e.class ? e.class.split(" ").filter(Boolean) : [],
      o = n.class ? n.class.split(" ").filter(Boolean) : [];
    for (let a = 0; a < r.length; a++)
      o.indexOf(r[a]) == -1 && t.classList.remove(r[a]);
    for (let a = 0; a < o.length; a++)
      r.indexOf(o[a]) == -1 && t.classList.add(o[a]);
    t.classList.length == 0 && t.removeAttribute("class");
  }
  if (e.style != n.style) {
    if (e.style) {
      let r =
          /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g,
        o;
      for (; (o = r.exec(e.style));) t.style.removeProperty(o[1]);
    }
    n.style && (t.style.cssText += n.style);
  }
}
function _1(t, e, n) {
  return D1(t, t, Ii, wb(e, n, !me(t)));
}
function xp(t, e) {
  if (t.length != e.length) return !1;
  for (let n = 0; n < t.length; n++) if (!t[n].type.eq(e[n].type)) return !1;
  return !0;
}
function r1(t) {
  let e = t.nextSibling;
  return (t.parentNode.removeChild(t), e);
}
var Cb = class {
  constructor(e, n, r) {
    ((this.lock = n),
      (this.view = r),
      (this.index = 0),
      (this.stack = []),
      (this.changed = !1),
      (this.top = e),
      (this.preMatch = n2(e.node.content, e)));
  }
  destroyBetween(e, n) {
    if (e != n) {
      for (let r = e; r < n; r++) this.top.children[r].destroy();
      (this.top.children.splice(e, n - e), (this.changed = !0));
    }
  }
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  syncToMarks(e, n, r, o) {
    let a = 0,
      i = this.stack.length >> 1,
      s = Math.min(i, e.length);
    for (
      ;
      a < s &&
      (a == i - 1 ? this.top : this.stack[(a + 1) << 1]).matchesMark(e[a]) &&
      e[a].type.spec.spanning !== !1;
    )
      a++;
    for (; a < i;)
      (this.destroyRest(),
        (this.top.dirty = br),
        (this.index = this.stack.pop()),
        (this.top = this.stack.pop()),
        i--);
    for (; i < e.length;) {
      this.stack.push(this.top, this.index + 1);
      let l = -1,
        u = this.top.children.length;
      o < this.preMatch.index && (u = Math.min(this.index + 3, u));
      for (let c = this.index; c < u; c++) {
        let d = this.top.children[c];
        if (d.matchesMark(e[i]) && !this.isLocked(d.dom)) {
          l = c;
          break;
        }
      }
      if (l < 0 && this.index < this.top.children.length) {
        let c = this.top.children[this.index];
        c instanceof Ei &&
          c.dirty != Fr &&
          c.mark.type == e[i].type &&
          c.spec.update &&
          !this.isLocked(c.dom) &&
          c.spec.update(e[i]) &&
          ((c.mark = e[i]), (l = this.index), (this.changed = !0));
      }
      if (l > -1)
        (l > this.index &&
          ((this.changed = !0), this.destroyBetween(this.index, l)),
          (this.top = this.top.children[this.index]));
      else {
        let c = Ei.create(this.top, e[i], n, r);
        (this.top.children.splice(this.index, 0, c),
          (this.top = c),
          (this.changed = !0));
      }
      ((this.index = 0), i++);
    }
  }
  findNodeMatch(e, n, r, o) {
    let a = -1,
      i;
    if (
      o >= this.preMatch.index &&
      (i = this.preMatch.matches[o - this.preMatch.index]).parent == this.top &&
      i.matchesNode(e, n, r)
    )
      a = this.top.children.indexOf(i, this.index);
    else
      for (
        let s = this.index, l = Math.min(this.top.children.length, s + 5);
        s < l;
        s++
      ) {
        let u = this.top.children[s];
        if (u.matchesNode(e, n, r) && !this.preMatch.matched.has(u)) {
          a = s;
          break;
        }
      }
    return a < 0 ? !1 : (this.destroyBetween(this.index, a), this.index++, !0);
  }
  updateNodeAt(e, n, r, o, a) {
    let i = this.top.children[o];
    return (
      i.dirty == Fr && i.dom == i.contentDOM && (i.dirty = Ci),
      i.update(e, n, r, a)
        ? (this.destroyBetween(this.index, o), this.index++, !0)
        : !1
    );
  }
  findIndexWithChild(e) {
    for (;;) {
      let n = e.parentNode;
      if (!n) return -1;
      if (n == this.top.contentDOM) {
        let r = e.pmViewDesc;
        if (r) {
          for (let o = this.index; o < this.top.children.length; o++)
            if (this.top.children[o] == r) return o;
        }
        return -1;
      }
      e = n;
    }
  }
  updateNextNode(e, n, r, o, a, i) {
    for (let s = this.index; s < this.top.children.length; s++) {
      let l = this.top.children[s];
      if (l instanceof Ta) {
        let u = this.preMatch.matched.get(l);
        if (u != null && u != a) return !1;
        let c = l.dom,
          d,
          f =
            this.isLocked(c) &&
            !(
              e.isText &&
              l.node &&
              l.node.isText &&
              l.nodeDOM.nodeValue == e.text &&
              l.dirty != Fr &&
              xp(n, l.outerDeco)
            );
        if (!f && l.update(e, n, r, o))
          return (
            this.destroyBetween(this.index, s),
            l.dom != c && (this.changed = !0),
            this.index++,
            !0
          );
        if (!f && (d = this.recreateWrapper(l, e, n, r, o, i)))
          return (
            this.destroyBetween(this.index, s),
            (this.top.children[this.index] = d),
            d.contentDOM &&
              ((d.dirty = Ci), d.updateChildren(o, i + 1), (d.dirty = br)),
            (this.changed = !0),
            this.index++,
            !0
          );
        break;
      }
    }
    return !1;
  }
  recreateWrapper(e, n, r, o, a, i) {
    if (
      e.dirty ||
      n.isAtom ||
      !e.children.length ||
      !e.node.content.eq(n.content) ||
      !xp(r, e.outerDeco) ||
      !o.eq(e.innerDeco)
    )
      return null;
    let s = Ta.create(this.top, n, r, o, a, i);
    if (s.contentDOM) {
      ((s.children = e.children), (e.children = []));
      for (let l of s.children) l.parent = s;
    }
    return (e.destroy(), s);
  }
  addNode(e, n, r, o, a) {
    let i = Ta.create(this.top, e, n, r, o, a);
    (i.contentDOM && i.updateChildren(o, a + 1),
      this.top.children.splice(this.index++, 0, i),
      (this.changed = !0));
  }
  placeWidget(e, n, r) {
    let o =
      this.index < this.top.children.length
        ? this.top.children[this.index]
        : null;
    if (
      o &&
      o.matchesWidget(e) &&
      (e == o.widget || !o.widget.type.toDOM.parentNode)
    )
      this.index++;
    else {
      let a = new yp(this.top, e, n, r);
      (this.top.children.splice(this.index++, 0, a), (this.changed = !0));
    }
  }
  addTextblockHacks() {
    let e = this.top.children[this.index - 1],
      n = this.top;
    for (; e instanceof Ei;) ((n = e), (e = n.children[n.children.length - 1]));
    (!e ||
      !(e instanceof bp) ||
      /\n$/.test(e.node.text) ||
      (this.view.requiresGeckoHackNode && /\s$/.test(e.node.text))) &&
      ((mn || en) &&
        e &&
        e.dom.contentEditable == "false" &&
        this.addHackNode("IMG", n),
      this.addHackNode("BR", this.top));
  }
  addHackNode(e, n) {
    if (
      n == this.top &&
      this.index < n.children.length &&
      n.children[this.index].matchesHack(e)
    )
      this.index++;
    else {
      let r = document.createElement(e);
      (e == "IMG" && ((r.className = "ProseMirror-separator"), (r.alt = "")),
        e == "BR" && (r.className = "ProseMirror-trailingBreak"));
      let o = new vp(this.top, [], r, null);
      (n != this.top
        ? n.children.push(o)
        : n.children.splice(this.index++, 0, o),
        (this.changed = !0));
    }
  }
  isLocked(e) {
    return (
      this.lock &&
      (e == this.lock || (me(e) && e.contains(this.lock.parentNode)))
    );
  }
};
function n2(t, e) {
  let n = e,
    r = n.children.length,
    o = t.childCount,
    a = new Map(),
    i = [];
  e: for (; o > 0;) {
    let s;
    for (;;)
      if (r) {
        let u = n.children[r - 1];
        if (u instanceof Ei) ((n = u), (r = u.children.length));
        else {
          ((s = u), r--);
          break;
        }
      } else {
        if (n == e) break e;
        ((r = n.parent.children.indexOf(n)), (n = n.parent));
      }
    let l = s.node;
    if (l) {
      if (l != t.child(o - 1)) break;
      (--o, a.set(s, o), i.push(s));
    }
  }
  return { index: o, matched: a, matches: i.reverse() };
}
function r2(t, e) {
  return t.type.side - e.type.side;
}
function o2(t, e, n, r) {
  let o = e.locals(t),
    a = 0;
  if (o.length == 0) {
    for (let u = 0; u < t.childCount; u++) {
      let c = t.child(u);
      (r(c, o, e.forChild(a, c), u), (a += c.nodeSize));
    }
    return;
  }
  let i = 0,
    s = [],
    l = null;
  for (let u = 0; ;) {
    let c, d;
    for (; i < o.length && o[i].to == a;) {
      let b = o[i++];
      b.widget && (c ? (d || (d = [c])).push(b) : (c = b));
    }
    if (c)
      if (d) {
        d.sort(r2);
        for (let b = 0; b < d.length; b++) n(d[b], u, !!l);
      } else n(c, u, !!l);
    let f, p;
    if (l) ((p = -1), (f = l), (l = null));
    else if (u < t.childCount) ((p = u), (f = t.child(u++)));
    else break;
    for (let b = 0; b < s.length; b++) s[b].to <= a && s.splice(b--, 1);
    for (; i < o.length && o[i].from <= a && o[i].to > a;) s.push(o[i++]);
    let h = a + f.nodeSize;
    if (f.isText) {
      let b = h;
      i < o.length && o[i].from < b && (b = o[i].from);
      for (let g = 0; g < s.length; g++) s[g].to < b && (b = s[g].to);
      b < h && ((l = f.cut(b - a)), (f = f.cut(0, b - a)), (h = b), (p = -1));
    } else for (; i < o.length && o[i].to < h;) i++;
    let m = f.isInline && !f.isLeaf ? s.filter((b) => !b.inline) : s.slice();
    (r(f, m, e.forChild(a, f), p), (a = h));
  }
}
function a2(t) {
  if (t.nodeName == "UL" || t.nodeName == "OL") {
    let e = t.style.cssText;
    ((t.style.cssText = e + "; list-style: square !important"),
      window.getComputedStyle(t).listStyle,
      (t.style.cssText = e));
  }
}
function i2(t, e, n, r) {
  for (let o = 0, a = 0; o < t.childCount && a <= r;) {
    let i = t.child(o++),
      s = a;
    if (((a += i.nodeSize), !i.isText)) continue;
    let l = i.text;
    for (; o < t.childCount;) {
      let u = t.child(o++);
      if (((a += u.nodeSize), !u.isText)) break;
      l += u.text;
    }
    if (a >= n) {
      if (a >= r && l.slice(r - e.length - s, r - s) == e) return r - e.length;
      let u = s < r ? l.lastIndexOf(e, r - s - 1) : -1;
      if (u >= 0 && u + e.length + s >= n) return s + u;
      if (
        n == r &&
        l.length >= r + e.length - s &&
        l.slice(r - s, r - s + e.length) == e
      )
        return r;
    }
  }
  return -1;
}
function Ib(t, e, n, r, o) {
  let a = [];
  for (let i = 0, s = 0; i < t.length; i++) {
    let l = t[i],
      u = s,
      c = (s += l.size);
    u >= n || c <= e
      ? a.push(l)
      : (u < e && a.push(l.slice(0, e - u, r)),
        o && (a.push(o), (o = void 0)),
        c > n && a.push(l.slice(n - u, l.size, r)));
  }
  return a;
}
function Bb(t, e = null) {
  let n = t.domSelectionRange(),
    r = t.state.doc;
  if (!n.focusNode) return null;
  let o = t.docView.nearestDesc(n.focusNode),
    a = o && o.size == 0,
    i = t.docView.posFromDOM(n.focusNode, n.focusOffset, 1);
  if (i < 0) return null;
  let s = r.resolve(i),
    l,
    u;
  if (Lp(n)) {
    for (l = i; o && !o.node;) o = o.parent;
    if (
      o &&
      o.node.isAtom &&
      pe.isSelectable(o.node) &&
      o.parent &&
      !(o.node.isInline && DP(n.focusNode, n.focusOffset, o.dom))
    ) {
      let d = o.posBefore;
      u = new pe(i == d ? s : r.resolve(d));
    } else if (
      tr &&
      e == "key" &&
      i > t.state.selection.to &&
      me(n.focusNode) &&
      n.focusOffset == n.focusNode.childNodes.length &&
      o &&
      o.posAtStart > t.state.selection.to
    )
      for (let d = n.focusNode; ; d = d.parentNode) {
        if (getComputedStyle(d).overflow != "visible") {
          u = ke.findFrom(r.resolve(o.posAtStart), 1);
          break;
        }
        if (d == o.dom || d.nextSibling || !d.parentNode || !me(d.parentNode))
          break;
      }
  } else {
    if (
      n instanceof t.dom.ownerDocument.defaultView.Selection &&
      n.rangeCount > 1
    ) {
      let d = i,
        f = i;
      for (let p = 0; p < n.rangeCount; p++) {
        let h = n.getRangeAt(p);
        ((d = Math.min(
          d,
          t.docView.posFromDOM(h.startContainer, h.startOffset, 1),
        )),
          (f = Math.max(
            f,
            t.docView.posFromDOM(h.endContainer, h.endOffset, -1),
          )));
      }
      if (d < 0) return null;
      (([l, i] = f == t.state.selection.anchor ? [f, d] : [d, f]),
        (s = r.resolve(i)));
    } else l = t.docView.posFromDOM(n.anchorNode, n.anchorOffset, 1);
    if (l < 0) return null;
  }
  let c = r.resolve(l);
  if (!u) {
    let d = e == "pointer" || (t.state.selection.head < s.pos && !a) ? 1 : -1;
    u = Fb(t, c, s, d);
  }
  return u;
}
function B1(t) {
  return t.editable
    ? t.hasFocus()
    : z1(t) && document.activeElement && document.activeElement.contains(t.dom);
}
function Ro(t, e = !1) {
  let n = t.state.selection;
  if ((F1(t, n), !B1(t))) return;
  let r = t.input.mouseDown;
  if (!e && en && r) {
    let o = t.domSelectionRange(),
      a = t.domObserver.currentSelection;
    if (
      o.anchorNode &&
      a.anchorNode &&
      Mi(o.anchorNode, o.anchorOffset, a.anchorNode, a.anchorOffset) &&
      r.delaySelUpdate()
    ) {
      t.domObserver.setCurSelection();
      return;
    }
  }
  if ((t.domObserver.disconnectSelection(), t.cursorWrapper)) l2(t);
  else {
    let { anchor: o, head: a } = n,
      i,
      s;
    (o1 &&
      !(n instanceof ue) &&
      (n.$from.parent.inlineContent || (i = a1(t, n.from)),
      !n.empty && !n.$from.parent.inlineContent && (s = a1(t, n.to))),
      t.docView.setSelection(o, a, t, e),
      o1 && (i && i1(i), s && i1(s)),
      n.visible
        ? t.dom.classList.remove("ProseMirror-hideselection")
        : (t.dom.classList.add("ProseMirror-hideselection"),
          "onselectionchange" in document && s2(t)));
  }
  (t.domObserver.setCurSelection(), t.domObserver.connectSelection());
}
var o1 = mn || (en && E1 < 63);
function a1(t, e) {
  let { node: n, offset: r } = t.docView.domFromPos(e, 0),
    o = r < n.childNodes.length ? n.childNodes[r] : null,
    a = r ? n.childNodes[r - 1] : null;
  if (mn && o && o.contentEditable == "false") return pb(o);
  if (
    (!o || o.contentEditable == "false") &&
    (!a || a.contentEditable == "false")
  ) {
    if (o) return pb(o);
    if (a) return pb(a);
  }
}
function pb(t) {
  return (
    (t.contentEditable = "true"),
    mn && t.draggable && ((t.draggable = !1), (t.wasDraggable = !0)),
    t
  );
}
function i1(t) {
  ((t.contentEditable = "false"),
    t.wasDraggable && ((t.draggable = !0), (t.wasDraggable = null)));
}
function s2(t) {
  let e = t.dom.ownerDocument;
  e.removeEventListener("selectionchange", t.input.hideSelectionGuard);
  let n = t.domSelectionRange(),
    r = n.anchorNode,
    o = n.anchorOffset;
  e.addEventListener(
    "selectionchange",
    (t.input.hideSelectionGuard = () => {
      (n.anchorNode != r || n.anchorOffset != o) &&
        (e.removeEventListener("selectionchange", t.input.hideSelectionGuard),
        setTimeout(() => {
          (!B1(t) || t.state.selection.visible) &&
            t.dom.classList.remove("ProseMirror-hideselection");
        }, 20));
    }),
  );
}
function l2(t) {
  let e = t.domSelection();
  if (!e) return;
  let n = t.cursorWrapper.dom,
    r = n.nodeName == "IMG";
  (r ? e.collapse(n.parentNode, Zt(n) + 1) : e.collapse(n, 0),
    !r &&
      !t.state.selection.visible &&
      qn &&
      La <= 11 &&
      ((n.disabled = !0), (n.disabled = !1)));
}
function F1(t, e) {
  if (e instanceof pe) {
    let n = t.docView.descAt(e.from);
    n != t.lastSelectedViewDesc &&
      (s1(t), n && n.selectNode(), (t.lastSelectedViewDesc = n));
  } else s1(t);
}
function s1(t) {
  t.lastSelectedViewDesc &&
    (t.lastSelectedViewDesc.parent && t.lastSelectedViewDesc.deselectNode(),
    (t.lastSelectedViewDesc = void 0));
}
function Fb(t, e, n, r) {
  return (
    t.someProp("createSelectionBetween", (o) => o(t, e, n)) ||
    ue.between(e, n, r)
  );
}
function l1(t) {
  return t.editable && !t.hasFocus() ? !1 : z1(t);
}
function z1(t) {
  let e = t.domSelectionRange();
  if (!e.anchorNode) return !1;
  try {
    return Ni(t.dom, e.anchorNode) && (t.editable || Ni(t.dom, e.focusNode));
  } catch {
    return !1;
  }
}
function c2(t) {
  let e = t.docView.domFromPos(t.state.selection.anchor, 0),
    n = t.domSelectionRange();
  return Mi(e.node, e.offset, n.anchorNode, n.anchorOffset);
}
function Eb(t, e) {
  let { $anchor: n, $head: r } = t.selection,
    o = e > 0 ? n.max(r) : n.min(r),
    a = o.parent.inlineContent
      ? o.depth
        ? t.doc.resolve(e > 0 ? o.after() : o.before())
        : null
      : o;
  return a && ke.findFrom(a, e);
}
function Ia(t, e) {
  return (t.dispatch(t.state.tr.setSelection(e).scrollIntoView()), !0);
}
function c1(t, e, n) {
  let r = t.state.selection;
  if (r instanceof ue)
    if (n.indexOf("s") > -1) {
      let { $head: o } = r,
        a = o.textOffset ? null : e < 0 ? o.nodeBefore : o.nodeAfter;
      if (!a || a.isText || !a.isLeaf) return !1;
      let i = t.state.doc.resolve(o.pos + a.nodeSize * (e < 0 ? -1 : 1));
      return Ia(t, new ue(r.$anchor, i));
    } else if (r.empty) {
      if (t.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let o = Eb(t.state, e);
        return o && o instanceof pe ? Ia(t, o) : !1;
      } else if (!yr || n.indexOf("m") < 0) {
        let o = r.$head,
          a = o.textOffset ? null : e < 0 ? o.nodeBefore : o.nodeAfter,
          i;
        if (!a || a.isText) return !1;
        let s = e < 0 ? o.pos - a.nodeSize : o.pos;
        return a.isAtom || ((i = t.docView.descAt(s)) && !i.contentDOM)
          ? pe.isSelectable(a)
            ? Ia(t, new pe(e < 0 ? t.state.doc.resolve(o.pos - a.nodeSize) : o))
            : Ia(t, new ue(t.state.doc.resolve(e < 0 ? s : s + a.nodeSize)))
          : !1;
      }
    } else return !1;
  else {
    if (r instanceof pe && r.node.isInline)
      return Ia(t, new ue(e > 0 ? r.$to : r.$from));
    {
      let o = Eb(t.state, e);
      return o ? Ia(t, o) : !1;
    }
  }
}
function Iu(t, e) {
  let n = t.pmViewDesc;
  return n
    ? n.size == 0 && (e < 0 || t.nextSibling || t.nodeName != "BR")
    : me(t) && t.contentEditable == "false";
}
function Ys(t, e) {
  return e < 0 ? u2(t) : d2(t);
}
function u2(t) {
  let e = t.domSelectionRange(),
    n = e.focusNode,
    r = e.focusOffset;
  if (!n) return;
  let o,
    a,
    i = !1;
  for (tr && me(n) && r < hn(n) && Iu(n.childNodes[r], -1) && (i = !0); ;)
    if (r > 0) {
      if (!me(n)) break;
      let s = n.childNodes[r - 1];
      if (Iu(s, -1)) ((o = n), (a = --r));
      else if ($t(s)) ((n = s), (r = n.nodeValue.length));
      else break;
    } else {
      if (U1(n)) break;
      {
        let s = n.previousSibling;
        for (; s && Iu(s, -1);)
          ((o = n.parentNode), (a = Zt(s)), (s = s.previousSibling));
        if (s) ((n = s), (r = hn(n)));
        else {
          if (((n = n.parentNode), n == t.dom)) break;
          r = 0;
        }
      }
    }
  i ? Lb(t, n, r) : o && Lb(t, o, a);
}
function d2(t) {
  let e = t.domSelectionRange(),
    n = e.focusNode,
    r = e.focusOffset;
  if (!n) return;
  let o = hn(n),
    a,
    i;
  for (;;)
    if (r < o) {
      if (!me(n)) break;
      let s = n.childNodes[r];
      if (Iu(s, 1)) ((a = n), (i = ++r));
      else break;
    } else {
      if (U1(n)) break;
      {
        let s = n.nextSibling;
        for (; s && Iu(s, 1);)
          ((a = s.parentNode), (i = Zt(s) + 1), (s = s.nextSibling));
        if (s) ((n = s), (r = 0), (o = hn(n)));
        else {
          if (((n = n.parentNode), n == t.dom)) break;
          r = o = 0;
        }
      }
    }
  a && Lb(t, a, i);
}
function U1(t) {
  let e = t.pmViewDesc;
  return e && e.node && e.node.isBlock;
}
function f2(t, e) {
  for (; t && e == t.childNodes.length && !Nu(t);)
    ((e = Zt(t) + 1), (t = t.parentNode));
  for (; t && e < t.childNodes.length;) {
    let n = t.childNodes[e];
    if ($t(n)) return n;
    if (me(n) && n.contentEditable == "false") break;
    ((t = n), (e = 0));
  }
}
function p2(t, e) {
  for (; t && !e && !Nu(t);) ((e = Zt(t)), (t = t.parentNode));
  for (; t && e;) {
    let n = t.childNodes[e - 1];
    if ($t(n)) return n;
    if (me(n) && n.contentEditable == "false") break;
    ((t = n), (e = t.childNodes.length));
  }
}
function Lb(t, e, n) {
  if (!$t(e)) {
    let i, s;
    (s = f2(e, n))
      ? ((e = s), (n = 0))
      : (i = p2(e, n)) && ((e = i), (n = i.nodeValue.length));
  }
  let r = t.domSelection(),
    o = t.domSelectionRange();
  if (!r) return;
  (Lp(o)
    ? r.collapse(e, n)
    : r.extend && (r.collapse(o.anchorNode, o.anchorOffset), r.extend(e, n)),
    t.domObserver.setCurSelection());
  let { state: a } = t;
  setTimeout(() => {
    t.state == a && Ro(t);
  }, 50);
}
function u1(t, e) {
  let n = t.state.doc.resolve(e);
  if (!(en || L1) && n.parent.inlineContent) {
    let a = t.coordsAtPos(e);
    if (e > n.start()) {
      let i = t.coordsAtPos(e - 1),
        s = (i.top + i.bottom) / 2;
      if (s > a.top && s < a.bottom && Math.abs(i.left - a.left) > 1)
        return i.left < a.left ? "ltr" : "rtl";
    }
    if (e < n.end()) {
      let i = t.coordsAtPos(e + 1),
        s = (i.top + i.bottom) / 2;
      if (s > a.top && s < a.bottom && Math.abs(i.left - a.left) > 1)
        return i.left > a.left ? "ltr" : "rtl";
    }
  }
  let r = t.dom;
  for (let a = n.depth; a > 0; a--)
    if (n.node(a).isBlock) {
      r = t.nodeDOM(n.before(a)) || r;
      break;
    }
  return getComputedStyle(r).direction == "rtl" ? "rtl" : "ltr";
}
function d1(t, e, n) {
  let r = t.state.selection;
  if (
    (r instanceof ue && !r.empty) ||
    n.indexOf("s") > -1 ||
    (yr && n.indexOf("m") > -1)
  )
    return !1;
  let { $from: o, $to: a } = r;
  if (!o.parent.inlineContent || t.endOfTextblock(e < 0 ? "up" : "down")) {
    let i = Eb(t.state, e);
    if (i && i instanceof pe) return Ia(t, i);
  }
  if (!o.parent.inlineContent) {
    let i = e < 0 ? o : a,
      s = r instanceof En ? ke.near(i, e) : ke.findFrom(i, e);
    return s ? Ia(t, s) : !1;
  }
  return !1;
}
function f1(t, e) {
  if (!(t.state.selection instanceof ue)) return !0;
  let { $head: n, $anchor: r, empty: o } = t.state.selection;
  if (!n.sameParent(r)) return !0;
  if (!o) return !1;
  if (t.endOfTextblock(e > 0 ? "forward" : "backward")) return !0;
  let a = !n.textOffset && (e < 0 ? n.nodeBefore : n.nodeAfter);
  if (a && !a.isText) {
    let i = t.state.tr;
    return (
      e < 0
        ? i.delete(n.pos - a.nodeSize, n.pos)
        : i.delete(n.pos, n.pos + a.nodeSize),
      t.dispatch(i),
      !0
    );
  }
  return !1;
}
function p1(t, e, n) {
  (t.domObserver.stop(), (e.contentEditable = n), t.domObserver.start());
}
function h2(t) {
  if (!mn || t.state.selection.$head.parentOffset > 0) return !1;
  let { focusNode: e, focusOffset: n } = t.domSelectionRange();
  if (
    e &&
    me(e) &&
    n == 0 &&
    e.firstChild &&
    me(e.firstChild) &&
    e.firstChild.contentEditable == "false"
  ) {
    let r = e.firstChild;
    (p1(t, r, "true"), setTimeout(() => p1(t, r, "false"), 20));
  }
  return !1;
}
function m2(t) {
  let e = "";
  return (
    t.ctrlKey && (e += "c"),
    t.metaKey && (e += "m"),
    t.altKey && (e += "a"),
    t.shiftKey && (e += "s"),
    e
  );
}
function g2(t, e) {
  let n = e.keyCode,
    r = m2(e);
  if (n == 8 || (yr && n == 72 && r == "c")) return f1(t, -1) || Ys(t, -1);
  if ((n == 46 && !e.shiftKey) || (yr && n == 68 && r == "c"))
    return f1(t, 1) || Ys(t, 1);
  if (n == 13 || n == 27) return !0;
  if (n == 37 || (yr && n == 66 && r == "c")) {
    let o = n == 37 ? (u1(t, t.state.selection.from) == "ltr" ? -1 : 1) : -1;
    return c1(t, o, r) || Ys(t, o);
  } else if (n == 39 || (yr && n == 70 && r == "c")) {
    let o = n == 39 ? (u1(t, t.state.selection.from) == "ltr" ? 1 : -1) : 1;
    return c1(t, o, r) || Ys(t, o);
  } else {
    if (n == 38 || (yr && n == 80 && r == "c"))
      return d1(t, -1, r) || Ys(t, -1);
    if (n == 40 || (yr && n == 78 && r == "c"))
      return h2(t) || d1(t, 1, r) || Ys(t, 1);
    if (r == (yr ? "m" : "c") && (n == 66 || n == 73 || n == 89 || n == 90))
      return !0;
  }
  return !1;
}
function zb(t, e) {
  t.someProp("transformCopied", (p) => {
    e = p(e, t);
  });
  let n = [],
    { content: r, openStart: o, openEnd: a } = e;
  for (; o > 1 && a > 1 && r.childCount == 1 && r.firstChild.childCount == 1;) {
    (o--, a--);
    let p = r.firstChild;
    (n.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null),
      (r = p.content));
  }
  let i = t.someProp("clipboardSerializer") || Io.fromSchema(t.state.schema),
    s = j1(),
    l = s.createElement("div");
  l.appendChild(i.serializeFragment(r, { document: s }));
  let u = l.firstChild,
    c,
    d = 0;
  for (; u && me(u) && (c = V1[u.nodeName.toLowerCase()]);) {
    for (let p = c.length - 1; p >= 0; p--) {
      let h = s.createElement(c[p]);
      for (; l.firstChild;) h.appendChild(l.firstChild);
      (l.appendChild(h), d++);
    }
    u = l.firstChild;
  }
  u &&
    me(u) &&
    u.setAttribute(
      "data-pm-slice",
      `${o} ${a}${d ? ` -${d}` : ""} ${JSON.stringify(n)}`,
    );
  let f =
    t.someProp("clipboardTextSerializer", (p) => p(e, t)) ||
    e.content.textBetween(
      0,
      e.content.size,
      `

`,
    );
  return { dom: l, text: f, slice: e };
}
function H1(t, e, n, r, o) {
  let a = o.parent.type.spec.code,
    i,
    s;
  if (!n && !e) return null;
  let l = !!e && (r || a || !n);
  if (l) {
    if (
      (t.someProp("transformPastedText", (f) => {
        e = f(e, a || r, t);
      }),
      a)
    )
      return (
        (s = new re(
          U.from(
            t.state.schema.text(
              e.replace(
                /\r\n?/g,
                `
`,
              ),
            ),
          ),
          0,
          0,
        )),
        t.someProp("transformPasted", (f) => {
          s = f(s, t, !0);
        }),
        s
      );
    let d = t.someProp("clipboardTextParser", (f) => f(e, o, r, t));
    if (d) s = d;
    else {
      let f = o.marks(),
        { schema: p } = t.state,
        h = Io.fromSchema(p);
      ((i = document.createElement("div")),
        e.split(/(?:\r\n?|\n)+/).forEach((m) => {
          let b = i.appendChild(document.createElement("p"));
          m && b.appendChild(h.serializeNode(p.text(m, f)));
        }));
    }
  } else
    (t.someProp("transformPastedHTML", (d) => {
      n = d(n, t);
    }),
      (i = x2(n)),
      Tp && k2(i));
  let u = i && i.querySelector("[data-pm-slice]"),
    c =
      u &&
      /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(
        u.getAttribute("data-pm-slice") || "",
      );
  if (c && c[3])
    for (let d = +c[3]; d > 0; d--) {
      let f = i.firstChild;
      for (; f && !me(f);) f = f.nextSibling;
      if (!f) break;
      i = f;
    }
  if (
    (s ||
      (s = (
        t.someProp("clipboardParser") ||
        t.someProp("domParser") ||
        Co.fromSchema(t.state.schema)
      ).parseSlice(i, {
        preserveWhitespace: !!(l || c),
        context: o,
        ruleFromNode(f) {
          return f.nodeName == "BR" &&
            !f.nextSibling &&
            f.parentNode &&
            !y2.test(f.parentNode.nodeName)
            ? { ignore: !0 }
            : null;
        },
      })),
    c)
  )
    s = S2(h1(s, +c[1], +c[2]), c[4]);
  else if (((s = re.maxOpen(b2(s.content, o), !0)), s.openStart || s.openEnd)) {
    let d = 0,
      f = 0;
    for (
      let p = s.content.firstChild;
      d < s.openStart && !p.type.spec.isolating;
      d++, p = p.firstChild
    );
    for (
      let p = s.content.lastChild;
      f < s.openEnd && !p.type.spec.isolating;
      f++, p = p.lastChild
    );
    s = h1(s, d, f);
  }
  return (
    t.someProp("transformPasted", (d) => {
      s = d(s, t, l);
    }),
    s
  );
}
var y2 =
  /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function b2(t, e) {
  if (t.childCount < 2) return t;
  for (let n = e.depth; n >= 0; n--) {
    let o = e.node(n).contentMatchAt(e.index(n)),
      a,
      i = [];
    if (
      (t.forEach((s) => {
        if (!i) return;
        let l = o.findWrapping(s.type),
          u;
        if (!l) return (i = null);
        if ((u = i.length && a.length && q1(l, a, s, i[i.length - 1], 0)))
          i[i.length - 1] = u;
        else {
          i.length && (i[i.length - 1] = W1(i[i.length - 1], a.length));
          let c = $1(s, l);
          (i.push(c), (o = o.matchType(c.type)), (a = l));
        }
      }),
      i)
    )
      return U.from(i);
  }
  return t;
}
function $1(t, e, n = 0) {
  for (let r = e.length - 1; r >= n; r--) t = e[r].create(null, U.from(t));
  return t;
}
function q1(t, e, n, r, o) {
  if (o < t.length && o < e.length && t[o] == e[o]) {
    let a = q1(t, e, n, r.lastChild, o + 1);
    if (a) return r.copy(r.content.replaceChild(r.childCount - 1, a));
    if (
      r
        .contentMatchAt(r.childCount)
        .matchType(o == t.length - 1 ? n.type : t[o + 1])
    )
      return r.copy(r.content.append(U.from($1(n, t, o + 1))));
  }
}
function W1(t, e) {
  if (e == 0) return t;
  let n = t.content.replaceChild(t.childCount - 1, W1(t.lastChild, e - 1)),
    r = t.contentMatchAt(t.childCount).fillBefore(U.empty, !0);
  return t.copy(n.append(r));
}
function Tb(t, e, n, r, o, a) {
  let i = e < 0 ? t.firstChild : t.lastChild,
    s = i.content;
  return (
    t.childCount > 1 && (a = 0),
    o < r - 1 && (s = Tb(s, e, n, r, o + 1, a)),
    o >= n &&
      (s =
        e < 0
          ? i
              .contentMatchAt(0)
              .fillBefore(s, a <= o)
              .append(s)
          : s.append(i.contentMatchAt(i.childCount).fillBefore(U.empty, !0))),
    t.replaceChild(e < 0 ? 0 : t.childCount - 1, i.copy(s))
  );
}
function h1(t, e, n) {
  return (
    e < t.openStart &&
      (t = new re(
        Tb(t.content, -1, e, t.openStart, 0, t.openEnd),
        e,
        t.openEnd,
      )),
    n < t.openEnd &&
      (t = new re(Tb(t.content, 1, n, t.openEnd, 0, 0), t.openStart, n)),
    t
  );
}
var V1 = {
  thead: ["table"],
  tbody: ["table"],
  tfoot: ["table"],
  caption: ["table"],
  colgroup: ["table"],
  col: ["table", "colgroup"],
  tr: ["table", "tbody"],
  td: ["table", "tbody", "tr"],
  th: ["table", "tbody", "tr"],
};
function j1() {
  return document.implementation.createHTMLDocument("title");
}
var wu = null;
function v2(t) {
  let e = window.trustedTypes;
  if (!e) return t;
  if (!wu) {
    if ((wu = e.defaultPolicy))
      try {
        return wu.createHTML(t);
      } catch {}
    wu = e.createPolicy("ProseMirrorClipboard", { createHTML: (n) => n });
  }
  return wu.createHTML(t);
}
function x2(t) {
  let e = /^(\s*<meta [^>]*>)*/.exec(t);
  e && (t = t.slice(e[0].length));
  let n = j1(),
    r = n.body,
    o = /<([a-z][^>\s]+)/i.exec(t),
    a;
  if (
    ((a = o && V1[o[1].toLowerCase()]) &&
      (t =
        a.map((i) => "<" + i + ">").join("") +
        t +
        a
          .map((i) => "</" + i + ">")
          .reverse()
          .join("")),
    (r.innerHTML = v2(t)),
    a)
  )
    for (let i = 0; i < a.length; i++) r = r.querySelector(a[i]) || r;
  for (let i = 0; i < n.styleSheets.length; i++) {
    let s = n.styleSheets[i];
    for (let l = 0; l < s.rules.length; l++) {
      let u = s.rules[l];
      if (u instanceof CSSStyleRule) {
        let c = r.querySelectorAll(u.selectorText);
        for (let d = 0; d < c.length; d++)
          c[d].style.cssText += u.style.cssText;
      }
    }
  }
  return r;
}
function k2(t) {
  let e = t.querySelectorAll(
    en ? "span:not([class]):not([style])" : "span.Apple-converted-space",
  );
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    r.childNodes.length == 1 &&
      r.textContent == "\xA0" &&
      r.parentNode &&
      r.parentNode.replaceChild(t.ownerDocument.createTextNode(" "), r);
  }
}
function S2(t, e) {
  if (!t.size) return t;
  let n = t.content.firstChild.type.schema,
    r;
  try {
    r = JSON.parse(e);
  } catch {
    return t;
  }
  let { content: o, openStart: a, openEnd: i } = t;
  for (let s = r.length - 2; s >= 0; s -= 2) {
    let l = n.nodes[r[s]];
    if (!l || l.hasRequiredAttrs()) break;
    try {
      o = U.from(l.create(r[s + 1], o));
    } catch {
      break;
    }
    (a++, i++);
  }
  return new re(o, a, i);
}
var Ln = {},
  Tn = {},
  w2 = { touchstart: !0, touchmove: !0 },
  Ab = class {
    constructor() {
      ((this.shiftKey = !1),
        (this.mouseDown = null),
        (this.lastKeyCode = null),
        (this.lastKeyCodeTime = 0),
        (this.lastKeyDispatched = !1),
        (this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }),
        (this.lastSelectionOrigin = null),
        (this.lastSelectionTime = 0),
        (this.lastIOSEnter = 0),
        (this.lastIOSEnterFallbackTimeout = -1),
        (this.lastFocus = 0),
        (this.lastTouch = 0),
        (this.lastChromeDelete = 0),
        (this.composing = !1),
        (this.compositionNode = null),
        (this.composingTimeout = -1),
        (this.compositionNodes = []),
        (this.compositionEndedAt = -2e8),
        (this.compositionID = 1),
        (this.badSafariComposition = !1),
        (this.compositionPendingChanges = 0),
        (this.domChangeCount = 0),
        (this.eventHandlers = Object.create(null)),
        (this.hideSelectionGuard = null));
    }
  };
function C2(t) {
  for (let e in Ln) {
    let n = Ln[e];
    t.dom.addEventListener(
      e,
      (t.input.eventHandlers[e] = (r) => {
        E2(t, r) && !Ub(t, r) && (t.editable || !(r.type in Tn)) && n(t, r);
      }),
      w2[e] ? { passive: !0 } : void 0,
    );
  }
  (mn && t.dom.addEventListener("input", () => null), Mb(t));
}
function No(t, e) {
  ((t.input.lastSelectionOrigin = e), (t.input.lastSelectionTime = Date.now()));
}
function I2(t) {
  (t.input.mouseDown && t.input.mouseDown.done(), t.domObserver.stop());
  for (let e in t.input.eventHandlers)
    t.dom.removeEventListener(e, t.input.eventHandlers[e]);
  (clearTimeout(t.input.composingTimeout),
    clearTimeout(t.input.lastIOSEnterFallbackTimeout));
}
function Mb(t) {
  t.someProp("handleDOMEvents", (e) => {
    for (let n in e)
      t.input.eventHandlers[n] ||
        t.dom.addEventListener(n, (t.input.eventHandlers[n] = (r) => Ub(t, r)));
  });
}
function Ub(t, e) {
  return t.someProp("handleDOMEvents", (n) => {
    let r = n[e.type];
    return r ? r(t, e) || e.defaultPrevented : !1;
  });
}
function E2(t, e) {
  if (!e.bubbles) return !0;
  if (e.defaultPrevented) return !1;
  for (let n = e.target; n != t.dom; n = n.parentNode)
    if (!n || n.nodeType == 11 || (n.pmViewDesc && n.pmViewDesc.stopEvent(e)))
      return !1;
  return !0;
}
function L2(t, e) {
  !Ub(t, e) &&
    Ln[e.type] &&
    (t.editable || !(e.type in Tn)) &&
    Ln[e.type](t, e);
}
function Ea(t, e) {
  let { input: n } = t;
  return n.lastKeyDispatched || t.composing
    ? !1
    : ((n.lastKeyDispatched = !0),
      typeof e == "string" && (e = _P(e == "Backspace" ? 8 : 13, e)),
      t.someProp("handleKeyDown", (r) => r(t, e)));
}
Tn.keydown = (t, e) => {
  let n = e;
  if (
    ((t.input.shiftKey = n.keyCode == 16 || n.shiftKey),
    !X1(t) &&
      ((t.input.lastKeyCode = n.keyCode),
      (t.input.lastKeyCodeTime = Date.now()),
      (t.input.lastKeyDispatched = !1),
      !(Mo && en && n.keyCode == 13)))
  )
    if (
      (n.keyCode != 229 && t.domObserver.forceFlush(),
      tl && n.keyCode == 13 && !n.ctrlKey && !n.altKey && !n.metaKey)
    ) {
      let r = Date.now();
      ((t.input.lastIOSEnter = r),
        (t.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
          t.input.lastIOSEnter == r &&
            (Ea(t, "Enter"), (t.input.lastIOSEnter = 0));
        }, 200)));
    } else Ea(t, n) || g2(t, n) ? n.preventDefault() : No(t, "key");
};
Tn.keyup = (t, e) => {
  e.keyCode == 16 && (t.input.shiftKey = !1);
};
Tn.keypress = (t, e) => {
  let n = e;
  if (X1(t) || !n.charCode || (n.ctrlKey && !n.altKey) || (yr && n.metaKey))
    return;
  if (t.someProp("handleKeyPress", (o) => o(t, n))) {
    n.preventDefault();
    return;
  }
  let r = t.state.selection;
  if (!(r instanceof ue) || !r.$from.sameParent(r.$to)) {
    let o = String.fromCharCode(n.charCode),
      a = () => t.state.tr.insertText(o).scrollIntoView();
    (!/[\r\n]/.test(o) &&
      !t.someProp("handleTextInput", (i) =>
        i(t, r.$from.pos, r.$to.pos, o, a),
      ) &&
      t.dispatch(a()),
      n.preventDefault());
  }
};
function Ru(t) {
  return { left: t.clientX, top: t.clientY };
}
function T2(t, e) {
  let n = e.x - t.clientX,
    r = e.y - t.clientY;
  return n * n + r * r < 100;
}
function Hb(t, e, n, r, o) {
  if (r == -1) return !1;
  let a = t.state.doc.resolve(r);
  for (let i = a.depth + 1; i > 0; i--)
    if (
      t.someProp(e, (s) =>
        i > a.depth
          ? s(t, n, a.nodeAfter, a.before(i), o, !0)
          : s(t, n, a.node(i), a.before(i), o, !1),
      )
    )
      return !0;
  return !1;
}
function Ou(t, e, n) {
  if ((t.focused || t.focus(), t.state.selection.eq(e))) return;
  let r = t.state.tr.setSelection(e);
  (r.setMeta("pointer", !0), t.dispatch(r));
}
function A2(t, e) {
  if (e == -1) return !1;
  let n = t.state.doc.resolve(e),
    r = n.nodeAfter;
  return r && r.isAtom && pe.isSelectable(r) ? (Ou(t, new pe(n)), !0) : !1;
}
function M2(t, e) {
  if (e == -1) return !1;
  let n = t.state.selection,
    r,
    o;
  n instanceof pe && (r = n.node);
  let a = t.state.doc.resolve(e);
  for (let i = a.depth + 1; i > 0; i--) {
    let s = i > a.depth ? a.nodeAfter : a.node(i);
    if (pe.isSelectable(s)) {
      r &&
      n.$from.depth > 0 &&
      i >= n.$from.depth &&
      a.before(n.$from.depth + 1) == n.$from.pos
        ? (o = a.before(n.$from.depth))
        : (o = a.before(i));
      break;
    }
  }
  return o != null ? (Ou(t, pe.create(t.state.doc, o)), !0) : !1;
}
function N2(t, e, n, r, o) {
  return (
    Hb(t, "handleClickOn", e, n, r) ||
    t.someProp("handleClick", (a) => a(t, e, r)) ||
    (o ? M2(t, n) : A2(t, n))
  );
}
function R2(t, e, n, r) {
  return (
    Hb(t, "handleDoubleClickOn", e, n, r) ||
    t.someProp("handleDoubleClick", (o) => o(t, e, r))
  );
}
function O2(t, e, n, r) {
  return (
    Hb(t, "handleTripleClickOn", e, n, r) ||
    t.someProp("handleTripleClick", (o) => o(t, e, r)) ||
    P2(t, n, r)
  );
}
function P2(t, e, n) {
  if (n.button != 0) return !1;
  let r = K1(t, e, !0),
    o = t.state.doc;
  return r
    ? (Ou(t, r),
      r instanceof ue &&
        o.eq(t.state.doc) &&
        (t.input.mouseDown = new Rb(t, r)),
      !0)
    : !1;
}
function K1(t, e, n) {
  let r = t.state.doc;
  if (e == -1) return r.inlineContent ? ue.create(r, 0, r.content.size) : null;
  let o = r.resolve(e);
  for (let a = o.depth + 1; a > 0; a--) {
    let i = a > o.depth ? o.nodeAfter : o.node(a),
      s = o.before(a);
    if (i.inlineContent) return ue.create(r, s + 1, s + 1 + i.content.size);
    if (n && pe.isSelectable(i)) return pe.create(r, s);
  }
  return null;
}
function $b(t) {
  return Sp(t);
}
var G1 = yr ? "metaKey" : "ctrlKey";
Ln.mousedown = (t, e) => {
  let n = e;
  t.input.shiftKey = n.shiftKey;
  let r = $b(t),
    o = Date.now(),
    a = "singleClick";
  (o - t.input.lastClick.time < 500 &&
    T2(n, t.input.lastClick) &&
    !n[G1] &&
    t.input.lastClick.button == n.button &&
    (t.input.lastClick.type == "singleClick"
      ? (a = "doubleClick")
      : t.input.lastClick.type == "doubleClick" && (a = "tripleClick")),
    (t.input.lastClick = {
      time: o,
      x: n.clientX,
      y: n.clientY,
      type: a,
      button: n.button,
    }),
    t.input.mouseDown && t.input.mouseDown.done());
  let i = t.posAtCoords(Ru(n));
  i &&
    (a == "singleClick"
      ? (t.input.mouseDown = new Nb(t, i, n, !!r))
      : (a == "doubleClick" ? R2 : O2)(t, i.pos, i.inside, n)
        ? n.preventDefault()
        : No(t, "pointer"));
};
var kp = class {
    constructor(e) {
      ((this.view = e),
        (this.mightDrag = null),
        e.root.addEventListener("mouseup", (this.up = this.up.bind(this))),
        e.root.addEventListener(
          "mousemove",
          (this.move = this.move.bind(this)),
        ));
    }
    up(e) {
      this.done();
    }
    move(e) {
      e.buttons == 0 && this.done();
    }
    done() {
      (this.view.root.removeEventListener("mouseup", this.up),
        this.view.root.removeEventListener("mousemove", this.move),
        this.view.input.mouseDown == this &&
          (this.view.input.mouseDown = null));
    }
    delaySelUpdate() {
      return !1;
    }
  },
  Nb = class extends kp {
    constructor(e, n, r, o) {
      (super(e),
        (this.pos = n),
        (this.event = r),
        (this.flushed = o),
        (this.delayedSelectionSync = !1),
        (this.startDoc = e.state.doc),
        (this.selectNode = !!r[G1]),
        (this.allowDefault = r.shiftKey));
      let a, i;
      if (n.inside > -1) ((a = e.state.doc.nodeAt(n.inside)), (i = n.inside));
      else {
        let c = e.state.doc.resolve(n.pos);
        ((a = c.parent), (i = c.depth ? c.before() : 0));
      }
      let s = o ? null : r.target,
        l = s ? e.docView.nearestDesc(s, !0) : null;
      this.target = l && me(l.nodeDOM) ? l.nodeDOM : null;
      let { selection: u } = e.state;
      (r.button == 0 &&
        ((a.type.spec.draggable && a.type.spec.selectable !== !1) ||
          (u instanceof pe && u.from <= i && u.to > i)) &&
        (this.mightDrag = {
          node: a,
          pos: i,
          addAttr: !!(this.target && !this.target.draggable),
          setUneditable: !!(
            this.target &&
            tr &&
            !this.target.hasAttribute("contentEditable")
          ),
        }),
        this.target &&
          this.mightDrag &&
          (this.mightDrag.addAttr || this.mightDrag.setUneditable) &&
          (this.view.domObserver.stop(),
          this.mightDrag.addAttr && (this.target.draggable = !0),
          this.mightDrag.setUneditable &&
            setTimeout(() => {
              this.view.input.mouseDown == this &&
                this.target.setAttribute("contentEditable", "false");
            }, 20),
          this.view.domObserver.start()),
        No(e, "pointer"));
    }
    done() {
      (super.done(),
        this.mightDrag &&
          this.target &&
          (this.view.domObserver.stop(),
          this.mightDrag.addAttr && this.target.removeAttribute("draggable"),
          this.mightDrag.setUneditable &&
            this.target.removeAttribute("contentEditable"),
          this.view.domObserver.start()),
        this.delayedSelectionSync &&
          setTimeout(() => {
            this.view.isDestroyed || Ro(this.view);
          }));
    }
    up(e) {
      if ((this.done(), !this.view.dom.contains(e.target))) return;
      let n = this.pos;
      (this.view.state.doc != this.startDoc &&
        (n = this.view.posAtCoords(Ru(e))),
        this.updateAllowDefault(e),
        this.allowDefault || !n
          ? No(this.view, "pointer")
          : N2(this.view, n.pos, n.inside, e, this.selectNode)
            ? e.preventDefault()
            : e.button == 0 &&
                (this.flushed ||
                  (mn && this.mightDrag && !this.mightDrag.node.isAtom) ||
                  (en &&
                    !this.view.state.selection.visible &&
                    Math.min(
                      Math.abs(n.pos - this.view.state.selection.from),
                      Math.abs(n.pos - this.view.state.selection.to),
                    ) <= 2))
              ? (Ou(this.view, ke.near(this.view.state.doc.resolve(n.pos))),
                e.preventDefault())
              : No(this.view, "pointer"));
    }
    move(e) {
      (this.updateAllowDefault(e), No(this.view, "pointer"), super.move(e));
    }
    updateAllowDefault(e) {
      !this.allowDefault &&
        (Math.abs(this.event.x - e.clientX) > 4 ||
          Math.abs(this.event.y - e.clientY) > 4) &&
        (this.allowDefault = !0);
    }
    delaySelUpdate() {
      return this.allowDefault ? ((this.delayedSelectionSync = !0), !0) : !1;
    }
  },
  Rb = class extends kp {
    constructor(e, n) {
      (super(e), (this.startSelection = n), (this.startDoc = e.state.doc));
    }
    move(e) {
      if (
        e.buttons == 0 ||
        this.view.isDestroyed ||
        !this.view.state.doc.eq(this.startDoc)
      ) {
        this.done();
        return;
      }
      (e.preventDefault(), No(this.view, "pointer"));
      let n = this.view.posAtCoords(Ru(e)),
        r = n && K1(this.view, n.inside, !1);
      if (!r) return;
      let { doc: o } = this.view.state,
        a = this.startSelection,
        [i, s] = r.from < a.from ? [a.to, r.from] : [a.from, r.to];
      Ou(this.view, ue.create(o, i, s));
    }
  };
Ln.touchstart = (t) => {
  ((t.input.lastTouch = Date.now()), $b(t), No(t, "pointer"));
};
Ln.touchmove = (t) => {
  ((t.input.lastTouch = Date.now()), No(t, "pointer"));
};
Ln.contextmenu = (t) => $b(t);
function X1(t, e) {
  return t.composing
    ? !0
    : mn && Math.abs(Date.now() - t.input.compositionEndedAt) < 500
      ? ((t.input.compositionEndedAt = -2e8), !0)
      : !1;
}
var D2 = Mo ? 5e3 : -1;
Tn.compositionstart = Tn.compositionupdate = (t) => {
  if (!t.composing) {
    t.domObserver.flush();
    let { state: e } = t,
      n = e.selection.$to;
    if (
      e.selection instanceof ue &&
      e.selection.empty &&
      (e.storedMarks ||
        (!n.textOffset &&
          n.parentOffset &&
          n.nodeBefore.marks.some((r) => r.type.spec.inclusive === !1)) ||
        (en && L1 && _2(t)))
    )
      ((t.markCursor = t.state.storedMarks || n.marks()),
        Sp(t, !0),
        (t.markCursor = null));
    else if (
      (Sp(t, !e.selection.empty),
      tr &&
        e.selection.empty &&
        n.parentOffset &&
        !n.textOffset &&
        n.nodeBefore.marks.length)
    ) {
      let r = t.domSelectionRange();
      for (let o = r.focusNode, a = r.focusOffset; o && me(o) && a != 0;) {
        let i = a < 0 ? o.lastChild : o.childNodes[a - 1];
        if (!i) break;
        if ($t(i)) {
          let s = t.domSelection();
          s && s.collapse(i, i.nodeValue.length);
          break;
        } else ((o = i), (a = -1));
      }
    }
    t.input.composing = !0;
  }
  J1(t, D2);
};
function _2(t) {
  let { focusNode: e, focusOffset: n } = t.domSelectionRange();
  if (!e || !me(e) || n >= e.childNodes.length) return !1;
  let r = e.childNodes[n];
  return me(r) && r.contentEditable == "false";
}
Tn.compositionend = (t, e) => {
  t.composing &&
    ((t.input.composing = !1),
    (t.input.compositionEndedAt = Date.now()),
    (t.input.compositionPendingChanges = t.domObserver.pendingRecords().length
      ? t.input.compositionID
      : 0),
    (t.input.compositionNode = null),
    t.input.badSafariComposition
      ? t.domObserver.forceFlush()
      : t.input.compositionPendingChanges &&
        Promise.resolve().then(() => t.domObserver.flush()),
    t.input.compositionID++,
    J1(t, 20));
};
function J1(t, e) {
  (clearTimeout(t.input.composingTimeout),
    e > -1 && (t.input.composingTimeout = setTimeout(() => Sp(t), e)));
}
function Q1(t) {
  for (
    t.composing &&
    ((t.input.composing = !1), (t.input.compositionEndedAt = Date.now()));
    t.input.compositionNodes.length > 0;
  )
    t.input.compositionNodes.pop().markParentsDirty();
}
function B2(t) {
  let e = t.domSelectionRange();
  if (!e.focusNode) return null;
  let n = OP(e.focusNode, e.focusOffset),
    r = PP(e.focusNode, e.focusOffset);
  if (n && r && n != r) {
    let o = r.pmViewDesc,
      a = t.domObserver.lastChangedTextNode;
    if (n == a || r == a) return a;
    if (!o || !o.isText(r.nodeValue)) return r;
    if (t.input.compositionNode == r) {
      let i = n.pmViewDesc;
      if (!(!i || !i.isText(n.nodeValue))) return r;
    }
  }
  return n || r;
}
function Sp(t, e = !1) {
  if (!(Mo && t.domObserver.flushingSoon >= 0)) {
    if (
      (t.domObserver.forceFlush(), Q1(t), e || (t.docView && t.docView.dirty))
    ) {
      let n = Bb(t),
        r = t.state.selection;
      return (
        n && !n.eq(r)
          ? t.dispatch(t.state.tr.setSelection(n))
          : (t.markCursor || e) &&
              !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent
            ? t.dispatch(t.state.tr.deleteSelection())
            : t.updateState(t.state),
        !0
      );
    }
    return !1;
  }
}
function F2(t, e) {
  if (!t.dom.parentNode) return;
  let n = t.dom.parentNode.appendChild(document.createElement("div"));
  (n.appendChild(e),
    (n.style.cssText = "position: fixed; left: -10000px; top: 10px"));
  let r = getSelection(),
    o = document.createRange();
  (o.selectNodeContents(e),
    t.dom.blur(),
    r.removeAllRanges(),
    r.addRange(o),
    setTimeout(() => {
      (n.parentNode && n.parentNode.removeChild(n), t.focus());
    }, 50));
}
var Eu = (qn && La < 15) || (tl && zP < 604);
Ln.copy = Tn.cut = (t, e) => {
  let n = e,
    r = t.state.selection,
    o = n.type == "cut";
  if (r.empty) return;
  let a = Eu ? null : n.clipboardData,
    i = r.content(),
    { dom: s, text: l } = zb(t, i);
  (a
    ? (n.preventDefault(),
      a.clearData(),
      a.setData("text/html", s.innerHTML),
      a.setData("text/plain", l))
    : F2(t, s),
    o &&
      t.dispatch(
        t.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"),
      ));
};
function z2(t) {
  return t.openStart == 0 && t.openEnd == 0 && t.content.childCount == 1
    ? t.content.firstChild
    : null;
}
function U2(t, e) {
  if (!t.dom.parentNode) return;
  let n = t.input.shiftKey || t.state.selection.$from.parent.type.spec.code,
    r = t.dom.parentNode.appendChild(
      document.createElement(n ? "textarea" : "div"),
    );
  (n || (r.contentEditable = "true"),
    (r.style.cssText = "position: fixed; left: -10000px; top: 10px"),
    r.focus());
  let o = t.input.shiftKey && t.input.lastKeyCode != 45;
  setTimeout(() => {
    (t.focus(),
      r.parentNode && r.parentNode.removeChild(r),
      n ? Lu(t, r.value, null, o, e) : Lu(t, r.textContent, r.innerHTML, o, e));
  }, 50);
}
function Lu(t, e, n, r, o) {
  let a = H1(t, e, n, r, t.state.selection.$from);
  if (t.someProp("handlePaste", (l) => l(t, o, a || re.empty))) return !0;
  if (!a) return !1;
  let i = z2(a),
    s = i
      ? t.state.tr.replaceSelectionWith(i, r)
      : t.state.tr.replaceSelection(a);
  return (
    t.dispatch(
      s.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste"),
    ),
    !0
  );
}
function Y1(t) {
  let e = t.getData("text/plain") || t.getData("Text");
  if (e) return e;
  let n = t.getData("text/uri-list");
  return n ? n.replace(/\r?\n/g, " ") : "";
}
Tn.paste = (t, e) => {
  let n = e;
  if (t.composing && !Mo) return;
  let r = Eu ? null : n.clipboardData,
    o = t.input.shiftKey && t.input.lastKeyCode != 45;
  r && Lu(t, Y1(r), r.getData("text/html"), o, n)
    ? n.preventDefault()
    : U2(t, n);
};
var wp = class {
    constructor(e, n, r) {
      ((this.slice = e), (this.move = n), (this.node = r));
    }
  },
  H2 = yr ? "altKey" : "ctrlKey";
function Z1(t, e) {
  let n;
  return (
    t.someProp("dragCopies", (r) => {
      n = n || r(e);
    }),
    n != null ? !n : !e[H2]
  );
}
Ln.dragstart = (t, e) => {
  let n = e,
    r = t.input.mouseDown;
  if ((r && r.done(), !n.dataTransfer)) return;
  let o = t.state.selection,
    a = o.empty ? null : t.posAtCoords(Ru(n)),
    i;
  if (!(a && a.pos >= o.from && a.pos <= (o instanceof pe ? o.to - 1 : o.to))) {
    if (r && r.mightDrag) i = pe.create(t.state.doc, r.mightDrag.pos);
    else if (n.target && me(n.target)) {
      let d = t.docView.nearestDesc(n.target, !0);
      d &&
        d.node.type.spec.draggable &&
        d != t.docView &&
        (i = pe.create(t.state.doc, d.posBefore));
    }
  }
  let s = (i || t.state.selection).content(),
    { dom: l, text: u, slice: c } = zb(t, s);
  ((!n.dataTransfer.files.length || !en || E1 > 120) &&
    n.dataTransfer.clearData(),
    n.dataTransfer.setData(Eu ? "Text" : "text/html", l.innerHTML),
    (n.dataTransfer.effectAllowed = "copyMove"),
    Eu || n.dataTransfer.setData("text/plain", u),
    (t.dragging = new wp(c, Z1(t, n), i)));
};
Ln.dragend = (t) => {
  let e = t.dragging;
  window.setTimeout(() => {
    t.dragging == e && (t.dragging = null);
  }, 50);
};
Tn.dragover = Tn.dragenter = (t, e) => e.preventDefault();
Tn.drop = (t, e) => {
  try {
    $2(t, e, t.dragging);
  } finally {
    t.dragging = null;
  }
};
function $2(t, e, n) {
  if (!e.dataTransfer) return;
  let r = t.posAtCoords(Ru(e));
  if (!r) return;
  let o = t.state.doc.resolve(r.pos),
    a = n && n.slice;
  a
    ? t.someProp("transformPasted", (p) => {
        a = p(a, t, !1);
      })
    : (a = H1(
        t,
        Y1(e.dataTransfer),
        Eu ? null : e.dataTransfer.getData("text/html"),
        !1,
        o,
      ));
  let i = !!(n && Z1(t, e));
  if (t.someProp("handleDrop", (p) => p(t, e, a || re.empty, i))) {
    e.preventDefault();
    return;
  }
  if (!a) return;
  e.preventDefault();
  let s = a ? up(t.state.doc, o.pos, a) : o.pos;
  s == null && (s = o.pos);
  let l = t.state.tr;
  if (i) {
    let { node: p } = n;
    p ? p.replace(l) : l.deleteSelection();
  }
  let u = l.mapping.map(s),
    c = a.openStart == 0 && a.openEnd == 0 && a.content.childCount == 1,
    d = l.doc;
  if (
    (c
      ? l.replaceRangeWith(u, u, a.content.firstChild)
      : l.replaceRange(u, u, a),
    l.doc.eq(d))
  )
    return;
  let f = l.doc.resolve(u);
  if (
    c &&
    pe.isSelectable(a.content.firstChild) &&
    f.nodeAfter &&
    f.nodeAfter.sameMarkup(a.content.firstChild)
  )
    l.setSelection(new pe(f));
  else {
    let p = l.mapping.map(s);
    (l.mapping.maps[l.mapping.maps.length - 1].forEach((h, m, b, g) => (p = g)),
      l.setSelection(Fb(t, f, l.doc.resolve(p))));
  }
  (t.focus(), t.dispatch(l.setMeta("uiEvent", "drop")));
}
Ln.focus = (t) => {
  if (((t.input.lastFocus = Date.now()), !t.focused)) {
    (t.domObserver.stop(),
      t.dom.classList.add("ProseMirror-focused"),
      t.domObserver.start(),
      (t.focused = !0));
    let e = t.domSelectionRange();
    if (!t.domObserver.currentSelection.eq(e)) {
      let { focusNode: n, focusOffset: r } = e;
      setTimeout(() => {
        let o = t.domSelectionRange();
        o.focusNode == n &&
          o.focusOffset == r &&
          t.docView &&
          t.hasFocus() &&
          Ro(t);
      }, 20);
    }
  }
};
Ln.blur = (t, e) => {
  let n = e;
  t.focused &&
    (t.domObserver.stop(),
    t.dom.classList.remove("ProseMirror-focused"),
    t.domObserver.start(),
    n.relatedTarget &&
      t.dom.contains(n.relatedTarget) &&
      t.domObserver.currentSelection.clear(),
    (t.focused = !1));
};
Ln.beforeinput = (t, e) => {
  if (Mo && e.inputType == "deleteContentBackward") {
    t.domObserver.flushSoon();
    let { domChangeCount: r } = t.input;
    setTimeout(() => {
      if (
        t.input.domChangeCount != r ||
        t.domObserver.pendingRecords().length ||
        (t.dom.blur(), t.focus(), Ea(t, "Backspace"))
      )
        return;
      let { $cursor: o } = t.state.selection;
      o &&
        o.pos > 0 &&
        t.dispatch(t.state.tr.delete(o.pos - 1, o.pos).scrollIntoView());
    }, 50);
  }
};
for (let t in Tn) Ln[t] = Tn[t];
function Tu(t, e) {
  if (t == e) return !0;
  for (let n in t) if (t[n] !== e[n]) return !1;
  for (let n in e) if (!(n in t)) return !1;
  return !0;
}
var Au = class {
    constructor(e) {
      ((this.frag = e), (this.index = 0), (this.off = 0));
    }
    nodeAt(e) {
      for (; this.off <= e && this.index < this.frag.childCount;) {
        let n = this.frag.child(this.index);
        if (this.off == e) return n;
        ((this.off += n.nodeSize), this.index++);
      }
      return null;
    }
  },
  Cp = class t {
    constructor(e, n) {
      ((this.toDOM = e),
        (this.spec = n || Ti),
        (this.side = this.spec.side || 0));
    }
    map(e, n, r, o) {
      let { pos: a, deleted: i } = e.mapResult(
        n.from + o,
        this.side < 0 ? -1 : 1,
      );
      return i ? null : new An(a - r, a - r, this);
    }
    valid() {
      return !0;
    }
    eq(e) {
      return (
        this == e ||
        (e instanceof t &&
          ((this.spec.key && this.spec.key == e.spec.key) ||
            (this.toDOM == e.toDOM && Tu(this.spec, e.spec))))
      );
    }
    destroy(e) {
      this.spec.destroy && this.spec.destroy(e);
    }
  },
  Li = class t {
    constructor(e, n) {
      ((this.attrs = e), (this.spec = n || Ti));
    }
    map(e, n, r, o) {
      let a = e.map(n.from + o, this.spec.inclusiveStart ? -1 : 1) - r,
        i = e.map(n.to + o, this.spec.inclusiveEnd ? 1 : -1) - r;
      return a >= i ? null : new An(a, i, this);
    }
    valid(e, n) {
      return n.from < n.to;
    }
    eq(e) {
      return (
        this == e ||
        (e instanceof t && Tu(this.attrs, e.attrs) && Tu(this.spec, e.spec))
      );
    }
    static is(e) {
      return e.type instanceof t;
    }
    destroy() {}
  },
  Ob = class t {
    constructor(e, n) {
      ((this.attrs = e), (this.spec = n || Ti));
    }
    map(e, n, r, o) {
      let a = e.mapResult(n.from + o, 1);
      if (a.deleted) return null;
      let i = e.mapResult(n.to + o, -1);
      return i.deleted || i.pos <= a.pos
        ? null
        : new An(a.pos - r, i.pos - r, this);
    }
    valid(e, n, r) {
      let o = r.nodeAt(n.from);
      return !!o && !o.isText && n.from + o.nodeSize == n.to;
    }
    eq(e) {
      return (
        this == e ||
        (e instanceof t && Tu(this.attrs, e.attrs) && Tu(this.spec, e.spec))
      );
    }
    destroy() {}
  },
  An = class t {
    constructor(e, n, r) {
      ((this.from = e), (this.to = n), (this.type = r));
    }
    copy(e, n) {
      return new t(e, n, this.type);
    }
    eq(e, n = 0) {
      return (
        this.type.eq(e.type) && this.from + n == e.from && this.to + n == e.to
      );
    }
    map(e, n, r) {
      return this.type.map(e, this, n, r);
    }
    static widget(e, n, r) {
      return new t(e, e, new Cp(n, r));
    }
    static inline(e, n, r, o) {
      return new t(e, n, new Li(r, o));
    }
    static node(e, n, r, o) {
      return new t(e, n, new Ob(r, o));
    }
    get spec() {
      return this.type.spec;
    }
    get inline() {
      return this.type instanceof Li;
    }
    get widget() {
      return this.type instanceof Cp;
    }
  },
  Zs = [],
  Ti = {},
  je = class t {
    constructor(e, n) {
      ((this.local = e.length ? e : Zs), (this.children = n.length ? n : Zs));
    }
    static create(e, n) {
      return n.length ? Ep(n, e, 0, Ti) : pn;
    }
    find(e, n, r) {
      let o = [];
      return (this.findInner(e ?? 0, n ?? 1e9, o, 0, r), o);
    }
    findInner(e, n, r, o, a) {
      for (let i = 0; i < this.local.length; i++) {
        let s = this.local[i];
        s.from <= n &&
          s.to >= e &&
          (!a || a(s.spec)) &&
          r.push(s.copy(s.from + o, s.to + o));
      }
      for (let i = 0; i < this.children.length; i += 3)
        if (this.children[i] < n && this.children[i + 1] > e) {
          let s = this.children[i] + 1;
          this.children[i + 2].findInner(e - s, n - s, r, o + s, a);
        }
    }
    map(e, n, r) {
      return this == pn || e.maps.length == 0
        ? this
        : this.mapInner(e, n, 0, 0, r || Ti);
    }
    mapInner(e, n, r, o, a) {
      let i;
      if (this.local.length) {
        let s = new Au(n.content);
        for (let l = 0; l < this.local.length; l++) {
          let u = this.local[l].map(e, r, o);
          u && u.type.valid(n, u, s)
            ? (i || (i = [])).push(u)
            : a.onRemove && a.onRemove(this.local[l].spec);
        }
      }
      return this.children.length
        ? q2(this.children, i || [], e, n, r, o, a)
        : i
          ? new t(i.sort(Ai), Zs)
          : pn;
    }
    add(e, n) {
      return n.length
        ? this == pn
          ? t.create(e, n)
          : this.addInner(e, n, 0)
        : this;
    }
    addInner(e, n, r) {
      let o,
        a = 0;
      e.forEach((s, l) => {
        let u = l + r,
          c;
        if ((c = tI(n, s, u))) {
          for (o || (o = this.children.slice()); a < o.length && o[a] < l;)
            a += 3;
          (o[a] == l
            ? (o[a + 2] = o[a + 2].addInner(s, c, u + 1))
            : o.splice(a, 0, l, l + s.nodeSize, Ep(c, s, u + 1, Ti)),
            (a += 3));
        }
      });
      let i = eI(a ? nI(n) : n, -r);
      if (i.length) {
        let s = new Au(e.content);
        for (let l = 0; l < i.length; l++)
          i[l].type.valid(e, i[l], s) || i.splice(l--, 1);
      }
      return new t(
        i.length ? this.local.concat(i).sort(Ai) : this.local,
        o || this.children,
      );
    }
    remove(e) {
      return e.length == 0 || this == pn ? this : this.removeInner(e, 0);
    }
    removeInner(e, n) {
      let r = this.children,
        o = this.local;
      for (let a = 0; a < r.length; a += 3) {
        let i,
          s = r[a] + n,
          l = r[a + 1] + n;
        for (let c = 0, d; c < e.length; c++)
          (d = e[c]) &&
            d.from > s &&
            d.to < l &&
            ((e[c] = null), (i || (i = [])).push(d));
        if (!i) continue;
        r == this.children && (r = this.children.slice());
        let u = r[a + 2].removeInner(i, s + 1);
        u != pn ? (r[a + 2] = u) : (r.splice(a, 3), (a -= 3));
      }
      if (o.length) {
        for (let a = 0, i; a < e.length; a++)
          if ((i = e[a]))
            for (let s = 0; s < o.length; s++)
              o[s].eq(i, n) &&
                (o == this.local && (o = this.local.slice()), o.splice(s--, 1));
      }
      return r == this.children && o == this.local
        ? this
        : o.length || r.length
          ? new t(o, r)
          : pn;
    }
    forChild(e, n) {
      if (this == pn) return this;
      if (n.isLeaf) return t.empty;
      let r, o;
      for (let s = 0; s < this.children.length; s += 3)
        if (this.children[s] >= e) {
          this.children[s] == e && (r = this.children[s + 2]);
          break;
        }
      let a = e + 1,
        i = a + n.content.size;
      for (let s = 0; s < this.local.length; s++) {
        let l = this.local[s];
        if (l.from < i && l.to > a && l.type instanceof Li) {
          let u = Math.max(a, l.from) - a,
            c = Math.min(i, l.to) - a;
          u < c && (o || (o = [])).push(l.copy(u, c));
        }
      }
      if (o) {
        let s = new t(o.sort(Ai), Zs);
        return r ? new Ip([s, r]) : s;
      }
      return r || pn;
    }
    eq(e) {
      if (this == e) return !0;
      if (
        !(e instanceof t) ||
        this.local.length != e.local.length ||
        this.children.length != e.children.length
      )
        return !1;
      for (let n = 0; n < this.local.length; n++)
        if (!this.local[n].eq(e.local[n])) return !1;
      for (let n = 0; n < this.children.length; n += 3)
        if (
          this.children[n] != e.children[n] ||
          this.children[n + 1] != e.children[n + 1] ||
          !this.children[n + 2].eq(e.children[n + 2])
        )
          return !1;
      return !0;
    }
    locals(e) {
      return qb(this.localsInner(e));
    }
    localsInner(e) {
      if (this == pn) return Zs;
      if (e.inlineContent || !this.local.some(Li.is)) return this.local;
      let n = [];
      for (let r = 0; r < this.local.length; r++)
        this.local[r].type instanceof Li || n.push(this.local[r]);
      return n;
    }
    forEachSet(e) {
      e(this);
    }
  };
je.empty = new je([], []);
je.removeOverlap = qb;
var pn = je.empty,
  Ip = class t {
    constructor(e) {
      this.members = e;
    }
    map(e, n) {
      let r = this.members.map((o) => o.map(e, n, Ti));
      return t.from(r);
    }
    forChild(e, n) {
      if (n.isLeaf) return je.empty;
      let r = [];
      for (let o = 0; o < this.members.length; o++) {
        let a = this.members[o].forChild(e, n);
        a != pn && (a instanceof t ? (r = r.concat(a.members)) : r.push(a));
      }
      return t.from(r);
    }
    eq(e) {
      if (!(e instanceof t) || e.members.length != this.members.length)
        return !1;
      for (let n = 0; n < this.members.length; n++)
        if (!this.members[n].eq(e.members[n])) return !1;
      return !0;
    }
    locals(e) {
      let n,
        r = !0;
      for (let o = 0; o < this.members.length; o++) {
        let a = this.members[o].localsInner(e);
        if (a.length)
          if (!n) n = a;
          else {
            r && ((n = n.slice()), (r = !1));
            for (let i = 0; i < a.length; i++) n.push(a[i]);
          }
      }
      return n ? qb(r ? n : n.sort(Ai)) : Zs;
    }
    static from(e) {
      switch (e.length) {
        case 0:
          return pn;
        case 1:
          return e[0];
        default:
          return new t(
            e.every((n) => n instanceof je)
              ? e
              : e.reduce(
                  (n, r) => n.concat(r instanceof je ? r : r.members),
                  [],
                ),
          );
      }
    }
    forEachSet(e) {
      for (let n = 0; n < this.members.length; n++)
        this.members[n].forEachSet(e);
    }
  };
function q2(t, e, n, r, o, a, i) {
  let s = t.slice();
  for (let u = 0, c = a; u < n.maps.length; u++) {
    let d = 0;
    (n.maps[u].forEach((f, p, h, m) => {
      let b = m - h - (p - f);
      for (let g = 0; g < s.length; g += 3) {
        let v = s[g + 1];
        if (v < 0 || f > v + c - d) continue;
        let x = s[g] + c - d;
        p >= x
          ? (s[g + 1] = f <= x ? -2 : -1)
          : f >= c && b && ((s[g] += b), (s[g + 1] += b));
      }
      d += b;
    }),
      (c = n.maps[u].map(c, -1)));
  }
  let l = !1;
  for (let u = 0; u < s.length; u += 3)
    if (s[u + 1] < 0) {
      if (s[u + 1] == -2) {
        ((l = !0), (s[u + 1] = -1));
        continue;
      }
      let c = n.map(t[u] + a),
        d = c - o;
      if (d < 0 || d >= r.content.size) {
        l = !0;
        continue;
      }
      let f = n.map(t[u + 1] + a, -1),
        p = f - o,
        { index: h, offset: m } = r.content.findIndex(d),
        b = r.maybeChild(h);
      if (b && m == d && m + b.nodeSize == p) {
        let g = s[u + 2].mapInner(n, b, c + 1, t[u] + a + 1, i);
        g != pn
          ? ((s[u] = d), (s[u + 1] = p), (s[u + 2] = g))
          : ((s[u + 1] = -2), (l = !0));
      } else l = !0;
    }
  if (l) {
    let u = W2(s, t, e, n, o, a, i),
      c = Ep(u, r, 0, i);
    e = c.local;
    for (let d = 0; d < s.length; d += 3)
      s[d + 1] < 0 && (s.splice(d, 3), (d -= 3));
    for (let d = 0, f = 0; d < c.children.length; d += 3) {
      let p = c.children[d];
      for (; f < s.length && s[f] < p;) f += 3;
      s.splice(f, 0, c.children[d], c.children[d + 1], c.children[d + 2]);
    }
  }
  return new je(e.sort(Ai), s);
}
function eI(t, e) {
  if (!e || !t.length) return t;
  let n = [];
  for (let r = 0; r < t.length; r++) {
    let o = t[r];
    n.push(new An(o.from + e, o.to + e, o.type));
  }
  return n;
}
function W2(t, e, n, r, o, a, i) {
  function s(l, u) {
    for (let c = 0; c < l.local.length; c++) {
      let d = l.local[c].map(r, o, u);
      d ? n.push(d) : i.onRemove && i.onRemove(l.local[c].spec);
    }
    for (let c = 0; c < l.children.length; c += 3)
      s(l.children[c + 2], l.children[c] + u + 1);
  }
  for (let l = 0; l < t.length; l += 3)
    t[l + 1] == -1 && s(t[l + 2], e[l] + a + 1);
  return n;
}
function tI(t, e, n) {
  if (e.isLeaf) return null;
  let r = n + e.nodeSize,
    o = null;
  for (let a = 0, i; a < t.length; a++)
    (i = t[a]) &&
      i.from > n &&
      i.to < r &&
      ((o || (o = [])).push(i), (t[a] = null));
  return o;
}
function nI(t) {
  let e = [];
  for (let n = 0; n < t.length; n++) t[n] != null && e.push(t[n]);
  return e;
}
function Ep(t, e, n, r) {
  let o = [],
    a = !1;
  e.forEach((s, l) => {
    let u = tI(t, s, l + n);
    if (u) {
      a = !0;
      let c = Ep(u, s, n + l + 1, r);
      c != pn && o.push(l, l + s.nodeSize, c);
    }
  });
  let i = eI(a ? nI(t) : t, -n).sort(Ai);
  if (i.length) {
    let s = new Au(e.content);
    for (let l = 0; l < i.length; l++)
      i[l].type.valid(e, i[l], s) ||
        (r.onRemove && r.onRemove(i[l].spec), i.splice(l--, 1));
  }
  return i.length || o.length ? new je(i, o) : pn;
}
function Ai(t, e) {
  return t.from - e.from || t.to - e.to;
}
function qb(t) {
  let e = t;
  for (let n = 0; n < e.length - 1; n++) {
    let r = e[n];
    if (r.from != r.to)
      for (let o = n + 1; o < e.length; o++) {
        let a = e[o];
        if (a.from == r.from) {
          a.to != r.to &&
            (e == t && (e = t.slice()),
            (e[o] = a.copy(a.from, r.to)),
            m1(e, o + 1, a.copy(r.to, a.to)));
          continue;
        } else {
          a.from < r.to &&
            (e == t && (e = t.slice()),
            (e[n] = r.copy(r.from, a.from)),
            m1(e, o, r.copy(a.from, r.to)));
          break;
        }
      }
  }
  return e;
}
function m1(t, e, n) {
  for (; e < t.length && Ai(n, t[e]) > 0;) e++;
  t.splice(e, 0, n);
}
function hb(t) {
  let e = [];
  return (
    t.someProp("decorations", (n) => {
      let r = n(t.state);
      r && r != pn && e.push(r);
    }),
    t.cursorWrapper && e.push(je.create(t.state.doc, [t.cursorWrapper.deco])),
    Ip.from(e)
  );
}
var V2 = {
    childList: !0,
    characterData: !0,
    characterDataOldValue: !0,
    attributes: !0,
    attributeOldValue: !0,
    subtree: !0,
  },
  j2 = qn && La <= 11,
  Pb = class {
    constructor() {
      ((this.anchorNode = null),
        (this.anchorOffset = 0),
        (this.focusNode = null),
        (this.focusOffset = 0));
    }
    set(e) {
      ((this.anchorNode = e.anchorNode),
        (this.anchorOffset = e.anchorOffset),
        (this.focusNode = e.focusNode),
        (this.focusOffset = e.focusOffset));
    }
    clear() {
      this.anchorNode = this.focusNode = null;
    }
    eq(e) {
      return (
        e.anchorNode == this.anchorNode &&
        e.anchorOffset == this.anchorOffset &&
        e.focusNode == this.focusNode &&
        e.focusOffset == this.focusOffset
      );
    }
  },
  Db = class {
    constructor(e, n) {
      ((this.view = e),
        (this.handleDOMChange = n),
        (this.queue = []),
        (this.flushingSoon = -1),
        (this.observer = null),
        (this.currentSelection = new Pb()),
        (this.onCharData = null),
        (this.suppressingSelectionUpdates = !1),
        (this.lastChangedTextNode = null),
        (this.observer =
          window.MutationObserver &&
          new window.MutationObserver((r) => {
            for (let o = 0; o < r.length; o++) this.queue.push(r[o]);
            qn &&
            La <= 11 &&
            r.some(
              (o) =>
                (o.type == "childList" && o.removedNodes.length) ||
                (o.type == "characterData" &&
                  o.oldValue.length > o.target.nodeValue.length),
            )
              ? this.flushSoon()
              : mn &&
                  e.composing &&
                  r.some(
                    (o) => o.type == "childList" && o.target.nodeName == "TR",
                  )
                ? ((e.input.badSafariComposition = !0), this.flushSoon())
                : this.flush();
          })),
        j2 &&
          (this.onCharData = (r) => {
            (this.queue.push({
              target: r.target,
              type: "characterData",
              oldValue: r.prevValue,
            }),
              this.flushSoon());
          }),
        (this.onSelectionChange = this.onSelectionChange.bind(this)));
    }
    flushSoon() {
      this.flushingSoon < 0 &&
        (this.flushingSoon = window.setTimeout(() => {
          ((this.flushingSoon = -1), this.flush());
        }, 20));
    }
    forceFlush() {
      this.flushingSoon > -1 &&
        (window.clearTimeout(this.flushingSoon),
        (this.flushingSoon = -1),
        this.flush());
    }
    start() {
      (this.observer &&
        (this.observer.takeRecords(), this.observer.observe(this.view.dom, V2)),
        this.onCharData &&
          this.view.dom.addEventListener(
            "DOMCharacterDataModified",
            this.onCharData,
          ),
        this.connectSelection());
    }
    stop() {
      if (this.observer) {
        let e = this.observer.takeRecords();
        if (e.length) {
          for (let n = 0; n < e.length; n++) this.queue.push(e[n]);
          window.setTimeout(() => this.flush(), 20);
        }
        this.observer.disconnect();
      }
      (this.onCharData &&
        this.view.dom.removeEventListener(
          "DOMCharacterDataModified",
          this.onCharData,
        ),
        this.disconnectSelection());
    }
    connectSelection() {
      this.view.dom.ownerDocument.addEventListener(
        "selectionchange",
        this.onSelectionChange,
      );
    }
    disconnectSelection() {
      this.view.dom.ownerDocument.removeEventListener(
        "selectionchange",
        this.onSelectionChange,
      );
    }
    suppressSelectionUpdates() {
      ((this.suppressingSelectionUpdates = !0),
        setTimeout(() => (this.suppressingSelectionUpdates = !1), 50));
    }
    onSelectionChange() {
      if (l1(this.view)) {
        if (this.suppressingSelectionUpdates) return Ro(this.view);
        if (qn && La <= 11 && !this.view.state.selection.empty) {
          let e = this.view.domSelectionRange();
          if (
            e.focusNode &&
            Mi(e.focusNode, e.focusOffset, e.anchorNode, e.anchorOffset)
          )
            return this.flushSoon();
        }
        this.flush();
      }
    }
    setCurSelection() {
      this.currentSelection.set(this.view.domSelectionRange());
    }
    ignoreSelectionChange(e) {
      if (!e.focusNode) return !0;
      let n = new Set(),
        r;
      for (let a = e.focusNode; a; a = el(a)) n.add(a);
      for (let a = e.anchorNode; a; a = el(a))
        if (n.has(a)) {
          r = a;
          break;
        }
      let o = r && this.view.docView.nearestDesc(r);
      if (
        o &&
        o.ignoreMutation({
          type: "selection",
          target: $t(r) ? r.parentNode : r,
        })
      )
        return (this.setCurSelection(), !0);
    }
    pendingRecords() {
      if (this.observer)
        for (let e of this.observer.takeRecords()) this.queue.push(e);
      return this.queue;
    }
    flush() {
      let { view: e } = this;
      if (!e.docView || this.flushingSoon > -1) return;
      let n = this.pendingRecords();
      n.length && (this.queue = []);
      let r,
        o = !1;
      !this.suppressingSelectionUpdates &&
        l1(e) &&
        ((r = e.domSelectionRange()),
        (o = !this.currentSelection.eq(r) && !this.ignoreSelectionChange(r)));
      let a = -1,
        i = -1,
        s = !1,
        l = [];
      if (e.editable)
        for (let c = 0; c < n.length; c++) {
          let d = this.registerMutation(n[c], l);
          d &&
            ((a = a < 0 ? d.from : Math.min(d.from, a)),
            (i = i < 0 ? d.to : Math.max(d.to, i)),
            d.typeOver && (s = !0));
        }
      if (
        l.some((c) => c.nodeName == "BR") &&
        (e.input.lastKeyCode == 8 ||
          e.input.lastKeyCode == 46 ||
          (en &&
            (e.composing || e.input.compositionEndedAt > Date.now() - 50) &&
            n.some((c) => c.type == "childList" && c.removedNodes.length)))
      ) {
        for (let c of l)
          if (c.nodeName == "BR" && c.parentNode) {
            let d = c.nextSibling;
            for (; d && me(d);) {
              if (d.contentEditable == "false") {
                c.parentNode.removeChild(c);
                break;
              }
              d = d.firstChild;
            }
          }
      } else if (tr && l.length) {
        let c = l.filter((d) => d.nodeName == "BR");
        if (c.length == 2) {
          let [d, f] = c;
          d.parentNode && d.parentNode.parentNode == f.parentNode
            ? f.remove()
            : d.remove();
        } else {
          let { focusNode: d } = this.currentSelection;
          for (let f of c) {
            let p = f.parentNode;
            p && p.nodeName == "LI" && (!d || X2(e, d) != p) && f.remove();
          }
        }
      }
      let u = null;
      a < 0 &&
      o &&
      e.input.lastFocus > Date.now() - 200 &&
      Math.max(e.input.lastTouch, e.input.lastClick.time) < Date.now() - 300 &&
      Lp(r) &&
      (u = Bb(e)) &&
      u.eq(ke.near(e.state.doc.resolve(0), 1))
        ? ((e.input.lastFocus = 0),
          Ro(e),
          this.currentSelection.set(r),
          e.scrollToSelection())
        : (a > -1 || o) &&
          (a > -1 && (e.docView.markDirty(a, i), K2(e)),
          e.input.badSafariComposition &&
            ((e.input.badSafariComposition = !1), J2(e, l)),
          this.handleDOMChange(a, i, s, l),
          e.docView && e.docView.dirty
            ? e.updateState(e.state)
            : r && !this.currentSelection.eq(r) && Ro(e),
          r && this.currentSelection.set(r));
    }
    registerMutation(e, n) {
      if (n.indexOf(e.target) > -1) return null;
      let r = this.view.docView.nearestDesc(e.target);
      if (
        (e.type == "attributes" &&
          (r == this.view.docView ||
            e.attributeName == "contenteditable" ||
            (e.attributeName == "style" &&
              !e.oldValue &&
              !e.target.getAttribute("style")))) ||
        !r ||
        r.ignoreMutation(e)
      )
        return null;
      if (e.type == "childList") {
        for (let c = 0; c < e.addedNodes.length; c++) {
          let d = e.addedNodes[c];
          (n.push(d), $t(d) && (this.lastChangedTextNode = d));
        }
        if (
          r.contentDOM &&
          r.contentDOM != r.dom &&
          !r.contentDOM.contains(e.target)
        )
          return { from: r.posBefore, to: r.posAfter };
        let o = e.previousSibling,
          a = e.nextSibling;
        if (qn && La <= 11 && e.addedNodes.length)
          for (let c = 0; c < e.addedNodes.length; c++) {
            let { previousSibling: d, nextSibling: f } = e.addedNodes[c];
            ((!d || Array.prototype.indexOf.call(e.addedNodes, d) < 0) &&
              (o = d),
              (!f || Array.prototype.indexOf.call(e.addedNodes, f) < 0) &&
                (a = f));
          }
        let i = o && o.parentNode == e.target ? Zt(o) + 1 : 0,
          s = r.localPosFromDOM(e.target, i, -1),
          l =
            a && a.parentNode == e.target ? Zt(a) : e.target.childNodes.length,
          u = r.localPosFromDOM(e.target, l, 1);
        return { from: s, to: u };
      } else
        return e.type == "attributes"
          ? { from: r.posAtStart - r.border, to: r.posAtEnd + r.border }
          : ((this.lastChangedTextNode = e.target),
            {
              from: r.posAtStart,
              to: r.posAtEnd,
              typeOver: e.target.nodeValue == e.oldValue,
            });
    }
  },
  g1 = new WeakMap(),
  y1 = !1;
function K2(t) {
  if (
    !g1.has(t) &&
    (g1.set(t, null),
    ["normal", "nowrap", "pre-line"].indexOf(
      getComputedStyle(t.dom).whiteSpace,
    ) !== -1)
  ) {
    if (((t.requiresGeckoHackNode = tr), y1)) return;
    (console.warn(
      "ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package.",
    ),
      (y1 = !0));
  }
}
function b1(t, e) {
  let n = e.startContainer,
    r = e.startOffset,
    o = e.endContainer,
    a = e.endOffset,
    i = t.domAtPos(t.state.selection.anchor);
  return (
    Mi(i.node, i.offset, o, a) && ([n, r, o, a] = [o, a, n, r]),
    { anchorNode: n, anchorOffset: r, focusNode: o, focusOffset: a }
  );
}
function G2(t, e) {
  if (e.getComposedRanges) {
    let o = e.getComposedRanges(t.root)[0];
    if (o) return b1(t, o);
  }
  let n;
  function r(o) {
    (o.preventDefault(),
      o.stopImmediatePropagation(),
      (n = o.getTargetRanges()[0]));
  }
  return (
    t.dom.addEventListener("beforeinput", r, !0),
    document.execCommand("indent"),
    t.dom.removeEventListener("beforeinput", r, !0),
    n ? b1(t, n) : null
  );
}
function X2(t, e) {
  for (let n = e.parentNode; n && n != t.dom; n = n.parentNode) {
    let r = t.docView.nearestDesc(n, !0);
    if (r && r.node.isBlock) return n;
  }
  return null;
}
function J2(t, e) {
  var n;
  let { focusNode: r, focusOffset: o } = t.domSelectionRange();
  for (let a of e)
    if (
      ((n = a.parentNode) === null || n === void 0 ? void 0 : n.nodeName) ==
      "TR"
    ) {
      let i = a.nextSibling;
      for (; i && i.nodeName != "TD" && i.nodeName != "TH";) i = i.nextSibling;
      if (i) {
        let s = i;
        for (;;) {
          let l = s.firstChild;
          if (
            !l ||
            !me(l) ||
            l.contentEditable == "false" ||
            /^(BR|IMG)$/.test(l.nodeName)
          )
            break;
          s = l;
        }
        (s.insertBefore(a, s.firstChild),
          r == a && t.domSelection().collapse(a, o));
      } else a.parentNode.removeChild(a);
    }
}
function Q2(t, e, n, r) {
  let {
      node: o,
      fromOffset: a,
      toOffset: i,
      from: s,
      to: l,
    } = t.docView.parseRange(e, n),
    u = t.domSelectionRange(),
    c,
    d = u.anchorNode;
  if (
    (d &&
      Ni(t.dom, d) &&
      ((c = [{ node: d, offset: u.anchorOffset }]),
      Lp(u) || c.push({ node: u.focusNode, offset: u.focusOffset })),
    en && t.input.lastKeyCode === 8)
  )
    for (let g = i; g > a; g--) {
      let v = o.childNodes[g - 1],
        x = v.pmViewDesc;
      if (v.nodeName == "BR" && !x) {
        i = g;
        break;
      }
      if (!x || x.size) break;
    }
  let f = t.state.doc,
    p = t.someProp("domParser") || Co.fromSchema(t.state.schema),
    h = f.resolve(s),
    m = null,
    b = p.parse(o, {
      topNode: h.parent,
      topMatch: h.parent.contentMatchAt(h.index()),
      topOpen: !0,
      from: a,
      to: i,
      preserveWhitespace: h.parent.type.whitespace == "pre" ? "full" : !0,
      findPositions: c,
      ruleFromNode: Y2(r),
      context: h,
    });
  if (c && c[0].pos != null) {
    let g = c[0].pos,
      v = c[1] && c[1].pos;
    (v == null && (v = g), (m = { anchor: g + s, head: v + s }));
  }
  return { doc: b, sel: m, from: s, to: l };
}
var Y2 = (t) => (e) => {
    let n = e.pmViewDesc;
    if (n) return n.parseRule(t);
    if (e.nodeName == "BR" && e.parentNode) {
      if (mn && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
        let r = document.createElement("div");
        return (r.appendChild(document.createElement("li")), { skip: r });
      } else if (
        e.parentNode.lastChild == e ||
        (mn && /^(tr|table)$/i.test(e.parentNode.nodeName))
      )
        return { ignore: !0 };
    } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder"))
      return { ignore: !0 };
    return null;
  },
  Z2 =
    /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function eD(t, e, n, r, o) {
  let a =
    t.input.compositionPendingChanges ||
    (t.composing ? t.input.compositionID : 0);
  if (((t.input.compositionPendingChanges = 0), e < 0)) {
    let A =
        t.input.lastSelectionTime > Date.now() - 50
          ? t.input.lastSelectionOrigin
          : null,
      R = Bb(t, A);
    if (R && !t.state.selection.eq(R)) {
      if (
        en &&
        Mo &&
        t.input.lastKeyCode === 13 &&
        Date.now() - 100 < t.input.lastKeyCodeTime &&
        Ea(t, "Enter")
      )
        return;
      let z = t.state.tr.setSelection(R);
      (A == "pointer"
        ? z.setMeta("pointer", !0)
        : A == "key" && z.scrollIntoView(),
        a && z.setMeta("composition", a),
        t.dispatch(z));
    }
    return;
  }
  let i = t.state.doc.resolve(e),
    s = i.sharedDepth(n);
  ((e = i.before(s + 1)), (n = t.state.doc.resolve(n).after(s + 1)));
  let l = t.state.selection,
    u = Q2(t, e, n, o),
    c = t.state.doc,
    d = c.slice(u.from, u.to),
    f,
    p;
  (t.input.lastKeyCode === 8 && Date.now() - 100 < t.input.lastKeyCodeTime
    ? ((f = t.state.selection.to), (p = "end"))
    : ((f = t.state.selection.from), (p = "start")),
    (t.input.lastKeyCode = null));
  let h = oD(d.content, u.doc.content, u.from, f, p);
  if (
    (h && t.input.domChangeCount++,
    ((tl && t.input.lastIOSEnter > Date.now() - 225) || Mo) &&
      o.some((A) => me(A) && !Z2.test(A.nodeName)) &&
      (!h || h.endA >= h.endB) &&
      Ea(t, "Enter"))
  ) {
    t.input.lastIOSEnter = 0;
    return;
  }
  if (!h)
    if (
      r &&
      l instanceof ue &&
      !l.empty &&
      l.$head.sameParent(l.$anchor) &&
      !t.composing &&
      !(u.sel && u.sel.anchor != u.sel.head)
    )
      h = { start: l.from, endA: l.to, endB: l.to };
    else {
      if (u.sel) {
        let A = v1(t, t.state.doc, u.sel);
        if (A && !A.eq(t.state.selection)) {
          let R = t.state.tr.setSelection(A);
          (a && R.setMeta("composition", a), t.dispatch(R));
        }
      }
      return;
    }
  (t.state.selection.from < t.state.selection.to &&
    h.start == h.endB &&
    t.state.selection instanceof ue &&
    (h.start > t.state.selection.from &&
    h.start <= t.state.selection.from + 2 &&
    t.state.selection.from >= u.from
      ? (h.start = t.state.selection.from)
      : h.endA < t.state.selection.to &&
        h.endA >= t.state.selection.to - 2 &&
        t.state.selection.to <= u.to &&
        ((h.endB += t.state.selection.to - h.endA),
        (h.endA = t.state.selection.to))),
    qn &&
      La <= 11 &&
      h.endB == h.start + 1 &&
      h.endA == h.start &&
      h.start > u.from &&
      u.doc.textBetween(h.start - u.from - 1, h.start - u.from + 1) ==
        " \xA0" &&
      (h.start--, h.endA--, h.endB--));
  let m = u.doc.resolveNoCache(h.start - u.from),
    b = u.doc.resolveNoCache(h.endB - u.from),
    g = c.resolve(h.start),
    v = m.sameParent(b) && m.parent.inlineContent && g.end() >= h.endA;
  if (
    ((tl &&
      t.input.lastIOSEnter > Date.now() - 225 &&
      (!v || o.some((A) => A.nodeName == "DIV" || A.nodeName == "P"))) ||
      (!v && rD(u.doc, m.pos, b.pos))) &&
    Ea(t, "Enter")
  ) {
    t.input.lastIOSEnter = 0;
    return;
  }
  if (
    t.state.selection.anchor > h.start &&
    (v
      ? h.endA > h.start && h.endB == h.start
      : nD(c, h.start, h.endA, m, b)) &&
    Ea(t, "Backspace")
  ) {
    Mo && en && t.domObserver.suppressSelectionUpdates();
    return;
  }
  (en && h.endB == h.start && (t.input.lastChromeDelete = Date.now()),
    Mo &&
      !v &&
      m.start() != b.start() &&
      b.parentOffset == 0 &&
      m.depth == b.depth &&
      u.sel &&
      u.sel.anchor == u.sel.head &&
      u.sel.head == h.endA &&
      ((h.endB -= 2),
      (b = u.doc.resolveNoCache(h.endB - u.from)),
      setTimeout(() => Ea(t, "Enter"), 20)));
  let x = h.start,
    S = h.endA,
    I = (A) => {
      let R =
        A ||
        t.state.tr.replace(
          x,
          S,
          u.doc.slice(h.start - u.from, h.endB - u.from),
        );
      if (u.sel) {
        let z = v1(t, R.doc, u.sel);
        z &&
          !(
            (en &&
              t.composing &&
              z.empty &&
              (h.start != h.endB ||
                t.input.lastChromeDelete < Date.now() - 100) &&
              (z.head == x || z.head == R.mapping.map(S) - 1)) ||
            (qn && z.empty && z.head == x)
          ) &&
          R.setSelection(z);
      }
      return (a && R.setMeta("composition", a), R.scrollIntoView());
    },
    M;
  if (v)
    if (m.pos == b.pos) {
      qn &&
        La <= 11 &&
        m.parentOffset == 0 &&
        (t.domObserver.suppressSelectionUpdates(), setTimeout(() => Ro(t), 20));
      let A = I(t.state.tr.delete(x, S)),
        R = c.resolve(h.start).marksAcross(c.resolve(h.endA));
      (R && A.ensureMarks(R), t.dispatch(A));
    } else if (
      h.endA == h.endB &&
      (M = tD(
        m.parent.content.cut(m.parentOffset, b.parentOffset),
        g.parent.content.cut(g.parentOffset, h.endA - g.start()),
      ))
    ) {
      let A = I(t.state.tr);
      (M.type == "add" ? A.addMark(x, S, M.mark) : A.removeMark(x, S, M.mark),
        t.dispatch(A));
    } else if (
      m.parent.child(m.index()).isText &&
      m.index() == b.index() - (b.textOffset ? 0 : 1)
    ) {
      let A = m.parent.textBetween(m.parentOffset, b.parentOffset),
        R = () => I(t.state.tr.insertText(A, x, S));
      t.someProp("handleTextInput", (z) => z(t, x, S, A, R)) || t.dispatch(R());
    } else t.dispatch(I());
  else t.dispatch(I());
}
function v1(t, e, n) {
  return Math.max(n.anchor, n.head) > e.content.size
    ? null
    : Fb(t, e.resolve(n.anchor), e.resolve(n.head));
}
function tD(t, e) {
  let n = t.firstChild.marks,
    r = e.firstChild.marks,
    o = n,
    a = r,
    i,
    s,
    l;
  for (let c = 0; c < r.length; c++) o = r[c].removeFromSet(o);
  for (let c = 0; c < n.length; c++) a = n[c].removeFromSet(a);
  if (o.length == 1 && a.length == 0)
    ((s = o[0]), (i = "add"), (l = (c) => c.mark(s.addToSet(c.marks))));
  else if (o.length == 0 && a.length == 1)
    ((s = a[0]), (i = "remove"), (l = (c) => c.mark(s.removeFromSet(c.marks))));
  else return null;
  let u = [];
  for (let c = 0; c < e.childCount; c++) u.push(l(e.child(c)));
  if (U.from(u).eq(t)) return { mark: s, type: i };
}
function nD(t, e, n, r, o) {
  if (n - e <= o.pos - r.pos || mb(r, !0, !1) < o.pos) return !1;
  let a = t.resolve(e);
  if (!r.parent.inlineContent) {
    let s = a.nodeAfter;
    return s != null && n == e + s.nodeSize;
  }
  if (a.parentOffset < a.parent.content.size || !a.parent.isTextblock)
    return !1;
  let i = t.resolve(mb(a, !0, !0));
  return !i.parent.isTextblock || i.pos > n || mb(i, !0, !1) < n
    ? !1
    : r.parent.content.cut(r.parentOffset).eq(i.parent.content);
}
function rD(t, e, n) {
  let r = 0,
    o = 0;
  return (
    t.nodesBetween(e, n, (a, i) => {
      a.isTextblock && i >= e && i < n
        ? r++
        : (a.isText
            ? /\S/.test(
                a.text.slice(Math.max(0, e - i), Math.min(a.nodeSize, n - i)),
              )
            : a.isLeaf) && o++;
    }),
    o == 0 && r == 1
  );
}
function mb(t, e, n) {
  let r = t.depth,
    o = e ? t.end() : t.pos;
  for (; r > 0 && (e || t.indexAfter(r) == t.node(r).childCount);)
    (r--, o++, (e = !1));
  if (n) {
    let a = t.node(r).maybeChild(t.indexAfter(r));
    for (; a && !a.isLeaf;) ((a = a.firstChild), o++);
  }
  return o;
}
function oD(t, e, n, r, o) {
  let a = t.findDiffStart(e, n),
    i = n + t.size,
    s = n + e.size;
  if (a == null) return null;
  let { a: l, b: u } = t.findDiffEnd(e, i, s);
  if (o == "end") {
    let c = Math.max(0, a - Math.min(l, u));
    r -= l + c - a;
  }
  if (l < a && i < s) {
    let c = r <= a && r >= l ? a - r : 0;
    ((a -= c), (u = a + (u - l)), (l = a));
  } else if (u < a) {
    let c = r <= a && r >= u ? a - r : 0;
    ((a -= c), (l = a + (l - u)), (u = a));
  }
  return { start: a, endA: l, endB: u };
}
var Mu = class {
  constructor(e, n) {
    ((this._root = null),
      (this.focused = !1),
      (this.trackWrites = null),
      (this.mounted = !1),
      (this.markCursor = null),
      (this.cursorWrapper = null),
      (this.lastSelectedViewDesc = void 0),
      (this.input = new Ab()),
      (this.prevDirectPlugins = []),
      (this.pluginViews = []),
      (this.requiresGeckoHackNode = !1),
      (this.dragging = null),
      (this._props = n),
      (this.state = n.state),
      (this.directPlugins = n.plugins || []),
      this.directPlugins.forEach(C1),
      (this.dispatch = this.dispatch.bind(this)),
      (this.dom = (e && e.mount) || document.createElement("div")),
      e &&
        (e.appendChild
          ? e.appendChild(this.dom)
          : typeof e == "function"
            ? e(this.dom)
            : e.mount && (this.mounted = !0)),
      (this.editable = S1(this)),
      k1(this),
      (this.nodeViews = w1(this)),
      (this.docView = n1(this.state.doc, x1(this), hb(this), this.dom, this)),
      (this.domObserver = new Db(this, (r, o, a, i) => eD(this, r, o, a, i))),
      this.domObserver.start(),
      C2(this),
      this.updatePluginViews());
  }
  get composing() {
    return this.input.composing;
  }
  get props() {
    if (this._props.state != this.state) {
      let e = this._props;
      this._props = {};
      for (let n in e) this._props[n] = e[n];
      this._props.state = this.state;
    }
    return this._props;
  }
  update(e) {
    e.handleDOMEvents != this._props.handleDOMEvents && Mb(this);
    let n = this._props;
    ((this._props = e),
      e.plugins && (e.plugins.forEach(C1), (this.directPlugins = e.plugins)),
      this.updateStateInner(e.state, n));
  }
  setProps(e) {
    let n = {};
    for (let r in this._props) n[r] = this._props[r];
    n.state = this.state;
    for (let r in e) n[r] = e[r];
    this.update(n);
  }
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, n) {
    var r;
    let o = this.state,
      a = !1,
      i = !1;
    (e.storedMarks && this.composing && (Q1(this), (i = !0)), (this.state = e));
    let s = o.plugins != e.plugins || this._props.plugins != n.plugins;
    if (
      s ||
      this._props.plugins != n.plugins ||
      this._props.nodeViews != n.nodeViews
    ) {
      let p = w1(this);
      iD(p, this.nodeViews) && ((this.nodeViews = p), (a = !0));
    }
    ((s || n.handleDOMEvents != this._props.handleDOMEvents) && Mb(this),
      (this.editable = S1(this)),
      k1(this));
    let l = hb(this),
      u = x1(this),
      c =
        o.plugins != e.plugins && !o.doc.eq(e.doc)
          ? "reset"
          : e.scrollToSelection > o.scrollToSelection
            ? "to selection"
            : "preserve",
      d = a || !this.docView.matchesNode(e.doc, u, l);
    (d || !e.selection.eq(o.selection)) && (i = !0);
    let f =
      c == "preserve" && i && this.dom.style.overflowAnchor == null && $P(this);
    if (i) {
      this.domObserver.stop();
      let p =
        d &&
        (qn || en) &&
        !this.composing &&
        !o.selection.empty &&
        !e.selection.empty &&
        aD(o.selection, e.selection);
      if (d) {
        let m = en
          ? (this.trackWrites = this.domSelectionRange().focusNode)
          : null;
        (this.composing && (this.input.compositionNode = B2(this)),
          (a || !this.docView.update(e.doc, u, l, this)) &&
            (this.docView.updateOuterDeco(u),
            this.docView.destroy(),
            (this.docView = n1(e.doc, u, l, this.dom, this))),
          m &&
            (!this.trackWrites || !this.dom.contains(this.trackWrites)) &&
            (p = !0));
      }
      let h = this.input.mouseDown;
      (p ||
      !(
        h &&
        this.domObserver.currentSelection.eq(this.domSelectionRange()) &&
        c2(this) &&
        h.delaySelUpdate()
      )
        ? Ro(this, p)
        : (F1(this, e.selection), this.domObserver.setCurSelection()),
        this.domObserver.start());
    }
    (this.updatePluginViews(o),
      !((r = this.dragging) === null || r === void 0) &&
        r.node &&
        !o.doc.eq(e.doc) &&
        this.updateDraggedNode(this.dragging, o),
      c == "reset"
        ? (this.dom.scrollTop = 0)
        : c == "to selection"
          ? this.scrollToSelection()
          : f && qP(f));
  }
  scrollToSelection() {
    let e = this.domSelectionRange().focusNode;
    if (!(!e || !Ni(this.dom, e))) {
      if (!this.someProp("handleScrollToSelection", (n) => n(this)))
        if (this.state.selection instanceof pe) {
          let n = this.docView.domAfterPos(this.state.selection.from);
          me(n) && QC(this, n.getBoundingClientRect(), e);
        } else QC(this, this.coordsAtPos(this.state.selection.head, 1), e);
    }
  }
  destroyPluginViews() {
    let e;
    for (; (e = this.pluginViews.pop());) e.destroy && e.destroy();
  }
  updatePluginViews(e) {
    if (
      !e ||
      e.plugins != this.state.plugins ||
      this.directPlugins != this.prevDirectPlugins
    ) {
      ((this.prevDirectPlugins = this.directPlugins),
        this.destroyPluginViews());
      for (let n = 0; n < this.directPlugins.length; n++) {
        let r = this.directPlugins[n];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
      for (let n = 0; n < this.state.plugins.length; n++) {
        let r = this.state.plugins[n];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
    } else
      for (let n = 0; n < this.pluginViews.length; n++) {
        let r = this.pluginViews[n];
        r.update && r.update(this, e);
      }
  }
  updateDraggedNode(e, n) {
    let r = e.node,
      o = -1;
    if (
      r.from < this.state.doc.content.size &&
      this.state.doc.nodeAt(r.from) == r.node
    )
      o = r.from;
    else {
      let a = r.from + (this.state.doc.content.size - n.doc.content.size);
      (a > 0 && a < this.state.doc.content.size && this.state.doc.nodeAt(a)) ==
        r.node && (o = a);
    }
    this.dragging = new wp(
      e.slice,
      e.move,
      o < 0 ? void 0 : pe.create(this.state.doc, o),
    );
  }
  someProp(e, n) {
    let r = this._props && this._props[e],
      o;
    if (r != null && (o = n ? n(r) : r)) return o;
    for (let i = 0; i < this.directPlugins.length; i++) {
      let s = this.directPlugins[i].props[e];
      if (s != null && (o = n ? n(s) : s)) return o;
    }
    let a = this.state.plugins;
    if (a)
      for (let i = 0; i < a.length; i++) {
        let s = a[i].props[e];
        if (s != null && (o = n ? n(s) : s)) return o;
      }
  }
  hasFocus() {
    if (qn) {
      let e = this.root.activeElement;
      if (e == this.dom) return !0;
      if (!e || !this.dom.contains(e)) return !1;
      for (; e && this.dom != e && this.dom.contains(e);) {
        if (e.contentEditable == "false") return !1;
        e = e.parentElement;
      }
      return !0;
    }
    return this.root.activeElement == this.dom;
  }
  focus() {
    (this.domObserver.stop(),
      this.editable && WP(this.dom),
      Ro(this),
      this.domObserver.start());
  }
  get root() {
    let e = this._root;
    if (e == null) {
      for (let n = this.dom.parentNode; n; n = n.parentNode)
        if (n.nodeType == 9 || (n.nodeType == 11 && n.host))
          return (
            n.getSelection ||
              (Object.getPrototypeOf(n).getSelection = () =>
                n.ownerDocument.getSelection()),
            (this._root = n)
          );
    }
    return e || document;
  }
  updateRoot() {
    this._root = null;
  }
  posAtCoords(e) {
    return XP(this, e);
  }
  coordsAtPos(e, n = 1) {
    return R1(this, e, n);
  }
  domAtPos(e, n = 0) {
    return this.docView.domFromPos(e, n);
  }
  nodeDOM(e) {
    let n = this.docView.descAt(e);
    return n ? n.nodeDOM : null;
  }
  posAtDOM(e, n, r = -1) {
    let o = this.docView.posFromDOM(e, n, r);
    if (o == null) throw new RangeError("DOM position not inside the editor");
    return o;
  }
  endOfTextblock(e, n) {
    return e2(this, n || this.state, e);
  }
  pasteHTML(e, n) {
    return Lu(this, "", e, !1, n || new ClipboardEvent("paste"));
  }
  pasteText(e, n) {
    return Lu(this, e, null, !0, n || new ClipboardEvent("paste"));
  }
  serializeForClipboard(e) {
    return zb(this, e);
  }
  destroy() {
    this.docView &&
      (I2(this),
      this.destroyPluginViews(),
      this.mounted
        ? (this.docView.update(this.state.doc, [], hb(this), this),
          (this.dom.textContent = ""))
        : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom),
      this.docView.destroy(),
      (this.docView = null),
      NP());
  }
  get isDestroyed() {
    return this.docView == null;
  }
  dispatchEvent(e) {
    return L2(this, e);
  }
  domSelectionRange() {
    let e = this.dom.isConnected !== !1 && this.domSelection();
    return e
      ? (mn &&
          this.root.nodeType === 11 &&
          BP(this.dom.ownerDocument) == this.dom &&
          G2(this, e)) ||
          e
      : { focusNode: null, focusOffset: 0, anchorNode: null, anchorOffset: 0 };
  }
  domSelection() {
    return this.root.getSelection();
  }
};
Mu.prototype.dispatch = function (t) {
  let e = this._props.dispatchTransaction;
  e ? e.call(this, t) : this.updateState(this.state.apply(t));
};
function x1(t) {
  let e = Object.create(null);
  return (
    (e.class = "ProseMirror"),
    (e.contenteditable = String(t.editable)),
    t.someProp("attributes", (n) => {
      if ((typeof n == "function" && (n = n(t.state)), n))
        for (let r in n)
          r == "class"
            ? (e.class += " " + n[r])
            : r == "style"
              ? (e.style = (e.style ? e.style + ";" : "") + n[r])
              : !e[r] &&
                r != "contenteditable" &&
                r != "nodeName" &&
                (e[r] = String(n[r]));
    }),
    e.translate || (e.translate = "no"),
    [An.node(0, t.state.doc.content.size, e)]
  );
}
function k1(t) {
  if (t.markCursor) {
    let e = document.createElement("img");
    ((e.className = "ProseMirror-separator"),
      e.setAttribute("mark-placeholder", "true"),
      e.setAttribute("alt", ""),
      (t.cursorWrapper = {
        dom: e,
        deco: An.widget(t.state.selection.from, e, {
          raw: !0,
          marks: t.markCursor,
        }),
      }));
  } else t.cursorWrapper = null;
}
function S1(t) {
  return !t.someProp("editable", (e) => e(t.state) === !1);
}
function aD(t, e) {
  let n = Math.min(
    t.$anchor.sharedDepth(t.head),
    e.$anchor.sharedDepth(e.head),
  );
  return t.$anchor.start(n) != e.$anchor.start(n);
}
function w1(t) {
  let e = Object.create(null);
  function n(r) {
    for (let o in r)
      Object.prototype.hasOwnProperty.call(e, o) || (e[o] = r[o]);
  }
  return (t.someProp("nodeViews", n), t.someProp("markViews", n), e);
}
function iD(t, e) {
  let n = 0,
    r = 0;
  for (let o in t) {
    if (t[o] != e[o]) return !0;
    n++;
  }
  for (let o in e) r++;
  return n != r;
}
function C1(t) {
  if (t.spec.state || t.spec.filterTransaction || t.spec.appendTransaction)
    throw new RangeError(
      "Plugins passed directly to the view must not have a state component",
    );
}
var Oo = {
    8: "Backspace",
    9: "Tab",
    10: "Enter",
    12: "NumLock",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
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
    44: "PrintScreen",
    45: "Insert",
    46: "Delete",
    59: ";",
    61: "=",
    91: "Meta",
    92: "Meta",
    106: "*",
    107: "+",
    108: ",",
    109: "-",
    110: ".",
    111: "/",
    144: "NumLock",
    145: "ScrollLock",
    160: "Shift",
    161: "Shift",
    162: "Control",
    163: "Control",
    164: "Alt",
    165: "Alt",
    173: "-",
    186: ";",
    187: "=",
    188: ",",
    189: "-",
    190: ".",
    191: "/",
    192: "`",
    219: "[",
    220: "\\",
    221: "]",
    222: "'",
  },
  Mp = {
    48: ")",
    49: "!",
    50: "@",
    51: "#",
    52: "$",
    53: "%",
    54: "^",
    55: "&",
    56: "*",
    57: "(",
    59: ":",
    61: "+",
    173: "_",
    186: ":",
    187: "+",
    188: "<",
    189: "_",
    190: ">",
    191: "?",
    192: "~",
    219: "{",
    220: "|",
    221: "}",
    222: '"',
  },
  sD = typeof navigator < "u" && /Mac/.test(navigator.platform),
  lD =
    typeof navigator < "u" &&
    /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (Bt = 0; Bt < 10; Bt++) Oo[48 + Bt] = Oo[96 + Bt] = String(Bt);
var Bt;
for (Bt = 1; Bt <= 24; Bt++) Oo[Bt + 111] = "F" + Bt;
var Bt;
for (Bt = 65; Bt <= 90; Bt++)
  ((Oo[Bt] = String.fromCharCode(Bt + 32)), (Mp[Bt] = String.fromCharCode(Bt)));
var Bt;
for (Ap in Oo) Mp.hasOwnProperty(Ap) || (Mp[Ap] = Oo[Ap]);
var Ap;
function rI(t) {
  var e =
      (sD && t.metaKey && t.shiftKey && !t.ctrlKey && !t.altKey) ||
      (lD && t.shiftKey && t.key && t.key.length == 1) ||
      t.key == "Unidentified",
    n =
      (!e && t.key) ||
      (t.shiftKey ? Mp : Oo)[t.keyCode] ||
      t.key ||
      "Unidentified";
  return (
    n == "Esc" && (n = "Escape"),
    n == "Del" && (n = "Delete"),
    n == "Left" && (n = "ArrowLeft"),
    n == "Up" && (n = "ArrowUp"),
    n == "Right" && (n = "ArrowRight"),
    n == "Down" && (n = "ArrowDown"),
    n
  );
}
var cD =
    typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform),
  uD = typeof navigator < "u" && /Win/.test(navigator.platform);
function dD(t) {
  let e = t.split(/-(?!$)/),
    n = e[e.length - 1];
  n == "Space" && (n = " ");
  let r, o, a, i;
  for (let s = 0; s < e.length - 1; s++) {
    let l = e[s];
    if (/^(cmd|meta|m)$/i.test(l)) i = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) o = !0;
    else if (/^s(hift)?$/i.test(l)) a = !0;
    else if (/^mod$/i.test(l)) cD ? (i = !0) : (o = !0);
    else throw new Error("Unrecognized modifier name: " + l);
  }
  return (
    r && (n = "Alt-" + n),
    o && (n = "Ctrl-" + n),
    i && (n = "Meta-" + n),
    a && (n = "Shift-" + n),
    n
  );
}
function fD(t) {
  let e = Object.create(null);
  for (let n in t) e[dD(n)] = t[n];
  return e;
}
function Wb(t, e, n = !0) {
  return (
    e.altKey && (t = "Alt-" + t),
    e.ctrlKey && (t = "Ctrl-" + t),
    e.metaKey && (t = "Meta-" + t),
    n && e.shiftKey && (t = "Shift-" + t),
    t
  );
}
function oI(t) {
  return new Ae({ props: { handleKeyDown: Vb(t) } });
}
function Vb(t) {
  let e = fD(t);
  return function (n, r) {
    let o = rI(r),
      a,
      i = e[Wb(o, r)];
    if (i && i(n.state, n.dispatch, n)) return !0;
    if (o.length == 1 && o != " ") {
      if (r.shiftKey) {
        let s = e[Wb(o, r, !1)];
        if (s && s(n.state, n.dispatch, n)) return !0;
      }
      if (
        (r.altKey || r.metaKey || r.ctrlKey) &&
        !(uD && r.ctrlKey && r.altKey) &&
        (a = Oo[r.keyCode]) &&
        a != o
      ) {
        let s = e[Wb(a, r)];
        if (s && s(n.state, n.dispatch, n)) return !0;
      }
    }
    return !1;
  };
}
var Np = 200,
  tn = function () {};
tn.prototype.append = function (e) {
  return e.length
    ? ((e = tn.from(e)),
      (!this.length && e) ||
        (e.length < Np && this.leafAppend(e)) ||
        (this.length < Np && e.leafPrepend(this)) ||
        this.appendInner(e))
    : this;
};
tn.prototype.prepend = function (e) {
  return e.length ? tn.from(e).append(this) : this;
};
tn.prototype.appendInner = function (e) {
  return new pD(this, e);
};
tn.prototype.slice = function (e, n) {
  return (
    e === void 0 && (e = 0),
    n === void 0 && (n = this.length),
    e >= n
      ? tn.empty
      : this.sliceInner(Math.max(0, e), Math.min(this.length, n))
  );
};
tn.prototype.get = function (e) {
  if (!(e < 0 || e >= this.length)) return this.getInner(e);
};
tn.prototype.forEach = function (e, n, r) {
  (n === void 0 && (n = 0),
    r === void 0 && (r = this.length),
    n <= r
      ? this.forEachInner(e, n, r, 0)
      : this.forEachInvertedInner(e, n, r, 0));
};
tn.prototype.map = function (e, n, r) {
  (n === void 0 && (n = 0), r === void 0 && (r = this.length));
  var o = [];
  return (
    this.forEach(
      function (a, i) {
        return o.push(e(a, i));
      },
      n,
      r,
    ),
    o
  );
};
tn.from = function (e) {
  return e instanceof tn ? e : e && e.length ? new aI(e) : tn.empty;
};
var aI = (function (t) {
  function e(r) {
    (t.call(this), (this.values = r));
  }
  (t && (e.__proto__ = t),
    (e.prototype = Object.create(t && t.prototype)),
    (e.prototype.constructor = e));
  var n = { length: { configurable: !0 }, depth: { configurable: !0 } };
  return (
    (e.prototype.flatten = function () {
      return this.values;
    }),
    (e.prototype.sliceInner = function (o, a) {
      return o == 0 && a == this.length ? this : new e(this.values.slice(o, a));
    }),
    (e.prototype.getInner = function (o) {
      return this.values[o];
    }),
    (e.prototype.forEachInner = function (o, a, i, s) {
      for (var l = a; l < i; l++)
        if (o(this.values[l], s + l) === !1) return !1;
    }),
    (e.prototype.forEachInvertedInner = function (o, a, i, s) {
      for (var l = a - 1; l >= i; l--)
        if (o(this.values[l], s + l) === !1) return !1;
    }),
    (e.prototype.leafAppend = function (o) {
      if (this.length + o.length <= Np)
        return new e(this.values.concat(o.flatten()));
    }),
    (e.prototype.leafPrepend = function (o) {
      if (this.length + o.length <= Np)
        return new e(o.flatten().concat(this.values));
    }),
    (n.length.get = function () {
      return this.values.length;
    }),
    (n.depth.get = function () {
      return 0;
    }),
    Object.defineProperties(e.prototype, n),
    e
  );
})(tn);
tn.empty = new aI([]);
var pD = (function (t) {
    function e(n, r) {
      (t.call(this),
        (this.left = n),
        (this.right = r),
        (this.length = n.length + r.length),
        (this.depth = Math.max(n.depth, r.depth) + 1));
    }
    return (
      t && (e.__proto__ = t),
      (e.prototype = Object.create(t && t.prototype)),
      (e.prototype.constructor = e),
      (e.prototype.flatten = function () {
        return this.left.flatten().concat(this.right.flatten());
      }),
      (e.prototype.getInner = function (r) {
        return r < this.left.length
          ? this.left.get(r)
          : this.right.get(r - this.left.length);
      }),
      (e.prototype.forEachInner = function (r, o, a, i) {
        var s = this.left.length;
        if (
          (o < s && this.left.forEachInner(r, o, Math.min(a, s), i) === !1) ||
          (a > s &&
            this.right.forEachInner(
              r,
              Math.max(o - s, 0),
              Math.min(this.length, a) - s,
              i + s,
            ) === !1)
        )
          return !1;
      }),
      (e.prototype.forEachInvertedInner = function (r, o, a, i) {
        var s = this.left.length;
        if (
          (o > s &&
            this.right.forEachInvertedInner(
              r,
              o - s,
              Math.max(a, s) - s,
              i + s,
            ) === !1) ||
          (a < s &&
            this.left.forEachInvertedInner(r, Math.min(o, s), a, i) === !1)
        )
          return !1;
      }),
      (e.prototype.sliceInner = function (r, o) {
        if (r == 0 && o == this.length) return this;
        var a = this.left.length;
        return o <= a
          ? this.left.slice(r, o)
          : r >= a
            ? this.right.slice(r - a, o - a)
            : this.left.slice(r, a).append(this.right.slice(0, o - a));
      }),
      (e.prototype.leafAppend = function (r) {
        var o = this.right.leafAppend(r);
        if (o) return new e(this.left, o);
      }),
      (e.prototype.leafPrepend = function (r) {
        var o = this.left.leafPrepend(r);
        if (o) return new e(o, this.right);
      }),
      (e.prototype.appendInner = function (r) {
        return this.left.depth >= Math.max(this.right.depth, r.depth) + 1
          ? new e(this.left, new e(this.right, r))
          : new e(this, r);
      }),
      e
    );
  })(tn),
  jb = tn;
var hD = 500,
  Oi = class t {
    constructor(e, n) {
      ((this.items = e), (this.eventCount = n));
    }
    popEvent(e, n) {
      if (this.eventCount == 0) return null;
      let r = this.items.length;
      for (; ; r--)
        if (this.items.get(r - 1).selection) {
          --r;
          break;
        }
      let o, a;
      n && ((o = this.remapping(r, this.items.length)), (a = o.maps.length));
      let i = e.tr,
        s,
        l,
        u = [],
        c = [];
      return (
        this.items.forEach(
          (d, f) => {
            if (!d.step) {
              (o || ((o = this.remapping(r, f + 1)), (a = o.maps.length)),
                a--,
                c.push(d));
              return;
            }
            if (o) {
              c.push(new Qr(d.map));
              let p = d.step.map(o.slice(a)),
                h;
              (p &&
                i.maybeStep(p).doc &&
                ((h = i.mapping.maps[i.mapping.maps.length - 1]),
                u.push(new Qr(h, void 0, void 0, u.length + c.length))),
                a--,
                h && o.appendMap(h, a));
            } else i.maybeStep(d.step);
            if (d.selection)
              return (
                (s = o ? d.selection.map(o.slice(a)) : d.selection),
                (l = new t(
                  this.items.slice(0, r).append(c.reverse().concat(u)),
                  this.eventCount - 1,
                )),
                !1
              );
          },
          this.items.length,
          0,
        ),
        { remaining: l, transform: i, selection: s }
      );
    }
    addTransform(e, n, r, o) {
      let a = [],
        i = this.eventCount,
        s = this.items,
        l = !o && s.length ? s.get(s.length - 1) : null;
      for (let c = 0; c < e.steps.length; c++) {
        let d = e.steps[c].invert(e.docs[c]),
          f = new Qr(e.mapping.maps[c], d, n),
          p;
        ((p = l && l.merge(f)) &&
          ((f = p), c ? a.pop() : (s = s.slice(0, s.length - 1))),
          a.push(f),
          n && (i++, (n = void 0)),
          o || (l = f));
      }
      let u = i - r.depth;
      return (u > gD && ((s = mD(s, u)), (i -= u)), new t(s.append(a), i));
    }
    remapping(e, n) {
      let r = new gu();
      return (
        this.items.forEach(
          (o, a) => {
            let i =
              o.mirrorOffset != null && a - o.mirrorOffset >= e
                ? r.maps.length - o.mirrorOffset
                : void 0;
            r.appendMap(o.map, i);
          },
          e,
          n,
        ),
        r
      );
    }
    addMaps(e) {
      return this.eventCount == 0
        ? this
        : new t(this.items.append(e.map((n) => new Qr(n))), this.eventCount);
    }
    rebased(e, n) {
      if (!this.eventCount) return this;
      n = Math.min(this.items.length, n);
      let r = [],
        o = this.items.length - n,
        a = e.mapping,
        i = e.steps.length,
        s = this.eventCount;
      this.items.forEach((f) => {
        f.selection && s--;
      }, o);
      let l = n;
      this.items.forEach((f) => {
        let p = a.getMirror(--l);
        if (p == null) return;
        i = Math.min(i, p);
        let h = a.maps[p];
        if (f.step) {
          let m = e.steps[p].invert(e.docs[p]),
            b = f.selection && f.selection.map(a.slice(l + 1, p));
          (b && s++, r.push(new Qr(h, m, b)));
        } else r.push(new Qr(h));
      }, o);
      let u = [];
      for (let f = n; f < i; f++) u.push(new Qr(a.maps[f]));
      let c = this.items.slice(0, o).append(u).append(r),
        d = new t(c, s);
      return (
        d.emptyItemCount() > hD &&
          (d = d.compress(this.items.length - r.length)),
        d
      );
    }
    emptyItemCount() {
      let e = 0;
      return (
        this.items.forEach((n) => {
          n.step || e++;
        }),
        e
      );
    }
    compress(e = this.items.length) {
      let n = this.remapping(0, e),
        r = n.maps.length,
        o = [],
        a = 0;
      return (
        this.items.forEach(
          (i, s) => {
            if (s >= e) (o.push(i), i.selection && a++);
            else if (i.step) {
              let l = i.step.map(n.slice(r)),
                u = l && l.getMap();
              if ((r--, u && n.appendMap(u, r), l)) {
                let c = i.selection && i.selection.map(n.slice(r));
                c && a++;
                let d = new Qr(u.invert(), l, c),
                  f,
                  p = o.length - 1;
                (f = o.length && o[p].merge(d)) ? (o[p] = f) : o.push(d);
              }
            } else i.map && r--;
          },
          this.items.length,
          0,
        ),
        new t(jb.from(o.reverse()), a)
      );
    }
  };
Oi.empty = new Oi(jb.empty, 0);
function mD(t, e) {
  let n;
  return (
    t.forEach((r, o) => {
      if (r.selection && e-- == 0) return ((n = o), !1);
    }),
    t.slice(n)
  );
}
var Qr = class t {
    constructor(e, n, r, o) {
      ((this.map = e),
        (this.step = n),
        (this.selection = r),
        (this.mirrorOffset = o));
    }
    merge(e) {
      if (this.step && e.step && !e.selection) {
        let n = e.step.merge(this.step);
        if (n) return new t(n.getMap().invert(), n, this.selection);
      }
    }
  },
  Yr = class {
    constructor(e, n, r, o, a) {
      ((this.done = e),
        (this.undone = n),
        (this.prevRanges = r),
        (this.prevTime = o),
        (this.prevComposition = a));
    }
  },
  gD = 20;
function yD(t, e, n, r) {
  let o = n.getMeta(Ma),
    a;
  if (o) return o.historyState;
  n.getMeta(cI) && (t = new Yr(t.done, t.undone, null, 0, -1));
  let i = n.getMeta("appendedTransaction");
  if (n.steps.length == 0) return t;
  if (i && i.getMeta(Ma))
    return i.getMeta(Ma).redo
      ? new Yr(
          t.done.addTransform(n, void 0, r, Rp(e)),
          t.undone,
          iI(n.mapping.maps),
          t.prevTime,
          t.prevComposition,
        )
      : new Yr(
          t.done,
          t.undone.addTransform(n, void 0, r, Rp(e)),
          null,
          t.prevTime,
          t.prevComposition,
        );
  if (
    n.getMeta("addToHistory") !== !1 &&
    !(i && i.getMeta("addToHistory") === !1)
  ) {
    let s = n.getMeta("composition"),
      l =
        t.prevTime == 0 ||
        (!i &&
          t.prevComposition != s &&
          (t.prevTime < (n.time || 0) - r.newGroupDelay ||
            !bD(n, t.prevRanges))),
      u = i ? Kb(t.prevRanges, n.mapping) : iI(n.mapping.maps);
    return new Yr(
      t.done.addTransform(n, l ? e.selection.getBookmark() : void 0, r, Rp(e)),
      Oi.empty,
      u,
      n.time,
      s ?? t.prevComposition,
    );
  } else
    return (a = n.getMeta("rebased"))
      ? new Yr(
          t.done.rebased(n, a),
          t.undone.rebased(n, a),
          Kb(t.prevRanges, n.mapping),
          t.prevTime,
          t.prevComposition,
        )
      : new Yr(
          t.done.addMaps(n.mapping.maps),
          t.undone.addMaps(n.mapping.maps),
          Kb(t.prevRanges, n.mapping),
          t.prevTime,
          t.prevComposition,
        );
}
function bD(t, e) {
  if (!e) return !1;
  if (!t.docChanged) return !0;
  let n = !1;
  return (
    t.mapping.maps[0].forEach((r, o) => {
      for (let a = 0; a < e.length; a += 2)
        r <= e[a + 1] && o >= e[a] && (n = !0);
    }),
    n
  );
}
function iI(t) {
  let e = [];
  for (let n = t.length - 1; n >= 0 && e.length == 0; n--)
    t[n].forEach((r, o, a, i) => e.push(a, i));
  return e;
}
function Kb(t, e) {
  if (!t) return null;
  let n = [];
  for (let r = 0; r < t.length; r += 2) {
    let o = e.map(t[r], 1),
      a = e.map(t[r + 1], -1);
    o <= a && n.push(o, a);
  }
  return n;
}
function vD(t, e, n) {
  let r = Rp(e),
    o = Ma.get(e).spec.config,
    a = (n ? t.undone : t.done).popEvent(e, r);
  if (!a) return null;
  let i = a.selection.resolve(a.transform.doc),
    s = (n ? t.done : t.undone).addTransform(
      a.transform,
      e.selection.getBookmark(),
      o,
      r,
    ),
    l = new Yr(n ? s : a.remaining, n ? a.remaining : s, null, 0, -1);
  return a.transform.setSelection(i).setMeta(Ma, { redo: n, historyState: l });
}
var Gb = !1,
  sI = null;
function Rp(t) {
  let e = t.plugins;
  if (sI != e) {
    ((Gb = !1), (sI = e));
    for (let n = 0; n < e.length; n++)
      if (e[n].spec.historyPreserveItems) {
        Gb = !0;
        break;
      }
  }
  return Gb;
}
function lI(t) {
  return t.setMeta(cI, !0);
}
var Ma = new We("history"),
  cI = new We("closeHistory");
function uI(t = {}) {
  return (
    (t = { depth: t.depth || 100, newGroupDelay: t.newGroupDelay || 500 }),
    new Ae({
      key: Ma,
      state: {
        init() {
          return new Yr(Oi.empty, Oi.empty, null, 0, -1);
        },
        apply(e, n, r) {
          return yD(n, r, e, t);
        },
      },
      config: t,
      props: {
        handleDOMEvents: {
          beforeinput(e, n) {
            let r = n.inputType,
              o = r == "historyUndo" ? Xb : r == "historyRedo" ? Jb : null;
            return !o || !e.editable
              ? !1
              : (n.preventDefault(), o(e.state, e.dispatch));
          },
        },
      },
    })
  );
}
function Op(t, e) {
  return (n, r) => {
    let o = Ma.getState(n);
    if (!o || (t ? o.undone : o.done).eventCount == 0) return !1;
    if (r) {
      let a = vD(o, n, t);
      a && r(e ? a.scrollIntoView() : a);
    }
    return !0;
  };
}
var Xb = Op(!1, !0),
  Jb = Op(!0, !0),
  uq = Op(!1, !1),
  dq = Op(!0, !1);
function dI(t) {
  return t.getMeta(Ma) != null;
}
function Hp(t) {
  let { state: e, transaction: n } = t,
    { selection: r } = n,
    { doc: o } = n,
    { storedMarks: a } = n;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return a;
    },
    get selection() {
      return r;
    },
    get doc() {
      return o;
    },
    get tr() {
      return ((r = n.selection), (o = n.doc), (a = n.storedMarks), n);
    },
  };
}
var il = class NI {
    constructor(e) {
      ((this.editor = e.editor),
        (this.rawCommands = this.editor.extensionManager.commands),
        (this.customState = e.state));
    }
    get hasCustomState() {
      return !!this.customState;
    }
    get state() {
      return this.customState || this.editor.state;
    }
    get commands() {
      let { rawCommands: e, editor: n, state: r } = this,
        { view: o } = n,
        { tr: a } = r,
        i = this.buildProps(a);
      return Object.fromEntries(
        Object.entries(e).map(([s, l]) => [
          s,
          (...c) => {
            let d = l(...c)(i);
            return (
              !a.getMeta("preventDispatch") &&
                !this.hasCustomState &&
                o.dispatch(a),
              d
            );
          },
        ]),
      );
    }
    get chain() {
      return () => this.createChain();
    }
    get can() {
      return () => this.createCan();
    }
    createChain(e, n = !0) {
      let { rawCommands: r, editor: o, state: a } = this,
        { view: i } = o,
        s = [],
        l = !!e,
        u = e || a.tr,
        c = () => (
          !l &&
            n &&
            !u.getMeta("preventDispatch") &&
            !this.hasCustomState &&
            i.dispatch(u),
          s.every((f) => f === !0)
        ),
        d = {
          ...Object.fromEntries(
            Object.entries(r).map(([f, p]) => [
              f,
              (...m) => {
                let b = this.buildProps(u, n),
                  g = p(...m)(b);
                return (s.push(g), d);
              },
            ]),
          ),
          run: c,
        };
      return d;
    }
    static createFakeChain() {
      let e = new Proxy(
        {},
        {
          get: (n, r) => {
            if (r !== "then") return r === "run" ? () => !1 : () => e;
          },
        },
      );
      return e;
    }
    createCan(e) {
      let { rawCommands: n, state: r } = this,
        o = !1,
        a = e || r.tr,
        i = this.buildProps(a, o);
      return {
        ...Object.fromEntries(
          Object.entries(n).map(([s, l]) => [
            s,
            (...u) => l(...u)({ ...i, dispatch: void 0 }),
          ]),
        ),
        chain: () => this.createChain(a, o),
      };
    }
    static createFallbackCan() {
      let e = NI.createFakeChain();
      return new Proxy(
        { chain: () => e },
        {
          get: (n, r) => {
            if (r !== "then") return r === "chain" ? n.chain : () => !1;
          },
        },
      );
    }
    buildProps(e, n = !0) {
      let { rawCommands: r, editor: o, state: a } = this,
        { view: i } = o,
        s = {
          tr: e,
          editor: o,
          view: i,
          state: Hp({ state: a, transaction: e }),
          dispatch: n ? () => {} : void 0,
          chain: () => this.createChain(e, n),
          can: () => this.createCan(e),
          get commands() {
            return Object.fromEntries(
              Object.entries(r).map(([l, u]) => [l, (...c) => u(...c)(s)]),
            );
          },
        };
      return s;
    }
  },
  xD =
    () =>
    ({ editor: t, view: e }) => (
      requestAnimationFrame(() => {
        if (!t.isDestroyed) {
          var n;
          (e.dom.blur(),
            (n = window) === null ||
              n === void 0 ||
              (n = n.getSelection()) === null ||
              n === void 0 ||
              n.removeAllRanges());
        }
      }),
      !0
    ),
  kD =
    (t = !0) =>
    ({ commands: e }) =>
      e.setContent("", { emitUpdate: t }),
  SD =
    () =>
    ({ tr: t, dispatch: e }) => {
      let { selection: n } = t,
        { ranges: r } = n;
      if (!e) return !0;
      let o = t.mapping.maps.length;
      return (
        r.forEach(({ $from: a, $to: i }) => {
          let s = a.pos,
            l = i.pos,
            u = t.mapping.slice(o),
            c = 1;
          t.doc.nodesBetween(u.map(s), u.map(l), (d, f) => {
            c = Math.max(c, t.doc.resolve(f).depth + 1);
          });
          for (let d = 0; d < c; d += 1) {
            let f = t.doc,
              p = t.mapping.maps.length,
              h = t.mapping.slice(o),
              m = p,
              b = t.mapping.slice(p),
              g = h.map(s),
              v = h.map(l);
            if (
              (f.nodesBetween(g, v, (x, S) => {
                if (x.type.isText) return;
                t.mapping.maps.length !== m &&
                  ((m = t.mapping.maps.length), (b = t.mapping.slice(p)));
                let I = t.doc.resolve(b.map(S)),
                  M = t.doc.resolve(b.map(S + x.nodeSize)),
                  A = I.blockRange(M);
                if (!A) return;
                let R = Lo(A);
                if (x.type.isTextblock) {
                  let { defaultType: z } = I.parent.contentMatchAt(I.index()),
                    P = t.doc.nodeAt(A.start);
                  z &&
                    P &&
                    !P.hasMarkup(z) &&
                    z.validContent(P.content) &&
                    t.setNodeMarkup(A.start, z);
                }
                (R || R === 0) && t.lift(A, R);
              }),
              t.doc.eq(f))
            )
              break;
          }
        }),
        !0
      );
    },
  wD = (t) => (e) => t(e),
  CD =
    () =>
    ({ state: t, dispatch: e }) =>
      ib(t, e),
  ID =
    (t, e) =>
    ({ editor: n, tr: r }) => {
      let { state: o } = n,
        a = o.doc.slice(t.from, t.to);
      r.deleteRange(t.from, t.to);
      let i = r.mapping.map(e);
      return (
        r.insert(i, a.content),
        r.setSelection(new ue(r.doc.resolve(Math.max(i - 1, 0)))),
        !0
      );
    },
  ED =
    () =>
    ({ tr: t, dispatch: e }) => {
      let { selection: n } = t,
        r = n.$anchor.node();
      if (r.content.size > 0) return !1;
      let o = t.selection.$anchor;
      for (let a = o.depth; a > 0; a -= 1)
        if (o.node(a).type === r.type) {
          if (e) {
            let i = o.before(a),
              s = o.after(a);
            t.delete(i, s).scrollIntoView();
          }
          return !0;
        }
      return !1;
    };
function Ft(t, e) {
  if (typeof t == "string") {
    if (!e.nodes[t])
      throw Error(
        `There is no node type named '${t}'. Maybe you forgot to add the extension?`,
      );
    return e.nodes[t];
  }
  return t;
}
var LD =
    (t) =>
    ({ tr: e, state: n, dispatch: r }) => {
      let o = Ft(t, n.schema),
        a = e.selection.$anchor;
      for (let i = a.depth; i > 0; i -= 1)
        if (a.node(i).type === o) {
          if (r) {
            let s = a.before(i),
              l = a.after(i);
            e.delete(s, l).scrollIntoView();
          }
          return !0;
        }
      return !1;
    },
  TD =
    (t) =>
    ({ tr: e, dispatch: n }) => {
      let { from: r, to: o } = t;
      return (n && e.delete(r, o), !0);
    },
  AD = (t) => (t.content ? /^text(\*|\+)/.test(t.content) : !1),
  fI = (t, e, n) => {
    if (
      !t.parent.isInline ||
      (n === "left" && t.pos > t.start()) ||
      (n === "right" && t.pos < t.end())
    )
      return t.pos;
    let r = e.nodes[t.parent.type.name].spec;
    return AD(r) ? (n === "left" ? t.start() - 1 : t.end() + 1) : t.pos;
  },
  MD = (t, e, n) => ({ from: fI(t, n, "left"), to: fI(e, n, "right") }),
  ND =
    () =>
    ({ state: t, dispatch: e }) => {
      if (t.selection.empty) return !1;
      if (e) {
        let n = t.tr,
          { ranges: r } = t.selection,
          o =
            t.selection instanceof ue
              ? t.selection.$from.marksAcross(t.selection.$to)
              : null,
          a = n.steps.length;
        (r.forEach((i) => {
          let s = n.mapping.slice(a),
            l = n.doc.resolve(s.map(i.$from.pos)),
            u = n.doc.resolve(s.map(i.$to.pos)),
            { from: c, to: d } = MD(l, u, t.schema);
          n.deleteRange(c, d);
        }),
          n.selection.empty ||
            n.setSelection(ue.near(n.doc.resolve(n.selection.from))),
          o && n.ensureMarks(o),
          n.scrollIntoView(),
          e(n));
      }
      return !0;
    },
  RD =
    () =>
    ({ commands: t }) =>
      t.keyboardShortcut("Enter"),
  OD =
    () =>
    ({ state: t, dispatch: e }) =>
      ab(t, e);
function tv(t) {
  return Object.prototype.toString.call(t) === "[object RegExp]";
}
function Up(t, e, n = { strict: !0 }) {
  let r = Object.keys(e);
  return r.length
    ? r.every((o) =>
        n.strict ? e[o] === t[o] : tv(e[o]) ? e[o].test(t[o]) : e[o] === t[o],
      )
    : !0;
}
function RI(t, e, n = {}) {
  return t.find(
    (r) =>
      r.type === e &&
      Up(Object.fromEntries(Object.keys(n).map((o) => [o, r.attrs[o]])), n),
  );
}
function pI(t, e, n = {}) {
  return !!RI(t, e, n);
}
function nv(t, e, n) {
  if (!t || !e) return;
  let r = t.parent.childAfter(t.parentOffset);
  if (
    ((!r.node || !r.node.marks.some((l) => l.type === e)) &&
      (r = t.parent.childBefore(t.parentOffset)),
    !r.node || !r.node.marks.some((l) => l.type === e))
  )
    return;
  if (!n) {
    let l = r.node.marks.find((u) => u.type === e);
    l && (n = l.attrs);
  }
  if (!RI([...r.node.marks], e, n)) return;
  let o = r.index,
    a = t.start() + r.offset,
    i = o + 1,
    s = a + r.node.nodeSize;
  for (; o > 0 && pI([...t.parent.child(o - 1).marks], e, n);)
    ((o -= 1), (a -= t.parent.child(o).nodeSize));
  for (; i < t.parent.childCount && pI([...t.parent.child(i).marks], e, n);)
    ((s += t.parent.child(i).nodeSize), (i += 1));
  return { from: a, to: s };
}
function Po(t, e) {
  if (typeof t == "string") {
    if (!e.marks[t])
      throw Error(
        `There is no mark type named '${t}'. Maybe you forgot to add the extension?`,
      );
    return e.marks[t];
  }
  return t;
}
var PD =
    (t, e) =>
    ({ tr: n, state: r, dispatch: o }) => {
      let a = Po(t, r.schema),
        { doc: i, selection: s } = n,
        { $from: l, from: u, to: c } = s;
      if (o) {
        let d = nv(l, a, e);
        if (d && d.from <= u && d.to >= c) {
          let f = ue.create(i, d.from, d.to);
          n.setSelection(f);
        }
      }
      return !0;
    },
  DD = (t) => (e) => {
    let n = typeof t == "function" ? t(e) : t;
    for (let r = 0; r < n.length; r += 1) if (n[r](e)) return !0;
    return !1;
  };
function $p(t) {
  return t instanceof ue;
}
function Pi(t = 0, e = 0, n = 0) {
  return Math.min(Math.max(t, e), n);
}
function Qb(t, e = null) {
  if (!e) return null;
  let n = ke.atStart(t),
    r = ke.atEnd(t);
  if (e === "start" || e === !0) return n;
  if (e === "end") return r;
  let o = n.from,
    a = r.to;
  return e === "all"
    ? ue.create(t, Pi(0, o, a), Pi(t.content.size, o, a))
    : ue.create(t, Pi(e, o, a), Pi(e, o, a));
}
function Bu() {
  return (
    ["Android"].includes(navigator.platform) ||
    /android/i.test(navigator.userAgent)
  );
}
function Di() {
  return (
    [
      "iPad Simulator",
      "iPhone Simulator",
      "iPod Simulator",
      "iPad",
      "iPhone",
      "iPod",
    ].includes(navigator.platform) ||
    (navigator.userAgent.includes("Mac") && "ontouchend" in document)
  );
}
function _D() {
  return typeof navigator < "u"
    ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
    : !1;
}
var BD =
    (t = null, e = {}) =>
    ({ editor: n, view: r, tr: o, dispatch: a }) => {
      e = { scrollIntoView: !0, ...e };
      let i = () => {
        ((Di() || Bu()) && r.dom.focus(),
          _D() && !Di() && !Bu() && r.dom.focus({ preventScroll: !0 }),
          requestAnimationFrame(() => {
            n.isDestroyed ||
              (r.focus(), e?.scrollIntoView && n.commands.scrollIntoView());
          }));
      };
      try {
        if ((r.hasFocus() && t === null) || t === !1) return !0;
      } catch {
        return !1;
      }
      if (a && t === null && !$p(n.state.selection)) return (i(), !0);
      let s = Qb(o.doc, t) || n.state.selection,
        l = n.state.selection.eq(s);
      return (
        a &&
          (l || o.setSelection(s),
          l && o.storedMarks && o.setStoredMarks(o.storedMarks),
          i()),
        !0
      );
    },
  FD = (t, e) => (n) => t.every((r, o) => e(r, { ...n, index: o })),
  zD =
    (t, e) =>
    ({ tr: n, commands: r }) =>
      r.insertContentAt({ from: n.selection.from, to: n.selection.to }, t, e),
  OI = (t) => {
    let e = t.childNodes;
    for (let n = e.length - 1; n >= 0; n -= 1) {
      let r = e[n];
      r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue)
        ? t.removeChild(r)
        : r.nodeType === 1 && OI(r);
    }
    return t;
  };
function Pp(t) {
  if (typeof window > "u")
    throw new Error(
      "[tiptap error]: there is no window object available, so this function cannot be used",
    );
  let e = `<body>${t}</body>`,
    n = new window.DOMParser().parseFromString(e, "text/html").body;
  return OI(n);
}
function PI(t) {
  return typeof t?.nodesBetween == "function";
}
function sl(t, e, n) {
  if (PI(t)) return t;
  let r = typeof t == "object" && t !== null;
  n = { slice: !0, parseOptions: {}, ...n };
  let o = typeof t == "string";
  if (r)
    try {
      if (Array.isArray(t) && t.length > 0)
        return U.fromArray(t.map((i) => e.nodeFromJSON(i)));
      let a = e.nodeFromJSON(t);
      return (n.errorOnInvalidContent && a.check(), a);
    } catch (a) {
      if (n.errorOnInvalidContent)
        throw new Error("[tiptap error]: Invalid JSON content", { cause: a });
      return (
        console.warn(
          "[tiptap warn]: Invalid content.",
          "Passed value:",
          t,
          "Error:",
          a,
        ),
        sl("", e, n)
      );
    }
  if (o) {
    if (n.errorOnInvalidContent) {
      let i = !1,
        s = "",
        l = new xi({
          topNode: e.spec.topNode,
          marks: e.spec.marks,
          nodes: e.spec.nodes.append({
            __tiptap__private__unknown__catch__all__node: {
              content: "inline*",
              group: "block",
              parseDOM: [
                {
                  tag: "*",
                  getAttrs: (u) => (
                    (i = !0),
                    (s = typeof u == "string" ? u : u.outerHTML),
                    null
                  ),
                },
              ],
            },
          }),
        });
      if (
        (n.slice
          ? Co.fromSchema(l).parseSlice(Pp(t), n.parseOptions)
          : Co.fromSchema(l).parse(Pp(t), n.parseOptions),
        n.errorOnInvalidContent && i)
      )
        throw new Error("[tiptap error]: Invalid HTML content", {
          cause: new Error(`Invalid element found: ${s}`),
        });
    }
    let a = Co.fromSchema(e);
    return n.slice
      ? a.parseSlice(Pp(t), n.parseOptions).content
      : a.parse(Pp(t), n.parseOptions);
  }
  return sl("", e, n);
}
function DI(t) {
  return !("type" in t);
}
function _I(t, e, n) {
  let r = t.steps.length - 1;
  if (r < e) return;
  let o = t.steps[r];
  if (!(o instanceof Dt || o instanceof _t)) return;
  let a = t.mapping.maps[r],
    i = 0;
  (a.forEach((s, l, u, c) => {
    i === 0 && (i = c);
  }),
    t.setSelection(ke.near(t.doc.resolve(i), n)));
}
var UD =
  (t, e, n) =>
  ({ tr: r, dispatch: o, editor: a }) => {
    if (o) {
      n = {
        parseOptions: a.options.parseOptions,
        updateSelection: !0,
        applyInputRules: !1,
        applyPasteRules: !1,
        ...n,
      };
      let s,
        l = (b) => {
          a.emit("contentError", {
            editor: a,
            error: b,
            disableCollaboration: () => {
              "collaboration" in a.storage &&
                typeof a.storage.collaboration == "object" &&
                a.storage.collaboration &&
                (a.storage.collaboration.isDisabled = !0);
            },
          });
        },
        u = { preserveWhitespace: "full", ...n.parseOptions };
      if (
        !n.errorOnInvalidContent &&
        !a.options.enableContentCheck &&
        a.options.emitContentError
      )
        try {
          sl(e, a.schema, { parseOptions: u, errorOnInvalidContent: !0 });
        } catch (b) {
          l(b);
        }
      try {
        var i;
        s = sl(e, a.schema, {
          parseOptions: u,
          errorOnInvalidContent:
            (i = n.errorOnInvalidContent) !== null && i !== void 0
              ? i
              : a.options.enableContentCheck,
        });
      } catch (b) {
        return (l(b), !1);
      }
      let { from: c, to: d } =
          typeof t == "number"
            ? { from: t, to: t }
            : { from: t.from, to: t.to },
        f = !0,
        p = !0,
        h = DI(s) ? s.content : [s];
      if (
        (h.forEach((b) => {
          (b.check(),
            (f = f ? b.isText && b.marks.length === 0 : !1),
            (p = p ? b.isBlock : !1));
        }),
        c === d && p)
      ) {
        let { parent: b } = r.doc.resolve(c);
        b.isTextblock &&
          !b.type.spec.code &&
          !b.childCount &&
          ((c -= 1), (d += 1));
      }
      let m;
      if (f)
        (Array.isArray(e)
          ? (m = e.map((b) => b.text || "").join(""))
          : PI(e)
            ? (m = h
                .map((b) => {
                  var g;
                  return (g = b.text) !== null && g !== void 0 ? g : "";
                })
                .join(""))
            : typeof e == "object" && e && e.text
              ? (m = e.text)
              : (m = e),
          r.insertText(m, c, d));
      else {
        m = U.from(h);
        let b = r.doc.resolve(c),
          g = b.node(),
          v = b.parentOffset === 0,
          x = g.isText || g.isTextblock,
          S = g.content.size > 0;
        (v && x && S && p && (c = Math.max(0, c - 1)), r.replaceWith(c, d, h));
      }
      (n.updateSelection && _I(r, r.steps.length - 1, -1),
        n.applyInputRules && r.setMeta("applyInputRules", { from: c, text: m }),
        n.applyPasteRules &&
          r.setMeta("applyPasteRules", { from: c, text: m }));
    }
    return !0;
  };
function BI(t) {
  for (let e = 0; e < t.edgeCount; e += 1) {
    let { type: n } = t.edge(e);
    if (n.isTextblock && !n.hasRequiredAttrs()) return n;
  }
  return null;
}
var HD =
    (t = {}) =>
    ({ tr: e, dispatch: n, editor: r }) => {
      let { pos: o, attrs: a, content: i, updateSelection: s = !0 } = t,
        l;
      typeof o == "number"
        ? (l = e.doc.resolve(o))
        : o
          ? (l = o)
          : (l = e.selection.$from);
      let u = BI(l.parent.contentMatchAt(l.index()));
      if (!u) return !1;
      let c = Object.keys(u.spec.attrs || {}),
        d = a
          ? Object.fromEntries(Object.entries(a).filter(([p]) => c.includes(p)))
          : {},
        f;
      if (i) {
        let p = sl(i, r.schema);
        f = u.createAndFill(d, p);
      } else f = u.createAndFill(d);
      return f
        ? (n && (e.insert(l.pos, f), s && _I(e, e.steps.length - 1, -1)), !0)
        : !1;
    },
  $D =
    () =>
    ({ state: t, dispatch: e }) =>
      zC(t, e),
  qD =
    () =>
    ({ state: t, dispatch: e }) =>
      UC(t, e),
  WD =
    () =>
    ({ state: t, dispatch: e }) =>
      Qy(t, e),
  VD =
    () =>
    ({ state: t, dispatch: e }) =>
      eb(t, e),
  FI = (t, e) => {
    let n = t.resolve(e),
      r = n.nodeBefore,
      o = n.nodeAfter;
    return !r || !o ? !1 : !r.type.spec.isolating && !o.type.spec.isolating;
  },
  jD =
    () =>
    ({ state: t, dispatch: e, tr: n }) => {
      try {
        let r = Gs(t.doc, t.selection.$from.pos, -1);
        return r == null || !FI(t.doc, r) ? !1 : (n.join(r, 2), e && e(n), !0);
      } catch {
        return !1;
      }
    },
  KD =
    () =>
    ({ state: t, dispatch: e, tr: n }) => {
      try {
        let r = Gs(t.doc, t.selection.$from.pos, 1);
        return r == null || !FI(t.doc, r) ? !1 : (n.join(r, 2), e && e(n), !0);
      } catch {
        return !1;
      }
    },
  GD =
    () =>
    ({ state: t, dispatch: e }) =>
      hp(t, e),
  XD =
    () =>
    ({ state: t, dispatch: e }) =>
      mp(t, e);
function zI() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function JD(t) {
  let e = t.split(/-(?!$)/),
    n = e[e.length - 1];
  n === "Space" && (n = " ");
  let r, o, a, i;
  for (let s = 0; s < e.length - 1; s += 1) {
    let l = e[s];
    if (/^(cmd|meta|m)$/i.test(l)) i = !0;
    else if (/^a(lt)?$/i.test(l)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(l)) o = !0;
    else if (/^s(hift)?$/i.test(l)) a = !0;
    else if (/^mod$/i.test(l)) Di() || zI() ? (i = !0) : (o = !0);
    else throw new Error(`Unrecognized modifier name: ${l}`);
  }
  return (
    r && (n = `Alt-${n}`),
    o && (n = `Ctrl-${n}`),
    i && (n = `Meta-${n}`),
    a && (n = `Shift-${n}`),
    n
  );
}
var QD =
  (t) =>
  ({ editor: e, view: n, tr: r, dispatch: o }) => {
    let a = JD(t).split(/-(?!$)/),
      i = a.find((u) => !["Alt", "Ctrl", "Meta", "Shift"].includes(u)),
      s = new KeyboardEvent("keydown", {
        key: i === "Space" ? " " : i,
        altKey: a.includes("Alt"),
        ctrlKey: a.includes("Ctrl"),
        metaKey: a.includes("Meta"),
        shiftKey: a.includes("Shift"),
        bubbles: !0,
        cancelable: !0,
      }),
      l = e.captureTransaction(() => {
        n.someProp("handleKeyDown", (u) => u(n, s));
      });
    return (
      l?.steps.forEach((u) => {
        let c = u.map(r.mapping);
        c && o && r.maybeStep(c);
      }),
      !0
    );
  };
function Zr(t, e, n = {}) {
  let { from: r, to: o, empty: a } = t.selection,
    i = e ? Ft(e, t.schema) : null,
    s = [];
  t.doc.nodesBetween(r, o, (c, d) => {
    if (c.isText) return;
    let f = Math.max(r, d),
      p = Math.min(o, d + c.nodeSize);
    s.push({ node: c, from: f, to: p });
  });
  let l = o - r,
    u = s
      .filter((c) => (i ? i.name === c.node.type.name : !0))
      .filter((c) => Up(c.node.attrs, n, { strict: !1 }));
  return a ? !!u.length : u.reduce((c, d) => c + d.to - d.from, 0) >= l;
}
var YD =
    (t, e = {}) =>
    ({ state: n, dispatch: r }) =>
      Zr(n, Ft(t, n.schema), e) ? HC(n, r) : !1,
  ZD =
    () =>
    ({ state: t, dispatch: e }) =>
      sb(t, e),
  e_ =
    (t) =>
    ({ state: e, dispatch: n }) => {
      let r = Ft(t, e.schema);
      return KC(r)(e, n);
    },
  t_ =
    () =>
    ({ state: t, dispatch: e }) =>
      rb(t, e);
function qp(t, e) {
  return e.nodes[t] ? "node" : e.marks[t] ? "mark" : null;
}
function hI(t, e) {
  let n = typeof e == "string" ? [e] : e;
  return Object.keys(t).reduce(
    (r, o) => (n.includes(o) || (r[o] = t[o]), r),
    {},
  );
}
var n_ =
    (t, e) =>
    ({ tr: n, state: r, dispatch: o }) => {
      let a = null,
        i = null,
        s = qp(typeof t == "string" ? t : t.name, r.schema);
      if (!s) return !1;
      (s === "node" && (a = Ft(t, r.schema)),
        s === "mark" && (i = Po(t, r.schema)));
      let l = !1;
      return (
        n.selection.ranges.forEach((u) => {
          r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, d) => {
            (a &&
              a === c.type &&
              ((l = !0), o && n.setNodeMarkup(d, void 0, hI(c.attrs, e))),
              i &&
                c.marks.length &&
                c.marks.forEach((f) => {
                  i === f.type &&
                    ((l = !0),
                    o &&
                      n.addMark(d, d + c.nodeSize, i.create(hI(f.attrs, e))));
                }));
          });
        }),
        l
      );
    },
  r_ =
    () =>
    ({ tr: t, dispatch: e }) => (e && t.scrollIntoView(), !0),
  o_ =
    () =>
    ({ tr: t, dispatch: e }) => {
      if (e) {
        let n = new En(t.doc);
        t.setSelection(n);
      }
      return !0;
    },
  a_ =
    () =>
    ({ state: t, dispatch: e }) =>
      Yy(t, e),
  i_ =
    () =>
    ({ state: t, dispatch: e }) =>
      tb(t, e),
  s_ =
    () =>
    ({ state: t, dispatch: e }) =>
      $C(t, e),
  l_ =
    () =>
    ({ state: t, dispatch: e }) =>
      cb(t, e),
  c_ =
    () =>
    ({ state: t, dispatch: e }) =>
      lb(t, e);
function Yb(t, e, n = {}, r = {}) {
  return sl(t, e, {
    slice: !1,
    parseOptions: n,
    errorOnInvalidContent: r.errorOnInvalidContent,
  });
}
var u_ =
  (
    t,
    { errorOnInvalidContent: e, emitUpdate: n = !0, parseOptions: r = {} } = {},
  ) =>
  ({ editor: o, tr: a, dispatch: i, commands: s }) => {
    let { doc: l } = a;
    if (r.preserveWhitespace !== "full") {
      let u = Yb(t, o.schema, r, {
        errorOnInvalidContent: e ?? o.options.enableContentCheck,
      });
      if (i) {
        let c = DI(u) ? u.content : [u];
        a.replaceWith(0, l.content.size, c).setMeta("preventUpdate", !n);
      }
      return !0;
    }
    return (
      i && a.setMeta("preventUpdate", !n),
      s.insertContentAt({ from: 0, to: l.content.size }, t, {
        parseOptions: r,
        errorOnInvalidContent: e ?? o.options.enableContentCheck,
      })
    );
  };
function UI(t, e) {
  let n = Po(e, t.schema),
    { from: r, to: o, empty: a } = t.selection,
    i = [];
  a
    ? (t.storedMarks && i.push(...t.storedMarks),
      i.push(...t.selection.$head.marks()))
    : t.doc.nodesBetween(r, o, (l) => {
        i.push(...l.marks);
      });
  let s = i.find((l) => l.type.name === n.name);
  return s ? { ...s.attrs } : {};
}
function rv(t, e) {
  let n = new ki(t);
  return (
    e.forEach((r) => {
      r.steps.forEach((o) => {
        n.step(o);
      });
    }),
    n
  );
}
function HI(t, e, n) {
  let r = [];
  return (
    t.nodesBetween(e.from, e.to, (o, a) => {
      n(o) && r.push({ node: o, pos: a });
    }),
    r
  );
}
function d_(t, e) {
  for (let n = t.depth; n > 0; n -= 1) {
    let r = t.node(n);
    if (e(r))
      return {
        pos: n > 0 ? t.before(n) : 0,
        start: t.start(n),
        depth: n,
        node: r,
      };
  }
}
function Wp(t) {
  return (e) => d_(e.$from, t);
}
function de(t, e, n) {
  return t.config[e] === void 0 && t.parent
    ? de(t.parent, e, n)
    : typeof t.config[e] == "function"
      ? t.config[e].bind({ ...n, parent: t.parent ? de(t.parent, e, n) : null })
      : t.config[e];
}
function ov(t) {
  return t
    .map((e) => {
      let n = de(e, "addExtensions", {
        name: e.name,
        options: e.options,
        storage: e.storage,
      });
      return n ? [e, ...ov(n())] : e;
    })
    .flat(10);
}
function av(t, e) {
  let n = Io.fromSchema(e).serializeFragment(t),
    r = document.implementation.createHTMLDocument().createElement("div");
  return (r.appendChild(n), r.innerHTML);
}
function $I(t, e) {
  let n = new Map();
  for (let o of t) {
    var r;
    let a = (r = n.get(o.type)) !== null && r !== void 0 ? r : new Map();
    (a.set(o.name, o), n.set(o.type, a));
  }
  return [...Object.values(e.nodes), ...Object.values(e.marks)].flatMap((o) => {
    var a;
    return Object.entries(
      (a = o.spec.attrs) !== null && a !== void 0 ? a : {},
    ).map(([i, s]) => {
      var l;
      let u = (l = n.get(o.name)) === null || l === void 0 ? void 0 : l.get(i),
        c = Object.hasOwn(s, "default");
      return {
        type: o.name,
        name: i,
        attribute: {
          rendered: !0,
          renderHTML: null,
          parseHTML: null,
          keepOnSplit: !0,
          ...u?.attribute,
          default: s.default,
          isRequired: !c,
          validate: s.validate,
        },
      };
    });
  });
}
var f_ = {
    content: "string",
    marks: "string",
    group: "string",
    inline: "boolean",
    atom: "boolean",
    selectable: "boolean",
    draggable: "boolean",
    code: "boolean",
    whitespace: ["pre", "normal"],
    definingAsContext: "boolean",
    definingForContent: "boolean",
    defining: "boolean",
    isolating: "boolean",
    linebreakReplacement: "boolean",
  },
  p_ = {
    inclusive: "boolean",
    excludes: "string",
    group: "string",
    spanning: "boolean",
    code: "boolean",
  };
function h_(t, e, n) {
  return Object.fromEntries(
    Object.entries(e).flatMap(([r, o]) => {
      let a = t[r];
      if (a === void 0) return [];
      if (
        !(typeof o == "string"
          ? typeof a === o
          : typeof a == "string" && o.includes(a))
      )
        throw new RangeError(`Invalid schemaSpec field '${n}.${r}'`);
      return [[r, a]];
    }),
  );
}
function mI(t, e, n, r) {
  return {
    ...Object.fromEntries(
      Object.entries(e).filter(([o]) => o !== "attrs" && !Object.hasOwn(r, o)),
    ),
    ...h_(n, r, t),
    attrs: n.attrs,
  };
}
function gI(t, e, n) {
  for (let r of Object.keys(e))
    if (!Object.hasOwn(t, r))
      throw new RangeError(
        `schemaSpec requires a local ${n} extension named '${r}'`,
      );
  for (let r of Object.keys(t))
    if (!Object.hasOwn(e, r))
      throw new RangeError(`Local ${n} extension '${r}' is not in schemaSpec`);
}
function m_(t, e) {
  (gI(t.nodes, e.nodes, "node"), gI(t.marks, e.marks, "mark"));
  let n = e.spec.nodes,
    r = e.spec.marks;
  return (
    e.spec.nodes.forEach((o, a) => {
      n = n.update(o, mI(o, t.nodes[o], a, f_));
    }),
    e.spec.marks.forEach((o, a) => {
      r = r.update(o, mI(o, t.marks[o], a, p_));
    }),
    { topNode: e.topNodeType.name, nodes: n, marks: r }
  );
}
function qI(t) {
  let e = t.filter((n, r) => t.indexOf(n) !== r);
  return Array.from(new Set(e));
}
function ll(t) {
  return {
    baseExtensions: t.filter((e) => e.type === "extension"),
    nodeExtensions: t.filter((e) => e.type === "node"),
    markExtensions: t.filter((e) => e.type === "mark"),
  };
}
function iv(t) {
  let e = [],
    { nodeExtensions: n, markExtensions: r } = ll(t),
    o = [...n, ...r],
    a = {
      default: null,
      validate: void 0,
      rendered: !0,
      renderHTML: null,
      parseHTML: null,
      keepOnSplit: !0,
      isRequired: !1,
    },
    i = n.filter((u) => u.name !== "text").map((u) => u.name),
    s = r.map((u) => u.name),
    l = [...i, ...s];
  return (
    t.forEach((u) => {
      let c = de(u, "addGlobalAttributes", {
        name: u.name,
        options: u.options,
        storage: u.storage,
        extensions: o,
      });
      c &&
        c().forEach((d) => {
          let f;
          (Array.isArray(d.types)
            ? (f = d.types)
            : d.types === "*"
              ? (f = l)
              : d.types === "nodes"
                ? (f = i)
                : d.types === "marks"
                  ? (f = s)
                  : (f = []),
            f.forEach((p) => {
              Object.entries(d.attributes).forEach(([h, m]) => {
                e.push({ type: p, name: h, attribute: { ...a, ...m } });
              });
            }));
        });
    }),
    o.forEach((u) => {
      let c = de(u, "addAttributes", {
        name: u.name,
        options: u.options,
        storage: u.storage,
      });
      if (!c) return;
      let d = c();
      Object.entries(d).forEach(([f, p]) => {
        let h = { ...a, ...p };
        (typeof h?.default == "function" && (h.default = h.default()),
          h?.isRequired && h?.default === void 0 && delete h.default,
          e.push({ type: u.name, name: f, attribute: h }));
      });
    }),
    e
  );
}
function Zb(t) {
  return typeof t == "function";
}
function Ue(t, e = void 0, ...n) {
  return Zb(t) ? (e ? t.bind(e)(...n) : t(...n)) : t;
}
function g_(t = {}) {
  return Object.keys(t).length === 0 && t.constructor === Object;
}
function y_(t) {
  let e = [],
    n = "",
    r = !1,
    o = !1,
    a = 0,
    i = t.length;
  for (let s = 0; s < i; s += 1) {
    let l = t[s];
    if (l === "'" && !o) {
      ((r = !r), (n += l));
      continue;
    }
    if (l === '"' && !r) {
      ((o = !o), (n += l));
      continue;
    }
    if (!r && !o) {
      if (l === "(") {
        ((a += 1), (n += l));
        continue;
      }
      if (l === ")" && a > 0) {
        ((a -= 1), (n += l));
        continue;
      }
      if (l === ";" && a === 0) {
        (e.push(n), (n = ""));
        continue;
      }
    }
    n += l;
  }
  return (n && e.push(n), e);
}
function yI(t) {
  let e = [],
    n = y_(t || ""),
    r = n.length;
  for (let o = 0; o < r; o += 1) {
    let a = n[o],
      i = a.indexOf(":");
    if (i === -1) continue;
    let s = a.slice(0, i).trim(),
      l = a.slice(i + 1).trim();
    s && l && e.push([s, l]);
  }
  return e;
}
function Oe(...t) {
  return t
    .filter((e) => !!e)
    .reduce((e, n) => {
      let r = { ...e };
      return (
        Object.entries(n).forEach(([o, a]) => {
          if (o === "__proto__") {
            Object.defineProperty(r, o, {
              configurable: !0,
              enumerable: !0,
              value: a,
              writable: !0,
            });
            return;
          }
          if (!r[o]) {
            r[o] = a;
            return;
          }
          if (o === "class") {
            let i = a ? String(a).split(" ") : [],
              s = r[o] ? r[o].split(" ") : [],
              l = i.filter((u) => !s.includes(u));
            r[o] = [...s, ...l].join(" ");
          } else if (o === "style") {
            let i = new Map([...yI(r[o]), ...yI(a)]);
            r[o] = Array.from(i.entries())
              .map(([s, l]) => `${s}: ${l}`)
              .join("; ");
          } else r[o] = a;
        }),
        r
      );
    }, {});
}
function Na(t, e) {
  return e
    .filter((n) => n.type === t.type.name)
    .filter((n) => n.attribute.rendered)
    .map((n) =>
      n.attribute.renderHTML
        ? n.attribute.renderHTML(t.attrs) || {}
        : { [n.name]: t.attrs[n.name] },
    )
    .reduce((n, r) => Oe(n, r), {});
}
function b_(t) {
  return typeof t != "string"
    ? t
    : t.match(/^[+-]?(?:\d*\.)?\d+$/)
      ? Number(t)
      : t === "true"
        ? !0
        : t === "false"
          ? !1
          : t;
}
function bI(t, e) {
  return "style" in t
    ? t
    : {
        ...t,
        getAttrs: (n) => {
          let r = t.getAttrs ? t.getAttrs(n) : t.attrs;
          if (r === !1) return !1;
          let o = e.reduce((a, i) => {
            let s = i.attribute.parseHTML
              ? i.attribute.parseHTML(n)
              : b_(n.getAttribute(i.name));
            return s == null ? a : { ...a, [i.name]: s };
          }, {});
          return { ...r, ...o };
        },
      };
}
function vI(t) {
  return Object.fromEntries(
    Object.entries(t).filter(([e, n]) =>
      e === "attrs" && g_(n) ? !1 : n != null,
    ),
  );
}
function xI(t) {
  var e, n;
  let r = {};
  return (
    !(
      !(t == null || (e = t.attribute) === null || e === void 0) && e.isRequired
    ) &&
      "default" in (t?.attribute || {}) &&
      (r.default = t.attribute.default),
    (t == null || (n = t.attribute) === null || n === void 0
      ? void 0
      : n.validate) !== void 0 && (r.validate = t.attribute.validate),
    [t.name, r]
  );
}
function kI(t, e, n = iv(t)) {
  var r;
  let { nodeExtensions: o, markExtensions: a } = ll(t);
  return {
    topNode:
      (r = o.find((i) => de(i, "topNode"))) === null || r === void 0
        ? void 0
        : r.name,
    nodes: Object.fromEntries(
      o.map((i) => {
        let s = n.filter((p) => p.type === i.name),
          l = {
            name: i.name,
            options: i.options,
            storage: i.storage,
            editor: e,
          },
          u = vI({
            ...t.reduce((p, h) => {
              let m = de(h, "extendNodeSchema", l);
              return { ...p, ...(m ? m(i) : {}) };
            }, {}),
            content: Ue(de(i, "content", l)),
            marks: Ue(de(i, "marks", l)),
            group: Ue(de(i, "group", l)),
            inline: Ue(de(i, "inline", l)),
            atom: Ue(de(i, "atom", l)),
            selectable: Ue(de(i, "selectable", l)),
            draggable: Ue(de(i, "draggable", l)),
            code: Ue(de(i, "code", l)),
            whitespace: Ue(de(i, "whitespace", l)),
            linebreakReplacement: Ue(de(i, "linebreakReplacement", l)),
            defining: Ue(de(i, "defining", l)),
            isolating: Ue(de(i, "isolating", l)),
            attrs: Object.fromEntries(s.map(xI)),
          }),
          c = Ue(de(i, "parseHTML", l));
        c && (u.parseDOM = c.map((p) => bI(p, s)));
        let d = de(i, "renderHTML", l);
        d && (u.toDOM = (p) => d({ node: p, HTMLAttributes: Na(p, s) }));
        let f = de(i, "renderText", l);
        return (f && (u.toText = f), [i.name, u]);
      }),
    ),
    marks: Object.fromEntries(
      a.map((i) => {
        let s = n.filter((f) => f.type === i.name),
          l = {
            name: i.name,
            options: i.options,
            storage: i.storage,
            editor: e,
          },
          u = vI({
            ...t.reduce((f, p) => {
              let h = de(p, "extendMarkSchema", l);
              return { ...f, ...(h ? h(i) : {}) };
            }, {}),
            inclusive: Ue(de(i, "inclusive", l)),
            excludes: Ue(de(i, "excludes", l)),
            group: Ue(de(i, "group", l)),
            spanning: Ue(de(i, "spanning", l)),
            code: Ue(de(i, "code", l)),
            attrs: Object.fromEntries(s.map(xI)),
          }),
          c = Ue(de(i, "parseHTML", l));
        c && (u.parseDOM = c.map((f) => bI(f, s)));
        let d = de(i, "renderHTML", l);
        return (
          d && (u.toDOM = (f) => d({ mark: f, HTMLAttributes: Na(f, s) })),
          [i.name, u]
        );
      }),
    ),
  };
}
function v_(t, e, n) {
  if (n === void 0) return new xi(kI(t, e));
  let r = qI(t.filter((i) => i.type !== "extension").map((i) => i.name));
  if (r.length)
    throw new RangeError(`Duplicate local schema types: ${r.join(", ")}`);
  let o = new xi(n),
    a = kI(t, e, $I(iv(t), o));
  return new xi(m_(a, o));
}
function _u(t) {
  return t.sort((n, r) => {
    let o = de(n, "priority") || 100,
      a = de(r, "priority") || 100;
    return o > a ? -1 : o < a ? 1 : 0;
  });
}
function WI(t) {
  let e = _u(ov(t)),
    n = qI(e.map((r) => r.name));
  return (
    n.length &&
      console.warn(
        `[tiptap warn]: Duplicate extension names found: [${n.map((r) => `'${r}'`).join(", ")}]. This can lead to issues.`,
      ),
    e
  );
}
function VI(t, e, n) {
  let { from: r, to: o } = e,
    {
      blockSeparator: a = `

`,
      textSerializers: i = {},
    } = n || {},
    s = "";
  return (
    t.nodesBetween(r, o, (l, u, c, d) => {
      l.isBlock && u > r && (s += a);
      let f = i?.[l.type.name];
      if (f)
        return (
          c && (s += f({ node: l, pos: u, parent: c, index: d, range: e })),
          !1
        );
      if (l.isText) {
        var p;
        s +=
          l == null || (p = l.text) === null || p === void 0
            ? void 0
            : p.slice(Math.max(r, u) - u, o - u);
      }
    }),
    s
  );
}
function x_(t, e) {
  return VI(t, { from: 0, to: t.content.size }, e);
}
function jI(t) {
  return Object.fromEntries(
    Object.entries(t.nodes)
      .filter(([, e]) => e.spec.toText)
      .map(([e, n]) => [e, n.spec.toText]),
  );
}
function k_(t, e) {
  let n = Ft(e, t.schema),
    { from: r, to: o } = t.selection,
    a = [];
  t.doc.nodesBetween(r, o, (s) => {
    a.push(s);
  });
  let i = a.reverse().find((s) => s.type.name === n.name);
  return i ? { ...i.attrs } : {};
}
function sv(t, e) {
  let n = qp(typeof e == "string" ? e : e.name, t.schema);
  return n === "node" ? k_(t, e) : n === "mark" ? UI(t, e) : {};
}
function S_(t, e = JSON.stringify) {
  let n = {};
  return t.filter((r) => {
    let o = e(r);
    return Object.prototype.hasOwnProperty.call(n, o) ? !1 : (n[o] = !0);
  });
}
function w_(t) {
  let e = S_(t);
  return e.length === 1
    ? e
    : e.filter(
        (n, r) =>
          !e
            .filter((o, a) => a !== r)
            .some(
              (o) =>
                n.oldRange.from >= o.oldRange.from &&
                n.oldRange.to <= o.oldRange.to &&
                n.newRange.from >= o.newRange.from &&
                n.newRange.to <= o.newRange.to,
            ),
      );
}
function cl(t) {
  let { mapping: e, steps: n } = t,
    r = [],
    o = e.invert();
  return (
    e.maps.forEach((a, i) => {
      let s = [];
      if (a.ranges.length)
        a.forEach((u, c) => {
          s.push({ from: u, to: c });
        });
      else {
        let { from: u, to: c } = n[i];
        if (u === void 0 || c === void 0) return;
        s.push({ from: u, to: c });
      }
      let l = e.slice(i);
      s.forEach(({ from: u, to: c }) => {
        let d = l.map(u, -1),
          f = l.map(c),
          p = o.map(d, -1),
          h = o.map(f);
        r.push({ oldRange: { from: p, to: h }, newRange: { from: d, to: f } });
      });
    }),
    w_(r)
  );
}
function Fu(t, e, n) {
  let r = [];
  return (
    t === e
      ? n
          .resolve(t)
          .marks()
          .forEach((o) => {
            let a = nv(n.resolve(t), o.type);
            a && r.push({ mark: o, ...a });
          })
      : n.nodesBetween(t, e, (o, a) => {
          !o ||
            o?.nodeSize === void 0 ||
            r.push(
              ...o.marks.map((i) => ({ from: a, to: a + o.nodeSize, mark: i })),
            );
        }),
    r
  );
}
var KI = (t, e, n, r = 20) => {
    let o = t.doc.resolve(n),
      a = r,
      i = null;
    for (; a > 0 && i === null;) {
      let s = o.node(a);
      s?.type.name === e ? (i = s) : (a -= 1);
    }
    return [i, a];
  },
  GI = (t) => {
    let e = t.depth - 1;
    if (e < 0) return null;
    let n = t.index(e);
    return n === 0 ? null : t.node(e).child(n - 1);
  };
function nl(t, e) {
  return e.nodes[t] || e.marks[t] || null;
}
function zp(t, e, n) {
  return Object.fromEntries(
    Object.entries(n).filter(([r]) => {
      let o = t.find((a) => a.type === e && a.name === r);
      return o ? o.attribute.keepOnSplit : !1;
    }),
  );
}
var C_ = (t, e = 500) => {
  let n = "",
    r = t.parentOffset;
  return (
    t.parent.nodesBetween(Math.max(0, r - e), r, (o, a, i, s) => {
      var l, u;
      let c =
        ((l = (u = o.type.spec).toText) === null || l === void 0
          ? void 0
          : l.call(u, { node: o, pos: a, parent: i, index: s })) ||
        o.textContent ||
        "%leaf%";
      n += o.isAtom && !o.isText ? c : c.slice(0, Math.max(0, r - a));
    }),
    n
  );
};
function ev(t, e, n = {}) {
  let { empty: r, ranges: o } = t.selection,
    a = e ? Po(e, t.schema) : null;
  if (r)
    return !!(t.storedMarks || t.selection.$from.marks())
      .filter((c) => (a ? a.name === c.type.name : !0))
      .find((c) => Up(c.attrs, n, { strict: !1 }));
  let i = 0,
    s = [];
  if (
    (o.forEach(({ $from: c, $to: d }) => {
      let f = c.pos,
        p = d.pos;
      t.doc.nodesBetween(f, p, (h, m) => {
        if (a && h.inlineContent && !h.type.allowsMarkType(a)) return !1;
        if (!h.isText && !h.marks.length) return;
        let b = Math.max(f, m),
          g = Math.min(p, m + h.nodeSize),
          v = g - b;
        ((i += v),
          s.push(...h.marks.map((x) => ({ mark: x, from: b, to: g }))));
      });
    }),
    i === 0)
  )
    return !1;
  let l = s
      .filter((c) => (a ? a.name === c.mark.type.name : !0))
      .filter((c) => Up(c.mark.attrs, n, { strict: !1 }))
      .reduce((c, d) => c + d.to - d.from, 0),
    u = s
      .filter((c) => (a ? c.mark.type !== a && c.mark.type.excludes(a) : !0))
      .reduce((c, d) => c + d.to - d.from, 0);
  return (l > 0 ? l + u : l) >= i;
}
function I_(t, e, n = {}) {
  if (!e) return Zr(t, null, n) || ev(t, null, n);
  let r = qp(e, t.schema);
  return r === "node" ? Zr(t, e, n) : r === "mark" ? ev(t, e, n) : !1;
}
var XI = (t, e) => {
    let { $from: n, $to: r, $anchor: o } = t.selection;
    if (e) {
      let a = Wp((s) => s.type.name === e)(t.selection);
      if (!a) return !1;
      let i = t.doc.resolve(a.pos + 1);
      return o.pos + 1 === i.end();
    }
    return !(r.parentOffset < r.parent.nodeSize - 2 || n.pos !== r.pos);
  },
  JI = (t) => {
    let { $from: e, $to: n } = t.selection;
    return !(e.parentOffset > 0 || e.pos !== n.pos);
  };
function SI(t, e) {
  return Array.isArray(e)
    ? e.some((n) => (typeof n == "string" ? n : n.name) === t.name)
    : e;
}
function Pu(t, e) {
  let { nodeExtensions: n } = ll(e),
    r = n.find((a) => a.name === t);
  if (!r) return !1;
  let o = Ue(
    de(r, "group", { name: r.name, options: r.options, storage: r.storage }),
  );
  return typeof o != "string" ? !1 : o.split(" ").includes("list");
}
function ul(t, { checkChildren: e = !0, ignoreWhitespace: n = !1 } = {}) {
  if (n) {
    if (t.type.name === "hardBreak") return !0;
    if (t.isText) {
      var r;
      return !/\S/.test((r = t.text) !== null && r !== void 0 ? r : "");
    }
  }
  if (t.isText) return !t.text;
  if (t.isAtom || t.isLeaf) return !1;
  if (t.content.childCount === 0) return !0;
  if (e) {
    let o = !0;
    return (
      t.content.forEach((a) => {
        o !== !1 &&
          (ul(a, { ignoreWhitespace: n, checkChildren: e }) || (o = !1));
      }),
      o
    );
  }
  return !1;
}
function Vp(t) {
  return t instanceof pe;
}
function E_(t) {
  if (t === null || typeof t != "object") return !1;
  let e = t;
  return !(
    typeof e.apply != "function" ||
    typeof e.getMap != "function" ||
    typeof e.invert != "function" ||
    typeof e.map != "function" ||
    typeof e.merge != "function" ||
    typeof e.toJSON != "function"
  );
}
function L_(t) {
  if (t === null || typeof t != "object") return !1;
  let e = t;
  if (!E_(e)) return !1;
  let n = e.toJSON();
  return !(n === null || typeof n != "object" || n.stepType !== "replace");
}
var QI = class YI {
  constructor(e) {
    this.position = e;
  }
  static fromJSON(e) {
    return new YI(e.position);
  }
  toJSON() {
    return { position: this.position };
  }
};
function T_(t, e) {
  let n = e.mapping.mapResult(t.position);
  return { position: new QI(n.pos), mapResult: n };
}
function A_(t) {
  return new QI(t);
}
function M_(t, e, n) {
  let { selection: r } = e,
    o = null;
  if (($p(r) && (o = r.$cursor), o)) {
    var a;
    let s = (a = t.storedMarks) !== null && a !== void 0 ? a : o.marks();
    return (
      o.parent.type.allowsMarkType(n) &&
      (!!n.isInSet(s) || !s.some((l) => l.type.excludes(n)))
    );
  }
  let { ranges: i } = r;
  return i.some(({ $from: s, $to: l }) => {
    let u =
      s.depth === 0 ? t.doc.inlineContent && t.doc.type.allowsMarkType(n) : !1;
    return (
      t.doc.nodesBetween(s.pos, l.pos, (c, d, f) => {
        if (u) return !1;
        if (c.isInline) {
          let p = !f || f.type.allowsMarkType(n),
            h =
              !!n.isInSet(c.marks) || !c.marks.some((m) => m.type.excludes(n));
          u = p && h;
        }
        return !u;
      }),
      u
    );
  });
}
var N_ =
    (t, e = {}) =>
    ({ tr: n, state: r, dispatch: o }) => {
      let { selection: a } = n,
        { empty: i, ranges: s } = a,
        l = Po(t, r.schema);
      if (o)
        if (i) {
          let u = UI(r, l);
          n.addStoredMark(l.create({ ...u, ...e }));
        } else
          s.forEach((u) => {
            let c = u.$from.pos,
              d = u.$to.pos;
            r.doc.nodesBetween(c, d, (f, p) => {
              let h = Math.max(p, c),
                m = Math.min(p + f.nodeSize, d);
              f.marks.find((b) => b.type === l)
                ? f.marks.forEach((b) => {
                    l === b.type &&
                      n.addMark(h, m, l.create({ ...b.attrs, ...e }));
                  })
                : n.addMark(h, m, l.create(e));
            });
          });
      return M_(r, n, l);
    },
  R_ =
    (t, e) =>
    ({ tr: n }) => (n.setMeta(t, e), !0),
  O_ =
    (t, e = {}) =>
    ({ state: n, dispatch: r, chain: o }) => {
      let a = Ft(t, n.schema),
        i;
      return (
        n.selection.$anchor.sameParent(n.selection.$head) &&
          (i = n.selection.$anchor.parent.attrs),
        a.isTextblock
          ? o()
              .command(({ commands: s }) =>
                ub(a, { ...i, ...e })(n) ? !0 : s.clearNodes(),
              )
              .command(({ state: s }) => ub(a, { ...i, ...e })(s, r))
              .run()
          : (console.warn(
              '[tiptap warn]: Currently "setNode()" only supports text block nodes.',
            ),
            !1)
      );
    },
  P_ =
    (t) =>
    ({ tr: e, dispatch: n }) => {
      if (n) {
        let { doc: r } = e,
          o = Pi(t, 0, r.content.size),
          a = pe.create(r, o);
        e.setSelection(a);
      }
      return !0;
    },
  D_ =
    (t, e) =>
    ({ tr: n, state: r, dispatch: o }) => {
      let { selection: a } = r,
        i,
        s;
      return (
        typeof e == "number"
          ? ((i = e), (s = e))
          : e && "from" in e && "to" in e
            ? ((i = e.from), (s = e.to))
            : ((i = a.from), (s = a.to)),
        o &&
          n.doc.nodesBetween(i, s, (l, u) => {
            l.isText || n.setNodeMarkup(u, void 0, { ...l.attrs, dir: t });
          }),
        !0
      );
    },
  __ =
    (t) =>
    ({ tr: e, dispatch: n }) => {
      if (n) {
        let { doc: r } = e,
          { from: o, to: a } = typeof t == "number" ? { from: t, to: t } : t,
          i = ue.atStart(r).from,
          s = ue.atEnd(r).to,
          l = Pi(o, i, s),
          u = Pi(a, i, s),
          c = ue.create(r, l, u);
        e.setSelection(c);
      }
      return !0;
    },
  B_ =
    (t) =>
    ({ state: e, dispatch: n }) => {
      let r = Ft(t, e.schema);
      return GC(r)(e, n);
    };
function wI(t, e) {
  let n =
    t.storedMarks ||
    (t.selection.$to.parentOffset && t.selection.$from.marks());
  if (n) {
    let r = n.filter((o) => e?.includes(o.type.name));
    t.tr.ensureMarks(r);
  }
}
var F_ =
    ({ keepMarks: t = !0 } = {}) =>
    ({ tr: e, state: n, dispatch: r, editor: o }) => {
      let { selection: a, doc: i } = e,
        { $from: s, $to: l } = a,
        u = o.extensionManager.attributes,
        c = zp(u, s.node().type.name, s.node().attrs);
      if (a instanceof pe && a.node.isBlock)
        return !s.parentOffset || !gr(i, s.pos)
          ? !1
          : (r &&
              (t && wI(n, o.extensionManager.splittableMarks),
              e.split(s.pos).scrollIntoView()),
            !0);
      if (!s.parent.isBlock) return !1;
      let d = l.parentOffset === l.parent.content.size,
        f =
          s.depth === 0
            ? void 0
            : BI(s.node(-1).contentMatchAt(s.indexAfter(-1))),
        p = d && f ? [{ type: f, attrs: c }] : void 0,
        h =
          a instanceof ue && !a.empty
            ? wi.create({ doc: e.doc, selection: a }).tr.deleteSelection()
            : null,
        m = h ? h.doc : e.doc,
        b = h ? h.mapping.map(s.pos) : s.pos,
        g = gr(m, b, 1, p);
      if (
        (!p &&
          !g &&
          gr(m, b, 1, f ? [{ type: f }] : void 0) &&
          ((g = !0), (p = f ? [{ type: f, attrs: c }] : void 0)),
        r)
      ) {
        if (g) {
          let v = e.steps.length;
          if (
            (a instanceof ue && e.deleteSelection(),
            e.split(e.mapping.slice(v).map(s.pos), 1, p),
            f && !d && !s.parentOffset && s.parent.type !== f)
          ) {
            let x = e.mapping.slice(v).map(s.before()),
              S = e.doc.resolve(x);
            s.node(-1).canReplaceWith(S.index(), S.index() + 1, f) &&
              e.setNodeMarkup(e.mapping.slice(v).map(s.before()), f);
          }
        }
        (t && wI(n, o.extensionManager.splittableMarks), e.scrollIntoView());
      }
      return g;
    },
  z_ =
    (t, e = {}) =>
    ({ tr: n, state: r, dispatch: o, editor: a }) => {
      let i = Ft(t, r.schema),
        { $from: s, $to: l } = r.selection,
        u = r.selection.node;
      if ((u && u.isBlock) || s.depth < 2 || !s.sameParent(l)) return !1;
      let c = s.node(-1);
      if (c.type !== i) return !1;
      let d = a.extensionManager.attributes;
      if (
        s.parent.content.size === 0 &&
        s.node(-1).childCount === s.indexAfter(-1)
      ) {
        if (
          s.depth === 2 ||
          s.node(-3).type !== i ||
          s.index(-2) !== s.node(-2).childCount - 1
        )
          return !1;
        if (o) {
          var f;
          let S = U.empty,
            I = s.index(-1) ? 1 : s.index(-2) ? 2 : 3;
          for (let Q = s.depth - I; Q >= s.depth - 3; Q -= 1)
            S = U.from(s.node(Q).copy(S));
          let M =
              s.indexAfter(-1) < s.node(-2).childCount
                ? 1
                : s.indexAfter(-2) < s.node(-3).childCount
                  ? 2
                  : 3,
            A = { ...zp(d, s.node().type.name, s.node().attrs), ...e },
            R =
              ((f = i.contentMatch.defaultType) === null || f === void 0
                ? void 0
                : f.createAndFill(A)) || void 0;
          S = S.append(U.from(i.createAndFill(null, R) || void 0));
          let z = s.before(s.depth - (I - 1));
          n.replace(z, s.after(-M), new re(S, 4 - I, 0));
          let P = -1;
          (n.doc.nodesBetween(z, n.doc.content.size, (Q, ne) => {
            if (P > -1) return !1;
            Q.isTextblock && Q.content.size === 0 && (P = ne + 1);
          }),
            P > -1 && n.setSelection(ue.near(n.doc.resolve(P))),
            n.scrollIntoView());
        }
        return !0;
      }
      let p = l.pos === s.end() ? c.contentMatchAt(0).defaultType : null,
        h = { ...zp(d, c.type.name, c.attrs), ...e },
        m = { ...zp(d, s.node().type.name, s.node().attrs), ...e },
        b = s.parentOffset === 0 && s.index(-1) === 0,
        g = s.before(-1);
      n.delete(s.pos, l.pos);
      let v = b ? c.attrs : h,
        x = p
          ? [
              { type: i, attrs: v },
              { type: p, attrs: m },
            ]
          : [{ type: i, attrs: v }];
      if (!gr(n.doc, s.pos, 2)) return !1;
      if (o) {
        let { selection: S, storedMarks: I } = r,
          { splittableMarks: M } = a.extensionManager,
          A = I || (S.$to.parentOffset && S.$from.marks());
        if (
          (n.split(s.pos, 2, x).scrollIntoView(),
          b && n.setNodeMarkup(g, void 0, h),
          !A || !o)
        )
          return !0;
        let R = A.filter((z) => M.includes(z.type.name));
        n.ensureMarks(R);
      }
      return !0;
    };
function ZI(t, e, n) {
  if (!t.validContent(e)) return null;
  try {
    return t.create(n, e);
  } catch {
    return null;
  }
}
function lv(t, e) {
  if (t.pendingContent.length === 0) return !0;
  let n = ZI(e, U.from(t.pendingContent));
  return n ? (t.items.push(n), (t.pendingContent = []), !0) : !1;
}
function U_(t, e, n) {
  return n.validContent(U.from([...e.pendingContent, t]))
    ? (e.pendingContent.push(t), !0)
    : !lv(e, n) || !n.validContent(U.from(t))
      ? !1
      : (e.pendingContent.push(t), !0);
}
function H_(t, e, n, r) {
  let o = r(t, n);
  if (!o) return !1;
  let a = ZI(n.listType, U.from(o), t.attrs);
  return a
    ? n.itemType.validContent(U.from([...e.pendingContent, a]))
      ? (e.pendingContent.push(a), !0)
      : lv(e, n.itemType)
        ? (e.items.push(...o), !0)
        : !1
    : !1;
}
function $_(t, e, n) {
  let r = { items: [], pendingContent: [] };
  for (let o = 0; o < t.childCount; o += 1) {
    let a = t.child(o);
    if (!(e.isListNode(a) ? H_(a, r, e, n) : U_(a, r, e.itemType))) return null;
  }
  return lv(r, e.itemType) ? r.items : null;
}
function eE(t, e) {
  let n = [];
  for (let r = 0; r < t.childCount; r += 1) {
    let o = $_(t.child(r), e, eE);
    if (!o) return null;
    n.push(...o);
  }
  return n;
}
function CI(t, e) {
  let n = null;
  return (t.descendants((r, o) => (r !== e ? !0 : ((n = o), !1))), n);
}
function II(t) {
  return !t || t === "1" ? null : t;
}
function tE(t, e) {
  return II(t) === II(e);
}
var Dp = (t, e) => {
    let n = Wp((a) => a.type === e)(t.selection);
    if (!n) return !0;
    let r = t.doc.resolve(Math.max(0, n.pos - 1)).before(n.depth);
    if (r === void 0) return !0;
    let o = t.doc.nodeAt(r);
    return (
      !(n.node.type === o?.type && Br(t.doc, n.pos)) ||
        !tE(n.node.attrs.type, o?.attrs.type) ||
        t.join(n.pos),
      !0
    );
  },
  _p = (t, e) => {
    let n = Wp((a) => a.type === e)(t.selection);
    if (!n) return !0;
    let r = t.doc.resolve(n.start).after(n.depth);
    if (r === void 0) return !0;
    let o = t.doc.nodeAt(r);
    return (
      !(n.node.type === o?.type && Br(t.doc, r)) ||
        !tE(n.node.attrs.type, o?.attrs.type) ||
        t.join(r),
      !0
    );
  };
function q_(t) {
  let e = t.doc,
    n = e.firstChild;
  if (!n) return null;
  let r = e.resolve(1),
    o = e.resolve(n.nodeSize - 1);
  return ue.between(r, o);
}
var W_ =
    (t, e, n, r = {}) =>
    ({
      editor: o,
      tr: a,
      state: i,
      dispatch: s,
      chain: l,
      commands: u,
      can: c,
    }) => {
      let { extensions: d, splittableMarks: f } = o.extensionManager,
        p = Ft(t, i.schema),
        h = Ft(e, i.schema),
        { selection: m, storedMarks: b } = i,
        { $from: g, $to: v } = m,
        x = g.blockRange(v),
        S = b || (m.$to.parentOffset && m.$from.marks());
      if (!x) return !1;
      let I = Wp((G) => Pu(G.type.name, d))(m),
        M = m.from === 0 && m.to === i.doc.content.size,
        A = i.doc.content.content,
        R = A.length === 1 ? A[0] : null,
        z = M && R && Pu(R.type.name, d) ? { node: R, pos: 0, depth: 0 } : null,
        P = I ?? z,
        Q = !!I && x.depth >= 1 && x.depth - I.depth <= 1,
        ne = !!z;
      if ((Q || ne) && P) {
        if (P.node.type === p)
          return M && ne
            ? l()
                .command(({ tr: G, dispatch: fe }) => {
                  let O = q_(G);
                  return O ? (G.setSelection(O), fe && fe(G), !0) : !1;
                })
                .liftListItem(h)
                .run()
            : u.liftListItem(h);
        if (Pu(P.node.type.name, d) && p.validContent(P.node.content))
          return l()
            .command(() => (a.setNodeMarkup(P.pos, p), !0))
            .command(() => Dp(a, p))
            .command(() => _p(a, p))
            .run();
        if (Pu(P.node.type.name, d)) {
          var Ee;
          let G =
            (Ee = P.node.firstChild) === null || Ee === void 0
              ? void 0
              : Ee.type;
          if (G && G !== h) {
            let fe = eE(P.node, {
                listType: p,
                itemType: h,
                isListNode: (te) => Pu(te.type.name, d),
              }),
              O = fe ? U.from(fe) : null;
            return !O || !p.validContent(O)
              ? !1
              : l()
                  .command(() => {
                    let { $anchor: te, $head: K } = a.selection,
                      oe = te.parent,
                      be = K.parent,
                      ve = te.parentOffset,
                      Z = K.parentOffset,
                      _e;
                    try {
                      _e = p.create(r, O);
                    } catch {
                      return !1;
                    }
                    if (
                      (a.replaceWith(P.pos, P.pos + P.node.nodeSize, _e),
                      oe.inlineContent && be.inlineContent)
                    ) {
                      let Be = CI(_e, oe),
                        Xe = CI(_e, be);
                      if (Be !== null && Xe !== null) {
                        let nn = P.pos + Be + 2 + ve,
                          Rn = P.pos + Xe + 2 + Z;
                        a.setSelection(ue.create(a.doc, nn, Rn));
                      }
                    }
                    return !0;
                  })
                  .command(() => Dp(a, p))
                  .command(() => _p(a, p))
                  .run();
          }
        }
      }
      return !n || !S || !s
        ? l()
            .command(() => (c().wrapInList(p, r) ? !0 : u.clearNodes()))
            .wrapInList(p, r)
            .command(() => Dp(a, p))
            .command(() => _p(a, p))
            .run()
        : l()
            .command(() => {
              let G = c().wrapInList(p, r),
                fe = S.filter((O) => f.includes(O.type.name));
              return (a.ensureMarks(fe), G ? !0 : u.clearNodes());
            })
            .wrapInList(p, r)
            .command(() => Dp(a, p))
            .command(() => _p(a, p))
            .run();
    },
  V_ =
    (t, e = {}, n = {}) =>
    ({ state: r, commands: o }) => {
      let { extendEmptyMarkRange: a = !1 } = n,
        i = Po(t, r.schema);
      return ev(r, i, e)
        ? o.unsetMark(i, { extendEmptyMarkRange: a })
        : o.setMark(i, e);
    },
  j_ =
    (t, e, n = {}) =>
    ({ state: r, commands: o }) => {
      let a = Ft(t, r.schema),
        i = Ft(e, r.schema),
        s = Zr(r, a, n),
        l;
      return (
        r.selection.$anchor.sameParent(r.selection.$head) &&
          (l = r.selection.$anchor.parent.attrs),
        s ? o.setNode(i, l) : o.setNode(a, { ...l, ...n })
      );
    },
  K_ =
    (t, e = {}) =>
    ({ state: n, commands: r }) => {
      let o = Ft(t, n.schema);
      return Zr(n, o, e) ? r.lift(o) : r.wrapIn(o, e);
    },
  G_ =
    () =>
    ({ state: t, dispatch: e }) => {
      let n = t.plugins;
      for (let r = 0; r < n.length; r += 1) {
        let o = n[r],
          a;
        if (o.spec.isInputRules && (a = o.getState(t))) {
          if (e) {
            let i = t.tr,
              s = a.transform;
            for (let l = s.steps.length - 1; l >= 0; l -= 1)
              i.step(s.steps[l].invert(s.docs[l]));
            if (a.text) {
              let l = i.doc.resolve(a.from).marks();
              i.replaceWith(a.from, a.to, t.schema.text(a.text, l));
            } else i.delete(a.from, a.to);
          }
          return !0;
        }
      }
      return !1;
    },
  X_ =
    (t = {}) =>
    ({ tr: e, dispatch: n, editor: r }) => {
      let { ignoreClearable: o = !1 } = t,
        { selection: a } = e,
        { empty: i, ranges: s } = a;
      if (i) return !0;
      let { nonClearableMarks: l } = r.extensionManager;
      if (n) {
        let u = Object.values(r.schema.marks).filter(
          (c) => o || !l.includes(c.name),
        );
        s.forEach((c) => {
          for (let d of u) e.removeMark(c.$from.pos, c.$to.pos, d);
        });
      }
      return !0;
    },
  J_ =
    (t, e = {}) =>
    ({ tr: n, state: r, dispatch: o }) => {
      let { extendEmptyMarkRange: a = !1 } = e,
        { selection: i } = n,
        s = Po(t, r.schema),
        { $from: l, empty: u, ranges: c } = i;
      if (!o) return !0;
      if (u && a) {
        var d;
        let { from: f, to: p } = i,
          h = nv(
            l,
            s,
            (d = l.marks().find((m) => m.type === s)) === null || d === void 0
              ? void 0
              : d.attrs,
          );
        (h && ((f = h.from), (p = h.to)), n.removeMark(f, p, s));
      } else
        c.forEach((f) => {
          n.removeMark(f.$from.pos, f.$to.pos, s);
        });
      return (n.removeStoredMark(s), !0);
    },
  Q_ =
    (t) =>
    ({ tr: e, state: n, dispatch: r }) => {
      let { selection: o } = n,
        a,
        i;
      return (
        typeof t == "number"
          ? ((a = t), (i = t))
          : t && "from" in t && "to" in t
            ? ((a = t.from), (i = t.to))
            : ((a = o.from), (i = o.to)),
        r &&
          e.doc.nodesBetween(a, i, (s, l) => {
            if (s.isText) return;
            let u = { ...s.attrs };
            (delete u.dir, e.setNodeMarkup(l, void 0, u));
          }),
        !0
      );
    },
  Y_ =
    (t, e = {}) =>
    ({ tr: n, state: r, dispatch: o }) => {
      let a = null,
        i = null,
        s = qp(typeof t == "string" ? t : t.name, r.schema);
      if (!s) return !1;
      (s === "node" && (a = Ft(t, r.schema)),
        s === "mark" && (i = Po(t, r.schema)));
      let l = !1;
      return (
        n.selection.ranges.forEach((u) => {
          let c = u.$from.pos,
            d = u.$to.pos,
            f,
            p,
            h,
            m;
          (n.selection.empty
            ? r.doc.nodesBetween(c, d, (b, g) => {
                a &&
                  a === b.type &&
                  ((l = !0),
                  (h = Math.max(g, c)),
                  (m = Math.min(g + b.nodeSize, d)),
                  (f = g),
                  (p = b));
              })
            : r.doc.nodesBetween(c, d, (b, g) => {
                (g < c &&
                  a &&
                  a === b.type &&
                  ((l = !0),
                  (h = Math.max(g, c)),
                  (m = Math.min(g + b.nodeSize, d)),
                  (f = g),
                  (p = b)),
                  g >= c &&
                    g <= d &&
                    (a &&
                      a === b.type &&
                      ((l = !0),
                      o && n.setNodeMarkup(g, void 0, { ...b.attrs, ...e })),
                    i &&
                      b.marks.length &&
                      b.marks.forEach((v) => {
                        if (i === v.type && ((l = !0), o)) {
                          let x = Math.max(g, c),
                            S = Math.min(g + b.nodeSize, d);
                          n.addMark(x, S, i.create({ ...v.attrs, ...e }));
                        }
                      })));
              }),
            p &&
              (f !== void 0 &&
                o &&
                n.setNodeMarkup(f, void 0, { ...p.attrs, ...e }),
              i &&
                p.marks.length &&
                p.marks.forEach((b) => {
                  i === b.type &&
                    o &&
                    n.addMark(h, m, i.create({ ...b.attrs, ...e }));
                })));
        }),
        l
      );
    },
  ol = new We("__tiptap_decorations__"),
  Z_ =
    (t) =>
    ({ tr: e, dispatch: n }) => (
      n && e.setMeta(ol, { type: "force", name: t }),
      !0
    ),
  e3 =
    (t, e = {}) =>
    ({ state: n, dispatch: r }) => {
      let o = Ft(t, n.schema);
      return VC(o, e)(n, r);
    },
  t3 =
    (t, e = {}) =>
    ({ state: n, dispatch: r }) => {
      let o = Ft(t, n.schema);
      return jC(o, e)(n, r);
    },
  n3 = Dw({
    blur: () => xD,
    clearContent: () => kD,
    clearNodes: () => SD,
    command: () => wD,
    createParagraphNear: () => CD,
    cut: () => ID,
    deleteCurrentNode: () => ED,
    deleteNode: () => LD,
    deleteRange: () => TD,
    deleteSelection: () => ND,
    enter: () => RD,
    exitCode: () => OD,
    extendMarkRange: () => PD,
    first: () => DD,
    focus: () => BD,
    forEach: () => FD,
    insertContent: () => zD,
    insertContentAt: () => UD,
    insertDefaultBlock: () => HD,
    joinBackward: () => WD,
    joinDown: () => qD,
    joinForward: () => VD,
    joinItemBackward: () => jD,
    joinItemForward: () => KD,
    joinTextblockBackward: () => GD,
    joinTextblockForward: () => XD,
    joinUp: () => $D,
    keyboardShortcut: () => QD,
    lift: () => YD,
    liftEmptyBlock: () => ZD,
    liftListItem: () => e_,
    newlineInCode: () => t_,
    resetAttributes: () => n_,
    scrollIntoView: () => r_,
    selectAll: () => o_,
    selectNodeBackward: () => a_,
    selectNodeForward: () => i_,
    selectParentNode: () => s_,
    selectTextblockEnd: () => l_,
    selectTextblockStart: () => c_,
    setContent: () => u_,
    setMark: () => N_,
    setMeta: () => R_,
    setNode: () => O_,
    setNodeSelection: () => P_,
    setTextDirection: () => D_,
    setTextSelection: () => __,
    sinkListItem: () => B_,
    splitBlock: () => F_,
    splitListItem: () => z_,
    toggleList: () => W_,
    toggleMark: () => V_,
    toggleNode: () => j_,
    toggleWrap: () => K_,
    undoInputRule: () => G_,
    unsetAllMarks: () => X_,
    unsetMark: () => J_,
    unsetTextDirection: () => Q_,
    updateAttributes: () => Y_,
    updateDecorations: () => Z_,
    wrapIn: () => e3,
    wrapInList: () => t3,
  }),
  al = new WeakMap();
function r3(t, e) {
  var n;
  al.set(t, ((n = al.get(t)) !== null && n !== void 0 ? n : 0) + 1);
  try {
    return e();
  } finally {
    var r;
    let o = ((r = al.get(t)) !== null && r !== void 0 ? r : 1) - 1;
    o > 0 ? al.set(t, o) : al.delete(t);
  }
}
function o3(t) {
  return al.has(t);
}
var a3 = class {
    constructor() {
      this.callbacks = {};
    }
    on(t, e) {
      return (
        this.callbacks[t] || (this.callbacks[t] = []),
        this.callbacks[t].push(e),
        this
      );
    }
    emit(t, ...e) {
      let n = this.callbacks[t];
      return (n && n.forEach((r) => r.apply(this, e)), this);
    }
    off(t, e) {
      let n = this.callbacks[t];
      return (
        n &&
          (e
            ? (this.callbacks[t] = n.filter((r) => r !== e))
            : delete this.callbacks[t]),
        this
      );
    }
    once(t, e) {
      let n = (...r) => {
        (this.off(t, n), e.apply(this, r));
      };
      return this.on(t, n);
    }
    removeAllListeners() {
      this.callbacks = {};
    }
  },
  nE = typeof process < "u" && !1;
function i3(t) {
  return t.kind === "widget";
}
function rE(t, e) {
  let n = [],
    r = new Set();
  for (let o of t)
    (o.kind === "widget" && i3(o) && r.add(o.key), n.push(o.toPMDecoration(e)));
  return { decorations: n, widgetKeys: r };
}
function s3(t, e, n) {
  let { decorations: r, widgetKeys: o } = rE(e, n);
  return { set: je.create(t, r), widgetKeys: o };
}
function oE({ position: t, from: e, to: n, docSize: r }) {
  return t < e ? !1 : t < n ? !0 : t === n && n === r;
}
function l3({
  decorations: t,
  from: e,
  to: n,
  docSize: r,
  extensionName: o,
  warnedExtensions: a,
}) {
  return t.filter((i) =>
    oE({ position: i.anchor, from: e, to: n, docSize: r })
      ? !0
      : (i.anchor === n ||
          a.has(o) ||
          (a.add(o),
          console.warn(
            `[tiptap warn]: Extension "${o}" returned a decoration outside the requested range [${e}, ${n}). It was ignored.`,
          )),
        !1),
  );
}
function aE(t) {
  var e;
  let n = (e = t.spec) === null || e === void 0 ? void 0 : e.key;
  return typeof n == "string" ? n : void 0;
}
function c3(t) {
  let e = new Map(),
    n = new Map();
  for (let i of t.find()) {
    var r, o, a;
    let s = aE(i);
    if (!s) continue;
    let l = (r = i.spec.extensionName) !== null && r !== void 0 ? r : "unknown",
      u = (o = e.get(s)) !== null && o !== void 0 ? o : new Set();
    (u.add(l),
      e.set(s, u),
      n.set(s, ((a = n.get(s)) !== null && a !== void 0 ? a : 0) + 1));
  }
  return Array.from(e, ([i, s]) => ({ key: i, extensions: s })).filter(
    ({ key: i }) => {
      var s;
      return ((s = n.get(i)) !== null && s !== void 0 ? s : 0) > 1;
    },
  );
}
function iE(t) {
  return t.jsonID === "attr";
}
function u3(t) {
  let e = !1;
  if (
    (t.getMap().forEach(() => {
      e = !0;
    }),
    e || iE(t))
  )
    return !0;
  let n = t;
  return typeof n.from == "number" && typeof n.to == "number";
}
function d3(t, e) {
  let n = null,
    r = 0,
    o = 0;
  for (let a = 0; a < t.childCount && !(o > e.to); a += 1) {
    let i = o + t.child(a).nodeSize;
    (i >= e.from && (n === null && (n = o), (r = i)), (o = i));
  }
  return n === null ? null : { from: n, to: r };
}
function f3(t, e) {
  if (t.steps.some((a) => !u3(a))) return { type: "full" };
  let n = cl(t).map(({ newRange: a }) => a);
  t.steps.forEach((a, i) => {
    if (!iE(a)) return;
    let s = t.mapping.slice(i);
    n.push({ from: s.map(a.pos, -1), to: s.map(a.pos + 1) });
  });
  let r = [];
  for (let a of n) {
    let i = d3(e, a);
    i && r.push(i);
  }
  r.sort((a, i) => a.from - i.from);
  let o = [];
  for (let a of r) {
    let i = o[o.length - 1];
    i && a.from <= i.to ? (i.to = Math.max(i.to, a.to)) : o.push({ ...a });
  }
  return { type: "ranges", ranges: o };
}
function sE(t, e, n, r) {
  return t.map(e, n, {
    onRemove: (o) => {
      let a = o?.key;
      typeof a == "string" && r.delete(a);
    },
  });
}
function p3(t, e, n) {
  var r, o;
  let a =
      (r = e.decorationSetsByExtension[t]) !== null && r !== void 0
        ? r
        : je.empty,
    i = new Set(
      (o = e.widgetKeysByExtension[t]) !== null && o !== void 0 ? o : [],
    );
  return { set: sE(a, n.mapping, n.doc, i), widgetKeys: i };
}
function EI(t, e) {
  let n = Object.values(e).flatMap((r) => r.find());
  return je.create(t, n);
}
function LI(t) {
  let e = new Set();
  for (let n of Object.values(t)) for (let r of n) e.add(r);
  return e;
}
function h3(t, e) {
  var n;
  switch ((n = e.update) !== null && n !== void 0 ? n : "document") {
    case "document":
      if (e.createInRange)
        throw new Error(
          `[tiptap error]: Extension "${t}" provides createInRange() but does not use the "changedRanges" decoration update strategy.`,
        );
      return;
    case "changedRanges":
      if (!e.createInRange)
        throw new Error(
          `[tiptap error]: Extension "${t}" uses the "changedRanges" decoration update strategy but does not provide createInRange().`,
        );
      return;
    case "manual":
      if (e.createInRange)
        throw new Error(
          `[tiptap error]: Extension "${t}" uses the "manual" decoration update strategy, which is not compatible with createInRange(). createInRange() requires the "changedRanges" strategy.`,
        );
      if (e.shouldUpdate)
        throw new Error(
          `[tiptap error]: Extension "${t}" cannot combine the "manual" decoration update strategy with shouldUpdate().`,
        );
      return;
    default:
      throw new Error(
        `[tiptap error]: Extension "${t}" uses an unknown decoration update strategy. Expected "document", "changedRanges", or "manual".`,
      );
  }
}
function m3(t, e, n) {
  return n
    ? !0
    : t.update === "manual"
      ? !1
      : t.shouldUpdate
        ? t.shouldUpdate(e)
        : e.tr.docChanged;
}
var g3 = new Set();
var y3 = class {
  constructor(t) {
    ((this.warnedWidgetKeys = new Set()),
      (this.warnedOutOfRangeExtensions = new Set()),
      (this.handleBeforeTransaction = ({ nextState: e }) => {
        let n = ol.getState(e);
        n && this.warnDuplicateWidgetKeys(n);
      }),
      (this.editor = t.editor),
      (this.entries = this.resolveEntries(t.entries)),
      this.entries.forEach(({ name: e, spec: n }) => h3(e, n)),
      (this.plugin = this.entries.length > 0 ? this.createPlugin() : null),
      this.editor.on("beforeTransaction", this.handleBeforeTransaction));
  }
  destroy() {
    this.editor.off("beforeTransaction", this.handleBeforeTransaction);
  }
  liveWidgetKeys() {
    var t, e;
    return (t =
      (e = ol.getState(this.editor.state)) === null || e === void 0
        ? void 0
        : e.widgetKeys) !== null && t !== void 0
      ? t
      : g3;
  }
  get mountedView() {
    return this.editor.isDestroyed ? null : this.editor.view;
  }
  resolveEntries(t) {
    let e = [];
    for (let { name: n, addDecorations: r } of t) {
      let o = r();
      o && e.push({ name: n, spec: o });
    }
    return e;
  }
  createPlugin() {
    let { editor: t, entries: e } = this;
    return new Ae({
      key: ol,
      state: {
        init: (n, r) => {
          let o = {},
            a = {};
          for (let { name: s, spec: l } of e) {
            let { set: u, widgetKeys: c } = this.buildFullSet(s, l, r);
            ((o[s] = u), (a[s] = c));
          }
          let i = {
            decorationSetsByExtension: o,
            widgetKeysByExtension: a,
            mergedDecorationSet: this.buildMergedSet(r.doc, o),
            widgetKeys: LI(a),
          };
          return (this.warnDuplicateWidgetKeys(i), i);
        },
        apply: (n, r, o, a) => {
          let i = n.getMeta(ol),
            s = i?.type === "force" && !i.name,
            l = i?.type === "force" ? i.name : void 0,
            u = {},
            c = {},
            d = new Set();
          return (
            r3(t, () => {
              for (let { name: f, spec: p } of e) {
                let h = s || l === f;
                if (m3(p, { editor: t, tr: n, oldState: o, newState: a }, h))
                  if (p.update === "changedRanges" && n.docChanged && !h) {
                    let m = this.applyChangedRangesRecompute(f, p, r, n, a);
                    ((u[f] = m.set), (c[f] = m.widgetKeys), d.add(f));
                  } else {
                    let { set: m, widgetKeys: b } = this.buildFullSet(f, p, a);
                    ((u[f] = m), (c[f] = b), d.add(f));
                  }
                else {
                  let m = p3(f, r, n);
                  ((u[f] = m.set), (c[f] = m.widgetKeys));
                }
              }
            }),
            d.size === 0 && !n.docChanged
              ? r
              : {
                  decorationSetsByExtension: u,
                  widgetKeysByExtension: c,
                  mergedDecorationSet: this.mergeAfterApply({
                    entries: e,
                    previous: r,
                    tr: n,
                    decorationSetsByExtension: u,
                    recomputedNames: d,
                  }),
                  widgetKeys: LI(c),
                }
          );
        },
      },
      props: {
        decorations(n) {
          var r, o;
          return (r =
            (o = ol.getState(n)) === null || o === void 0
              ? void 0
              : o.mergedDecorationSet) !== null && r !== void 0
            ? r
            : je.empty;
        },
      },
    });
  }
  applyChangedRangesRecompute(t, e, n, r, o) {
    let a = f3(r, o.doc);
    return a.type === "full"
      ? this.buildFullSet(t, e, o)
      : this.rebuildRanges(t, e, n, r, o, a.ranges);
  }
  rebuildRanges(t, e, n, r, o, a) {
    var i, s;
    let l =
        (i = n.decorationSetsByExtension[t]) !== null && i !== void 0
          ? i
          : je.empty,
      u = new Set(
        (s = n.widgetKeysByExtension[t]) !== null && s !== void 0 ? s : [],
      ),
      c = sE(l, r.mapping, r.doc, u),
      d = o.doc.content.size;
    for (let { from: f, to: p } of a) {
      let h = c
        .find(f, p)
        .filter((g) => oE({ position: g.from, from: f, to: p, docSize: d }));
      for (let g of h) {
        let v = aE(g);
        v && u.delete(v);
      }
      c = c.remove(h);
      let { decorations: m, widgetKeys: b } = rE(
        l3({
          decorations: this.runCreate(t, "createInRange", () =>
            e.createInRange({
              editor: this.editor,
              state: o,
              view: this.mountedView,
              from: f,
              to: p,
            }),
          ),
          from: f,
          to: p,
          docSize: d,
          extensionName: t,
          warnedExtensions: this.warnedOutOfRangeExtensions,
        }),
        t,
      );
      c = c.add(o.doc, m);
      for (let g of b) u.add(g);
    }
    return { set: c, widgetKeys: u };
  }
  buildFullSet(t, e, n) {
    let r = this.runCreate(t, "create", () =>
      e.create({ editor: this.editor, state: n, view: this.mountedView }),
    );
    return s3(n.doc, r, t);
  }
  runCreate(t, e, n) {
    try {
      return n();
    } catch (r) {
      return (
        console.error(
          `[tiptap error]: Extension "${t}" threw in \`addDecorations().${e}()\`. Its decorations were dropped for this update.`,
          r,
        ),
        []
      );
    }
  }
  warnDuplicateWidgetKeys(t) {
    if (!nE) return;
    if (t.widgetKeys.size === 0) {
      this.warnedWidgetKeys.clear();
      return;
    }
    let e = c3(t.mergedDecorationSet),
      n = new Set(e.map(({ key: r }) => r));
    for (let { key: r, extensions: o } of e) {
      if (this.warnedWidgetKeys.has(r)) continue;
      let a = Array.from(o)
        .map((i) => `"${i}"`)
        .join(", ");
      console.warn(
        `[tiptap warn]: Duplicate widget decoration key "${r}" in extension${o.size === 1 ? "" : "s"} ${a}. Widget decoration keys must be globally unique, otherwise ProseMirror misplaces the widget DOM. Use a stable, unique key (e.g. \`comment-\${id}\`).`,
      );
    }
    this.warnedWidgetKeys = n;
  }
  buildMergedSet(t, e) {
    let n = Object.keys(e);
    return n.length === 1 ? e[n[0]] : EI(t, e);
  }
  mergeAfterApply({
    entries: t,
    previous: e,
    tr: n,
    decorationSetsByExtension: r,
    recomputedNames: o,
  }) {
    return t.length === 1
      ? r[t[0].name]
      : o.size === 0
        ? e.mergedDecorationSet.map(n.mapping, n.doc)
        : EI(n.doc, r);
  }
};
function lE(t, e) {
  let { selection: n } = t,
    { $from: r } = n;
  if (n instanceof pe) {
    let a = r.index();
    return r.parent.canReplaceWith(a, a + 1, e);
  }
  let o = r.depth;
  for (; o >= 0;) {
    let a = r.index(o);
    if (r.node(o).contentMatchAt(a).matchType(e)) return !0;
    o -= 1;
  }
  return !1;
}
function b3(t, e, n) {
  let r = document.querySelector(`style[data-tiptap-style${n ? `-${n}` : ""}]`);
  if (r !== null) return r;
  let o = document.createElement("style");
  return (
    e && o.setAttribute("nonce", e),
    o.setAttribute(`data-tiptap-style${n ? `-${n}` : ""}`, ""),
    (o.innerHTML = t),
    document.getElementsByTagName("head")[0].appendChild(o),
    o
  );
}
function v3(t) {
  return typeof t == "number";
}
function x3(t) {
  return Object.prototype.toString.call(t).slice(8, -1);
}
function Bp(t) {
  return x3(t) !== "Object"
    ? !1
    : t.constructor === Object && Object.getPrototypeOf(t) === Object.prototype;
}
function k3(t, e) {
  return t.replace(/^[ \t]*/, (n) => {
    let o = 0;
    for (let a of n) o += a === "	" ? 4 - (o % 4) : 1;
    return " ".repeat(Math.max(0, o - e));
  });
}
function S3(t, e) {
  let n = `text
${t}
`,
    r = e(n)[0];
  return (r?.type === "paragraph" || r?.type === "text") && r.raw === n;
}
function w3(t, e, n) {
  var r;
  let o = e.split(`
`),
    a =
      (r = n.isParagraphContinuation) !== null && r !== void 0
        ? r
        : (s) => S3(s, n.blockTokens),
    i = 0;
  for (let s of o) {
    if (!s.trim() || !a(s)) break;
    i += 1;
  }
  return {
    mainContent: [t, ...o.slice(0, i).map((s) => s.trimStart())].join(`
`),
    nestedContent: o.slice(i).join(`
`),
  };
}
function cv(t, e, n) {
  let r = t.split(`
`),
    o = [],
    a = "",
    i = 0,
    s = e.baseIndentSize || 2;
  for (; i < r.length;) {
    let c = r[i],
      d = c.match(e.itemPattern);
    if (!d) {
      if (o.length > 0) break;
      if (c.trim() === "") {
        ((i += 1),
          (a = `${a}${c}
`));
        continue;
      } else return;
    }
    let f = e.extractItemData(d),
      { indentLevel: p, mainContent: h } = f;
    a = `${a}${c}
`;
    let m = [h];
    for (i += 1; i < r.length;) {
      var l;
      let x = r[i];
      if (x.trim() === "") {
        var u;
        let S = r.slice(i + 1).findIndex((I) => I.trim() !== "");
        if (S === -1) break;
        if (
          (((u = r[i + 1 + S].match(/^(\s*)/)) === null ||
          u === void 0 ||
          (u = u[1]) === null ||
          u === void 0
            ? void 0
            : u.length) || 0) > p
        ) {
          (m.push(x),
            (a = `${a}${x}
`),
            (i += 1));
          continue;
        } else break;
      }
      if (
        (((l = x.match(/^(\s*)/)) === null ||
        l === void 0 ||
        (l = l[1]) === null ||
        l === void 0
          ? void 0
          : l.length) || 0) > p
      )
        (m.push(x),
          (a = `${a}${x}
`),
          (i += 1));
      else break;
    }
    let b,
      g = m.slice(1);
    if (g.length > 0) {
      let x = w3(
        h,
        g.map((I) => k3(I, p + s)).join(`
`),
        n,
      );
      f.mainContent = x.mainContent;
      let S = x.nestedContent;
      S.trim() &&
        (e.customNestedParser
          ? (b = e.customNestedParser(S))
          : (b = n.blockTokens(S)));
    }
    let v = e.createToken(f, b);
    o.push(v);
  }
  if (o.length !== 0) return { items: o, raw: a.slice(0, t.length) };
}
var TI = 4;
function AI(t) {
  let e = 0;
  for (let n of t) e = n === "	" ? e + TI - (e % TI) : e + 1;
  return e;
}
function uv(t, e, n, r, o) {
  if (!t || !Array.isArray(t.content)) return "";
  let a = typeof n == "function" ? n(r) : n,
    [i, ...s] = t.content,
    l = e.renderChildren([i]),
    u = `${a}${
      o?.indentMainContent
        ? l
            .split(
              `
`,
            )
            .map((c, d) => (d === 0 ? c : e.indent(c))).join(`
`)
        : l
    }`;
  return (
    s &&
      s.length > 0 &&
      s.forEach((c, d) => {
        var f, p;
        let h =
          (f =
            (p = e.renderChild) === null || p === void 0
              ? void 0
              : p.call(e, c, d + 1)) !== null && f !== void 0
            ? f
            : e.renderChildren([c]);
        if (h != null) {
          let m = (g) => {
              if (!o?.alignNestedToPrefix) return e.indent(g);
              let v = e.indent(""),
                x = AI(a);
              return (AI(v) >= x ? v : " ".repeat(x)) + g;
            },
            b = h
              .split(
                `
`,
              )
              .map((g) => m(g || "")).join(`
`);
          u +=
            c.type === "paragraph"
              ? `

${b}`
              : `
${b}`;
        }
      }),
    u
  );
}
function cE(t, e) {
  let n = { ...t };
  return (
    Bp(t) &&
      Bp(e) &&
      Object.keys(e).forEach((r) => {
        Bp(e[r]) && Bp(t[r]) ? (n[r] = cE(t[r], e[r])) : (n[r] = e[r]);
      }),
    n
  );
}
function C3(t, e, n = {}) {
  let { state: r } = e,
    { doc: o, tr: a } = r,
    i = t;
  (o.descendants((s, l) => {
    let u = a.mapping.map(l),
      c = a.mapping.map(l) + s.nodeSize,
      d = null;
    if (
      (s.marks.forEach((p) => {
        if (p !== i) return !1;
        d = p;
      }),
      !d)
    )
      return;
    let f = !1;
    if (
      (Object.keys(n).forEach((p) => {
        n[p] !== d.attrs[p] && (f = !0);
      }),
      f)
    ) {
      let p = t.type.create({ ...t.attrs, ...n });
      (a.removeMark(u, c, t.type), a.addMark(u, c, p));
    }
  }),
    a.docChanged && e.view.dispatch(a));
}
var dl = class {
    constructor(t) {
      var e;
      ((this.find = t.find),
        (this.handler = t.handler),
        (this.undoable = (e = t.undoable) !== null && e !== void 0 ? e : !0));
    }
  },
  I3 = (t, e) => {
    if (tv(e)) return e.exec(t);
    let n = e(t);
    if (!n) return null;
    let r = [n.text];
    return (
      (r.index = n.index),
      (r.input = t),
      (r.data = n.data),
      n.replaceWith &&
        (n.text.includes(n.replaceWith) ||
          console.warn(
            '[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".',
          ),
        r.push(n.replaceWith)),
      r
    );
  };
function E3(t) {
  let { editor: e, from: n, to: r, text: o, insertText: a } = t;
  if (!a) return { inputTransaction: null, tr: e.view.state.tr };
  let i = e.view.state.tr.insertText(o, n, r);
  return {
    inputTransaction: i,
    tr: wi.create({
      doc: i.doc,
      selection: i.selection,
      storedMarks: i.storedMarks,
    }).tr,
  };
}
function L3(t) {
  let {
      editor: e,
      from: n,
      to: r,
      text: o,
      rule: a,
      match: i,
      plugin: s,
      insertText: l,
    } = t,
    { view: u } = e,
    { inputTransaction: c, tr: d } = E3({
      editor: e,
      from: n,
      to: r,
      text: o,
      insertText: l,
    }),
    f = c ? n + o.length : r,
    p = Hp({ state: u.state, transaction: d }),
    h = { from: n - (i[0].length - o.length), to: f },
    { commands: m, chain: b, can: g } = new il({ editor: e, state: p });
  return a.handler({
    state: p,
    range: h,
    match: i,
    commands: m,
    chain: b,
    can: g,
  }) === null || !d.steps.length
    ? !1
    : ((c && (u.dispatch(c), !u.state.doc.eq(c.doc))) ||
        (lI(d),
        d.setMeta("inputRule", !0),
        a.undoable && d.setMeta(s, { transform: d, from: n, to: f, text: o }),
        u.dispatch(d)),
      !0);
}
function T3(t, e, n) {
  let r = e[0].length - n.length;
  if (r <= 0) return !0;
  let o = t.parentOffset - r;
  return o >= 0 && t.parent.textBetween(o, t.parentOffset) === e[0].slice(0, r);
}
function Fp(t) {
  var e;
  let {
      editor: n,
      from: r,
      to: o,
      text: a,
      rules: i,
      plugin: s,
      insertText: l,
    } = t,
    { view: u } = n;
  if (u.composing) return !1;
  let c = u.state.doc.resolve(r);
  if (
    c.parent.type.spec.code ||
    (!((e = c.nodeBefore || c.nodeAfter) === null || e === void 0) &&
      e.marks.find((f) => f.type.spec.code))
  )
    return !1;
  let d = C_(c) + a;
  for (let f of i) {
    let p = I3(d, f.find);
    if (
      !(!p || !T3(c, p, a)) &&
      L3({
        editor: n,
        from: r,
        to: o,
        text: a,
        rule: f,
        match: p,
        plugin: s,
        insertText: l,
      })
    )
      return !0;
  }
  return !1;
}
function A3(t) {
  let { editor: e, rules: n } = t,
    r = new Ae({
      state: {
        init() {
          return null;
        },
        apply(o, a, i) {
          var s;
          let l = o.getMeta(r);
          if (l) return l;
          if (
            a &&
            !(
              (s = o.getMeta("appendedTransaction")) === null || s === void 0
            ) &&
            s.getMeta(r)
          ) {
            let c = new ki(a.transform.before);
            for (let d of [...a.transform.steps, ...o.steps]) c.step(d);
            return { ...a, transform: c };
          }
          let u = o.getMeta("applyInputRules");
          return (
            u &&
              setTimeout(() => {
                let { text: c } = u;
                typeof c == "string" ? (c = c) : (c = av(U.from(c), i.schema));
                let { from: d } = u,
                  f = d + c.length;
                Fp({ editor: e, from: d, to: f, text: c, rules: n, plugin: r });
              }),
            o.selectionSet || o.docChanged ? null : a
          );
        },
      },
      props: {
        handleTextInput(o, a, i, s) {
          return Fp({
            editor: e,
            from: a,
            to: i,
            text: s,
            rules: n,
            plugin: r,
            insertText: !0,
          });
        },
        handleDOMEvents: {
          compositionend: (o) => (
            setTimeout(() => {
              let { $cursor: a } = o.state.selection;
              a &&
                Fp({
                  editor: e,
                  from: a.pos,
                  to: a.pos,
                  text: "",
                  rules: n,
                  plugin: r,
                });
            }),
            !1
          ),
        },
        handleKeyDown(o, a) {
          if (a.key !== "Enter") return !1;
          let { $cursor: i } = o.state.selection;
          return i
            ? Fp({
                editor: e,
                from: i.pos,
                to: i.pos,
                text: `
`,
                rules: n,
                plugin: r,
              })
            : !1;
        },
      },
      isInputRules: !0,
    });
  return r;
}
var dv = class {
    constructor(t = {}) {
      ((this.type = "extendable"),
        (this.parent = null),
        (this.child = null),
        (this.name = ""),
        (this.config = { name: this.name }),
        (this.config = { ...this.config, ...t }),
        (this.name = this.config.name));
    }
    get options() {
      return { ...Ue(de(this, "addOptions", { name: this.name })) };
    }
    get storage() {
      return {
        ...Ue(
          de(this, "addStorage", { name: this.name, options: this.options }),
        ),
      };
    }
    configure(t = {}) {
      let e = this.extend({
        ...this.config,
        addOptions: () => cE(this.options, t),
      });
      return (
        (e.name = this.name),
        (e.parent = this.parent),
        (this.child = null),
        e
      );
    }
    extend(t = {}) {
      let e = new this.constructor({ ...this.config, ...t });
      return (
        (e.parent = this),
        (this.child = e),
        (e.name = "name" in t ? t.name : e.parent.name),
        e
      );
    }
  },
  nr = class uE extends dv {
    constructor(...e) {
      (super(...e), (this.type = "mark"));
    }
    static create(e = {}) {
      let n = typeof e == "function" ? e() : e;
      return new uE(n);
    }
    static handleExit({ editor: e, mark: n }) {
      let { tr: r } = e.state,
        o = e.state.selection.$from;
      if (o.pos === o.end()) {
        let a = o.marks();
        if (!a.find((s) => s?.type.name === n.name)) return !1;
        let i = a.find((s) => s?.type.name === n.name);
        return (
          i && r.removeStoredMark(i),
          r.insertText(" ", o.pos),
          e.view.dispatch(r),
          !0
        );
      }
      return !1;
    }
    configure(e) {
      return super.configure(e);
    }
    extend(e) {
      let n = typeof e == "function" ? e() : e;
      return super.extend(n);
    }
  },
  fv = class {
    constructor(t) {
      ((this.find = t.find), (this.handler = t.handler));
    }
  },
  M3 = (t, e, n) => {
    if (tv(e)) return [...t.matchAll(e)];
    let r = e(t, n);
    return r
      ? r.map((o) => {
          let a = [o.text];
          return (
            (a.index = o.index),
            (a.input = t),
            (a.data = o.data),
            o.replaceWith &&
              (o.text.includes(o.replaceWith) ||
                console.warn(
                  '[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".',
                ),
              a.push(o.replaceWith)),
            a
          );
        })
      : [];
  };
function N3(t) {
  let {
      editor: e,
      state: n,
      from: r,
      to: o,
      rule: a,
      pasteEvent: i,
      dropEvent: s,
    } = t,
    { commands: l, chain: u, can: c } = new il({ editor: e, state: n }),
    d = [];
  return (
    n.doc.nodesBetween(r, o, (f, p) => {
      var h, m, b, g;
      if (
        (!(
          (h = f.type) === null ||
          h === void 0 ||
          (h = h.spec) === null ||
          h === void 0
        ) &&
          h.code) ||
        !(f.isText || f.isTextblock || f.isInline)
      )
        return;
      let v =
          (m =
            (b = (g = f.content) === null || g === void 0 ? void 0 : g.size) !==
              null && b !== void 0
              ? b
              : f.nodeSize) !== null && m !== void 0
            ? m
            : 0,
        x = Math.max(r, p),
        S = Math.min(o, p + v);
      if (x >= S) return;
      let I = f.isText
        ? f.text || ""
        : f.textBetween(x - p, S - p, void 0, "\uFFFC");
      M3(I, a.find, i).forEach((M) => {
        if (M.index === void 0) return;
        let A = x + M.index + 1,
          R = A + M[0].length,
          z = { from: n.tr.mapping.map(A), to: n.tr.mapping.map(R) },
          P = a.handler({
            state: n,
            range: z,
            match: M,
            commands: l,
            chain: u,
            can: c,
            pasteEvent: i,
            dropEvent: s,
          });
        d.push(P);
      });
    }),
    d.every((f) => f !== null)
  );
}
var rl = null,
  R3 = (t) => {
    var e;
    let n = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
    return (
      (e = n.clipboardData) === null ||
        e === void 0 ||
        e.setData("text/html", t),
      n
    );
  };
function O3(t) {
  let { editor: e, rules: n } = t,
    r = null,
    o = !1,
    a = !1,
    i = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null,
    s;
  try {
    s = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    s = null;
  }
  let l = ({ state: u, from: c, to: d, rule: f, pasteEvt: p }) => {
    let h = u.tr,
      m = Hp({ state: u, transaction: h });
    if (!(
      !N3({
        editor: e,
        state: m,
        from: Math.max(c - 1, 0),
        to: d.b - 1,
        rule: f,
        pasteEvent: p,
        dropEvent: s,
      }) || !h.steps.length
    )) {
      try {
        s = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        s = null;
      }
      return (
        (i = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null),
        h
      );
    }
  };
  return (
    e.on("destroy", () => {
      rl === e && (rl = null);
    }),
    n.map(
      (u) =>
        new Ae({
          view(c) {
            let d = (p) => {
                var h;
                ((r =
                  !((h = c.dom.parentElement) === null || h === void 0) &&
                  h.contains(p.target)
                    ? c.dom.parentElement
                    : null),
                  r && (rl = e));
              },
              f = () => {
                rl && (rl = null);
              };
            return (
              window.addEventListener("dragstart", d),
              window.addEventListener("dragend", f),
              {
                destroy() {
                  (window.removeEventListener("dragstart", d),
                    window.removeEventListener("dragend", f));
                },
              }
            );
          },
          props: {
            handleDOMEvents: {
              drop: (c, d) => {
                if (((a = r === c.dom.parentElement), (s = d), !a)) {
                  let f = rl;
                  f?.isEditable &&
                    setTimeout(() => {
                      if (f.isDestroyed) return;
                      let p = f.state.selection;
                      p && f.commands.deleteRange({ from: p.from, to: p.to });
                    }, 10);
                }
                return !1;
              },
              paste: (c, d) => {
                var f;
                let p =
                  (f = d.clipboardData) === null || f === void 0
                    ? void 0
                    : f.getData("text/html");
                return ((i = d), (o = !!p?.includes("data-pm-slice")), !1);
              },
            },
          },
          appendTransaction: (c, d, f) => {
            let p = c[0],
              h = p.getMeta("uiEvent") === "paste" && !o,
              m = p.getMeta("uiEvent") === "drop" && !a,
              b = p.getMeta("applyPasteRules"),
              g = !!b;
            if (!h && !m && !g) return;
            if (g) {
              let { text: S } = b;
              typeof S == "string" ? (S = S) : (S = av(U.from(S), f.schema));
              let { from: I } = b,
                M = I + S.length,
                A = R3(S);
              return l({
                rule: u,
                state: f,
                from: I,
                to: { b: M },
                pasteEvt: A,
              });
            }
            let v = d.doc.content.findDiffStart(f.doc.content),
              x = d.doc.content.findDiffEnd(f.doc.content);
            if (!(!v3(v) || !x || v === x.b))
              return l({ rule: u, state: f, from: v, to: x, pasteEvt: i });
          },
        }),
    )
  );
}
var jp = class {
  constructor(t, e) {
    ((this.splittableMarks = []),
      (this.nonClearableMarks = []),
      (this.decorationManager = null),
      (this.editor = e),
      (this.baseExtensions = t),
      (this.extensions = WI(t)),
      (this.hasSchemaSpec = e.options.schemaSpec !== void 0),
      (this.schema = v_(this.extensions, e, e.options.schemaSpec)),
      this.setupExtensions());
  }
  get commands() {
    return this.extensions.reduce((t, e) => {
      let n = de(e, "addCommands", {
        name: e.name,
        options: e.options,
        storage: this.editor.extensionStorage[e.name],
        editor: this.editor,
        type: nl(e.name, this.schema),
      });
      return n ? { ...t, ...n() } : t;
    }, {});
  }
  get plugins() {
    let { editor: t } = this,
      e = _u([...this.extensions].reverse()).flatMap((r) => {
        let o = {
            name: r.name,
            options: r.options,
            storage: this.editor.extensionStorage[r.name],
            editor: t,
            type: nl(r.name, this.schema),
          },
          a = [],
          i = de(r, "addKeyboardShortcuts", o),
          s = {};
        if (
          (r.type === "mark" &&
            de(r, "exitable", o) &&
            (s.ArrowRight = () => nr.handleExit({ editor: t, mark: r })),
          i)
        ) {
          let f = Object.fromEntries(
            Object.entries(i()).map(([p, h]) => [p, () => h({ editor: t })]),
          );
          s = { ...s, ...f };
        }
        let l = oI(s);
        a.push(l);
        let u = de(r, "addInputRules", o);
        if (SI(r, t.options.enableInputRules) && u) {
          let f = u();
          if (f && f.length) {
            let p = A3({ editor: t, rules: f }),
              h = Array.isArray(p) ? p : [p];
            a.push(...h);
          }
        }
        let c = de(r, "addPasteRules", o);
        if (SI(r, t.options.enablePasteRules) && c) {
          let f = c();
          if (f && f.length) {
            let p = O3({ editor: t, rules: f });
            a.push(...p);
          }
        }
        let d = de(r, "addProseMirrorPlugins", o);
        if (d) {
          let f = d();
          a.push(...f);
        }
        return a;
      }),
      n = this.createDecorationPlugin();
    return (n && e.push(n), e);
  }
  createDecorationPlugin() {
    var t;
    let { editor: e } = this;
    (t = this.decorationManager) === null || t === void 0 || t.destroy();
    let n = [];
    return (
      this.extensions.forEach((r) => {
        let o = de(r, "addDecorations", {
          name: r.name,
          options: r.options,
          storage: this.editor.extensionStorage[r.name],
          editor: e,
          type: nl(r.name, this.schema),
        });
        o && n.push({ name: r.name, addDecorations: o });
      }),
      (this.decorationManager = new y3({ editor: e, entries: n })),
      this.decorationManager.plugin
    );
  }
  get attributes() {
    let t = iv(this.extensions);
    return this.hasSchemaSpec ? $I(t, this.schema) : t;
  }
  get nodeViews() {
    let { editor: t } = this,
      { nodeExtensions: e } = ll(this.extensions);
    return Object.fromEntries(
      e
        .filter((n) => !!de(n, "addNodeView"))
        .map((n) => {
          let r = this.attributes.filter((s) => s.type === n.name),
            o = de(n, "addNodeView", {
              name: n.name,
              options: n.options,
              storage: this.editor.extensionStorage[n.name],
              editor: t,
              type: Ft(n.name, this.schema),
            });
          if (!o) return [];
          let a = o();
          if (!a) return [];
          let i = (s, l, u, c, d) => {
            let f = Na(s, r);
            return a({
              node: s,
              view: l,
              getPos: u,
              decorations: c,
              innerDecorations: d,
              editor: t,
              extension: n,
              HTMLAttributes: f,
            });
          };
          return [n.name, i];
        }),
    );
  }
  dispatchTransaction(t) {
    let { editor: e } = this;
    return _u([...this.extensions].reverse()).reduceRight((n, r) => {
      let o = {
          name: r.name,
          options: r.options,
          storage: this.editor.extensionStorage[r.name],
          editor: e,
          type: nl(r.name, this.schema),
        },
        a = de(r, "dispatchTransaction", o);
      return a
        ? (i) => {
            a.call(o, { transaction: i, next: n });
          }
        : n;
    }, t);
  }
  transformPastedHTML(t) {
    let { editor: e } = this;
    return _u([...this.extensions]).reduce(
      (n, r) => {
        let o = {
            name: r.name,
            options: r.options,
            storage: this.editor.extensionStorage[r.name],
            editor: e,
            type: nl(r.name, this.schema),
          },
          a = de(r, "transformPastedHTML", o);
        return a
          ? (i, s) => {
              let l = n(i, s);
              return a.call(o, l);
            }
          : n;
      },
      t || ((n) => n),
    );
  }
  get markViews() {
    let { editor: t } = this,
      { markExtensions: e } = ll(this.extensions);
    return Object.fromEntries(
      e
        .filter((n) => !!de(n, "addMarkView"))
        .map((n) => {
          let r = this.attributes.filter((i) => i.type === n.name),
            o = de(n, "addMarkView", {
              name: n.name,
              options: n.options,
              storage: this.editor.extensionStorage[n.name],
              editor: t,
              type: Po(n.name, this.schema),
            });
          if (!o) return [];
          let a = (i, s, l) => {
            let u = Na(i, r);
            return o()({
              mark: i,
              view: s,
              inline: l,
              editor: t,
              extension: n,
              HTMLAttributes: u,
              updateAttributes: (c) => {
                C3(i, t, c);
              },
            });
          };
          return [n.name, a];
        }),
    );
  }
  destroy() {
    var t;
    ((t = this.decorationManager) === null || t === void 0 || t.destroy(),
      this.extensions.forEach((e) => {
        let n = e;
        for (; n.parent;) {
          let r = n.parent;
          (r.child === n && (r.child = null), (n = r));
        }
      }),
      (this.extensions = []),
      (this.baseExtensions = []),
      (this.decorationManager = null),
      (this.schema = null),
      (this.editor = null));
  }
  setupExtensions() {
    let t = this.extensions;
    ((this.editor.extensionStorage = Object.fromEntries(
      t.map((e) => [e.name, e.storage]),
    )),
      t.forEach((e) => {
        let n = {
          name: e.name,
          options: e.options,
          storage: this.editor.extensionStorage[e.name],
          editor: this.editor,
          type: nl(e.name, this.schema),
        };
        if (e.type === "mark") {
          var r, o;
          ((!((r = Ue(de(e, "keepOnSplit", n))) !== null && r !== void 0) ||
            r) &&
            this.splittableMarks.push(e.name),
            !((o = Ue(de(e, "clearable", n))) !== null && o !== void 0) ||
              o ||
              this.nonClearableMarks.push(e.name));
        }
        let a = de(e, "onBeforeCreate", n),
          i = de(e, "onCreate", n),
          s = de(e, "onUpdate", n),
          l = de(e, "onSelectionUpdate", n),
          u = de(e, "onTransaction", n),
          c = de(e, "onFocus", n),
          d = de(e, "onBlur", n),
          f = de(e, "onDestroy", n);
        (a && this.editor.on("beforeCreate", a),
          i && this.editor.on("create", i),
          s && this.editor.on("update", s),
          l && this.editor.on("selectionUpdate", l),
          u && this.editor.on("transaction", u),
          c && this.editor.on("focus", c),
          d && this.editor.on("blur", d),
          f && this.editor.on("destroy", f));
      }));
  }
};
jp.resolve = WI;
jp.sort = _u;
jp.flatten = ov;
var st = class dE extends dv {
    constructor(...e) {
      (super(...e), (this.type = "extension"));
    }
    static create(e = {}) {
      let n = typeof e == "function" ? e() : e;
      return new dE(n);
    }
    configure(e) {
      return super.configure(e);
    }
    extend(e) {
      let n = typeof e == "function" ? e() : e;
      return super.extend(n);
    }
  },
  P3 = st.create({
    name: "clipboardTextSerializer",
    addOptions() {
      return { blockSeparator: void 0 };
    },
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("clipboardTextSerializer"),
          props: {
            clipboardTextSerializer: () => {
              let { editor: t } = this,
                { state: e, schema: n } = t,
                { doc: r, selection: o } = e,
                a = jI(n),
                { blockSeparator: i } = this.options,
                s = {
                  ...(i !== void 0 ? { blockSeparator: i } : {}),
                  textSerializers: a,
                };
              return [...o.ranges]
                .sort((l, u) => l.$from.pos - u.$from.pos)
                .map(({ $from: l, $to: u }) =>
                  VI(r, { from: l.pos, to: u.pos }, s),
                )
                .join(
                  i ??
                    `

`,
                );
            },
          },
        }),
      ];
    },
  }),
  D3 = st.create({
    name: "commands",
    addCommands() {
      return { ...n3 };
    },
  }),
  _3 = st.create({
    name: "delete",
    onUpdate({ transaction: t, appendedTransactions: e }) {
      var n, r;
      let o = () => {
        var a, i, s;
        if (
          (a =
            (i = this.editor.options.coreExtensionOptions) === null ||
            i === void 0 ||
            (i = i.delete) === null ||
            i === void 0 ||
            (s = i.filterTransaction) === null ||
            s === void 0
              ? void 0
              : s.call(i, t)) !== null && a !== void 0
            ? a
            : t.getMeta("y-sync$")
        )
          return;
        let l = rv(t.before, [t, ...e]);
        cl(l).forEach((c) => {
          l.mapping.mapResult(c.oldRange.from).deletedAfter &&
            l.mapping.mapResult(c.oldRange.to).deletedBefore &&
            l.before.nodesBetween(c.oldRange.from, c.oldRange.to, (d, f) => {
              let p = f + d.nodeSize - 2,
                h = c.oldRange.from <= f && p <= c.oldRange.to;
              this.editor.emit("delete", {
                type: "node",
                node: d,
                from: f,
                to: p,
                newFrom: l.mapping.map(f),
                newTo: l.mapping.map(p),
                deletedRange: c.oldRange,
                newRange: c.newRange,
                partial: !h,
                editor: this.editor,
                transaction: t,
                combinedTransform: l,
              });
            });
        });
        let u = l.mapping;
        l.steps.forEach((c, d) => {
          if (c instanceof Sa) {
            var f, p;
            let h = u.slice(d).map(c.from, -1),
              m = u.slice(d).map(c.to),
              b = u.invert().map(h, -1),
              g = u.invert().map(m),
              v =
                h > 0
                  ? (f = l.doc.nodeAt(h - 1)) === null || f === void 0
                    ? void 0
                    : f.marks.some((S) => S.eq(c.mark))
                  : !1,
              x =
                (p = l.doc.nodeAt(m)) === null || p === void 0
                  ? void 0
                  : p.marks.some((S) => S.eq(c.mark));
            this.editor.emit("delete", {
              type: "mark",
              mark: c.mark,
              from: c.from,
              to: c.to,
              deletedRange: { from: b, to: g },
              newRange: { from: h, to: m },
              partial: !!(x || v),
              editor: this.editor,
              transaction: t,
              combinedTransform: l,
            });
          }
        });
      };
      !(
        (n =
          (r = this.editor.options.coreExtensionOptions) === null ||
          r === void 0 ||
          (r = r.delete) === null ||
          r === void 0
            ? void 0
            : r.async) !== null && n !== void 0
      ) || n
        ? setTimeout(o, 0)
        : o();
    },
  }),
  B3 = st.create({
    name: "drop",
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("tiptapDrop"),
          props: {
            handleDrop: (t, e, n, r) => {
              this.editor.emit("drop", {
                editor: this.editor,
                event: e,
                slice: n,
                moved: r,
              });
            },
          },
        }),
      ];
    },
  }),
  F3 = st.create({
    name: "editable",
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("editable"),
          props: { editable: () => this.editor.options.editable },
        }),
      ];
    },
  }),
  z3 = new We("focusEvents"),
  U3 = st.create({
    name: "focusEvents",
    addProseMirrorPlugins() {
      let { editor: t } = this;
      return [
        new Ae({
          key: z3,
          props: {
            handleDOMEvents: {
              focus: (e, n) => {
                t.isFocused = !0;
                let r = t.state.tr
                  .setMeta("focus", { event: n })
                  .setMeta("addToHistory", !1);
                return (e.dispatch(r), !1);
              },
              blur: (e, n) => {
                t.isFocused = !1;
                let r = t.state.tr
                  .setMeta("blur", { event: n })
                  .setMeta("addToHistory", !1);
                return (e.dispatch(r), !1);
              },
            },
          },
        }),
      ];
    },
  });
function H3(t) {
  let { empty: e, from: n, to: r } = t.selection;
  return e ? !1 : n === ke.atStart(t.doc).from && r === ke.atEnd(t.doc).to;
}
var $3 = st.create({
    name: "keymap",
    addKeyboardShortcuts() {
      let t = () =>
          this.editor.commands.first(({ commands: i }) => [
            () => i.undoInputRule(),
            () =>
              i.command(({ tr: s }) => {
                let { selection: l, doc: u } = s,
                  { empty: c, $anchor: d } = l,
                  { pos: f, parent: p } = d,
                  h = d.parent.isTextblock && f > 0 ? s.doc.resolve(f - 1) : d,
                  m = h.parent.type.spec.isolating,
                  b = d.pos - d.parentOffset,
                  g =
                    m && h.parent.childCount === 1
                      ? b === d.pos
                      : ke.atStart(u).from === f;
                return !c ||
                  !p.type.isTextblock ||
                  p.textContent.length ||
                  !g ||
                  (g && d.parent.type.name === "paragraph")
                  ? !1
                  : i.clearNodes();
              }),
            () => i.deleteSelection(),
            () => i.joinBackward(),
            () => i.selectNodeBackward(),
          ]),
        e = () =>
          this.editor.commands.first(({ commands: i }) => [
            () => i.deleteSelection(),
            () => i.deleteCurrentNode(),
            () => i.joinForward(),
            () => i.selectNodeForward(),
          ]),
        r = {
          Enter: () =>
            this.editor.commands.first(({ commands: i }) => [
              () => i.newlineInCode(),
              () => i.createParagraphNear(),
              () => i.liftEmptyBlock(),
              () => i.splitBlock(),
            ]),
          "Mod-Enter": () => this.editor.commands.exitCode(),
          Backspace: t,
          "Mod-Backspace": t,
          "Shift-Backspace": t,
          Delete: e,
          "Mod-Delete": e,
          "Mod-a": () => this.editor.commands.selectAll(),
        },
        o = { ...r },
        a = {
          ...r,
          "Ctrl-h": t,
          "Alt-Backspace": t,
          "Ctrl-d": e,
          "Ctrl-Alt-Backspace": e,
          "Alt-Delete": e,
          "Alt-d": e,
          "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
          "Ctrl-e": () => this.editor.commands.selectTextblockEnd(),
        };
      return Di() || zI() ? a : o;
    },
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("clearDocument"),
          appendTransaction: (t, e, n) => {
            if (t.some((l) => l.getMeta("composition"))) return;
            let r = t.some((l) => l.docChanged) && !e.doc.eq(n.doc),
              o = t.some((l) => l.getMeta("preventClearDocument"));
            if (!r || o || !H3(e) || !ul(n.doc)) return;
            let a = n.tr,
              i = Hp({ state: n, transaction: a }),
              { commands: s } = new il({ editor: this.editor, state: i });
            if ((s.clearNodes(), !(!a.steps.length && !n.storedMarks)))
              return a.setStoredMarks(null);
          },
        }),
      ];
    },
  }),
  q3 = st.create({
    name: "paste",
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("tiptapPaste"),
          props: {
            handlePaste: (t, e, n) => {
              this.editor.emit("paste", {
                editor: this.editor,
                event: e,
                slice: n,
              });
            },
          },
        }),
      ];
    },
  }),
  W3 = st.create({
    name: "tabindex",
    addOptions() {
      return { value: void 0 };
    },
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("tabindex"),
          props: {
            attributes: () => {
              var t;
              return !this.editor.isEditable && this.options.value === void 0
                ? {}
                : {
                    tabindex:
                      (t = this.options.value) !== null && t !== void 0
                        ? t
                        : "0",
                  };
            },
          },
        }),
      ];
    },
  }),
  V3 = st.create({
    name: "textDirection",
    addOptions() {
      return { direction: void 0 };
    },
    addGlobalAttributes() {
      if (!this.options.direction) return [];
      let { nodeExtensions: t } = ll(this.extensions);
      return [
        {
          types: t.filter((e) => e.name !== "text").map((e) => e.name),
          attributes: {
            dir: {
              default: this.options.direction,
              parseHTML: (e) => {
                let n = e.getAttribute("dir");
                return n && (n === "ltr" || n === "rtl" || n === "auto")
                  ? n
                  : this.options.direction;
              },
              renderHTML: (e) => (e.dir ? { dir: e.dir } : {}),
            },
          },
        },
      ];
    },
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("textDirection"),
          props: {
            attributes: () => {
              let t = this.options.direction;
              return t ? { dir: t } : {};
            },
          },
        }),
      ];
    },
  });
var MI = !1;
function j3(t) {
  if (MI) return;
  MI = !0;
  let e;
  try {
    let n = Dt.fromJSON(t, { from: 0, to: 0 });
    if (!L_(n)) return;
    e = n.slice.content;
  } catch {
    return;
  }
  e instanceof U ||
    console.warn(
      "[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.",
    );
}
var K3 = class Du {
    get name() {
      return this.node.type.name;
    }
    constructor(e, n, r = !1, o = null) {
      ((this.currentNode = null),
        (this.actualDepth = null),
        (this.isBlock = r),
        (this.resolvedPos = e),
        (this.editor = n),
        (this.currentNode = o));
    }
    get node() {
      return this.currentNode || this.resolvedPos.node();
    }
    get element() {
      return this.editor.view.domAtPos(this.pos).node;
    }
    get depth() {
      var e;
      return (e = this.actualDepth) !== null && e !== void 0
        ? e
        : this.resolvedPos.depth;
    }
    get pos() {
      return this.resolvedPos.pos;
    }
    get content() {
      return this.node.content;
    }
    set content(e) {
      let n = this.from,
        r = this.to;
      if (this.isBlock) {
        if (this.content.size === 0) {
          console.error(
            `You can\u2019t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`,
          );
          return;
        }
        ((n = this.from + 1), (r = this.to - 1));
      }
      this.editor.commands.insertContentAt({ from: n, to: r }, e);
    }
    get attributes() {
      return this.node.attrs;
    }
    get textContent() {
      return this.node.textContent;
    }
    get size() {
      return this.node.nodeSize;
    }
    get from() {
      return this.isBlock
        ? this.pos
        : this.resolvedPos.start(this.resolvedPos.depth);
    }
    get range() {
      return { from: this.from, to: this.to };
    }
    get to() {
      return this.isBlock
        ? this.pos + this.size
        : this.resolvedPos.end(this.resolvedPos.depth) +
            (this.node.isText ? 0 : 1);
    }
    get parent() {
      if (this.depth === 0) return null;
      let e = this.resolvedPos.start(this.resolvedPos.depth - 1),
        n = this.resolvedPos.doc.resolve(e);
      return new Du(n, this.editor);
    }
    get before() {
      let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
      return (
        e.depth !== this.depth &&
          (e = this.resolvedPos.doc.resolve(this.from - 3)),
        new Du(e, this.editor)
      );
    }
    get after() {
      let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
      return (
        e.depth !== this.depth &&
          (e = this.resolvedPos.doc.resolve(this.to + 3)),
        new Du(e, this.editor)
      );
    }
    get children() {
      let e = [];
      return (
        this.node.content.forEach((n, r) => {
          let o = n.isBlock && !n.isTextblock,
            a = n.isAtom && !n.isText,
            i = n.isInline,
            s = this.pos + r + (a ? 0 : 1);
          if (s < 0 || s > this.resolvedPos.doc.nodeSize - 2) return;
          let l = this.resolvedPos.doc.resolve(s);
          if (!o && !i && l.depth <= this.depth) return;
          let u = new Du(l, this.editor, o, o || i ? n : null);
          (o && (u.actualDepth = this.depth + 1), e.push(u));
        }),
        e
      );
    }
    get firstChild() {
      return this.children[0] || null;
    }
    get lastChild() {
      let e = this.children;
      return e[e.length - 1] || null;
    }
    closest(e, n = {}) {
      let r = null,
        o = this.parent;
      for (; o && !r;) {
        if (o.node.type.name === e)
          if (Object.keys(n).length > 0) {
            let a = o.node.attrs,
              i = Object.keys(n);
            for (let s = 0; s < i.length; s += 1) {
              let l = i[s];
              if (a[l] !== n[l]) break;
            }
          } else r = o;
        o = o.parent;
      }
      return r;
    }
    querySelector(e, n = {}) {
      return this.querySelectorAll(e, n, !0)[0] || null;
    }
    querySelectorAll(e, n = {}, r = !1) {
      let o = [];
      if (!this.children || this.children.length === 0) return o;
      let a = Object.keys(n);
      return (
        this.children.forEach((i) => {
          (r && o.length > 0) ||
            (i.node.type.name === e &&
              a.every((s) => n[s] === i.node.attrs[s]) &&
              o.push(i),
            !(r && o.length > 0) &&
              (o = o.concat(i.querySelectorAll(e, n, r))));
        }),
        o
      );
    }
    setAttribute(e) {
      let { tr: n } = this.editor.state;
      (n.setNodeMarkup(this.from, void 0, { ...this.node.attrs, ...e }),
        this.editor.view.dispatch(n));
    }
  },
  G3 = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}`,
  fE = class extends a3 {
    constructor(t = {}) {
      (super(),
        (this.css = null),
        (this.className = "tiptap"),
        (this.editorView = null),
        (this.isFocused = !1),
        (this.destroyed = !1),
        (this.isInitialized = !1),
        (this.extensionStorage = {}),
        (this.instanceId = Math.random().toString(36).slice(2, 9)),
        (this.hasWarnedStaleDecorationRead = !1),
        (this.options = {
          element: typeof document < "u" ? document.createElement("div") : null,
          content: "",
          injectCSS: !0,
          injectNonce: void 0,
          extensions: [],
          autofocus: !1,
          editable: !0,
          textDirection: void 0,
          editorProps: {},
          parseOptions: {},
          coreExtensionOptions: {},
          enableInputRules: !0,
          enablePasteRules: !0,
          enableCoreExtensions: !0,
          enableContentCheck: !1,
          emitContentError: !1,
          onBeforeCreate: () => null,
          onCreate: () => null,
          onMount: () => null,
          onUnmount: () => null,
          onUpdate: () => null,
          onSelectionUpdate: () => null,
          onTransaction: () => null,
          onFocus: () => null,
          onBlur: () => null,
          onDestroy: () => null,
          onContentError: ({ error: n }) => {
            throw n;
          },
          onPaste: () => null,
          onDrop: () => null,
          onDelete: () => null,
          enableExtensionDispatchTransaction: !0,
        }),
        (this.isCapturingTransaction = !1),
        (this.capturedTransaction = null),
        (this.utils = { getUpdatedPosition: T_, createMappablePosition: A_ }),
        this.setOptions(t),
        this.createExtensionManager(),
        this.createCommandManager(),
        this.createSchema(),
        this.on("beforeCreate", this.options.onBeforeCreate),
        this.emit("beforeCreate", { editor: this }),
        this.on("mount", this.options.onMount),
        this.on("unmount", this.options.onUnmount),
        this.on("contentError", this.options.onContentError),
        this.on("create", this.options.onCreate),
        this.on("update", this.options.onUpdate),
        this.on("selectionUpdate", this.options.onSelectionUpdate),
        this.on("transaction", this.options.onTransaction),
        this.on("focus", this.options.onFocus),
        this.on("blur", this.options.onBlur),
        this.on("destroy", this.options.onDestroy),
        this.on("drop", ({ event: n, slice: r, moved: o }) =>
          this.options.onDrop(n, r, o),
        ),
        this.on("paste", ({ event: n, slice: r }) =>
          this.options.onPaste(n, r),
        ),
        this.on("delete", this.options.onDelete));
      let e = this.createDoc();
      if (!this.editorState) {
        let n = Qb(e, this.options.autofocus);
        this.editorState = wi.create({
          doc: e,
          schema: this.schema,
          selection: n || void 0,
        });
      }
      (j3(this.schema),
        this.options.element && this.mount(this.options.element));
    }
    mount(t) {
      if (typeof document > "u")
        throw new Error(
          "[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.",
        );
      (this.createView(t),
        this.emit("mount", { editor: this }),
        this.css &&
          !document.head.contains(this.css) &&
          document.head.appendChild(this.css),
        window.setTimeout(() => {
          this.isDestroyed ||
            (this.options.autofocus !== !1 &&
              this.options.autofocus !== null &&
              this.commands.focus(this.options.autofocus),
            this.emit("create", { editor: this }),
            (this.isInitialized = !0));
        }, 0));
    }
    unmount() {
      if (this.editorView) {
        this.editorState = this.editorView.state;
        let t = this.editorView.dom;
        (t?.editor && delete t.editor, this.editorView.destroy());
      }
      if (
        ((this.editorView = null),
        (this.isInitialized = !1),
        this.css && !document.querySelectorAll(`.${this.className}`).length)
      )
        try {
          typeof this.css.remove == "function"
            ? this.css.remove()
            : this.css.parentNode && this.css.parentNode.removeChild(this.css);
        } catch (t) {
          console.warn("Failed to remove CSS element:", t);
        }
      ((this.css = null), this.emit("unmount", { editor: this }));
    }
    get storage() {
      return this.extensionStorage;
    }
    get commands() {
      return this.commandManager.commands;
    }
    chain() {
      return this.commandManager
        ? this.commandManager.chain()
        : il.createFakeChain();
    }
    can() {
      return this.commandManager
        ? this.commandManager.can()
        : il.createFallbackCan();
    }
    injectCSS() {
      this.options.injectCSS &&
        typeof document < "u" &&
        (this.css = b3(G3, this.options.injectNonce));
    }
    setOptions(t = {}) {
      ((this.options = { ...this.options, ...t }),
        !(!this.editorView || !this.state || this.isDestroyed) &&
          (this.options.editorProps &&
            this.view.setProps({
              ...this.options.editorProps,
              attributes: this.getEditorViewAttributes(),
            }),
          this.view.updateState(this.state)));
    }
    setEditable(t, e = !0) {
      (this.setOptions({ editable: t }),
        e &&
          this.emit("update", {
            editor: this,
            transaction: this.state.tr,
            appendedTransactions: [],
          }));
    }
    get isEditable() {
      return this.options.editable && this.view && this.view.editable;
    }
    get view() {
      return this.editorView
        ? this.editorView
        : new Proxy(
            {
              state: this.editorState,
              updateState: (t) => {
                this.editorState = t;
              },
              dispatch: (t) => {
                this.dispatchTransaction(t);
              },
              composing: !1,
              dragging: null,
              editable: !0,
              isDestroyed: !1,
            },
            {
              get: (t, e) => {
                if (this.editorView) return this.editorView[e];
                if (e === "state") return this.editorState;
                if (e in t) return Reflect.get(t, e);
                throw new Error(
                  `[tiptap error]: The editor view is not available. Cannot access view['${e}']. The editor may not be mounted yet.`,
                );
              },
            },
          );
    }
    get state() {
      return (
        nE &&
          !this.hasWarnedStaleDecorationRead &&
          o3(this) &&
          ((this.hasWarnedStaleDecorationRead = !0),
          console.warn(
            "[tiptap warn]: `editor.state` was read while decoration `create()` was running. It returns the pre-transaction document. Use the `state` argument passed to `create()` instead. Helpers like `editor.isActive()` read `editor.state` too, so pass `state` to their standalone versions instead of calling them on the editor.",
          )),
        this.editorView && (this.editorState = this.view.state),
        this.editorState
      );
    }
    registerPlugin(t, e) {
      let n = Zb(e)
          ? e(t, [...this.state.plugins])
          : [...this.state.plugins, t],
        r = this.state.reconfigure({ plugins: n });
      return (this.view.updateState(r), r);
    }
    unregisterPlugin(t) {
      if (this.isDestroyed) return;
      let e = this.state.plugins,
        n = e;
      if (
        ([].concat(t).forEach((o) => {
          let a = typeof o == "string" ? `${o}$` : o.key;
          n = n.filter((i) => !i.key.startsWith(a));
        }),
        e.length === n.length)
      )
        return;
      let r = this.state.reconfigure({ plugins: n });
      return (this.view.updateState(r), r);
    }
    createExtensionManager() {
      var t, e;
      let n = [
        ...(this.options.enableCoreExtensions
          ? [
              F3,
              P3.configure({
                blockSeparator:
                  (t = this.options.coreExtensionOptions) === null ||
                  t === void 0 ||
                  (t = t.clipboardTextSerializer) === null ||
                  t === void 0
                    ? void 0
                    : t.blockSeparator,
              }),
              D3,
              U3,
              $3,
              W3.configure({
                value:
                  (e = this.options.coreExtensionOptions) === null ||
                  e === void 0 ||
                  (e = e.tabindex) === null ||
                  e === void 0
                    ? void 0
                    : e.value,
              }),
              B3,
              q3,
              _3,
              V3.configure({ direction: this.options.textDirection }),
            ].filter((r) =>
              typeof this.options.enableCoreExtensions == "object"
                ? this.options.enableCoreExtensions[r.name] !== !1
                : !0,
            )
          : []),
        ...this.options.extensions,
      ].filter((r) => ["extension", "node", "mark"].includes(r?.type));
      this.extensionManager = new jp(n, this);
    }
    createCommandManager() {
      this.commandManager = new il({ editor: this });
    }
    createSchema() {
      this.schema = this.extensionManager.schema;
    }
    createDoc() {
      let t;
      try {
        t = Yb(this.options.content, this.schema, this.options.parseOptions, {
          errorOnInvalidContent: this.options.enableContentCheck,
        });
      } catch (e) {
        if (
          !(e instanceof Error) ||
          ![
            "[tiptap error]: Invalid JSON content",
            "[tiptap error]: Invalid HTML content",
          ].includes(e.message)
        )
          throw e;
        let n = Yb(
          this.options.content,
          this.schema,
          this.options.parseOptions,
          { errorOnInvalidContent: !1 },
        );
        return (
          (this.editorState = wi.create({
            doc: n,
            schema: this.schema,
            selection: Qb(n, this.options.autofocus) || void 0,
          })),
          this.emit("contentError", {
            editor: this,
            error: e,
            disableCollaboration: () => {
              ("collaboration" in this.storage &&
                typeof this.storage.collaboration == "object" &&
                this.storage.collaboration &&
                (this.storage.collaboration.isDisabled = !0),
                (this.options.extensions = this.options.extensions.filter(
                  (r) => r.name !== "collaboration",
                )),
                this.createExtensionManager());
            },
          }),
          this.editorState.doc
        );
      }
      return t;
    }
    getEditorViewAttributes() {
      var t;
      let e =
        (t = this.options.editorProps) === null || t === void 0
          ? void 0
          : t.attributes;
      return Zb(e)
        ? (n) => ({ role: "textbox", ...e(n) })
        : { role: "textbox", ...e };
    }
    createView(t) {
      let { editorProps: e, enableExtensionDispatchTransaction: n } =
          this.options,
        r = e.dispatchTransaction || this.dispatchTransaction.bind(this),
        o = n ? this.extensionManager.dispatchTransaction(r) : r,
        a = e.transformPastedHTML,
        i = this.extensionManager.transformPastedHTML(a);
      this.editorView = new Mu(t, {
        ...e,
        attributes: this.getEditorViewAttributes(),
        dispatchTransaction: o,
        transformPastedHTML: i,
        state: this.editorState,
        markViews: this.extensionManager.markViews,
        nodeViews: this.extensionManager.nodeViews,
      });
      let s = this.state.reconfigure({
        plugins: this.extensionManager.plugins,
      });
      (this.view.updateState(s), this.prependClass(), this.injectCSS());
      let l = this.view.dom;
      l.editor = this;
    }
    createNodeViews() {
      this.view.isDestroyed ||
        this.view.setProps({
          markViews: this.extensionManager.markViews,
          nodeViews: this.extensionManager.nodeViews,
        });
    }
    prependClass() {
      this.view.dom.className = `${this.className} ${this.view.dom.className}`;
    }
    captureTransaction(t) {
      ((this.isCapturingTransaction = !0),
        t(),
        (this.isCapturingTransaction = !1));
      let e = this.capturedTransaction;
      return ((this.capturedTransaction = null), e);
    }
    dispatchTransaction(t) {
      if (this.view.isDestroyed) return;
      if (this.isCapturingTransaction) {
        if (!this.capturedTransaction) {
          this.capturedTransaction = t;
          return;
        }
        t.steps.forEach((u) => {
          var c;
          return (c = this.capturedTransaction) === null || c === void 0
            ? void 0
            : c.step(u);
        });
        return;
      }
      let { state: e, transactions: n } = this.state.applyTransaction(t),
        r = !this.state.selection.eq(e.selection),
        o = n.includes(t),
        a = this.state;
      if (
        (this.emit("beforeTransaction", {
          editor: this,
          transaction: t,
          nextState: e,
        }),
        !o)
      )
        return;
      (this.view.updateState(e),
        this.emit("transaction", {
          editor: this,
          transaction: t,
          appendedTransactions: n.slice(1),
        }),
        r && this.emit("selectionUpdate", { editor: this, transaction: t }));
      let i = n.findLast((u) => u.getMeta("focus") || u.getMeta("blur")),
        s = i?.getMeta("focus"),
        l = i?.getMeta("blur");
      (s &&
        this.emit("focus", { editor: this, event: s.event, transaction: i }),
        l &&
          this.emit("blur", { editor: this, event: l.event, transaction: i }),
        !(
          t.getMeta("preventUpdate") ||
          !n.some((u) => u.docChanged) ||
          a.doc.eq(e.doc)
        ) &&
          this.emit("update", {
            editor: this,
            transaction: t,
            appendedTransactions: n.slice(1),
          }));
    }
    getAttributes(t) {
      return sv(this.state, t);
    }
    isActive(t, e) {
      let n = typeof t == "string" ? t : null,
        r = typeof t == "string" ? e : t;
      return I_(this.state, n, r);
    }
    getJSON() {
      return this.state.doc.toJSON();
    }
    getHTML() {
      return av(this.state.doc.content, this.schema);
    }
    getText(t) {
      let {
        blockSeparator: e = `

`,
        textSerializers: n = {},
      } = t || {};
      return x_(this.state.doc, {
        blockSeparator: e,
        textSerializers: { ...jI(this.schema), ...n },
      });
    }
    get isEmpty() {
      return ul(this.state.doc);
    }
    destroy() {
      this.destroyed ||
        ((this.destroyed = !0),
        this.emit("destroy"),
        this.unmount(),
        this.removeAllListeners(),
        this.extensionManager.destroy(),
        (this.extensionManager = null),
        (this.schema = null),
        (this.commandManager = null),
        (this.extensionStorage = {}));
    }
    get isDestroyed() {
      var t, e;
      return (t =
        (e = this.editorView) === null || e === void 0
          ? void 0
          : e.isDestroyed) !== null && t !== void 0
        ? t
        : !0;
    }
    $node(t, e) {
      var n;
      return (
        ((n = this.$doc) === null || n === void 0
          ? void 0
          : n.querySelector(t, e)) || null
      );
    }
    $nodes(t, e) {
      var n;
      return (
        ((n = this.$doc) === null || n === void 0
          ? void 0
          : n.querySelectorAll(t, e)) || null
      );
    }
    $pos(t) {
      let e = this.state.doc.resolve(t),
        n =
          t > 0 && e.nodeAfter && !e.nodeAfter.isText && e.nodeAfter.isAtom
            ? e.nodeAfter
            : null;
      return new K3(e, this, !1, n);
    }
    get $doc() {
      return this.$pos(0);
    }
  };
function vr(t) {
  return new dl({
    find: t.find,
    handler: ({ state: e, range: n, match: r }) => {
      let o = Ue(t.getAttributes, void 0, r);
      if (o === !1 || o === null) return null;
      let { tr: a } = e,
        i = r[r.length - 1],
        s = r[0];
      if (i) {
        let l = s.search(/\S/),
          u = n.from + s.indexOf(i),
          c = u + i.length;
        if (
          Fu(n.from, n.to, e.doc)
            .filter((f) =>
              f.mark.type.excluded.find(
                (p) => p === t.type && p !== f.mark.type,
              ),
            )
            .filter((f) => f.to > u).length
        )
          return null;
        (c < n.to && a.delete(c, n.to), u > n.from && a.delete(n.from + l, u));
        let d = n.from + l + i.length;
        (a.addMark(n.from + l, d, t.type.create(o || {})),
          a.removeStoredMark(t.type));
      }
    },
    undoable: t.undoable,
  });
}
function pE(t) {
  return new dl({
    find: t.find,
    handler: ({ state: e, range: n, match: r }) => {
      let o = Ue(t.getAttributes, void 0, r) || {},
        { tr: a } = e,
        i = n.from,
        s = n.to,
        l = t.type.create(o);
      if (r[1]) {
        let u = i + r[0].lastIndexOf(r[1]);
        u > s ? (u = s) : (s = u + r[1].length);
        let c = r[0][r[0].length - 1];
        (a.insertText(c, i + r[0].length - 1), a.replaceWith(u, s, l));
      } else if (r[0]) {
        let u = t.type.isInline ? i : i - 1;
        a.insert(u, t.type.create(o)).delete(
          a.mapping.map(i),
          a.mapping.map(s),
        );
      }
      a.scrollIntoView();
    },
    undoable: t.undoable,
  });
}
function zu(t) {
  return new dl({
    find: t.find,
    handler: ({ state: e, range: n, match: r }) => {
      let o = e.doc.resolve(n.from),
        a = Ue(t.getAttributes, void 0, r) || {};
      if (!o.node(-1).canReplaceWith(o.index(-1), o.indexAfter(-1), t.type))
        return null;
      e.tr.delete(n.from, n.to).setBlockType(n.from, n.from, t.type, a);
    },
    undoable: t.undoable,
  });
}
function Ra(t) {
  return new dl({
    find: t.find,
    handler: ({ state: e, range: n, match: r, chain: o }) => {
      let a = Ue(t.getAttributes, void 0, r) || {},
        i = e.tr.delete(n.from, n.to),
        s = i.doc.resolve(n.from).blockRange(),
        l = s && Ks(s, t.type, a);
      if (!l) return null;
      if ((i.wrap(s, l), t.keepMarks && t.editor)) {
        let { selection: c, storedMarks: d } = e,
          { splittableMarks: f } = t.editor.extensionManager,
          p = d || (c.$to.parentOffset && c.$from.marks());
        if (p) {
          let h = p.filter((m) => f.includes(m.type.name));
          i.ensureMarks(h);
        }
      }
      if (t.keepAttributes) {
        let c =
          t.type.name === "bulletList" || t.type.name === "orderedList"
            ? "listItem"
            : "taskList";
        o().updateAttributes(c, a).run();
      }
      let u = i.doc.resolve(n.from - 1).nodeBefore;
      u &&
        u.type === t.type &&
        Br(i.doc, n.from - 1) &&
        (!t.joinPredicate || t.joinPredicate(r, u)) &&
        i.join(n.from - 1);
    },
    undoable: t.undoable,
  });
}
var ht = class hE extends dv {
    constructor(...e) {
      (super(...e), (this.type = "node"));
    }
    static create(e = {}) {
      let n = typeof e == "function" ? e() : e;
      return new hE(n);
    }
    configure(e) {
      return super.configure(e);
    }
    extend(e) {
      let n = typeof e == "function" ? e() : e;
      return super.extend(n);
    }
  },
  mE = class {
    constructor(t, e, n) {
      ((this.isDragging = !1),
        (this.component = t),
        (this.editor = e.editor),
        (this.options = { stopEvent: null, ignoreMutation: null, ...n }),
        (this.extension = e.extension),
        (this.node = e.node),
        (this.decorations = e.decorations),
        (this.innerDecorations = e.innerDecorations),
        (this.view = e.view),
        (this.HTMLAttributes = e.HTMLAttributes),
        (this.getPos = () => {
          try {
            return e.getPos();
          } catch {
            return;
          }
        }),
        this.mount());
    }
    mount() {}
    get dom() {
      return this.editor.view.dom;
    }
    get contentDOM() {
      return null;
    }
    onDragStart(t) {
      var e, n;
      let { view: r } = this.editor,
        o = t.target,
        a =
          o.nodeType === 3
            ? (e = o.parentElement) === null || e === void 0
              ? void 0
              : e.closest("[data-drag-handle]")
            : o.closest("[data-drag-handle]");
      if (
        !this.dom ||
        (!((n = this.contentDOM) === null || n === void 0) && n.contains(o)) ||
        !a
      )
        return;
      let i = 0,
        s = 0;
      if (this.dom !== a) {
        var l, u, c, d;
        let v = this.dom.getBoundingClientRect(),
          x = a.getBoundingClientRect(),
          S =
            (l = t.offsetX) !== null && l !== void 0
              ? l
              : (u = t.nativeEvent) === null || u === void 0
                ? void 0
                : u.offsetX,
          I =
            (c = t.offsetY) !== null && c !== void 0
              ? c
              : (d = t.nativeEvent) === null || d === void 0
                ? void 0
                : d.offsetY;
        ((i = x.x - v.x + S), (s = x.y - v.y + I));
      }
      let f = this.dom.cloneNode(!0);
      try {
        let v = this.dom.getBoundingClientRect();
        ((f.style.width = `${Math.round(v.width)}px`),
          (f.style.height = `${Math.round(v.height)}px`),
          (f.style.boxSizing = "border-box"),
          (f.style.pointerEvents = "none"));
      } catch {}
      let p = null;
      try {
        var h;
        ((p = document.createElement("div")),
          (p.style.position = "absolute"),
          (p.style.top = "-9999px"),
          (p.style.left = "-9999px"),
          (p.style.pointerEvents = "none"),
          p.appendChild(f),
          document.body.appendChild(p),
          (h = t.dataTransfer) === null ||
            h === void 0 ||
            h.setDragImage(f, i, s));
      } finally {
        p &&
          setTimeout(() => {
            try {
              p?.remove();
            } catch {}
          }, 0);
      }
      let m = this.getPos();
      if (typeof m != "number") return;
      let b = pe.create(r.state.doc, m),
        g = r.state.tr.setSelection(b);
      r.dispatch(g);
    }
    stopEvent(t) {
      var e;
      if (!this.dom) return !1;
      if (typeof this.options.stopEvent == "function")
        return this.options.stopEvent({ event: t });
      let n = t.target;
      if (!(
        this.dom.contains(n) &&
        !(!((e = this.contentDOM) === null || e === void 0) && e.contains(n))
      ))
        return !1;
      let r = t.type.startsWith("drag"),
        o = t.type === "dragover" || t.type === "dragenter",
        a = t.type === "drop";
      if (
        (["INPUT", "BUTTON", "SELECT", "TEXTAREA"].includes(n.tagName) ||
          n.isContentEditable) &&
        !a &&
        !r
      )
        return !0;
      let { isEditable: i } = this.editor,
        { isDragging: s } = this,
        l = !!this.node.type.spec.draggable,
        u = pe.isSelectable(this.node),
        c = t.type === "copy",
        d = t.type === "paste",
        f = t.type === "cut",
        p = t.type === "mousedown";
      if (
        (!l && u && r && t.target === this.dom && t.preventDefault(),
        l && r && !s && t.target === this.dom)
      )
        return (t.preventDefault(), !1);
      if (l && i && !s && p) {
        let h = n.closest("[data-drag-handle]");
        h &&
          (this.dom === h || this.dom.contains(h)) &&
          ((this.isDragging = !0),
          document.addEventListener(
            "dragend",
            () => {
              this.isDragging = !1;
            },
            { once: !0 },
          ),
          document.addEventListener(
            "drop",
            () => {
              this.isDragging = !1;
            },
            { once: !0 },
          ),
          document.addEventListener(
            "mouseup",
            () => {
              this.isDragging = !1;
            },
            { once: !0 },
          ));
      }
      return !(s || o || a || c || d || f || (p && u));
    }
    ignoreMutation(t) {
      return this.dom
        ? this.contentDOM
          ? typeof this.options.ignoreMutation == "function"
            ? this.options.ignoreMutation({ mutation: t })
            : this.node.isLeaf || this.node.isAtom
              ? !0
              : t.type === "selection" ||
                  (this.contentDOM.contains(t.target) &&
                    t.type === "childList" &&
                    (Di() || Bu()) &&
                    this.editor.isFocused &&
                    [
                      ...Array.from(t.addedNodes),
                      ...Array.from(t.removedNodes),
                    ].every((e) => e.isContentEditable))
                ? !1
                : this.contentDOM === t.target && t.type === "attributes"
                  ? !0
                  : !this.contentDOM.contains(t.target)
          : t.type !== "selection"
        : !0;
    }
    updateAttributes(t) {
      this.editor.commands.command(({ tr: e }) => {
        let n = this.getPos();
        return typeof n != "number"
          ? !1
          : (e.setNodeMarkup(n, void 0, { ...this.node.attrs, ...t }), !0);
      });
    }
    deleteNode() {
      let t = this.getPos();
      if (typeof t != "number") return;
      let e = t + this.node.nodeSize;
      this.editor.commands.deleteRange({ from: t, to: e });
    }
  };
function rr(t) {
  return new fv({
    find: t.find,
    handler: ({ state: e, range: n, match: r, pasteEvent: o }) => {
      let a = Ue(t.getAttributes, void 0, r, o);
      if (a === !1 || a === null) return null;
      let { tr: i } = e,
        s = r[r.length - 1],
        l = r[0],
        u = n.to;
      if (s) {
        let c = l.search(/\S/),
          d = n.from + l.indexOf(s),
          f = d + s.length;
        if (
          Fu(n.from, n.to, e.doc)
            .filter((p) =>
              p.mark.type.excluded.find(
                (h) => h === t.type && h !== p.mark.type,
              ),
            )
            .filter((p) => p.to > d).length
        )
          return null;
        (f < n.to && i.delete(f, n.to),
          d > n.from && i.delete(n.from + c, d),
          (u = n.from + c + s.length),
          i.addMark(n.from + c, u, t.type.create(a || {})),
          (r.index !== void 0 &&
            r.input !== void 0 &&
            r.index + r[0].length >= r.input.length) ||
            i.removeStoredMark(t.type));
      }
    },
  });
}
var we = se(vt(), 1);
var DE = se(ai(), 1),
  yv = se(hv(), 1);
var Mn = se(ze(), 1);
var { getOwnPropertyNames: oB, getOwnPropertySymbols: aB } = Object,
  { hasOwnProperty: iB } = Object.prototype;
function mv(t, e) {
  return function (r, o, a) {
    return t(r, o, a) && e(r, o, a);
  };
}
function Uu(t) {
  return function (n, r, o) {
    if (!n || !r || typeof n != "object" || typeof r != "object")
      return t(n, r, o);
    let { cache: a } = o,
      i = a.get(n),
      s = a.get(r);
    if (i && s) return i === r && s === n;
    (a.set(n, r), a.set(r, n));
    let l = t(n, r, o);
    return (a.delete(n), a.delete(r), l);
  };
}
function sB(t) {
  return t?.[Symbol.toStringTag];
}
function vE(t) {
  return oB(t).concat(aB(t));
}
var lB = Object.hasOwn || ((t, e) => iB.call(t, e));
function _i(t, e) {
  return t === e || (!t && !e && t !== t && e !== e);
}
var cB = "__v",
  uB = "__o",
  dB = "_owner",
  fB = 64,
  { getOwnPropertyDescriptor: gv, keys: Gp } = Object,
  { propertyIsEnumerable: Kp } = Object.prototype,
  pB = gv(Object.getPrototypeOf(Int8Array.prototype), Symbol.toStringTag).get;
function hB(t, e) {
  return (
    t.byteLength === e.byteLength && Xp(new Uint8Array(t), new Uint8Array(e))
  );
}
function mB(t, e, n) {
  let r = t.length;
  if (e.length !== r) return !1;
  for (; r-- > 0;) if (!n.equals(t[r], e[r], r, r, t, e, n)) return !1;
  return !0;
}
function gB(t, e) {
  return (
    t.byteLength === e.byteLength &&
    Xp(
      new Uint8Array(t.buffer, t.byteOffset, t.byteLength),
      new Uint8Array(e.buffer, e.byteOffset, e.byteLength),
    )
  );
}
function yB(t, e) {
  return _i(t.getTime(), e.getTime());
}
function bB(t, e, n) {
  if (t.name !== e.name || t.message !== e.message || t.stack !== e.stack)
    return !1;
  let r = t.cause,
    o = e.cause;
  if (r !== o && !n.equals(r, o, "cause", "cause", t, e, n)) return !1;
  let a = t.errors,
    i = e.errors;
  if (a !== i && !n.equals(a, i, "errors", "errors", t, e, n)) return !1;
  let s = Gp(t),
    l = Gp(e),
    u = s.length;
  if (!u && !l.length) return !0;
  let c = 0,
    d;
  for (; u-- > 0;)
    if (((d = s[u]), !(d === "cause" || d === "errors"))) {
      if (
        (d !== l[u] && !Kp.call(e, d)) ||
        !n.equals(t[d], e[d], d, d, t, e, n)
      )
        return !1;
      ++c;
    }
  let f = l.length - c;
  return (
    !f || f === (Kp.call(e, "cause") ? 1 : 0) + (Kp.call(e, "errors") ? 1 : 0)
  );
}
function vB(t, e) {
  return t === e;
}
function xB(t, e, n) {
  return (
    t.name === e.name &&
    t.message === e.message &&
    t.stack === e.stack &&
    pl(t, e, n)
  );
}
function xE(t, e, n) {
  let r = t.size;
  if (r !== e.size) return !1;
  if (!r) return !0;
  let o = new Array(r),
    a = t.entries(),
    i,
    s,
    l = 0;
  for (; (i = a.next()) && !i.done;) {
    let u = e.entries(),
      c = !1,
      d = 0;
    for (; (s = u.next()) && !s.done;) {
      if (o[d]) {
        d++;
        continue;
      }
      let f = i.value,
        p = s.value;
      if (
        n.equals(f[0], p[0], l, d, t, e, n) &&
        n.equals(f[1], p[1], f[0], p[0], t, e, n)
      ) {
        c = o[d] = !0;
        break;
      }
      d++;
    }
    if (!c) return !1;
    l++;
  }
  return !0;
}
var kB = _i;
function SB(t, e, n) {
  let r = Gp(t),
    o = Gp(e),
    a = r.length;
  if (o.length !== a) return !1;
  let i = a <= fB,
    s;
  for (; a-- > 0;)
    if (
      ((s = r[a]),
      !wE(t, e, s) &&
        ((s !== o[a] && !(i ? o.includes(s) : Kp.call(e, s))) ||
          !n.equals(t[s], e[s], s, s, t, e, n)))
    )
      return !1;
  return !0;
}
function pl(t, e, n) {
  let r = vE(t),
    o = r.length;
  if (vE(e).length !== o) return !1;
  let a, i, s;
  for (; o-- > 0;)
    if (
      ((a = r[o]),
      (!wE(t, e, a) && (!lB(e, a) || !n.equals(t[a], e[a], a, a, t, e, n))) ||
        ((i = gv(t, a)),
        (s = gv(e, a)),
        (i || s) &&
          (!i ||
            !s ||
            i.configurable !== s.configurable ||
            i.enumerable !== s.enumerable ||
            i.writable !== s.writable)))
    )
      return !1;
  return !0;
}
function wB(t, e) {
  return _i(t.valueOf(), e.valueOf());
}
function CB(t, e) {
  return t.source === e.source && t.flags === e.flags;
}
function kE(t, e, n) {
  let r = t.size;
  if (r !== e.size) return !1;
  if (!r) return !0;
  let o = new Array(r),
    a = t.values(),
    i,
    s;
  for (; (i = a.next()) && !i.done;) {
    let l = e.values(),
      u = !1,
      c = 0;
    for (; (s = l.next()) && !s.done;) {
      if (!o[c] && n.equals(i.value, s.value, i.value, s.value, t, e, n)) {
        u = o[c] = !0;
        break;
      }
      c++;
    }
    if (!u) return !1;
  }
  return !0;
}
function Xp(t, e) {
  let n = t.length;
  if (e.length !== n || t.byteOffset !== e.byteOffset) return !1;
  let r = pB.call(t);
  if (r === "Float64Array" || r === "Float32Array" || r === "Float16Array") {
    for (; n-- > 0;)
      if (t[n] !== e[n] && (t[n] === t[n] || e[n] === e[n])) return !1;
    return !0;
  }
  for (; n-- > 0;) if (t[n] !== e[n]) return !1;
  return !0;
}
function IB(t, e) {
  return t.href === e.href
    ? !0
    : t.protocol === e.protocol &&
        t.username === e.username &&
        t.password === e.password &&
        t.host === e.host &&
        t.pathname === e.pathname &&
        t.hash === e.hash &&
        EB(t.searchParams, e.searchParams);
}
function EB(t, e) {
  let n = t.toString(),
    r = e.toString();
  return n === r || SE(n) === SE(r);
}
function SE(t) {
  return t.split("&").sort().join("&");
}
function wE(t, e, n) {
  return (n === dB || n === uB || n === cB) && !!(t.$$typeof || e.$$typeof);
}
var LB = "[object ArrayBuffer]",
  TB = "[object Arguments]",
  AB = "[object Boolean]",
  MB = "[object DataView]",
  NB = "[object Date]",
  RB = "[object Error]",
  OB = "[object Map]",
  PB = "[object Number]",
  DB = "[object Object]",
  _B = "[object RegExp]",
  BB = "[object Set]",
  FB = "[object String]",
  zB = {
    "[object Int8Array]": !0,
    "[object Uint8Array]": !0,
    "[object Uint8ClampedArray]": !0,
    "[object Int16Array]": !0,
    "[object Uint16Array]": !0,
    "[object Int32Array]": !0,
    "[object Uint32Array]": !0,
    "[object Float16Array]": !0,
    "[object Float32Array]": !0,
    "[object Float64Array]": !0,
    "[object BigInt64Array]": !0,
    "[object BigUint64Array]": !0,
  },
  UB = "[object URL]",
  HB = Object.prototype.toString;
function $B({
  areArrayBuffersEqual: t,
  areArraysEqual: e,
  areDataViewsEqual: n,
  areDatesEqual: r,
  areErrorsEqual: o,
  areFunctionsEqual: a,
  areMapsEqual: i,
  areNumbersEqual: s,
  areObjectsEqual: l,
  arePrimitiveWrappersEqual: u,
  areRegExpsEqual: c,
  areSetsEqual: d,
  areTypedArraysEqual: f,
  areUrlsEqual: p,
  unknownTagComparators: h,
}) {
  return function (b, g, v) {
    if (b === g) return !0;
    if (b == null || g == null) return !1;
    let x = typeof b;
    if (x !== typeof g) return !1;
    if (x !== "object")
      return x === "number" ? s(b, g, v) : x === "function" ? a(b, g, v) : !1;
    let S = b.constructor;
    if (S !== g.constructor) return !1;
    if (S === Object) return l(b, g, v);
    if (Array.isArray(b)) return e(b, g, v);
    if (S === Date) return r(b, g, v);
    if (S === RegExp) return c(b, g, v);
    if (S === Map) return i(b, g, v);
    if (S === Set) return d(b, g, v);
    if (S == null) return l(b, g, v);
    let I = HB.call(b);
    if (I === NB) return r(b, g, v);
    if (I === _B) return c(b, g, v);
    if (I === OB) return i(b, g, v);
    if (I === BB) return d(b, g, v);
    if (I === DB)
      return (
        typeof b.then != "function" && typeof g.then != "function" && l(b, g, v)
      );
    if (I === UB) return p(b, g, v);
    if (I === RB) return o(b, g, v);
    if (I === TB) return l(b, g, v);
    if (zB[I]) return f(b, g, v);
    if (I === LB) return t(b, g, v);
    if (I === MB) return n(b, g, v);
    if (I === AB || I === PB || I === FB) return u(b, g, v);
    if (h) {
      let M = h[I];
      if (!M) {
        let A = sB(b);
        A && (M = h[A]);
      }
      if (M) return M(b, g, v);
    }
    return !1;
  };
}
function qB({ circular: t, createCustomConfig: e, strict: n }) {
  let r = {
    areArrayBuffersEqual: hB,
    areArraysEqual: n ? pl : mB,
    areDataViewsEqual: gB,
    areDatesEqual: yB,
    areErrorsEqual: n ? xB : bB,
    areFunctionsEqual: vB,
    areMapsEqual: n ? mv(xE, pl) : xE,
    areNumbersEqual: kB,
    areObjectsEqual: n ? pl : SB,
    arePrimitiveWrappersEqual: wB,
    areRegExpsEqual: CB,
    areSetsEqual: n ? mv(kE, pl) : kE,
    areTypedArraysEqual: n ? mv(Xp, pl) : Xp,
    areUrlsEqual: IB,
    unknownTagComparators: void 0,
  };
  if ((e && (r = Object.assign({}, r, e(r))), t)) {
    let o = Uu(r.areArraysEqual),
      a = Uu(r.areErrorsEqual),
      i = Uu(r.areMapsEqual),
      s = Uu(r.areObjectsEqual),
      l = Uu(r.areSetsEqual);
    r = Object.assign({}, r, {
      areArraysEqual: o,
      areErrorsEqual: a,
      areMapsEqual: i,
      areObjectsEqual: s,
      areSetsEqual: l,
    });
  }
  return r;
}
function WB(t) {
  return function (e, n, r, o, a, i, s) {
    return t(e, n, s);
  };
}
function VB({
  circular: t,
  comparator: e,
  createState: n,
  equals: r,
  strict: o,
}) {
  if (n)
    return function (s, l) {
      let { cache: u = t ? new WeakMap() : void 0, meta: c } = n();
      return e(s, l, { cache: u, equals: r, meta: c, strict: o });
    };
  if (t)
    return function (s, l) {
      return e(s, l, {
        cache: new WeakMap(),
        equals: r,
        meta: void 0,
        strict: o,
      });
    };
  let a = { cache: void 0, equals: r, meta: void 0, strict: o };
  return function (s, l) {
    return e(s, l, a);
  };
}
var Dq = Oa(),
  _q = Oa({ strict: !0 }),
  CE = Oa({ circular: !0 }),
  Bq = Oa({ circular: !0, strict: !0 }),
  Fq = Oa({ createInternalComparator: () => _i }),
  zq = Oa({ strict: !0, createInternalComparator: () => _i }),
  Uq = Oa({ circular: !0, createInternalComparator: () => _i }),
  Hq = Oa({ circular: !0, createInternalComparator: () => _i, strict: !0 });
function Oa(t = {}) {
  let {
      circular: e = !1,
      createInternalComparator: n,
      createState: r,
      strict: o = !1,
    } = t,
    a = qB(t),
    i = $B(a),
    s = n ? n(i) : WB(i);
  return VB({
    circular: e,
    comparator: i,
    createState: r,
    equals: s,
    strict: o,
  });
}
var _E = se(TE(), 1);
function eF(t, e) {
  var n, r;
  if (
    t.isDestroyed ||
    e.defaultPrevented ||
    !e.cancelable ||
    !t.isEditable ||
    (e.inputType !== "insertParagraph" && e.inputType !== "insertLineBreak") ||
    (!Di() && !Bu())
  )
    return;
  let o = t.view,
    a = o.root,
    i =
      (n =
        (r = a.getSelection) === null || r === void 0 ? void 0 : r.call(a)) !==
        null && n !== void 0
        ? n
        : o.dom.ownerDocument.getSelection(),
    s = i?.anchorNode,
    l = s?.nodeType === 1 ? s : s?.parentElement,
    u = l?.closest("[data-node-view-content-react]");
  if (!u || !o.dom.contains(u)) return;
  let c = o.input.lastKeyCode;
  (c === 13 && (o.input.lastKeyCode = null),
    o.domObserver.forceFlush(),
    o.domObserver.flush());
  let d = new KeyboardEvent("keydown", {
    key: "Enter",
    code: "Enter",
    keyCode: 13,
    shiftKey: e.inputType === "insertLineBreak",
    bubbles: !0,
    cancelable: !0,
  });
  o.someProp("handleKeyDown", (f) => f(o, d))
    ? (e.preventDefault(),
      (o.input.lastIOSEnter = 0),
      clearTimeout(o.input.lastIOSEnterFallbackTimeout))
    : c === 13 && (o.input.lastKeyCode = c);
}
var AE = new We("reactMobileEnter"),
  tF =
    (...t) =>
    (e) => {
      t.forEach((n) => {
        typeof n == "function" ? n(e) : n && (n.current = e);
      });
    },
  nF = ({ contentComponent: t }) => {
    let e = (0, yv.useSyncExternalStore)(
      t.subscribe,
      t.getSnapshot,
      t.getServerSnapshot,
    );
    return (0, Mn.jsx)(Mn.Fragment, { children: Object.values(e) });
  };
function rF() {
  let t = new Set(),
    e = {},
    n = !1,
    r = () => {
      n ||
        !t.size ||
        ((n = !0),
        queueMicrotask(() => {
          ((n = !1), t.forEach((o) => o()));
        }));
    };
  return {
    subscribe(o) {
      return (
        t.add(o),
        () => {
          t.delete(o);
        }
      );
    },
    getSnapshot() {
      return e;
    },
    getServerSnapshot() {
      return e;
    },
    setRenderer(o, a) {
      ((e = {
        ...e,
        [o]: DE.default.createPortal(a.reactElement, a.element, o),
      }),
        r());
    },
    removeRenderer(o) {
      let a = { ...e };
      (delete a[o], (e = a), r());
    },
  };
}
var oF = class extends we.default.Component {
    constructor(t) {
      (super(t), (this.editorContentRef = we.default.createRef()));
    }
    componentDidMount() {
      this.init();
    }
    componentDidUpdate() {
      this.init();
    }
    init() {
      var t;
      let e = this.props.editor;
      if (
        e &&
        !e.isDestroyed &&
        !((t = e.view.dom) === null || t === void 0) &&
        t.parentNode
      ) {
        if (e.contentComponent) return;
        let n = this.editorContentRef.current;
        (n.append(...e.view.dom.parentNode.childNodes),
          e.view.updateRoot(),
          e.setOptions({ element: n }),
          (e.contentComponent = rF()),
          e.createNodeViews(),
          e.registerPlugin(
            new Ae({
              key: AE,
              props: { handleDOMEvents: { beforeinput: (r, o) => eF(e, o) } },
            }),
          ),
          (e.isEditorContentInitialized = !0),
          this.forceUpdate());
      }
    }
    componentWillUnmount() {
      let t = this.props.editor;
      if (t) {
        ((t.isEditorContentInitialized = !1),
          t.isDestroyed ||
            (t.unregisterPlugin(AE), t.view.setProps({ nodeViews: {} })),
          (t.contentComponent = null));
        try {
          var e;
          if (!(!((e = t.view.dom) === null || e === void 0) && e.parentNode))
            return;
          let n = document.createElement("div");
          (n.append(...t.view.dom.parentNode.childNodes),
            t.setOptions({ element: n }));
        } catch {}
      }
    }
    render() {
      let { editor: t, innerRef: e, ...n } = this.props;
      return (0, Mn.jsxs)(Mn.Fragment, {
        children: [
          (0, Mn.jsx)("div", { ref: tF(e, this.editorContentRef), ...n }),
          t?.contentComponent &&
            (0, Mn.jsx)(nF, { contentComponent: t.contentComponent }),
        ],
      });
    }
  },
  aF = (0, we.forwardRef)((t, e) => {
    let n = we.default.useMemo(
      () => Math.floor(Math.random() * 4294967295).toString(),
      [t.editor],
    );
    return we.default.createElement(oF, { key: n, innerRef: e, ...t });
  }),
  bv = we.default.memo(aF),
  iF = typeof window < "u" ? we.useLayoutEffect : we.useEffect,
  sF = class {
    constructor(t) {
      ((this.transactionNumber = 0),
        (this.lastTransactionNumber = 0),
        (this.subscribers = new Set()),
        (this.editor = t),
        (this.lastSnapshot = { editor: t, transactionNumber: 0 }),
        (this.getSnapshot = this.getSnapshot.bind(this)),
        (this.getServerSnapshot = this.getServerSnapshot.bind(this)),
        (this.watch = this.watch.bind(this)),
        (this.subscribe = this.subscribe.bind(this)));
    }
    getSnapshot() {
      return this.transactionNumber === this.lastTransactionNumber
        ? this.lastSnapshot
        : ((this.lastTransactionNumber = this.transactionNumber),
          (this.lastSnapshot = {
            editor: this.editor,
            transactionNumber: this.transactionNumber,
          }),
          this.lastSnapshot);
    }
    getServerSnapshot() {
      return { editor: null, transactionNumber: 0 };
    }
    subscribe(t) {
      return (
        this.subscribers.add(t),
        () => {
          this.subscribers.delete(t);
        }
      );
    }
    watch(t) {
      if (((this.editor = t), this.editor)) {
        let e,
          n = (o) => {
            (o?.transaction !== void 0 && o.transaction === e) ||
              ((e = o?.transaction),
              (this.transactionNumber += 1),
              this.subscribers.forEach((a) => a()));
          },
          r = this.editor;
        return (
          r.on("transaction", n),
          r.on("update", n),
          () => {
            (r.off("transaction", n), r.off("update", n));
          }
        );
      }
    }
  };
function lF(t) {
  var e;
  let [n] = (0, we.useState)(() => new sF(t.editor)),
    r = (0, _E.useSyncExternalStoreWithSelector)(
      n.subscribe,
      n.getSnapshot,
      n.getServerSnapshot,
      t.selector,
      (e = t.equalityFn) !== null && e !== void 0 ? e : CE,
    );
  return (
    iF(() => n.watch(t.editor), [t.editor, n]),
    (0, we.useDebugValue)(r),
    r
  );
}
var ME = !1,
  BE = typeof window > "u",
  cF = BE || !!(typeof window < "u" && window.next),
  uF = class FE {
    constructor(e) {
      ((this.editor = null),
        (this.subscriptions = new Set()),
        (this.isComponentMounted = !1),
        (this.previousDeps = null),
        (this.instanceId = ""),
        (this.options = e),
        (this.subscriptions = new Set()),
        this.setEditor(this.getInitialEditor()),
        this.scheduleDestroy(),
        (this.getEditor = this.getEditor.bind(this)),
        (this.getServerSnapshot = this.getServerSnapshot.bind(this)),
        (this.subscribe = this.subscribe.bind(this)),
        (this.refreshEditorInstance = this.refreshEditorInstance.bind(this)),
        (this.scheduleDestroy = this.scheduleDestroy.bind(this)),
        (this.onRender = this.onRender.bind(this)),
        (this.createEditor = this.createEditor.bind(this)));
    }
    setEditor(e) {
      ((this.editor = e),
        (this.instanceId = Math.random().toString(36).slice(2, 9)),
        this.subscriptions.forEach((n) => n()));
    }
    getInitialEditor() {
      let e = this.options.current.immediatelyRender,
        n = e ?? !0;
      return (
        BE
          ? (n &&
              ME &&
              console.warn(
                "SSR detected. `immediatelyRender` has been set to false to avoid hydration mismatches",
              ),
            (n = !1))
          : cF &&
            e === void 0 &&
            ((n = !1),
            ME &&
              console.warn(
                "Next.js detected. `immediatelyRender` defaults to false to avoid hydration mismatches. Pass `immediatelyRender: true` explicitly if you are rendering the editor only on the client.",
              )),
        n ? this.createEditor() : null
      );
    }
    createEditor() {
      let e = {
        ...this.options.current,
        onBeforeCreate: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onBeforeCreate) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onBlur: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onBlur) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onCreate: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onCreate) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onDestroy: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onDestroy) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onFocus: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onFocus) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onSelectionUpdate: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onSelectionUpdate) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onTransaction: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onTransaction) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onUpdate: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onUpdate) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onContentError: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onContentError) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onDrop: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onDrop) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onPaste: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onPaste) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onDelete: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onDelete) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onMount: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onMount) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
        onUnmount: (...n) => {
          var r, o;
          return (r = (o = this.options.current).onUnmount) === null ||
            r === void 0
            ? void 0
            : r.call(o, ...n);
        },
      };
      return new fE(e);
    }
    getEditor() {
      return this.editor;
    }
    getServerSnapshot() {
      return null;
    }
    subscribe(e) {
      return (
        this.subscriptions.add(e),
        () => {
          this.subscriptions.delete(e);
        }
      );
    }
    static compareOptions(e, n) {
      return Object.keys(e).every((r) =>
        [
          "onCreate",
          "onBeforeCreate",
          "onDestroy",
          "onUpdate",
          "onTransaction",
          "onFocus",
          "onBlur",
          "onSelectionUpdate",
          "onContentError",
          "onDrop",
          "onPaste",
        ].includes(r)
          ? !0
          : r === "extensions" && e.extensions && n.extensions
            ? e.extensions.length !== n.extensions.length
              ? !1
              : e.extensions.every((o, a) => {
                  var i;
                  return (
                    o ===
                    ((i = n.extensions) === null || i === void 0
                      ? void 0
                      : i[a])
                  );
                })
            : e[r] === n[r],
      );
    }
    onRender(e) {
      return () => (
        (this.isComponentMounted = !0),
        clearTimeout(this.scheduledDestructionTimeout),
        this.editor && !this.editor.isDestroyed && e.length === 0
          ? FE.compareOptions(this.options.current, this.editor.options) ||
            this.editor.setOptions({
              ...this.options.current,
              editable: this.editor.isEditable,
            })
          : this.refreshEditorInstance(e),
        () => {
          ((this.isComponentMounted = !1), this.scheduleDestroy());
        }
      );
    }
    refreshEditorInstance(e) {
      if (this.editor && !this.editor.isDestroyed) {
        if (this.previousDeps === null) {
          this.previousDeps = e;
          return;
        }
        if (
          this.previousDeps.length === e.length &&
          this.previousDeps.every((n, r) => n === e[r])
        )
          return;
      }
      (this.editor && !this.editor.isDestroyed && this.editor.destroy(),
        this.setEditor(this.createEditor()),
        (this.previousDeps = e));
    }
    scheduleDestroy() {
      let e = this.instanceId,
        n = this.editor;
      this.scheduledDestructionTimeout = setTimeout(() => {
        if (this.isComponentMounted && this.instanceId === e) {
          n && n.setOptions(this.options.current);
          return;
        }
        n &&
          !n.isDestroyed &&
          (n.destroy(), this.instanceId === e && this.setEditor(null));
      }, 1);
    }
  };
function zE(t = {}, e = []) {
  let n = (0, we.useRef)(t);
  n.current = t;
  let [r] = (0, we.useState)(() => new uF(n)),
    o = (0, yv.useSyncExternalStore)(
      r.subscribe,
      r.getEditor,
      r.getServerSnapshot,
    );
  return (
    (0, we.useDebugValue)(o),
    (0, we.useEffect)(r.onRender(e)),
    lF({
      editor: o,
      selector: ({ transactionNumber: a }) =>
        t.shouldRerenderOnTransaction === !1 ||
        t.shouldRerenderOnTransaction === void 0
          ? null
          : t.immediatelyRender && a === 0
            ? 0
            : a + 1,
    }),
    o
  );
}
var UE = (0, we.createContext)({ editor: null }),
  Jq = UE.Consumer;
var HE = (0, we.createContext)({
  onDragStart: () => {},
  nodeViewContentChildren: void 0,
  nodeViewContentRef: () => {},
});
var dF = () => (0, we.useContext)(HE);
var $E = we.default.forwardRef((t, e) => {
  let { onDragStart: n } = dF(),
    r = t.as || "div";
  return (0, Mn.jsx)(r, {
    ...t,
    ref: e,
    "data-node-view-wrapper": "",
    onDragStart: n,
    style: { whiteSpace: "normal", ...t.style },
  });
});
function NE(t) {
  return !!(
    typeof t == "function" &&
    t.prototype &&
    t.prototype.isReactComponent
  );
}
function RE(t) {
  return !!(
    typeof t == "object" &&
    t.$$typeof &&
    (t.$$typeof.toString() === "Symbol(react.forward_ref)" ||
      t.$$typeof.description === "react.forward_ref")
  );
}
function fF(t) {
  return !!(
    typeof t == "object" &&
    t.$$typeof &&
    (t.$$typeof.toString() === "Symbol(react.memo)" ||
      t.$$typeof.description === "react.memo")
  );
}
function pF(t) {
  if (NE(t) || RE(t)) return !0;
  if (fF(t)) {
    let e = t.type;
    if (e) return NE(e) || RE(e);
  }
  return !1;
}
function hF() {
  try {
    if (we.version) return parseInt(we.version.split(".")[0], 10) >= 19;
  } catch {}
  return !1;
}
var mF = class {
    constructor(
      t,
      { editor: e, props: n = {}, as: r = "div", className: o = "" },
    ) {
      ((this.ref = null),
        (this.destroyed = !1),
        (this.id = Math.floor(Math.random() * 4294967295).toString()),
        (this.component = t),
        (this.editor = e),
        (this.props = n),
        (this.element = document.createElement(r)),
        this.element.classList.add("react-renderer"),
        o && this.element.classList.add(...o.split(" ")),
        this.editor.isEditorContentInitialized
          ? this.render()
          : queueMicrotask(() => {
              this.destroyed || this.render();
            }));
    }
    render() {
      var t;
      if (this.destroyed) return;
      let e = this.component,
        n = this.props,
        r = this.editor,
        o = hF(),
        a = pF(e),
        i = { ...n };
      (i.ref && !(o || a) && delete i.ref,
        !i.ref &&
          (o || a) &&
          (i.ref = (s) => {
            this.ref = s;
          }),
        (this.reactElement = (0, Mn.jsx)(e, { ...i })),
        r == null ||
          (t = r.contentComponent) === null ||
          t === void 0 ||
          t.setRenderer(this.id, this));
    }
    updateProps(t = {}) {
      if (this.destroyed) return;
      let e = !1,
        n = Object.keys(t);
      for (let r = 0; r < n.length; r += 1) {
        let o = n[r];
        if (t[o] !== this.props[o]) {
          e = !0;
          break;
        }
      }
      e && ((this.props = { ...this.props, ...t }), this.render());
    }
    destroy() {
      var t;
      this.destroyed = !0;
      let e = this.editor;
      e == null ||
        (t = e.contentComponent) === null ||
        t === void 0 ||
        t.removeRenderer(this.id);
      try {
        this.element &&
          this.element.parentNode &&
          this.element.parentNode.removeChild(this.element);
      } catch {}
    }
    updateAttributes(t) {
      Object.keys(t).forEach((e) => {
        this.element.setAttribute(e, t[e]);
      });
    }
  },
  Qq = we.default.createContext({ markViewContentRef: () => {} });
function gF(t) {
  var e;
  let n = t.getRootNode(),
    r =
      typeof n.getSelection == "function"
        ? n.getSelection()
        : (e = t.ownerDocument) === null ||
            e === void 0 ||
            (e = e.defaultView) === null ||
            e === void 0
          ? void 0
          : e.getSelection();
  if (!r || r.rangeCount === 0) return null;
  let { anchorNode: o, anchorOffset: a, focusNode: i, focusOffset: s } = r;
  return !o || !i || !t.contains(o) || !t.contains(i)
    ? null
    : () => {
        try {
          r.setBaseAndExtent(o, a, i, s);
        } catch {}
      };
}
function yF(t, e, n) {
  return t.node(n) === e.node(n) && t.before(n) === e.before(n);
}
function qE(t) {
  if (!$p(t)) return [];
  let { $from: e, $to: n } = t,
    r = [],
    o = Math.min(e.depth, n.depth);
  for (let a = 1; a <= o && yF(e, n, a); a += 1) r.push(e.before(a));
  return r;
}
var bF = class {
    constructor(t) {
      ((this.views = new WeakMap()),
        (this.viewCount = 0),
        (this.insideViews = new Set()),
        (this.syncQueued = !1),
        (this.scheduleSync = () => {
          this.syncQueued ||
            ((this.syncQueued = !0),
            queueMicrotask(() => {
              ((this.syncQueued = !1), this.sync());
            }));
        }),
        (this.handleTransaction = () => this.scheduleSync()),
        (this.editor = t));
    }
    register(t) {
      (this.viewCount === 0 &&
        this.editor.on("transaction", this.handleTransaction),
        this.views.set(t.dom, t),
        (this.viewCount += 1),
        this.scheduleSync());
    }
    unregister(t) {
      (this.views.delete(t.dom),
        (this.viewCount -= 1),
        this.insideViews.delete(t),
        this.viewCount === 0 &&
          this.editor.off("transaction", this.handleTransaction));
    }
    sync() {
      if (this.viewCount === 0 || this.editor.isDestroyed) return;
      let t = this.findInsideViews();
      (this.updateViews(this.insideViews, t, !1),
        this.updateViews(t, this.insideViews, !0),
        (this.insideViews = t));
    }
    updateViews(t, e, n) {
      for (let r of t) e.has(r) || r.setSelectionInside(n);
    }
    findInsideViews() {
      let t = new Set();
      for (let e of qE(this.editor.state.selection)) {
        let n = this.editor.view.nodeDOM(e),
          r = n ? this.views.get(n) : void 0;
        r && t.add(r);
      }
      return t;
    }
  },
  OE = new WeakMap();
function PE(t) {
  let e = OE.get(t);
  return (e || ((e = new bF(t)), OE.set(t, e)), e);
}
var vF = class extends mE {
  constructor(t, e, n) {
    if (
      (super(t, e, n),
      (this.nodeSelected = !1),
      (this.handlePositionUpdate = () => {
        let r = this.getPos();
        typeof r != "number" ||
          r === this.currentPos ||
          ((this.currentPos = r),
          this.renderer.updateProps({ getPos: () => this.getPos() }),
          typeof this.options.attrs == "function" &&
            this.updateElementAttributes());
      }),
      (this.cachedExtensionWithSyncedStorage = null),
      !this.node.isLeaf)
    ) {
      (this.options.contentDOMElementTag
        ? (this.contentDOMElement = document.createElement(
            this.options.contentDOMElementTag,
          ))
        : (this.contentDOMElement = document.createElement(
            this.node.isInline ? "span" : "div",
          )),
        (this.contentDOMElement.dataset.nodeViewContentReact = ""),
        (this.contentDOMElement.dataset.nodeViewWrapper = ""),
        (this.contentDOMElement.style.whiteSpace = "inherit"));
      let r = this.dom.querySelector("[data-node-view-content]");
      r
        ? r.appendChild(this.contentDOMElement)
        : this.dom.appendChild(this.contentDOMElement);
    }
    this.options.trackNodeViewPosition &&
      this.editor.on("update", this.handlePositionUpdate);
  }
  get extensionWithSyncedStorage() {
    if (!this.cachedExtensionWithSyncedStorage) {
      let t = this.editor,
        e = this.extension;
      this.cachedExtensionWithSyncedStorage = new Proxy(e, {
        get(n, r, o) {
          if (r === "storage") {
            var a;
            return (a = t.storage[e.name]) !== null && a !== void 0 ? a : {};
          }
          return Reflect.get(n, r, o);
        },
      });
    }
    return this.cachedExtensionWithSyncedStorage;
  }
  mount() {
    let t = {
      editor: this.editor,
      node: this.node,
      decorations: this.decorations,
      innerDecorations: this.innerDecorations,
      view: this.view,
      selected: !1,
      selectionInside: !1,
      extension: this.extensionWithSyncedStorage,
      HTMLAttributes: this.HTMLAttributes,
      getPos: () => this.getPos(),
      updateAttributes: (l = {}) => this.updateAttributes(l),
      deleteNode: () => this.deleteNode(),
      ref: (0, we.createRef)(),
    };
    if (!this.component.displayName) {
      let l = (u) => u.charAt(0).toUpperCase() + u.substring(1);
      this.component.displayName = l(this.extension.name);
    }
    let r = {
        onDragStart: this.onDragStart.bind(this),
        nodeViewContentRef: (l) => {
          if (
            l &&
            this.contentDOMElement &&
            l.firstChild !== this.contentDOMElement
          ) {
            l.hasAttribute("data-node-view-wrapper") &&
              l.removeAttribute("data-node-view-wrapper");
            let u = gF(this.contentDOMElement);
            (l.appendChild(this.contentDOMElement), u?.());
          }
        },
      },
      o = this.component,
      a = (0, we.memo)((l) =>
        (0, Mn.jsx)(HE.Provider, {
          value: r,
          children: (0, we.createElement)(o, l),
        }),
      );
    a.displayName = "ReactNodeView";
    let i = this.node.isInline ? "span" : "div";
    this.options.as && (i = this.options.as);
    let { className: s = "" } = this.options;
    ((this.renderer = new mF(a, {
      editor: this.editor,
      props: t,
      as: i,
      className: `node-${this.node.type.name} ${s}`.trim(),
    })),
      PE(this.editor).register(this),
      this.updateElementAttributes(),
      (this.currentPos = this.getPos()));
  }
  get dom() {
    var t;
    if (
      this.renderer.element.firstElementChild &&
      !(
        !(
          (t = this.renderer.element.firstElementChild) === null || t === void 0
        ) && t.hasAttribute("data-node-view-wrapper")
      )
    )
      throw Error(
        "Please use the NodeViewWrapper component for your node view.",
      );
    return this.renderer.element;
  }
  get contentDOM() {
    return this.node.isLeaf ? null : this.contentDOMElement;
  }
  update(t, e, n) {
    let r = (i) => {
      (this.renderer.updateProps(i),
        typeof this.options.attrs == "function" &&
          this.updateElementAttributes());
    };
    if (t.type !== this.node.type) return !1;
    if (typeof this.options.update == "function") {
      let i = this.node,
        s = this.decorations,
        l = this.innerDecorations;
      return (
        (this.node = t),
        (this.decorations = e),
        (this.innerDecorations = n),
        (this.currentPos = this.getPos()),
        this.options.update({
          oldNode: i,
          oldDecorations: s,
          newNode: t,
          newDecorations: e,
          oldInnerDecorations: l,
          innerDecorations: n,
          updateProps: () =>
            r({
              node: t,
              decorations: e,
              innerDecorations: n,
              extension: this.extensionWithSyncedStorage,
            }),
        })
      );
    }
    if (t === this.node)
      return (
        (this.node = t),
        (this.decorations = e),
        (this.innerDecorations = n),
        !0
      );
    let o = this.getPos();
    ((this.node = t),
      (this.decorations = e),
      (this.innerDecorations = n),
      (this.currentPos = o));
    let a = {
      node: t,
      decorations: e,
      innerDecorations: n,
      extension: this.extensionWithSyncedStorage,
    };
    return (
      this.options.trackNodeViewPosition && (a.getPos = () => this.getPos()),
      r(a),
      !0
    );
  }
  selectNode() {
    ((this.nodeSelected = !0), this.updateSelectedState(!0));
  }
  deselectNode() {
    ((this.nodeSelected = !1),
      this.updateSelectedState(
        this.options.selectedOnTextSelection === !0 &&
          this.isTextSelectionInside(),
      ));
  }
  setSelectionInside(t) {
    let e =
      this.nodeSelected || (this.options.selectedOnTextSelection === !0 && t);
    (this.renderer.updateProps({ selectionInside: t, selected: e }),
      this.renderer.element.classList.toggle("ProseMirror-selectednode", e));
  }
  updateSelectedState(t) {
    (this.renderer.updateProps({ selected: t }),
      this.renderer.element.classList.toggle("ProseMirror-selectednode", t));
  }
  isTextSelectionInside() {
    let t = this.getPos();
    return typeof t == "number" && qE(this.editor.state.selection).includes(t);
  }
  destroy() {
    (this.renderer.destroy(),
      PE(this.editor).unregister(this),
      this.options.trackNodeViewPosition &&
        this.editor.off("update", this.handlePositionUpdate),
      (this.contentDOMElement = null));
  }
  updateElementAttributes() {
    if (this.options.attrs) {
      let t = {};
      if (typeof this.options.attrs == "function") {
        let e = this.editor.extensionManager.attributes,
          n = Na(this.node, e);
        t = this.options.attrs({ node: this.node, HTMLAttributes: n });
      } else t = this.options.attrs;
      this.renderer.updateAttributes(t);
    }
  }
};
function WE(t, e) {
  return (n) =>
    n.editor.contentComponent
      ? new vF(t, n, e)
      : {
          dom: document.createElement("span"),
          contentDOM: null,
          update: () => !1,
          destroy: () => {},
          selectNode: () => {},
          deselectNode: () => {},
          stopEvent: () => !1,
          ignoreMutation: () => !0,
        };
}
var Yq = Symbol("tiptapReactWidgetCache");
var vv = (0, we.createContext)({
  get editor() {
    throw new Error("useTiptap must be used within a <Tiptap> provider");
  },
});
vv.displayName = "TiptapContext";
var xF = () => (0, we.useContext)(vv);
function VE({ children: t, ...e }) {
  let n = "editor" in e ? e.editor : e.instance;
  if (!n)
    throw new Error(
      "Tiptap: An editor instance is required. Pass a non-null `editor` prop.",
    );
  let r = (0, we.useMemo)(() => ({ editor: n }), [n]),
    o = (0, we.useMemo)(() => ({ editor: n }), [n]);
  return (0, Mn.jsx)(UE.Provider, {
    value: o,
    children: (0, Mn.jsx)(vv.Provider, { value: r, children: t }),
  });
}
VE.displayName = "Tiptap";
function jE({ ...t }) {
  let { editor: e } = xF();
  return (0, Mn.jsx)(bv, { editor: e, ...t });
}
jE.displayName = "Tiptap.Content";
var Zq = Object.assign(VE, { Content: jE });
var KE = new WeakSet(),
  GE = new WeakSet();
function Bi(t) {
  let e = t;
  return (KE.add(e), e);
}
function xv(t) {
  return Array.isArray(t) && KE.has(t);
}
function XE(t) {
  return t.flatMap((e) =>
    e == null ? [] : Array.isArray(e) && GE.has(e) && !xv(e) ? XE(e) : [e],
  );
}
function kF(t, e) {
  if (t === "slot") return 0;
  if (t instanceof Function) {
    let o = t(e);
    return Array.isArray(o) && !xv(o) && !GE.has(o) ? Bi(o) : o;
  }
  let { children: n, ...r } = e ?? {};
  if (t === "svg")
    throw new Error(
      "SVG elements are not supported in the JSX syntax, use the array syntax instead",
    );
  if (Array.isArray(n)) {
    if (xv(n)) return Bi([t, r, n]);
    if (n.length === 0) return Bi([t, r]);
    let o = XE(n);
    return o.length === 0 ? Bi([t, r]) : Bi([t, r, ...o]);
  }
  return n != null ? Bi([t, r, n]) : Bi([t, r]);
}
var hl = (t, e) => kF(t, e);
var SF = (t, e) => {
    var n;
    let { state: r } = t,
      { selection: o } = r;
    if (!o.empty) return !1;
    let { $from: a } = o;
    if (a.parentOffset !== 0) return !1;
    let i = a.depth - 1;
    if (i < 0) return !1;
    let s = a.node(i),
      l = a.index(i);
    if (l === 0) return !1;
    if (s.type === e) return t.commands.lift(e.name);
    let u = s.child(l - 1);
    if (
      u.type !== e ||
      !(!((n = u.lastChild) === null || n === void 0) && n.isTextblock)
    )
      return !1;
    let c = a.before() - 1 - 1;
    return t.commands.command(({ tr: d, dispatch: f }) => {
      if (!f) return !0;
      let p = a.parent.content,
        h = new re(p, 0, 0);
      return (
        d.replace(c, a.after(), h),
        d.setSelection(ue.create(d.doc, c)),
        d.scrollIntoView(),
        f(d),
        !0
      );
    });
  },
  wF = /^\s*>\s$/,
  JE = ht.create({
    name: "blockquote",
    addOptions() {
      return { HTMLAttributes: {} };
    },
    content: "block+",
    group: "block",
    defining: !0,
    parseHTML() {
      return [{ tag: "blockquote" }];
    },
    renderHTML({ HTMLAttributes: t }) {
      return hl("blockquote", {
        ...Oe(this.options.HTMLAttributes, t),
        children: hl("slot", {}),
      });
    },
    parseMarkdown: (t, e) => {
      var n;
      let r =
        (n = e.parseBlockChildren) !== null && n !== void 0
          ? n
          : e.parseChildren;
      return e.createNode("blockquote", void 0, r(t.tokens || []));
    },
    renderMarkdown: (t, e) => {
      if (!t.content) return "";
      let n = ">",
        r = [];
      return (
        t.content.forEach((o, a) => {
          var i, s;
          let l = (
            (i =
              (s = e.renderChild) === null || s === void 0
                ? void 0
                : s.call(e, o, a)) !== null && i !== void 0
              ? i
              : e.renderChildren([o])
          )
            .split(
              `
`,
            )
            .map((u) => (u.trim() === "" ? n : `${n} ${u}`));
          r.push(
            l.join(`
`),
          );
        }),
        r.join(`
${n}
`)
      );
    },
    addCommands() {
      return {
        setBlockquote:
          () =>
          ({ commands: t }) =>
            t.wrapIn(this.name),
        toggleBlockquote:
          () =>
          ({ commands: t }) =>
            t.toggleWrap(this.name),
        unsetBlockquote:
          () =>
          ({ commands: t }) =>
            t.lift(this.name),
      };
    },
    addKeyboardShortcuts() {
      return {
        "Mod-Shift-b": () => this.editor.commands.toggleBlockquote(),
        Backspace: () => SF(this.editor, this.type),
      };
    },
    addInputRules() {
      return [Ra({ find: wF, type: this.type })];
    },
  });
var CF = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/,
  IF = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g,
  EF = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/,
  LF = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g,
  QE = nr.create({
    name: "bold",
    addOptions() {
      return { HTMLAttributes: {} };
    },
    parseHTML() {
      return [
        { tag: "strong" },
        { tag: "b", getAttrs: (t) => t.style.fontWeight !== "normal" && null },
        {
          style: "font-weight=400",
          clearMark: (t) => t.type.name === this.name,
        },
        {
          style: "font-weight",
          getAttrs: (t) => /^(bold(er)?|[5-9]\d{2,})$/.test(t) && null,
        },
      ];
    },
    renderHTML({ HTMLAttributes: t }) {
      return hl("strong", {
        ...Oe(this.options.HTMLAttributes, t),
        children: hl("slot", {}),
      });
    },
    markdownTokenName: "strong",
    parseMarkdown: (t, e) => e.applyMark("bold", e.parseInline(t.tokens || [])),
    markdownOptions: { htmlReopen: { open: "<strong>", close: "</strong>" } },
    renderMarkdown: (t, e) => `**${e.renderChildren(t)}**`,
    addCommands() {
      return {
        setBold:
          () =>
          ({ commands: t }) =>
            t.setMark(this.name),
        toggleBold:
          () =>
          ({ commands: t }) =>
            t.toggleMark(this.name),
        unsetBold:
          () =>
          ({ commands: t }) =>
            t.unsetMark(this.name),
      };
    },
    addKeyboardShortcuts() {
      return {
        "Mod-b": () => this.editor.commands.toggleBold(),
        "Mod-B": () => this.editor.commands.toggleBold(),
      };
    },
    addInputRules() {
      return [
        vr({ find: CF, type: this.type }),
        vr({ find: EF, type: this.type }),
      ];
    },
    addPasteRules() {
      return [
        rr({ find: IF, type: this.type }),
        rr({ find: LF, type: this.type }),
      ];
    },
  });
var TF = (t) => {
    let e = /`([^`]+)`(?!`)$/.exec(t);
    return !e || (e.index > 0 && t[e.index - 1] === "`")
      ? null
      : { index: e.index, text: e[0], replaceWith: e[1] };
  },
  AF = (t) => {
    let e = /`([^`]+)`(?!`)/g,
      n = [],
      r;
    for (; (r = e.exec(t)) !== null;)
      (r.index > 0 && t[r.index - 1] === "`") ||
        n.push({ index: r.index, text: r[0], replaceWith: r[1] });
    return n;
  };
function MF(t) {
  let e = new Set((t.match(/`+/g) || []).map((r) => r.length)),
    n = 1;
  for (; e.has(n);) n += 1;
  return n;
}
var YE = nr.create({
  name: "code",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  excludes: "_",
  code: !0,
  exitable: !0,
  parseHTML() {
    return [{ tag: "code" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["code", Oe(this.options.HTMLAttributes, t), 0];
  },
  markdownTokenName: "codespan",
  parseMarkdown: (t, e) =>
    e.applyMark("code", [{ type: "text", text: t.text || "" }]),
  renderMarkdown: (t, e, n) => {
    var r;
    if (!t.content) return "";
    let o =
        typeof (n == null || (r = n.meta) === null || r === void 0
          ? void 0
          : r.markText) == "string"
          ? n.meta.markText
          : "",
      a = "`".repeat(MF(o)),
      i = o.startsWith("`") || o.endsWith("`") ? " " : "";
    return `${a}${i}${e.renderChildren(t.content)}${i}${a}`;
  },
  addCommands() {
    return {
      setCode:
        () =>
        ({ commands: t }) =>
          t.setMark(this.name),
      toggleCode:
        () =>
        ({ commands: t }) =>
          t.toggleMark(this.name),
      unsetCode:
        () =>
        ({ commands: t }) =>
          t.unsetMark(this.name),
    };
  },
  addKeyboardShortcuts() {
    return { "Mod-e": () => this.editor.commands.toggleCode() };
  },
  addInputRules() {
    return [vr({ find: TF, type: this.type })];
  },
  addPasteRules() {
    return [rr({ find: AF, type: this.type })];
  },
});
var kv = 4,
  NF = /^```([a-z]+)?[\s\n]$/,
  RF = /^~~~([a-z]+)?[\s\n]$/,
  ZE = ht.create({
    name: "codeBlock",
    addOptions() {
      return {
        languageClassPrefix: "language-",
        exitOnTripleEnter: !0,
        exitOnArrowDown: !0,
        exitOnArrowUp: !0,
        defaultLanguage: null,
        enableTabIndentation: !1,
        tabSize: kv,
        HTMLAttributes: {},
      };
    },
    content: "text*",
    marks: "",
    group: "block",
    code: !0,
    defining: !0,
    addAttributes() {
      return {
        language: {
          default: this.options.defaultLanguage,
          parseHTML: (t) => {
            var e;
            let { languageClassPrefix: n } = this.options;
            if (!n) return null;
            let r = [
              ...(((e = t.firstElementChild) === null || e === void 0
                ? void 0
                : e.classList) || []),
            ]
              .filter((o) => o.startsWith(n))
              .map((o) => o.replace(n, ""))[0];
            return r || null;
          },
          rendered: !1,
        },
      };
    },
    parseHTML() {
      return [{ tag: "pre", preserveWhitespace: "full" }];
    },
    renderHTML({ node: t, HTMLAttributes: e }) {
      return [
        "pre",
        Oe(this.options.HTMLAttributes, e),
        [
          "code",
          {
            class: t.attrs.language
              ? this.options.languageClassPrefix + t.attrs.language
              : null,
          },
          0,
        ],
      ];
    },
    markdownTokenName: "code",
    parseMarkdown: (t, e) => {
      var n, r;
      return ((n = t.raw) === null || n === void 0
        ? void 0
        : n.startsWith("```")) === !1 &&
        ((r = t.raw) === null || r === void 0
          ? void 0
          : r.startsWith("~~~")) === !1 &&
        t.codeBlockStyle !== "indented"
        ? []
        : e.createNode(
            "codeBlock",
            { language: t.lang || null },
            t.text ? [e.createTextNode(t.text)] : [],
          );
    },
    renderMarkdown: (t, e) => {
      var n;
      let r = "",
        o =
          ((n = t.attrs) === null || n === void 0 ? void 0 : n.language) || "";
      return (
        t.content
          ? (r = [`\`\`\`${o}`, e.renderChildren(t.content), "```"].join(`
`))
          : (r = `\`\`\`${o}

\`\`\``),
        r
      );
    },
    addCommands() {
      return {
        setCodeBlock:
          (t) =>
          ({ commands: e }) =>
            e.setNode(this.name, t),
        toggleCodeBlock:
          (t) =>
          ({ commands: e }) =>
            e.toggleNode(this.name, "paragraph", t),
      };
    },
    addKeyboardShortcuts() {
      return {
        "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(),
        Backspace: () => {
          let { empty: t, $anchor: e } = this.editor.state.selection,
            n = e.pos === 1;
          return !t || e.parent.type.name !== this.name
            ? !1
            : n || !e.parent.textContent.length
              ? this.editor.commands.clearNodes()
              : !1;
        },
        Tab: ({ editor: t }) => {
          var e;
          if (!this.options.enableTabIndentation) return !1;
          let n = (e = this.options.tabSize) !== null && e !== void 0 ? e : kv,
            { state: r } = t,
            { selection: o } = r,
            { $from: a, empty: i } = o;
          if (a.parent.type !== this.type) return !1;
          let s = " ".repeat(n);
          return i
            ? t.commands.insertContent(s)
            : t.commands.command(({ tr: l }) => {
                let { from: u, to: c } = o,
                  d = r.doc
                    .textBetween(
                      u,
                      c,
                      `
`,
                      `
`,
                    )
                    .split(
                      `
`,
                    )
                    .map((f) => s + f).join(`
`);
                return (l.replaceWith(u, c, r.schema.text(d)), !0);
              });
        },
        "Shift-Tab": ({ editor: t }) => {
          var e;
          if (!this.options.enableTabIndentation) return !1;
          let n = (e = this.options.tabSize) !== null && e !== void 0 ? e : kv,
            { state: r } = t,
            { selection: o } = r,
            { $from: a, empty: i } = o;
          return a.parent.type !== this.type
            ? !1
            : i
              ? t.commands.command(({ tr: s }) => {
                  var l;
                  let { pos: u } = a,
                    c = a.start(),
                    d = a.end(),
                    f = r.doc.textBetween(
                      c,
                      d,
                      `
`,
                      `
`,
                    ).split(`
`),
                    p = 0,
                    h = 0,
                    m = u - c;
                  for (let x = 0; x < f.length; x += 1) {
                    if (h + f[x].length >= m) {
                      p = x;
                      break;
                    }
                    h += f[x].length + 1;
                  }
                  let b =
                      ((l = f[p].match(/^ */)) === null || l === void 0
                        ? void 0
                        : l[0]) || "",
                    g = Math.min(b.length, n);
                  if (g === 0) return !0;
                  let v = c;
                  for (let x = 0; x < p; x += 1) v += f[x].length + 1;
                  return (
                    s.delete(v, v + g),
                    u - v <= g && s.setSelection(ue.create(s.doc, v)),
                    !0
                  );
                })
              : t.commands.command(({ tr: s }) => {
                  let { from: l, to: u } = o,
                    c = r.doc
                      .textBetween(
                        l,
                        u,
                        `
`,
                        `
`,
                      )
                      .split(
                        `
`,
                      )
                      .map((d) => {
                        var f;
                        let p =
                            ((f = d.match(/^ */)) === null || f === void 0
                              ? void 0
                              : f[0]) || "",
                          h = Math.min(p.length, n);
                        return d.slice(h);
                      }).join(`
`);
                  return (s.replaceWith(l, u, r.schema.text(c)), !0);
                });
        },
        Enter: ({ editor: t }) => {
          if (!this.options.exitOnTripleEnter) return !1;
          let { state: e } = t,
            { selection: n } = e,
            { $from: r, empty: o } = n;
          if (!o || r.parent.type !== this.type) return !1;
          let a = r.parentOffset === r.parent.nodeSize - 2,
            i = r.parent.textContent.endsWith(`

`);
          return !a || !i
            ? !1
            : t
                .chain()
                .command(({ tr: s }) => (s.delete(r.pos - 2, r.pos), !0))
                .exitCode()
                .run();
        },
        ArrowUp: ({ editor: t }) => {
          if (!this.options.exitOnArrowUp) return !1;
          let { state: e } = t,
            { selection: n } = e,
            { $from: r, empty: o } = n;
          if (!o || r.parent.type !== this.type || r.parentOffset !== 0)
            return !1;
          let a = r.before();
          return a > 0 ? !1 : t.commands.insertDefaultBlock({ pos: a });
        },
        ArrowDown: ({ editor: t }) => {
          if (!this.options.exitOnArrowDown) return !1;
          let { state: e } = t,
            { selection: n, doc: r } = e,
            { $from: o, empty: a } = n;
          if (
            !a ||
            o.parent.type !== this.type ||
            o.parentOffset !== o.parent.nodeSize - 2
          )
            return !1;
          let i = o.after();
          return i === void 0
            ? !1
            : r.nodeAt(i)
              ? t.commands.command(
                  ({ tr: s }) => (s.setSelection(ke.near(r.resolve(i))), !0),
                )
              : t.commands.exitCode();
        },
      };
    },
    addInputRules() {
      return [
        zu({
          find: NF,
          type: this.type,
          getAttributes: (t) => ({ language: t[1] }),
        }),
        zu({
          find: RF,
          type: this.type,
          getAttributes: (t) => ({ language: t[1] }),
        }),
      ];
    },
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("codeBlockVSCodeHandler"),
          props: {
            handlePaste: (t, e) => {
              if (!e.clipboardData || this.editor.isActive(this.type.name))
                return !1;
              let n = e.clipboardData.getData("text/plain"),
                r = e.clipboardData.getData("vscode-editor-data"),
                o = r ? JSON.parse(r) : void 0,
                a = o?.mode;
              if (!n || !a) return !1;
              let { tr: i, schema: s } = t.state,
                l = s.text(
                  n.replace(
                    /\r\n?/g,
                    `
`,
                  ),
                );
              return (
                i.replaceSelectionWith(this.type.create({ language: a }, l)),
                i.selection.$from.parent.type !== this.type &&
                  i.setSelection(
                    ue.near(i.doc.resolve(Math.max(0, i.selection.from - 2))),
                  ),
                i.setMeta("paste", !0),
                t.dispatch(i),
                !0
              );
            },
          },
        }),
      ];
    },
  });
var eL = ht.create({
  name: "doc",
  topNode: !0,
  content: "block+",
  renderMarkdown: (t, e) =>
    t.content
      ? e.renderChildren(
          t.content,
          `

`,
        )
      : "",
});
var tL = ht.create({
  name: "hardBreak",
  markdownTokenName: "br",
  addOptions() {
    return { keepMarks: !0, HTMLAttributes: {} };
  },
  inline: !0,
  group: "inline",
  selectable: !1,
  linebreakReplacement: !0,
  parseHTML() {
    return [{ tag: "br" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["br", Oe(this.options.HTMLAttributes, t)];
  },
  renderText() {
    return `
`;
  },
  renderMarkdown: () => `  
`,
  parseMarkdown: () => ({ type: "hardBreak" }),
  addCommands() {
    return {
      setHardBreak:
        () =>
        ({ commands: t, chain: e, state: n, editor: r }) =>
          t.first([
            () => t.exitCode(),
            () =>
              t.command(() => {
                let { selection: o, storedMarks: a } = n;
                if (o.$from.parent.type.spec.isolating) return !1;
                let { keepMarks: i } = this.options,
                  { splittableMarks: s } = r.extensionManager,
                  l = a || (o.$to.parentOffset && o.$from.marks());
                return e()
                  .insertContent({ type: this.name })
                  .command(({ tr: u, dispatch: c }) => {
                    if (c && l && i) {
                      let d = l.filter((f) => s.includes(f.type.name));
                      u.ensureMarks(d);
                    }
                    return !0;
                  })
                  .scrollIntoView()
                  .run();
              }),
          ]),
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Enter": () => this.editor.commands.setHardBreak(),
      "Shift-Enter": () => this.editor.commands.setHardBreak(),
    };
  },
});
var nL = ht.create({
  name: "heading",
  addOptions() {
    return { levels: [1, 2, 3, 4, 5, 6], HTMLAttributes: {} };
  },
  content: "inline*",
  group: "block",
  defining: !0,
  addAttributes() {
    return { level: { default: 1, rendered: !1 } };
  },
  parseHTML() {
    return this.options.levels.map((t) => ({
      tag: `h${t}`,
      attrs: { level: t },
    }));
  },
  renderHTML({ node: t, HTMLAttributes: e }) {
    return [
      `h${this.options.levels.includes(t.attrs.level) ? t.attrs.level : this.options.levels[0]}`,
      Oe(this.options.HTMLAttributes, e),
      0,
    ];
  },
  parseMarkdown(t, e) {
    let n = t.depth || 1;
    return this.options.levels.includes(n)
      ? e.createNode("heading", { level: n }, e.parseInline(t.tokens || []))
      : e.createNode("paragraph", void 0, e.parseInline(t.tokens || []));
  },
  renderMarkdown: (t, e) => {
    var n;
    let r =
        !((n = t.attrs) === null || n === void 0) && n.level
          ? parseInt(t.attrs.level, 10)
          : 1,
      o = "#".repeat(r);
    return t.content ? `${o} ${e.renderChildren(t.content)}` : "";
  },
  addCommands() {
    return {
      setHeading:
        (t) =>
        ({ commands: e }) =>
          this.options.levels.includes(t.level) ? e.setNode(this.name, t) : !1,
      toggleHeading:
        (t) =>
        ({ commands: e }) =>
          this.options.levels.includes(t.level)
            ? e.toggleNode(this.name, "paragraph", t)
            : !1,
    };
  },
  addKeyboardShortcuts() {
    return this.options.levels.reduce(
      (t, e) => ({
        ...t,
        [`Mod-Alt-${e}`]: () =>
          this.editor.commands.toggleHeading({ level: e }),
      }),
      {},
    );
  },
  addInputRules() {
    return this.options.levels.map((t) =>
      zu({
        find: new RegExp(`^(#{${Math.min(...this.options.levels)},${t}})\\s$`),
        type: this.type,
        getAttributes: { level: t },
      }),
    );
  },
});
var rL = ht.create({
  name: "horizontalRule",
  addOptions() {
    return { HTMLAttributes: {}, nextNodeType: "paragraph" };
  },
  group: "block",
  parseHTML() {
    return [{ tag: "hr" }];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["hr", Oe(this.options.HTMLAttributes, t)];
  },
  markdownTokenName: "hr",
  parseMarkdown: (t, e) => e.createNode("horizontalRule"),
  renderMarkdown: () => "---",
  addCommands() {
    return {
      setHorizontalRule:
        () =>
        ({ chain: t, state: e }) => {
          if (!lE(e, e.schema.nodes[this.name])) return !1;
          let { selection: n } = e,
            { $to: r } = n,
            o = t();
          return (
            Vp(n)
              ? o.insertContentAt(r.pos, { type: this.name })
              : o.insertContent({ type: this.name }),
            o
              .command(({ state: a, tr: i, dispatch: s }) => {
                if (s) {
                  let { $to: l } = i.selection,
                    u = l.end();
                  if (l.nodeAfter)
                    l.nodeAfter.isTextblock
                      ? i.setSelection(ue.create(i.doc, l.pos + 1))
                      : l.nodeAfter.isBlock
                        ? i.setSelection(pe.create(i.doc, l.pos))
                        : i.setSelection(ue.create(i.doc, l.pos));
                  else {
                    let c =
                        a.schema.nodes[this.options.nextNodeType] ||
                        l.parent.type.contentMatch.defaultType,
                      d = c?.create();
                    d &&
                      (i.insert(u, d), i.setSelection(ue.create(i.doc, u + 1)));
                  }
                  i.scrollIntoView();
                }
                return !0;
              })
              .run()
          );
        },
    };
  },
  addInputRules() {
    return [pE({ find: /^(?:---|—-|___\s|\*\*\*\s)$/, type: this.type })];
  },
});
var OF = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/,
  PF = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g,
  DF = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/,
  _F = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g,
  oL = nr.create({
    name: "italic",
    addOptions() {
      return { HTMLAttributes: {} };
    },
    parseHTML() {
      return [
        { tag: "em" },
        { tag: "i", getAttrs: (t) => t.style.fontStyle !== "normal" && null },
        {
          style: "font-style=normal",
          clearMark: (t) => t.type.name === this.name,
        },
        { style: "font-style=italic" },
      ];
    },
    renderHTML({ HTMLAttributes: t }) {
      return ["em", Oe(this.options.HTMLAttributes, t), 0];
    },
    addCommands() {
      return {
        setItalic:
          () =>
          ({ commands: t }) =>
            t.setMark(this.name),
        toggleItalic:
          () =>
          ({ commands: t }) =>
            t.toggleMark(this.name),
        unsetItalic:
          () =>
          ({ commands: t }) =>
            t.unsetMark(this.name),
      };
    },
    markdownTokenName: "em",
    parseMarkdown: (t, e) =>
      e.applyMark("italic", e.parseInline(t.tokens || [])),
    markdownOptions: { htmlReopen: { open: "<em>", close: "</em>" } },
    renderMarkdown: (t, e) => `*${e.renderChildren(t)}*`,
    addKeyboardShortcuts() {
      return {
        "Mod-i": () => this.editor.commands.toggleItalic(),
        "Mod-I": () => this.editor.commands.toggleItalic(),
      };
    },
    addInputRules() {
      return [
        vr({ find: OF, type: this.type }),
        vr({ find: DF, type: this.type }),
      ];
    },
    addPasteRules() {
      return [
        rr({ find: PF, type: this.type }),
        rr({ find: _F, type: this.type }),
      ];
    },
  });
var BF =
    "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5m\xF6gensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2",
  FF =
    "\u03B5\u03BB1\u03C52\u0431\u04331\u0435\u043B3\u0434\u0435\u0442\u04384\u0435\u044E2\u043A\u0430\u0442\u043E\u043B\u0438\u043A6\u043E\u043C3\u043C\u043A\u04342\u043E\u043D1\u0441\u043A\u0432\u04306\u043E\u043D\u043B\u0430\u0439\u043D5\u0440\u04333\u0440\u0443\u04412\u04442\u0441\u0430\u0439\u04423\u0440\u04313\u0443\u043A\u04403\u049B\u0430\u04373\u0570\u0561\u05753\u05D9\u05E9\u05E8\u05D0\u05DC5\u05E7\u05D5\u05DD3\u0627\u0628\u0648\u0638\u0628\u064A5\u0631\u0627\u0645\u0643\u06485\u0644\u0627\u0631\u062F\u06464\u0628\u062D\u0631\u064A\u06465\u062C\u0632\u0627\u0626\u06315\u0633\u0639\u0648\u062F\u064A\u06296\u0639\u0644\u064A\u0627\u06465\u0645\u063A\u0631\u06285\u0645\u0627\u0631\u0627\u062A5\u06CC\u0631\u0627\u06465\u0628\u0627\u0631\u062A2\u0632\u0627\u06314\u064A\u062A\u06433\u06BE\u0627\u0631\u062A5\u062A\u0648\u0646\u06334\u0633\u0648\u062F\u0627\u06463\u0631\u064A\u06295\u0634\u0628\u0643\u06294\u0639\u0631\u0627\u06422\u06282\u0645\u0627\u06464\u0641\u0644\u0633\u0637\u064A\u06466\u0642\u0637\u06313\u0643\u0627\u062B\u0648\u0644\u064A\u06436\u0648\u06453\u0645\u0635\u06312\u0644\u064A\u0633\u064A\u06275\u0648\u0631\u064A\u062A\u0627\u0646\u064A\u06277\u0642\u06394\u0647\u0645\u0631\u0627\u06475\u067E\u0627\u06A9\u0633\u062A\u0627\u06467\u0680\u0627\u0631\u062A4\u0915\u0949\u092E3\u0928\u0947\u091F3\u092D\u093E\u0930\u09240\u092E\u094D3\u094B\u09245\u0938\u0902\u0917\u0920\u09285\u09AC\u09BE\u0982\u09B2\u09BE5\u09AD\u09BE\u09B0\u09A42\u09F0\u09A44\u0A2D\u0A3E\u0A30\u0A244\u0AAD\u0ABE\u0AB0\u0AA44\u0B2D\u0B3E\u0B30\u0B244\u0B87\u0BA8\u0BCD\u0BA4\u0BBF\u0BAF\u0BBE6\u0BB2\u0B99\u0BCD\u0B95\u0BC86\u0B9A\u0BBF\u0B99\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0BC2\u0BB0\u0BCD11\u0C2D\u0C3E\u0C30\u0C24\u0C4D5\u0CAD\u0CBE\u0CB0\u0CA44\u0D2D\u0D3E\u0D30\u0D24\u0D025\u0DBD\u0D82\u0D9A\u0DCF4\u0E04\u0E2D\u0E213\u0E44\u0E17\u0E223\u0EA5\u0EB2\u0EA73\u10D2\u10D42\u307F\u3093\u306A3\u30A2\u30DE\u30BE\u30F34\u30AF\u30E9\u30A6\u30C94\u30B0\u30FC\u30B0\u30EB4\u30B3\u30E02\u30B9\u30C8\u30A23\u30BB\u30FC\u30EB3\u30D5\u30A1\u30C3\u30B7\u30E7\u30F36\u30DD\u30A4\u30F3\u30C84\u4E16\u754C2\u4E2D\u4FE11\u56FD1\u570B1\u6587\u7F513\u4E9A\u9A6C\u900A3\u4F01\u4E1A2\u4F5B\u5C712\u4FE1\u606F2\u5065\u5EB72\u516B\u53662\u516C\u53F81\u76CA2\u53F0\u6E7E1\u70632\u5546\u57CE1\u5E971\u68072\u5609\u91CC0\u5927\u9152\u5E975\u5728\u7EBF2\u5927\u62FF2\u5929\u4E3B\u65593\u5A31\u4E502\u5BB6\u96FB2\u5E7F\u4E1C2\u5FAE\u535A2\u6148\u55842\u6211\u7231\u4F603\u624B\u673A2\u62DB\u80582\u653F\u52A11\u5E9C2\u65B0\u52A0\u57612\u95FB2\u65F6\u5C1A2\u66F8\u7C4D2\u673A\u67842\u6DE1\u9A6C\u95213\u6E38\u620F2\u6FB3\u95802\u70B9\u770B2\u79FB\u52A82\u7EC4\u7EC7\u673A\u67844\u7F51\u57401\u5E971\u7AD91\u7EDC2\u8054\u901A2\u8C37\u6B4C2\u8D2D\u72692\u901A\u8CA92\u96C6\u56E22\u96FB\u8A0A\u76C8\u79D14\u98DE\u5229\u6D663\u98DF\u54C12\u9910\u53852\u9999\u683C\u91CC\u62C93\u6E2F2\uB2F7\uB1371\uCEF42\uC0BC\uC1312\uD55C\uAD6D2",
  Lv = "numeric",
  Tv = "ascii",
  Av = "alpha",
  $u = "asciinumeric",
  Hu = "alphanumeric",
  Mv = "domain",
  uL = "emoji",
  zF = "scheme",
  UF = "slashscheme",
  Sv = "whitespace";
function HF(t, e) {
  return (t in e || (e[t] = []), e[t]);
}
function zi(t, e, n) {
  (e[Lv] && ((e[$u] = !0), (e[Hu] = !0)),
    e[Tv] && ((e[$u] = !0), (e[Av] = !0)),
    e[$u] && (e[Hu] = !0),
    e[Av] && (e[Hu] = !0),
    e[Hu] && (e[Mv] = !0),
    e[uL] && (e[Mv] = !0));
  for (let r in e) {
    let o = HF(r, n);
    o.indexOf(t) < 0 && o.push(t);
  }
}
function $F(t, e) {
  let n = {};
  for (let r in e) e[r].indexOf(t) >= 0 && (n[r] = !0);
  return n;
}
function Wn(t = null) {
  ((this.j = {}), (this.jr = []), (this.jd = null), (this.t = t));
}
Wn.groups = {};
Wn.prototype = {
  accepts() {
    return !!this.t;
  },
  go(t) {
    let e = this,
      n = e.j[t];
    if (n) return n;
    for (let r = 0; r < e.jr.length; r++) {
      let o = e.jr[r][0],
        a = e.jr[r][1];
      if (a && o.test(t)) return a;
    }
    return e.jd;
  },
  has(t, e = !1) {
    return e ? t in this.j : !!this.go(t);
  },
  ta(t, e, n, r) {
    for (let o = 0; o < t.length; o++) this.tt(t[o], e, n, r);
  },
  tr(t, e, n, r) {
    r = r || Wn.groups;
    let o;
    return (
      e && e.j ? (o = e) : ((o = new Wn(e)), n && r && zi(e, n, r)),
      this.jr.push([t, o]),
      o
    );
  },
  ts(t, e, n, r) {
    let o = this,
      a = t.length;
    if (!a) return o;
    for (let i = 0; i < a - 1; i++) o = o.tt(t[i]);
    return o.tt(t[a - 1], e, n, r);
  },
  tt(t, e, n, r) {
    r = r || Wn.groups;
    let o = this;
    if (e && e.j) return ((o.j[t] = e), e);
    let a = e,
      i,
      s = o.go(t);
    if (
      (s
        ? ((i = new Wn()),
          Object.assign(i.j, s.j),
          i.jr.push.apply(i.jr, s.jr),
          (i.jd = s.jd),
          (i.t = s.t))
        : (i = new Wn()),
      a)
    ) {
      if (r)
        if (i.t && typeof i.t == "string") {
          let l = Object.assign($F(i.t, r), n);
          zi(a, l, r);
        } else n && zi(a, n, r);
      i.t = a;
    }
    return ((o.j[t] = i), i);
  },
};
var Te = (t, e, n, r, o) => t.ta(e, n, r, o),
  St = (t, e, n, r, o) => t.tr(e, n, r, o),
  aL = (t, e, n, r, o) => t.ts(e, n, r, o),
  q = (t, e, n, r, o) => t.tt(e, n, r, o),
  Bo = "WORD",
  Nv = "UWORD",
  dL = "ASCIINUMERICAL",
  fL = "ALPHANUMERICAL",
  Ku = "LOCALHOST",
  Rv = "TLD",
  Ov = "UTLD",
  eh = "SCHEME",
  ml = "SLASH_SCHEME",
  Dv = "NUM",
  Pv = "WS",
  _v = "NL",
  qu = "OPENBRACE",
  Wu = "CLOSEBRACE",
  nh = "OPENBRACKET",
  rh = "CLOSEBRACKET",
  oh = "OPENPAREN",
  ah = "CLOSEPAREN",
  ih = "OPENANGLEBRACKET",
  sh = "CLOSEANGLEBRACKET",
  lh = "FULLWIDTHLEFTPAREN",
  ch = "FULLWIDTHRIGHTPAREN",
  uh = "LEFTCORNERBRACKET",
  dh = "RIGHTCORNERBRACKET",
  fh = "LEFTWHITECORNERBRACKET",
  ph = "RIGHTWHITECORNERBRACKET",
  hh = "FULLWIDTHLESSTHAN",
  mh = "FULLWIDTHGREATERTHAN",
  gh = "AMPERSAND",
  yh = "APOSTROPHE",
  bh = "ASTERISK",
  Da = "AT",
  vh = "BACKSLASH",
  xh = "BACKTICK",
  kh = "CARET",
  Ui = "COLON",
  Bv = "COMMA",
  Sh = "DOLLAR",
  eo = "DOT",
  wh = "EQUALS",
  Fv = "EXCLAMATION",
  kr = "HYPHEN",
  Vu = "PERCENT",
  Ch = "PIPE",
  Ih = "PLUS",
  yl = "POUND",
  Fi = "QUERY",
  zv = "QUOTE",
  pL = "FULLWIDTHMIDDLEDOT",
  Uv = "SEMI",
  to = "SLASH",
  ju = "TILDE",
  Eh = "UNDERSCORE",
  hL = "EMOJI",
  Lh = "SYM",
  mL = Object.freeze({
    __proto__: null,
    ALPHANUMERICAL: fL,
    AMPERSAND: gh,
    APOSTROPHE: yh,
    ASCIINUMERICAL: dL,
    ASTERISK: bh,
    AT: Da,
    BACKSLASH: vh,
    BACKTICK: xh,
    CARET: kh,
    CLOSEANGLEBRACKET: sh,
    CLOSEBRACE: Wu,
    CLOSEBRACKET: rh,
    CLOSEPAREN: ah,
    COLON: Ui,
    COMMA: Bv,
    DOLLAR: Sh,
    DOT: eo,
    EMOJI: hL,
    EQUALS: wh,
    EXCLAMATION: Fv,
    FULLWIDTHGREATERTHAN: mh,
    FULLWIDTHLEFTPAREN: lh,
    FULLWIDTHLESSTHAN: hh,
    FULLWIDTHMIDDLEDOT: pL,
    FULLWIDTHRIGHTPAREN: ch,
    HYPHEN: kr,
    LEFTCORNERBRACKET: uh,
    LEFTWHITECORNERBRACKET: fh,
    LOCALHOST: Ku,
    NL: _v,
    NUM: Dv,
    OPENANGLEBRACKET: ih,
    OPENBRACE: qu,
    OPENBRACKET: nh,
    OPENPAREN: oh,
    PERCENT: Vu,
    PIPE: Ch,
    PLUS: Ih,
    POUND: yl,
    QUERY: Fi,
    QUOTE: zv,
    RIGHTCORNERBRACKET: dh,
    RIGHTWHITECORNERBRACKET: ph,
    SCHEME: eh,
    SEMI: Uv,
    SLASH: to,
    SLASH_SCHEME: ml,
    SYM: Lh,
    TILDE: ju,
    TLD: Rv,
    UNDERSCORE: Eh,
    UTLD: Ov,
    UWORD: Nv,
    WORD: Bo,
    WS: Pv,
  }),
  Do = /[a-z]/,
  gl = /[a-z]/i,
  th = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try {
  ((gl = new RegExp("\\p{L}", "u")), (th = new RegExp("\\p{Emoji}", "u")));
} catch {}
var _o = /\d/,
  wv = /\s/;
var iL = "\r",
  Cv = `
`,
  qF = "\uFE0F",
  WF = "\u200D",
  Iv = "\uFFFC",
  Qp = null,
  Yp = null;
function VF(t = []) {
  let e = {};
  Wn.groups = e;
  let n = new Wn();
  (Qp == null && (Qp = sL(BF)),
    Yp == null && (Yp = sL(FF)),
    q(n, "'", yh),
    q(n, "{", qu),
    q(n, "}", Wu),
    q(n, "[", nh),
    q(n, "]", rh),
    q(n, "(", oh),
    q(n, ")", ah),
    q(n, "<", ih),
    q(n, ">", sh),
    q(n, "\uFF08", lh),
    q(n, "\uFF09", ch),
    q(n, "\u300C", uh),
    q(n, "\u300D", dh),
    q(n, "\u300E", fh),
    q(n, "\u300F", ph),
    q(n, "\uFF1C", hh),
    q(n, "\uFF1E", mh),
    q(n, "&", gh),
    q(n, "*", bh),
    q(n, "@", Da),
    q(n, "`", xh),
    q(n, "^", kh),
    q(n, ":", Ui),
    q(n, ",", Bv),
    q(n, "$", Sh),
    q(n, ".", eo),
    q(n, "=", wh),
    q(n, "!", Fv),
    q(n, "-", kr),
    q(n, "%", Vu),
    q(n, "|", Ch),
    q(n, "+", Ih),
    q(n, "#", yl),
    q(n, "?", Fi),
    q(n, '"', zv),
    q(n, "/", to),
    q(n, ";", Uv),
    q(n, "~", ju),
    q(n, "_", Eh),
    q(n, "\\", vh),
    q(n, "\u30FB", pL));
  let r = St(n, _o, Dv, { [Lv]: !0 });
  St(r, _o, r);
  let o = St(r, Do, dL, { [$u]: !0 }),
    a = St(r, gl, fL, { [Hu]: !0 }),
    i = St(n, Do, Bo, { [Tv]: !0 });
  (St(i, _o, o), St(i, Do, i), St(o, _o, o), St(o, Do, o));
  let s = St(n, gl, Nv, { [Av]: !0 });
  (St(s, Do),
    St(s, _o, a),
    St(s, gl, s),
    St(a, _o, a),
    St(a, Do),
    St(a, gl, a));
  let l = q(n, Cv, _v, { [Sv]: !0 }),
    u = q(n, iL, Pv, { [Sv]: !0 }),
    c = St(n, wv, Pv, { [Sv]: !0 });
  (q(n, Iv, c),
    q(u, Cv, l),
    q(u, Iv, c),
    St(u, wv, c),
    q(c, iL),
    q(c, Cv),
    St(c, wv, c),
    q(c, Iv, c));
  let d = St(n, th, hL, { [uL]: !0 });
  (q(d, "#"), St(d, th, d), q(d, qF, d));
  let f = q(d, WF);
  (q(f, "#"), St(f, th, d));
  let p = [
      [Do, i],
      [_o, o],
    ],
    h = [
      [Do, null],
      [gl, s],
      [_o, a],
    ];
  for (let m = 0; m < Qp.length; m++) Pa(n, Qp[m], Rv, Bo, p);
  for (let m = 0; m < Yp.length; m++) Pa(n, Yp[m], Ov, Nv, h);
  (zi(Rv, { tld: !0, ascii: !0 }, e),
    zi(Ov, { utld: !0, alpha: !0 }, e),
    Pa(n, "file", eh, Bo, p),
    Pa(n, "mailto", eh, Bo, p),
    Pa(n, "http", ml, Bo, p),
    Pa(n, "https", ml, Bo, p),
    Pa(n, "ftp", ml, Bo, p),
    Pa(n, "ftps", ml, Bo, p),
    zi(eh, { scheme: !0, ascii: !0 }, e),
    zi(ml, { slashscheme: !0, ascii: !0 }, e),
    (t = t.sort((m, b) => (m[0] > b[0] ? 1 : -1))));
  for (let m = 0; m < t.length; m++) {
    let b = t[m][0],
      v = t[m][1] ? { [zF]: !0 } : { [UF]: !0 };
    (b.indexOf("-") >= 0
      ? (v[Mv] = !0)
      : Do.test(b)
        ? _o.test(b)
          ? (v[$u] = !0)
          : (v[Tv] = !0)
        : (v[Lv] = !0),
      aL(n, b, b, v));
  }
  return (
    aL(n, "localhost", Ku, { ascii: !0 }),
    (n.jd = new Wn(Lh)),
    { start: n, tokens: Object.assign({ groups: e }, mL) }
  );
}
function gL(t, e) {
  let n = jF(e.replace(/[A-Z]/g, (s) => s.toLowerCase())),
    r = n.length,
    o = [],
    a = 0,
    i = 0;
  for (; i < r;) {
    let s = t,
      l = null,
      u = 0,
      c = null,
      d = -1,
      f = -1;
    for (; i < r && (l = s.go(n[i]));)
      ((s = l),
        s.accepts()
          ? ((d = 0), (f = 0), (c = s))
          : d >= 0 && ((d += n[i].length), f++),
        (u += n[i].length),
        (a += n[i].length),
        i++);
    ((a -= d),
      (i -= f),
      (u -= d),
      o.push({ t: c.t, v: e.slice(a - u, a), s: a - u, e: a }));
  }
  return o;
}
function jF(t) {
  let e = [],
    n = t.length,
    r = 0;
  for (; r < n;) {
    let o = t.charCodeAt(r),
      a,
      i =
        o < 55296 ||
        o > 56319 ||
        r + 1 === n ||
        (a = t.charCodeAt(r + 1)) < 56320 ||
        a > 57343
          ? t[r]
          : t.slice(r, r + 2);
    (e.push(i), (r += i.length));
  }
  return e;
}
function Pa(t, e, n, r, o) {
  let a,
    i = e.length;
  for (let s = 0; s < i - 1; s++) {
    let l = e[s];
    (t.j[l]
      ? (a = t.j[l])
      : ((a = new Wn(r)), (a.jr = o.slice()), (t.j[l] = a)),
      (t = a));
  }
  return ((a = new Wn(n)), (a.jr = o.slice()), (t.j[e[i - 1]] = a), a);
}
function sL(t) {
  let e = [],
    n = [],
    r = 0,
    o = "0123456789";
  for (; r < t.length;) {
    let a = 0;
    for (; o.indexOf(t[r + a]) >= 0;) a++;
    if (a > 0) {
      e.push(n.join(""));
      for (let i = parseInt(t.substring(r, r + a), 10); i > 0; i--) n.pop();
      r += a;
    } else (n.push(t[r]), r++);
  }
  return e;
}
var Gu = {
  defaultProtocol: "http",
  events: null,
  format: lL,
  formatHref: lL,
  nl2br: !1,
  tagName: "a",
  target: null,
  rel: null,
  validate: !0,
  truncate: 1 / 0,
  className: null,
  attributes: null,
  ignoreTags: [],
  ignoreClasses: [],
  render: null,
};
function Hv(t, e = null) {
  let n = Object.assign({}, Gu);
  t && (n = Object.assign(n, t instanceof Hv ? t.o : t));
  let r = n.ignoreTags,
    o = [];
  for (let a = 0; a < r.length; a++) o.push(r[a].toUpperCase());
  ((this.o = n),
    e && (this.defaultRender = e),
    (this.ignoreTags = o),
    (this.ignoreClasses = n.ignoreClasses.slice()));
}
Hv.prototype = {
  o: Gu,
  ignoreTags: [],
  ignoreClasses: [],
  isIgnoredClass(t) {
    if (typeof t != "string" || this.ignoreClasses.length === 0) return !1;
    let e = t.split(/\s+/);
    for (let n = 0; n < e.length; n++)
      if (this.ignoreClasses.indexOf(e[n]) >= 0) return !0;
    return !1;
  },
  defaultRender(t) {
    return t;
  },
  check(t) {
    return this.get("validate", t.toString(), t);
  },
  get(t, e, n) {
    let r = e != null,
      o = this.o[t];
    return (
      o &&
      (typeof o == "object"
        ? ((o = n.t in o ? o[n.t] : Gu[t]),
          typeof o == "function" && r && (o = o(e, n)))
        : typeof o == "function" && r && (o = o(e, n.t, n)),
      o)
    );
  },
  getObj(t, e, n) {
    let r = this.o[t];
    return (typeof r == "function" && e != null && (r = r(e, n.t, n)), r);
  },
  render(t) {
    let e = t.render(this);
    return (this.get("render", null, t) || this.defaultRender)(e, t.t, t);
  },
};
function lL(t) {
  return t;
}
function yL(t, e) {
  ((this.t = "token"), (this.v = t), (this.tk = e));
}
yL.prototype = {
  isLink: !1,
  toString() {
    return this.v;
  },
  toHref(t) {
    return this.toString();
  },
  toFormattedString(t) {
    let e = this.toString(),
      n = t.get("truncate", e, this),
      r = t.get("format", e, this);
    return n && r.length > n ? r.substring(0, n) + "\u2026" : r;
  },
  toFormattedHref(t) {
    return t.get("formatHref", this.toHref(t.get("defaultProtocol")), this);
  },
  startIndex() {
    return this.tk[0].s;
  },
  endIndex() {
    return this.tk[this.tk.length - 1].e;
  },
  toObject(t = Gu.defaultProtocol) {
    return {
      type: this.t,
      value: this.toString(),
      isLink: this.isLink,
      href: this.toHref(t),
      start: this.startIndex(),
      end: this.endIndex(),
    };
  },
  toFormattedObject(t) {
    return {
      type: this.t,
      value: this.toFormattedString(t),
      isLink: this.isLink,
      href: this.toFormattedHref(t),
      start: this.startIndex(),
      end: this.endIndex(),
    };
  },
  validate(t) {
    return t.get("validate", this.toString(), this);
  },
  render(t) {
    let e = this,
      n = this.toHref(t.get("defaultProtocol")),
      r = t.get("formatHref", n, this),
      o = t.get("tagName", n, e),
      a = this.toFormattedString(t),
      i = {},
      s = t.get("className", n, e),
      l = t.get("target", n, e),
      u = t.get("rel", n, e),
      c = t.getObj("attributes", n, e),
      d = t.getObj("events", n, e);
    return (
      (i.href = r),
      s && (i.class = s),
      l && (i.target = l),
      u && (i.rel = u),
      c && Object.assign(i, c),
      { tagName: o, attributes: i, content: a, eventListeners: d }
    );
  },
};
function Th(t, e) {
  class n extends yL {
    constructor(o, a) {
      (super(o, a), (this.t = t));
    }
  }
  for (let r in e) n.prototype[r] = e[r];
  return ((n.t = t), n);
}
var KF = Th("email", {
    isLink: !0,
    toHref() {
      return "mailto:" + this.toString();
    },
  }),
  cL = Th("text"),
  GF = Th("nl"),
  Zp = Th("url", {
    isLink: !0,
    toHref(t = Gu.defaultProtocol) {
      return this.hasProtocol() ? this.v : `${t}://${this.v}`;
    },
    hasProtocol() {
      let t = this.tk;
      return t.length >= 2 && t[0].t !== Ku && t[1].t === Ui;
    },
  });
var xr = (t) => new Wn(t);
function XF({ groups: t }) {
  let e = t.domain.concat([
      gh,
      bh,
      Da,
      vh,
      xh,
      kh,
      Sh,
      wh,
      kr,
      Dv,
      Vu,
      Ch,
      Ih,
      yl,
      to,
      Lh,
      ju,
      Eh,
    ]),
    n = [
      yh,
      Ui,
      Bv,
      eo,
      Fv,
      Vu,
      Fi,
      zv,
      Uv,
      ih,
      sh,
      qu,
      Wu,
      rh,
      nh,
      oh,
      ah,
      lh,
      ch,
      uh,
      dh,
      fh,
      ph,
      hh,
      mh,
    ],
    r = [
      gh,
      yh,
      bh,
      vh,
      xh,
      kh,
      Sh,
      wh,
      kr,
      qu,
      Wu,
      Vu,
      Ch,
      Ih,
      yl,
      Fi,
      to,
      Lh,
      ju,
      Eh,
    ],
    o = xr(),
    a = q(o, ju);
  (Te(a, r, a), Te(a, t.domain, a));
  let i = xr(),
    s = xr(),
    l = xr();
  (Te(o, t.domain, i),
    Te(o, t.scheme, s),
    Te(o, t.slashscheme, l),
    Te(i, r, a),
    Te(i, t.domain, i));
  let u = q(i, Da);
  (q(a, Da, u), q(s, Da, u), q(l, Da, u));
  let c = q(a, eo);
  (Te(c, r, a), Te(c, t.domain, a));
  let d = xr();
  (Te(u, t.domain, d), Te(d, t.domain, d));
  let f = q(d, eo);
  Te(f, t.domain, d);
  let p = xr(KF);
  (Te(f, t.tld, p), Te(f, t.utld, p), q(u, Ku, p));
  let h = q(d, kr);
  (q(h, kr, h),
    Te(h, t.domain, d),
    Te(p, t.domain, d),
    q(p, eo, f),
    q(p, kr, h));
  let m = q(i, kr),
    b = q(i, eo);
  (q(m, kr, m), Te(m, t.domain, i), Te(b, r, a), Te(b, t.domain, i));
  let g = xr(Zp);
  (Te(b, t.tld, g),
    Te(b, t.utld, g),
    Te(g, t.domain, i),
    Te(g, r, a),
    q(g, eo, b),
    q(g, kr, m),
    q(g, Da, u));
  let v = q(g, Ui),
    x = xr(Zp);
  Te(v, t.numeric, x);
  let S = xr(Zp),
    I = xr();
  (Te(S, e, S),
    Te(S, n, I),
    Te(I, e, S),
    Te(I, n, I),
    q(g, to, S),
    q(x, to, S),
    q(g, Fi, I),
    q(g, yl, S),
    q(x, Fi, I),
    q(x, yl, S));
  let M = q(s, Ui),
    A = q(l, Ui),
    R = q(A, to),
    z = q(R, to);
  (Te(s, t.domain, i),
    q(s, eo, b),
    q(s, kr, m),
    Te(l, t.domain, i),
    q(l, eo, b),
    q(l, kr, m),
    Te(M, t.domain, S),
    q(M, to, S),
    q(M, Fi, S),
    Te(z, t.domain, S),
    Te(z, e, S),
    q(z, to, S));
  let P = [
    [qu, Wu],
    [nh, rh],
    [oh, ah],
    [ih, sh],
    [lh, ch],
    [uh, dh],
    [fh, ph],
    [hh, mh],
  ];
  for (let Q = 0; Q < P.length; Q++) {
    let [ne, Ee] = P[Q],
      G = q(S, ne);
    q(I, ne, G);
    let fe = xr(Zp);
    Te(G, e, fe);
    let O = xr();
    (Te(G, n, O),
      q(G, Ee, S),
      Te(fe, e, fe),
      Te(fe, n, O),
      Te(O, e, fe),
      Te(O, n, O),
      q(fe, Ee, S),
      q(O, Ee, S));
  }
  return (q(o, Ku, g), q(o, _v, GF), { start: o, tokens: mL });
}
function JF(t, e, n) {
  let r = n.length,
    o = 0,
    a = [],
    i = [],
    s = [];
  for (; o < r;) {
    let l = t,
      u = null,
      c = null,
      d = 0,
      f = null,
      p = -1,
      h = [];
    for (; o < r && !(u = l.go(n[o].t));) i.push(n[o++]);
    for (; o < r && (c = u || l.go(n[o].t));)
      if (((u = null), (l = c), o++, d++, l.accepts()))
        ((p = 0), (f = l), (h = []));
      else if ((p >= 0 && p++, h.push(l), s[o] && s[o].has(l))) break;
    for (let m = 0, b = o - h.length + 1; m < h.length; m++, b++)
      (s[b] || (s[b] = new Set())).add(h[m]);
    if (p < 0) ((o -= d), o < r && (i.push(n[o]), o++));
    else {
      (i.length > 0 && (a.push(Ev(cL, e, i)), (i = [])), (o -= p), (d -= p));
      let m = f.t,
        b = n.slice(o - d, o);
      a.push(Ev(m, e, b));
    }
  }
  return (i.length > 0 && a.push(Ev(cL, e, i)), a);
}
function Ev(t, e, n) {
  let r = n[0].s,
    o = n[n.length - 1].e,
    a = e.slice(r, o);
  return new t(a, n);
}
var QF = (typeof console < "u" && console && console.warn) || (() => {}),
  YF =
    "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.",
  lt = {
    scanner: null,
    parser: null,
    tokenQueue: [],
    pluginQueue: [],
    customSchemes: [],
    initialized: !1,
  };
function bL() {
  return (
    (Wn.groups = {}),
    (lt.scanner = null),
    (lt.parser = null),
    (lt.tokenQueue = []),
    (lt.pluginQueue = []),
    (lt.customSchemes = []),
    (lt.initialized = !1),
    lt
  );
}
function $v(t, e = !1) {
  if (
    (lt.initialized &&
      QF(
        `linkifyjs: already initialized - will not register custom scheme "${t}" ${YF}`,
      ),
    !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(t))
  )
    throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  lt.customSchemes.push([t, e]);
}
function ZF() {
  lt.scanner = VF(lt.customSchemes);
  for (let t = 0; t < lt.tokenQueue.length; t++)
    lt.tokenQueue[t][1]({ scanner: lt.scanner });
  lt.parser = XF(lt.scanner.tokens);
  for (let t = 0; t < lt.pluginQueue.length; t++)
    lt.pluginQueue[t][1]({ scanner: lt.scanner, parser: lt.parser });
  return ((lt.initialized = !0), lt);
}
function Ah(t) {
  return (
    lt.initialized || ZF(),
    JF(lt.parser.start, t, gL(lt.scanner.start, t))
  );
}
Ah.scan = gL;
function qv(t, e = null, n = null) {
  if (e && typeof e == "object") {
    if (n) throw Error(`linkifyjs: Invalid link type ${e}; must be a string`);
    ((n = e), (e = null));
  }
  let r = new Hv(n),
    o = Ah(t),
    a = [];
  for (let i = 0; i < o.length; i++) {
    let s = o[i];
    s.isLink &&
      (!e || s.t === e) &&
      r.check(s) &&
      a.push(s.toFormattedObject(r));
  }
  return a;
}
var Mh = "[\0- \xA0\u1680\u180E\u2000-\u2029\u205F\u3000]",
  ez = new RegExp(Mh),
  tz = new RegExp(`${Mh}$`),
  nz = new RegExp(`${Mh}+$`),
  rz = new RegExp(Mh, "g");
function oz(t, e, n) {
  var r, o;
  let a = t.doc.resolve(e.to);
  if (!(!((r = a.nodeBefore) === null || r === void 0) && r.isText)) return;
  let i =
    (o = t.doc.textBetween(e.from, e.to, "\uFFFC", "\uFFFC").match(nz)) ===
      null || o === void 0
      ? void 0
      : o[0];
  if (!i) return;
  let s = e.to - i.length,
    l = Fu(s, e.to, t.doc).filter((d) => d.mark.type === n);
  if (!l.length) return;
  let { nodeAfter: u } = a;
  if (u && l.some((d) => d.mark.isInSet(u.marks))) return;
  let c = t.storedMarks;
  (t.removeMark(s, e.to, n),
    t.setStoredMarks(c),
    t.selection.empty && t.selection.from === e.to && t.removeStoredMark(n));
}
function az(t) {
  return t.length === 1
    ? t[0].isLink
    : t.length === 3 && t[1].isLink
      ? ["()", "[]"].includes(t[0].value + t[2].value)
      : !1;
}
function iz(t) {
  return new Ae({
    key: new We("autolink"),
    appendTransaction: (e, n, r) => {
      let o = e.some((l) => l.docChanged) && !n.doc.eq(r.doc),
        a = e.some((l) => l.getMeta("preventAutolink"));
      if (!o || a) return;
      let { tr: i } = r,
        s = rv(n.doc, [...e]);
      if (!e.some(dI)) {
        let l = [];
        (s.steps.forEach((u, c) => {
          if (!(u instanceof Dt) || !u.slice.size) return;
          let d = s.mapping.slice(c + 1),
            f = d.map(u.from, 1),
            p = d.map(u.from + u.slice.size, -1);
          f < p && l.push({ from: f, to: p });
        }),
          l.sort((u, c) => c.to - u.to),
          l.forEach((u) => oz(i, u, t.type)));
      }
      if (
        (cl(s).forEach(({ newRange: l }) => {
          let u = HI(r.doc, l, (f) => f.isTextblock),
            c,
            d;
          if (u.length > 1)
            ((c = u[0]),
              (d = r.doc.textBetween(
                c.pos,
                c.pos + c.node.nodeSize,
                void 0,
                " ",
              )));
          else if (u.length) {
            let f = r.doc.textBetween(l.from, l.to, " ", " ");
            if (!tz.test(f)) return;
            ((c = u[0]), (d = r.doc.textBetween(c.pos, l.to, void 0, " ")));
          }
          if (c && d) {
            let f = d.split(ez).filter(Boolean);
            if (f.length <= 0) return !1;
            let p = f[f.length - 1],
              h = c.pos + d.lastIndexOf(p);
            if (!p) return !1;
            let m = Ah(p).map((b) => b.toObject(t.defaultProtocol));
            if (!az(m)) return !1;
            m.filter((b) => b.isLink)
              .map((b) => ({ ...b, from: h + b.start + 1, to: h + b.end + 1 }))
              .filter((b) =>
                r.schema.marks.code
                  ? !r.doc.rangeHasMark(b.from, b.to, r.schema.marks.code)
                  : !0,
              )
              .filter((b) => t.validate(b.value))
              .filter((b) => t.shouldAutoLink(b.value))
              .forEach((b) => {
                Fu(b.from, b.to, r.doc).some((g) => g.mark.type === t.type) ||
                  i.addMark(b.from, b.to, t.type.create({ href: b.href }));
              });
          }
        }),
        !!i.steps.length)
      )
        return i;
    },
  });
}
function sz(t) {
  return new Ae({
    key: new We("handleClickLink"),
    props: {
      handleClick: (e, n, r) => {
        if (r.button !== 0 || !e.editable) return !1;
        let o = null;
        if (r.target instanceof HTMLAnchorElement) o = r.target;
        else {
          let l = r.target;
          if (!l) return !1;
          let u = t.editor.view.dom;
          ((o = l.closest("a")), o && !u.contains(o) && (o = null));
        }
        if (!o) return !1;
        let a = !1;
        if (
          (t.enableClickSelection &&
            (a = t.editor.commands.extendMarkRange(t.type.name)),
          t.openOnClick)
        ) {
          var i, s;
          let l = sv(e.state, t.type.name),
            u = (i = o.href) !== null && i !== void 0 ? i : l.href,
            c = (s = o.target) !== null && s !== void 0 ? s : l.target;
          u && (window.open(u, c), (a = !0));
        }
        return a;
      },
    },
  });
}
var lz =
    /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)$/,
  cz =
    /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)/g;
function vL(t, e) {
  let n = 0;
  for (let r = e - 1; r >= 0 && t[r] === "\\"; r -= 1) n += 1;
  return n % 2 === 1;
}
function uz(t, e) {
  let n = 0,
    r = 0;
  for (; r < e;) {
    if (t[r] !== "`") {
      r += 1;
      continue;
    }
    if (n === 0 && vL(t, r)) {
      r += 1;
      continue;
    }
    let o = 0;
    for (; r < e && t[r] === "`";) ((o += 1), (r += 1));
    n === 0 ? (n = o) : o === n && (n = 0);
  }
  return n > 0;
}
function xL(t, e, n) {
  var r, o;
  let [, a, i] = e;
  return (e.index ? t[e.index - 1] : void 0) === "!" ||
    vL(t, (r = e.index) !== null && r !== void 0 ? r : 0) ||
    uz(t, (o = e.index) !== null && o !== void 0 ? o : 0)
    ? !1
    : !!a.trim() && n(i);
}
function kL(t) {
  var e, n;
  let [r, o, a, , i, s, l] = t,
    u = (e = i ?? s) !== null && e !== void 0 ? e : l;
  return {
    index: (n = t.index) !== null && n !== void 0 ? n : 0,
    text: r,
    replaceWith: o,
    data: { href: a, title: u || null, markdown: !0 },
  };
}
function dz(t, e) {
  return t.index < e.index + e.text.length && e.index < t.index + t.text.length;
}
function SL(t) {
  var e, n, r;
  return {
    href: (e = t.data) === null || e === void 0 ? void 0 : e.href,
    title:
      (n = (r = t.data) === null || r === void 0 ? void 0 : r.title) !== null &&
      n !== void 0
        ? n
        : null,
  };
}
function fz(t) {
  let e = vr({
    find: (n) => {
      let r = lz.exec(n);
      return !r || !xL(n, r, t.isAllowedHref) ? null : kL(r);
    },
    type: t.type,
    getAttributes: SL,
  });
  return new dl({
    find: e.find,
    handler: (n) => {
      let r = e.handler(n);
      return (
        r !== null &&
          n.state.tr.steps.length &&
          n.state.tr.setMeta("preventAutolink", !0),
        r
      );
    },
  });
}
function pz(t) {
  let e = rr({
    find: (n) => {
      var r, o;
      let a = [];
      for (let s of n.matchAll(cz)) xL(n, s, t.isAllowedHref) && a.push(kL(s));
      let i = (
        (r =
          (o = t.findPlainUrls) === null || o === void 0
            ? void 0
            : o.call(t, n)) !== null && r !== void 0
          ? r
          : []
      ).filter((s) => !a.some((l) => dz(l, s)));
      return [...a, ...i];
    },
    type: t.type,
    getAttributes: SL,
  });
  return new fv({
    find: e.find,
    handler: (n) => {
      var r;
      let o = e.handler(n);
      return (
        o !== null &&
          n.state.tr.steps.length &&
          !((r = n.match.data) === null || r === void 0) &&
          r.markdown &&
          n.state.tr.setMeta("preventAutolink", !0),
        o
      );
    },
  });
}
function hz(t) {
  return new Ae({
    key: new We("handlePasteLink"),
    props: {
      handlePaste: (e, n, r) => {
        let { shouldAutoLink: o } = t,
          { state: a } = e,
          { selection: i } = a,
          { empty: s } = i;
        if (s) return !1;
        let l = "";
        r.content.forEach((c) => {
          l += c.textContent;
        });
        let u = qv(l, { defaultProtocol: t.defaultProtocol }).find(
          (c) => c.isLink && c.value === l,
        );
        return !l || !u || (o !== void 0 && !o(u.value))
          ? !1
          : t.editor.commands.setMark(t.type, { href: u.href });
      },
    },
  });
}
function Fo(t, e) {
  let n = [
    "http",
    "https",
    "ftp",
    "ftps",
    "mailto",
    "tel",
    "callto",
    "sms",
    "cid",
    "xmpp",
  ];
  return (
    e &&
      e.forEach((r) => {
        let o = typeof r == "string" ? r : r.scheme;
        o && n.push(o);
      }),
    !t ||
      t
        .replace(rz, "")
        .match(
          new RegExp(
            `^(?:(?:${n.map((r) => r.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")).join("|")}):|[^a-z]|[a-z0-9+.\\-]+(?:[^a-z+.\\-:]|$))`,
            "i",
          ),
        )
  );
}
var wL = nr.create({
  name: "link",
  priority: 1e3,
  keepOnSplit: !1,
  exitable: !0,
  onCreate() {
    (this.options.validate &&
      !this.options.shouldAutoLink &&
      ((this.options.shouldAutoLink = this.options.validate),
      console.warn(
        "The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.",
      )),
      this.options.protocols.forEach((t) => {
        if (typeof t == "string") {
          $v(t);
          return;
        }
        $v(t.scheme, t.optionalSlashes);
      }));
  },
  onDestroy() {
    bL();
  },
  inclusive() {
    return this.options.autolink;
  },
  addOptions() {
    return {
      openOnClick: !0,
      enableClickSelection: !1,
      linkOnPaste: !0,
      markdownLinks: !1,
      autolink: !0,
      protocols: [],
      defaultProtocol: "http",
      HTMLAttributes: {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
        class: null,
      },
      isAllowedUri: (t, e) => !!Fo(t, e.protocols),
      validate: (t) => !!t,
      shouldAutoLink: (t) => {
        let e = /^[a-z][a-z0-9+.-]*:\/\//i.test(t),
          n = /^[a-z][a-z0-9+.-]*:/i.test(t);
        if (e || (n && !t.includes("@"))) return !0;
        let r = (t.includes("@") ? t.split("@").pop() : t).split(/[/?#:]/)[0];
        return !(/^\d{1,3}(\.\d{1,3}){3}$/.test(r) || !/\./.test(r));
      },
    };
  },
  addAttributes() {
    var t, e, n;
    return {
      href: {
        default: null,
        parseHTML(r) {
          return r.getAttribute("href");
        },
      },
      target: {
        default:
          (t = this.options.HTMLAttributes.target) !== null && t !== void 0
            ? t
            : null,
      },
      rel: {
        default:
          (e = this.options.HTMLAttributes.rel) !== null && e !== void 0
            ? e
            : null,
      },
      class: {
        default:
          (n = this.options.HTMLAttributes.class) !== null && n !== void 0
            ? n
            : null,
      },
      title: { default: null },
    };
  },
  parseHTML() {
    return [
      {
        tag: "a[href]",
        getAttrs: (t) => {
          let e = t.getAttribute("href");
          return !e ||
            !this.options.isAllowedUri(e, {
              defaultValidate: (n) => !!Fo(n, this.options.protocols),
              protocols: this.options.protocols,
              defaultProtocol: this.options.defaultProtocol,
            })
            ? !1
            : null;
        },
      },
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return this.options.isAllowedUri(t.href, {
      defaultValidate: (e) => !!Fo(e, this.options.protocols),
      protocols: this.options.protocols,
      defaultProtocol: this.options.defaultProtocol,
    })
      ? ["a", Oe(this.options.HTMLAttributes, t), 0]
      : ["a", Oe(this.options.HTMLAttributes, { ...t, href: "" }), 0];
  },
  markdownTokenName: "link",
  parseMarkdown: (t, e) =>
    e.applyMark("link", e.parseInline(t.tokens || []), {
      href: t.href,
      title: t.title || null,
    }),
  renderMarkdown: (t, e) => {
    var n, r, o, a;
    let i =
        (n = (r = t.attrs) === null || r === void 0 ? void 0 : r.href) !==
          null && n !== void 0
          ? n
          : "",
      s =
        (o = (a = t.attrs) === null || a === void 0 ? void 0 : a.title) !==
          null && o !== void 0
          ? o
          : "",
      l = e.renderChildren(t);
    return s ? `[${l}](${i} "${s}")` : `[${l}](${i})`;
  },
  addCommands() {
    return {
      setLink:
        (t) =>
        ({ chain: e }) => {
          let { href: n } = t;
          return this.options.isAllowedUri(n, {
            defaultValidate: (r) => !!Fo(r, this.options.protocols),
            protocols: this.options.protocols,
            defaultProtocol: this.options.defaultProtocol,
          })
            ? e().setMark(this.name, t).setMeta("preventAutolink", !0).run()
            : !1;
        },
      toggleLink:
        (t) =>
        ({ chain: e }) => {
          let { href: n } = t || {};
          return n &&
            !this.options.isAllowedUri(n, {
              defaultValidate: (r) => !!Fo(r, this.options.protocols),
              protocols: this.options.protocols,
              defaultProtocol: this.options.defaultProtocol,
            })
            ? !1
            : e()
                .toggleMark(this.name, t, { extendEmptyMarkRange: !0 })
                .setMeta("preventAutolink", !0)
                .run();
        },
      unsetLink:
        () =>
        ({ chain: t }) =>
          t()
            .unsetMark(this.name, { extendEmptyMarkRange: !0 })
            .setMeta("preventAutolink", !0)
            .run(),
    };
  },
  addInputRules() {
    return this.options.markdownLinks
      ? [
          fz({
            type: this.type,
            isAllowedHref: (t) =>
              this.options.isAllowedUri(t, {
                defaultValidate: (e) => !!Fo(e, this.options.protocols),
                protocols: this.options.protocols,
                defaultProtocol: this.options.defaultProtocol,
              }),
          }),
        ]
      : [];
  },
  addPasteRules() {
    let t = (e) => {
      let n = [];
      if (e) {
        let { protocols: r, defaultProtocol: o } = this.options;
        qv(e, { defaultProtocol: o })
          .filter(
            (a) =>
              a.isLink &&
              this.options.isAllowedUri(a.value, {
                defaultValidate: (i) => !!Fo(i, r),
                protocols: r,
                defaultProtocol: o,
              }),
          )
          .forEach((a) => {
            this.options.shouldAutoLink(a.value) &&
              n.push({ text: a.value, data: { href: a.href }, index: a.start });
          });
      }
      return n;
    };
    return this.options.markdownLinks
      ? [
          pz({
            type: this.type,
            isAllowedHref: (e) =>
              this.options.isAllowedUri(e, {
                defaultValidate: (n) => !!Fo(n, this.options.protocols),
                protocols: this.options.protocols,
                defaultProtocol: this.options.defaultProtocol,
              }),
            findPlainUrls: t,
          }),
        ]
      : [
          rr({
            find: t,
            type: this.type,
            getAttributes: (e) => {
              var n;
              return {
                href: (n = e.data) === null || n === void 0 ? void 0 : n.href,
              };
            },
          }),
        ];
  },
  addProseMirrorPlugins() {
    let t = [],
      { protocols: e, defaultProtocol: n } = this.options;
    return (
      this.options.autolink &&
        t.push(
          iz({
            type: this.type,
            defaultProtocol: this.options.defaultProtocol,
            validate: (r) =>
              this.options.isAllowedUri(r, {
                defaultValidate: (o) => !!Fo(o, e),
                protocols: e,
                defaultProtocol: n,
              }),
            shouldAutoLink: this.options.shouldAutoLink,
          }),
        ),
      t.push(
        sz({
          type: this.type,
          editor: this.editor,
          openOnClick:
            this.options.openOnClick === "whenNotEditable"
              ? !0
              : this.options.openOnClick,
          enableClickSelection: this.options.enableClickSelection,
        }),
      ),
      this.options.linkOnPaste &&
        t.push(
          hz({
            editor: this.editor,
            defaultProtocol: this.options.defaultProtocol,
            type: this.type,
            shouldAutoLink: this.options.shouldAutoLink,
          }),
        ),
      t
    );
  },
});
var mz = "listItem",
  CL = "textStyle",
  IL = /^\s*([-+*])\s$/,
  Wv = ht.create({
    name: "bulletList",
    addOptions() {
      return {
        itemTypeName: "listItem",
        HTMLAttributes: {},
        keepMarks: !1,
        keepAttributes: !1,
      };
    },
    group: "block list",
    content() {
      return `${this.options.itemTypeName}+`;
    },
    parseHTML() {
      return [{ tag: "ul" }];
    },
    renderHTML({ HTMLAttributes: t }) {
      return ["ul", Oe(this.options.HTMLAttributes, t), 0];
    },
    markdownTokenName: "list",
    parseMarkdown: (t, e) =>
      t.type !== "list" || t.ordered
        ? []
        : {
            type: "bulletList",
            content: t.items ? e.parseChildren(t.items) : [],
          },
    renderMarkdown: (t, e) =>
      t.content
        ? e.renderChildren(
            t.content,
            `
`,
          )
        : "",
    markdownOptions: { indentsContent: !0 },
    addCommands() {
      return {
        toggleBulletList:
          () =>
          ({ commands: t, chain: e }) =>
            this.options.keepAttributes
              ? e()
                  .toggleList(
                    this.name,
                    this.options.itemTypeName,
                    this.options.keepMarks,
                  )
                  .updateAttributes(mz, this.editor.getAttributes(CL))
                  .run()
              : t.toggleList(
                  this.name,
                  this.options.itemTypeName,
                  this.options.keepMarks,
                ),
      };
    },
    addKeyboardShortcuts() {
      return { "Mod-Shift-8": () => this.editor.commands.toggleBulletList() };
    },
    addInputRules() {
      let t = Ra({ find: IL, type: this.type });
      return (
        (this.options.keepMarks || this.options.keepAttributes) &&
          (t = Ra({
            find: IL,
            type: this.type,
            keepMarks: this.options.keepMarks,
            keepAttributes: this.options.keepAttributes,
            getAttributes: () => this.editor.getAttributes(CL),
            editor: this.editor,
          })),
        [t]
      );
    },
  }),
  gz = (t, e, n) => {
    let { selection: r } = t;
    if (!r.empty) return null;
    let { $from: o } = r;
    if (!o.parent.isTextblock || o.parentOffset !== o.parent.content.size)
      return null;
    let a = -1;
    for (let p = o.depth; p > 0; p -= 1)
      if (o.node(p).type.name === e) {
        a = p;
        break;
      }
    if (a < 0) return null;
    let i = o.node(a),
      s = o.index(a);
    if (s + 1 >= i.childCount) return null;
    let l = i.child(s + 1);
    if (!n.includes(l.type.name)) return null;
    let u = t.schema.nodes[e],
      c = !1;
    if (
      (l.forEach((p) => {
        p.type === u && p.childCount > 1 && (c = !0);
      }),
      !c)
    )
      return null;
    let d = t.doc.resolve(o.after()).nodeAfter;
    if (!d || !n.includes(d.type.name)) return null;
    let f = [];
    return (
      d.forEach((p) => {
        f.push(p);
      }),
      f.length === 0
        ? null
        : {
            listItemDepth: a,
            nestedList: d,
            nestedListPos: o.after(),
            insertPos: o.after(a),
            items: f,
          }
    );
  },
  yz = (t, e, n, r) => {
    let o = gz(t, n, r);
    if (!o) return !1;
    let { selection: a } = t,
      { nestedList: i, nestedListPos: s, insertPos: l, items: u } = o,
      c = t.tr;
    c.delete(s, s + i.nodeSize);
    let d = c.mapping.map(l);
    return (
      c.insert(d, U.from(u)),
      c.setSelection(a.map(c.doc, c.mapping)),
      e && e(c),
      !0
    );
  },
  bz = (t, e, n) => yz(t.state, t.view.dispatch, e, n),
  PL = (t, e) =>
    st.create({
      name: `${t}BranchingDeleteKeymap`,
      priority: 101,
      addKeyboardShortcuts() {
        let n = () => bz(this.editor, t, e);
        return { Delete: n, "Mod-Delete": n };
      },
    }),
  DL = [
    [1e3, "m"],
    [900, "cm"],
    [500, "d"],
    [400, "cd"],
    [100, "c"],
    [90, "xc"],
    [50, "l"],
    [40, "xl"],
    [10, "x"],
    [9, "ix"],
    [5, "v"],
    [4, "iv"],
    [1, "i"],
  ],
  Nh = "abcdefghijklmnopqrstuvwxyz",
  _L = String.raw`\d+|[ivxlcdmIVXLCDM]+|${"[a-zA-Z]{1,2}"}`;
function Ph(t) {
  let e = t,
    n = "";
  for (let [r, o] of DL) for (; e >= r;) ((n += o), (e -= r));
  return n;
}
function Vv(t) {
  return Ph(t).toUpperCase();
}
function BL(t) {
  let e = t.toLowerCase(),
    n = 0,
    r = 0;
  for (; n < e.length;) {
    let o = !1;
    for (let [a, i] of DL)
      if (e.startsWith(i, n)) {
        ((r += a), (n += i.length), (o = !0));
        break;
      }
    if (!o) return 0;
  }
  return r;
}
function vz(t) {
  if (!/^[ivxlcdmIVXLCDM]+$/.test(t)) return !1;
  let e = BL(t);
  return e <= 0 ? !1 : (t === t.toLowerCase() ? Ph(e) : Vv(e)) === t;
}
function xz(t) {
  let e = t.toLowerCase();
  if (e.length === 1) return e.charCodeAt(0) - 97 + 1;
  if (e.length === 2) {
    let n = e.charCodeAt(0) - 97,
      r = e.charCodeAt(1) - 97;
    return (n + 1) * 26 + r + 1;
  }
  return 0;
}
function Rh(t) {
  if (t <= 26) return Nh[t - 1];
  let e = Math.floor((t - 1) / 26) - 1,
    n = (t - 1) % 26;
  return e < 0 ? Nh[n] : Nh[e] + Nh[n];
}
function Dh(t) {
  if (!(!t || /^\d+$/.test(t))) {
    if (vz(t)) return t === t.toLowerCase() ? "i" : "I";
    if (/^[a-z]{1,2}$/.test(t)) return "a";
    if (/^[A-Z]{1,2}$/.test(t)) return "A";
  }
}
function jv(t) {
  if (/^\d+$/.test(t)) return parseInt(t, 10);
  let e = Dh(t);
  if (e === "i" || e === "I") return BL(t);
  if (e === "a" || e === "A") {
    let r = xz(t);
    return r > 0 ? r : 1;
  }
  let n = parseInt(t, 10);
  return Number.isNaN(n) ? 1 : n;
}
function kz(t, e) {
  if (t === "numeric") return String(e);
  switch (t) {
    case "a":
      return Rh(e);
    case "A":
      return Rh(e).toUpperCase();
    case "i":
      return Ph(e);
    case "I":
      return Vv(e);
    default:
      return String(e);
  }
}
function Sz(t) {
  var e;
  if (t.length === 0) return !1;
  let n = (e = Dh(t[0])) !== null && e !== void 0 ? e : "numeric",
    r = jv(t[0]);
  if (r < 1) return !1;
  for (let o = 0; o < t.length; o++) {
    let a = kz(n, r + o);
    if (t[o] !== a) return !1;
  }
  return !0;
}
function wz(t) {
  return { type: Dh(t), start: jv(t) };
}
function Cz(t) {
  let { type: e, start: n } = wz(t),
    r = {};
  return (e && (r.type = e), n !== 1 && (r.start = n), r);
}
function Iz(t, e, n = ". ") {
  let r = e + 1;
  if (!t || t === "1") return `${r}${n}`;
  switch (t) {
    case "a":
      return `${Rh(r)}${n}`;
    case "A":
      return `${Rh(r).toUpperCase()}${n}`;
    case "i":
      return `${Ph(r)}${n}`;
    case "I":
      return `${Vv(r)}${n}`;
    default:
      return `${r}${n}`;
  }
}
function Ez(t) {
  return !t[0] || t[0].type === "paragraph"
    ? t
    : [{ type: "paragraph", content: [] }, ...t];
}
function Lz(t) {
  var e, n;
  let r = (e = t.content) === null || e === void 0 ? void 0 : e[0];
  return (
    r?.type === "paragraph" &&
    !(!((n = r.content) === null || n === void 0) && n.length)
  );
}
var Tz = "&nbsp;",
  EL = 1,
  Az = (t) => {
    var e;
    return ((e = t?.level) !== null && e !== void 0 ? e : EL) > EL;
  };
function Mz(t) {
  var e, n;
  let r = (e = t.tokens) === null || e === void 0 ? void 0 : e[0];
  return !!(
    t.text &&
    ((n = t.tokens) === null || n === void 0 ? void 0 : n.length) === 1 &&
    r?.type === "list" &&
    r.ordered &&
    r.raw === t.text
  );
}
function Nz(t, e) {
  return e.tokenizeInline
    ? e.parseInline(e.tokenizeInline(t))
    : e.parseInline([{ type: "text", raw: t, text: t }]);
}
var Kv = ht.create({
    name: "listItem",
    addOptions() {
      return {
        HTMLAttributes: {},
        bulletListTypeName: "bulletList",
        orderedListTypeName: "orderedList",
      };
    },
    content: "paragraph block*",
    defining: !0,
    parseHTML() {
      return [{ tag: "li" }];
    },
    renderHTML({ HTMLAttributes: t }) {
      return ["li", Oe(this.options.HTMLAttributes, t), 0];
    },
    markdownTokenName: "list_item",
    parseMarkdown: (t, e) => {
      var n;
      if (t.type !== "list_item") return [];
      let r =
          (n = e.parseBlockChildren) !== null && n !== void 0
            ? n
            : e.parseChildren,
        o = [];
      if (t.tokens && t.tokens.length > 0) {
        if (Mz(t))
          return {
            type: "listItem",
            content: [{ type: "paragraph", content: Nz(t.text || "", e) }],
          };
        let [i, ...s] = t.tokens;
        if (i.type === "heading") {
          var a;
          return {
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: e.parseInline(
                  (a = i.tokens) !== null && a !== void 0 ? a : [],
                ),
              },
              ...(s.length > 0 ? r(s) : []),
            ],
          };
        }
        if (t.tokens.some((l) => l.type === "paragraph")) o = r(t.tokens);
        else if (i.type === "text" && i.tokens && i.tokens.length > 0) {
          if (
            ((o = [{ type: "paragraph", content: e.parseInline(i.tokens) }]),
            t.tokens.length > 1)
          ) {
            let l = r(t.tokens.slice(1));
            o.push(...l);
          }
        } else o = r(t.tokens);
      }
      return (
        o.length === 0 && (o = [{ type: "paragraph", content: [] }]),
        { type: "listItem", content: Ez(o) }
      );
    },
    renderMarkdown: (t, e, n) => {
      let r = (i) => {
          if (i.parentType === "bulletList") return "- ";
          if (i.parentType === "orderedList") {
            var s, l;
            let u =
              ((s = i.meta) === null ||
              s === void 0 ||
              (s = s.parentAttrs) === null ||
              s === void 0
                ? void 0
                : s.start) || 1;
            return Iz(
              (l = i.meta) === null ||
                l === void 0 ||
                (l = l.parentAttrs) === null ||
                l === void 0
                ? void 0
                : l.type,
              u - 1 + (i.index || 0),
              ". ",
            );
          }
          return "- ";
        },
        o = uv(t, e, r, n, {
          alignNestedToPrefix: n?.parentType === "orderedList",
        });
      if (!Lz(t) || !Az(n)) return o;
      let a = r(n);
      return `${a}${Tz}${o.slice(a.length)}`;
    },
    addExtensions() {
      return [
        PL(this.name, [
          this.options.bulletListTypeName,
          this.options.orderedListTypeName,
        ]),
      ];
    },
    addKeyboardShortcuts() {
      return {
        Enter: () => this.editor.commands.splitListItem(this.name),
        Tab: () => this.editor.commands.sinkListItem(this.name),
        "Shift-Tab": () => this.editor.commands.liftListItem(this.name),
      };
    },
  }),
  Gv = (t, e) => {
    let { $from: n } = e.selection,
      r = Ft(t, e.schema),
      o = null,
      a = n.depth,
      i = n.pos,
      s = null;
    for (; a > 0 && s === null;)
      ((o = n.node(a)), o.type === r ? (s = a) : ((a -= 1), (i -= 1)));
    return s === null ? null : { $pos: e.doc.resolve(i), depth: s };
  },
  FL = (t, e) => {
    let n = Gv(t, e);
    if (!n) return !1;
    let [, r] = KI(e, t, n.$pos.pos + 4);
    return r;
  },
  Rz = (t, e, n) => {
    let { $anchor: r } = t.selection,
      o = Math.max(0, r.pos - 2),
      a = t.doc.resolve(o).node();
    return !(!a || !n.includes(a.type.name));
  },
  LL = (t, e, n) => {
    if (t.commands.undoInputRule()) return !0;
    if (t.state.selection.from !== t.state.selection.to) return !1;
    if (!Zr(t.state, e) && Rz(t.state, e, n)) {
      let { $anchor: a } = t.state.selection,
        i = t.state.doc.resolve(a.before() - 1),
        s = [];
      i.node().descendants((c, d) => {
        c.type.name === e && s.push({ node: c, pos: d });
      });
      let l = s.at(-1);
      if (!l) return !1;
      let u = t.state.doc.resolve(i.start() + l.pos + 1);
      return t
        .chain()
        .command(({ tr: c }) => {
          let d = u.end();
          return (
            c.delete(a.before(), a.after()).insert(d, a.parent),
            c.setSelection(ue.create(c.doc, d + 1)),
            !0
          );
        })
        .command(({ state: c, dispatch: d }) => (hp(c, d), !0))
        .run();
    }
    if (!Zr(t.state, e) || !JI(t.state)) return !1;
    let { $from: r } = t.state.selection,
      o = r.depth - 1;
    return r.node(o).type !== t.schema.nodes[e] || r.index(o) !== 0
      ? !1
      : t.chain().liftListItem(e).run();
  },
  Oz = (t, e) => {
    let n = FL(t, e),
      r = Gv(t, e);
    return !r || !n ? !1 : n > r.depth;
  },
  Pz = (t, e) => {
    let n = FL(t, e),
      r = Gv(t, e);
    return !r || !n ? !1 : n < r.depth;
  },
  TL = (t, e) =>
    !Zr(t.state, e) || !XI(t.state, e) || !t.state.selection.empty
      ? !1
      : Oz(e, t.state)
        ? t
            .chain()
            .focus(t.state.selection.from + 4)
            .lift(e)
            .joinBackward()
            .run()
        : Pz(e, t.state)
          ? t.commands.command(({ state: n, dispatch: r }) => mp(n, r))
          : t.commands.joinItemForward(),
  Dz = (t, e, n) => {
    let { state: r } = t,
      { selection: o } = r;
    if (!o.empty) return !1;
    let { $from: a } = o;
    if (a.parentOffset !== 0 || !a.parent.isTextblock || Zr(r, e)) return !1;
    let i = GI(a);
    if (!i || !n.includes(i.type.name)) return !1;
    let s = i.lastChild;
    if (!s || s.type.name !== e) return !1;
    let l = a.parent;
    if (!s.canReplace(s.childCount, s.childCount, U.from(l))) return !1;
    let u = a.before(),
      c = a.after(),
      d = u - 2;
    return t.commands.command(
      ({ tr: f, dispatch: p }) => (
        p &&
          (f.delete(u, c).insert(d, U.from(l)),
          f.setSelection(ue.create(f.doc, d + 1)),
          f.scrollIntoView()),
        !0
      ),
    );
  };
var Xv = st.create({
    name: "listKeymap",
    addOptions() {
      return {
        listTypes: [
          { itemName: "listItem", wrapperNames: ["bulletList", "orderedList"] },
          { itemName: "taskItem", wrapperNames: ["taskList"] },
        ],
      };
    },
    addKeyboardShortcuts() {
      return {
        Delete: ({ editor: t }) => {
          let e = !1;
          return (
            this.options.listTypes.forEach(({ itemName: n }) => {
              t.state.schema.nodes[n] !== void 0 && TL(t, n) && (e = !0);
            }),
            e
          );
        },
        "Mod-Delete": ({ editor: t }) => {
          let e = !1;
          return (
            this.options.listTypes.forEach(({ itemName: n }) => {
              t.state.schema.nodes[n] !== void 0 && TL(t, n) && (e = !0);
            }),
            e
          );
        },
        Backspace: ({ editor: t }) => {
          let e = !1;
          return (
            this.options.listTypes.forEach(
              ({ itemName: n, wrapperNames: r }) => {
                t.state.schema.nodes[n] !== void 0 && LL(t, n, r) && (e = !0);
              },
            ),
            e
          );
        },
        "Mod-Backspace": ({ editor: t }) => {
          let e = !1;
          return (
            this.options.listTypes.forEach(
              ({ itemName: n, wrapperNames: r }) => {
                t.state.schema.nodes[n] !== void 0 && LL(t, n, r) && (e = !0);
              },
            ),
            e
          );
        },
        Tab: ({ editor: t }) => {
          for (let { itemName: e, wrapperNames: n } of this.options.listTypes)
            if (t.state.schema.nodes[e] !== void 0 && Dz(t, e, n)) return !0;
          return !1;
        },
      };
    },
  }),
  Oh = new RegExp(`^(\\s*)(${_L})([.)])\\s+(.*)$`),
  _z = /^\s/,
  bl = {
    heading: /^#{1,6}(?:\s|$)/,
    bulletItem: /^[-+*]\s+/,
    codeFence: /^(?:```|~~~)/,
    blockMath: /^\$\$/,
    thematicBreak: /^(?:(?:-[ \t]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})$/,
  };
function Bz(t) {
  return Oh.test(t.trimStart());
}
function Fz(t) {
  let e = t.trimStart();
  return (
    bl.bulletItem.test(e) ||
    Bz(e) ||
    bl.heading.test(e) ||
    (bl.thematicBreak.test(e) && !e.startsWith("-")) ||
    /^>\s?/.test(e) ||
    bl.codeFence.test(e) ||
    bl.blockMath.test(e)
  );
}
function zz(t) {
  return Object.values(bl).some((e) => e.test(t));
}
function Uz(t) {
  let e = [],
    n = [],
    r = !1;
  return (
    t.forEach((o) => {
      if (r) {
        n.push(o);
        return;
      }
      if (o.trim() === "") {
        ((r = !0), n.push(o));
        return;
      }
      if (e.length > 0 && Fz(o)) {
        ((r = !0), n.push(o));
        return;
      }
      e.push(o);
    }),
    { paragraphLines: e, blockLines: n }
  );
}
function AL(t) {
  let e = [],
    n = 0,
    r = 0;
  for (; n < t.length;) {
    let o = t[n],
      a = o.match(Oh);
    if (!a) break;
    let [, i, s, l, u] = a,
      c = i.length,
      d = parseInt(s, 10),
      f = isNaN(d) ? Dh(s) : void 0,
      p = isNaN(d) ? jv(s) : d,
      h = [u],
      m = n + 1,
      b = [o],
      g = !1;
    for (; m < t.length;) {
      let v = t[m];
      if (v.match(Oh)) break;
      if (v.trim() === "") (b.push(v), h.push(""), (g = !0), (m += 1));
      else if (v.match(_z)) {
        let x = v.length - v.trimStart().length,
          S = c + s.length + 1;
        (b.push(v), h.push(v.slice(Math.min(x, S))), (m += 1));
      } else {
        if (g || zz(v)) break;
        (b.push(v), h.push(v), (m += 1));
      }
    }
    (e.push({
      indent: c,
      number: p,
      type: f,
      content: h
        .join(
          `
`,
        )
        .trim(),
      contentLines: h,
      raw: b.join(`
`),
    }),
      (r = m),
      (n = m));
  }
  return [e, r];
}
var Hz = new RegExp(`^(${_L})([.)])\\s+(.+)$`);
function $z(t) {
  let e = t
    .split(
      `
`,
    )
    .filter((r) => r.trim().length > 0);
  if (e.length === 0) return null;
  let n = [];
  for (let r of e) {
    let o = r.trim().match(Hz);
    if (!o) return null;
    n.push({ marker: o[1], content: o[3] });
  }
  return Sz(n.map((r) => r.marker))
    ? {
        type: "orderedList",
        attrs: Cz(n[0].marker),
        content: n.map((r) => ({
          type: "listItem",
          content: [
            { type: "paragraph", content: [{ type: "text", text: r.content }] },
          ],
        })),
      }
    : null;
}
function zL(t, e, n) {
  let r = [],
    o = 0;
  for (; o < t.length;) {
    let a = t[o];
    if (a.indent === e) {
      let { paragraphLines: i, blockLines: s } = Uz(a.contentLines),
        l = i
          .join(
            `
`,
          )
          .trim(),
        u = [];
      l && u.push({ type: "paragraph", raw: l, tokens: n.inlineTokens(l) });
      let c = s
        .join(
          `
`,
        )
        .trim();
      if (c) {
        let p = n.blockTokens(c);
        u.push(...p);
      }
      let d = o + 1,
        f = [];
      for (; d < t.length && t[d].indent > e;) (f.push(t[d]), (d += 1));
      if (f.length > 0) {
        let p = zL(f, Math.min(...f.map((h) => h.indent)), n);
        u.push({
          type: "list",
          ordered: !0,
          start: f[0].number,
          typeMarker: f[0].type,
          items: p,
          raw: f.map((h) => h.raw).join(`
`),
        });
      }
      (r.push({ type: "list_item", raw: a.raw, tokens: u }), (o = d));
    } else o += 1;
  }
  return r;
}
function qz(t, e) {
  return t.map((n) => {
    if (n.type !== "list_item") return e.parseChildren([n])[0];
    let r = [];
    return (
      n.tokens &&
        n.tokens.length > 0 &&
        n.tokens.forEach((o) => {
          if (
            o.type === "paragraph" ||
            o.type === "list" ||
            o.type === "blockquote" ||
            o.type === "code"
          )
            r.push(...e.parseChildren([o]));
          else if (o.type === "text" && o.tokens) {
            let a = e.parseChildren([o]);
            r.push({ type: "paragraph", content: a });
          } else {
            let a = e.parseChildren([o]);
            a.length > 0 && r.push(...a);
          }
        }),
      { type: "listItem", content: r }
    );
  });
}
var Wz = 64;
function ML(t, e) {
  let n = [],
    r = 0;
  for (; n.length < e;) {
    let o = t.indexOf(
      `
`,
      r,
    );
    if (o === -1) return (n.push(t.slice(r)), n);
    (n.push(t.slice(r, o)), (r = o + 1));
  }
  return n;
}
function Vz(t) {
  let e = t.indexOf(`
`),
    n = e === -1 ? t : t.slice(0, e);
  if (!Oh.test(n)) return [[], 0, []];
  let r = Wz,
    o = ML(t, r),
    a = AL(o);
  for (; a[1] === o.length && o.length === r;)
    ((r *= 2), (o = ML(t, r)), (a = AL(o)));
  return [a[0], a[1], o];
}
var jz = "listItem",
  NL = "textStyle",
  RL = /^(\d+)\.\s$/;
function OL(t) {
  let e = t.match(/list-style-type\s*:\s*([^;]+)/i);
  if (!e) return null;
  switch (e[1].trim().toLowerCase()) {
    case "upper-roman":
      return "I";
    case "lower-roman":
      return "i";
    case "upper-alpha":
    case "upper-latin":
      return "A";
    case "lower-alpha":
    case "lower-latin":
      return "a";
    default:
      return null;
  }
}
var Jv = ht.create({
    name: "orderedList",
    addOptions() {
      return {
        itemTypeName: "listItem",
        HTMLAttributes: {},
        keepMarks: !1,
        keepAttributes: !1,
      };
    },
    group: "block list",
    content() {
      return `${this.options.itemTypeName}+`;
    },
    addAttributes() {
      return {
        start: {
          default: 1,
          parseHTML: (t) =>
            t.hasAttribute("start")
              ? parseInt(t.getAttribute("start") || "", 10)
              : 1,
        },
        type: {
          default: null,
          parseHTML: (t) => {
            let e = t.getAttribute("type");
            if (e) return e;
            let n = t.getAttribute("style");
            if (n) {
              let o = OL(n);
              if (o) return o;
            }
            let r = t.querySelector("li");
            if (r) {
              let o = r.getAttribute("style");
              if (o) {
                let a = OL(o);
                if (a) return a;
              }
            }
            return null;
          },
        },
      };
    },
    parseHTML() {
      return [{ tag: "ol" }];
    },
    renderHTML({ HTMLAttributes: t }) {
      let { start: e, type: n, ...r } = t,
        o = Oe(this.options.HTMLAttributes, r);
      return (
        e !== 1 && (o.start = e),
        n && n !== "1" && (o.type = n),
        ["ol", o, 0]
      );
    },
    markdownTokenName: "list",
    parseMarkdown: (t, e) => {
      if (t.type !== "list" || !t.ordered) return [];
      let n = t.start || 1,
        r = t.typeMarker,
        o = t.items ? qz(t.items, e) : [],
        a = {};
      return (
        n !== 1 && (a.start = n),
        r && (a.type = r),
        Object.keys(a).length > 0
          ? { type: "orderedList", attrs: a, content: o }
          : { type: "orderedList", content: o }
      );
    },
    renderMarkdown: (t, e) =>
      t.content
        ? e.renderChildren(
            t.content,
            `
`,
          )
        : "",
    markdownTokenizer: {
      name: "orderedList",
      level: "block",
      start: () => -1,
      tokenize: (t, e, n) => {
        var r, o;
        let [a, i, s] = Vz(t);
        if (a.length === 0) return;
        let l = zL(a, a[0].indent, n);
        if (l.length !== 0)
          return {
            type: "list",
            ordered: !0,
            start:
              ((r = a[0]) === null || r === void 0 ? void 0 : r.number) || 1,
            typeMarker: (o = a[0]) === null || o === void 0 ? void 0 : o.type,
            items: l,
            raw: s.slice(0, i).join(`
`),
          };
      },
    },
    markdownOptions: { indentsContent: !0 },
    addCommands() {
      return {
        toggleOrderedList:
          () =>
          ({ commands: t, chain: e }) =>
            this.options.keepAttributes
              ? e()
                  .toggleList(
                    this.name,
                    this.options.itemTypeName,
                    this.options.keepMarks,
                  )
                  .updateAttributes(jz, this.editor.getAttributes(NL))
                  .run()
              : t.toggleList(
                  this.name,
                  this.options.itemTypeName,
                  this.options.keepMarks,
                ),
      };
    },
    addKeyboardShortcuts() {
      return { "Mod-Shift-7": () => this.editor.commands.toggleOrderedList() };
    },
    addProseMirrorPlugins() {
      return [
        new Ae({
          props: {
            handlePaste: (t, e) => {
              var n, r;
              let o =
                (n = e.clipboardData) === null || n === void 0
                  ? void 0
                  : n.getData("text/html");
              if (o?.trim()) return !1;
              let a =
                (r = e.clipboardData) === null || r === void 0
                  ? void 0
                  : r.getData("text/plain");
              if (!a) return !1;
              let i = $z(a);
              if (!i) return !1;
              try {
                let s = t.state.schema.nodeFromJSON(i),
                  l = t.state.tr.replaceSelectionWith(s);
                return (t.dispatch(l), !0);
              } catch {
                return !1;
              }
            },
          },
        }),
      ];
    },
    addInputRules() {
      let t = (n, r) =>
          (!r.attrs.type || r.attrs.type === "1") &&
          r.childCount + r.attrs.start === +n[1],
        e = Ra({
          find: RL,
          type: this.type,
          getAttributes: (n) => ({ start: +n[1] }),
          joinPredicate: t,
        });
      return (
        (this.options.keepMarks || this.options.keepAttributes) &&
          (e = Ra({
            find: RL,
            type: this.type,
            keepMarks: this.options.keepMarks,
            keepAttributes: this.options.keepAttributes,
            getAttributes: (n) => ({
              start: +n[1],
              ...this.editor.getAttributes(NL),
            }),
            joinPredicate: t,
            editor: this.editor,
          })),
        [e]
      );
    },
  }),
  Kz = /^\s*(\[([( |x])?\])\s$/,
  Gz =
    "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0",
  Xz = (t, e, n) => {
    var r;
    return (
      (n == null || (r = n.checkboxLabel) === null || r === void 0
        ? void 0
        : r.call(n, t, e)) ||
      `Task item checkbox for ${t.textContent || "empty task item"}`
    );
  },
  Jz = ht.create({
    name: "taskItem",
    addOptions() {
      return {
        nested: !1,
        HTMLAttributes: {},
        taskListTypeName: "taskList",
        a11y: void 0,
      };
    },
    content() {
      return this.options.nested ? "paragraph block*" : "paragraph+";
    },
    defining: !0,
    addAttributes() {
      return {
        checked: {
          default: !1,
          keepOnSplit: !1,
          parseHTML: (t) => {
            let e = t.getAttribute("data-checked");
            return e === "" || e === "true";
          },
          renderHTML: (t) => ({ "data-checked": t.checked }),
        },
      };
    },
    parseHTML() {
      return [
        {
          tag: `li[data-type="${this.name}"]`,
          priority: 51,
          contentElement: (t) => {
            var e;
            return (e = t.querySelector("div")) !== null && e !== void 0
              ? e
              : t;
          },
        },
      ];
    },
    renderHTML({ node: t, HTMLAttributes: e }) {
      return [
        "li",
        Oe(this.options.HTMLAttributes, e, { "data-type": this.name }),
        [
          "label",
          [
            "input",
            { type: "checkbox", checked: t.attrs.checked ? "checked" : null },
          ],
          ["span"],
        ],
        ["div", 0],
      ];
    },
    parseMarkdown: (t, e) => {
      let n = [];
      if (
        (t.tokens && t.tokens.length > 0
          ? n.push(e.createNode("paragraph", {}, e.parseInline(t.tokens)))
          : t.text
            ? n.push(
                e.createNode("paragraph", {}, [
                  e.createNode("text", { text: t.text }),
                ]),
              )
            : n.push(e.createNode("paragraph", {}, [])),
        t.nestedTokens && t.nestedTokens.length > 0)
      ) {
        let r = e.parseChildren(t.nestedTokens);
        n.push(...r);
      }
      return e.createNode("taskItem", { checked: t.checked || !1 }, n);
    },
    renderMarkdown: (t, e) => {
      var n;
      let r = `- [${!((n = t.attrs) === null || n === void 0) && n.checked ? "x" : " "}] `;
      return uv(t, e, r, void 0, { indentMainContent: !0 });
    },
    addExtensions() {
      return this.options.nested
        ? [PL(this.name, [this.options.taskListTypeName])]
        : [];
    },
    addKeyboardShortcuts() {
      let t = {
        Enter: () => this.editor.commands.splitListItem(this.name),
        "Shift-Tab": () => this.editor.commands.liftListItem(this.name),
      };
      return this.options.nested
        ? { ...t, Tab: () => this.editor.commands.sinkListItem(this.name) }
        : t;
    },
    addNodeView() {
      return ({ node: t, HTMLAttributes: e, getPos: n, editor: r }) => {
        let o = document.createElement("li"),
          a = document.createElement("label"),
          i = document.createElement("span"),
          s = document.createElement("input"),
          l = document.createElement("div");
        i.style.cssText = Gz;
        let u = (d) => {
          let f = Xz(d, d.attrs.checked, this.options.a11y);
          (s.setAttribute("aria-label", f), (i.textContent = f));
        };
        (u(t),
          (a.contentEditable = "false"),
          (s.type = "checkbox"),
          s.addEventListener("mousedown", (d) => d.preventDefault()),
          s.addEventListener("change", (d) => {
            if (!r.isEditable && !this.options.onReadOnlyChecked) {
              s.checked = !s.checked;
              return;
            }
            let { checked: f } = d.target;
            (r.isEditable &&
              typeof n == "function" &&
              r
                .chain()
                .focus(void 0, { scrollIntoView: !1 })
                .command(({ tr: p }) => {
                  let h = n();
                  if (typeof h != "number") return !1;
                  let m = p.doc.nodeAt(h);
                  return (
                    p.setNodeMarkup(h, void 0, { ...m?.attrs, checked: f }),
                    !0
                  );
                })
                .run(),
              !r.isEditable &&
                this.options.onReadOnlyChecked &&
                (this.options.onReadOnlyChecked(t, f) ||
                  (s.checked = !s.checked)));
          }),
          Object.entries(this.options.HTMLAttributes).forEach(([d, f]) => {
            o.setAttribute(d, f);
          }),
          (o.dataset.checked = t.attrs.checked),
          (s.checked = t.attrs.checked),
          a.append(s, i),
          o.append(a, l),
          Object.entries(e).forEach(([d, f]) => {
            o.setAttribute(d, f);
          }));
        let c = new Set(Object.keys(e));
        return {
          dom: o,
          contentDOM: l,
          update: (d) => {
            if (d.type !== this.type) return !1;
            ((o.dataset.checked = d.attrs.checked),
              (s.checked = d.attrs.checked),
              u(d));
            let f = r.extensionManager.attributes,
              p = Na(d, f),
              h = new Set(Object.keys(p)),
              m = this.options.HTMLAttributes;
            return (
              c.forEach((b) => {
                h.has(b) ||
                  (b in m ? o.setAttribute(b, m[b]) : o.removeAttribute(b));
              }),
              Object.entries(p).forEach(([b, g]) => {
                g == null
                  ? b in m
                    ? o.setAttribute(b, m[b])
                    : o.removeAttribute(b)
                  : o.setAttribute(b, g);
              }),
              (c = h),
              !0
            );
          },
        };
      };
    },
    addInputRules() {
      return [
        Ra({
          find: Kz,
          type: this.type,
          getAttributes: (t) => ({ checked: t[t.length - 1] === "x" }),
        }),
      ];
    },
  }),
  Qz = ht.create({
    name: "taskList",
    addOptions() {
      return { itemTypeName: "taskItem", HTMLAttributes: {} };
    },
    group: "block list",
    content() {
      return `${this.options.itemTypeName}+`;
    },
    parseHTML() {
      return [{ tag: `ul[data-type="${this.name}"]`, priority: 51 }];
    },
    renderHTML({ HTMLAttributes: t }) {
      return [
        "ul",
        Oe(this.options.HTMLAttributes, t, { "data-type": this.name }),
        0,
      ];
    },
    parseMarkdown: (t, e) =>
      e.createNode("taskList", {}, e.parseChildren(t.items || [])),
    renderMarkdown: (t, e) =>
      t.content
        ? e.renderChildren(
            t.content,
            `
`,
          )
        : "",
    markdownTokenizer: {
      name: "taskList",
      level: "block",
      start(t) {
        var e;
        let n =
          (e = t.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)) === null || e === void 0
            ? void 0
            : e.index;
        return n !== void 0 ? n : -1;
      },
      tokenize(t, e, n) {
        let r = (a) => {
            let i = cv(
              a,
              {
                itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
                extractItemData: (s) => ({
                  indentLevel: s[1].length,
                  mainContent: s[4],
                  checked: s[3].toLowerCase() === "x",
                }),
                createToken: (s, l) => ({
                  type: "taskItem",
                  raw: "",
                  mainContent: s.mainContent,
                  indentLevel: s.indentLevel,
                  checked: s.checked,
                  text: s.mainContent,
                  tokens: n.inlineTokens(s.mainContent),
                  nestedTokens: l,
                }),
                customNestedParser: r,
              },
              n,
            );
            if (i) {
              let s = { type: "taskList", raw: i.raw, items: i.items },
                l = a.slice(i.raw.length);
              return l.trim() ? [s, ...n.blockTokens(l)] : [s];
            }
            return n.blockTokens(a);
          },
          o = cv(
            t,
            {
              itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
              extractItemData: (a) => ({
                indentLevel: a[1].length,
                mainContent: a[4],
                checked: a[3].toLowerCase() === "x",
              }),
              createToken: (a, i) => ({
                type: "taskItem",
                raw: "",
                mainContent: a.mainContent,
                indentLevel: a.indentLevel,
                checked: a.checked,
                text: a.mainContent,
                tokens: n.inlineTokens(a.mainContent),
                nestedTokens: i,
              }),
              customNestedParser: r,
            },
            n,
          );
        if (o) return { type: "taskList", raw: o.raw, items: o.items };
      },
    },
    markdownOptions: { indentsContent: !0 },
    addCommands() {
      return {
        toggleTaskList:
          () =>
          ({ commands: t }) =>
            t.toggleList(this.name, this.options.itemTypeName),
      };
    },
    addKeyboardShortcuts() {
      return { "Mod-Shift-9": () => this.editor.commands.toggleTaskList() };
    },
  }),
  j7 = st.create({
    name: "listKit",
    addExtensions() {
      let t = [];
      return (
        this.options.bulletList !== !1 &&
          t.push(Wv.configure(this.options.bulletList)),
        this.options.listItem !== !1 &&
          t.push(Kv.configure(this.options.listItem)),
        this.options.listKeymap !== !1 &&
          t.push(Xv.configure(this.options.listKeymap)),
        this.options.orderedList !== !1 &&
          t.push(Jv.configure(this.options.orderedList)),
        this.options.taskItem !== !1 &&
          t.push(Jz.configure(this.options.taskItem)),
        this.options.taskList !== !1 &&
          t.push(Qz.configure(this.options.taskList)),
        t
      );
    },
  });
var _h = "&nbsp;",
  Qv = "\xA0",
  UL = ht.create({
    name: "paragraph",
    priority: 1e3,
    addOptions() {
      return { HTMLAttributes: {} };
    },
    group: "block",
    content: "inline*",
    parseHTML() {
      return [{ tag: "p" }];
    },
    renderHTML({ HTMLAttributes: t }) {
      return ["p", Oe(this.options.HTMLAttributes, t), 0];
    },
    parseMarkdown: (t, e) => {
      let n = t.tokens || [];
      if (n.length === 1 && n[0].type === "image")
        return e.parseChildren([n[0]]);
      let r = e.parseInline(n);
      return n.length === 1 &&
        n[0].type === "text" &&
        (n[0].raw === _h ||
          n[0].text === _h ||
          n[0].raw === Qv ||
          n[0].text === Qv) &&
        r.length === 1 &&
        r[0].type === "text" &&
        (r[0].text === _h || r[0].text === Qv)
        ? e.createNode("paragraph", void 0, [])
        : e.createNode("paragraph", void 0, r);
    },
    renderMarkdown: (t, e, n) => {
      if (!t) return "";
      let r = Array.isArray(t.content) ? t.content : [];
      if (r.length === 0) {
        var o, a;
        let i = Array.isArray(
          n == null || (o = n.previousNode) === null || o === void 0
            ? void 0
            : o.content,
        )
          ? n.previousNode.content
          : [];
        return (n == null || (a = n.previousNode) === null || a === void 0
          ? void 0
          : a.type) === "paragraph" && i.length === 0
          ? _h
          : "";
      }
      return e.renderChildren(r);
    },
    addCommands() {
      return {
        setParagraph:
          () =>
          ({ commands: t }) =>
            t.setNode(this.name),
      };
    },
    addKeyboardShortcuts() {
      return { "Mod-Alt-0": () => this.editor.commands.setParagraph() };
    },
  });
var Yz = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/,
  Zz = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g,
  HL = nr.create({
    name: "strike",
    addOptions() {
      return { HTMLAttributes: {} };
    },
    parseHTML() {
      return [
        { tag: "s" },
        { tag: "del" },
        { tag: "strike" },
        {
          style: "text-decoration",
          consuming: !1,
          getAttrs: (t) => (t.includes("line-through") ? {} : !1),
        },
      ];
    },
    renderHTML({ HTMLAttributes: t }) {
      return ["s", Oe(this.options.HTMLAttributes, t), 0];
    },
    markdownTokenName: "del",
    parseMarkdown: (t, e) =>
      e.applyMark("strike", e.parseInline(t.tokens || [])),
    renderMarkdown: (t, e) => `~~${e.renderChildren(t)}~~`,
    addCommands() {
      return {
        setStrike:
          () =>
          ({ commands: t }) =>
            t.setMark(this.name),
        toggleStrike:
          () =>
          ({ commands: t }) =>
            t.toggleMark(this.name),
        unsetStrike:
          () =>
          ({ commands: t }) =>
            t.unsetMark(this.name),
      };
    },
    addKeyboardShortcuts() {
      return { "Mod-Shift-s": () => this.editor.commands.toggleStrike() };
    },
    addInputRules() {
      return [vr({ find: Yz, type: this.type })];
    },
    addPasteRules() {
      return [rr({ find: Zz, type: this.type })];
    },
  });
var $L = ht.create({
  name: "text",
  group: "inline",
  parseMarkdown: (t) => ({ type: "text", text: t.text || "" }),
  renderMarkdown: (t) => t.text || "",
});
var qL = nr.create({
  name: "underline",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "u" },
      {
        style: "text-decoration",
        consuming: !1,
        getAttrs: (t) => (t.includes("underline") ? {} : !1),
      },
    ];
  },
  renderHTML({ HTMLAttributes: t }) {
    return ["u", Oe(this.options.HTMLAttributes, t), 0];
  },
  parseMarkdown(t, e) {
    return e.applyMark(this.name || "underline", e.parseInline(t.tokens || []));
  },
  renderMarkdown(t, e) {
    return `<u>${e.renderChildren(t)}</u>`;
  },
  markdownTokenizer: {
    name: "underline",
    level: "inline",
    start(t) {
      return t.toLowerCase().indexOf("<u>");
    },
    tokenize(t, e, n) {
      if (!/^<u>/i.test(t)) return;
      let r = /\\[\s\S]|`+|<\/u>/gi;
      r.lastIndex = 3;
      let o = r.exec(t);
      for (; o;) {
        if (o[0].startsWith("`")) {
          let a = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/.exec(t.slice(o.index));
          a && (r.lastIndex = o.index + a[0].length);
        } else if (!o[0].startsWith("\\")) {
          let a = t.slice(3, o.index);
          return a
            ? {
                type: "underline",
                raw: t.slice(0, r.lastIndex),
                text: a,
                tokens: n.inlineTokens(a),
              }
            : void 0;
        }
        o = r.exec(t);
      }
    },
  },
  addCommands() {
    return {
      setUnderline:
        () =>
        ({ commands: t }) =>
          t.setMark(this.name),
      toggleUnderline:
        () =>
        ({ commands: t }) =>
          t.toggleMark(this.name),
      unsetUnderline:
        () =>
        ({ commands: t }) =>
          t.unsetMark(this.name),
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-u": () => this.editor.commands.toggleUnderline(),
      "Mod-U": () => this.editor.commands.toggleUnderline(),
    };
  },
});
function WL(t = {}) {
  return new Ae({
    view(e) {
      return new Yv(e, t);
    },
  });
}
var Yv = class {
  constructor(e, n) {
    var r;
    ((this.editorView = e),
      (this.cursorPos = null),
      (this.element = null),
      (this.timeout = -1),
      (this.lastDragEvent = null),
      (this.width = (r = n.width) !== null && r !== void 0 ? r : 1),
      (this.color = n.color === !1 ? void 0 : n.color || "black"),
      (this.class = n.class),
      (this.handlers = ["dragover", "dragend", "drop", "dragleave"].map((o) => {
        let a = (i) => {
          this[o](i);
        };
        return (e.dom.addEventListener(o, a), { name: o, handler: a });
      })));
  }
  destroy() {
    (this.setCursor(null),
      this.handlers.forEach(({ name: e, handler: n }) =>
        this.editorView.dom.removeEventListener(e, n),
      ));
  }
  update(e, n) {
    if (this.cursorPos != null && n.doc != e.state.doc)
      if (this.lastDragEvent) {
        let r = this.computeTarget(this.lastDragEvent);
        r == this.cursorPos ? this.updateOverlay() : this.setCursor(r);
      } else this.updateOverlay();
  }
  setCursor(e) {
    e != this.cursorPos &&
      ((this.cursorPos = e),
      e == null
        ? (this.element.parentNode.removeChild(this.element),
          (this.element = null))
        : this.updateOverlay());
  }
  updateOverlay() {
    let e = this.editorView.state.doc.resolve(this.cursorPos),
      n = !e.parent.inlineContent,
      r,
      o = this.editorView.dom,
      a = o.getBoundingClientRect(),
      i = a.width / o.offsetWidth,
      s = a.height / o.offsetHeight;
    if (n) {
      let d = e.nodeBefore,
        f = e.nodeAfter;
      if (d || f) {
        let p = this.editorView.nodeDOM(this.cursorPos - (d ? d.nodeSize : 0));
        if (p) {
          let h = p.getBoundingClientRect(),
            m = d ? h.bottom : h.top;
          d &&
            f &&
            (m =
              (m +
                this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect()
                  .top) /
              2);
          let b = (this.width / 2) * s;
          r = { left: h.left, right: h.right, top: m - b, bottom: m + b };
        }
      }
    }
    if (!r) {
      let d = this.editorView.coordsAtPos(this.cursorPos),
        f = (this.width / 2) * i;
      r = { left: d.left - f, right: d.left + f, top: d.top, bottom: d.bottom };
    }
    let l = this.editorView.dom.offsetParent;
    (this.element ||
      ((this.element = l.appendChild(document.createElement("div"))),
      this.class && (this.element.className = this.class),
      (this.element.style.cssText =
        "position: absolute; z-index: 50; pointer-events: none;"),
      this.color && (this.element.style.backgroundColor = this.color)),
      this.element.classList.toggle("prosemirror-dropcursor-block", n),
      this.element.classList.toggle("prosemirror-dropcursor-inline", !n));
    let u, c;
    if (!l || (l == document.body && getComputedStyle(l).position == "static"))
      ((u = -pageXOffset), (c = -pageYOffset));
    else {
      let d = l.getBoundingClientRect(),
        f = d.width / l.offsetWidth,
        p = d.height / l.offsetHeight;
      ((u = d.left - l.scrollLeft * f), (c = d.top - l.scrollTop * p));
    }
    ((this.element.style.left = (r.left - u) / i + "px"),
      (this.element.style.top = (r.top - c) / s + "px"),
      (this.element.style.width = (r.right - r.left) / i + "px"),
      (this.element.style.height = (r.bottom - r.top) / s + "px"));
  }
  scheduleRemoval(e) {
    (clearTimeout(this.timeout),
      (this.timeout = setTimeout(() => this.setCursor(null), e)));
  }
  computeTarget(e) {
    let n = this.editorView.posAtCoords({ left: e.clientX, top: e.clientY }),
      r = n && n.inside >= 0 && this.editorView.state.doc.nodeAt(n.inside),
      o = r && r.type.spec.disableDropCursor,
      a = typeof o == "function" ? o(this.editorView, n, e) : o;
    if (!n || a) return null;
    let i = n.pos;
    if (this.editorView.dragging && this.editorView.dragging.slice) {
      let s = up(this.editorView.state.doc, i, this.editorView.dragging.slice);
      s != null && (i = s);
    }
    return i;
  }
  dragover(e) {
    if (!this.editorView.editable) return;
    this.lastDragEvent = e;
    let n = this.computeTarget(e);
    n != null && (this.setCursor(n), this.scheduleRemoval(5e3));
  }
  dragend() {
    this.scheduleRemoval(20);
  }
  drop() {
    this.scheduleRemoval(20);
  }
  dragleave(e) {
    this.editorView.dom.contains(e.relatedTarget) || this.setCursor(null);
  }
};
var gn = class t extends ke {
  constructor(e) {
    super(e, e);
  }
  map(e, n) {
    let r = e.resolve(n.map(this.head));
    return t.valid(r) ? new t(r) : ke.near(r);
  }
  content() {
    return re.empty;
  }
  eq(e) {
    return e instanceof t && e.head == this.head;
  }
  toJSON() {
    return { type: "gapcursor", pos: this.head };
  }
  static fromJSON(e, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for GapCursor.fromJSON");
    return new t(e.resolve(n.pos));
  }
  getBookmark() {
    return new Zv(this.anchor);
  }
  static valid(e) {
    let n = e.parent;
    if (n.inlineContent || !eU(e) || !tU(e)) return !1;
    let r = n.type.spec.allowGapCursor;
    if (r != null) return r;
    let o = n.contentMatchAt(e.index()).defaultType;
    return o && o.isTextblock;
  }
  static findGapCursorFrom(e, n, r = !1) {
    e: for (;;) {
      if (!r && t.valid(e)) return e;
      let o = e.pos,
        a = null;
      for (let i = e.depth; ; i--) {
        let s = e.node(i);
        if (n > 0 ? e.indexAfter(i) < s.childCount : e.index(i) > 0) {
          a = s.child(n > 0 ? e.indexAfter(i) : e.index(i) - 1);
          break;
        } else if (i == 0) return null;
        o += n;
        let l = e.doc.resolve(o);
        if (t.valid(l)) return l;
      }
      for (;;) {
        let i = n > 0 ? a.firstChild : a.lastChild;
        if (!i) {
          if (a.isAtom && !a.isText && !pe.isSelectable(a)) {
            ((e = e.doc.resolve(o + a.nodeSize * n)), (r = !1));
            continue e;
          }
          break;
        }
        ((a = i), (o += n));
        let s = e.doc.resolve(o);
        if (t.valid(s)) return s;
      }
      return null;
    }
  }
};
gn.prototype.visible = !1;
gn.findFrom = gn.findGapCursorFrom;
ke.jsonID("gapcursor", gn);
var Zv = class t {
  constructor(e) {
    this.pos = e;
  }
  map(e) {
    return new t(e.map(this.pos));
  }
  resolve(e) {
    let n = e.resolve(this.pos);
    return gn.valid(n) ? new gn(n) : ke.near(n);
  }
};
function VL(t) {
  return t.isAtom || t.spec.isolating || t.spec.createGapCursor;
}
function eU(t) {
  for (let e = t.depth; e >= 0; e--) {
    let n = t.index(e),
      r = t.node(e);
    if (n == 0) {
      if (r.type.spec.isolating) return !0;
      continue;
    }
    for (let o = r.child(n - 1); ; o = o.lastChild) {
      if ((o.childCount == 0 && !o.inlineContent) || VL(o.type)) return !0;
      if (o.inlineContent) return !1;
    }
  }
  return !0;
}
function tU(t) {
  for (let e = t.depth; e >= 0; e--) {
    let n = t.indexAfter(e),
      r = t.node(e);
    if (n == r.childCount) {
      if (r.type.spec.isolating) return !0;
      continue;
    }
    for (let o = r.child(n); ; o = o.firstChild) {
      if ((o.childCount == 0 && !o.inlineContent) || VL(o.type)) return !0;
      if (o.inlineContent) return !1;
    }
  }
  return !0;
}
function jL() {
  return new Ae({
    props: {
      decorations: aU,
      createSelectionBetween(t, e, n) {
        return e.pos == n.pos && gn.valid(n) ? new gn(n) : null;
      },
      handleClick: rU,
      handleKeyDown: nU,
      handleDOMEvents: { beforeinput: oU },
    },
  });
}
var nU = Vb({
  ArrowLeft: Bh("horiz", -1),
  ArrowRight: Bh("horiz", 1),
  ArrowUp: Bh("vert", -1),
  ArrowDown: Bh("vert", 1),
});
function Bh(t, e) {
  let n = t == "vert" ? (e > 0 ? "down" : "up") : e > 0 ? "right" : "left";
  return function (r, o, a) {
    let i = r.selection,
      s = e > 0 ? i.$to : i.$from,
      l = i.empty;
    if (i instanceof ue) {
      if (!a.endOfTextblock(n) || s.depth == 0) return !1;
      ((l = !1), (s = r.doc.resolve(e > 0 ? s.after() : s.before())));
    }
    let u = gn.findGapCursorFrom(s, e, l);
    return u ? (o && o(r.tr.setSelection(new gn(u))), !0) : !1;
  };
}
function rU(t, e, n) {
  if (!t || !t.editable) return !1;
  let r = t.state.doc.resolve(e);
  if (!gn.valid(r)) return !1;
  let o = t.posAtCoords({ left: n.clientX, top: n.clientY });
  return o && o.inside > -1 && pe.isSelectable(t.state.doc.nodeAt(o.inside))
    ? !1
    : (t.dispatch(t.state.tr.setSelection(new gn(r))), !0);
}
function oU(t, e) {
  if (
    e.inputType != "insertCompositionText" ||
    !(t.state.selection instanceof gn)
  )
    return !1;
  let { $from: n } = t.state.selection,
    r = n.parent
      .contentMatchAt(n.index())
      .findWrapping(t.state.schema.nodes.text);
  if (!r) return !1;
  let o = U.empty;
  for (let i = r.length - 1; i >= 0; i--)
    o = U.from(r[i].createAndFill(null, o));
  let a = t.state.tr.replace(n.pos, n.pos, new re(o, 0, 0));
  return (a.setSelection(ue.near(a.doc.resolve(n.pos + 1))), t.dispatch(a), !1);
}
function aU(t) {
  if (!(t.selection instanceof gn)) return null;
  let e = document.createElement("div");
  return (
    (e.className = "ProseMirror-gapcursor"),
    je.create(t.doc, [An.widget(t.selection.head, e, { key: "gapcursor" })])
  );
}
var xW = st.create({
    name: "characterCount",
    addOptions() {
      return {
        limit: null,
        autoTrim: !0,
        mode: "textSize",
        textCounter: (t) => t.length,
        wordCounter: (t) => t.split(" ").filter((e) => e !== "").length,
      };
    },
    addStorage() {
      return { characters: () => 0, words: () => 0 };
    },
    onBeforeCreate() {
      ((this.storage.characters = (t) => {
        let e = t?.node || this.editor.state.doc;
        if ((t?.mode || this.options.mode) === "textSize") {
          let n = e.textBetween(0, e.content.size, void 0, " ");
          return this.options.textCounter(n);
        }
        return e.nodeSize;
      }),
        (this.storage.words = (t) => {
          let e = t?.node || this.editor.state.doc,
            n = e.textBetween(0, e.content.size, " ", " ");
          return this.options.wordCounter(n);
        }));
    },
    addProseMirrorPlugins() {
      let t = !1;
      return [
        new Ae({
          key: new We("characterCount"),
          appendTransaction: (e, n, r) => {
            if (t) return;
            let o = this.options.limit,
              a = this.options.autoTrim;
            if (o == null || o === 0 || a === !1) {
              t = !0;
              return;
            }
            let i = this.storage.characters({ node: r.doc });
            if (i > o) {
              let s = i - o,
                l = 0,
                u = s;
              console.warn(
                `[CharacterCount] Initial content exceeded limit of ${o} characters. Content was automatically trimmed.`,
              );
              let c = r.tr.deleteRange(l, u);
              return ((t = !0), c);
            }
            t = !0;
          },
          filterTransaction: (e, n) => {
            let r = this.options.limit;
            if (!e.docChanged || r === 0 || r === null || r === void 0)
              return !0;
            let o = this.storage.characters({ node: n.doc }),
              a = this.storage.characters({ node: e.doc });
            if (a <= r || (o > r && a > r && a <= o)) return !0;
            if ((o > r && a > r && a > o) || !e.getMeta("paste")) return !1;
            let i = e.selection.$head.pos,
              s = i - (a - r),
              l = i;
            return (
              e.deleteRange(s, l),
              !(this.storage.characters({ node: e.doc }) > r)
            );
          },
        }),
      ];
    },
  }),
  XL = st.create({
    name: "dropCursor",
    addOptions() {
      return { color: "currentColor", width: 1, class: void 0 };
    },
    addProseMirrorPlugins() {
      return [WL(this.options)];
    },
  }),
  kW = st.create({
    name: "focus",
    addOptions() {
      return { className: "has-focus", mode: "all" };
    },
    addProseMirrorPlugins() {
      return [
        new Ae({
          key: new We("focus"),
          props: {
            decorations: ({ doc: t, selection: e }) => {
              let { isEditable: n, isFocused: r } = this.editor,
                { anchor: o } = e,
                a = [];
              if (!n || !r) return je.create(t, []);
              let i = 0;
              this.options.mode === "deepest" &&
                t.descendants((l, u) => {
                  if (!l.isText) {
                    if (!(o >= u && o <= u + l.nodeSize - 1)) return !1;
                    i += 1;
                  }
                });
              let s = 0;
              return (
                t.descendants((l, u) => {
                  if (l.isText || !(o >= u && o <= u + l.nodeSize - 1))
                    return !1;
                  if (
                    ((s += 1),
                    (this.options.mode === "deepest" && i - s > 0) ||
                      (this.options.mode === "shallowest" && s > 1))
                  )
                    return this.options.mode === "deepest";
                  a.push(
                    An.node(u, u + l.nodeSize, {
                      class: this.options.className,
                    }),
                  );
                }),
                je.create(t, a)
              );
            },
          },
        }),
      ];
    },
  }),
  JL = st.create({
    name: "gapCursor",
    addProseMirrorPlugins() {
      return [jL()];
    },
    extendNodeSchema(t) {
      var e;
      let n = { name: t.name, options: t.options, storage: t.storage };
      return {
        allowGapCursor:
          (e = Ue(de(t, "allowGapCursor", n))) !== null && e !== void 0
            ? e
            : null,
      };
    },
  }),
  QL = "placeholder",
  KL = new We("tiptap__placeholder");
function YL(t) {
  let {
      editor: e,
      placeholder: n,
      dataAttribute: r,
      pos: o,
      node: a,
      isEmptyDoc: i,
      hasAnchor: s,
      classes: { emptyNode: l, emptyEditor: u },
    } = t,
    c = [l];
  return (
    i && c.push(u),
    An.node(o, o + a.nodeSize, {
      class: c.join(" "),
      [r]:
        typeof n == "function"
          ? n({ editor: e, node: a, pos: o, hasAnchor: s })
          : n,
    })
  );
}
function ZL(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function eT({
  editor: t,
  options: e,
  dataAttribute: n,
  doc: r,
  selection: o,
  from: a,
  to: i,
}) {
  let { anchor: s } = o,
    l = [],
    u = t.isEmpty;
  return (
    r.nodesBetween(a, i, (c, d) => {
      let f = s >= d && s <= d + c.nodeSize,
        p = !c.isLeaf && ul(c);
      return (
        c.type.isTextblock &&
          (f || !e.showOnlyCurrent) &&
          p &&
          l.push(
            YL({
              editor: t,
              isEmptyDoc: u,
              dataAttribute: n,
              hasAnchor: f,
              placeholder: e.placeholder,
              classes: {
                emptyEditor: e.emptyEditorClass,
                emptyNode: ZL(e.emptyNodeClass, {
                  editor: t,
                  node: c,
                  pos: d,
                  hasAnchor: f,
                }),
              },
              node: c,
              pos: d,
            }),
          ),
        e.includeChildren
      );
    }),
    l
  );
}
function tT({ editor: t, options: e, dataAttribute: n, doc: r, selection: o }) {
  if (!(t.isEditable || !e.showOnlyWhenEditable)) return null;
  let { anchor: a } = o,
    i = [],
    s = t.isEmpty;
  if (e.showOnlyCurrent && !e.includeChildren) {
    let l = r.resolve(a),
      u = l.depth > 0 ? l.node(1) : l.nodeAfter,
      c = l.depth > 0 ? l.before(1) : a;
    if (u && u.type.isTextblock && ul(u)) {
      let d = a >= c && a <= c + u.nodeSize;
      i.push(
        YL({
          editor: t,
          isEmptyDoc: s,
          dataAttribute: n,
          hasAnchor: d,
          placeholder: e.placeholder,
          classes: {
            emptyEditor: e.emptyEditorClass,
            emptyNode: ZL(e.emptyNodeClass, {
              editor: t,
              node: u,
              pos: c,
              hasAnchor: d,
            }),
          },
          node: u,
          pos: c,
        }),
      );
    }
  } else
    i.push(
      ...eT({
        editor: t,
        options: e,
        dataAttribute: n,
        doc: r,
        selection: o,
        from: 0,
        to: r.content.size,
      }),
    );
  return je.create(r, i);
}
function Xu(t, e) {
  let n = t.resolve(e);
  if (n.depth === 0) {
    var r;
    let a = (r = n.nodeAfter) !== null && r !== void 0 ? r : n.nodeBefore;
    if (!a) return { from: e, to: e };
    let i = n.nodeAfter ? e : e - a.nodeSize;
    return { from: i, to: i + a.nodeSize };
  }
  let o = n.before(1);
  return { from: o, to: o + n.node(1).nodeSize };
}
function Ju(t, e) {
  return { from: Math.max(0, e.from), to: Math.min(t.content.size, e.to) };
}
function iU(t, e, n) {
  let r = [];
  return (
    t.forEach((o, a) => {
      let i = a,
        s = i + o.nodeSize,
        l = i + 1,
        u = s + 1;
      l < n && u > e && r.push({ from: i, to: s });
    }),
    r
  );
}
function sU(t) {
  if (t.length === 0) return [];
  let e = [...t].sort((r, o) => r.from - o.from),
    n = [{ ...e[0] }];
  for (let r = 1; r < e.length; r += 1) {
    let o = n[n.length - 1],
      a = e[r];
    a.from <= o.to ? (o.to = Math.max(o.to, a.to)) : n.push({ ...a });
  }
  return n;
}
function lU(t, e) {
  let n = iU(t, e.from, e.to);
  return (
    n.push(Ju(t, Xu(t, e.from))),
    e.to > e.from
      ? n.push(Ju(t, Xu(t, Math.min(e.to, t.content.size + 1) - 1)))
      : e.from < t.content.size + 1 &&
        n.push(Ju(t, Xu(t, Math.min(e.from + 1, t.content.size)))),
    n
  );
}
function cU(t, e, n) {
  let r = [];
  if (t.docChanged) {
    let o = cl(t);
    for (let a of o) r.push(...lU(n.doc, a.newRange));
  }
  return (
    t.selectionSet &&
      (r.push(Ju(n.doc, Xu(n.doc, t.mapping.map(e.selection.anchor)))),
      r.push(Ju(n.doc, Xu(n.doc, n.selection.anchor)))),
    sU(r)
  );
}
function uU(t, e, n) {
  let r = Math.max(0, Math.min(t, n.content.size));
  return { from: r, to: Math.max(r, Math.min(e, n.content.size)) };
}
function dU({
  decorations: t,
  ranges: e,
  editor: n,
  options: r,
  dataAttribute: o,
  doc: a,
  selection: i,
}) {
  let s = t;
  for (let l of e) {
    let { from: u, to: c } = uU(l.from, l.to, a),
      d = s.find(u, c).filter((p) => p.from >= u && p.to <= c);
    d.length && (s = s.remove(d));
    let f = eT({
      editor: n,
      options: r,
      dataAttribute: o,
      doc: a,
      selection: i,
      from: u,
      to: c,
    });
    f.length && (s = s.add(a, f));
  }
  return s;
}
function fU({ editor: t, options: e, dataAttribute: n }) {
  return {
    init(r, o) {
      let a = tT({
        editor: t,
        options: e,
        dataAttribute: n,
        doc: o.doc,
        selection: o.selection,
      });
      return a ?? je.empty;
    },
    apply(r, o, a, i) {
      return !r.docChanged && !r.selectionSet
        ? o
        : dU({
            decorations: o.map(r.mapping, r.doc),
            ranges: cU(r, a, i),
            editor: t,
            options: e,
            dataAttribute: n,
            doc: i.doc,
            selection: i.selection,
          });
    },
  };
}
function pU(t) {
  return t
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9-]/g, "")
    .replace(/^[0-9-]+/, "")
    .replace(/^-+/, "")
    .toLowerCase();
}
function hU({ editor: t, options: e }) {
  let n = e.dataAttribute ? `data-${pU(e.dataAttribute)}` : `data-${QL}`,
    r = e.showOnlyCurrent && !e.includeChildren;
  return new Ae({
    key: KL,
    ...(r ? {} : { state: fU({ editor: t, options: e, dataAttribute: n }) }),
    props: {
      decorations: r
        ? ({ doc: o, selection: a }) =>
            tT({
              editor: t,
              options: e,
              dataAttribute: n,
              doc: o,
              selection: a,
            })
        : (o) => {
            var a;
            return e.showOnlyWhenEditable && !t.isEditable
              ? je.empty
              : (a = KL.getState(o)) !== null && a !== void 0
                ? a
                : je.empty;
          },
    },
  });
}
var SW = st.create({
  name: "placeholder",
  addOptions() {
    return {
      emptyEditorClass: "is-editor-empty",
      emptyNodeClass: "is-empty",
      dataAttribute: QL,
      placeholder: "Write something \u2026",
      showOnlyWhenEditable: !0,
      showOnlyCurrent: !0,
      includeChildren: !1,
    };
  },
  addProseMirrorPlugins() {
    return [hU({ editor: this.editor, options: this.options })];
  },
});
function e0(t, e) {
  return !t.selection.empty && !Vp(t.selection) && e.isEditable;
}
function mU(t, e) {
  return e0(t, e) && !e.isFocused && !e.view.dragging;
}
function gU() {
  var t;
  (t = window.getSelection()) === null || t === void 0 || t.removeAllRanges();
}
function yU(t) {
  t.focus();
}
var wW = st.create({
  name: "selection",
  addOptions() {
    return { className: "selection" };
  },
  addProseMirrorPlugins() {
    let { editor: t, options: e } = this;
    return [
      new Ae({
        key: new We("selection"),
        props: {
          decorations(n) {
            return mU(n, t)
              ? je.create(n.doc, [
                  An.inline(n.selection.from, n.selection.to, {
                    class: e.className,
                  }),
                ])
              : null;
          },
          handleDOMEvents: {
            blur(n) {
              return (e0(n.state, t) && gU(), !1);
            },
            focus(n) {
              return (
                e0(n.state, t) &&
                  requestAnimationFrame(() => {
                    !t.isDestroyed && n.hasFocus() && yU(n);
                  }),
                !1
              );
            },
          },
        },
      }),
    ];
  },
});
function GL({ types: t, node: e }) {
  return (e && Array.isArray(t) && t.includes(e.type)) || e?.type === t;
}
var nT = st.create({
    name: "trailingNode",
    addOptions() {
      return { node: void 0, notAfter: [] };
    },
    addProseMirrorPlugins() {
      var t;
      let e = new We(this.name),
        n =
          this.options.node ||
          ((t = this.editor.schema.topNodeType.contentMatch.defaultType) ===
            null || t === void 0
            ? void 0
            : t.name) ||
          "paragraph",
        r = Object.entries(this.editor.schema.nodes)
          .map(([, o]) => o)
          .filter((o) =>
            (this.options.notAfter || []).concat(n).includes(o.name),
          );
      return [
        new Ae({
          key: e,
          appendTransaction: (o, a, i) => {
            let { doc: s, tr: l, schema: u } = i,
              c = e.getState(i),
              d = s.content.size,
              f = u.nodes[n];
            if (!o.some((p) => p.getMeta("skipTrailingNode")) && c)
              return l.insert(d, f.create());
          },
          state: {
            init: (o, a) => {
              let i = a.tr.doc.lastChild;
              return !GL({ node: i, types: r });
            },
            apply: (o, a) => {
              if (!o.docChanged || o.getMeta("__uniqueIDTransaction")) return a;
              let i = o.doc.lastChild;
              return !GL({ node: i, types: r });
            },
          },
        }),
      ];
    },
  }),
  rT = st.create({
    name: "undoRedo",
    addOptions() {
      return { depth: 100, newGroupDelay: 500 };
    },
    addCommands() {
      return {
        undo:
          () =>
          ({ state: t, dispatch: e }) =>
            Xb(t, e),
        redo:
          () =>
          ({ state: t, dispatch: e }) =>
            Jb(t, e),
      };
    },
    addProseMirrorPlugins() {
      return [uI(this.options)];
    },
    addKeyboardShortcuts() {
      return {
        "Mod-z": () => this.editor.commands.undo(),
        "Shift-Mod-z": () => this.editor.commands.redo(),
        "Mod-y": () => this.editor.commands.redo(),
        "Mod-\u044F": () => this.editor.commands.undo(),
        "Shift-Mod-\u044F": () => this.editor.commands.redo(),
      };
    },
  });
var bU = st.create({
    name: "starterKit",
    addExtensions() {
      let t = [];
      if (
        (this.options.bold !== !1 && t.push(QE.configure(this.options.bold)),
        this.options.blockquote !== !1 &&
          t.push(JE.configure(this.options.blockquote)),
        this.options.bulletList !== !1 &&
          t.push(Wv.configure(this.options.bulletList)),
        this.options.code !== !1 && t.push(YE.configure(this.options.code)),
        this.options.codeBlock !== !1 &&
          t.push(ZE.configure(this.options.codeBlock)),
        this.options.document !== !1 &&
          t.push(eL.configure(this.options.document)),
        this.options.dropcursor !== !1 &&
          t.push(XL.configure(this.options.dropcursor)),
        this.options.gapcursor !== !1 &&
          t.push(JL.configure(this.options.gapcursor)),
        this.options.hardBreak !== !1 &&
          t.push(tL.configure(this.options.hardBreak)),
        this.options.heading !== !1 &&
          t.push(nL.configure(this.options.heading)),
        this.options.undoRedo !== !1 &&
          t.push(rT.configure(this.options.undoRedo)),
        this.options.horizontalRule !== !1 &&
          t.push(rL.configure(this.options.horizontalRule)),
        this.options.italic !== !1 && t.push(oL.configure(this.options.italic)),
        this.options.listItem !== !1 &&
          t.push(Kv.configure(this.options.listItem)),
        this.options.listKeymap !== !1)
      ) {
        var e;
        t.push(
          Xv.configure(
            (e = this.options) === null || e === void 0 ? void 0 : e.listKeymap,
          ),
        );
      }
      if (this.options.link !== !1) {
        var n;
        t.push(
          wL.configure(
            (n = this.options) === null || n === void 0 ? void 0 : n.link,
          ),
        );
      }
      if (
        (this.options.orderedList !== !1 &&
          t.push(Jv.configure(this.options.orderedList)),
        this.options.paragraph !== !1 &&
          t.push(UL.configure(this.options.paragraph)),
        this.options.strike !== !1 && t.push(HL.configure(this.options.strike)),
        this.options.text !== !1 && t.push($L.configure(this.options.text)),
        this.options.underline !== !1)
      ) {
        var r;
        t.push(
          qL.configure(
            (r = this.options) === null || r === void 0 ? void 0 : r.underline,
          ),
        );
      }
      if (this.options.trailingNode !== !1) {
        var o;
        t.push(
          nT.configure(
            (o = this.options) === null || o === void 0
              ? void 0
              : o.trailingNode,
          ),
        );
      }
      return t;
    },
  }),
  oT = bU;
var bT = se(ai());
