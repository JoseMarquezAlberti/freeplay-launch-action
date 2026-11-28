var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/main.ts
var import_node_fs2 = __toESM(require("node:fs"));
var import_node_path2 = __toESM(require("node:path"));

// ../launch-mcp/src/client.ts
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);

// ../launch-mcp/node_modules/fflate/esm/index.mjs
var import_module = require("module");
var require2 = (0, import_module.createRequire)("/");
var _a;
var Worker;
var isMarkedAsUntransferable;
try {
  _a = require2("worker_threads"), Worker = _a.Worker, isMarkedAsUntransferable = _a.isMarkedAsUntransferable;
} catch (e) {
}
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t = [];
  for (var i2 = 0; i2 < d.length; ++i2) {
    if (d[i2])
      t.push({ s: i2, f: d[i2] });
  }
  var s = t.length;
  var t2 = t.slice();
  if (!s)
    return { t: et, l: 0 };
  if (s == 1) {
    var v = new u8(t[0].s + 1);
    v[t[0].s] = 1;
    return { t: v, l: 1 };
  }
  t.sort(function(a, b) {
    return a.f - b.f;
  });
  t.push({ s: -1, f: 25001 });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
  t[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i22].f ? i0++ : i22++];
    r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
    t[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t2[0].s;
  for (var i2 = 1; i2 < s; ++i2) {
    if (t2[i2].s > maxSym)
      maxSym = t2[i2].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t[i1 - 1], tr, 0);
  if (mbt > mb) {
    var i2 = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i2 < s; ++i2) {
      var i2_1 = t2[i2].s;
      if (tr[i2_1] > mb) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t2[i2].s;
      if (tr[i2_2] < mb)
        dt -= 1 << mb - tr[i2_2]++ - 1;
      else
        ++i2;
    }
    for (; i2 >= 0 && dt; --i2) {
      var i2_3 = t2[i2].s;
      if (tr[i2_3] == mb) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i2 = 1; i2 <= s; ++i2) {
    if (c[i2] == cln && i2 != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i2];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i2 = 0; i2 < cl.length; ++i2)
    l += cf[i2] * cl[i2];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s & 255;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i2 = 0; i2 < s; ++i2)
    out[o + i2 + 4] = dat[i2];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i2 = 0; i2 < lclt.length; ++i2)
    ++lcfreq[lclt[i2] & 31];
  for (var i2 = 0; i2 < lcdt.length; ++i2)
    ++lcfreq[lcdt[i2] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i2 = 0; i2 < nlcc; ++i2)
      wbits(out, p + 3 * i2, lct[clim[i2]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i2 = 0; i2 < clct.length; ++i2) {
        var len = clct[i2] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i2 = 0; i2 < li; ++i2) {
    var sym = syms[i2];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z || dat.length;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i3) {
      return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
    for (; i2 + 2 < s; ++i2) {
      var hv = hsh(i2);
      var imod = i2 & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i2) {
        var rem = s - i2;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
          li = lc_1 = eb = 0, bs = i2;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i2 - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i2);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i2 + l] == dat[i2 + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i2 - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i2 + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i2];
          ++lf[dat[i2]];
        }
      }
    }
    for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
      syms[li++] = dat[i2];
      ++lf[dat[i2]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i2, st.w = wi;
    }
  } else {
    for (var i2 = st.w || 0; i2 < s + lst; i2 += 65535) {
      var e = i2 + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i2, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
};
var crct = /* @__PURE__ */ (function() {
  var t = new Int32Array(256);
  for (var i2 = 0; i2 < 256; ++i2) {
    var c = i2, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t[i2] = c;
  }
  return t;
})();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i2 = 0; i2 < d.length; ++i2)
        cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
  var o = {};
  for (var k in a)
    o[k] = a[k];
  for (var k in b)
    o[k] = b[k];
  return o;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
var fltn = function(d, p, t, o) {
  for (var k in d) {
    var val = d[k], n = p + k, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (ArrayBuffer.isView(val))
      t[n] = [val, op];
    else {
      t[n += "/"] = [new u8(0), op];
      fltn(val, n, t, o);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
function strToU8(str, latin1) {
  if (latin1) {
    var ar_1 = new u8(str.length);
    for (var i2 = 0; i2 < str.length; ++i2)
      ar_1[i2] = str.charCodeAt(i2);
    return ar_1;
  }
  if (te)
    return te.encode(str);
  var l = str.length;
  var ar = new u8(str.length + (str.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i2 = 0; i2 < l; ++i2) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i2 << 1));
      n.set(ar);
      ar = n;
    }
    var c = str.charCodeAt(i2);
    if (c < 128 || latin1)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + (c & 1023 << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
var exfl = function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      if (l > 65535)
        err(9);
      le += l + 4;
    }
  }
  return le;
};
var wzh = function(d, b, f, fn, u, c, ce, co) {
  var fl2 = fn.length, ex = f.extra, col = co && co.length;
  var exl = exfl(ex);
  wbytes(d, b, ce != null ? 33639248 : 67324752), b += 4;
  if (ce != null)
    d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
  d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119)
    err(10);
  wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c != -1) {
    wbytes(d, b, f.crc);
    wbytes(d, b + 4, c < 0 ? -c - 2 : c);
    wbytes(d, b + 8, f.size);
  }
  wbytes(d, b + 12, fl2);
  wbytes(d, b + 14, exl), b += 16;
  if (ce != null) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f.attrs);
    wbytes(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl2;
  if (exl) {
    for (var k in ex) {
      var exf = ex[k], l = exf.length;
      wbytes(d, b, +k);
      wbytes(d, b + 2, l);
      d.set(exf, b + 4), b += 4 + l;
    }
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var wzf = function(o, b, c, d, e) {
  wbytes(o, b, 101010256);
  wbytes(o, b + 8, c);
  wbytes(o, b + 10, c);
  wbytes(o, b + 12, d);
  wbytes(o, b + 16, e);
};
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r = {};
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a2 = r[fn], file = _a2[0], p = _a2[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m && m.length;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    o += 30 + s + exl + l;
    tot += 76 + 2 * (s + exl) + (ms || 0) + l;
  }
  var out = new u8(tot + 22), oe = o, cdl = tot - o;
  for (var i2 = 0; i2 < files.length; ++i2) {
    var f = files[i2];
    wzh(out, f.o, f, f.f, f.u, f.c.length);
    var badd = 30 + f.f.length + exfl(f.extra);
    out.set(f.c, f.o + badd);
    wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
  }
  wzf(out, o, files.length, cdl, oe);
  return out;
}

// ../launch-mcp/src/client.ts
var VERSION = "0.1.0";
var BUILD_MAX = 60 * 1024 * 1024;
var RAW_MAX = 400 * 1024 * 1024;
var FILES_MAX = 5e3;
var SKIP_DIRS = /* @__PURE__ */ new Set([".git", "node_modules", ".svn", ".hg", "__MACOSX"]);
var SKIP_FILES = /* @__PURE__ */ new Set([".DS_Store", "Thumbs.db", "desktop.ini"]);
var STORED = /\.(png|jpe?g|webp|gif|avif|mp3|ogg|m4a|aac|mp4|webm|woff2?|zip|gz|br|glb|ktx2|basis|wasm)$/i;
var LaunchClientError = class extends Error {
  constructor(msg, code = "error") {
    super(msg);
    this.code = code;
  }
  code;
};
function config(ref, agent) {
  const base = (process.env.FREEPLAY_URL || "https://freeplays.site").replace(/\/+$/, "");
  if (!/^https:\/\//.test(base) && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base)) throw new LaunchClientError("FREEPLAY_URL must be an https address.", "config");
  return { base, token: (process.env.FREEPLAY_TOKEN || "").trim(), ref, agent };
}
var withRef = (c, url) => {
  const u = new URL(url, c.base);
  if (u.origin === new URL(c.base).origin) u.searchParams.set("ref", c.ref);
  return u.toString();
};
function signInHelp(c) {
  return [
    "Freeplay Launch needs your account token in FREEPLAY_TOKEN.",
    `1. Open ${withRef(c, "/me/launch")} and sign in with your email (a link, no password).`,
    `2. Press "Create a token" under "Your agent's token" and copy it (it starts with fp_ and is shown once).`,
    "3. Put it in this server's settings as FREEPLAY_TOKEN, then restart the agent. For example, in Claude Code:",
    "   claude mcp add freeplay-launch -e FREEPLAY_TOKEN=fp_... -- npx -y freeplay-launch-mcp",
    "Anyone holding the token can use your reports, so keep it out of your code and your repository."
  ].join("\n");
}
async function api(c, method, p, body, timeoutMs = 3e4) {
  if (!c.token) throw new LaunchClientError("FREEPLAY_TOKEN is not set.\n\n" + signInHelp(c), "no_token");
  const headers = { Authorization: `Bearer ${c.token}`, "User-Agent": `${c.agent}/${VERSION}`, Accept: "application/json" };
  let payload;
  if (body?.json !== void 0) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body.json);
  } else if (body?.form) payload = body.form;
  const host = new URL(c.base).host;
  let res;
  try {
    res = await fetch(c.base + p, { method, headers, body: payload, signal: AbortSignal.timeout(timeoutMs) });
  } catch (e) {
    throw new LaunchClientError(e?.name === "TimeoutError" ? `${host} did not answer in time. Try again in a minute.` : `Could not reach ${host}. Check the connection and try again.`, "network");
  }
  let j = null;
  try {
    j = await res.json();
  } catch {
    j = null;
  }
  if (res.status === 401) throw new LaunchClientError("The token was refused (wrong, or deleted).\n\n" + signInHelp(c), "bad_token");
  if (res.status === 429 && !j?.error) throw new LaunchClientError("Too many requests just now. Wait a minute and try again.", "rate_limited");
  if (res.status === 413) throw new LaunchClientError("The upload is over the 60 MB limit. Upload the built game only (no source, no videos).", "too_big");
  if (!j || j.ok === false || !res.ok) throw new LaunchClientError(j?.error || `${host} answered ${res.status}. Try again later.`, j?.code || "refused");
  return j;
}
var listReports = async (c) => {
  const j = await api(c, "GET", "/api/launch/reports");
  return { account: j.account, reports: j.reports || [] };
};
var getReport = (c, id) => api(c, "GET", `/api/launch/report?id=${encodeURIComponent(id)}`);
var status = (c, id) => api(c, "GET", `/api/launch/status?id=${encodeURIComponent(id)}`);
var GENERIC = /* @__PURE__ */ new Set(["dist", "build", "builds", "out", "public", "www", "web", "html5", "release", "export", "game", "site", "docs"]);
function cleanName(raw) {
  const s = raw.normalize("NFKC").replace(/[^\p{L}\p{N} .:'&!?_-]+/gu, " ").replace(/\s+/g, " ").trim().replace(/^[^\p{L}\p{N}]+/u, "").slice(0, 60).trim();
  return s || "My game";
}
function guessName(p) {
  const abs = import_node_path.default.resolve(p);
  let base = import_node_path.default.basename(abs).replace(/\.(zip|tgz|tar\.gz)$/i, "");
  if (GENERIC.has(base.toLowerCase())) base = import_node_path.default.basename(import_node_path.default.dirname(abs));
  return cleanName(base.replace(/[_-]+/g, " "));
}
function packBuild(input2) {
  if (!input2) throw new LaunchClientError("Give the path of the folder that holds your game's index.html (or a .zip of it).", "no_path");
  const abs = import_node_path.default.resolve(input2);
  let st;
  try {
    st = import_node_fs.default.lstatSync(abs);
  } catch {
    throw new LaunchClientError(`Nothing found at ${abs}.`, "not_found");
  }
  if (st.isSymbolicLink()) return packBuild(import_node_fs.default.realpathSync(abs));
  if (st.isFile()) {
    if (!/\.(zip|tgz|tar\.gz)$/i.test(abs)) throw new LaunchClientError("Give a folder, or a .zip (or .tar.gz) of the folder that holds your game's index.html.", "bad_file");
    if (st.size > BUILD_MAX) throw new LaunchClientError(`${import_node_path.default.basename(abs)} is ${(st.size / 1048576).toFixed(1)} MB; the limit is 60 MB. Upload the built game only (no source, no videos).`, "too_big");
    const bytes2 = import_node_fs.default.readFileSync(abs);
    const zip = bytes2[0] === 80 && bytes2[1] === 75 && bytes2[2] === 3 && bytes2[3] === 4, gz = bytes2[0] === 31 && bytes2[1] === 139;
    if (!zip && !gz) throw new LaunchClientError(`${import_node_path.default.basename(abs)} is not a real .zip or .tar.gz file.`, "bad_file");
    return { bytes: bytes2, name: zip ? "build.zip" : "build.tar.gz", files: null, rawBytes: null, from: "archive" };
  }
  if (!st.isDirectory()) throw new LaunchClientError(`${abs} is not a folder or a file.`, "not_found");
  const root = import_node_fs.default.realpathSync(abs);
  if (!import_node_fs.default.existsSync(import_node_path.default.join(root, "index.html"))) {
    const subs = import_node_fs.default.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && !SKIP_DIRS.has(d.name) && import_node_fs.default.existsSync(import_node_path.default.join(root, d.name, "index.html"))).map((d) => d.name);
    throw new LaunchClientError(`There is no index.html directly in ${root}.${subs.length ? ` Did you mean ${subs.map((s) => import_node_path.default.join(root, s)).join(" or ")}?` : " Point at the built game folder (often dist/ or build/), the one that holds index.html."}`, "no_index");
  }
  const files = {};
  let count = 0, raw = 0;
  const walk = (dir, rel) => {
    for (const d of import_node_fs.default.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name < b.name ? -1 : 1)) {
      const full = import_node_path.default.join(dir, d.name), r = rel ? `${rel}/${d.name}` : d.name;
      if (d.isSymbolicLink()) continue;
      if (d.isDirectory()) {
        if (!SKIP_DIRS.has(d.name)) walk(full, r);
        continue;
      }
      if (!d.isFile() || SKIP_FILES.has(d.name)) continue;
      const real = import_node_fs.default.realpathSync(full);
      if (real !== root && !real.startsWith(root + import_node_path.default.sep)) continue;
      const size = import_node_fs.default.statSync(real).size;
      count++;
      raw += size;
      if (count > FILES_MAX) throw new LaunchClientError(`${root} holds more than ${FILES_MAX} files. Point at the built game folder only.`, "too_many_files");
      if (raw > RAW_MAX) throw new LaunchClientError(`${root} holds more than ${RAW_MAX / 1048576} MB. Point at the built game folder only (no source, no videos).`, "too_big");
      files[r] = [import_node_fs.default.readFileSync(real), { level: STORED.test(d.name) ? 0 : 6 }];
    }
  };
  walk(root, "");
  const bytes = zipSync(files, { mtime: /* @__PURE__ */ new Date("2026-01-01T00:00:00Z") });
  if (bytes.length > BUILD_MAX) throw new LaunchClientError(`The zipped build is ${(bytes.length / 1048576).toFixed(1)} MB; the limit is 60 MB. Upload the built game only (no source, no videos).`, "too_big");
  return { bytes, name: "build.zip", files: count, rawBytes: raw, from: "folder" };
}
var lower = (s) => (s || "").trim().toLowerCase();
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var STAGE_WORDS = { starting: "starting a test machine", phone: "playing it on a phone", desktop: "playing it on a desktop", writing: "writing the report" };
async function checkGame(c, o) {
  const mode = o.mode || "auto", say = o.onProgress || (() => {
  });
  const packed = packBuild(o.path);
  const game = cleanName(o.game || guessName(o.path));
  await say(`Packed ${packed.from === "folder" ? `${packed.files} files` : "the archive"} (${(packed.bytes.length / 1048576).toFixed(1)} MB).`);
  const { account, reports } = await listReports(c);
  const same = (r2) => lower(r2.game) === lower(game);
  let target, via = "";
  if (o.reportId) {
    target = reports.find((r2) => r2.id === o.reportId);
    if (!target) return { kind: "refused", message: `No report ${o.reportId} on this account. list_reports shows yours.` };
    via = target.status === "pending" ? target.tier === "free" ? "free check" : "paid report" : "recheck";
  }
  if (!target && mode !== "free") {
    target = reports.find((r2) => r2.tier === "full" && r2.status === "pending" && same(r2));
    if (target) via = "paid report";
    if (!target) {
      target = reports.find((r2) => r2.tier === "full" && (r2.status === "ready" || r2.status === "failed") && same(r2) && (r2.rechecks?.left || 0) > 0);
      if (target) via = "recheck";
    }
    if (!target && mode === "paid" && account.studio.active && (account.studio.reports_left || 0) > 0) {
      const j = await api(c, "POST", "/api/launch/report", { json: { action: "request", game_label: game } });
      target = { id: j.report.id, game: j.report.game_label, tier: "full", status: "pending", created_at: null, updated_at: null, verdicts: null, link: `${c.base}/me/launch/report/${j.report.id}` };
      via = "Studio report";
    }
    if (!target && mode === "paid") {
      const other = reports.find((r2) => r2.tier === "full" && r2.status === "pending");
      return { kind: "refused", message: `No paid report or recheck is available for "${game}".${other ? ` A paid report is waiting for "${other.game}": pass report_id ${other.id} to use it for this build.` : ""} A full report can be bought here:`, link: withRef(c, account.buy_link) };
    }
  }
  if (!target) {
    target = reports.find((r2) => r2.tier === "free" && r2.status === "pending" && same(r2)) || reports.find((r2) => r2.tier === "free" && r2.status === "pending");
    if (target) via = "free check";
  }
  if (!target) {
    if (account.free.refusal) return { kind: "refused", message: account.free.refusal.message + " The full report has its own rechecks:", link: withRef(c, account.buy_link) };
    const startLink = withRef(c, `/create/check?name=${encodeURIComponent(game)}`);
    const humanMsg = `A free check is started by a person, once per check: open the link, sign in with the same account if asked, check the game name, tick the "I am human" box and press "Next: upload your build". Nothing needs uploading there. ${o.humanHint || "Then run check_game again: it sends this build to that check."} (${account.free.month_left} of ${account.free.per_month} free checks left this month, one a day.)`;
    if (account.free.human_check) return { kind: "needs_human", link: startLink, message: humanMsg };
    try {
      const j = await api(c, "POST", "/api/launch/free", { json: { game_label: game, ref: c.ref } });
      target = { id: j.report.id, game, tier: "free", status: "pending", created_at: null, updated_at: null, verdicts: null, link: `${c.base}/me/launch/report/${j.report.id}` };
      via = "free check";
    } catch (e) {
      if (e instanceof LaunchClientError && e.code === "human_check") return { kind: "needs_human", link: startLink, message: humanMsg };
      if (e instanceof LaunchClientError && !["error", "network", "bad_token", "no_token", "rate_limited"].includes(e.code)) return { kind: "refused", message: e.message, link: withRef(c, account.buy_link) };
      throw e;
    }
  }
  await say(via === "recheck" ? `Uploading a new build of "${target.game}" (one recheck; the same file again is free)...` : `Uploading to the ${via} for "${target.game || game}"...`);
  const form = new FormData();
  form.set("report_id", target.id);
  form.set("build", new Blob([packed.bytes], { type: packed.name.endsWith(".zip") ? "application/zip" : "application/gzip" }), packed.name);
  const up = await api(c, "POST", "/api/launch/build", { form }, 18e4);
  const link = withRef(c, `/me/launch/report/${target.id}`);
  if (up.report?.status !== "ready") {
    const until = Date.now() + Math.max(0, o.waitS ?? 600) * 1e3;
    let last = "";
    for (; ; ) {
      const s = await status(c, target.id);
      if (s.status === "ready" || s.status === "failed") break;
      const eta = s.eta_s ? `, about ${Math.max(1, Math.ceil(s.eta_s / 60))} min to go` : "";
      const line = s.stage === "waiting" ? `In line${s.position ? ` (place ${s.position})` : ""}${eta}.` : `Checking: ${STAGE_WORDS[s.stage] || s.stage}${eta}.`;
      if (line !== last) {
        await say(line, s.elapsed_s || 0, (s.elapsed_s || 0) + (s.eta_s || 60));
        last = line;
      }
      if (Date.now() > until) return { kind: "waiting", id: target.id, via, link, message: `Still being checked (${line.replace(/\.$/, "")}). Read it with get_report ${target.id} in a few minutes, or open the link.` };
      await sleep(5e3);
    }
  }
  const r = await getReport(c, target.id);
  return { kind: "done", report: r.report || null, row: { id: target.id, game: r.game, tier: target.tier, status: r.status }, via, link, ...r.problem ? { problem: r.problem } : {} };
}
var PORTAL_ORDER = ["crazygames", "playgama", "poki", "freeplay"];
function verdictLine(v) {
  const counts = [v.blockers ? `${v.blockers} must-fix` : "", v.fixes ? `${v.fixes} to fix` : "", v.minor ? `${v.minor} minor` : ""].filter(Boolean).join(", ");
  const open = !v.access || v.access === "open";
  const head = v.verdict === "pass" ? "Ready: our check found nothing that must change first" : "Fix first";
  const reason = v.reasons?.[0] ? ` ${String(v.reasons[0]).replace(/\s+/g, " ").trim()}` : "";
  return `${v.portal}${open ? "" : ` (${(v.access_label || "by invitation").toLowerCase()})`}: ${head}.${reason}${counts ? ` (${counts})` : ""}`;
}
function portalVerdicts(rep) {
  const vs = rep?.verdicts || {};
  return [...PORTAL_ORDER.filter((k) => vs[k]), ...Object.keys(vs).filter((k) => !PORTAL_ORDER.includes(k))].map((k) => vs[k]);
}
var SEV = { blocker: 0, major: 1, fix: 1, minor: 2 };
function topFindings(rep, n) {
  const f = Array.isArray(rep?.findings) ? rep.findings : [];
  return [...f].sort((a, b) => (SEV[a.severity || "minor"] ?? 3) - (SEV[b.severity || "minor"] ?? 3)).slice(0, n);
}
var SEV_WORD = { blocker: "must fix", major: "important", fix: "fix", minor: "minor" };
var lvTime = (iso) => new Date(iso).toLocaleString("en-US", { timeZone: "America/Los_Angeles", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
function formatReport(rep, o) {
  const b = (s) => o.markdown ? `**${s}**` : s;
  const free = rep?.tier === "free";
  const out = [];
  out.push(`${b(rep?.game?.title || o.game || "Your game")}: ${free ? "free check" : "Launch Report"} finished${rep?.checked_at ? ` (${lvTime(rep.checked_at)}, Las Vegas time)` : ""}.`);
  out.push("", b("Verdict per portal") + " (our check against each portal's published rules; each portal makes its own decision):");
  for (const v of portalVerdicts(rep)) out.push(`- ${verdictLine(v)}`);
  const top = topFindings(rep, free ? 3 : o.max ?? 8);
  const total = Number(rep?.findings_total ?? (Array.isArray(rep?.findings) ? rep.findings.length : top.length));
  if (top.length) {
    out.push("", b(free ? `Top ${top.length} problems (of ${total} found)` : `Problems to fix (${top.length} of ${total}, most important first)`) + ":");
    top.forEach((f, i2) => {
      const portals = f.portals ? Object.keys(f.portals).map((k) => rep?.verdicts?.[k]?.portal || k).join(", ") : "";
      out.push(`${i2 + 1}. ${f.title || "Problem"} (${SEV_WORD[f.severity || ""] || f.severity || "fix"}${portals ? `; ${portals}` : ""})`);
      if (f.what) out.push(`   What: ${f.what}`);
      if (f.fix) out.push(`   Fix: ${f.fix}`);
    });
  } else out.push("", "No problems found in this run.");
  out.push("", `Full report: ${o.link}`);
  if (free) out.push(`The free check shows the top 3. The full report lists every problem, what each portal requires, store text and rechecks${o.buyLink ? `: ${o.buyLink}` : "."}`);
  out.push("This is guidance, not a portal's decision.");
  return out.join("\n");
}

// src/main.ts
var input = (name, def = "") => (process.env[`INPUT_${name.replace(/ /g, "_").toUpperCase()}`] || def).trim();
var appendFile = (envKey, text) => {
  const f = process.env[envKey];
  if (f) import_node_fs2.default.appendFileSync(f, text);
};
var setOutput = (k, v) => appendFile("GITHUB_OUTPUT", `${k}<<__FPL__
${v}
__FPL__
`);
var log = (s) => process.stdout.write(s + "\n");
var warn = (s) => log(`::warning title=Freeplay Launch::${s.replace(/\r?\n/g, "%0A")}`);
var MARK = "<!-- freeplay-launch-check -->";
function markdownFor(c, r) {
  const head = "### Freeplay Launch check\n\n";
  if (r.kind === "needs_human") return { result: "needs-person", md: `${head}One step for a person first: a free check is started in the browser (an "I am human" box), once per check.

1. Open **[Start the free check](${r.link})** (signed in with the account that owns this token), check the name, tick the box and press "Next: upload your build". Nothing needs uploading there.
2. Re-run this workflow: it sends the build to that check.

A full report (with rechecks) runs from here with no extra step: ${withRef(c, "/create#buy")}` };
  if (r.kind === "refused") return { result: "refused", md: `${head}${r.message}${r.link ? ` ${r.link}` : ""}` };
  if (r.kind === "waiting") return { result: "waiting", md: `${head}${r.message.replace(/get_report \S+/, "the report page")}

[Open the report](${r.link})` };
  if (r.row.status === "failed" || !r.report) return { result: "error", md: `${head}The check could not finish. ${r.problem || "A test machine failed on our side; we have been told."}

[Open the report](${r.link})` };
  const open = portalVerdicts(r.report).filter((v) => !v.access || v.access === "open");
  const fixFirst = open.some((v) => v.verdict !== "pass");
  return { result: fixFirst ? "fix-first" : "ready", md: head + formatReport(r.report, { game: r.row.game, link: r.link, buyLink: withRef(c, "/create#buy"), markdown: true }).replace(/^Full report: (\S+)$/m, "[Open the full report]($1)") };
}
async function comment(md) {
  const ev = process.env.GITHUB_EVENT_PATH, repo = process.env.GITHUB_REPOSITORY, gh = input("github-token"), api2 = process.env.GITHUB_API_URL || "https://api.github.com";
  if (!ev || !repo || !gh || input("comment", "true") !== "true") return;
  let pr;
  try {
    const e = JSON.parse(import_node_fs2.default.readFileSync(ev, "utf8"));
    pr = e.pull_request?.number ?? (e.issue?.pull_request ? e.issue.number : void 0);
  } catch {
    return;
  }
  if (!pr) return;
  const H = { Authorization: `Bearer ${gh}`, Accept: "application/vnd.github+json", "User-Agent": "freeplay-launch-action", "Content-Type": "application/json" };
  const body = JSON.stringify({ body: `${MARK}
${md}` });
  try {
    const list = await fetch(`${api2}/repos/${repo}/issues/${pr}/comments?per_page=100`, { headers: H }).then((x2) => x2.ok ? x2.json() : []);
    const mine = list.find((x2) => typeof x2.body === "string" && x2.body.startsWith(MARK));
    const res = mine ? await fetch(`${api2}/repos/${repo}/issues/comments/${mine.id}`, { method: "PATCH", headers: H, body }) : await fetch(`${api2}/repos/${repo}/issues/${pr}/comments`, { method: "POST", headers: H, body });
    if (!res.ok) warn(`Could not write the pull request comment (${res.status}). Give the job "permissions: pull-requests: write", or set comment: false.`);
  } catch {
    warn("Could not write the pull request comment.");
  }
}
async function main() {
  const token = input("token") || process.env.FREEPLAY_TOKEN || "";
  if (token) {
    process.env.FREEPLAY_TOKEN = token;
    log(`::add-mask::${token}`);
  }
  const c = config("gh_action", "freeplay-launch-action");
  const failOn = input("fail-on", "never");
  const ws = process.env.GITHUB_WORKSPACE || process.cwd();
  const buildPath = import_node_path2.default.resolve(ws, input("build-path"));
  let md, result;
  try {
    const r = await checkGame(c, {
      path: buildPath,
      game: input("game") || void 0,
      mode: input("mode", "auto"),
      waitS: Math.round(Number(input("wait-minutes", "20")) * 60) || 1200,
      humanHint: "Then re-run this workflow: it sends the build to that check.",
      onProgress: (m) => {
        log(m);
      }
    });
    ({ md, result } = markdownFor(c, r));
    if (r.kind === "done" || r.kind === "waiting") {
      setOutput("report-id", r.kind === "done" ? r.row.id : r.id);
      setOutput("report-url", r.link);
    }
  } catch (e) {
    result = "error";
    md = `### Freeplay Launch check

${e instanceof LaunchClientError ? e.message : "Something went wrong on our side. Please try again later."}`;
    if (e instanceof LaunchClientError && (e.code === "no_token" || e.code === "bad_token")) md += `

Add your token as a repository secret named FREEPLAY_TOKEN (Settings > Secrets and variables > Actions) and pass it as \`token: \${{ secrets.FREEPLAY_TOKEN }}\`.`;
  }
  setOutput("result", result);
  appendFile("GITHUB_STEP_SUMMARY", md + "\n");
  log(md.replace(/\*\*/g, ""));
  await comment(md);
  if (failOn === "fix-first" && result === "fix-first") {
    log("::error title=Freeplay Launch::A portal open to everyone says Fix first (fail-on: fix-first).");
    process.exitCode = 1;
  } else if (result === "error" || result === "refused" || result === "needs-person") warn(`Result: ${result}. The job is not failed by this action (fail-on: ${failOn}).`);
}
main().catch(() => {
  warn("Something went wrong on our side. The job is not failed by this action.");
});
