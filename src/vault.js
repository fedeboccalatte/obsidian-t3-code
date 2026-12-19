var Et = require("obsidian"),
  Kf = class {
    constructor(e) {
      this.app = e;
      let n = this.app.workspace.getActiveFile();
      ((this.lastActiveFile = n), n && (this.lastMarkdownFile = n));
    }
    lastMarkdownFile = null;
    lastActiveFile = null;
    trackActiveFile(e) {
      (e && (this.lastActiveFile = e),
        e && e.extension === "md" && (this.lastMarkdownFile = e));
    }
    getLastActiveFile() {
      return (
        this.app.workspace.getActiveFile() ||
        this.lastActiveFile ||
        this.lastMarkdownFile
      );
    }
    getLastMarkdownFile() {
      let e = this.app.workspace.getActiveFile();
      return e && e.extension === "md"
        ? ((this.lastMarkdownFile = e), e)
        : this.lastMarkdownFile;
    }
    getVaultBasePath() {
      let e = this.app.vault.adapter;
      return e instanceof Et.FileSystemAdapter
        ? e.getBasePath()
        : e.getBasePath?.() || "";
    }
    getVaultName() {
      return this.app.vault.getName();
    }
    async showSkillInstructions(e) {
      try {
        let n = await Gr.promises.readFile(e.path, "utf8"),
          r = new Et.Modal(this.app),
          o = new Et.Component();
        (r.titleEl.setText(e.displayName || e.name),
          r.contentEl.addClass("t3-skill-instructions"),
          (r.onClose = () => o.unload()),
          o.load(),
          r.open(),
          await Et.MarkdownRenderer.render(this.app, n, r.contentEl, "", o));
      } catch (n) {
        new Et.Notice(
          `Impossibile leggere la skill: ${n instanceof Error ? n.message : String(n)}`,
        );
      }
    }
    toVaultRelativePath(e) {
      let n = this.getVaultBasePath();
      if (!n || !e) return null;
      if (!Ht.isAbsolute(e))
        return Kr(e) ? null : e.replace(/\\/g, "/").replace(/^\.\//, "");
      let r = Ht.resolve(n),
        o = Ht.resolve(e),
        a = Ht.relative(r, o).replace(/\\/g, "/");
      return !a.startsWith("../") && a !== ".." && !Ht.isAbsolute(a) ? a : null;
    }
    parseTarget(e) {
      let n = e.trim(),
        r = n.match(/^\[[^\]]*\]\(([^)]+)\)$/);
      if (
        (r && (n = r[1].trim()),
        /^#[a-zA-Z0-9_/-]+$/.test(n) && !n.startsWith("#^"))
      )
        return { kind: "tag", pathOrLink: n, tag: n };
      let o = n.match(/^\[\[([^\]|]+)(?:\|[^\]]+)?\]\]$/);
      if (o) {
        let c = o[1],
          d = c.indexOf("#");
        return d >= 0
          ? { kind: "wikilink", pathOrLink: c.slice(0, d), subpath: c.slice(d) }
          : { kind: "wikilink", pathOrLink: c };
      }
      let a = n,
        i,
        s,
        l,
        u = a.match(/#L(\d+)(?:-L?(\d+))?$/i);
      if (u)
        ((i = Number.parseInt(u[1], 10)),
          (s = u[2] ? Number.parseInt(u[2], 10) : i),
          (a = a.slice(0, u.index)));
      else {
        let c = a.match(/:(\d+)(?:-(\d+))?(?::\d+)?$/);
        if (c)
          ((i = Number.parseInt(c[1], 10)),
            (s = c[2] ? Number.parseInt(c[2], 10) : i),
            (a = a.slice(0, c.index)));
        else {
          let d = a.indexOf("#");
          d > 0 && ((l = a.slice(d)), (a = a.slice(0, d)));
        }
      }
      if (/^https?:\/\//i.test(a)) return { kind: "external", pathOrLink: n };
      try {
        ((a = Pc(a)), l && (l = decodeURIComponent(l)));
      } catch {}
      return {
        kind: "path",
        pathOrLink: a,
        subpath: l,
        lineStart: i,
        lineEnd: s,
      };
    }
    async openInObsidian(e, n = {}) {
      let r = this.parseTarget(e);
      if (r.kind === "external") {
        window.open(r.pathOrLink, "_blank");
        return;
      }
      if (r.kind === "tag" && r.tag) {
        let c = this.app.internalPlugins?.getPluginById?.("global-search");
        c?.instance?.openGlobalSearch
          ? c.instance.openGlobalSearch(`tag:${r.tag}`)
          : new Et.Notice(`Tag ${r.tag}`);
        return;
      }
      let o = n.lineStart ?? r.lineStart,
        a = n.lineEnd ?? r.lineEnd ?? o,
        i = r.subpath || "",
        s = this.toVaultRelativePath(r.pathOrLink);
      if (s) {
        let c = this.app.vault.getAbstractFileByPath(s);
        if (c instanceof Et.TFile) {
          let d = i ? `${c.path}${i}` : c.path;
          (await this.app.workspace.openLinkText(d, "", n.newLeaf ?? !1),
            await this.highlightNoteRange(c, i, o, a));
          return;
        }
      }
      let l = i ? `${r.pathOrLink}${i}` : r.pathOrLink,
        u = this.app.metadataCache.getFirstLinkpathDest(
          r.pathOrLink.replace(/\.md$/i, ""),
          this.getLastMarkdownFile()?.path || "",
        );
      if (u) {
        (await this.app.workspace.openLinkText(
          i ? `${u.path}${i}` : u.path,
          "",
          n.newLeaf ?? !1,
        ),
          await this.highlightNoteRange(u, i, o, a));
        return;
      }
      if (r.kind === "wikilink") {
        await this.app.workspace.openLinkText(l, "", n.newLeaf ?? !1);
        return;
      }
      if (Ht.isAbsolute(r.pathOrLink) && Gr.existsSync(r.pathOrLink))
        try {
          await require("electron").shell?.openPath?.(r.pathOrLink);
          return;
        } catch {}
      new Et.Notice(`File non trovato nel vault: ${e}`);
    }
    async highlightNoteRange(e, n, r, o) {
      if (e.extension !== "md") return;
      let a = this.app.workspace.getActiveViewOfType(Et.MarkdownView);
      if (a?.file?.path !== e.path) return;
      let i = this.app.metadataCache.getFileCache(e);
      if (!r && n.startsWith("#^")) {
        let p = i?.blocks?.[n.slice(2)];
        p && ((r = p.position.start.line + 1), (o = p.position.end.line + 1));
      } else if (!r && n) {
        let p = n.slice(1).trim().toLowerCase(),
          h = i?.headings ?? [],
          m = h.findIndex((b) => b.heading.trim().toLowerCase() === p);
        if (m >= 0) {
          let b = h[m],
            g = h.slice(m + 1).find((v) => v.level <= b.level);
          ((r = b.position.start.line + 1),
            (o = g?.position.start.line ?? Number.MAX_SAFE_INTEGER));
        }
      }
      if (!r) return;
      if (a.getMode() === "preview") {
        let p = a.leaf.getViewState();
        await a.leaf.setViewState({
          ...p,
          state: { ...p.state, mode: "source" },
        });
      }
      let s = a.leaf.view;
      if (!(s instanceof Et.MarkdownView) || s.file?.path !== e.path) return;
      let l = s.editor,
        u = Math.max(0, l.lineCount() - 1),
        c = { line: Math.max(0, Math.min(r - 1, u)), ch: 0 },
        d = Math.max(c.line, Math.min((o ?? r) - 1, u)),
        f = { line: d, ch: l.getLine(d)?.length ?? 0 };
      (l.focus(),
        l.setSelection(c, f),
        l.scrollIntoView({ from: c, to: f }, !0));
    }
    triggerHoverPreview(e, n, r, o) {
      let a = r.replace(/^\[\[/, "").replace(/\]\]$/, ""),
        i = this.parseTarget(a),
        s = i.kind === "path" ? this.toVaultRelativePath(i.pathOrLink) : null;
      this.app.workspace.trigger("hover-link", {
        event: e,
        source: "t3-code",
        hoverParent: o,
        targetEl: n,
        linktext: s ? s + (i.subpath || "") : a,
        sourcePath: this.getLastMarkdownFile()?.path || "",
      });
    }
    captureActiveNoteCitation() {
      let e = this.getLastActiveFile();
      if (!e) return null;
      let n = this.getVaultBasePath();
      return {
        id: `note_${e.path}`,
        kind: e.extension === "md" ? "note" : "file",
        label: e.basename,
        vaultPath: e.path,
        absolutePath: n ? Ht.join(n, e.path) : e.path,
      };
    }
    captureSelectionCitation() {
      let e = this.getLastActiveFile();
      if (e && e.extension !== "md") {
        let p = window.getSelection(),
          h = this.app.workspace
            .getLeavesOfType("pdf")
            .find((b) => b.view.file?.path === e.path),
          m = p?.toString() || "";
        return !m.trim() ||
          !p?.anchorNode ||
          !h?.view.containerEl.contains(p.anchorNode)
          ? null
          : {
              id: crypto.randomUUID(),
              kind: "selection",
              label: `${e.name} (Selection)`,
              vaultPath: e.path,
              absolutePath: Ht.join(this.getVaultBasePath(), e.path),
              excerpt: m.slice(0, 12e3),
            };
      }
      let n = this.app.workspace.getActiveViewOfType(Et.MarkdownView);
      if (!n) {
        let p = this.app.workspace.getLeavesOfType("markdown"),
          h = this.getLastMarkdownFile(),
          m = p.find(
            (b) =>
              b.view instanceof Et.MarkdownView &&
              b.view.file?.path === h?.path,
          );
        m?.view instanceof Et.MarkdownView
          ? (n = m.view)
          : p[0]?.view instanceof Et.MarkdownView && (n = p[0].view);
      }
      if (!n?.file) return null;
      let r = n.editor?.getSelection() || "",
        o,
        a,
        i,
        s,
        l;
      if (r.trim() && n.editor) {
        let p = n.editor.getCursor("from"),
          h = n.editor.getCursor("to");
        ((o = p.line + 1),
          (a = h.line + 1),
          (s = n.editor.posToOffset(p)),
          (l = n.editor.posToOffset(h)));
        let m = this.app.metadataCache.getFileCache(n.file);
        if (m?.headings)
          for (let b of m.headings)
            b.position.start.line <= p.line && (i = b.heading);
      } else if (n.getMode?.() === "preview") {
        let p = window.getSelection(),
          h = p?.toString() || "";
        h.trim() &&
          p?.anchorNode &&
          n.contentEl.contains(p.anchorNode) &&
          (r = h);
      }
      if (!r || !r.trim()) return null;
      let u = this.getVaultBasePath(),
        c = u ? Ht.join(u, n.file.path) : n.file.path,
        d = o !== void 0 ? (o === a ? `L${o}` : `L${o}-L${a}`) : "Selection",
        f = i
          ? `${n.file.basename} \u203A ${i} (${d})`
          : `${n.file.basename} (${d})`;
      return {
        id: `sel_${n.file.path}_${o ?? 0}_${a ?? 0}_${Date.now()}`,
        kind: "selection",
        label: f,
        vaultPath: n.file.path,
        absolutePath: c,
        subpath: i ? `#${i}` : void 0,
        lineStart: o,
        lineEnd: a,
        startOffset: s,
        endOffset: l,
        excerpt: r.slice(0, 12e3),
      };
    }
    captureLiveSelectionCitation() {
      let e = this.captureSelectionCitation();
      if (!e) return null;
      let n = `${e.vaultPath}:${e.lineStart ?? 0}-${e.lineEnd ?? 0}:${(e.excerpt || "").slice(0, 200)}:${(e.excerpt || "").length}`;
      return { citation: { ...e, id: "obs_live_selection" }, signature: n };
    }
    searchVaultCitations(e, n = 20) {
      let r = e.trim(),
        o = this.getVaultBasePath(),
        a = [];
      if (r.startsWith("#") && !r.includes("/")) {
        let c = this.app.metadataCache.getTags,
          d = c ? Object.keys(c.call(this.app.metadataCache)) : [],
          f = r.toLowerCase();
        for (let p of d)
          if (
            (!f || p.toLowerCase().includes(f)) &&
            (a.push({
              id: `tag_${p}`,
              kind: "tag",
              label: p,
              vaultPath: "",
              absolutePath: "",
              tag: p,
            }),
            a.length >= n)
          )
            return a;
      }
      let i = r.indexOf("#");
      if (i > 0) {
        let c = r.slice(0, i).trim().toLowerCase(),
          d = r
            .slice(i + 1)
            .trim()
            .toLowerCase(),
          f = this.app.vault.getMarkdownFiles();
        for (let p of f) {
          if (
            !p.basename.toLowerCase().includes(c) &&
            !p.path.toLowerCase().includes(c)
          )
            continue;
          let h = this.app.metadataCache.getFileCache(p),
            m = o ? Ht.join(o, p.path) : p.path;
          if (d.startsWith("^") && h?.blocks) {
            let b = d.slice(1);
            for (let [g, v] of Object.entries(h.blocks))
              if (
                (!b || g.toLowerCase().includes(b)) &&
                (a.push({
                  id: `blk_${p.path}_${g}`,
                  kind: "block",
                  label: `${p.basename}#^${g}`,
                  vaultPath: p.path,
                  absolutePath: m,
                  subpath: `#^${g}`,
                  lineStart: v.position.start.line + 1,
                  lineEnd: v.position.end.line + 1,
                }),
                a.length >= n)
              )
                return a;
          } else if (h?.headings) {
            for (let b of h.headings)
              if (
                (!d || b.heading.toLowerCase().includes(d)) &&
                (a.push({
                  id: `hd_${p.path}_${b.heading}_${b.position.start.line}`,
                  kind: "heading",
                  label: `${p.basename}#${b.heading}`,
                  vaultPath: p.path,
                  absolutePath: m,
                  subpath: `#${b.heading}`,
                  lineStart: b.position.start.line + 1,
                }),
                a.length >= n)
              )
                return a;
          }
        }
        if (a.length > 0) return a;
      }
      let s = r.toLowerCase(),
        l = this.getLastMarkdownFile(),
        u = this.app.vault
          .getFiles()
          .slice()
          .sort((c, d) =>
            l && c.path === l.path
              ? -1
              : l && d.path === l.path
                ? 1
                : c.extension === "md" && d.extension !== "md"
                  ? -1
                  : c.extension !== "md" && d.extension === "md"
                    ? 1
                    : d.stat.mtime - c.stat.mtime,
          );
      for (let c of u)
        if (
          (!s ||
            c.basename.toLowerCase().includes(s) ||
            c.path.toLowerCase().includes(s)) &&
          (a.push({
            id: `file_${c.path}`,
            kind: c.extension === "md" ? "note" : "file",
            label: c.extension === "md" ? c.basename : c.name,
            vaultPath: c.path,
            absolutePath: o ? Ht.join(o, c.path) : c.path,
          }),
          a.length >= n)
        )
          break;
      return a;
    }
    discoverVaultSkills() {
      let e = this.getVaultBasePath();
      if (!e) return [];
      let n = [
          Ht.join(e, ".agents", "skills"),
          Ht.join(e, ".gemini", "skills"),
          Ht.join(e, ".claude", "skills"),
        ],
        r = new Set(),
        o = [];
      for (let a of n) {
        if (!Gr.existsSync(a)) continue;
        let i;
        try {
          i = Gr.readdirSync(a, { withFileTypes: !0 });
        } catch {
          continue;
        }
        for (let s of i) {
          if (!s.isDirectory() && !s.isSymbolicLink()) continue;
          let l = Ht.join(a, s.name, "SKILL.md");
          if (Gr.existsSync(l))
            try {
              let c = Gr.readFileSync(l, "utf8").match(
                  /^---\r?\n([\s\S]*?)\r?\n---/,
                ),
                d = s.name,
                f = "";
              if (c) {
                let p = c[1].match(/^name:\s*(.+)$/m),
                  h = c[1].match(/^description:\s*(.+)$/m);
                (p && (d = p[1].trim().replace(/^["']|["']$/g, "")),
                  h && (f = h[1].trim().replace(/^["']|["']$/g, "")));
              }
              if (r.has(d)) continue;
              (r.add(d),
                o.push({
                  name: d,
                  displayName: d,
                  description: f,
                  shortDescription: f.slice(0, 120),
                  path: l,
                  scope: "vault",
                  enabled: !0,
                  source: "obsidian-vault",
                }));
            } catch {}
        }
      }
      return o;
    }
    buildComposerContext(e, n) {
      let r = [],
        o = new Set(),
        a = (i, s) => {
          let l = `${i}_${s}_${Math.random().toString(36).slice(2, 8)}`.replace(
            /[^a-z0-9_-]/gi,
            "_",
          );
          return (o.add(l), l);
        };
      if (
        (e.forEach((i, s) => {
          if (!(i.kind === "assistant" || i.kind === "thread"))
            if (i.kind === "selection" && i.excerpt) {
              let l = i.lineStart ?? 1,
                u = Math.max(l, i.lineEnd ?? l);
              r.push({
                version: 1,
                contextId: a("obs_sel", s),
                kind: "review-comment",
                label: i.label.slice(0, 190),
                sectionId: `obsidian-${l}-${u}`,
                sectionTitle: i.subpath
                  ? `${i.vaultPath}${i.subpath}`
                  : i.vaultPath,
                filePath: i.absolutePath || i.vaultPath,
                startIndex: l,
                endIndex: u,
                rangeLabel: l === u ? `L${l}` : `L${l}-L${u}`,
                text: [i.comment, i.excerpt]
                  .filter(Boolean)
                  .join(
                    `

`,
                  )
                  .slice(0, 15e3),
                diff: "",
                fenceLanguage: "markdown",
              });
            } else
              i.kind === "tag" && i.tag
                ? r.push({
                    version: 1,
                    contextId: a("obs_tag", s),
                    kind: "obsidian-tag",
                    label: i.tag,
                    payload: { tag: i.tag, vault: this.getVaultName() },
                  })
                : (r.push({
                    version: 1,
                    contextId: a("obs_ref", s),
                    kind: "mention",
                    label: i.label.slice(0, 190),
                    path: i.absolutePath || i.vaultPath,
                  }),
                  (i.subpath || i.lineStart) &&
                    r.push({
                      version: 1,
                      contextId: a("obs_meta", s),
                      kind: "obsidian-citation",
                      label: i.label.slice(0, 190),
                      payload: {
                        vaultPath: i.vaultPath,
                        subpath: i.subpath ?? null,
                        lineStart: i.lineStart ?? null,
                        lineEnd: i.lineEnd ?? null,
                      },
                    }));
        }),
        n.forEach((i, s) => {
          r.push({
            version: 1,
            contextId: a("obs_skill", s),
            kind: "skill",
            label: (i.displayName || i.name).slice(0, 190),
            name: i.name,
          });
        }),
        r.length !== 0)
      )
        return { version: 1, records: r };
    }
    formatCitationsPromptPrefix(e) {
      if (e.length === 0) return "";
      let n = e.map((a) => {
          let i = a.comment
            ? `
Commento: ${a.comment}`
            : "";
          if (a.kind === "selection" && a.excerpt) {
            let l = a.lineStart
                ? `:${a.lineStart}${a.lineEnd && a.lineEnd !== a.lineStart ? `-${a.lineEnd}` : ""}`
                : "",
              u = a.subpath ? ` (${a.subpath})` : "";
            return `> Citazione da \`${a.vaultPath}${l}\`${u}:
\`\`\`markdown
${a.excerpt}
\`\`\`${i}`;
          }
          if (a.kind === "tag") return `- Tag Obsidian: \`${a.tag}\``;
          let s = a.subpath || "";
          return `- Nota Obsidian: [[${a.vaultPath.replace(/\.md$/i, "")}${s}]] (\`${a.vaultPath}\`)${i}`;
        }),
        r = e.flatMap((a) => {
          if (
            a.kind !== "selection" &&
            a.kind !== "heading" &&
            a.kind !== "block"
          )
            return [];
          let i = a.lineStart
            ? `:${a.lineStart}-${a.lineEnd ?? a.lineStart}`
            : "";
          return [
            `[Fonte](${"./" + a.vaultPath.split("/").map(encodeURIComponent).join("/") + (a.kind === "heading" || a.kind === "block" ? encodeURI(a.subpath || "") : i).replace(/\(/g, "%28").replace(/\)/g, "%29")})`,
          ];
        }),
        o = r.length
          ? `Quando richiami le fonti nella risposta, riusa questi link Markdown per aprire la sezione esatta: ${r.join(", ")}.

`
          : "";
      return `${n.join(`
`)}

${o}`;
    }
  };
var Or = se(vt()),
  pa = se(ze());
function Ew({ bodyRef: t, revision: e, onClose: n }) {
  let r = (0, Or.useRef)(null),
    [o, a] = (0, Or.useState)(""),
    [i, s] = (0, Or.useState)(0),
    [l, u] = (0, Or.useState)([]);
  ((0, Or.useEffect)(() => {
    r.current?.focus();
  }, []),
    (0, Or.useLayoutEffect)(() => {
      let f = t.current,
        p = [],
        h = o.trim();
      if (f && h) {
        let m = new RegExp(h.replace(/[.*+?^$${}()|[\]\\]/g, "\\$&"), "giu");
        for (let b of f.querySelectorAll(".t3-timeline .t3-chat-markdown")) {
          let g = document.createTreeWalker(b, NodeFilter.SHOW_TEXT),
            v = [],
            x = "";
          for (; g.nextNode();) {
            let I = g.currentNode;
            I.parentElement?.closest("button") ||
              (v.push({ node: I, start: x.length, end: x.length + I.length }),
              (x += I.data));
          }
          let S = 0;
          for (let I of x.matchAll(m)) {
            let M = I.index + I[0].length;
            for (; v[S] && v[S].end <= I.index;) S++;
            let A = v[S],
              R = S;
            for (; v[R] && v[R].end < M;) R++;
            if (!A || !v[R]) continue;
            let z = document.createRange();
            (z.setStart(A.node, I.index - A.start),
              z.setEnd(v[R].node, M - v[R].start),
              p.push(z),
              (S = R));
          }
        }
      }
      u(p);
    }, [t, o, e]));
  let c = l.length ? i % l.length : 0;
  (0, Or.useEffect)(() => {
    typeof Highlight < "u" &&
      CSS.highlights &&
      (CSS.highlights.set("t3-find", new Highlight(...l)),
      CSS.highlights.set(
        "t3-find-current",
        new Highlight(...l.slice(c, c + 1)),
      ));
    let f = t.current?.querySelector(".t3-timeline"),
      p = l[c];
    if (p && f) {
      let h = p.getBoundingClientRect(),
        m = f.getBoundingClientRect();
      (h.top < m.top || h.bottom > m.bottom) &&
        (f.scrollTop += (h.top + h.bottom - m.top - m.bottom) / 2);
    }
    return () => {
      (CSS.highlights?.delete("t3-find"),
        CSS.highlights?.delete("t3-find-current"));
    };
  }, [c, t, l]);
  function d(f) {
    l.length && s((c + f + l.length) % l.length);
  }
  return (0, pa.jsxs)("div", {
    className: "t3-chat-search",
    role: "search",
    onKeyDown: (f) => {
      (f.key === "Escape" && (f.preventDefault(), f.stopPropagation(), n()),
        f.key === "Enter" && (f.preventDefault(), d(f.shiftKey ? -1 : 1)));
    },
    children: [
      (0, pa.jsx)("input", {
        ref: r,
        "aria-label": "Cerca nella chat",
        placeholder: "Cerca nella chat",
        value: o,
        onChange: (f) => {
          (a(f.target.value), s(0));
        },
      }),
      (0, pa.jsx)("span", {
        "aria-live": "polite",
        children: o.trim()
          ? l.length
            ? `${c + 1}/${l.length}`
            : "0 risultati"
          : "",
      }),
      (0, pa.jsx)("button", {
        type: "button",
        "aria-label": "Risultato precedente",
        disabled: !l.length,
        onClick: () => d(-1),
        children: "\u2191",
      }),
      (0, pa.jsx)("button", {
        type: "button",
        "aria-label": "Risultato successivo",
        disabled: !l.length,
        onClick: () => d(1),
        children: "\u2193",
      }),
      (0, pa.jsx)("button", {
        type: "button",
        "aria-label": "Chiudi ricerca",
        onClick: n,
        children: "\xD7",
      }),
    ],
  });
}
var j = se(vt());
var Jf = se(vt());
var Lw = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  Xf = (...t) =>
    t
      .filter((e, n, r) => !!e && e.trim() !== "" && r.indexOf(e) === n)
      .join(" ")
      .trim();
var Dc = se(vt());
var Tw = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
var Aw = (0, Dc.forwardRef)(
  (
    {
      color: t = "currentColor",
      size: e = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: r,
      className: o = "",
      children: a,
      iconNode: i,
      ...s
    },
    l,
  ) =>
    (0, Dc.createElement)(
      "svg",
      {
        ref: l,
        ...Tw,
        width: e,
        height: e,
        stroke: t,
        strokeWidth: r ? (Number(n) * 24) / Number(e) : n,
        className: Xf("lucide", o),
        ...s,
      },
      [
        ...i.map(([u, c]) => (0, Dc.createElement)(u, c)),
        ...(Array.isArray(a) ? a : [a]),
      ],
    ),
);
var D = (t, e) => {
  let n = (0, Jf.forwardRef)(({ className: r, ...o }, a) =>
    (0, Jf.createElement)(Aw, {
      ref: a,
      iconNode: e,
      className: Xf(`lucide-${Lw(t)}`, r),
      ...o,
    }),
  );
  return ((n.displayName = `${t}`), n);
};
var _c = D("AlarmClockOff", [
  ["path", { d: "M6.87 6.87a8 8 0 1 0 11.26 11.26", key: "3on8tj" }],
  ["path", { d: "M19.9 14.25a8 8 0 0 0-9.15-9.15", key: "15ghsc" }],
  ["path", { d: "m22 6-3-3", key: "1opdir" }],
  ["path", { d: "M6.26 18.67 4 21", key: "yzmioq" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  ["path", { d: "M4 4 2 6", key: "1ycko6" }],
]);
var Bc = D("AlarmClock", [
  ["circle", { cx: "12", cy: "13", r: "8", key: "3y4lt7" }],
  ["path", { d: "M12 9v4l2 2", key: "1c63tq" }],
  ["path", { d: "M5 3 2 6", key: "18tl5t" }],
  ["path", { d: "m22 6-3-3", key: "1opdir" }],
  ["path", { d: "M6.38 18.7 4 21", key: "17xu3x" }],
  ["path", { d: "M17.64 18.67 20 21", key: "kv2oe2" }],
]);
var Fc = D("Archive", [
  [
    "rect",
    { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" },
  ],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
  ["path", { d: "M10 12h4", key: "a56b0p" }],
]);
var zc = D("ArrowDown", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }],
]);
var ui = D("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }],
]);
var Uc = D("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
]);
var Hc = D("Blocks", [
  [
    "rect",
    { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" },
  ],
  [
    "path",
    {
      d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3",
      key: "1fpvtg",
    },
  ],
]);
var Ds = D("Brain", [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja",
    },
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r",
    },
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }],
]);
var kt = D("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
var wn = D("ChevronDown", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]);
var $c = D("ChevronLeft", [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]);
var Cn = D("ChevronRight", [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]);
var Qt = D("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
]);
var wo = D("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
var qc = D("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }],
]);
var di = D("Copy", [
  [
    "rect",
    {
      width: "14",
      height: "14",
      x: "8",
      y: "8",
      rx: "2",
      ry: "2",
      key: "17jyea",
    },
  ],
  [
    "path",
    {
      d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
      key: "zix9uf",
    },
  ],
]);
var Pr = D("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }],
]);
var Xr = D("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  [
    "path",
    {
      d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      key: "a6xqqp",
    },
  ],
]);
var fi = D("FileCode2", [
  [
    "path",
    { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4", key: "1pf5j1" },
  ],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "m5 12-3 3 3 3", key: "oke12k" }],
  ["path", { d: "m9 18 3-3-3-3", key: "112psh" }],
]);
var pi = D("FileDiff", [
  [
    "path",
    {
      d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
      key: "1rqfz7",
    },
  ],
  ["path", { d: "M9 10h6", key: "9gxzsh" }],
  ["path", { d: "M12 13V7", key: "h0r20n" }],
  ["path", { d: "M9 17h6", key: "r8uit2" }],
]);
var ha = D("FileImage", [
  [
    "path",
    {
      d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
      key: "1rqfz7",
    },
  ],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["circle", { cx: "10", cy: "12", r: "2", key: "737tya" }],
  [
    "path",
    { d: "m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22", key: "wt3hpn" },
  ],
]);
var Wc = D("FileSpreadsheet", [
  [
    "path",
    {
      d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
      key: "1rqfz7",
    },
  ],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M8 13h2", key: "yr2amv" }],
  ["path", { d: "M14 13h2", key: "un5t4a" }],
  ["path", { d: "M8 17h2", key: "2yhykz" }],
  ["path", { d: "M14 17h2", key: "10kma7" }],
]);
var hr = D("FileText", [
  [
    "path",
    {
      d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
      key: "1rqfz7",
    },
  ],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }],
]);
var Vc = D("File", [
  [
    "path",
    {
      d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
      key: "1rqfz7",
    },
  ],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
]);
var jc = D("FolderPlus", [
  ["path", { d: "M12 10v6", key: "1bos4e" }],
  ["path", { d: "M9 13h6", key: "1uhe8q" }],
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360",
    },
  ],
]);
var Kc = D("Folder", [
  [
    "path",
    {
      d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
      key: "1kt360",
    },
  ],
]);
var Gc = D("GitBranch", [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }],
]);
var Xc = D("GitFork", [
  ["circle", { cx: "12", cy: "18", r: "3", key: "1mpf1b" }],
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["path", { d: "M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9", key: "1uq4wg" }],
  ["path", { d: "M12 12v3", key: "158kv8" }],
]);
var Jc = D("Globe", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  [
    "path",
    { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" },
  ],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
]);
var ma = D("Hash", [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }],
]);
var Qc = D("ListFilter", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M7 12h10", key: "b7w52i" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }],
]);
var ga = D("ListTodo", [
  ["rect", { x: "3", y: "5", width: "6", height: "6", rx: "1", key: "1defrl" }],
  ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
  ["path", { d: "M13 6h8", key: "15sg57" }],
  ["path", { d: "M13 12h8", key: "h98zly" }],
  ["path", { d: "M13 18h8", key: "oe0vm4" }],
]);
var $n = D("LoaderCircle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }],
]);
var Yc = D("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }],
]);
var _s = D("MessageSquare", [
  [
    "path",
    {
      d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
      key: "1lielz",
    },
  ],
]);
var Zc = D("Mic", [
  [
    "path",
    {
      d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z",
      key: "131961",
    },
  ],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }],
]);
var eu = D("Minimize2", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }],
]);
var ya = D("PanelLeftClose", [
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
  ],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "m16 15-3-3 3-3", key: "14y99z" }],
]);
var ba = D("PanelLeft", [
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
  ],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
]);
var Bs = D("Paperclip", [
  [
    "path",
    {
      d: "m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48",
      key: "1u3ebp",
    },
  ],
]);
var hi = D("Pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu",
    },
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }],
]);
var tu = D("PinOff", [
  ["path", { d: "M12 17v5", key: "bb1du9" }],
  ["path", { d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89", key: "znwnzq" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    {
      d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",
      key: "c9qhm2",
    },
  ],
]);
var mi = D("Pin", [
  ["path", { d: "M12 17v5", key: "bb1du9" }],
  [
    "path",
    {
      d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      key: "1nkz8b",
    },
  ],
]);
var Fs = D("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }],
]);
var mr = D("Quote", [
  [
    "path",
    {
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0",
    },
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd",
    },
  ],
]);
var In = D("RefreshCw", [
  [
    "path",
    { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" },
  ],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  [
    "path",
    { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" },
  ],
  ["path", { d: "M8 16H3v5", key: "1cv678" }],
]);
var Dr = D("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
]);
var nu = D("Settings", [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f",
    },
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
]);
var ru = D("ShieldAlert", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
]);
var zs = D("Shield", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
]);
var er = D("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
var Yt = D("SquarePen", [
  [
    "path",
    {
      d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
      key: "1m0v6g",
    },
  ],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2",
    },
  ],
]);
var Us = D("Square", [
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
  ],
]);
var Hs = D("Star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s",
    },
  ],
]);
var ou = D("Terminal", [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }],
]);
var au = D("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }],
]);
var iu = D("Undo2", [
  ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
  [
    "path",
    {
      d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
      key: "f3b9sd",
    },
  ],
]);
var va = D("UserRound", [
  ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
  ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }],
]);
var su = D("WrapText", [
  ["line", { x1: "3", x2: "21", y1: "6", y2: "6", key: "4m8b97" }],
  ["path", { d: "M3 12h15a3 3 0 1 1 0 6h-4", key: "1cl7v7" }],
  ["polyline", { points: "16 16 14 18 16 20", key: "1jznyi" }],
  ["line", { x1: "3", x2: "10", y1: "18", y2: "18", key: "1h33wv" }],
]);
var lu = D("Wrench", [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
      key: "cbrjhi",
    },
  ],
]);
var Pt = D("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
]);
var $s = D("ZoomIn", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }],
]);
var Ge = require("obsidian");
var Qf = require("node:path");
function Mw(t, e) {
  let n = Kr(t),
    {
      dirname: r,
      isAbsolute: o,
      join: a,
      relative: i,
    } = n ? Qf.win32 : Qf.posix,
    s = n ? e.split(/[/\\]/) : e.split("/");
  if (
    !o(t) ||
    s.length < 2 ||
    s.some((d) => !d || d === "." || d === ".." || (n && d.includes(":")))
  )
    return null;
  let l = t;
  for (let d of s.slice(1)) l = r(l);
  let u = i(r(l), t),
    c = a(...s);
  return (n ? u.toLowerCase() === c.toLowerCase() : u === c) ? l : null;
}
var gT = require("node:fs"),
  yT = require("node:path");
var Nw = se(vt()),
  Rw = require("obsidian"),
  Ow = se(ze());
function Yf({ icon: t, className: e = "" }) {
  let n = (0, Nw.useCallback)(
    (r) => {
      r && (0, Rw.setIcon)(r, t);
    },
    [t],
  );
  return (0, Ow.jsx)("span", {
    ref: n,
    className: `t3-file-symbol ${e}`,
    "aria-hidden": "true",
  });
}
function xa(t) {
  let e = t.split(/[/\\]/).pop() || t,
    n = e.split(".").pop()?.toLowerCase() || "";
  return n === "pdf"
    ? { name: e, kind: "pdf", icon: "file-type" }
    : /^(png|jpe?g|webp|gif|svg|avif)$/.test(n)
      ? { name: e, kind: "image", icon: "file-image" }
      : /^(c|cpp|h|js|ts|tsx|py|java|rs|go|css|html|sql|sh|json|ya?ml)$/.test(n)
        ? { name: e, kind: "code", icon: "file-code" }
        : { name: e, kind: "note", icon: "file-text" };
}
var Y = se(vt());
