// 记得装NPM npm install crypto-js
/**
免责声明：
1、本程序案例demo代码仅用于学习和研究目的，不得用于任何非法用途。
2、使用者须对自己使用本代码的目的和后果负全责。作者不承担因使用本代码而引起的任何直接或间接的后果及法律责任。
3、在使用相关网站或平台的数据时，请遵守相关网站的服务条款，不要进行任何可能违反服务条款或造成服务器负载增加的行为。
*/
const CryptoJS = require("crypto-js");
function encryptAESCBc(plainText) {
  const keyBytes = CryptoJS.enc.Utf8.parse("glt6h61ta7kisow7");
  const ivBytes = CryptoJS.enc.Utf8.parse("4hrivgw5s342f9b2");
  const encrypted = CryptoJS.AES.encrypt(plainText, keyBytes, {
    iv: ivBytes,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  return encrypted.ciphertext.toString(CryptoJS.enc.Hex);
}

function MD5(instring) {
  var hexcase = 0; /* hex output format. 0 - lowercase; 1 - uppercase        */
  var b64pad = ""; /* base-64 pad character. "=" for strict RFC compliance   */

  /*
   * These are the functions you'll usually want to call
   * They take string arguments and return either hex or base-64 encoded strings
   */
  function hex_md5(s) {
    return rstr2hex(rstr_md5(str2rstr_utf8(s)));
  }

  function b64_md5(s) {
    return rstr2b64(rstr_md5(str2rstr_utf8(s)));
  }

  function any_md5(s, e) {
    return rstr2any(rstr_md5(str2rstr_utf8(s)), e);
  }

  function hex_hmac_md5(k, d) {
    return rstr2hex(rstr_hmac_md5(str2rstr_utf8(k), str2rstr_utf8(d)));
  }

  function b64_hmac_md5(k, d) {
    return rstr2b64(rstr_hmac_md5(str2rstr_utf8(k), str2rstr_utf8(d)));
  }

  function any_hmac_md5(k, d, e) {
    return rstr2any(rstr_hmac_md5(str2rstr_utf8(k), str2rstr_utf8(d)), e);
  }

  /*
   * Perform a simple self-test to see if the VM is working
   */
  function md5_vm_test() {
    return hex_md5("abc").toLowerCase() == "900150983cd24fb0d6963f7d28e17f72";
  }

  /*
   * Calculate the MD5 of a raw string
   */
  function rstr_md5(s) {
    return binl2rstr(binl_md5(rstr2binl(s), s.length * 8));
  }

  /*
   * Calculate the HMAC-MD5, of a key and some data (raw strings)
   */
  function rstr_hmac_md5(key, data) {
    var bkey = rstr2binl(key);
    if (bkey.length > 16) bkey = binl_md5(bkey, key.length * 8);

    var ipad = Array(16),
      opad = Array(16);
    for (var i = 0; i < 16; i++) {
      ipad[i] = bkey[i] ^ 0x36363636;
      opad[i] = bkey[i] ^ 0x5c5c5c5c;
    }

    var hash = binl_md5(ipad.concat(rstr2binl(data)), 512 + data.length * 8);
    return binl2rstr(binl_md5(opad.concat(hash), 512 + 128));
  }

  /*
   * Convert a raw string to a hex string
   */
  function rstr2hex(input) {
    try {
      hexcase;
    } catch (e) {
      hexcase = 0;
    }
    var hex_tab = hexcase ? "0123456789ABCDEF" : "0123456789abcdef";
    var output = "";
    var x;
    for (var i = 0; i < input.length; i++) {
      x = input.charCodeAt(i);
      output += hex_tab.charAt((x >>> 4) & 0x0f) + hex_tab.charAt(x & 0x0f);
    }
    return output;
  }

  /*
   * Convert a raw string to a base-64 string
   */
  function rstr2b64(input) {
    try {
      b64pad;
    } catch (e) {
      b64pad = "";
    }
    var tab =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    var output = "";
    var len = input.length;
    for (var i = 0; i < len; i += 3) {
      var triplet =
        (input.charCodeAt(i) << 16) |
        (i + 1 < len ? input.charCodeAt(i + 1) << 8 : 0) |
        (i + 2 < len ? input.charCodeAt(i + 2) : 0);
      for (var j = 0; j < 4; j++) {
        if (i * 8 + j * 6 > input.length * 8) output += b64pad;
        else output += tab.charAt((triplet >>> (6 * (3 - j))) & 0x3f);
      }
    }
    return output;
  }

  /*
   * Convert a raw string to an arbitrary string encoding
   */
  function rstr2any(input, encoding) {
    var divisor = encoding.length;
    var i, j, q, x, quotient;

    /* Convert to an array of 16-bit big-endian values, forming the dividend */
    var dividend = Array(Math.ceil(input.length / 2));
    for (i = 0; i < dividend.length; i++) {
      dividend[i] =
        (input.charCodeAt(i * 2) << 8) | input.charCodeAt(i * 2 + 1);
    }

    /*
     * Repeatedly perform a long division. The binary array forms the dividend,
     * the length of the encoding is the divisor. Once computed, the quotient
     * forms the dividend for the next step. All remainders are stored for later
     * use.
     */
    var full_length = Math.ceil(
      (input.length * 8) / (Math.log(encoding.length) / Math.log(2))
    );
    var remainders = Array(full_length);
    for (j = 0; j < full_length; j++) {
      quotient = Array();
      x = 0;
      for (i = 0; i < dividend.length; i++) {
        x = (x << 16) + dividend[i];
        q = Math.floor(x / divisor);
        x -= q * divisor;
        if (quotient.length > 0 || q > 0) quotient[quotient.length] = q;
      }
      remainders[j] = x;
      dividend = quotient;
    }

    /* Convert the remainders to the output string */
    var output = "";
    for (i = remainders.length - 1; i >= 0; i--)
      output += encoding.charAt(remainders[i]);

    return output;
  }

  /*
   * Encode a string as utf-8.
   * For efficiency, this assumes the input is valid utf-16.
   */
  function str2rstr_utf8(input) {
    var output = "";
    var i = -1;
    var x, y;

    while (++i < input.length) {
      /* Decode utf-16 surrogate pairs */
      x = input.charCodeAt(i);
      y = i + 1 < input.length ? input.charCodeAt(i + 1) : 0;
      if (0xd800 <= x && x <= 0xdbff && 0xdc00 <= y && y <= 0xdfff) {
        x = 0x10000 + ((x & 0x03ff) << 10) + (y & 0x03ff);
        i++;
      }

      /* Encode output as utf-8 */
      if (x <= 0x7f) output += String.fromCharCode(x);
      else if (x <= 0x7ff)
        output += String.fromCharCode(
          0xc0 | ((x >>> 6) & 0x1f),
          0x80 | (x & 0x3f)
        );
      else if (x <= 0xffff)
        output += String.fromCharCode(
          0xe0 | ((x >>> 12) & 0x0f),
          0x80 | ((x >>> 6) & 0x3f),
          0x80 | (x & 0x3f)
        );
      else if (x <= 0x1fffff)
        output += String.fromCharCode(
          0xf0 | ((x >>> 18) & 0x07),
          0x80 | ((x >>> 12) & 0x3f),
          0x80 | ((x >>> 6) & 0x3f),
          0x80 | (x & 0x3f)
        );
    }
    return output;
  }

  /*
   * Encode a string as utf-16
   */
  function str2rstr_utf16le(input) {
    var output = "";
    for (var i = 0; i < input.length; i++)
      output += String.fromCharCode(
        input.charCodeAt(i) & 0xff,
        (input.charCodeAt(i) >>> 8) & 0xff
      );
    return output;
  }

  function str2rstr_utf16be(input) {
    var output = "";
    for (var i = 0; i < input.length; i++)
      output += String.fromCharCode(
        (input.charCodeAt(i) >>> 8) & 0xff,
        input.charCodeAt(i) & 0xff
      );
    return output;
  }

  /*
   * Convert a raw string to an array of little-endian words
   * Characters >255 have their high-byte silently ignored.
   */
  function rstr2binl(input) {
    var output = Array(input.length >> 2);
    for (var i = 0; i < output.length; i++) output[i] = 0;
    for (var i = 0; i < input.length * 8; i += 8)
      output[i >> 5] |= (input.charCodeAt(i / 8) & 0xff) << i % 32;
    return output;
  }

  /*
   * Convert an array of little-endian words to a string
   */
  function binl2rstr(input) {
    var output = "";
    for (var i = 0; i < input.length * 32; i += 8)
      output += String.fromCharCode((input[i >> 5] >>> i % 32) & 0xff);
    return output;
  }

  /*
   * Calculate the MD5 of an array of little-endian words, and a bit length.
   */
  function binl_md5(x, len) {
    /* append padding */
    x[len >> 5] |= 0x80 << len % 32;
    x[(((len + 64) >>> 9) << 4) + 14] = len;

    var a = 1732584193;
    var b = -271733879;
    var c = -1732584194;
    var d = 271733878;

    for (var i = 0; i < x.length; i += 16) {
      var olda = a;
      var oldb = b;
      var oldc = c;
      var oldd = d;

      a = md5_ff(a, b, c, d, x[i + 0], 7, -680876936);
      d = md5_ff(d, a, b, c, x[i + 1], 12, -389564586);
      c = md5_ff(c, d, a, b, x[i + 2], 17, 606105819);
      b = md5_ff(b, c, d, a, x[i + 3], 22, -1044525330);
      a = md5_ff(a, b, c, d, x[i + 4], 7, -176418897);
      d = md5_ff(d, a, b, c, x[i + 5], 12, 1200080426);
      c = md5_ff(c, d, a, b, x[i + 6], 17, -1473231341);
      b = md5_ff(b, c, d, a, x[i + 7], 22, -45705983);
      a = md5_ff(a, b, c, d, x[i + 8], 7, 1770035416);
      d = md5_ff(d, a, b, c, x[i + 9], 12, -1958414417);
      c = md5_ff(c, d, a, b, x[i + 10], 17, -42063);
      b = md5_ff(b, c, d, a, x[i + 11], 22, -1990404162);
      a = md5_ff(a, b, c, d, x[i + 12], 7, 1804603682);
      d = md5_ff(d, a, b, c, x[i + 13], 12, -40341101);
      c = md5_ff(c, d, a, b, x[i + 14], 17, -1502002290);
      b = md5_ff(b, c, d, a, x[i + 15], 22, 1236535329);

      a = md5_gg(a, b, c, d, x[i + 1], 5, -165796510);
      d = md5_gg(d, a, b, c, x[i + 6], 9, -1069501632);
      c = md5_gg(c, d, a, b, x[i + 11], 14, 643717713);
      b = md5_gg(b, c, d, a, x[i + 0], 20, -373897302);
      a = md5_gg(a, b, c, d, x[i + 5], 5, -701558691);
      d = md5_gg(d, a, b, c, x[i + 10], 9, 38016083);
      c = md5_gg(c, d, a, b, x[i + 15], 14, -660478335);
      b = md5_gg(b, c, d, a, x[i + 4], 20, -405537848);
      a = md5_gg(a, b, c, d, x[i + 9], 5, 568446438);
      d = md5_gg(d, a, b, c, x[i + 14], 9, -1019803690);
      c = md5_gg(c, d, a, b, x[i + 3], 14, -187363961);
      b = md5_gg(b, c, d, a, x[i + 8], 20, 1163531501);
      a = md5_gg(a, b, c, d, x[i + 13], 5, -1444681467);
      d = md5_gg(d, a, b, c, x[i + 2], 9, -51403784);
      c = md5_gg(c, d, a, b, x[i + 7], 14, 1735328473);
      b = md5_gg(b, c, d, a, x[i + 12], 20, -1926607734);

      a = md5_hh(a, b, c, d, x[i + 5], 4, -378558);
      d = md5_hh(d, a, b, c, x[i + 8], 11, -2022574463);
      c = md5_hh(c, d, a, b, x[i + 11], 16, 1839030562);
      b = md5_hh(b, c, d, a, x[i + 14], 23, -35309556);
      a = md5_hh(a, b, c, d, x[i + 1], 4, -1530992060);
      d = md5_hh(d, a, b, c, x[i + 4], 11, 1272893353);
      c = md5_hh(c, d, a, b, x[i + 7], 16, -155497632);
      b = md5_hh(b, c, d, a, x[i + 10], 23, -1094730640);
      a = md5_hh(a, b, c, d, x[i + 13], 4, 681279174);
      d = md5_hh(d, a, b, c, x[i + 0], 11, -358537222);
      c = md5_hh(c, d, a, b, x[i + 3], 16, -722521979);
      b = md5_hh(b, c, d, a, x[i + 6], 23, 76029189);
      a = md5_hh(a, b, c, d, x[i + 9], 4, -640364487);
      d = md5_hh(d, a, b, c, x[i + 12], 11, -421815835);
      c = md5_hh(c, d, a, b, x[i + 15], 16, 530742520);
      b = md5_hh(b, c, d, a, x[i + 2], 23, -995338651);

      a = md5_ii(a, b, c, d, x[i + 0], 6, -198630844);
      d = md5_ii(d, a, b, c, x[i + 7], 10, 1126891415);
      c = md5_ii(c, d, a, b, x[i + 14], 15, -1416354905);
      b = md5_ii(b, c, d, a, x[i + 5], 21, -57434055);
      a = md5_ii(a, b, c, d, x[i + 12], 6, 1700485571);
      d = md5_ii(d, a, b, c, x[i + 3], 10, -1894986606);
      c = md5_ii(c, d, a, b, x[i + 10], 15, -1051523);
      b = md5_ii(b, c, d, a, x[i + 1], 21, -2054922799);
      a = md5_ii(a, b, c, d, x[i + 8], 6, 1873313359);
      d = md5_ii(d, a, b, c, x[i + 15], 10, -30611744);
      c = md5_ii(c, d, a, b, x[i + 6], 15, -1560198380);
      b = md5_ii(b, c, d, a, x[i + 13], 21, 1309151649);
      a = md5_ii(a, b, c, d, x[i + 4], 6, -145523070);
      d = md5_ii(d, a, b, c, x[i + 11], 10, -1120210379);
      c = md5_ii(c, d, a, b, x[i + 2], 15, 718787259);
      b = md5_ii(b, c, d, a, x[i + 9], 21, -343485551);

      a = safe_add(a, olda);
      b = safe_add(b, oldb);
      c = safe_add(c, oldc);
      d = safe_add(d, oldd);
    }
    return Array(a, b, c, d);
  }

  /*
   * These functions implement the four basic operations the algorithm uses.
   */
  function md5_cmn(q, a, b, x, s, t) {
    return safe_add(bit_rol(safe_add(safe_add(a, q), safe_add(x, t)), s), b);
  }

  function md5_ff(a, b, c, d, x, s, t) {
    return md5_cmn((b & c) | (~b & d), a, b, x, s, t);
  }

  function md5_gg(a, b, c, d, x, s, t) {
    return md5_cmn((b & d) | (c & ~d), a, b, x, s, t);
  }

  function md5_hh(a, b, c, d, x, s, t) {
    return md5_cmn(b ^ c ^ d, a, b, x, s, t);
  }

  function md5_ii(a, b, c, d, x, s, t) {
    return md5_cmn(c ^ (b | ~d), a, b, x, s, t);
  }

  /*
   * Add integers, wrapping at 2^32. This uses 16-bit operations internally
   * to work around bugs in some JS interpreters.
   */
  function safe_add(x, y) {
    var lsw = (x & 0xffff) + (y & 0xffff);
    var msw = (x >> 16) + (y >> 16) + (lsw >> 16);
    return (msw << 16) | (lsw & 0xffff);
  }

  /*
   * Bitwise rotate a 32-bit number to the left.
   */
  function bit_rol(num, cnt) {
    return (num << cnt) | (num >>> (32 - cnt));
  }

  return hex_md5(instring);
}

function generateNewXYW(payload, timestamp, additionalData) {
  const inputString = `{"signSvn":"55","signType":"x2","appId":"xhs-pc-web","signVersion":"1","payload":"${payload}"}`;
  const encodedPayload = base64Encode(inputString);

  return {
    "X-s": "XYW_" + encodedPayload,
    "X-s-common": generateX_S_Common(encodedPayload, timestamp, additionalData),
    "X-t": timestamp,
  };
}
function a0_0x4a254a(t, e) {
  return a0_0x2eba(e - 987, t);
}

function a0_0x2eba(t, e) {
  var r = a0_0x2b5e();
  return (a0_0x2eba = function (t, e) {
    return r[(t -= 304)];
  })(t, e);
}
function encrypt_b64Encode(t) {
  let encrypt_lookup = [
    "Z",
    "m",
    "s",
    "e",
    "r",
    "b",
    "B",
    "o",
    "H",
    "Q",
    "t",
    "N",
    "P",
    "+",
    "w",
    "O",
    "c",
    "z",
    "a",
    "/",
    "L",
    "p",
    "n",
    "g",
    "G",
    "8",
    "y",
    "J",
    "q",
    "4",
    "2",
    "K",
    "W",
    "Y",
    "j",
    "0",
    "D",
    "S",
    "f",
    "d",
    "i",
    "k",
    "x",
    "3",
    "V",
    "T",
    "1",
    "6",
    "I",
    "l",
    "U",
    "A",
    "F",
    "M",
    "9",
    "7",
    "h",
    "E",
    "C",
    "v",
    "u",
    "R",
    "X",
    "5",
  ];
  var e = 550,
    r = 533,
    n = 554,
    o = 602,
    i = 445,
    a = 477,
    u = 407,
    c = 398,
    s = 384,
    l = 552,
    f = 619,
    p = 657,
    d = 598,
    h = 263,
    v = 414,
    g = 597,
    m = 483,
    y = 668,
    w = 664,
    b = 584,
    _ = 682,
    E = 619,
    x = 502,
    k = 499,
    T = 450,
    S = 498,
    L = 374,
    O = 763,
    A = 653,
    R = 468,
    I = 591,
    C = 521,
    N = 548,
    P = 620,
    B = 492,
    F = 492,
    M = 561,
    j = 670,
    D = 536,
    q = 435,
    U = 277,
    Z = 549,
    G = 497,
    H = 523,
    V = 488,
    Y = 606,
    W = 936,
    z = {
      ZZAac: J(446, 516) + J(e, r) + "1",
      OlGNH: function (t, e) {
        return t % e;
      },
      rSQXx: function (t, e) {
        return t === e;
      },
      RNOfO: function (t, e) {
        return t - e;
      },
      qzYGf: function (t, e) {
        return t + e;
      },
      JYSts: function (t, e) {
        return t + e;
      },
      RmiPN: function (t, e) {
        return t >> e;
      },
      bWPpR: function (t, e) {
        return t & e;
      },
      CZdkk: function (t, e) {
        return t << e;
      },
      lMXrq: function (t, e) {
        return t + e;
      },
      XtDWV: function (t, e) {
        return t << e;
      },
      ZzTuZ: function (t, e) {
        return t - e;
      },
      DLdzY: function (t, e) {
        return t - e;
      },
      PDRgI: function (t, e) {
        return t + e;
      },
      KvMAr: function (t, e) {
        return t + e;
      },
      MKnIB: function (t, e) {
        return t >> e;
      },
      RoFEI: function (t, e) {
        return t << e;
      },
      uofte: function (t, e) {
        return t < e;
      },
      aGcMO: function (t, e, r, n) {
        return t(e, r, n);
      },
      UHECr: function (t, e) {
        return t + e;
      },
    },
    X = z[J(n, 459)][J(o, i)]("|"),
    K = 0;

  function J(t, e) {
    return a0_0x4a254a(t, e - -W);
  }

  for (;;) {
    switch (X[K++]) {
      case "0":
        var $ = z[J(a, u)](ot, 3);
        continue;
      case "1":
        return tt[J(c, s)]("");
      case "2":
        var Q;
        continue;
      case "3":
        var tt = [];
        continue;
      case "4":
        var et = 16383;
        continue;
      case "5":
        z[J(l, f)]($, 1)
          ? ((Q = t[z[J(p, d)](ot, 1)]),
            tt[J(h, v)](
              z[J(g, 576)](
                z[J(579, m)](
                  encrypt_lookup[z[J(573, y)](Q, 2)],
                  encrypt_lookup[z[J(560, w)](z[J(b, _)](Q, 4), 63)]
                ),
                "=="
              )
            ))
          : z[J(601, E)]($, 2) &&
            ((Q = z[J(x, k)](
              z[J(T, S)](t[z[J(292, L)](ot, 2)], 8),
              t[z[J(O, A)](ot, 1)]
            )),
            tt[J(R, v)](
              z[J(I, 583)](
                z[J(C, N)](
                  encrypt_lookup[z[J(P, B)](Q, 10)],
                  encrypt_lookup[63 & z[J(486, F)](Q, 4)]
                ),
                encrypt_lookup[z[J(M, 664)](z[J(j, D)](Q, 2), 63)]
              ) + "="
            ));
        continue;
      case "6":
        for (var rt = 0, nt = ot - $; z[J(q, 525)](rt, nt); rt += et)
          tt[J(U, 414)](
            z[J(Z, G)](
              encrypt_encodeChunk,
              t,
              rt,
              rt + et > nt ? nt : z[J(H, 642)](rt, et)
            )
          );
        continue;
      case "7":
        var ot = t[J(V, Y)];
        continue;
    }
    break;
  }
}
function eq(t) {
  return typeof t === "symbol" ? "symbol" : typeof t;
}
function encrypt_encodeUtf8(t) {
  for (
    var e = 145,
      r = 213,
      n = 323,
      o = 94,
      i = 407,
      a = 295,
      u = 313,
      c = 407,
      s = 258,
      l = 554,
      f = 131,
      p = 255,
      d = 292,
      h = 272,
      v = 1219,
      g = {
        yAiCZ: function (t, e) {
          return t(e);
        },
        zrKRZ: function (t, e) {
          return t < e;
        },
        tJiBG: function (t, e) {
          return t + e;
        },
        eyEZE: function (t, e, r) {
          return t(e, r);
        },
      },
      m = g[x(143, 181)](encodeURIComponent, t),
      y = [],
      w = 0;
    g[x(e, r)](w, m[x(n, 258)]);
    w++
  ) {
    var b = m[x(258, o)](w);
    if ("%" === b) {
      var _ = g[x(i, a)](
          m[x(258, u)](g[x(c, 365)](w, 1)),
          m[x(s, n)](g[x(c, l)](w, 2))
        ),
        E = g[x(326, 245)](parseInt, _, 16);
      y[x(f, 88)](E), (w += 2);
    } else y[x(131, p)](b[x(228, d) + x(318, h)](0));
  }

  function x(t, e) {
    return a0_0x4a254a(e, t - -v);
  }

  return y;
}
function a0_0x2b5e() {
  var t = [
    "_digest",
    "gIfEx",
    "ule",
    "YHjVJ",
    "wCdGm",
    "tEOJe",
    "jzORM",
    "oaWsg",
    "slice",
    "IstbC",
    "VCDFt",
    "grUpv",
    "pWlDG",
    "Apnhm",
    "KoQkO",
    "wPkAP",
    "nCKqF",
    "TIcap",
    "LrKqj",
    "ZzTuZ",
    "eJQQd",
    "AXgQd",
    "puwNE",
    "oBytes",
    "ZNjRt",
    "TVdxC",
    "JckNP",
    "240631SPaLCV",
    "ize",
    "join",
    "ohYox",
    "nGRqF",
    "sQEZo",
    "stringi",
    "hMONt",
    "yRZXR",
    "substr",
    "tuJRn",
    "configu",
    "vsHEG",
    "tDTnu",
    "pngG8yJ",
    "GzVhi",
    "KblCWi+",
    "ERLoK",
    "VmKtS",
    "PpAwY",
    "stringT",
    "AUHtp",
    "OPQRSTU",
    "nt ",
    "oUCPp",
    "OlGNH",
    "prototy",
    "BavDv",
    "456789+",
    "YLpFD",
    "readFlo",
    "2004lLOwpj",
    "push",
    "eioqM",
    "enumera",
    "16EnGnMa",
    "bxYaf",
    "JcNDz",
    "defineP",
    "wUrBA",
    "hYNYP",
    "hasOwnP",
    "pkUSN",
    "mBqSw",
    "yAiCZ",
    "2|3",
    "zrKRZ",
    "xyz0123",
    "asStrin",
    "rNsJb",
    "A4NjFqY",
    "uZdOn",
    "PxKSb",
    "3416142CRtsHI",
    "GDKkP",
    "_ii",
    "endian",
    "rILdz",
    "String",
    "Hex",
    "UYryA",
    "pzkhk",
    "UNjpW",
    "split",
    "roWTG",
    "PCBuY",
    "wdzgJ",
    "Secac",
    "rCode",
    "test",
    "default",
    "eDMlS",
    "HSrqo",
    "dIoFS",
    "XERfw",
    "yivAJ",
    "YnHNl",
    "ZZAac",
    "Illegal",
    "VbVKH",
    "ucudV",
    "_ff",
    "PIDny",
    "LpfE8xz",
    "VWXYZab",
    "|1|0|8|",
    "size",
    "zyLvI",
    "ZgLxC",
    "1188252gYzIFI",
    "KVfik",
    "Words",
    "VJcTX",
    "0DSfdik",
    "jkfOw",
    "nJPYz",
    "cVte9UJ",
    "eXoPc",
    "__esMod",
    "411432WHmDzo",
    "jLADD",
    "JYSts",
    "_hh",
    "rable",
    "IDJtm",
    "UoUBs",
    "ctor",
    "PpYdd",
    "bcwql",
    "XkSsy",
    "MKnIB",
    "WbbSM",
    "HEuQO",
    "LaVge",
    "oRwpo",
    "aGcMO",
    "XtDWV",
    "lMXrq",
    "q42KWYj",
    "mQOUe",
    "call",
    "fUVxo",
    "oHQtNP+",
    "ABCDEFG",
    "RTrcT",
    "iyoNy",
    " Object",
    "Bvk6/7=",
    "cLTWI",
    "charCod",
    "45310RVjmnq",
    "eOXkN",
    "alert",
    "zpzJM",
    "2|7|0|3",
    "EnSzA",
    "KOrbj",
    "okIzw",
    "kAnXA",
    "CVyxW",
    "SdJDA",
    "roperty",
    "exports",
    "uofte",
    "[object",
    "JxfVl",
    "0XTdDgM",
    "qrstuvw",
    "uoUwr",
    "ble",
    "GUbmZ",
    "|4|6|5|",
    "cdefghi",
    "FqdxV",
    "RoFEI",
    "qMMON",
    "Bytes",
    "bDRdK",
    "wordsTo",
    "charAt",
    "pow",
    "getTime",
    "ccswK",
    "2|0|3|4",
    "x3VT16I",
    "binary",
    "KvMAr",
    "OrygQ",
    "LZuoV",
    "qTpCZ",
    "FDmmX",
    "Zvgme",
    "replace",
    "vTyrP",
    "oRAXa",
    "bin",
    "CLRbE",
    "ZRJRq",
    "FrADh",
    "ncBKm",
    "nRDJD",
    "_gg",
    "BegtH",
    "xJtSM",
    "XOXay",
    "SkIdX",
    "ZEmdq",
    "gnvOI",
    "yrfvs",
    "xWHJI",
    "isArray",
    "userAge",
    "4|1|5|0",
    "FnSFQ",
    "qzYGf",
    "bytesTo",
    "indexOf",
    "aOhcx",
    "dIomJ",
    "4919580JrMzwr",
    "mtDgH",
    "PDRgI",
    "aLIYr",
    "BDcdw",
    "assri",
    "u5wPHsO",
    "ZmserbB",
    "HIJKLMN",
    "RFuaU",
    "ntZaF",
    "get",
    "yRnhISG",
    "INusx",
    "floor",
    "navigat",
    "UFKIQ",
    "RNOfO",
    "qvKKc",
    "XdCxy",
    "eAt",
    "5IzWKbF",
    "bYOiR",
    "RwbRF",
    "NjRET",
    "length",
    "PdmJK",
    "|3|5|2|",
    "eyEZE",
    "aoCfv",
    "iamspam",
    " argume",
    "lUAFM97",
    "EUFNb",
    "qbPXx",
    "a2r1ZQo",
    "string",
    "QTXfu",
    "rSQXx",
    "utf8",
    "yophK",
    "AlvXL",
    "4169EJMTQh",
    "mnCvD",
    "random",
    "ZRRRm",
    "wOcza/L",
    " Array]",
    "CxQHg",
    "FQDmt",
    "UDXQK",
    "IQSOH",
    "rnqKL",
    "gmSgP",
    "nQwgm",
    "asBytes",
    "JSwYc",
    "constru",
    "Kmxaq",
    "EZtHt",
    "TzkZS",
    "UHECr",
    "WVTxs",
    "hECvuRX",
    "uNNCq",
    "_isBuff",
    "sGyDi",
    "encodin",
    "fromCha",
    "qPBdG",
    "6|7|4|5",
    "lJhsf",
    "DLdzY",
    "FdFOf",
    "nouhE",
    "QiRIs",
    "|2|3",
    "jklmnop",
    "FlGms",
    "yjcHP",
    "XdBRh",
    "CtqKG",
    "UWoAC",
    "bWPpR",
    "GjhLb",
    "JFKNh",
    "IZZnC",
    "RmiPN",
    "functio",
    "atLE",
    "762iNDAhY",
    "dEMSl",
    "OHuHc",
    "TkAKh",
    "iXzeI",
    "PzLhx",
    "NIyYh",
    "xcXtg",
    "undefin",
    "toStrin",
    "hllYl",
    "CZdkk",
    "4|6|0|1",
    "kqqyo",
    "xfUef",
    "isBuffe",
    "rotl",
    "fuvTA",
    "zBFRG",
    "tJiBG",
    "NqYME",
    "mMXgv",
    "ygUsJ",
    "NLthh",
    "_blocks",
  ];
  return (a0_0x2b5e = function () {
    return t;
  })();
}

function encrypt_encodeChunk(t, e, r) {
  for (
    var n,
      o = 1276,
      i = 1214,
      a = 1375,
      u = 1367,
      c = 984,
      s = 1096,
      l = 1244,
      f = 1165,
      p = 1002,
      d = 1065,
      h = 1315,
      v = 1200,
      g = 1191,
      m = 1248,
      y = 1143,
      w = 1109,
      b = 1261,
      _ = 1358,
      E = {
        okIzw: function (t, e) {
          return t < e;
        },
        dEMSl: function (t, e) {
          return t + e;
        },
        PpAwY: function (t, e) {
          return t << e;
        },
        ZgLxC: function (t, e) {
          return t & e;
        },
        wPkAP: function (t, e) {
          return t << e;
        },
        oRwpo: function (t, e) {
          return t & e;
        },
        XERfw: function (t, e) {
          return t + e;
        },
        UWoAC: function (t, e) {
          return t(e);
        },
      },
      x = [],
      k = e;
    E[T(o, i)](k, r);
    k += 3
  )
    (n = E[T(a, u)](
      (16711680 & E[T(c, s)](t[k], 16)) +
        E[T(l, f)](E[T(p, d)](t[E[T(h, u)](k, 1)], 8), 65280),
      E[T(v, g)](t[E[T(m, 1151)](k, 2)], 255)
    )),
      x[T(y, w)](E[T(b, _)](encrypt_tripletToBase64, n));

  function T(t, e) {
    return a0_0x4a254a(t, e - -241);
  }

  return x[T(1240, 1079)]("");
}
function encrypt_tripletToBase64(t) {
  let encrypt_lookup = [
    "Z",
    "m",
    "s",
    "e",
    "r",
    "b",
    "B",
    "o",
    "H",
    "Q",
    "t",
    "N",
    "P",
    "+",
    "w",
    "O",
    "c",
    "z",
    "a",
    "/",
    "L",
    "p",
    "n",
    "g",
    "G",
    "8",
    "y",
    "J",
    "q",
    "4",
    "2",
    "K",
    "W",
    "Y",
    "j",
    "0",
    "D",
    "S",
    "f",
    "d",
    "i",
    "k",
    "x",
    "3",
    "V",
    "T",
    "1",
    "6",
    "I",
    "l",
    "U",
    "A",
    "F",
    "M",
    "9",
    "7",
    "h",
    "E",
    "C",
    "v",
    "u",
    "R",
    "X",
    "5",
  ];
  var e = 137,
    r = 127,
    n = 125,
    o = 5,
    i = 125,
    a = 78,
    u = 173,
    c = 172,
    s = 137,
    l = {};

  function f(t, e) {
    return a0_0x4a254a(e, t - -1576);
  }

  (l[f(-125, -170)] = function (t, e) {
    return t + e;
  }),
    (l[f(-78, -57)] = function (t, e) {
      return t >> e;
    }),
    (l[f(-e, -r)] = function (t, e) {
      return t & e;
    });
  var p = l;
  return p[f(-n, o)](
    p[f(-i, -157)](
      encrypt_lookup[63 & p[f(-a, -u)](t, 18)] +
        encrypt_lookup[63 & p[f(-a, -50)](t, 12)],
      encrypt_lookup[p[f(-137, o)](p[f(-a, -c)](t, 6), 63)]
    ),
    encrypt_lookup[p[f(-s, 26)](t, 63)]
  );
}
var encrypt_mcr = (function (t) {
  var e = 963,
    r = 985,
    n = 816,
    o = 856,
    i = 832,
    a = 974,
    u = 820,
    c = 1043,
    s = 910,
    l = 636,
    f = 691,
    p = 751,
    d = 900,
    h = 957,
    v = 918,
    g = 855,
    m = 620,
    y = 714,
    w = 17,
    b = 134,
    _ = 263,
    E = 294,
    x = 252,
    k = 306,
    T = 335,
    S = 169,
    L = 135,
    O = 90,
    A = 177,
    R = 247,
    I = 206,
    C = 335,
    N = 230,
    P = 335,
    B = 172,
    F = 325,
    M = 251,
    j = 166,
    D = 244,
    q = 206,
    U = 212,
    Z = 260,
    G = 27,
    H = 41,
    V = 640,
    Y = {};
  (Y[X(539, 667)] = function (t, e) {
    return t === e;
  }),
    (Y[X(e, r)] = function (t, e) {
      return t ^ e;
    }),
    (Y[X(736, 740)] = function (t, e) {
      return t & e;
    }),
    (Y[X(n, o)] = function (t, e) {
      return t >>> e;
    }),
    (Y[X(i, a)] = function (t, e) {
      return t < e;
    }),
    (Y[X(u, 816)] = function (t, e) {
      return t ^ e;
    }),
    (Y[X(c, s)] = function (t, e) {
      return t ^ e;
    }),
    (Y[X(l, f)] = function (t, e) {
      return t ^ e;
    }),
    (Y[X(967, 918)] = function (t, e) {
      return t & e;
    }),
    (Y[X(p, 714)] = function (t, e) {
      return t >>> e;
    });
  var W = Y,
    z = 3988292384;
  function X(t, e) {
    return a0_0x4a254a(t, e - -V);
  }
  for (var K, J, $ = 256, Q = []; $--; Q[$] = W[X(d, o)](K, 0))
    for (J = 8, K = $; J--; )
      K = W[X(h, v)](K, 1) ? W[X(g, f)](W[X(m, y)](K, 1), z) : K >>> 1;
  return function (t) {
    var e = 650;
    function r(t, r) {
      return X(t, r - -e);
    }
    let s1 = r(111, w);
    let eq1 = eq(t);
    let s2 = r(b, _);
    let newVar = W[s1](eq1, s2);
    if (newVar) {
      for (var n = 0, o = -1; n < t[r(E, x)]; ++n)
        o = W[r(k, T)](
          Q[W[r(S, T)](W[r(L, O)](o, 255), t[r(A, 157) + r(264, R)](n))],
          W[r(106, I)](o, 8)
        );
      return W[r(I, C)](W[r(N, P)](o, -1), z);
    }
    for (n = 0, o = -1; W[r(B, 324)](n, t[r(F, x)]); ++n)
      o = Q[W[r(M, j)](255 & o, t[n])] ^ W[r(D, q)](o, 8);
    return W[r(U, Z)](W[r(-G, H)](o, -1), z);
  };
})();
const PlatformCode = {
  0: "Windows",
  1: "iOS",
  2: "Android",
  3: "MacOs",
  4: "Linux",
  5: "other",
  Windows: 0,
  iOS: 1,
  Android: 2,
  MacOs: 3,
  Linux: 4,
  other: 5,
};
function getPlatformCode(t) {
  switch (t) {
    case "Android":
      return PlatformCode.Android;
    case "iOS":
      return PlatformCode.iOS;
    case "Mac OS":
      return PlatformCode.MacOs;
    case "Linux":
      return PlatformCode.Linux;
    default:
      return PlatformCode.other;
  }
}
function generateX_S_Common(encodedPayload, timestamp, additionalData) {
  const platformCode = getPlatformCode("MacOs");
  const clientSignature =
    "I38rHdgsjopgIvesdVwgIC+oIELmBZ5e3VwXLgFTIxS3bqwErFeexd0ekncAzMFYnqthIhJeD9MDKutRI3KsYorWHPtGrbV0P9WfIi/eWc6eYqtyQApPI37ekmR1QL+5Ii6sdnoeSfqYHqwl2qt5BfqJIvFbNLQ+ZPw7Ixdsxuwr4qtkIkrwIi/skZc3ICLdI3Oe0utl2ADZsL5eDSJsSPwXIEvsiVtJOPw8BuwfPpdeTDWOIx4VIiu6ZPwbJqt0IxHyoMAeVutWIvvs1PtnIi+KIEzaeo6s09G1e05sYuttrboe0FFWp9Ke0Y4KIvOeDPwmIEoedVtAzZVVOsuwI3deTutA/Yve67zKIhMzIElqQoZfI3lq8IYgIEhIBuwSIChV+/Kedp5e3qtuI36sja7s0fH4Ik5eirm5KqwfIiKsTove1SKs3PwPmeOedqwVI34LaU6eSqwkpfNsDPwrI3TLI3T1oqwP/Pw8rAcnyMos0U/siqtPIkeeDa0s1MiVIiAsjr6s3BFIIkJeTutDIkLAwqwmtut1I3Oe1qtfIkosTVw6IE5sfVtlNuw2mqwFICiCIxDn8fV04Wge3VtlIhuzIiNeYuwQZbEqn00sjeHSIEYKPVwQsutaIkJeVPwDKWgskY/e6bhNa";
  const defaultFlag = "1";
  const version = "3.7.8-2";
  const appId = "xhs-pc-web";
  const appVersion = "4.28.3";
  const platform = 'MacOs || "PC"';

  const data = {
    s0: 3,
    s1: "",
    x0: defaultFlag,
    x1: version,
    x2: platform,
    x3: appId,
    x4: appVersion,
    x5: additionalData,
    x6: timestamp,
    x7: encodedPayload,
    x8: clientSignature,
    x9: encrypt_mcr(timestamp + encodedPayload + clientSignature),
    x10: 50,
  };

  return encrypt_b64Encode(encrypt_encodeUtf8(JSON.stringify(data)));
}

function base64Encode(str) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let result = "";
  let i = 0;
  let len = str.length;

  while (i < len) {
    let c1 = str.charCodeAt(i++) & 0xff;
    if (i == len) {
      result += chars.charAt(c1 >> 2);
      result += chars.charAt((c1 & 0x3) << 4);
      result += "==";
      break;
    }
    let c2 = str.charCodeAt(i++);
    if (i == len) {
      result += chars.charAt(c1 >> 2);
      result += chars.charAt(((c1 & 0x3) << 4) | ((c2 & 0xf0) >> 4));
      result += chars.charAt((c2 & 0xf) << 2);
      result += "=";
      break;
    }
    let c3 = str.charCodeAt(i++);
    result += chars.charAt(c1 >> 2);
    result += chars.charAt(((c1 & 0x3) << 4) | ((c2 & 0xf0) >> 4));
    result += chars.charAt(((c2 & 0xf) << 2) | ((c3 & 0xc0) >> 6));
    result += chars.charAt(c3 & 0x3f);
  }

  return result;
}

function md5(str) {
  return MD5(str).toString();
}

function keyString(url, data, time, a1) {
  let stringify = "";
  if (data !== "" && data !== "" && data !== undefined && data !== null) {
    stringify = JSON.stringify(data);
  }
  let huanjingstr =
    "x1=" +
    md5("url=" + url + stringify) +
    ";x2=0|0|0|1|0|0|1|0|0|0|1|0|0|0|0;x3=" +
    a1 +
    ";x4=" +
    time +
    ";";
  let payload_str =
    base64Encode(huanjingstr) +
    "\x10\x10\x10\x10\x10\x10\x10\x10\x10\x10\x10\x10\x10\x10\x10\x10";
  return payload_str;
}

function getXs(url, data, a1) {
  let time = new Date().getTime();
  let btoa1 = keyString(url, data, time, a1);
  let payload = encryptAESCBc(btoa1);
  return generateNewXYW(payload, time, a1);
}

module.exports = getXs;

/**
 * POST调用案例
 */
// const url = '/api/sns/web/v1/homefeed'
// const data = {
//     'cursor_score': '',
//     'num': 31,
//     'refresh_type': 1,
//     'note_index': 29,
//     'unread_begin_note_id': '654da2d60000000032032cf8',
//     'unread_end_note_id': '655c2c61000000003103f356',
//     'unread_note_count': 29,
//     'category': 'homefeed_recommend',
//     'search_key': '',
//     'need_num': 6,
//     'image_scenes': [
//         'FD_PRV_WEBP',
//         'FD_WM_WEBP',
//     ],
//     'prefetch_id': 'ebcb25e8-9486-447c-8de1-b9d94927001e',
// }
// const a1 = "18c2e16d22e9sgdmlpa65ogcqtjbv4i04vut8k2pv30000363553"
// const xs = getXs(url, data, a1)
// console.log(xs)

/**
 * GET调用案例
 */
// const url = '/api/sns/web/v1/user_posted?num=30&cursor=65deef26000000000b0216a8&user_id=583594c26a6a6939e8dc04fb&image_formats=jpg,webp,avif'
// const a1 = "18edb7f2bd42lt1c2dtnnpsndf4ehxqnad4d9ix7630000373454"
// const xs = getXs(url, undefined, a1)
// console.log(xs)
