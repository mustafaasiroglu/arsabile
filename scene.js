(() => {
  const {
    FogExp2,
    PCFShadowMap,
    Color,
    BoxGeometry,
    PlaneGeometry,
    Vector3,
    BackSide,
    SphereGeometry,
    PerspectiveCamera,
    Object3D,
    NoColorSpace,
    OrbitControls,
    BufferGeometry,
    Water,
    SRGBColorSpace,
    MathUtils,
    CatmullRomCurve3,
    MeshLambertMaterial,
    Group,
    ShaderMaterial,
    InstancedMesh,
    Float32BufferAttribute,
    DirectionalLight,
    RepeatWrapping,
    Scene,
    WebGLRenderer,
    MeshPhongMaterial,
    DoubleSide,
    LineLoop,
    MeshBasicMaterial,
    PointLight,
    RoundedBoxGeometry,
    CylinderGeometry,
    CanvasTexture,
    mergeGeometries,
    HemisphereLight,
    Spherical,
    ACESFilmicToneMapping,
    LineBasicMaterial,
    Mesh,
    MeshStandardMaterial,
  } = window.ArsabileThree;
  var Ic = 33629;
  function Pt() {
    return ((Ic = (1664525 * Ic + 1013904223) >>> 0), Ic / 4294967296);
  }
  function Xi(i, t) {
    let e = document.createElement("canvas");
    ((e.width = e.height = i), t(e.getContext("2d"), i));
    let n = new CanvasTexture(e);
    return (
      (n.wrapS = n.wrapT = RepeatWrapping),
      (n.colorSpace = SRGBColorSpace),
      (n.anisotropy = 4),
      n
    );
  }
  var tn = (i) => new MeshStandardMaterial({ color: i });
  function qi(i, t, e, n) {
    let s = Xi(1024, (r, o) => {
      ((r.fillStyle = i), r.fillRect(0, 0, o, o), n?.(r, o));
      let a = r.getImageData(0, 0, o, o);
      for (let c = 0; c < a.data.length; c += 4) {
        let l = (Pt() - 0.5) * e;
        for (let h = 0; h < 3; h++) a.data[c + h] += l;
      }
      r.putImageData(a, 0, 0);
    });
    return (
      s.repeat.setScalar(1 / t),
      new MeshStandardMaterial({
        map: s,
        bumpMap: s,
        bumpScale: 0.015,
        roughness: 0.84,
      })
    );
  }
  function ed(i, t, e, n) {
    let s = t / e;
    for (let r = 0; r < t; r += s)
      for (let o = n ? -Pt() * s : 0; o < t;) {
        let a = n ? s * (0.85 + Pt() * 1.9) : s,
          c = Pt() * (n ? 60 : 14);
        ((i.fillStyle = `rgb(${232 - c},${219 - c},${198 - c})`),
          i.beginPath(),
          i.roundRect(o + 1, r + 1, a - 2, s - 2, n ? 3 + Pt() * 7 : 0),
          i.fill());
        for (let l = 0; l < 100; l++)
          ((i.fillStyle = l % 2 ? "#5734140a" : "#ffffff15"),
            i.fillRect(
              o + Pt() * (a - 18),
              r + Pt() * (s - 7),
              Pt() * 18,
              Pt() * 7,
            ));
        o += a;
      }
  }
  var se = qi("#897e6b", 3.2, 43, (i, t) => ed(i, t, 16, !0)),
    Ie = qi("#a99d87", 3.2, 20, (i, t) => ed(i, t, 4, !1)),
    Ya = qi("#f7f1e4", 2, 24),
    Le = qi("#ae7446", 2, 16, (i, t) => {
      for (let e = 0; e < t; e += 64) {
        ((i.fillStyle = `rgba(63,28,5,${Pt() * 0.28})`),
          i.fillRect(e, 0, 64, t),
          (i.fillStyle = "#573719"),
          i.fillRect(e, 0, 2, t));
        for (let n = 0; n < 180; n++)
          ((i.fillStyle = n % 2 ? "#ffd89720" : "#411e0922"),
            i.fillRect(e + Pt() * 64, Pt() * t, Pt() * 2, Pt() * 320));
      }
    }),
    Nr = qi("#a89e63", 10, 58, (i, t) => {
      for (let e = 0; e < 48e3; e++)
        ((i.fillStyle = ["#62653130", "#dac18544", "#494e1e2a"][e % 3]),
          i.fillRect(Pt() * t, Pt() * t, Pt() * 12, Pt() * 17));
    }),
    ue = tn("#32312b"),
    Be = qi("#f3e9d6", 1, 38),
    Lc = qi("#c1a280", 2, 65, (i, t) => {
      for (let e = 0; e < t; e += 8)
        ((i.fillStyle = "#fff6dc44"),
          i.fillRect(e, 0, 2, t),
          i.fillRect(0, e, t, 2));
    }),
    Dc = new MeshBasicMaterial({
      map: Xi(128, (i, t) => {
        let e = i.createRadialGradient(64, 64, 8, 64, 64, 64);
        (e.addColorStop(0, "#21180fc4"),
          e.addColorStop(0.6, "#21180f77"),
          e.addColorStop(1, "#21180f00"),
          (i.fillStyle = e),
          i.fillRect(0, 0, t, t));
      }),
      transparent: !0,
      depthWrite: !1,
      opacity: 0.75,
    }),
    lM = new MeshBasicMaterial({
      map: Xi(256, (i, t) => {
        ((i.fillStyle = "#efdfbc"),
          i.fillRect(0, 0, t, t),
          (i.fillStyle = "#c46438"),
          i.beginPath(),
          i.arc(158, 100, 60, 0, Math.PI * 2),
          i.fill());
        for (let [e, n] of ["#a49b63", "#5d7157", "#2c493d"].entries()) {
          ((i.fillStyle = n), i.beginPath(), i.moveTo(0, t));
          for (let s = 0; s <= t; s++)
            i.lineTo(s, 144 + e * 38 + 26 * Math.sin(s * 0.02 + e * 4));
          (i.lineTo(t, t), i.fill());
        }
      }),
    }),
    Nc = tn("#ac5e3b"),
    Ur = tn("#7d895f"),
    Zn = new MeshBasicMaterial({ color: "#fff1bf" }),
    Ti = new MeshPhongMaterial({
      color: "#7ba4ac",
      transparent: !0,
      opacity: 0.22,
      shininess: 95,
      depthWrite: !1,
    });
  function Fr(i) {
    let t = new Map();
    function e(o, a, c, l, h, f = 0, u = 0) {
      (a.rotateX(f).rotateY(u).translate(c, l, h),
        t.has(o) || t.set(o, []),
        t.get(o).push(a.index ? a.toNonIndexed() : a));
    }
    function n(o, a, c, l, h, f, u, d = 0) {
      let p = new BoxGeometry(h, f, u),
        x = p.attributes.uv;
      for (let m = 0; m < x.count; m++)
        x.setXY(
          m,
          x.getX(m) * (m < 8 ? u : h),
          x.getY(m) * (m >= 8 && m < 16 ? u : f),
        );
      e(o, p, a, c, l, 0, d);
    }
    function s(o, a, c, l, h, f, u, d = 0) {
      e(o, new RoundedBoxGeometry(h, f, u, 2, 0.075), a, c, l, d);
    }
    function r() {
      for (let [o, a] of t) {
        let c = new Mesh(mergeGeometries(a), o);
        ((c.castShadow = o !== Ti && o !== Zn && o !== Dc),
          (c.receiveShadow = o !== Dc),
          i.add(c));
      }
    }
    return { add: e, box: n, cushion: s, finish: r };
  }
  var jt = (i) => -7 + i / 40,
    ee = (i) => -25.55 + i / 40;
  // The lower floor sits east of the upper floor, flush with the guest wing.
  var lo = 192;
  var vt = {
      west: 310,
      turn: 362,
      east: 454.8,
      north: 134,
      split: 186,
      southRun: 190,
      south: 242,
      exit: 514.8,
      rise: 0.17,
      tread: 11.6,
    },
    Jt = { west: 318 + lo, east: 478 + lo, north: 458, south: 778 },
    nd = [0, 144, 508, 652],
    oe = (i, t, e) => [jt(i), t, ee(e)];
  function id(i) {
    let { box: t, add: e, cushion: n, finish: s } = Fr(i),
      r = tn("#566b36"),
      o = Nr.clone(),
      a = Ie.clone(),
      c = tn("#dbcab3"),
      l = tn("#396f68");
    (o.color.set("#78894e"), a.color.set("#756755"));
    let h = 2.94,
      f = (w) => w / 40;
    function u(w, L, I, k, j, tt, xt) {
      t(w, jt((L + k) / 2), tt, ee((I + j) / 2), f(k - L), xt, f(j - I));
    }
    let d = (w, L, I, k, j = 0, tt = Ie, xt = 0.18) =>
        u(tt, w, L, I, k, j - xt / 2, xt),
      p = (w, L, I, k = 0, j = Ya, tt = h) =>
        u(j, L, w - 3, I, w + 3, k + tt / 2, tt),
      x = (w, L, I, k = 0, j = Ya, tt = h) =>
        u(j, w - 3, L, w + 3, I, k + tt / 2, tt),
      m = (w, L, I, k, j = 0.9, tt = 0) => u(Le, w, L, I, k, tt + j / 2, j);
    function g(w, L, I, k, j, tt, xt) {
      t(w, jt(L), I, ee(k), j, tt, xt);
    }
    function M(w, L, I, k, j, tt, xt, Z = 0) {
      n(w, jt(L), I, ee(k), j, tt, xt, Z);
    }
    function R(w, L, I, k, j, tt, xt = j) {
      e(w, new CylinderGeometry(j, xt, tt, 24), jt(L), I, ee(k));
    }
    function T(w, L, I) {
      g(Zn, w, L, I, 0.42, 0.045, 0.1);
    }
    function A(w, L, I, k, j, tt = !0) {
      u(Ti, w, I - 0.5, L, I + 0.5, k + h / 2, h - 0.06);
      for (let xt = 0; xt <= j; xt++)
        g(ue, w + ((L - w) * xt) / j, k + h / 2, I, 0.06, h, 0.12);
      for (let xt of [0.033, h - 0.033])
        u(ue, w, I - 2, L, I + 2, k + xt, 0.065);
      if (tt)
        for (let xt of [-1, 1])
          for (let Z = 0; Z < 6; Z++)
            R(
              Z % 2 ? Be : c,
              (w + L) / 2 + xt * ((L - w) / 2 - 5 - Z * 2.7),
              k + h / 2,
              I - 6,
              0.042,
              h - 0.18,
            );
    }
    function S(w, L, I, k = 0.7) {
      (R(Nc, w, L + k * 0.29, I, k * 0.33, k * 0.58, k * 0.24),
        R(ue, w, L + k * 0.58, I, k * 0.3, 0.024));
      for (let j = 0; j < 13; j++) {
        let tt = j * 2.4,
          xt = 0.91 - j * 0.051,
          Z = k * (0.55 + j * 0.031),
          ut = Z * 0.47 * Math.sin(xt);
        e(
          j % 3 ? r : Ur,
          new SphereGeometry(1, 8, 6).scale(k * 0.076, Z * 0.52, k * 0.026),
          jt(w) + ut * Math.sin(tt),
          L + k * 0.57 + Z * 0.49 * Math.cos(xt),
          ee(I) + ut * Math.cos(tt),
          xt,
          tt,
        );
      }
    }
    function _(w, L, I = 0) {
      g(Le, w, I + 0.77, L, 3, 0.105, 1);
      for (let k of [-1.12, 1.12])
        for (let j of [-0.35, 0.35])
          g(ue, w + k * 40, I + 0.36, L + j * 40, 0.08, 0.72, 0.08);
      for (let k of [-45, -15, 15, 45])
        for (let j of [-1, 1]) {
          let tt = L + j * 36;
          (M(Be, w + k, I + 0.46, tt, 0.51, 0.13, 0.51),
            g(Le, w + k, I + 0.7, tt + j * 9, 0.52, 0.45, 0.06));
          for (let xt of [-8, 8])
            for (let Z of [-8, 8])
              g(ue, w + k + xt, I + 0.22, tt + Z, 0.045, 0.44, 0.045);
        }
      S(w, I + 0.83, L, 0.28);
    }
    function b(w, L, I, k, j = 0) {
      (M(Be, w, j + 0.32, L, I, 0.45, k),
        M(Be, w, j + 0.65, L + 17 * k, I, 0.51, 0.22, -0.12));
      for (let tt = 1; tt <= Math.floor(I); tt++)
        M(
          tt % 2 ? Nc : Ur,
          w + 40 * I * (tt / (Math.floor(I) + 1) - 0.5),
          j + 0.63,
          L + 5,
          0.37,
          0.31,
          0.16,
          -0.16,
        );
    }
    function F(w, L, I, k, j) {
      let tt = w + I / 2,
        xt = L + k / 2;
      (g(Le, tt, j + 0.22, xt, f(I), 0.36, f(k)),
        M(Be, tt, j + 0.46, xt, f(I), 0.25, f(k)),
        M(Ur, w + I * 0.3, j + 0.61, xt, f(I * 0.5), 0.06, f(k - 0.13)));
      let Z = k > 50 ? [-k * 0.24, k * 0.24] : [0];
      for (let ut of Z)
        M(Be, w + I * 0.83, j + 0.65, xt + ut, 0.36, 0.15, f(k) * 0.39);
      g(Le, w + I + 1, j + 0.53, xt, 0.065, 1.06, f(k));
    }
    function P(w, L, I) {
      (g(Le, w, I + 0.43, L, 0.6, 0.84, 0.48),
        M(Be, w, I + 0.89, L, 0.59, 0.13, 0.46),
        g(ue, w, I + 1, L - 6, 0.04, 0.17, 0.055));
    }
    (d(0, 0, 988, vt.north),
      d(0, vt.north, vt.west, vt.south),
      d(vt.east, vt.north, 988, vt.south),
      d(0, vt.south, 988, 302),
      d(730, 302, 988, 482),
      p(0, 0, 464, 0, se),
      p(0, 524, 988, 0, se),
      u(Le, 464, -2, 524, 2, 2.7, 0.48),
      A(464, 524, 0, 0, 2, !1),
      x(0, 0, 302, 0, se),
      x(988, 0, 482, 0, se),
      A(0, 452, 302, 0, 5),
      A(452, 536, 302, 0, 2, !1),
      A(536, 730, 302, 0, 3),
      x(730, 302, 482, 0, se),
      p(482, 730, 750, 0, se),
      p(482, 865, 988, 0, se),
      A(750, 865, 482, 0, 3),
      x(324, 0, 54),
      x(416, 0, 54),
      p(54, 324, 374),
      p(54, 410, 416),
      m(338, 13, 401, 29, 0.97),
      m(297, 4, 321, 80, 2.24),
      m(321, 60, 371, 80, 0.72),
      m(419, 4, 443, 80, 2.24),
      x(876, 0, 38),
      x(876, 78, 194),
      x(876, 234, 302),
      p(122, 876, 988),
      p(302, 730, 812),
      p(302, 852, 988),
      d(876, 122, 988, 302, 0.012, c, 0.016),
      P(911, 151, 0),
      g(Be, 954, 0.25, 261, 0.44, 0.5, 0.68),
      u(Ti, 942, 124, 945, 189, 1.03, 2.06),
      m(880, 5, 982, 24, 1.95),
      m(965, 24, 982, 118, 1.95),
      F(900, 320, 80, 40, 0),
      F(900, 410, 80, 40, 0),
      m(734, 305, 808, 329, 2.03),
      m(766, 449, 850, 475, 0.75),
      M(Be, 808, 0.46, 433, 0.49, 0.12, 0.49),
      b(762, 391, 0.91, 0.86),
      d(69, 94, 262, 270, 0.022, Lc, 0.018),
      b(166, 112, 4.7, 0.88),
      b(241, 201, 0.95, 3.35),
      M(Be, 92, 0.42, 61, 0.96, 0.53, 0.86),
      M(Be, 220, 0.42, 61, 0.96, 0.53, 0.86),
      m(101, 144, 154, 221, 0.44),
      m(4, 113, 27, 252, 0.72),
      g(ue, 7, 1.47, 179, 0.07, 1.03, 2.65),
      u(se, 104, 3, 208, 20, 1.47, 2.94),
      g(ue, 156, 0.65, 21, 1.34, 0.69, 0.07),
      g(Zn, 156, 0.44, 23, 1.04, 0.08, 0.032),
      m(584, 4, 748, 32),
      d(584, 4, 748, 33, 0.98, Ie, 0.08),
      m(758, 4, 868, 32),
      d(758, 4, 868, 33, 0.98, Ie, 0.08),
      m(602, 76, 722, 112),
      d(600, 75, 724, 113, 0.98, Ie, 0.08));
    for (let w of [634, 690])
      (R(ue, w, 2.58, 94, 0.013, 0.68), R(Zn, w, 2.17, 94, 0.11, 0.2, 0.18));
    (_(662, 204),
      d(lo, 282, lo + 796, 714, -3.06),
      d(0, 282, lo, 714, -3.06),
      d(vt.west, vt.north, vt.exit, 282, -3.06),
      p(282, 0, vt.east, -3.06, se),
      p(282, vt.exit, lo + 796, -3.06, se));
    for (let [w, L] of [
      [282, 298],
      [346, 714],
    ])
      x(lo, w, L, -3.06, se);
    for (let [w, L] of [
      [282, 286],
      [358, 714],
    ])
      x(lo + 796, w, L, -3.06, se);
    (x(vt.west, vt.north, 282, -3.06, se),
      p(vt.north, vt.west, vt.east, -3.06, se),
      x(vt.exit, vt.split, 282, -3.06, se),
      p(vt.split, vt.east, vt.exit, -3.06, se));
    for (let w of nd.map((n) => n + lo)) {
      (p(362, w, w + 6, -3.06),
        p(362, w + 42, w + 144, -3.06),
        x(w + 46, 362, 410, -3.06),
        x(w + 46, 446, 460, -3.06),
        p(460, w + 46, w + 144, -3.06),
        d(w + 47, 363, w + 142, 459, -3.06 + 0.013, c, 0.016),
        P(w + 62, 379, -3.06),
        g(Be, w + 119, -3.06 + 0.25, 443, 0.43, 0.48, 0.66),
        u(Ti, w + 101, 365, w + 104, 410, -3.06 + 0.99, 1.98),
        m(w + 4, 467, w + 28, 543, 2.13, -3.06),
        d(w + 38, 509, w + 140, 608, -3.06 + 0.017, Lc, 0.013),
        F(w + 51, 518, 80, 72, -3.06));
      for (let L of [506, 604])
        (m(w + 114, L - 6, w + 135, L + 6, 0.53, -3.06),
          T(w + 124, -3.06 + 1.23, L));
      A(w + 3, w + 141, 714, -3.06, 3);
      for (let L = 0; L < 7; L++)
        g(Le, w + 10 + L * 3, -3.06 + h / 2, 715, 0.055, h, 0.14);
      S(w + 116, -3.06, 741, 0.78);
    }
    for (let w of [144, 288, 508, 652]) x(w + lo, 362, 714, -3.06, se);
    for (let [w, L] of [
      [lo, lo + 288],
      [lo + 508, lo + 796],
      [0, lo],
    ])
      d(w, w ? 362 : 302, L, 714, -0.197, Ya, 0.038);
    (p(362, lo + 288, lo + 308, -3.06),
      p(362, lo + 348, lo + 508, -3.06),
      p(458, lo + 288, lo + 508, -3.06, se),
      m(lo + 386, 391, lo + 477, 418, 1.27, -3.06),
      R(ue, lo + 402, -3.06 + 0.38, 430, 0.29, 0.76),
      R(ue, lo + 432, -3.06 + 0.38, 430, 0.29, 0.76),
      d(0, 714, lo + 796, 765, -3.06, Ie),
      d(0, 765, lo + 796, 874, -3.06, o, 0.14),
      _(96, 540, -3.06),
      S(28, -3.06, 690, 0.8),
      S(164, -3.06, 306, 0.7));
    for (let w = 0; w < 8; w++) {
      let L = vt.east - w * vt.tread,
        I = vt.turn + w * vt.tread;
      (d(L - vt.tread, vt.north, L, vt.split, -(w + 1) * vt.rise, Le, 0.17),
        d(
          I,
          vt.southRun,
          I + vt.tread,
          vt.south,
          -1.53 - (w + 1) * vt.rise,
          Le,
          0.17,
        ));
    }
    (d(vt.west, vt.north, vt.turn, vt.south, -1.53, Le, 0.17),
      d(vt.east, vt.split, vt.exit, 282, -3.06, se, 0.18));
    for (let [w, L, I] of [
      [vt.north, vt.west, vt.east],
      [vt.south, vt.west, vt.east],
    ])
      p(w, L, I, 0, se, 0.94);
    (x(vt.west, vt.north, vt.south, 0, se, 0.94),
      x(vt.east, vt.split + 4, vt.south, 0, se, 0.94));
    let B = 7 * vt.rise,
      z = f(7 * vt.tread),
      U = Math.atan2(B, z),
      G = new Mesh(new BoxGeometry(Math.hypot(z, B), 0.045, 0.055), ue);
    (G.position.set(jt((vt.turn + vt.east) / 2), 0.96 - 4.5 * vt.rise, ee(188)),
      (G.rotation.z = U),
      i.add(G));
    for (let w = 0; w < 8; w++)
      g(
        ue,
        vt.east - (w + 0.5) * vt.tread,
        -(w + 1) * vt.rise + 0.48,
        188,
        0.045,
        0.96,
        0.05,
      );
    (d(42, 302, 730, 458, 0),
      d(0, 302, 42, 458, -0.018, o),
      d(0, 458, Jt.west, 714, -0.018, o),
      d(Jt.east, 458, 730, 482, -0.018, o),
      d(Jt.east, 482, lo + 796, 714, -0.018, o));
    for (let [w, L] of [
      [0, Jt.west],
      [Jt.east, lo + 796],
    ]) {
      (p(714, w, L, -0.18, ue, 0.18),
        u(Ti, w, 713, L, 715, 0.44, 0.9),
        u(ue, w, 712, L, 716, 0.91, 0.04));
      for (let I = w + 4; I < L; I += 49)
        g(ue, I, 0.44, 714, 0.043, 0.93, 0.056);
    }
    for (let [w, L, I] of [
      [0, 305, 714],
      [lo + 796, 482, 714],
    ]) {
      (u(Ti, w - 1, L, w + 1, I, 0.44, 0.9),
        u(ue, w - 2, L, w + 2, I, 0.91, 0.045));
      for (let k = L + 3; k <= I; k += 48)
        g(ue, w, 0.44, k, 0.045, 0.93, 0.057);
    }
    (_(622, 380),
      b(171, 360, 3.9, 0.9),
      b(109, 405, 0.89, 0.98),
      b(232, 405, 0.89, 0.98),
      m(143, 393, 199, 421, 0.4));
    for (let [w, L] of [
      [87, 265],
      [545, 694],
    ]) {
      for (let I = w; I <= L; I += 9) g(Le, I, 2.81, 371, 0.11, 0.16, 3.55);
      u(Le, w - 4, 437, L + 4, 443, 2.73, 0.18);
      for (let I of [w, L]) g(ue, I, 1.34, 440, 0.12, 2.68, 0.12);
      T((w + L) / 2, 2.72, 395);
    }
    for (let [w, L] of [
      [115, 590],
      [740, 578],
    ]) {
      for (let I of [-24, 24])
        (g(Le, w + I, 0.13, L, 1.06, 0.22, 2.17),
          M(Be, w + I, 0.31, L + 10, 1.01, 0.14, 1.61),
          M(Be, w + I, 0.48, L - 32, 1.01, 0.15, 0.68, 0.59),
          M(Ur, w + I, 0.66, L - 39, 0.65, 0.14, 0.29, 0.59));
      (R(Le, w, 1.01, L - 49, 0.023, 2),
        R(Be, w, 1.99, L - 49, 1.13, 0.16, 1.38),
        R(Be, w, 2.115, L - 49, 0.1, 0.1, 1.13));
    }
    for (let [w, L] of [
      [20, 497],
      [28, 685],
      [290, 684],
      [470, 686],
      [772, 508],
      [775, 684],
      [272, 446],
      [712, 435],
    ])
      S(w, 0, L, 1);
    for (let [w, L, I] of [
      [Jt.west, Jt.north, Jt.south],
      [Jt.east, Jt.north, Jt.south],
    ])
      (u(se, w - 3, L, w + 3, I, -3.06 / 2, 3.06),
        u(Ie, w - 4, L, w + 4, I, -0.039, 0.078));
    (u(l, Jt.west, Jt.south - 4, Jt.east, Jt.south + 3, -0.24, 0.48),
      p(Jt.south, Jt.west, Jt.east, -3.06, se, 2.59),
      d(Jt.west, Jt.north, Jt.east, Jt.south, -1.37, l),
      d(Jt.west, Jt.north - 5, Jt.east, Jt.north + 2, 0, Ie, 0.09),
      d(-12, -12, 739, 314, 3.18, a, 0.24),
      d(739, -12, 1e3, 494, 3.18, a, 0.24));
    for (let [w, L, I, k] of [
      [-13, -13, 1001, -9],
      [-13, 310, 735, 314],
      [735, 490, 1001, 494],
      [-13, -9, -9, 310],
      [997, -9, 1001, 490],
      [735, 314, 739, 490],
    ])
      u(ue, w, L, I, k, 3.12, 0.15);
    for (let [w, L] of [
      [6, 310],
      [6, 510],
      [6, 708],
    ])
      g(se, w, -3.06 / 2, L, 0.28, 3.06, 0.28);
    s();
    let X = Xi(256, (w, L) => {
      let I = w.createImageData(L, L);
      for (let k = 0; k < L * L; k++) {
        let j = ((k % L) * 2 * Math.PI) / L,
          tt = (Math.floor(k / L) * 2 * Math.PI) / L;
        I.data.set(
          [
            128 + 20 * Math.sin(j * 6 + 2 * Math.cos(tt * 4)),
            128 + 21 * Math.cos(tt * 7 + 3 * Math.sin(j * 3)),
            250,
            255,
          ],
          4 * k,
        );
      }
      w.putImageData(I, 0, 0);
    });
    X.colorSpace = NoColorSpace;
    let Y = new Water(
      new PlaneGeometry(f(Jt.east - Jt.west), f(Jt.south - Jt.north)),
      {
        waterNormals: X,
        distortionScale: 0.32,
        textureWidth: 512,
        textureHeight: 512,
        waterColor: 1492692,
        sunColor: 16774362,
      },
    );
    return (
      (Y.material.uniforms.size.value = 24),
      (Y.rotation.x = -Math.PI / 2),
      Y.position.set(
        jt((Jt.west + Jt.east) / 2),
        -0.082,
        ee((Jt.north + Jt.south) / 2),
      ),
      i.add(Y),
      Y
    );
  }
  // Local metres (east, south), registered near the previous northeast site corner.
  const parcel = [
    [-51.899, 255.812],
    [34.800, -35.080],
    [24.499, -36.190],
    [-9.836, -43.962],
    [-9.836, -38.411],
    [-19.278, -15.095],
    [-22.712, -5.103],
    [-28.720, 7.110],
    [-28.720, 13.772],
    [-27.004, 30.426],
    [-38.163, 52.632],
    [-45.030, 65.955],
    [-57.048, 83.719],
    [-72.499, 111.476],
    [-72.499, 119.248],
    [-82.800, 130.350],
    [-88.809, 147.005],
    [-82.801, 156.997],
    [-80.226, 166.990],
    [-81.084, 182.534],
    [-83.660, 198.077],
    [-90.527, 205.849],
    [-99.970, 209.180],
    [-101.687, 216.952],
    [-111.129, 226.944],
  ];
  const parcelBounds = {
    west: Math.min(...parcel.map(([x]) => x)),
    east: Math.max(...parcel.map(([x]) => x)),
    north: Math.min(...parcel.map(([, z]) => z)),
    south: Math.max(...parcel.map(([, z]) => z)),
  };
  function sd(i) {
    let t = Xi(256, (l, h) => {
        for (let f = 0; f < 850; f++) {
          let u = Pt() * Math.PI * 2,
            d = Pt() ** 0.65 * 0.46 * h,
            p = h / 2 + Math.cos(u) * d,
            x = h / 2 + Math.sin(u) * d,
            m = 33 + Pt() * 46 + (h - x) / 10;
          ((l.fillStyle = `hsl(65,12%,${m}%)`),
            l.beginPath(),
            l.ellipse(
              p,
              x,
              2 + Pt() * 4,
              5 + Pt() * 8,
              Pt() * Math.PI,
              0,
              Math.PI * 2,
            ),
            l.fill());
        }
      }),
      e = new MeshLambertMaterial({
        map: t,
        alphaTest: 0.48,
        side: DoubleSide,
      }),
      n = tn("#67513b"),
      s = new Map();
    function r(l, h, f, u, d, p, x, m, g = 0, M = 0, R = 0) {
      let T = new Object3D();
      (T.position.set(h, f, u),
        T.rotation.set(g, M, R),
        T.scale.set(d, p, x),
        T.updateMatrix(),
        s.has(l) || s.set(l, []),
        s.get(l).push([T.matrix, new Color(m)]));
    }
    function o(l, h, f, u, d, p, x) {
      for (let m = 0; m < p; m++) {
        let g = Pt() * Math.PI * 2,
          M = Pt() * 0.52,
          R = Pt() - 0.5;
        r(
          e,
          l + u * M * Math.sin(g),
          h + R * d * 0.85,
          f + u * M * Math.cos(g),
          u * (0.58 + Pt() * 0.5),
          d * (0.75 + Pt() * 0.45),
          1,
          new Color(x).multiplyScalar(0.66 + R * 0.56 + Pt() * 0.4),
          (Pt() - 0.5) * 0.92,
          g,
          (Pt() - 0.5) * 0.62,
        );
      }
    }
    function a(l, h, f, u) {
      r(
        n,
        l,
        f * 0.26 + u,
        h,
        f * 0.055,
        f * 0.55,
        f * 0.055,
        16777215,
        0,
        0,
        0.08,
      );
      for (let d = 0; d < 5; d++) {
        let p = d * 1.257;
        (r(
          n,
          l + Math.cos(p) * f * 0.1,
          f * 0.48 + u,
          h - Math.sin(p) * f * 0.1,
          f * 0.023,
          f * 0.31,
          f * 0.023,
          16777215,
          0,
          p,
          -0.8,
        ),
          o(
            l + Math.cos(p) * f * 0.24,
            f * (0.67 + Pt() * 0.18) + u,
            h - Math.sin(p) * f * 0.24,
            f * 0.43,
            f * 0.38,
            11,
            10003807,
          ));
      }
    }
    function c() {
      for (let [l, h] of s) {
        let f = new BoxGeometry();
        (l === e && (f = new PlaneGeometry()),
          l === n && (f = new CylinderGeometry(0.35, 0.62, 1, 7)));
        let u = new InstancedMesh(f, l, h.length);
        (h.forEach(([d, p], x) => {
          (u.setMatrixAt(x, d), u.setColorAt(x, p));
        }),
          (u.castShadow = !0),
          (u.receiveShadow = !0),
          i.add(u));
      }
    }
    return { crown: o, tree: a, finish: c };
  }
  var R_ = 76 / 367,
    Ai = (i, t = 0) => -(i + 32) * R_ + 0.14 * t;
  var Oc = jt(0),
    Ka = ee(0),
    $a = jt(lo + 796),
    od = jt(-60),
    kM = ee(282),
    Ei = Math.atan2(7, 35),
    qe = (i) => -45 + (i + 10) * Math.tan(Ei),
    ze = 7.5,
    garageShift = 2.4,
    garageBack = (x) => qe(x) + garageShift,
    Bc = 6.3,
    apronDepth = 5.1,
    Ja = 12.4,
    Uc = -7.5,
    ja = 1.7;
  function Fc(i, t, e) {
    let n = new CatmullRomCurve3(i.map(([r, o]) => new Vector3(r, 0, o))),
      s = Math.ceil(n.getLength() * 2);
    return n
      .getSpacedPoints(s)
      .map((r, o) => ((r.y = MathUtils.lerp(t, e, o / s)), r));
  }
  var Is = Math.cos(Ei),
    Br = Math.sin(Ei);
  function Yi(i, t, shift = garageShift) {
    return [ze + i * Is - t * Br, qe(ze) + shift + i * Br + t * Is];
  }
  var Za = (Uc - ze) / Is,
    zc = -90 / 285,
    I_ = (ja + 0.7) * Math.hypot(1, zc),
    li = (i) => 35 + (i + 35) * zc - I_,
    on = ee(322),
    zr = -25,
    Ls = Fc(
      [
        Yi(Za, 0, 0),
        Yi(Za + 4, 4, garageShift / 2),
        Yi(Za + 7, 7),
        Yi(-6.2, 8.85),
        Yi(-3, 9.5),
        Yi(4, 9.5),
        Yi(7, 9.5),
        [22, -30],
        [27, -29],
        [li(zr), zr],
      ],
      0,
      0,
    ),
    Or = Ls.findIndex((i) => i.x >= 12),
    rd = Ls.slice(Or + 1).reduce((i, t, e) => i + t.distanceTo(Ls[Or + e]), 0),
    L_ = (on - zr) * Math.hypot(1, zc),
    ud = (-3.06 * rd) / (rd + L_);
  for (let [i, t] of Ls.entries()) {
    let e = (t.x - ze) * Is + (t.z - qe(ze)) * Br;
    t.y =
      i >= Or
        ? (ud * (i - Or)) / (Ls.length - 1 - Or)
        : Ai(qe(Uc), Uc) * Math.max(0, (e + 6.2) / (Za + 6.2));
  }
  var D_ = Fc(
      [
        [li(zr), zr],
        [li(on), on],
      ],
      ud,
      -3.06,
    ).concat(
      Fc(
        [
          [li(on), on],
          [li(1), 1],
        ],
        -3.06,
        -3.06,
      ).slice(1),
    ),
    Ds = Ls.concat(D_.slice(1));
  function wi(i, t, e, n, s, r) {
    return Math.max(e - i, i - n, s - t, t - r, 0);
  }
  function dd(i, t) {
    let e = Ai(t, i);
    function n(c, l, h) {
      e = MathUtils.lerp(l, e, Math.min(1, c / h));
    }
    let s = i - ze,
      r = t - garageBack(ze),
      o = s * Is + r * Br,
      a = r * Is - s * Br;
    if (
      (n(wi(o, a, -Ja / 2, Ja / 2, 0, Bc + apronDepth), -0.22, 0.8),
      n(wi(i, t, jt(0), jt(988), ee(0), ee(282)), -0.22, 0.85),
      n(wi(i, t, jt(730), jt(988), ee(282), ee(483)), -3.06 - 0.23, 1.4),
      n(wi(i, t, jt(-4), jt(lo + 800), ee(280), ee(874)), -3.06 - 0.19, 1.7),
      n(
        wi(i, t, jt(vt.west - 3), jt(vt.exit + 2), ee(vt.north - 3), ee(282)),
        -3.06 - 0.24,
        0.4,
      ),
      n(wi(i, t, jt(-85), jt(0), ee(284), ee(759)), -3.06 - 0.2, 1),
      n(wi(i, t, jt(494) - 1.2, jt(494) + 1.2, -30, ee(0)), -0.19, 0.9),
      n(wi(i, t, $a, li(on), on - 1.25, on + 1.25), -3.06 - 0.2, 1),
      (i > 9 && t < 14) || t < -24)
    ) {
      let c = 1 / 0,
        l;
      for (let f of Ds) {
        let u = (f.x - i) ** 2 + (f.z - t) ** 2;
        u < c && ((c = u), (l = f.y));
      }
      let h = t < qe(i) + 4 ? 0.5 : 0.11;
      n(Math.max(0, Math.sqrt(c) - ja - 0.3), l - h, 1.7);
    }
    return e;
  }
  var Ns = (i, t) => dd(i, t);
  function addParcel(site, groundHeight) {
    const points = parcel.map(([x, z]) => new Vector3(x, 0, z));
    const edges = points.map((point, index) =>
      points[(index + 1) % points.length].clone().sub(point),
    );
    const normals = edges.map(({ x, z }) => new Vector3(-z, 0, x).normalize());
    const halfWidth = 0.22;
    const corners = normals.map((normal, index) => {
      const previous = normals[(index + normals.length - 1) % normals.length];
      return normal.clone().add(previous).multiplyScalar(
        halfWidth / (1 + normal.dot(previous)),
      );
    });
    const cross = (a, b) => a.x * b.z - a.z * b.x;
    let gate;
    for (let roadIndex = 0; roadIndex < 12 && !gate; roadIndex++) {
      const start = Ls[roadIndex];
      const road = Ls[roadIndex + 1].clone().sub(start);
      for (const [index, edge] of edges.entries()) {
        const denominator = cross(edge, road);
        if (Math.abs(denominator) < 1e-8) continue;
        const offset = start.clone().sub(points[index]);
        const center = cross(offset, road) / denominator;
        const roadFraction = cross(offset, edge) / denominator;
        if (center < 0 || center > 1 || roadFraction < 0 || roadFraction > 1)
          continue;
        const roadLength = Math.hypot(road.x, road.z);
        const halfGap = (ja + 0.25 + halfWidth) * roadLength / Math.abs(denominator);
        gate = { index, from: center - halfGap, to: center + halfGap };
        break;
      }
    }
    if (!gate || gate.from < 0 || gate.to > 1)
      throw new Error("Parsel giriş açıklığı yol sınırıyla eşleşmedi.");
    const gateEdgeLength = edges[gate.index].length();
    if (gate.from * gateEdgeLength < 2 * halfWidth) gate.from = 0;
    if ((1 - gate.to) * gateEdgeLength < 2 * halfWidth) gate.to = 1;

    const positions = [], uvs = [], indices = [], outline = [];
    function face(a, b, c, d, length, height) {
      const start = positions.length / 3;
      for (const point of [a, b, c, d]) positions.push(...point);
      uvs.push(0, 0, length, 0, length, height, 0, height);
      indices.push(start, start + 1, start + 2, start, start + 2, start + 3);
    }
    for (const [index, edge] of edges.entries()) {
      const length = edge.length();
      const centerAt = (fraction) => points[index].clone().addScaledVector(edge, fraction);
      const offsetAt = (fraction) => fraction === 0 ? corners[index]
        : fraction === 1 ? corners[(index + 1) % points.length]
          : normals[index].clone().multiplyScalar(halfWidth);
      const outlineSteps = Math.ceil(length);
      for (let step = 0; step < outlineSteps; step++) {
        const point = centerAt(step / outlineSteps);
        point.y = groundHeight(point.x, point.z) + 0.12;
        outline.push(point);
      }
      const runs = index === gate.index ? [[0, gate.from], [gate.to, 1]] : [[0, 1]];
      for (const [from, to] of runs) {
        const steps = Math.ceil(length * (to - from) / 1.5);
        for (let step = 0; step < steps; step++) {
          const a = MathUtils.lerp(from, to, step / steps);
          const b = MathUtils.lerp(from, to, (step + 1) / steps);
          const start = centerAt(a), end = centerAt(b), middle = centerAt((a + b) / 2);
          const leftStart = start.clone().add(offsetAt(a));
          const rightStart = start.clone().sub(offsetAt(a));
          const leftEnd = end.clone().add(offsetAt(b));
          const rightEnd = end.clone().sub(offsetAt(b));
          const ground = [leftStart, rightStart, leftEnd, rightEnd, middle]
            .map(({ x, z }) => groundHeight(x, z));
          const top = Math.max(ground[4] + 1, ...ground.map((height) => height + 0.72));
          const bottom = Math.min(...ground) - 0.26;
          const at = ({ x, z }, y) => [x, y, z];
          const al = at(leftStart, bottom), ar = at(rightStart, bottom);
          const bl = at(leftEnd, bottom), br = at(rightEnd, bottom);
          const AL = at(leftStart, top), AR = at(rightStart, top);
          const BL = at(leftEnd, top), BR = at(rightEnd, top);
          const run = length * (b - a), height = top - bottom, width = 2 * halfWidth;
          face(al, bl, BL, AL, run, height);
          face(br, ar, AR, BR, run, height);
          face(AL, BL, BR, AR, run, width);
          face(ar, al, AL, AR, width, height);
          face(bl, br, BR, BL, width, height);
        }
      }
    }
    const stone = new BufferGeometry();
    stone.setAttribute("position", new Float32BufferAttribute(positions, 3));
    stone.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
    stone.setIndex(indices);
    stone.computeVertexNormals();
    const wall = new Mesh(stone, se);
    wall.name = "Parcel stone wall";
    wall.castShadow = wall.receiveShadow = true;
    const line = new LineLoop(
      new BufferGeometry().setFromPoints(outline),
      new LineBasicMaterial({ color: 16773035, transparent: true, opacity: 0.8, depthTest: false }),
    );
    line.renderOrder = 10;
    site.add(wall, line);
    return line;
  }
  function N_(i) {
    let t = (u, d) => {
        let p = [];
        for (let x = -650; x < 650;)
          (p.push(x), (x += x < u - 8 || x > d + 8 ? 8 : 0.32));
        return p;
      },
      e = t(-20, 34),
      n = t(-50, 4),
      s = new PlaneGeometry(1, 1, e.length - 1, n.length - 1),
      { position: r, uv: o } = s.attributes,
      a = [];
    for (let [u, d] of n.entries())
      for (let [p, x] of e.entries()) {
        let m = u * e.length + p,
          M = x > -30 && x < 45 && d > -56 && d < 12 ? Ns(x, d) : Ai(d, x);
        (r.setXYZ(m, x, M, d), o.setXY(m, x, d));
        let R =
          0.86 +
          0.09 * Math.sin(x * 0.55 + d * 0.22) +
          0.085 * Math.cos(d * 0.53 - x * 0.35) +
          Pt() * 0.09;
        a.push(R, R, 0.88 * R);
      }
    (s.setAttribute("color", new Float32BufferAttribute(a, 3)),
      s.computeVertexNormals());
    let c = Nr.clone();
    c.vertexColors = !0;
    let l = new Mesh(s, c);
    ((l.receiveShadow = !0), i.add(l));
    function cellAt(axis, value) {
      let low = 0, high = axis.length - 1;
      while (high - low > 1) {
        const middle = (low + high) >> 1;
        if (axis[middle] <= value) low = middle;
        else high = middle;
      }
      return low;
    }
    return addParcel(i, (x, z) => {
      const column = cellAt(e, x), row = cellAt(n, z);
      const u = (x - e[column]) / (e[column + 1] - e[column]);
      const v = (z - n[row]) / (n[row + 1] - n[row]);
      const a = row * e.length + column, b = a + e.length;
      // Match the two triangles of the rendered terrain cell.
      if (u + v <= 1)
        return (1 - u - v) * r.getY(a) + u * r.getY(a + 1) + v * r.getY(b);
      return (u + v - 1) * r.getY(b + 1) + (1 - v) * r.getY(a + 1) + (1 - u) * r.getY(b);
    });
  }
  function fd(i, t, e, n) {
    let s = [],
      r = [],
      o = [],
      a = 0;
    t.forEach((h, f) => {
      let u = t[Math.min(f + 1, t.length - 1)]
          .clone()
          .sub(t[Math.max(f - 1, 0)]),
        d = new Vector3(-u.z, 0, u.x).setLength(e);
      f && (a += h.distanceTo(t[f - 1]));
      for (let x of [-1, 1]) {
        let m = h.clone().addScaledVector(d, x);
        if (t !== Ds) m.y = Ai(m.z, m.x);
        else if (f < 8) {
          let g = x * e * (1 - f / 8);
          ((m.x -= g * Math.cos(Ei + Math.PI / 4)),
            (m.z -= g * Math.sin(Ei + Math.PI / 4)),
            (m.y += (Ai(qe(m.x), m.x) - t[0].y) * (1 - f / 8)));
        }
        (s.push(m.x, m.y + 0.045, m.z, m.x, m.y - 0.48, m.z),
          o.push(x * e, a, x * e + 0.52, a));
      }
      let p = f * 4;
      if (f)
        for (let [x, m] of [
          [0, 2],
          [0, 1],
          [2, 3],
        ])
          r.push(p + x - 4, p + m - 4, p + x, p + x, p + m - 4, p + m);
    });
    let c = new BufferGeometry();
    (c.setAttribute("position", new Float32BufferAttribute(s, 3)),
      c.setAttribute("uv", new Float32BufferAttribute(o, 2)),
      c.setIndex(r),
      c.computeVertexNormals(),
      (n.side = DoubleSide));
    let l = new Mesh(c, n);
    ((l.receiveShadow = !0), i.add(l));
  }
  function U_(i) {
    let t = new Group();
    (t.position.set(ze, 0, garageBack(ze)), (t.rotation.y = -Ei), i.add(t));
    let { box: e, add: n, cushion: s, finish: r } = Fr(t),
      o = Ja,
      a = Bc;
    (e(Ie, 0, -0.14, (a + apronDepth) / 2, o, 0.28, a + apronDepth),
      e(se, 0, 1.26, 0.1, o, 2.52, 0.2));
    for (let d of [-1, 1])
      e(se, d * (o / 2 - 0.12), 1.26, a / 2, 0.24, 2.52, a);
    e(ue, 0, 2.53, a / 2, o + 0.3, 0.23, a + 0.38);
    let c = new BoxGeometry(o, 1, a),
      l = c.attributes.position;
    for (let d = 0; d < l.count; d++) {
      let p = ze + l.getX(d) * Math.cos(Ei);
      l.setY(d, l.getY(d) > 0 ? Math.max(2.74, Ai(garageBack(p), p)) : 2.62);
    }
    (c.computeVertexNormals(), n(Nr, c, 0, 0, a / 2));
    let h = tn("#263945"),
      f = tn("#1f2123"),
      u = tn("#a4a7a5");
    for (let d = 0; d <= 4; d++)
      e(se, (d - 2) * 2.975, 1.22, a - 0.11, 0.19, 2.44, 0.35);
    for (let d = 0; d < 4; d++) {
      let p = (d - 1.5) * 2.975,
        x = 3.58,
        m = tn(["#eee8da", "#384b51", "#ad4931", "#c6cac4"][d]);
      ((m.roughness = 0.23),
        e(Le, p, 2.24, a - 0.2, 2.79, 0.36, 0.16),
        e(Zn, p, 2.39, a + 0.04, 2.35, 0.05, 0.08),
        s(m, p, 0.62, x, 1.91, 0.72, 4.49));
      let g = new BoxGeometry(1.8, 0.59, 3.14),
        M = g.attributes.position;
      for (let R = 0; R < M.count; R++)
        M.getY(R) > 0 &&
          (M.setX(R, M.getX(R) * 0.87), M.setZ(R, M.getZ(R) * 0.62 - 0.09));
      (g.computeVertexNormals(),
        n(h, g, p, 1.26, x - 0.16),
        s(m, p, 1.55, x - 0.25, 1.61, 0.1, 2.04),
        e(ue, p, 0.53, x + 2.25, 1.2, 0.22, 0.025),
        e(u, p, 0.5, x + 2.27, 0.45, 0.12, 0.02),
        e(f, p, 0.31, x + 2.23, 1.76, 0.09, 0.06));
      for (let R of [-1, 1]) {
        (e(Zn, p + R * 0.68, 0.79, x + 2.25, 0.4, 0.095, 0.035),
          e(m, p + R * 0.84, 1.24, x, 0.052, 0.61, 0.1),
          s(m, p + R * 0.97, 1.04, x + 0.91, 0.2, 0.12, 0.2));
        for (let T of [-1.41, 1.41])
          for (let [A, S, _] of [
            [f, 0.35, 0.89],
            [u, 0.22, 1],
          ])
            n(
              A,
              new CylinderGeometry(S, S, 0.19, 24).rotateZ(Math.PI / 2),
              p + R * _,
              0.36,
              x + T,
            );
      }
    }
    r();
  }
  function pd(i) {
    let t = N_(i);
    U_(i);
    let e = Ie.clone();
    (e.color.set("#b1a996"), fd(i, Ds, ja, e));
    let n = [];
    for (let c = -360; c <= 360; c += 0.5) {
      let l = qe(c) - 2.5;
      n.push(new Vector3(c, Ai(l, c), l));
    }
    fd(i, n, 2.6, tn("#88857e"));
    let { box: s, finish: r } = Fr(i),
      o = jt(494);
    (s(Ie, o, -0.08, (Ka - 30) / 2, 2.25, 0.2, Ka + 30),
      s(Ie, -0.21, -0.08, -30.5, 6.18, 0.2, 1),
      s(Ie, ($a + li(on)) / 2, -3.06 - 0.11, on, li(on) - $a, 0.22, 1.8),
      s(Ie, od, -3.06 - 0.1, on + 6, 1.4, 0.2, 13.4));
    for (let c of [ee(322), ee(747)])
      s(Ie, Oc - 0.75, -3.06 - 0.1, c, 1.5, 0.2, 1.4);
    for (let [c, l] of Ds.entries())
      if (c % 12 === 0 && c > 40) {
        let h = l.x + (l.z > -26 ? 2 : 0),
          f = l.z + (l.z > -26 ? 0 : 2);
        (s(ue, h, l.y + 0.22, f, 0.15, 1.02, 0.15),
          s(Zn, h, l.y + 0.74, f, 0.16, 0.1, 0.16));
      }
    r();
    let a = sd(i);
    for (let [c, l] of [
      [2.4, 10.1],
      [15, 21.6],
    ])
      for (let h = c; h < l; h += 0.32)
        a.crown(Oc + h, 0.76, Ka - 0.65, 0.72, 0.6 + Pt() * 0.42, 8, 8624721);
    for (let c = 0; c < 640; c++) {
      let l = c < 415 ? Pt() * 144 - 70 : 65 + Pt() * 204,
        h = Pt() * 135 - 65 - l * 0.29;
      Math.abs(l - qe(h) + 2.5) < 5 ||
        (h > -18 && h < 32 && l > -47 && l < 4) ||
        a.tree(h, l, 3 + Pt() * 4.8, Ns(h, l) - 0.14);
    }
    for (let c = 0; c < 390; c++) {
      let l = Pt() * 60 - 24,
        h = Pt() * 50 - 39;
      if (
        h < qe(l) + 1 ||
        (l > jt(-110) && l < jt(1030) && h > ee(-30) && h < ee(885)) ||
        (l > -6 && l < 15 && h < -24) ||
        (l > 4 && Math.abs(h - on) < 1.7) ||
        Ds.some((u) => Math.hypot(u.x - l, u.z - h) < 2.3)
      )
        continue;
      let f = Ns(l, h);
      c % 11 === 0 && h < -6
        ? a.tree(l, h, 3 + Pt() * 2, f - 0.2)
        : a.crown(
            l,
            f + 0.38,
            h,
            0.75 + Pt(),
            0.58 + Pt() * 0.72,
            7,
            [11383414, 8097854, 6717528][c % 3],
          );
    }
    for (let c of [-1, 1])
      for (let l = 0; l < 16; l++) {
        let h = c < 0 ? jt(-102) - Pt() * 0.15 : jt(lo + 828) + Pt() * 0.15,
          f = ee(486) + l * 0.25;
        a.crown(h, 0.58, f, 0.74, 0.54 + Pt() * 0.26, 7, 8427851);
      }
    for (let [c, l, h] of [
      [-18, -21, 5],
      [-19, -12, 5.5],
      [-14, -29, 4.4],
      [-11, -31, 6],
      [-13, -4, 5.8],
      [11, -4, 3.6],
    ])
      a.tree(c, l, h, Ns(c, l) - 0.15);
    for (let c = 0; c < 150; c++) {
      let l = jt(10) + Pt() * 24.6,
        h = ee(888) + Pt() * 1.29;
      a.crown(l, Ns(l, h) + 0.38, h, 0.74, 0.58 + Pt() * 0.5, 7, 9214301);
    }
    return (a.finish(), { line: t });
  }
  var Mn = document.querySelector("canvas"),
    md = document.querySelector("output"),
    F_ = document.querySelector("dialog");
  document.querySelector("#about").onclick = () => F_.showModal();
  function O_() {
    let i = new WebGLRenderer({ canvas: Mn, antialias: !0 });
    (i.setPixelRatio(Math.min(devicePixelRatio, 1.75)),
      (i.toneMapping = ACESFilmicToneMapping),
      (i.shadowMap.enabled = !0),
      (i.shadowMap.type = PCFShadowMap),
      (i.shadowMap.autoUpdate = !1));
    let t = new Scene();
    t.fog = new FogExp2(16641753, 0.009);
    let e = new PerspectiveCamera(42, 1, 0.06, 940),
      n = new OrbitControls(e, Mn);
    ((n.enablePan = !0),
      (n.maxPolarAngle = Math.PI * 0.49),
      (n.rotateSpeed = 0.65));
    let s = id(t),
      r = pd(t),
      o = new DirectionalLight();
    ((o.castShadow = !0),
      o.shadow.mapSize.set(2048, 2048),
      Object.assign(o.shadow.camera, {
        left: -24,
        right: 24,
        top: 24,
        bottom: -24,
        near: 1,
        far: 110,
      }),
      (o.shadow.normalBias = 0.024),
      (o.shadow.bias = -14e-5),
      (o.shadow.radius = 2));
    let a = new HemisphereLight();
    (o.target.position.set(...oe(440, -0.3, 375)), t.add(a, o, o.target));
    let c = [
        oe(163, 2.52, 162),
        oe(635, 2.56, 161),
        oe(807, 2.6, 397),
        oe(174, 2.5, 389),
        oe(627, 2.5, 388),
        oe(lo + 398, 0.19, 659),
        ...[73, 217, 581, 725].map((T) => oe(T + lo, -3.06 + 2.55, 653)),
        oe(lo + 29, -3.06 + 2.34, 327),
        oe(482, -3.06 + 2.46, 321),
        oe(lo + 776, -3.06 + 2.46, 321),
        oe(96, -3.06 + 2.5, 500),
        ...[-4.3, -1.45, 1.45, 4.3].map((T) => {
          const [x, z] = Yi(T, 4.8);
          return [x, 2.21, z];
        }),
      ].map((T) => {
        let A = new PointLight(16758375, 0, 7);
        return (A.position.set(...T), t.add(A), A);
      }),
      l = new Mesh(
        new SphereGeometry(630, 48, 48),
        new ShaderMaterial({
          side: BackSide,
          depthWrite: !1,
          uniforms: {
            topColor: { value: new Color() },
            horizon: { value: t.fog.color },
          },
          vertexShader: `varying float height;
      void main(){height=position.y / 630.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
          fragmentShader: `uniform vec3 topColor,horizon;
      varying float height;
      void main(){
        gl_FragColor=vec4(mix(horizon,topColor,pow(clamp(height*1.85,0.,1.),.55)),1.);
        #include <colorspace_fragment>
      }`,
        }),
      );
    t.add(l);
    let h = [
      {
        direction: [-26, 30, 35],
        sun: 16772817,
        power: 3.2,
        fill: 1.18,
        sky: 5282e3,
        horizon: 15332346,
        lamps: 7,
        water: 1102814,
      },
      {
        direction: [35, 11, 18],
        sun: 16754272,
        power: 4,
        fill: 1.08,
        sky: 7239327,
        horizon: 16759426,
        lamps: 24,
        water: 1417130,
      },
      {
        direction: [-18, 40, -15],
        sun: 10078975,
        power: 0.62,
        fill: 0.38,
        sky: 726832,
        horizon: 3691131,
        lamps: 42,
        water: 1285546,
      },
    ];
    function f(T) {
      let A = h[T];
      (o.position.copy(o.target.position).add(new Vector3(...A.direction)),
        o.color.set(A.sun),
        (o.intensity = A.power),
        a.color.set(T === 2 ? 7512034 : 14742015),
        a.groundColor.set(T === 2 ? 4412277 : 15521469),
        (a.intensity = A.fill),
        c.forEach((_) => (_.intensity = A.lamps)),
        l.material.uniforms.topColor.value.set(A.sky),
        t.fog.color.set(A.horizon));
      let S = s.material.uniforms;
      (S.sunDirection.value.copy(o.position).sub(o.target.position).normalize(),
        S.sunColor.value.copy(o.color).multiplyScalar(A.power / 4),
        S.waterColor.value.set(A.water),
        (i.shadowMap.needsUpdate = !0));
    }
    const { west, east, north, south } = parcelBounds;
    const siteX = (west + east) / 2, siteZ = (north + south) / 2;
    let u = [
        { eye: [-16.5, 20, 20], target: oe(475, -0.14, 376) },
        { eye: oe(lo + 403, 2.4, 748), target: oe(lo + 403, 0.65, 352) },
        { eye: oe(278, 1.61, 254), target: oe(104, 1.04, 118), room: !0 },
        { eye: oe(495, 1.63, 49), target: oe(410, 1.34, 150), room: !0 },
        { eye: oe(771, 1.58, 342), target: oe(937, 1.07, 415), room: !0 },
        {
          eye: oe(lo + 540, -3.06 + 1.58, 694),
          target: oe(lo + 604, -3.06 + 1.22, 545),
          room: !0,
        },
        { eye: [20, 5, garageBack(ze) + 17], target: [ze, 1.1, garageBack(ze) + 4] },
        { eye: [31, 26, -2], target: [8, -0.4, -22] },
        { eye: [siteX, 300, siteZ + 10], target: [siteX, 0, siteZ], site: !0 },
        { eye: oe(484, 1.62, 153), target: oe(351, -0.55, 161), room: !0 },
        {
          eye: oe(lo + 487, -3.06 + 1.62, 315),
          target: oe(lo + 640, -3.06 + 1.33, 336),
          room: !0,
        },
        { eye: oe(493, 1.64, -119), target: oe(494, 1.32, 28), room: !0 },
      ],
      d = 0;
    function p(T) {
      d = T;
      let A = u[T];
      ((r.line.visible = !!A.site),
        (n.enablePan = !A.room),
        (t.fog.density = A.site ? 6e-4 : 0.011),
        (n.minDistance = A.site ? 10 : 1),
        (n.maxDistance = A.site ? 500 : 110),
        (n.minPolarAngle = 0.015),
        (n.maxPolarAngle = A.room ? Math.PI - 0.1 : Math.PI * 0.49),
        (n.enableZoom = !A.room));
      let S = e.aspect < 1;
      if (
        ((e.fov = A.room ? 77 : T === 1 ? 62 : A.site ? 70 : S ? 80 : 42),
        e.position.set(...A.eye),
        n.target.set(...A.target),
        A.room)
      )
        ((n.minDistance = 0.001),
          n.target.lerp(e.position, 0.999),
          (n.rotateSpeed = -0.48));
      else if (((n.rotateSpeed = 0.65), T === 0 || A.site)) {
        let _ = A.site ? 0.55 : S ? 0.62 : 1.32;
        e.position
          .sub(n.target)
          .multiplyScalar(Math.max(1, _ / e.aspect))
          .add(n.target);
      }
      (e.updateProjectionMatrix(), n.update());
    }
    function x(T) {
      u[d].room
        ? ((e.fov = MathUtils.clamp(e.fov * T, 35, 100)),
          e.updateProjectionMatrix())
        : (e.position.sub(n.target).multiplyScalar(T).add(n.target),
          n.update());
    }
    function m(T, A) {
      let S = document.querySelectorAll(`${T} button:not(#open-plans)`);
      (S.forEach((_, b) => {
        _.onclick = () => {
          (S.forEach((F) => F.setAttribute("aria-pressed", String(F === _))),
            A(b));
        };
      }),
        S[0].click());
    }
    ((document.querySelector("#in").onclick = () => x(0.81)),
      (document.querySelector("#out").onclick = () => x(1 / 0.81)),
      (document.querySelector("#reset").onclick = () => p(d)),
      Mn.addEventListener("pointerdown", () => Mn.focus()),
      (Mn.onkeydown = (T) => {
        let A = T.key.toLowerCase();
        if (u[d].room && "wasd".includes(A) && A.length === 1) {
          T.preventDefault();
          let _ = new Vector3();
          (e.getWorldDirection(_),
            (_.y = 0),
            _.normalize(),
            (A === "a" || A === "d") &&
              _.applyAxisAngle(e.up, A === "a" ? Math.PI / 2 : -Math.PI / 2),
            _.multiplyScalar(A === "s" ? -0.24 : 0.24),
            e.position.add(_),
            n.target.add(_),
            n.update());
          return;
        }
        if (!T.key.startsWith("Arrow")) return;
        T.preventDefault();
        let S = new Spherical().setFromVector3(
          e.position.clone().sub(n.target),
        );
        (T.key === "ArrowLeft" && (S.theta += 0.12),
          T.key === "ArrowRight" && (S.theta -= 0.12),
          T.key === "ArrowUp" && (S.phi -= 0.1),
          T.key === "ArrowDown" && (S.phi += 0.1),
          e.position.setFromSpherical(S.makeSafe()).add(n.target),
          n.update());
      }));
    function g() {
      !Mn.clientWidth ||
        !Mn.clientHeight ||
        (i.setSize(Mn.clientWidth, Mn.clientHeight, !1),
        (e.aspect = Mn.clientWidth / Mn.clientHeight),
        p(d));
    }
    (window.addEventListener("resize", g), g(), m(".views", p), m("#time", f));
    let M = !1;
    function R() {
      M ||
        ((M = !0),
        requestAnimationFrame(() => {
          ((M = !1),
            !Mn.closest("[hidden]") && (i.render(t, e), (md.hidden = !0)));
        }));
    }
    (n.addEventListener("change", R),
      window.addEventListener("resize", R),
      document.addEventListener("click", R),
      document.addEventListener("scene-visible", () => {
        (g(), R());
      }),
      R());
  }
  try {
    O_();
  } catch (i) {
    throw (
      (md.textContent =
        "3B sahne a\xE7\u0131lamad\u0131. WebGL 2 destekli bir taray\u0131c\u0131da donan\u0131m h\u0131zland\u0131rmay\u0131 kontrol edin."),
      i
    );
  }
})();
