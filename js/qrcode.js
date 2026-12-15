/* ==========================================================================
   MedAlert Standard QR Code Encoder & Scanner Helper (ISO/IEC 18004, Level M)
   ========================================================================== */
(function (global) {
  'use strict';

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGalois() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11D;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(ecCount) {
    let poly = [1];
    for (let i = 0; i < ecCount; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeEc(dataBytes, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const buf = new Uint8Array(dataBytes.length + ecCount);
    buf.set(dataBytes, 0);
    for (let i = 0; i < dataBytes.length; i++) {
      const coef = buf[i];
      if (coef !== 0) {
        for (let j = 1; j < gen.length; j++) {
          buf[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return buf.slice(dataBytes.length);
  }

  // ISO/IEC 18004 Error Correction Level M parameters (Versions 1..10)
  // groups entries: [numBlocks, totalCodewordsPerBlock, dataCodewordsPerBlock]
  const VERSIONS_M = {
    1:  { size: 21, align: [],           groups: [[1, 26, 16]] },
    2:  { size: 25, align: [6, 18],      groups: [[1, 44, 28]] },
    3:  { size: 29, align: [6, 22],      groups: [[1, 70, 44]] },
    4:  { size: 33, align: [6, 26],      groups: [[2, 50, 32]] },
    5:  { size: 37, align: [6, 30],      groups: [[2, 67, 43]] },
    6:  { size: 41, align: [6, 34],      groups: [[4, 43, 27]] },
    7:  { size: 45, align: [6, 22, 38],  groups: [[4, 49, 31]] },
    8:  { size: 49, align: [6, 24, 42],  groups: [[2, 60, 38], [2, 61, 39]] },
    9:  { size: 53, align: [6, 26, 46],  groups: [[3, 58, 36], [2, 59, 37]] },
    10: { size: 57, align: [6, 28, 50],  groups: [[4, 69, 43], [1, 70, 44]] }
  };

  function bitLength(n) {
    let b = 0;
    while (n > 0) {
      b++;
      n >>>= 1;
    }
    return b;
  }

  function computeFormatBitsM(mask) {
    const data = (0 << 3) | (mask & 7); // EC Level M = 00
    let rem = data << 10;
    while (bitLength(rem) >= 11) {
      rem ^= 0x537 << (bitLength(rem) - 11);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function computeVersionBits(version) {
    let rem = version << 12;
    while (bitLength(rem) >= 13) {
      rem ^= 0x1F25 << (bitLength(rem) - 13);
    }
    return (version << 12) | rem;
  }

  function buildDataCodewords(bytes, version) {
    const spec = VERSIONS_M[version];
    const totalDataCw = spec.groups.reduce((acc, g) => acc + g[0] * g[2], 0);
    const totalBits = totalDataCw * 8;
    const countBits = version <= 9 ? 8 : 16;

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) {
        bits.push((val >>> i) & 1);
      }
    };

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, countBits);
    for (let i = 0; i < bytes.length; i++) {
      pushBits(bytes[i], 8);
    }

    const rem = totalBits - bits.length;
    for (let i = 0; i < Math.min(4, rem); i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const out = new Uint8Array(totalDataCw);
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      out[i / 8] = b;
    }
    const padBytes = [0xEC, 0x11];
    let idx = bits.length / 8;
    let p = 0;
    while (idx < totalDataCw) {
      out[idx++] = padBytes[p++ & 1];
    }

    // Split into RS blocks & interleave
    const dataBlocks = [];
    const ecBlocks = [];
    let pos = 0;
    let maxDataLen = 0;
    let maxEcLen = 0;
    spec.groups.forEach(([count, totalCw, dataCw]) => {
      const ecLen = totalCw - dataCw;
      if (dataCw > maxDataLen) maxDataLen = dataCw;
      if (ecLen > maxEcLen) maxEcLen = ecLen;
      for (let b = 0; b < count; b++) {
        const block = out.slice(pos, pos + dataCw);
        pos += dataCw;
        dataBlocks.push(block);
        ecBlocks.push(rsComputeEc(block, ecLen));
      }
    });

    const finalCw = [];
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) finalCw.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < maxEcLen; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        if (i < ecBlocks[b].length) finalCw.push(ecBlocks[b][i]);
      }
    }
    return finalCw;
  }

  function createBaseMatrix(version) {
    const spec = VERSIONS_M[version];
    const N = spec.size;
    const modules = Array.from({ length: N }, () => new Uint8Array(N));
    const reserved = Array.from({ length: N }, () => new Uint8Array(N));

    const setFixed = (r, c, val) => {
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      modules[r][c] = val ? 1 : 0;
      reserved[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || r >= N || c < 0 || c >= N) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inBox && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setFixed(r, c, dark ? 1 : 0);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, N - 7);
    drawFinder(N - 7, 0);

    // Alignment patterns
    const centers = spec.align;
    for (let i = 0; i < centers.length; i++) {
      for (let j = 0; j < centers.length; j++) {
        const cr = centers[i];
        const cc = centers[j];
        if ((cr < 9 && cc < 9) || (cr < 9 && cc > N - 9) || (cr > N - 9 && cc < 9)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFixed(cr + dr, cc + dc, dark ? 1 : 0);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < N - 8; i++) {
      const bit = i % 2 === 0 ? 1 : 0;
      if (!reserved[6][i]) setFixed(6, i, bit);
      if (!reserved[i][6]) setFixed(i, 6, bit);
    }

    // Dark module
    setFixed(4 * version + 9, 8, 1);

    // Reserve Format Information strips
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        reserved[8][i] = 1;
        reserved[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][N - 1 - i] = 1;
      if (i < 7) reserved[N - 1 - i][8] = 1;
    }

    // Version Info for V >= 7
    if (version >= 7) {
      const vBits = computeVersionBits(version);
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >>> i) & 1;
        const r = Math.floor(i / 3);
        const c = N - 11 + (i % 3);
        setFixed(r, c, bit);
        setFixed(c, r, bit);
      }
    }

    return { size: N, modules, reserved };
  }

  function placeDataBits(base, codewords) {
    const N = base.size;
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let up = true;

    for (let right = N - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < N; step++) {
        const r = up ? (N - 1 - step) : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!base.reserved[r][c]) {
            let bit = 0;
            if (bitIdx < totalBits) {
              bit = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            base.modules[r][c] = bit;
          }
        }
      }
      up = !up;
    }
  }

  const MASK_FNS = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
  ];

  function applyMaskAndFormat(base, maskId) {
    const N = base.size;
    const out = base.modules.map(row => row.slice());
    const fn = MASK_FNS[maskId];

    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (!base.reserved[r][c] && fn(r, c)) {
          out[r][c] ^= 1;
        }
      }
    }

    const fmt = computeFormatBitsM(maskId);
    const stripA = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >>> (14 - i)) & 1;
      out[stripA[i][0]][stripA[i][1]] = bit;
      if (i < 7) {
        out[N - 1 - i][8] = bit;
      } else {
        out[8][N - 15 + i] = bit;
      }
    }
    return out;
  }

  function scoreMatrix(mat) {
    const N = mat.length;
    let penalty = 0;

    // N1: 5+ consecutive same-color modules
    for (let r = 0; r < N; r++) {
      let runC = 1;
      let runR = 1;
      for (let i = 1; i < N; i++) {
        if (mat[r][i] === mat[r][i - 1]) runC++;
        else { if (runC >= 5) penalty += 3 + (runC - 5); runC = 1; }
        if (mat[i][r] === mat[i - 1][r]) runR++;
        else { if (runR >= 5) penalty += 3 + (runR - 5); runR = 1; }
      }
      if (runC >= 5) penalty += 3 + (runC - 5);
      if (runR >= 5) penalty += 3 + (runR - 5);
    }

    // N2: 2x2 same-color blocks
    for (let r = 0; r < N - 1; r++) {
      for (let c = 0; c < N - 1; c++) {
        const v = mat[r][c];
        if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    // N3: finder-like 1:1:3:1:1 patterns
    const hasFinderLike = (arr, start) => {
      if (arr[start] !== 1 || arr[start + 1] !== 0 || arr[start + 2] !== 1 ||
          arr[start + 3] !== 1 || arr[start + 4] !== 1 || arr[start + 5] !== 0 || arr[start + 6] !== 1) {
        return false;
      }
      const leftClear = start >= 4 && arr.slice(start - 4, start).every(v => v === 0);
      const rightClear = start + 11 <= arr.length && arr.slice(start + 7, start + 11).every(v => v === 0);
      return leftClear || rightClear;
    };
    for (let r = 0; r < N; r++) {
      const colArr = Array.from({ length: N }, (_, idx) => mat[idx][r]);
      for (let c = 0; c <= N - 7; c++) {
        if (hasFinderLike(mat[r], c)) penalty += 40;
        if (hasFinderLike(colArr, c)) penalty += 40;
      }
    }

    // N4: dark percentage deviation from 50%
    let dark = 0;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) dark += mat[r][c];
    }
    const pct = (dark * 100) / (N * N);
    const prev5 = Math.floor(pct / 5) * 5;
    const next5 = Math.ceil(pct / 5) * 5;
    penalty += Math.min(Math.abs(prev5 - 50), Math.abs(next5 - 50)) * 2;
    return penalty;
  }

  function encodeMatrix(text) {
    const utf8 = new TextEncoder().encode(String(text || ''));
    let chosenVer = 0;
    for (let v = 1; v <= 10; v++) {
      const spec = VERSIONS_M[v];
      const totalDataBits = spec.groups.reduce((acc, g) => acc + g[0] * g[2], 0) * 8;
      const neededBits = 4 + (v <= 9 ? 8 : 16) + utf8.length * 8;
      if (neededBits <= totalDataBits) {
        chosenVer = v;
        break;
      }
    }
    if (!chosenVer) {
      throw new Error('QR payload exceeds supported Version 10 Level M capacity.');
    }

    const codewords = buildDataCodewords(utf8, chosenVer);
    const base = createBaseMatrix(chosenVer);
    placeDataBits(base, codewords);

    let bestMat = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const candidate = applyMaskAndFormat(base, m);
      const s = scoreMatrix(candidate);
      if (s < bestScore) {
        bestScore = s;
        bestMat = candidate;
      }
    }
    return bestMat;
  }

  function renderSvg(text, sizePx) {
    const mat = encodeMatrix(text);
    const N = mat.length;
    const quiet = 4;
    const full = N + quiet * 2;
    const px = sizePx || 148;
    const paths = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (mat[r][c]) {
          paths.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${full} ${full}" shape-rendering="crispEdges" role="img" aria-label="Tracking QR Code"><rect width="${full}" height="${full}" fill="#FFFFFF"/><path d="${paths.join('')}" fill="#0F172A"/></svg>`;
  }

  function downloadPng(text, filename, sizePx) {
    const mat = encodeMatrix(text);
    const N = mat.length;
    const quiet = 4;
    const full = N + quiet * 2;
    const target = sizePx || 420;
    const scale = Math.max(4, Math.floor(target / full));
    const dim = full * scale;

    const canvas = document.createElement('canvas');
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = '#0F172A';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (mat[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'medalert_qr.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function extractTrackingCode(rawText) {
    const txt = String(rawText || '').trim();
    if (!txt) return '';
    try {
      const u = new URL(txt);
      const qCode = u.searchParams.get('code');
      if (qCode) return qCode.trim();
    } catch (e) {
      // Not a full URL; fall through to regex
    }
    const match = txt.match(/MA-\d{4}-\d+/i);
    if (match) return match[0].toUpperCase();
    return txt;
  }

  global.MedAlertQR = {
    encodeMatrix,
    renderSvg,
    downloadPng,
    extractTrackingCode,
    rsComputeEc,
    computeFormatBitsM
  };
})(window);
