var Sr = require("obsidian");
function aT(t) {
  let e = new URL(
    `t3-citation://v1/${encodeURIComponent(t.environmentId)}/${encodeURIComponent(t.threadId)}/${encodeURIComponent(t.messageId)}`,
  );
  for (let n of ["text", "start", "end", "prefix", "suffix"])
    e.searchParams.set(n, String(t[n]));
  return (
    t.comment !== void 0 && e.searchParams.set("comment", t.comment),
    e.toString()
  );
}
function iT(t) {
  try {
    let e = new URL(t),
      n = e.pathname.slice(1).split("/").map(decodeURIComponent);
    if (
      e.protocol !== "t3-citation:" ||
      e.hostname !== "v1" ||
      n.length !== 3 ||
      e.hash ||
      e.username ||
      e.password ||
      e.port
    )
      return null;
    let r = e.searchParams.get("text") || "",
      o = Number(e.searchParams.get("start")),
      a = Number(e.searchParams.get("end"));
    return n.some((i) => !i || i.length > 4096) ||
      !e.searchParams.has("start") ||
      !e.searchParams.has("end") ||
      !r.trim() ||
      r.length > 8e3 ||
      !Number.isSafeInteger(o) ||
      !Number.isSafeInteger(a) ||
      o < 0 ||
      a <= o
      ? null
      : {
          version: 1,
          environmentId: n[0],
          threadId: n[1],
          messageId: n[2],
          text: r,
          start: o,
          end: a,
          prefix: (e.searchParams.get("prefix") || "").slice(-32),
          suffix: (e.searchParams.get("suffix") || "").slice(0, 32),
          ...(e.searchParams.has("comment")
            ? { comment: (e.searchParams.get("comment") || "").slice(0, 8e3) }
            : {}),
        };
  } catch {
    return null;
  }
}
function Qu(t) {
  return JSON.stringify([
    t.kind,
    t.absolutePath || t.vaultPath,
    t.subpath,
    t.lineStart,
    t.lineEnd,
    t.startOffset,
    t.endOffset,
    t.excerpt,
    t.tag,
    t.comment?.trim() || "",
    t.assistantQuote,
    t.threadReference,
  ]);
}
function sT(t) {
  if (t.kind === "assistant") {
    let e = (
      t.comment ||
      t.assistantQuote?.comment ||
      t.assistantQuote?.text ||
      "Assistant quote"
    ).replace(/\s+/g, " ");
    return e.length > 64 ? `${e.slice(0, 64)}\u2026` : e;
  }
  return t.label;
}
function lT(t, e) {
  let n = t.threadId,
    r = t.environmentId
      ? `t3-thread://v2/${t.environmentId}/${n}`
      : `t3-thread://v1/${n}`;
  return `[${e.replace(/[\[\]\\\r\n]/g, " ").trim() || "Conversazione"}](<${r}>)`;
}
function Yu(t) {
  return `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'; base-uri 'none'">${t}`;
}
function Fh(t, e, n) {
  let r = t.createElement("iframe");
  return (
    (r.className = "t3-html-preview"),
    (r.title = n),
    r.setAttribute("sandbox", ""),
    (r.referrerPolicy = "no-referrer"),
    (r.srcdoc = Yu(e)),
    r
  );
}
var Ce = se(vt()),
  t0 = se(ai());
var cT = require("obsidian");
var T = se(ze());
function vU(t) {
  return {
    id: t.id,
    name: t.name,
    mimeType: t.mimeType,
    sizeBytes: t.sizeBytes,
    type: t.type,
    serverAttachmentId: t.id,
    source: t.source,
  };
}
function Zu({ name: t, mimeType: e, type: n, size: r = 15 }) {
  let o = Uf({ type: n, name: t, mimeType: e }),
    a = t.toLowerCase();
  return o === "image"
    ? (0, T.jsx)(ha, { size: r, strokeWidth: 1.75 })
    : a.endsWith(".csv") || a.endsWith(".tsv") || e === "text/csv"
      ? (0, T.jsx)(Wc, { size: r, strokeWidth: 1.75 })
      : /\.(ts|tsx|js|jsx|mjs|cjs|py|json|jsonl|yaml|yml|toml|xml|html|htm|css|scss|sh|zsh|bash|sql|rs|go|java|c|cpp|h|hpp|cs|php|rb|swift|kt|diff|patch)$/i.test(
            a,
          )
        ? (0, T.jsx)(fi, { size: r, strokeWidth: 1.75 })
        : o === "pdf" || o === "text"
          ? (0, T.jsx)(hr, { size: r, strokeWidth: 1.75 })
          : (0, T.jsx)(Vc, { size: r, strokeWidth: 1.75 });
}
async function Hi(t, e) {
  if (typeof document > "u") return;
  let n = null;
  try {
    if (t.localFile) n = URL.createObjectURL(t.localFile);
    else if (e && t.serverAttachmentId) {
      let o = await e.fetchAttachmentContent({
          attachmentId: t.serverAttachmentId,
          fileName: t.name,
          mimeType: t.mimeType,
          disposition: "attachment",
          maxBytes: 52428800,
        }),
        a = new Blob([new Uint8Array(o.bytes)], {
          type: o.contentType || t.mimeType || "application/octet-stream",
        });
      n = URL.createObjectURL(a);
    } else if (t.localUrl) n = t.localUrl;
    else throw new Error("Allegato non disponibile per il download.");
    let r = document.createElement("a");
    ((r.href = n),
      (r.download = t.name || "attachment"),
      (r.rel = "noopener noreferrer"),
      (r.style.display = "none"),
      document.body.appendChild(r),
      r.click(),
      r.remove());
  } catch (r) {
    new cT.Notice(
      `Impossibile scaricare "${t.name}": ${r instanceof Error ? r.message : String(r)}`,
    );
  } finally {
    if (n && n !== t.localUrl) {
      let r = n;
      window.setTimeout(() => {
        URL.revokeObjectURL(r);
      }, 1500);
    }
  }
}
function n0(t) {
  let {
      rpc: e,
      attachmentId: n,
      fileName: r,
      mimeType: o,
      localUrl: a,
      localFile: i,
      enabled: s,
      maxBytes: l = 52428800,
    } = t,
    [u, c] = (0, Ce.useState)(a ?? null),
    [d, f] = (0, Ce.useState)(!1),
    [p, h] = (0, Ce.useState)(null),
    [m, b] = (0, Ce.useState)(null),
    [g, v] = (0, Ce.useState)(0),
    x = (0, Ce.useCallback)(() => {
      v((S) => S + 1);
    }, []);
  return (
    (0, Ce.useEffect)(() => {
      if (!s) {
        (f(!1), h(null), c(a ?? null));
        return;
      }
      if (a) {
        (c(a), f(!1), h(null));
        return;
      }
      if (i) {
        let A = URL.createObjectURL(i);
        return (
          c(A),
          f(!1),
          h(null),
          () => {
            URL.revokeObjectURL(A);
          }
        );
      }
      if (!e || !n) {
        (c(null), f(!1), h("Connessione all'engine non disponibile."));
        return;
      }
      let S = new AbortController(),
        I = null,
        M = !0;
      return (
        f(!0),
        h(null),
        e
          .fetchAttachmentContent({
            attachmentId: n,
            fileName: r,
            mimeType: o,
            disposition: "inline",
            maxBytes: l,
            signal: S.signal,
          })
          .then((A) => {
            if (!M || S.signal.aborted) return;
            let R = A.contentType || o || "application/octet-stream",
              z = new Blob([new Uint8Array(A.bytes)], { type: R });
            ((I = URL.createObjectURL(z)),
              c(I),
              b(A.imageDimensions ?? null),
              f(!1));
          })
          .catch((A) => {
            !M ||
              S.signal.aborted ||
              (c(null), h(A instanceof Error ? A.message : String(A)), f(!1));
          }),
        () => {
          ((M = !1), S.abort(), I && URL.revokeObjectURL(I));
        }
      );
    }, [s, a, i, e, n, r, o, l, g]),
    { objectUrl: u, loading: d, error: p, imageDimensions: m, retry: x }
  );
}
var r0 = ({
    images: t,
    initialIndex: e,
    rpc: n,
    returnFocusEl: r,
    onClose: o,
  }) => {
    let [a, i] = (0, Ce.useState)(() =>
        Math.max(0, Math.min(e, Math.max(0, t.length - 1))),
      ),
      [s, l] = (0, Ce.useState)(!1),
      [u, c] = (0, Ce.useState)(null),
      [d, f] = (0, Ce.useState)(!1),
      p = (0, Ce.useRef)(null);
    (0, Ce.useEffect)(() => {
      (i(Math.max(0, Math.min(e, Math.max(0, t.length - 1)))),
        l(!1),
        c(null),
        f(!1));
    }, [e, t.length]);
    let h = t[a] || null,
      {
        objectUrl: m,
        loading: b,
        error: g,
        imageDimensions: v,
        retry: x,
      } = n0({
        rpc: n,
        attachmentId: h?.serverAttachmentId,
        fileName: h?.name,
        mimeType: h?.mimeType,
        localUrl: h?.localUrl,
        localFile: h?.localFile,
        enabled: !!h,
      });
    if (
      ((0, Ce.useEffect)(
        () => (
          p.current?.focus(),
          () => {
            r && document.contains(r) && r.focus();
          }
        ),
        [r],
      ),
      (0, Ce.useEffect)(() => {
        (l(!1), c(null), f(!1));
      }, [h?.id]),
      (0, Ce.useEffect)(() => {
        let I = (M) => {
          if (M.key === "Escape") {
            (M.preventDefault(), M.stopPropagation(), o());
            return;
          }
          if (M.key === "ArrowLeft" && t.length > 1) {
            (M.preventDefault(), i((A) => (A - 1 + t.length) % t.length));
            return;
          }
          M.key === "ArrowRight" &&
            t.length > 1 &&
            (M.preventDefault(), i((A) => (A + 1) % t.length));
        };
        return (
          window.addEventListener("keydown", I, !0),
          () => window.removeEventListener("keydown", I, !0)
        );
      }, [t.length, o]),
      !h || typeof document > "u")
    )
      return null;
    let S = u || v;
    return (0, t0.createPortal)(
      (0, T.jsx)("div", {
        className: "t3-attachment-modal-backdrop",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `Anteprima immagine: ${h.name}`,
        onMouseDown: (I) => {
          I.target === I.currentTarget && o();
        },
        children: (0, T.jsxs)("div", {
          className: "t3-lightbox-shell",
          children: [
            (0, T.jsxs)("div", {
              className: "t3-attachment-modal-header",
              children: [
                (0, T.jsxs)("div", {
                  className: "t3-attachment-modal-title-wrap",
                  children: [
                    (0, T.jsx)(ha, {
                      size: 15,
                      strokeWidth: 1.75,
                      className: "t3-attachment-modal-icon",
                    }),
                    (0, T.jsxs)("div", {
                      className: "t3-attachment-modal-titles",
                      children: [
                        (0, T.jsx)("div", {
                          className: "t3-attachment-modal-title",
                          children: h.name,
                        }),
                        (0, T.jsxs)("div", {
                          className: "t3-attachment-modal-meta",
                          children: [
                            (0, T.jsx)("span", { children: Os(h.name) }),
                            (0, T.jsx)("span", { children: Hn(h.sizeBytes) }),
                            S
                              ? (0, T.jsxs)("span", {
                                  children: [S.width, "\xD7", S.height],
                                })
                              : null,
                            t.length > 1
                              ? (0, T.jsxs)("span", {
                                  children: [a + 1, " / ", t.length],
                                })
                              : null,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, T.jsxs)("div", {
                  className: "t3-attachment-modal-actions",
                  children: [
                    m && !d
                      ? (0, T.jsx)("button", {
                          type: "button",
                          className: "t3-icon-btn",
                          "aria-label": s
                            ? "Adatta alla finestra"
                            : "Dimensione reale",
                          "aria-pressed": s,
                          onClick: () => l((I) => !I),
                          children: s
                            ? (0, T.jsx)(eu, { size: 15 })
                            : (0, T.jsx)(Yc, { size: 15 }),
                        })
                      : null,
                    (0, T.jsx)("button", {
                      type: "button",
                      className: "t3-icon-btn",
                      "aria-label": `Scarica ${h.name}`,
                      onClick: () => void Hi(h, n),
                      children: (0, T.jsx)(Pr, { size: 15 }),
                    }),
                    (0, T.jsx)("button", {
                      ref: p,
                      type: "button",
                      className: "t3-icon-btn",
                      "aria-label": "Chiudi anteprima immagine",
                      onClick: o,
                      children: (0, T.jsx)(Pt, { size: 16 }),
                    }),
                  ],
                }),
              ],
            }),
            (0, T.jsxs)("div", {
              className: `t3-lightbox-stage ${s ? "is-zoomed" : ""}`,
              onClick: (I) => {
                I.target === I.currentTarget && o();
              },
              children: [
                t.length > 1
                  ? (0, T.jsx)("button", {
                      type: "button",
                      className: "t3-lightbox-nav is-prev",
                      "aria-label": "Immagine precedente",
                      onClick: (I) => {
                        (I.stopPropagation(),
                          i((M) => (M - 1 + t.length) % t.length));
                      },
                      children: (0, T.jsx)($c, { size: 18 }),
                    })
                  : null,
                b
                  ? (0, T.jsxs)("div", {
                      className: "t3-attachment-modal-state",
                      role: "status",
                      children: [
                        (0, T.jsx)($n, { size: 20, className: "t3-spin" }),
                        (0, T.jsx)("span", {
                          children: "Caricamento immagine\u2026",
                        }),
                      ],
                    })
                  : g
                    ? (0, T.jsxs)("div", {
                        className: "t3-attachment-modal-state is-error",
                        role: "alert",
                        children: [
                          (0, T.jsx)(Qt, { size: 20 }),
                          (0, T.jsx)("span", { children: g }),
                          (0, T.jsxs)("button", {
                            type: "button",
                            className: "t3-btn is-ghost",
                            onClick: x,
                            children: [
                              (0, T.jsx)(In, { size: 13 }),
                              (0, T.jsx)("span", { children: "Riprova" }),
                            ],
                          }),
                        ],
                      })
                    : m && !d
                      ? (0, T.jsx)("img", {
                          src: m,
                          alt: h.name,
                          className: `t3-lightbox-img ${s ? "is-zoomed" : ""}`,
                          onClick: (I) => {
                            (I.stopPropagation(), l((M) => !M));
                          },
                          onError: () => f(!0),
                          onLoad: (I) => {
                            let M = I.currentTarget;
                            M.naturalWidth > 0 &&
                              M.naturalHeight > 0 &&
                              c({
                                width: M.naturalWidth,
                                height: M.naturalHeight,
                              });
                          },
                        })
                      : (0, T.jsxs)("div", {
                          className: "t3-attachment-modal-state",
                          children: [
                            (0, T.jsx)(ha, { size: 26 }),
                            (0, T.jsxs)("span", {
                              children: [
                                "Anteprima visiva non supportata per questo formato immagine (",
                                h.mimeType,
                                ").",
                              ],
                            }),
                            (0, T.jsxs)("button", {
                              type: "button",
                              className: "t3-btn is-primary",
                              onClick: () => void Hi(h, n),
                              children: [
                                (0, T.jsx)(Pr, { size: 13 }),
                                (0, T.jsx)("span", {
                                  children: "Scarica immagine",
                                }),
                              ],
                            }),
                          ],
                        }),
                t.length > 1
                  ? (0, T.jsx)("button", {
                      type: "button",
                      className: "t3-lightbox-nav is-next",
                      "aria-label": "Immagine successiva",
                      onClick: (I) => {
                        (I.stopPropagation(), i((M) => (M + 1) % t.length));
                      },
                      children: (0, T.jsx)(Cn, { size: 18 }),
                    })
                  : null,
              ],
            }),
          ],
        }),
      }),
      document.body,
    );
  },
  o0 = ({ item: t, rpc: e, returnFocusEl: n, onClose: r }) => {
    let o = (0, Ce.useMemo)(
        () => Uf({ type: t.type, name: t.name, mimeType: t.mimeType }),
        [t.type, t.name, t.mimeType],
      ),
      [a, i] = (0, Ce.useState)(null),
      [s, l] = (0, Ce.useState)(!1),
      [u, c] = (0, Ce.useState)(null),
      [d, f] = (0, Ce.useState)(!1),
      [p, h] = (0, Ce.useState)(!0),
      [m, b] = (0, Ce.useState)(!1),
      [g, v] = (0, Ce.useState)(0),
      x = (0, Ce.useRef)(null),
      S = o === "pdf" || o === "image",
      {
        objectUrl: I,
        loading: M,
        error: A,
        retry: R,
      } = n0({
        rpc: e,
        attachmentId: t.serverAttachmentId,
        fileName: t.name,
        mimeType: t.mimeType,
        localUrl: t.localUrl,
        localFile: t.localFile,
        enabled: S,
        maxBytes: 52428800,
      });
    if (
      ((0, Ce.useEffect)(
        () => (
          x.current?.focus(),
          () => {
            n && document.contains(n) && n.focus();
          }
        ),
        [n],
      ),
      (0, Ce.useEffect)(() => {
        let Q = (ne) => {
          ne.key === "Escape" &&
            (ne.preventDefault(), ne.stopPropagation(), r());
        };
        return (
          window.addEventListener("keydown", Q, !0),
          () => window.removeEventListener("keydown", Q, !0)
        );
      }, [r]),
      (0, Ce.useEffect)(() => {
        if (o !== "text" && o !== "html") {
          (i(null), l(!1), c(null), f(!1));
          return;
        }
        if (t.sizeBytes > 2097152) {
          (i(null),
            l(!1),
            c(
              `Anteprima testo disabilitata per file superiori a ${Hn(2097152)}. Usa Scarica per aprirlo localmente.`,
            ),
            f(!1));
          return;
        }
        let Q = !0,
          ne = new AbortController();
        return (
          l(!0),
          c(null),
          f(!1),
          (async () => {
            let G;
            if (t.localFile) {
              let O = await t.localFile.slice(0, 2097152).arrayBuffer();
              G = new Uint8Array(O);
            } else if (e && t.serverAttachmentId)
              G = (
                await e.fetchAttachmentContent({
                  attachmentId: t.serverAttachmentId,
                  fileName: t.name,
                  mimeType: t.mimeType,
                  disposition: "inline",
                  maxBytes: 2097152,
                  signal: ne.signal,
                })
              ).bytes;
            else throw new Error("Contenuto del file non disponibile.");
            if (!Q || ne.signal.aborted) return;
            if (cw(G)) {
              (f(!0), i(null), l(!1));
              return;
            }
            let fe = new TextDecoder("utf-8", { fatal: !1 }).decode(G);
            (i(fe), l(!1));
          })().catch((G) => {
            !Q ||
              ne.signal.aborted ||
              (c(G instanceof Error ? G.message : String(G)), l(!1));
          }),
          () => {
            ((Q = !1), ne.abort());
          }
        );
      }, [o, t, e, g]),
      typeof document > "u")
    )
      return null;
    let z = Ty(t),
      P = Os(t.name);
    return (0, t0.createPortal)(
      (0, T.jsx)("div", {
        className: "t3-attachment-modal-backdrop",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": `Visualizza file: ${t.name}`,
        onMouseDown: (Q) => {
          Q.target === Q.currentTarget && r();
        },
        children: (0, T.jsxs)("div", {
          className: "t3-file-modal-shell",
          children: [
            (0, T.jsxs)("div", {
              className: "t3-attachment-modal-header",
              children: [
                (0, T.jsxs)("div", {
                  className: "t3-attachment-modal-title-wrap",
                  children: [
                    (0, T.jsx)("span", {
                      className: "t3-attachment-modal-icon",
                      children: (0, T.jsx)(Zu, {
                        name: t.name,
                        mimeType: t.mimeType,
                        type: t.type,
                        size: 16,
                      }),
                    }),
                    (0, T.jsxs)("div", {
                      className: "t3-attachment-modal-titles",
                      children: [
                        (0, T.jsx)("div", {
                          className: "t3-attachment-modal-title",
                          children: z,
                        }),
                        (0, T.jsxs)("div", {
                          className: "t3-attachment-modal-meta",
                          children: [
                            z !== t.name
                              ? (0, T.jsx)("span", { children: t.name })
                              : null,
                            (0, T.jsx)("span", { children: P }),
                            (0, T.jsx)("span", { children: t.mimeType }),
                            (0, T.jsx)("span", { children: Hn(t.sizeBytes) }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, T.jsxs)("div", {
                  className: "t3-attachment-modal-actions",
                  children: [
                    o === "text" && a !== null
                      ? (0, T.jsxs)(T.Fragment, {
                          children: [
                            (0, T.jsx)("button", {
                              type: "button",
                              className: "t3-icon-btn",
                              "aria-label": p
                                ? "Disattiva a capo automatico"
                                : "Attiva a capo automatico",
                              "aria-pressed": p,
                              onClick: () => h((Q) => !Q),
                              children: (0, T.jsx)(su, { size: 15 }),
                            }),
                            (0, T.jsx)("button", {
                              type: "button",
                              className: "t3-icon-btn",
                              "aria-label": "Copia contenuto testo",
                              onClick: () => {
                                (navigator.clipboard.writeText(a),
                                  b(!0),
                                  window.setTimeout(() => b(!1), 1400));
                              },
                              children: m
                                ? (0, T.jsx)(kt, { size: 15 })
                                : (0, T.jsx)(di, { size: 15 }),
                            }),
                          ],
                        })
                      : null,
                    (0, T.jsxs)("button", {
                      type: "button",
                      className: "t3-btn is-ghost t3-attachment-download-btn",
                      "aria-label": `Scarica ${t.name}`,
                      onClick: () => void Hi(t, e),
                      children: [
                        (0, T.jsx)(Pr, { size: 13 }),
                        (0, T.jsx)("span", { children: "Scarica" }),
                      ],
                    }),
                    (0, T.jsx)("button", {
                      ref: x,
                      type: "button",
                      className: "t3-icon-btn",
                      "aria-label": "Chiudi anteprima file",
                      onClick: r,
                      children: (0, T.jsx)(Pt, { size: 16 }),
                    }),
                  ],
                }),
              ],
            }),
            (0, T.jsx)("div", {
              className: "t3-file-modal-body",
              children:
                (o === "text" || o === "html") && !d
                  ? s
                    ? (0, T.jsxs)("div", {
                        className: "t3-attachment-modal-state",
                        role: "status",
                        children: [
                          (0, T.jsx)($n, { size: 20, className: "t3-spin" }),
                          (0, T.jsx)("span", {
                            children: "Caricamento file\u2026",
                          }),
                        ],
                      })
                    : u
                      ? (0, T.jsxs)("div", {
                          className: "t3-attachment-modal-state is-error",
                          role: "alert",
                          children: [
                            (0, T.jsx)(Qt, { size: 20 }),
                            (0, T.jsx)("span", { children: u }),
                            (0, T.jsxs)("div", {
                              className: "t3-attachment-modal-fallback-actions",
                              children: [
                                t.sizeBytes <= 2097152
                                  ? (0, T.jsxs)("button", {
                                      type: "button",
                                      className: "t3-btn is-ghost",
                                      onClick: () => v((Q) => Q + 1),
                                      children: [
                                        (0, T.jsx)(In, { size: 13 }),
                                        (0, T.jsx)("span", {
                                          children: "Riprova",
                                        }),
                                      ],
                                    })
                                  : null,
                                (0, T.jsxs)("button", {
                                  type: "button",
                                  className: "t3-btn is-primary",
                                  onClick: () => void Hi(t, e),
                                  children: [
                                    (0, T.jsx)(Pr, { size: 13 }),
                                    (0, T.jsx)("span", {
                                      children: "Scarica file",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        })
                      : o === "html" && a !== null
                        ? (0, T.jsx)("iframe", {
                            className: "t3-html-preview",
                            title: `Anteprima di ${t.name}`,
                            sandbox: "",
                            referrerPolicy: "no-referrer",
                            srcDoc: Yu(a),
                          })
                        : (0, T.jsx)("pre", {
                            className: `t3-attachment-text-pre ${p ? "is-wrapped" : ""}`,
                            tabIndex: 0,
                            children: a ?? "",
                          })
                  : o === "pdf"
                    ? M
                      ? (0, T.jsxs)("div", {
                          className: "t3-attachment-modal-state",
                          role: "status",
                          children: [
                            (0, T.jsx)($n, { size: 20, className: "t3-spin" }),
                            (0, T.jsx)("span", {
                              children: "Caricamento PDF\u2026",
                            }),
                          ],
                        })
                      : A
                        ? (0, T.jsxs)("div", {
                            className: "t3-attachment-modal-state is-error",
                            role: "alert",
                            children: [
                              (0, T.jsx)(Qt, { size: 20 }),
                              (0, T.jsx)("span", { children: A }),
                              (0, T.jsxs)("div", {
                                className:
                                  "t3-attachment-modal-fallback-actions",
                                children: [
                                  (0, T.jsxs)("button", {
                                    type: "button",
                                    className: "t3-btn is-ghost",
                                    onClick: R,
                                    children: [
                                      (0, T.jsx)(In, { size: 13 }),
                                      (0, T.jsx)("span", {
                                        children: "Riprova",
                                      }),
                                    ],
                                  }),
                                  (0, T.jsxs)("button", {
                                    type: "button",
                                    className: "t3-btn is-primary",
                                    onClick: () => void Hi(t, e),
                                    children: [
                                      (0, T.jsx)(Pr, { size: 13 }),
                                      (0, T.jsx)("span", {
                                        children: "Scarica PDF",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          })
                        : I
                          ? (0, T.jsx)("div", {
                              className: "t3-attachment-pdf-wrap",
                              children: (0, T.jsx)("iframe", {
                                src: I,
                                title: `Anteprima PDF: ${t.name}`,
                                className: "t3-attachment-pdf-frame",
                              }),
                            })
                          : null
                    : o === "image"
                      ? M
                        ? (0, T.jsxs)("div", {
                            className: "t3-attachment-modal-state",
                            role: "status",
                            children: [
                              (0, T.jsx)($n, {
                                size: 20,
                                className: "t3-spin",
                              }),
                              (0, T.jsx)("span", {
                                children: "Caricamento immagine\u2026",
                              }),
                            ],
                          })
                        : A
                          ? (0, T.jsxs)("div", {
                              className: "t3-attachment-modal-state is-error",
                              role: "alert",
                              children: [
                                (0, T.jsx)(Qt, { size: 20 }),
                                (0, T.jsx)("span", { children: A }),
                                (0, T.jsxs)("button", {
                                  type: "button",
                                  className: "t3-btn is-ghost",
                                  onClick: R,
                                  children: [
                                    (0, T.jsx)(In, { size: 13 }),
                                    (0, T.jsx)("span", { children: "Riprova" }),
                                  ],
                                }),
                              ],
                            })
                          : I
                            ? (0, T.jsx)("div", {
                                className: "t3-lightbox-stage",
                                children: (0, T.jsx)("img", {
                                  src: I,
                                  alt: t.name,
                                  className: "t3-lightbox-img",
                                }),
                              })
                            : null
                      : (0, T.jsxs)("div", {
                          className: "t3-attachment-modal-state",
                          children: [
                            (0, T.jsx)(Zu, {
                              name: t.name,
                              mimeType: t.mimeType,
                              type: t.type,
                              size: 28,
                            }),
                            (0, T.jsx)("div", {
                              className: "t3-attachment-unsupported-title",
                              children: t.name,
                            }),
                            (0, T.jsxs)("div", {
                              className: "t3-attachment-unsupported-sub",
                              children: [
                                "Anteprima diretta in chat non supportata per questo formato (",
                                t.mimeType,
                                ", ",
                                Hn(t.sizeBytes),
                                ").",
                              ],
                            }),
                            (0, T.jsxs)("button", {
                              type: "button",
                              className: "t3-btn is-primary",
                              onClick: () => void Hi(t, e),
                              children: [
                                (0, T.jsx)(Pr, { size: 13 }),
                                (0, T.jsx)("span", {
                                  children: "Scarica file",
                                }),
                              ],
                            }),
                          ],
                        }),
            }),
          ],
        }),
      }),
      document.body,
    );
  },
  xU = ({ item: t, rpc: e, single: n, onOpen: r }) => {
    let {
        objectUrl: o,
        loading: a,
        error: i,
        retry: s,
      } = n0({
        rpc: e,
        attachmentId: t.serverAttachmentId,
        fileName: t.name,
        mimeType: t.mimeType,
        localUrl: t.localUrl,
        localFile: t.localFile,
        enabled: !0,
        maxBytes: 52428800,
      }),
      [l, u] = (0, Ce.useState)(!1);
    return (
      (0, Ce.useEffect)(() => {
        u(!1);
      }, [o, t.id]),
      (0, T.jsx)("div", {
        className: `t3-msg-image-tile ${n ? "is-single" : "is-multi"}`,
        children: a
          ? (0, T.jsxs)("div", {
              className: "t3-msg-image-state",
              role: "status",
              "aria-label": `Caricamento ${t.name}`,
              children: [
                (0, T.jsx)($n, { size: 16, className: "t3-spin" }),
                (0, T.jsx)("span", {
                  className: "t3-msg-image-state-name",
                  children: t.name,
                }),
              ],
            })
          : i
            ? (0, T.jsxs)("div", {
                className: "t3-msg-image-state is-error",
                role: "alert",
                children: [
                  (0, T.jsx)(Qt, { size: 15 }),
                  (0, T.jsx)("span", {
                    className: "t3-msg-image-state-name",
                    title: i,
                    children: t.name,
                  }),
                  (0, T.jsxs)("div", {
                    className: "t3-msg-image-error-actions",
                    children: [
                      (0, T.jsxs)("button", {
                        type: "button",
                        className: "t3-msg-image-retry-btn",
                        "aria-label": `Riprova caricamento ${t.name}`,
                        onClick: s,
                        children: [
                          (0, T.jsx)(In, { size: 11 }),
                          (0, T.jsx)("span", { children: "Riprova" }),
                        ],
                      }),
                      (0, T.jsx)("button", {
                        type: "button",
                        className: "t3-msg-image-retry-btn",
                        "aria-label": `Apri dettagli ${t.name}`,
                        onClick: (c) => r(c.currentTarget),
                        children: (0, T.jsx)($s, { size: 11 }),
                      }),
                    ],
                  }),
                ],
              })
            : o && !l
              ? (0, T.jsxs)("button", {
                  type: "button",
                  className: "t3-msg-image-btn",
                  "aria-label": `Apri immagine ingrandita: ${t.name} (${Hn(t.sizeBytes)})`,
                  onClick: (c) => r(c.currentTarget),
                  children: [
                    (0, T.jsx)("img", {
                      src: o,
                      alt: t.name,
                      className: "t3-msg-image-img",
                      loading: "lazy",
                      decoding: "async",
                      onError: () => u(!0),
                    }),
                    (0, T.jsx)("span", {
                      className: "t3-msg-image-zoom-badge",
                      "aria-hidden": "true",
                      children: (0, T.jsx)($s, { size: 12 }),
                    }),
                  ],
                })
              : (0, T.jsxs)("button", {
                  type: "button",
                  className: "t3-msg-image-btn t3-msg-image-fallback-btn",
                  "aria-label": `Apri dettagli allegato: ${t.name}`,
                  onClick: (c) => r(c.currentTarget),
                  children: [
                    (0, T.jsx)(ha, { size: 18, strokeWidth: 1.75 }),
                    (0, T.jsx)("span", {
                      className: "t3-msg-image-state-name",
                      children: t.name,
                    }),
                  ],
                }),
      })
    );
  },
  kU = ({ item: t, rpc: e, onOpen: n }) => {
    let r = Ty(t),
      o = Os(t.name),
      a = Hn(t.sizeBytes),
      i = Uf({ type: t.type, name: t.name, mimeType: t.mimeType });
    return (0, T.jsxs)("div", {
      className: "t3-msg-file-card",
      children: [
        (0, T.jsxs)("button", {
          type: "button",
          className: "t3-msg-file-main",
          "aria-label": `${i === "text" || i === "pdf" || i === "html" ? "Visualizza" : "Apri"} allegato ${r} (${o}, ${a})`,
          onClick: (l) => n(l.currentTarget),
          children: [
            (0, T.jsx)("span", {
              className: "t3-msg-file-icon",
              children: (0, T.jsx)(Zu, {
                name: t.name,
                mimeType: t.mimeType,
                type: t.type,
                size: 15,
              }),
            }),
            (0, T.jsxs)("span", {
              className: "t3-msg-file-info",
              children: [
                (0, T.jsx)("span", {
                  className: "t3-msg-file-name",
                  title: t.name,
                  children: r,
                }),
                (0, T.jsxs)("span", {
                  className: "t3-msg-file-meta",
                  children: [
                    (0, T.jsx)("span", {
                      className: "t3-msg-file-ext",
                      children: o,
                    }),
                    (0, T.jsx)("span", { children: a }),
                    r !== t.name
                      ? (0, T.jsx)("span", { title: t.name, children: t.name })
                      : null,
                  ],
                }),
              ],
            }),
          ],
        }),
        (0, T.jsx)("button", {
          type: "button",
          className: "t3-msg-file-download",
          "aria-label": `Scarica ${t.name}`,
          onClick: (l) => {
            (l.stopPropagation(), Hi(t, e));
          },
          children: (0, T.jsx)(Pr, { size: 13, strokeWidth: 1.75 }),
        }),
      ],
    });
  },
  uT = ({ attachments: t, rpc: e }) => {
    let [n, r] = (0, Ce.useState)(null),
      [o, a] = (0, Ce.useState)(null),
      i = (0, Ce.useRef)(null),
      s = (0, Ce.useMemo)(() => t.map(vU), [t]),
      l = (0, Ce.useMemo)(
        () =>
          s.filter((c) =>
            Ac({ type: c.type, mimeType: c.mimeType, name: c.name }),
          ),
        [s],
      ),
      u = (0, Ce.useMemo)(
        () =>
          s.filter(
            (c) => !Ac({ type: c.type, mimeType: c.mimeType, name: c.name }),
          ),
        [s],
      );
    return s.length === 0
      ? null
      : (0, T.jsxs)("div", {
          className: "t3-msg-attachments",
          children: [
            l.length > 0
              ? (0, T.jsx)("div", {
                  className: `t3-msg-attachments-images ${l.length === 1 ? "is-single" : "is-grid"}`,
                  children: l.map((c, d) =>
                    (0, T.jsx)(
                      xU,
                      {
                        item: c,
                        rpc: e,
                        single: l.length === 1,
                        onOpen: (f) => {
                          ((i.current = f), r(d));
                        },
                      },
                      c.id,
                    ),
                  ),
                })
              : null,
            u.length > 0
              ? (0, T.jsx)("div", {
                  className: "t3-msg-attachments-files",
                  children: u.map((c) =>
                    (0, T.jsx)(
                      kU,
                      {
                        item: c,
                        rpc: e,
                        onOpen: (d) => {
                          ((i.current = d), a(c));
                        },
                      },
                      c.id,
                    ),
                  ),
                })
              : null,
            n !== null && l.length > 0
              ? (0, T.jsx)(r0, {
                  images: l,
                  initialIndex: n,
                  rpc: e,
                  returnFocusEl: i.current,
                  onClose: () => r(null),
                })
              : null,
            o
              ? (0, T.jsx)(o0, {
                  item: o,
                  rpc: e,
                  returnFocusEl: i.current,
                  onClose: () => a(null),
                })
              : null,
          ],
        });
  };
var dT =
  "data:image/png;base64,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";
var ct = se(ze()),
  hT = ({ className: t = "", size: e = 13 }) =>
    (0, ct.jsx)("svg", {
      viewBox: "15.5309 37 94.3941 56.96",
      fill: "none",
      "aria-hidden": "true",
      width: (e * 94.3941) / 56.96,
      height: e,
      className: `t3-svg-wordmark ${t}`,
      children: (0, ct.jsx)("path", {
        fill: "currentColor",
        d: "M33.4509 93V47.56H15.5309V37H64.3309V47.56H46.4109V93H33.4509ZM86.7253 93.96C82.832 93.96 78.9653 93.4533 75.1253 92.44C71.2853 91.3733 68.032 89.88 65.3653 87.96L70.4053 78.04C72.5386 79.5867 75.0186 80.8133 77.8453 81.72C80.672 82.6267 83.5253 83.08 86.4053 83.08C89.6586 83.08 92.2186 82.44 94.0853 81.16C95.952 79.88 96.8853 78.12 96.8853 75.88C96.8853 73.7467 96.0586 72.0667 94.4053 70.84C92.752 69.6133 90.0853 69 86.4053 69H80.4853V60.44L96.0853 42.76L97.5253 47.4H68.1653V37H107.365V45.4L91.8453 63.08L85.2853 59.32H89.0453C95.9253 59.32 101.125 60.8667 104.645 63.96C108.165 67.0533 109.925 71.0267 109.925 75.88C109.925 79.0267 109.099 81.9867 107.445 84.76C105.792 87.48 103.259 89.6933 99.8453 91.4C96.432 93.1067 92.0586 93.96 86.7253 93.96Z",
      }),
    }),
  fT = ({ className: t = "", size: e = 14 }) =>
    (0, ct.jsx)("svg", {
      viewBox: "100 100 411 411",
      preserveAspectRatio: "xMidYMid",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: `t3-provider-svg ${t}`,
      children: (0, ct.jsx)("path", {
        fill: "currentColor",
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M252.794 108.802C289.191 99.0484 326.265 110.305 351.148 135.135C385.113 126.072 422.85 134.862 449.492 161.505C476.136 188.149 484.925 225.888 475.862 259.85V259.854C500.696 284.735 511.95 321.81 502.198 358.207C492.447 394.602 464.161 421.084 430.215 430.217C421.083 464.162 394.603 492.448 358.206 502.199C321.812 511.951 284.734 500.693 259.852 475.864C225.887 484.927 188.15 476.137 161.507 449.495C134.864 422.851 126.073 385.111 135.136 351.149C110.304 326.266 99.0496 289.192 108.801 252.795C118.552 216.4 146.84 189.918 180.784 180.785C189.917 146.841 216.396 118.553 252.794 108.802ZM374.292 407.145C374.292 411.271 372.092 415.086 368.517 417.148L283.723 466.102C302.487 480.585 327.555 486.459 352.217 479.852C386.997 470.532 410.068 439.312 410.555 405.006V317.717C410.555 315.08 409.125 312.621 406.843 311.303L374.292 292.509V407.145ZM251.868 415.897C248.296 417.959 243.893 417.959 240.317 415.897L155.526 366.942C152.366 390.436 159.811 415.08 177.866 433.136H177.863C203.325 458.594 241.896 462.962 271.85 446.232L347.449 402.586C349.735 401.268 351.148 398.8 351.148 396.163V358.579L251.868 415.897ZM368.602 220.628C366.319 219.309 363.474 219.318 361.191 220.637L328.641 239.431L427.921 296.749C431.496 298.811 433.697 302.627 433.697 306.752V404.661C455.622 395.654 473.244 376.881 479.851 352.218C489.169 317.442 473.668 281.85 444.201 264.274L368.602 220.628ZM177.303 206.34C155.377 215.348 137.756 234.122 131.148 258.783C121.832 293.561 137.331 329.153 166.799 346.727L242.398 390.373C244.68 391.692 247.525 391.684 249.807 390.366L282.357 371.572L183.078 314.253C179.504 312.189 177.303 308.375 177.303 304.251V206.34ZM259.849 279.145V331.858L305.5 358.213L351.15 331.858V279.145L305.5 252.789L259.849 279.145ZM327.276 144.9C308.512 130.418 283.445 124.543 258.782 131.15C224.002 140.471 200.931 171.691 200.445 205.995V293.286C200.445 295.923 201.875 298.381 204.158 299.7L236.707 318.493V203.856C236.707 199.731 238.909 195.916 242.483 193.853L327.276 144.9ZM433.137 177.867C407.675 152.407 369.103 148.038 339.149 164.769L263.55 208.415C261.265 209.734 259.852 212.202 259.852 214.838V252.423L359.132 195.105C362.703 193.041 367.108 193.041 370.682 195.105L455.473 244.06C458.635 220.567 451.189 195.922 433.135 177.867H433.137Z",
      }),
    }),
  SU = ({ className: t = "", size: e = 14 }) =>
    (0, ct.jsx)("svg", {
      viewBox: "0 0 256 257",
      preserveAspectRatio: "xMidYMid",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: `t3-provider-svg ${t}`,
      children: (0, ct.jsx)("path", {
        fill: "#d97757",
        d: "m50.228 170.321 50.357-28.257.843-2.463-.843-1.361h-2.462l-8.426-.518-28.775-.778-24.952-1.037-24.175-1.296-6.092-1.297L0 125.796l.583-3.759 5.12-3.434 7.324.648 16.202 1.101 24.304 1.685 17.629 1.037 26.118 2.722h4.148l.583-1.685-1.426-1.037-1.101-1.037-25.147-17.045-27.22-18.017-14.258-10.37-7.713-5.25-3.888-4.925-1.685-10.758 7-7.713 9.397.649 2.398.648 9.527 7.323 20.35 15.75L94.817 91.9l3.889 3.24 1.555-1.102.195-.777-1.75-2.917-14.453-26.118-15.425-26.572-6.87-11.018-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0 82.05 1.426l4.472 3.888 6.61 15.101 10.694 23.786 16.591 32.34 4.861 9.592 2.592 8.879.973 2.722h1.685v-1.556l1.36-18.211 2.528-22.36 2.463-28.776.843-8.1 4.018-9.722 7.971-5.25 6.222 2.981 5.12 7.324-.713 4.73-3.046 19.768-5.962 30.98-3.889 20.739h2.268l2.593-2.593 10.499-13.934 17.628-22.036 7.778-8.749 9.073-9.657 5.833-4.601h11.018l8.1 12.055-3.628 12.443-11.342 14.388-9.398 12.184-13.48 18.147-8.426 14.518.778 1.166 2.01-.194 30.46-6.481 16.462-2.982 19.637-3.37 8.88 4.148.971 4.213-3.5 8.62-20.998 5.184-24.628 4.926-36.682 8.685-.454.324.519.648 16.526 1.555 7.065.389h17.304l32.21 2.398 8.426 5.574 5.055 6.805-.843 5.184-12.962 6.611-17.498-4.148-40.83-9.721-14-3.5h-1.944v1.167l11.666 11.406 21.387 19.314 26.767 24.887 1.36 6.157-3.434 4.86-3.63-.518-23.526-17.693-9.073-7.972-20.545-17.304h-1.36v1.814l4.73 6.935 25.017 37.59 1.296 11.536-1.814 3.76-6.481 2.268-7.13-1.297-14.647-20.544-15.1-23.138-12.185-20.739-1.49.843-7.194 77.448-3.37 3.953-7.778 2.981-6.48-4.925-3.436-7.972 3.435-15.749 4.148-20.544 3.37-16.333 3.046-20.285 1.815-6.74-.13-.454-1.49.194-15.295 20.999-23.267 31.433-18.406 19.702-4.407 1.75-7.648-3.954.713-7.064 4.277-6.286 25.47-32.405 15.36-20.092 9.917-11.6-.065-1.686h-.583L44.07 198.125l-12.055 1.555-5.185-4.86.648-7.972 2.463-2.593 20.35-13.999-.064.065Z",
      }),
    }),
  wU = ({ className: t = "", size: e = 14 }) =>
    (0, ct.jsx)("svg", {
      viewBox: "0 0 128 128",
      fill: "none",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: `t3-provider-svg ${t}`,
      children: (0, ct.jsx)("image", { href: dT, width: "128", height: "128" }),
    }),
  CU = ({ className: t = "", size: e = 14 }) =>
    (0, ct.jsx)("svg", {
      viewBox: "0 0 24 24",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: `t3-provider-svg ${t}`,
      children: (0, ct.jsx)("path", {
        fill: "currentColor",
        d: "M16.778 1.844v1.919q-.569-.026-1.138-.032-.708-.008-1.415.037c-1.93.126-4.023.728-6.149 2.237-2.911 2.066-2.731 1.95-4.14 2.75-.396.223-1.342.574-2.185.798-.841.225-1.753.333-1.751.333v4.229s.768.108 1.61.333c.842.224 1.789.575 2.185.799 1.41.798 1.228.683 4.14 2.75 2.126 1.509 4.22 2.11 6.148 2.236.88.058 1.716.041 2.555.005v1.918l7.222-4.168-7.222-4.17v2.176c-.86.038-1.611.065-2.278.021-1.364-.09-2.417-.357-3.979-1.465-2.244-1.593-2.866-2.027-3.68-2.508.889-.518 1.449-.906 3.822-2.59 1.56-1.109 2.614-1.377 3.978-1.466.667-.044 1.418-.017 2.278.02v2.176L24 6.014Z",
      }),
    }),
  IU = ({ className: t = "", size: e = 14 }) =>
    (0, ct.jsx)("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      width: e,
      height: e,
      "aria-hidden": "true",
      className: `t3-provider-svg ${t}`,
      children: (0, ct.jsx)("path", {
        fill: "currentColor",
        d: "M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10Z",
      }),
    }),
  ed = ({ driverOrId: t, size: e = 14, className: n = "" }) => {
    let r = (t || "").toLowerCase();
    return r.includes("antigravity")
      ? (0, ct.jsx)(wU, { size: e, className: n })
      : r.includes("claude") || r.includes("anthropic")
        ? (0, ct.jsx)(SU, { size: e, className: n })
        : r.includes("codex") || r.includes("openai")
          ? (0, ct.jsx)(fT, { size: e, className: n })
          : r.includes("openrouter")
            ? (0, ct.jsx)(CU, { size: e, className: n })
            : r.includes("gemini")
              ? (0, ct.jsx)(IU, { size: e, className: n })
              : (0, ct.jsx)(fT, { size: e, className: n });
  },
  mT = ({ className: t = "", size: e = 16 }) =>
    (0, ct.jsx)("svg", {
      width: e,
      height: e,
      viewBox: "0 0 16 16",
      fill: "none",
      "aria-hidden": "true",
      className: t,
      children: (0, ct.jsx)("path", {
        d: "M8 3L8 13M8 3L4 7M8 3L12 7",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    }),
  a0 = {
    gray: "#9ca3af",
    red: "#f87171",
    orange: "#fb923c",
    amber: "#fbbf24",
    yellow: "#facc15",
    lime: "#a3e635",
    green: "#4ade80",
    emerald: "#34d399",
    teal: "#2dd4bf",
    cyan: "#22d3ee",
    sky: "#38bdf8",
    blue: "#60a5fa",
    indigo: "#818cf8",
    violet: "#a78bfa",
    purple: "#c084fc",
    fuchsia: "#e879f9",
    pink: "#f472b6",
    rose: "#fb7185",
  },
  pT = Object.keys(a0);
function EU(t) {
  let e = t.normalize("NFKC").trim(),
    n = e.match(/[\p{L}\p{N}]+/gu) ?? [],
    r = n[0],
    o = "PR";
  if (r) {
    let s = Array.from(r),
      l = s[0] ?? "P",
      u =
        s.slice(1).find((c) => /\p{N}/u.test(c)) ??
        (n.length > 1
          ? Array.from(n[n.length - 1] ?? "")[0]
          : s[s.length - 1]) ??
        l;
    o = Array.from(`${l}${u}`.toUpperCase()).slice(0, 2).join("");
  }
  let a = e.toLocaleLowerCase("en-US") || "project",
    i = 0;
  for (let s of a) i = (i * 31 + (s.codePointAt(0) ?? 0)) % pT.length;
  return { monogram: o, color: pT[i] ?? "blue" };
}
var td = ({
  projectName: t,
  projectIcon: e,
  size: n = 16,
  className: r = "",
}) => {
  if (e?.kind === "emoji" && e.emoji)
    return (0, ct.jsx)("span", {
      "aria-hidden": "true",
      className: `t3-project-monogram is-emoji ${r}`,
      style: { width: n, height: n, fontSize: Math.round(n * 0.8) },
      children: e.emoji,
    });
  let o = EU(t || "Project"),
    a = e?.kind === "monogram" && e.text ? e.text : o.monogram,
    i = e?.color || o.color,
    s = a0[i] || a0.blue;
  return (0, ct.jsx)("span", {
    "aria-hidden": "true",
    "data-slot": "project-monogram",
    className: `t3-project-monogram ${r}`,
    style: { width: n, height: n, color: s },
    children: (0, ct.jsx)("svg", {
      viewBox: "0 0 16 16",
      className: "t3-project-monogram-svg",
      style: {
        backgroundColor: "color-mix(in srgb, currentColor 14%, transparent)",
      },
      children: (0, ct.jsx)("text", {
        x: "8",
        y: "10.8",
        textAnchor: "middle",
        fill: "currentColor",
        fontSize: "8.25",
        fontWeight: "700",
        textLength: Array.from(a).length === 1 ? 6 : 12,
        lengthAdjust: "spacingAndGlyphs",
        children: a,
      }),
    }),
  });
};
var L = se(ze()),
  LU = `
const TARGET_RATE = 16000;
class Resampler {
  constructor(srcRate) {
    if (srcRate < TARGET_RATE) throw new Error("Microphone sample rate must be at least 16 kHz.");
    this.ratio = srcRate / TARGET_RATE;
    this.coefficients = new Float64Array(srcRate === TARGET_RATE ? 1 : 63);
    this.history = new Float32Array(this.coefficients.length);
    this.position = 0;
    this.phase = 0;
    const half = (this.coefficients.length - 1) / 2;
    const cutoff = 7200 / srcRate;
    let sum = 0;
    for (let i = 0; i < this.coefficients.length; i++) {
      const n = i - half;
      const sinc = n === 0 ? 2 * cutoff : Math.sin(2 * Math.PI * cutoff * n) / (Math.PI * n);
      const win = half === 0 ? 1 : 0.54 - 0.46 * Math.cos((Math.PI * i) / half);
      this.coefficients[i] = sinc * win;
      sum += this.coefficients[i];
    }
    for (let i = 0; i < this.coefficients.length; i++) this.coefficients[i] /= sum;
  }
  push(samples) {
    const out = [];
    for (const s of samples) {
      this.history[this.position] = s;
      this.phase += 1;
      if (this.phase >= this.ratio) {
        this.phase -= this.ratio;
        let acc = 0;
        for (let i = 0; i < this.coefficients.length; i++) {
          const idx = (this.position - i + this.history.length) % this.history.length;
          acc += this.history[idx] * this.coefficients[i];
        }
        out.push(Math.max(-1, Math.min(1, acc)));
      }
      this.position = (this.position + 1) % this.history.length;
    }
    return Float32Array.from(out);
  }
  flush() {
    return this.coefficients.length === 1
      ? new Float32Array(0)
      : this.push(new Float32Array(this.history.length - 1));
  }
}
class T3PcmCaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.resampler = new Resampler(sampleRate);
    this.chunk = new Float32Array(8000);
    this.length = 0;
    this.recording = false;
    this.flushed = false;
    this.samples = 0;
    this.levelSamples = 0;
    this.levelEnergy = 0;
    this.level = 0;
    this.port.onmessage = ({ data }) => {
      if (data === "start") this.recording = true;
      if (data === "stop") {
        this.recording = false;
        if (!this.flushed) this.append(this.resampler.flush());
        this.flushed = true;
        if (this.length) this.publish();
        this.port.postMessage("stopped");
      }
    };
  }
  publish() {
    const out = this.chunk.slice(0, this.length);
    this.port.postMessage(out, [out.buffer]);
    this.length = 0;
  }
  append(arr) {
    for (const v of arr) {
      if (this.samples === 4800000) {
        this.recording = false;
        this.port.postMessage("limit");
        break;
      }
      this.chunk[this.length++] = v;
      this.samples++;
      if (this.length === this.chunk.length) this.publish();
    }
  }
  process(inputs) {
    if (!this.recording) return true;
    const chs = inputs[0];
    if (!chs || !chs[0]) return true;
    const mono = new Float32Array(chs[0].length);
    for (const ch of chs) {
      for (let i = 0; i < mono.length; i++) mono[i] += ch[i] / chs.length;
    }
    for (const v of mono) {
      this.levelEnergy += v * v;
      this.levelSamples++;
      if (this.levelSamples >= sampleRate / 20) {
        const rms = Math.min(1, Math.sqrt(this.levelEnergy / this.levelSamples) * 4);
        const tc = rms > this.level ? 0.075 : 0.2;
        const decay = Math.exp(-this.levelSamples / sampleRate / tc);
        this.level = rms + (this.level - rms) * decay;
        this.port.postMessage(this.level);
        this.levelEnergy = 0;
        this.levelSamples = 0;
      }
    }
    this.append(this.resampler.push(mono));
    return true;
  }
}
registerProcessor("t3-pcm-capture", T3PcmCaptureProcessor);
`,
  TU = ({ node: t, selected: e, deleteNode: n, extension: r }) => {
    let o = t.attrs,
      a = r.options?.vaultBridge,
      [i, s] = (0, Y.useState)(null),
      l = (0, Y.useRef)(null),
      u = (0, Y.useMemo)(() => {
        try {
          return o.skillJson ? JSON.parse(o.skillJson) : null;
        } catch {
          return null;
        }
      }, [o.skillJson]);
    (0, Y.useEffect)(() => {
      if (!i) return;
      let p = (m) => {
          l.current?.contains(m.target) || s(null);
        },
        h = (m) => {
          m.key === "Escape" && (m.stopPropagation(), s(null));
        };
      return (
        document.addEventListener("mousedown", p),
        document.addEventListener("keydown", h, !0),
        () => {
          (document.removeEventListener("mousedown", p),
            document.removeEventListener("keydown", h, !0));
        }
      );
    }, [i]);
    let c = (0, Y.useMemo)(() => {
        if (o.chipType !== "citation" || !o.citationJson) return null;
        try {
          return JSON.parse(o.citationJson);
        } catch {
          return null;
        }
      }, [o.chipType, o.citationJson]),
      d =
        o.chipType === "skill"
          ? (0, L.jsx)(er, { size: 11, strokeWidth: 1.75 })
          : c?.kind === "selection" || c?.kind === "assistant"
            ? (0, L.jsx)(mr, { size: 11, strokeWidth: 1.75 })
            : c?.kind === "thread"
              ? (0, L.jsx)(_s, { size: 11, strokeWidth: 1.75 })
              : c?.kind === "tag"
                ? (0, L.jsx)(ma, { size: 11, strokeWidth: 1.75 })
                : (0, L.jsx)(hr, { size: 11, strokeWidth: 1.75 }),
      f = () => {
        if (!a || !c) return;
        if (c.threadReference) {
          r.options.openThreadReference?.(
            c.threadReference.threadId,
            c.threadReference.environmentId,
          );
          return;
        }
        if (c.kind === "assistant") {
          new Sr.Notice(c.assistantQuote?.text || "Assistant quote", 1e4);
          return;
        }
        let p =
          c.tag ||
          (c.kind === "file" ? c.absolutePath : "") ||
          (c.subpath ? `${c.vaultPath}${c.subpath}` : c.vaultPath);
        p &&
          a.openInObsidian(p, { lineStart: c.lineStart, lineEnd: c.lineEnd });
      };
    return (0, L.jsxs)($E, {
      as: "span",
      className: "t3-inline-chip-wrap",
      contentEditable: !1,
      children: [
        (0, L.jsxs)("span", {
          "data-slot": "context-chip",
          className: `t3-inline-chip is-${o.chipType} ${o.isLive ? "is-live-selection" : ""} ${e ? "is-selected" : ""}`,
          "aria-label": c?.vaultPath || c?.tag || o.label,
          children: [
            (0, L.jsx)("span", {
              className: "t3-inline-chip-icon",
              children: d,
            }),
            (0, L.jsx)("button", {
              type: "button",
              "aria-haspopup": u ? "dialog" : void 0,
              "aria-label": u ? `Skill ${o.label}. Show details` : void 0,
              className: "t3-inline-chip-label is-clickable",
              onMouseDown: (p) => {
                p.preventDefault();
              },
              onClick: (p) => {
                if (c) (p.preventDefault(), p.stopPropagation(), f());
                else if (u) {
                  (p.preventDefault(), p.stopPropagation());
                  let h = p.currentTarget.getBoundingClientRect();
                  s(
                    i
                      ? null
                      : {
                          left: Math.max(
                            12,
                            Math.min(h.left, window.innerWidth - 350),
                          ),
                          top: h.top > 260 ? h.top - 230 : h.bottom + 8,
                        },
                  );
                }
              },
              children: o.label,
            }),
            (0, L.jsx)("button", {
              type: "button",
              className: "t3-inline-chip-remove",
              "aria-label": "Rimuovi",
              onMouseDown: (p) => {
                (p.preventDefault(), p.stopPropagation(), n());
              },
              children: (0, L.jsx)(Pt, { size: 10, strokeWidth: 2 }),
            }),
          ],
        }),
        u && i
          ? (0, bT.createPortal)(
              (0, L.jsxs)("div", {
                ref: l,
                role: "dialog",
                "aria-label": `Skill ${o.label}`,
                className: "t3-skill-detail",
                style: i,
                children: [
                  (0, L.jsx)("strong", { children: u.displayName || u.name }),
                  (0, L.jsx)("p", {
                    children: u.description || u.shortDescription,
                  }),
                  (0, L.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      (s(null), a?.showSkillInstructions(u));
                    },
                    children: "View instructions",
                  }),
                ],
              }),
              document.body,
            )
          : null,
      ],
    });
  },
  AU = ht.create({
    name: "contextChip",
    group: "inline",
    inline: !0,
    atom: !0,
    selectable: !0,
    draggable: !1,
    addOptions() {
      return { vaultBridge: null };
    },
    addAttributes() {
      return {
        chipType: { default: "citation" },
        id: { default: "" },
        label: { default: "" },
        isLive: { default: !1 },
        citationJson: { default: null },
        skillJson: { default: null },
      };
    },
    parseHTML() {
      return [{ tag: "span[data-t3-context-chip]" }];
    },
    renderHTML({ HTMLAttributes: t }) {
      return ["span", Oe(t, { "data-t3-context-chip": "true" }), t.label || ""];
    },
    renderText({ node: t }) {
      let e = t.attrs;
      return e.chipType === "skill" ? `/${e.label}` : `@${e.label}`;
    },
    addNodeView() {
      return WE(TU);
    },
  });
function MU(t) {
  let { selection: e } = t.state;
  if (!e.empty) return null;
  let { $from: n } = e;
  if (!n.parent.isTextblock) return null;
  let r = n.start(),
    o = n.parent.textBetween(
      0,
      n.parentOffset,
      `
`,
      "\uFFFC",
    ),
    a = o.match(/\[\[([^\]\n\uFFFC]*)$/);
  if (a) {
    let l = o.length - a[0].length;
    return {
      type: "citation",
      fromPos: r + l,
      toPos: n.pos,
      sigil: "[[",
      query: a[1],
    };
  }
  let i = o.match(/(?:^|[\s\uFFFC])@([^\s\n\uFFFC]*)$/);
  if (i) {
    let l = o.length - i[1].length - 1;
    return {
      type: "citation",
      fromPos: r + l,
      toPos: n.pos,
      sigil: "@",
      query: i[1],
    };
  }
  let s = o.match(/(?:^|[\s\uFFFC])[/$]([^\s\n\uFFFC]*)$/);
  if (s) {
    let l = o.length - s[1].length - 1;
    return {
      type: "skill",
      sigil: o[l],
      fromPos: r + l,
      toPos: n.pos,
      query: s[1],
    };
  }
  return null;
}
function i0(t) {
  let e = "",
    n = !1,
    r = !1,
    o = null,
    a = null,
    i = new Set(),
    s = new Set();
  return (
    t.state.doc.descendants((l, u) => {
      if (l.isText && l.text) e += l.text;
      else if (l.type.name === "contextChip") {
        n = !0;
        let c = l.attrs;
        c.id && i.add(c.id);
        try {
          c.citationJson && s.add(Qu(JSON.parse(c.citationJson)));
        } catch {}
        (c.id === "obs_live_selection" || c.isLive) &&
          ((r = !0), (o = u), (a = u + l.nodeSize));
      }
    }),
    {
      hasUserText: e.trim().length > 0,
      hasAnyChip: n,
      hasLiveChip: r,
      liveChipFrom: o,
      liveChipTo: a,
      chipIds: i,
      citationKeys: s,
    }
  );
}
function NU(t) {
  let e = [],
    n = [],
    r = new Set(),
    o = new Set(),
    a = [];
  return (
    t.state.doc.forEach((i) => {
      let s = "";
      (i.descendants((l) => {
        if (l.isText && l.text) s += l.text;
        else if (l.type.name === "hardBreak")
          s += `
`;
        else if (l.type.name === "contextChip") {
          let u = l.attrs;
          if (u.chipType === "citation" && u.citationJson)
            try {
              let c = JSON.parse(u.citationJson);
              if (
                (r.has(Qu(c)) || (r.add(Qu(c)), e.push(c)), c.threadReference)
              )
                s += lT(c.threadReference, c.label);
              else if (c.kind === "assistant" && c.assistantQuote)
                s += `[Assistant quote](${aT(c.assistantQuote)})`;
              else if (c.kind === "tag" && c.tag) s += c.tag;
              else if (c.kind === "selection") {
                let d = c.subpath || "",
                  f = c.lineStart
                    ? ` (${c.lineStart}${c.lineEnd && c.lineEnd !== c.lineStart ? `-${c.lineEnd}` : ""})`
                    : "";
                s += `[[${c.vaultPath.replace(/\.md$/i, "")}${d}]]${f}`;
              } else if (c.kind === "file") s += `@${c.vaultPath}`;
              else {
                let d = c.subpath || "";
                s += `[[${c.vaultPath.replace(/\.md$/i, "")}${d}]]`;
              }
            } catch {
              s += u.label;
            }
          else if (u.chipType === "skill" && u.skillJson)
            try {
              let c = JSON.parse(u.skillJson);
              (o.has(c.name) || (o.add(c.name), n.push(c)),
                (s += `/${c.name}`));
            } catch {
              s += `/${u.label}`;
            }
        }
      }),
        a.push(s));
    }),
    {
      text: a
        .join(
          `
`,
        )
        .replace(/\u00a0/g, " ")
        .trim(),
      citations: e,
      skills: n,
    }
  );
}
function RU(t) {
  let e = Math.floor(t / 60),
    n = t % 60;
  return `${e}:${String(n).padStart(2, "0")}`;
}
