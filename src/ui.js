var nd = {
    "approval-required": "Supervised",
    "auto-accept-edits": "Auto-accept edits",
    auto: "Auto",
    "full-access": "Full access",
  },
  zh = 24,
  vT = (0, Y.forwardRef)(function (
    {
      draftKey: e,
      threads: n,
      projects: r,
      currentThreadId: o,
      environmentId: a,
      onOpenThreadReference: i,
      rpc: s,
      vaultBridge: l,
      providers: u,
      vaultSkills: c,
      serverSettings: d,
      favoriteModels: f,
      projectCwd: p,
      modelSelection: h,
      runtimeMode: m,
      interactionMode: b,
      isRunning: g,
      connected: v,
      activeNoteName: x,
      liveSelection: S,
      emptyHeroMode: I = !1,
      onToggleFavoriteModel: M,
      onCiteContext: A,
      onCiteActiveNote: R,
      onCiteSelection: z,
      onModelChange: P,
      onRuntimeModeChange: Q,
      onInteractionModeChange: ne,
      onSend: Ee,
      onStop: G,
    },
    fe,
  ) {
    let O = (0, Y.useRef)(i);
    O.current = i;
    let te = (0, Y.useRef)(null),
      K = (0, Y.useRef)(e),
      oe = (0, Y.useRef)(new Map()),
      be = (0, Y.useRef)(null),
      ve = (0, Y.useRef)(null),
      [Z, _e] = (0, Y.useState)(null),
      [Be, Xe] = (0, Y.useState)(0),
      [nn, Rn] = (0, Y.useState)([]),
      $e = (0, Y.useRef)(null),
      [On, rt] = (0, Y.useState)(!1),
      [yn, zr] = (0, Y.useState)(!0),
      [bn, He] = (0, Y.useState)(!1),
      Ne = (0, Y.useRef)(!1),
      [Se, Mt] = (0, Y.useState)(!1),
      _ = (0, Y.useRef)(0),
      [ut, V] = (0, Y.useState)([]),
      ee = (0, Y.useRef)([]);
    ee.current = ut;
    let Je = (0, Y.useRef)(new Set()),
      [mt, Nt] = (0, Y.useState)(null),
      [Re, $] = (0, Y.useState)(null),
      ae = (0, Y.useRef)(null),
      [he, ce] = (0, Y.useState)(!1),
      [Fe, Wt] = (0, Y.useState)(!1),
      [oo, ji] = (0, Y.useState)(""),
      [Vn, Fa] = (0, Y.useState)(h.instanceId || "favorites"),
      [Al, sd] = (0, Y.useState)(() => new Set()),
      [ao, Ki] = (0, Y.useState)(!1),
      [Gi, Ml] = (0, Y.useState)(!1),
      [jn, io] = (0, Y.useState)("idle"),
      [tm, Xi] = (0, Y.useState)(0),
      [nm, Pn] = (0, Y.useState)(() => Array(zh).fill(0.08)),
      ot = (0, Y.useRef)(null),
      so = (0, Y.useRef)(!1),
      za = (0, Y.useRef)([]),
      Uo = (0, Y.useRef)(null),
      Ua = (0, Y.useRef)(0),
      lo = (0, Y.useRef)(() => {}),
      Rt = (0, Y.useRef)(() => {}),
      Ct = () => {
        (ce(!1), Wt(!1), Ki(!1), Ml(!1));
      };
    ((0, Y.useEffect)(() => {
      if (!he && !Fe && !ao && !Gi) return;
      let y = (w) => {
          te.current?.contains(w.target) || Ct();
        },
        k = (w) => {
          w.key === "Escape" && Ct();
        };
      return (
        window.addEventListener("mousedown", y),
        window.addEventListener("keydown", k),
        () => {
          (window.removeEventListener("mousedown", y),
            window.removeEventListener("keydown", k));
        }
      );
    }, [he, Fe, ao, Gi]),
      (0, Y.useEffect)(
        () => () => {
          _.current += 1;
          for (let y of ee.current)
            y.previewUrl && URL.revokeObjectURL(y.previewUrl);
          for (let y of oe.current.values())
            for (let k of y.attachments)
              k.previewUrl && URL.revokeObjectURL(k.previewUrl);
          ot.current &&
            ((ot.current.cancelled = !0),
            ot.current.timer !== null && window.clearInterval(ot.current.timer),
            ot.current.stream?.getTracks().forEach((y) => y.stop()),
            ot.current.ctx?.close().catch(() => {}),
            (ot.current = null));
        },
        [],
      ));
    let Ji = (0, Y.useMemo)(
        () =>
          u.filter((y) => y.enabled !== !1 && y.availability !== "unavailable"),
        [u],
      ),
      or = (0, Y.useMemo)(() => {
        let y = u.filter(
          (k) => k.enabled !== !1 || k.instanceId === h.instanceId,
        );
        return y.length > 0 ? y : u;
      }, [u, h.instanceId]),
      Qe = (0, Y.useMemo)(() => {
        let y =
            Ji.find((N) => N.instanceId === h.instanceId) ||
            u.find((N) => N.instanceId === h.instanceId) ||
            Ji[0] ||
            u[0] ||
            null,
          k = Rr(p || ""),
          w = y?.workspaceSnapshots?.find((N) => Rr(N.cwd) === k);
        return y && w
          ? { ...y, skills: w.skills, slashCommands: w.slashCommands }
          : y;
      }, [Ji, u, h.instanceId, p]),
      Ye = (0, Y.useMemo)(
        () =>
          (Qe &&
            (Qe.models.find((y) => y.slug === h.model) ||
              Qe.models.find((y) => y.isDefault) ||
              Qe.models[0])) ||
          null,
        [Qe, h.model],
      ),
      Ha = (0, Y.useMemo)(() => {
        let y = new Map(),
          k = Qe ? [Qe] : [];
        y.set("model", {
          name: "model",
          description: "Switch response model for this thread",
          path: "",
          enabled: !0,
          isCommand: !0,
        });
        for (let w of k) {
          for (let N of w.skills || [])
            y.has(N.name) || y.set(N.name, { ...N, source: "t3" });
          for (let N of w.slashCommands || [])
            y.has(N.name) ||
              y.set(N.name, {
                name: N.name,
                displayName: N.name,
                description: N.description,
                path: "",
                enabled: !0,
                source: "t3",
                isCommand: !0,
              });
        }
        y.set("usage-limits", {
          name: "usage-limits",
          description: "Show this provider's usage limits",
          path: "",
          enabled: !0,
          isCommand: !0,
        });
        for (let w of c) y.has(w.name) || y.set(w.name, w);
        return Array.from(y.values());
      }, [c, Ji, Qe]);
    (0, Y.useEffect)(() => {
      if (!Z || Z.type !== "citation" || !v || !p) {
        Rn([]);
        return;
      }
      let y = !1,
        k = window.setTimeout(() => {
          s.searchProjectEntries(p, Z.query, 50)
            .then((w) => {
              y || Rn((w.entries || []).slice(0, 25));
            })
            .catch(() => {
              y || Rn([]);
            });
        }, 80);
      return () => {
        ((y = !0), window.clearTimeout(k));
      };
    }, [Z, v, p, s]);
    let rn = (0, Y.useCallback)(
        async (y) => {
          if (y.length === 0 || Ne.current) return;
          let k = K.current,
            w = (J) => {
              if (K.current === k) V(J);
              else {
                let X = oe.current.get(k);
                X && (X.attachments = J(X.attachments));
              }
            },
            F = [
              ...(K.current === k
                ? ee.current
                : (oe.current.get(k)?.attachments ?? [])),
            ];
          for (let J of y) {
            let X = zf(
              { name: J.name, mimeType: J.type, sizeBytes: J.size },
              F,
            );
            if (!X.ok) {
              new Sr.Notice(`Impossibile allegare "${J.name}": ${X.error}`);
              continue;
            }
            let ie = crypto.randomUUID(),
              { type: xe, mimeType: Le } = X,
              Ve =
                xe === "image" && Ac({ type: xe, mimeType: Le, name: J.name })
                  ? URL.createObjectURL(J)
                  : void 0,
              fo = {
                id: ie,
                type: xe,
                name: J.name,
                mimeType: Le,
                sizeBytes: J.size,
                previewUrl: Ve,
                file: J,
                status: "uploading",
              };
            (F.push(fo), w((Ur) => [...Ur, fo]));
            try {
              let Ur = await s.uploadAttachment(J);
              if (Je.current.has(ie)) {
                (Je.current.delete(ie),
                  s.deleteAttachment(Ur.id).catch(() => {}));
                continue;
              }
              w((pd) =>
                pd.map((_l) =>
                  _l.id === ie
                    ? {
                        ..._l,
                        type: Ur.type,
                        mimeType: Ur.mimeType,
                        status: "ready",
                        error: void 0,
                        serverAttachmentId: Ur.id,
                      }
                    : _l,
                ),
              );
            } catch (Ur) {
              if (Je.current.has(ie)) {
                Je.current.delete(ie);
                continue;
              }
              let pd = Ur instanceof Error ? Ur.message : String(Ur);
              (w((_l) =>
                _l.map((im) =>
                  im.id === ie ? { ...im, status: "error", error: pd } : im,
                ),
              ),
                new Sr.Notice(`Errore upload allegato "${J.name}": ${pd}`));
            }
          }
        },
        [s],
      ),
      dt = (0, Y.useCallback)(
        async (y) => {
          let k = K.current,
            N = (
              K.current === k
                ? ee.current
                : (oe.current.get(k)?.attachments ?? [])
            ).find((J) => J.id === y);
          if (!N?.file) return;
          let F = (J) => {
            if (K.current === k) V(J);
            else {
              let X = oe.current.get(k);
              X && (X.attachments = J(X.attachments));
            }
          };
          F((J) =>
            J.map((X) =>
              X.id === y ? { ...X, status: "uploading", error: void 0 } : X,
            ),
          );
          try {
            let J = await s.uploadAttachment(N.file);
            if (Je.current.has(y)) {
              (Je.current.delete(y), s.deleteAttachment(J.id).catch(() => {}));
              return;
            }
            F((X) =>
              X.map((ie) =>
                ie.id === y
                  ? {
                      ...ie,
                      type: J.type,
                      mimeType: J.mimeType,
                      status: "ready",
                      error: void 0,
                      serverAttachmentId: J.id,
                    }
                  : ie,
              ),
            );
          } catch (J) {
            if (Je.current.has(y)) {
              Je.current.delete(y);
              return;
            }
            let X = J instanceof Error ? J.message : String(J);
            (F((ie) =>
              ie.map((xe) =>
                xe.id === y ? { ...xe, status: "error", error: X } : xe,
              ),
            ),
              new Sr.Notice(`Errore upload allegato "${N.name}": ${X}`));
          }
        },
        [s],
      ),
      ft = (0, Y.useCallback)(
        (y) => {
          let k = ee.current.find((w) => w.id === y);
          (k?.status === "uploading"
            ? Je.current.add(y)
            : k?.status === "ready" &&
              k.serverAttachmentId &&
              s.deleteAttachment(k.serverAttachmentId).catch(() => {}),
            k?.previewUrl && URL.revokeObjectURL(k.previewUrl),
            $((w) => (w?.id === y ? null : w)),
            V((w) => w.filter((N) => N.id !== y)));
        },
        [s],
      ),
      Dn = (0, Y.useMemo)(
        () => [
          oT.configure({
            heading: !1,
            blockquote: !1,
            bulletList: !1,
            orderedList: !1,
            listItem: !1,
            codeBlock: !1,
            horizontalRule: !1,
            bold: !1,
            italic: !1,
            strike: !1,
            underline: !1,
            code: !1,
            link: !1,
          }),
          AU.configure({
            vaultBridge: l,
            openThreadReference: (y, k) => O.current(y, k),
          }),
        ],
        [l],
      ),
      ar = (0, Y.useCallback)((y) => {
        let k = i0(y);
        (rt(k.hasUserText),
          zr(!k.hasUserText && !k.hasAnyChip),
          He(k.hasUserText || k.hasAnyChip));
        let w = MU(y);
        if (!w) (_e(null), ($e.current = null));
        else {
          let N = `${w.type}:${w.fromPos}:${w.query}`;
          $e.current !== N ? _e(w) : _e(null);
        }
      }, []),
      ge = zE({
        extensions: Dn,
        content: "",
        editorProps: {
          attributes: { class: "t3-tiptap-prosemirror" },
          handlePaste: (y, k) => {
            let w = k.clipboardData?.files;
            return w && w.length > 0
              ? (k.preventDefault(), rn(Array.from(w)), !0)
              : !1;
          },
          handleKeyDown: (y, k) => {
            if (k.isComposing) return !1;
            if (
              (k.key === "Backspace" || k.key === "Delete") &&
              !k.metaKey &&
              !k.ctrlKey &&
              !k.altKey &&
              !k.shiftKey
            ) {
              let { selection: w } = y.state;
              if (!w.empty || !w.$from.parent.isTextblock) return !1;
              let N = k.key === "Backspace",
                F = N ? w.$from.nodeBefore : w.$from.nodeAfter;
              if (F?.isText && F.text) {
                let X = new Intl.Segmenter(void 0, { granularity: "grapheme" })
                  .segment(F.text)
                  .containing(N ? F.text.length - 1 : 0);
                if (X) {
                  let ie = w.from,
                    xe = X.segment.length;
                  return (
                    y.dispatch(
                      y.state.tr.delete(N ? ie - xe : ie, N ? ie : ie + xe),
                    ),
                    !0
                  );
                }
              }
              if (F?.type.name === "contextChip") {
                let J = w.from;
                return (
                  y.dispatch(
                    y.state.tr.delete(
                      N ? J - F.nodeSize : J,
                      N ? J : J + F.nodeSize,
                    ),
                  ),
                  !0
                );
              }
            }
            if (za.current.length > 0 && Uo.current) {
              if (k.key === "ArrowDown")
                return (
                  k.preventDefault(),
                  Xe((w) => (w + 1) % za.current.length),
                  !0
                );
              if (k.key === "ArrowUp")
                return (
                  k.preventDefault(),
                  Xe((w) => (w - 1 + za.current.length) % za.current.length),
                  !0
                );
              if (k.key === "Enter" || k.key === "Tab")
                return (k.preventDefault(), lo.current(Ua.current), !0);
              if (k.key === "Escape") {
                k.preventDefault();
                let w = Uo.current;
                return (
                  ($e.current = `${w.type}:${w.fromPos}:${w.query}`),
                  _e(null),
                  !0
                );
              }
            }
            return k.key === "Enter" && !k.shiftKey && !k.isComposing
              ? (k.preventDefault(), Rt.current(), !0)
              : !1;
          },
        },
        onUpdate: ({ editor: y }) => ar(y),
        onSelectionUpdate: ({ editor: y }) => ar(y),
      });
    (0, Y.useEffect)(() => {
      if (!ge || K.current === e) return;
      (oe.current.set(K.current, {
        doc: ge.getJSON(),
        attachments: ee.current,
      }),
        (K.current = e));
      let y = oe.current.get(e);
      ((so.current = !0),
        ge.commands.setContent(y?.doc || ""),
        (ee.current = y?.attachments || []),
        V(ee.current),
        Nt(null),
        $(null),
        (so.current = !1),
        ar(ge),
        Ct());
    }, [ge, e, ar]);
    let Ho = (0, Y.useCallback)(
        (y, k) => {
          if (!ge) return;
          if (i0(ge).citationKeys.has(Qu(y))) {
            k?.focus !== !1 && ge.commands.focus();
            return;
          }
          let N = {
              chipType: "citation",
              id: y.id,
              label: sT(y),
              isLive: !1,
              citationJson: JSON.stringify(y),
              skillJson: null,
            },
            F = ge.chain();
          (k?.focus !== !1 && F.focus(),
            F.insertContent([
              { type: "contextChip", attrs: N },
              { type: "text", text: " " },
            ]).run());
        },
        [ge],
      ),
      Qi = (0, Y.useCallback)(
        (y, k) => {
          if (!ge) return;
          if (i0(ge).chipIds.has(`skill:${y.name}`)) {
            k?.focus !== !1 && ge.commands.focus();
            return;
          }
          let N = {
              chipType: "skill",
              id: `skill:${y.name}`,
              label: y.displayName || y.name,
              isLive: !1,
              citationJson: null,
              skillJson: JSON.stringify(y),
            },
            F = ge.chain();
          (k?.focus !== !1 && F.focus(),
            F.insertContent([
              { type: "contextChip", attrs: N },
              { type: "text", text: " " },
            ]).run());
        },
        [ge],
      );
    (0, Y.useImperativeHandle)(
      fe,
      () => ({
        insertCitation: (y) => Ho(y, { focus: !0 }),
        insertSkill: (y) => Qi(y, { focus: !0 }),
        clear: () => {
          ge &&
            ((so.current = !0),
            ge.commands.clearContent(!0),
            (so.current = !1),
            ar(ge));
        },
        isSending: () => Ne.current,
        discardDraft: (y) => {
          if (K.current === y) {
            for (let k of ee.current) ft(k.id);
            ge?.commands.clearContent(!0);
          } else
            for (let k of oe.current.get(y)?.attachments || [])
              (k.previewUrl && URL.revokeObjectURL(k.previewUrl),
                k.status === "uploading" && Je.current.add(k.id),
                k.serverAttachmentId &&
                  s.deleteAttachment(k.serverAttachmentId).catch(() => {}));
          oe.current.delete(y);
        },
        focus: () => ge?.commands.focus("end"),
      }),
      [ge, Ho, Qi, ar, ft, s],
    );
    let Kn = (0, Y.useMemo)(() => {
      if (!Z) return [];
      if (Z.type === "citation") {
        let k = l
            .searchVaultCitations(Z.query, 10)
            .map((X) => ({
              kind: "citation",
              id: X.id,
              label: X.label,
              sub: X.vaultPath || X.tag || "",
              citation: X,
            })),
          w = new Set(k.map((X) => Rr(X.citation.absolutePath || ""))),
          N = nn
            .map((X) => ({ hit: X, abs: Sw(p || "", X.path) }))
            .filter(({ abs: X }) => !w.has(Rr(X)))
            .map(({ hit: X, abs: ie }) => {
              let xe = xa(X.path).name,
                Le = {
                  id: `file:${X.path}`,
                  kind: "file",
                  label: xe,
                  vaultPath: X.path,
                  absolutePath: ie,
                };
              return {
                kind: "citation",
                id: Le.id,
                label: xe,
                sub: X.path,
                citation: Le,
              };
            }),
          F = Z.query.toLocaleLowerCase(),
          J =
            Z.sigil === "@"
              ? n
                  .filter(
                    (X) =>
                      X.id !== o &&
                      !X.archivedAt &&
                      X.title &&
                      X.title !== "New thread" &&
                      (X.title.toLocaleLowerCase().includes(F) ||
                        X.id.toLocaleLowerCase().includes(F)),
                  )
                  .sort((X, ie) =>
                    (ie.updatedAt || "").localeCompare(X.updatedAt || ""),
                  )
                  .slice(0, 8)
                  .map((X) => {
                    let ie = {
                        id: `thread:${X.id}`,
                        kind: "thread",
                        label: X.title,
                        vaultPath: "",
                        absolutePath: "",
                        threadReference: { threadId: X.id, environmentId: a },
                      },
                      xe = r.find((Le) => Le.id === X.projectId);
                    return {
                      kind: "citation",
                      id: ie.id,
                      label: X.title,
                      sub: xe
                        ? `Conversazione \xB7 ${xe.title}`
                        : "Conversazione",
                      citation: ie,
                    };
                  })
              : [];
        return [...k, ...J, ...N].slice(0, 50);
      }
      let y = Z.query.toLowerCase().replace(/^skill:/, "");
      return Ha.filter(
        (k) =>
          k.enabled !== !1 &&
          k.userInvocable !== !1 &&
          !(k.isCommand && k.name === "compact" && I) &&
          (Z.sigil !== "$" || !k.isCommand) &&
          (!y ||
            k.name.toLowerCase().includes(y) ||
            (k.displayName || "").toLowerCase().includes(y) ||
            (k.description || "").toLowerCase().includes(y)),
      )
        .sort((k, w) => +!!w.isCommand - +!!k.isCommand)
        .slice(0, 99)
        .map((k) => ({
          kind: "skill",
          id: k.name,
          label: k.isCommand
            ? `/${k.name}`
            : `${Z.sigil === "/" ? "/skill:" : ""}${k.displayName || k.name}`,
          sub:
            k.shortDescription ||
            k.description ||
            (k.isCommand
              ? "Command"
              : k.source === "obsidian-vault"
                ? "Vault skill"
                : "T3 skill"),
          skill: k,
        }));
    }, [Z, l, nn, p, Ha, I, n, r, o, a]);
    ((0, Y.useEffect)(() => {
      Xe(0);
    }, [Z?.type, Z?.query]),
      (0, Y.useEffect)(() => {
        (te.current
          ?.querySelector(`[data-ac-index="${Be}"]`)
          ?.scrollIntoView({ block: "nearest" }),
          ge &&
            (ge.view.dom.setAttribute("aria-autocomplete", "list"),
            ge.view.dom.setAttribute(
              "aria-controls",
              "t3-composer-suggestions",
            ),
            Z && Kn[Be]
              ? ge.view.dom.setAttribute(
                  "aria-activedescendant",
                  `t3-suggestion-${Be}`,
                )
              : ge.view.dom.removeAttribute("aria-activedescendant")));
      }, [ge, Be, Kn.length, Z]));
    let Nl = (0, Y.useCallback)(
        (y) => {
          let k = Kn[y];
          if (!k || !Z || !ge) return;
          if (k.kind === "skill" && k.skill.isCommand) {
            let N = k.skill.name;
            (ge
              .chain()
              .focus()
              .insertContentAt(
                { from: Z.fromPos, to: Z.toPos },
                N === "model" || N === "usage-limits" ? "" : `/${N} `,
              )
              .run(),
              _e(null),
              N === "model" && Wt(!0),
              N === "usage-limits" && Ml(!0));
            return;
          }
          let w =
            k.kind === "citation"
              ? {
                  chipType: "citation",
                  id: k.citation.id,
                  label: k.citation.label,
                  isLive: !1,
                  citationJson: JSON.stringify(k.citation),
                  skillJson: null,
                }
              : {
                  chipType: "skill",
                  id: `skill:${k.skill.name}`,
                  label: k.skill.displayName || k.skill.name,
                  isLive: !1,
                  citationJson: null,
                  skillJson: JSON.stringify(k.skill),
                };
          (ge
            .chain()
            .focus()
            .insertContentAt({ from: Z.fromPos, to: Z.toPos }, [
              { type: "contextChip", attrs: w },
              { type: "text", text: " " },
            ])
            .run(),
            _e(null));
        },
        [Kn, Z, ge],
      ),
      Rl = ut.some((y) => y.status === "uploading"),
      $a = ut.filter((y) => y.status === "error"),
      rm = ut.filter((y) => y.status === "ready" && !!y.serverAttachmentId),
      ld = bn || rm.length > 0,
      { composerImagePreviews: cd, composerImageIndexById: ud } = (0,
      Y.useMemo)(() => {
        let y = [],
          k = new Map();
        for (let w of ut)
          w.type === "image" &&
            (w.previewUrl || w.file || w.serverAttachmentId) &&
            (k.set(w.id, y.length),
            y.push({
              id: w.id,
              name: w.name,
              mimeType: w.mimeType,
              sizeBytes: w.sizeBytes,
              type: w.type,
              localUrl: w.previewUrl,
              localFile: w.file,
              serverAttachmentId: w.serverAttachmentId,
            }));
        return { composerImagePreviews: y, composerImageIndexById: k };
      }, [ut]),
      co = (0, Y.useCallback)(async () => {
        if (!ge || !v || Rl || Ne.current) return;
        let y = NU(ge),
          k = ee.current
            .filter((N) => N.status === "ready" && N.serverAttachmentId)
            .map((N) => ({
              type: N.type,
              id: N.serverAttachmentId,
              name: N.name,
              mimeType: N.mimeType,
              sizeBytes: N.sizeBytes,
            }));
        if (
          !y.text &&
          y.citations.length === 0 &&
          y.skills.length === 0 &&
          k.length === 0
        )
          return;
        Ne.current = !0;
        let w = K.current;
        (Mt(!0), ge.setEditable(!1));
        try {
          if (
            (await Ee({ ...y, attachments: k })) === !1 ||
            ge.isDestroyed ||
            (oe.current.delete(w), K.current !== w)
          )
            return;
          ((so.current = !0),
            ge.commands.clearContent(!0),
            (so.current = !1),
            ar(ge));
          for (let F of ee.current)
            F.previewUrl && URL.revokeObjectURL(F.previewUrl);
          (V([]), Nt(null), $(null));
        } catch (N) {
          new Sr.Notice(
            `Errore invio: ${N instanceof Error ? N.message : String(N)}`,
          );
        } finally {
          ((Ne.current = !1), Mt(!1), ge.isDestroyed || ge.setEditable(!0));
        }
      }, [ge, v, Rl, S, Ee, ar]);
    ((za.current = Kn),
      (Uo.current = Z),
      (Ua.current = Be),
      (lo.current = Nl),
      (Rt.current = co));
    let ir = (0, Y.useCallback)(() => {
        let y = ot.current;
        if (y) {
          y.timer !== null && window.clearInterval(y.timer);
          try {
            y.worklet?.disconnect();
          } catch {}
          (y.stream?.getTracks().forEach((k) => k.stop()),
            y.ctx?.close().catch(() => {}),
            (ot.current = null));
        }
      }, []),
      Yi = (0, Y.useCallback)(() => {
        ((_.current += 1),
          ot.current && (ot.current.cancelled = !0),
          ir(),
          io("idle"),
          Xi(0),
          Pn(Array(zh).fill(0.08)));
      }, [ir]),
      Zi = (0, Y.useCallback)(async () => {
        let y = ot.current;
        if (!(!y || y.cancelled)) {
          (io("transcribing"),
            y.timer !== null &&
              (window.clearInterval(y.timer), (y.timer = null)));
          try {
            await new Promise((xe) => {
              let Le = window.setTimeout(xe, 2500);
              if (!y.worklet) {
                (window.clearTimeout(Le), xe());
                return;
              }
              let Ve = y.worklet.port.onmessage;
              ((y.worklet.port.onmessage = (fo) => {
                if (fo.data === "stopped") {
                  (window.clearTimeout(Le), xe());
                  return;
                }
                fo.data instanceof Float32Array
                  ? y.chunks.push(fo.data)
                  : Ve && Ve.call(y.worklet.port, fo);
              }),
                y.worklet.port.postMessage("stop"));
            });
            let k = [...y.chunks];
            if ((ir(), y.cancelled)) return;
            let w = k.reduce((xe, Le) => xe + Le.length, 0);
            if (w === 0) {
              (io("idle"), new Sr.Notice("Nessun audio registrato."));
              return;
            }
            let N = new Float32Array(w),
              F = 0;
            for (let xe of k) (N.set(xe, F), (F += xe.length));
            let J = new Uint8Array(N.buffer, N.byteOffset, N.byteLength),
              ie = (
                await s.transcribeVoice(J, {
                  speechLanguage: d?.speechLanguage,
                  speechTranslateToEnglish: d?.speechTranslateToEnglish,
                  speechCustomWords: d?.speechCustomWords,
                  speechRemoveFillerWords: d?.speechRemoveFillerWords,
                  speechCorrectionWord: d?.speechCorrectionWord,
                  speechSilenceFiltering: d?.speechSilenceFiltering,
                })
              ).trim();
            ie && ge
              ? ge.chain().focus().insertContent(`${ie} `).run()
              : ie ||
                new Sr.Notice("Nessuna voce rilevata nella registrazione.");
          } catch (k) {
            (ir(), new Sr.Notice(k instanceof Error ? k.message : String(k)));
          } finally {
            (io("idle"), Xi(0), Pn(Array(zh).fill(0.08)));
          }
        }
      }, [ir, ge, s, d]),
      om = (0, Y.useCallback)(async () => {
        if (jn !== "idle" || !v) return;
        let y = ++_.current;
        (io("preparing"), Xi(0), Pn(Array(zh).fill(0.08)));
        try {
          let k = await s.getVoiceStatus();
          if (y !== _.current) return;
          if (k.supported === !1)
            throw new Error(
              k.reason ||
                "Dettatura vocale non disponibile su questo server T3.",
            );
          if (k.state === "missing-model")
            throw new Error(
              `Modello vocale ${k.model || "T3"} non installato. Configuralo in T3 Code \u2192 Settings \u2192 Voice.`,
            );
          if (!navigator.mediaDevices?.getUserMedia)
            throw new Error("Microfono non disponibile in questo ambiente.");
          let w = await navigator.mediaDevices.getUserMedia({ audio: !0 });
          if (y !== _.current) {
            w.getTracks().forEach((Ve) => Ve.stop());
            return;
          }
          let N = {
            stream: w,
            ctx: null,
            worklet: null,
            chunks: [],
            cancelled: !1,
            timer: null,
          };
          ot.current = N;
          let F = new AudioContext();
          N.ctx = F;
          let J = new Blob([LU], { type: "application/javascript" }),
            X = URL.createObjectURL(J);
          try {
            await F.audioWorklet.addModule(X);
          } finally {
            URL.revokeObjectURL(X);
          }
          if (N.cancelled) return;
          let ie = new AudioWorkletNode(F, "t3-pcm-capture", {
            channelCount: 1,
          });
          ((N.worklet = ie),
            (ie.port.onmessage = ({ data: Ve }) => {
              N.cancelled ||
                (typeof Ve == "number"
                  ? Pn((fo) => [
                      ...fo.slice(1),
                      Math.max(0.08, Math.min(1, Ve)),
                    ])
                  : Ve instanceof Float32Array
                    ? N.chunks.push(Ve)
                    : Ve === "limit" && Zi());
            }),
            F.createMediaStreamSource(w).connect(ie),
            ie.connect(F.destination),
            await F.resume());
          let Le = Date.now();
          ((N.timer = window.setInterval(() => {
            Xi(Math.floor((Date.now() - Le) / 1e3));
          }, 250)),
            ie.port.postMessage("start"),
            io("recording"));
        } catch (k) {
          (ir(),
            io("idle"),
            new Sr.Notice(k instanceof Error ? k.message : String(k)));
        }
      }, [jn, v, s, ir, Zi]);
    (0, Y.useEffect)(() => {
      if (jn !== "recording" && jn !== "preparing") return;
      let y = (k) => {
        k.key === "Escape" && (k.preventDefault(), Yi());
      };
      return (
        window.addEventListener("keydown", y),
        () => window.removeEventListener("keydown", y)
      );
    }, [jn, Yi]);
    let es = (0, Y.useMemo)(
        () => new Set(f.map((y) => `${y.provider}::${y.model}`)),
        [f],
      ),
      ts = Ye?.capabilities?.optionDescriptors || [],
      $o = (y, k) => {
        let w = h.options?.find((N) => N.id === y);
        return w !== void 0 ? w.value : k !== void 0 ? k : "";
      },
      uo = (y, k) => {
        let N = [
          ...(h.options || []).filter((F) => F.id !== y),
          { id: y, value: k },
        ];
        P({ ...h, options: N });
      },
      qo = ts.find(
        (y) => y.type === "select" && y.options && y.options.length > 0,
      ),
      dd = qo
        ? String(
            $o(qo.id, qo.currentValue) ||
              qo.options?.find((y) => y.isDefault)?.id ||
              qo.options?.[0]?.id ||
              "",
          )
        : "",
      Ol = qo?.options?.find((y) => y.id === dd)?.label || dd,
      on = (0, Y.useMemo)(
        () =>
          Vn === "favorites"
            ? null
            : or.find((y) => y.instanceId === Vn) || Qe || null,
        [Vn, or, Qe],
      ),
      qa = (0, Y.useMemo)(() => {
        let y = oo.trim().toLowerCase(),
          k = [];
        if (y) {
          for (let ie of or)
            for (let xe of ie.models)
              (xe.name.toLowerCase().includes(y) ||
                (xe.shortName || "").toLowerCase().includes(y) ||
                xe.slug.toLowerCase().includes(y) ||
                (ie.displayName || ie.instanceId).toLowerCase().includes(y)) &&
                k.push({
                  provider: ie,
                  model: xe,
                  isFavorite: es.has(`${ie.instanceId}::${xe.slug}`),
                  showProviderBadge: or.length > 1,
                });
          return { rows: k, hasHiddenLegacy: !1, hiddenLegacyCount: 0 };
        }
        if (Vn === "favorites") {
          for (let ie of or)
            for (let xe of ie.models)
              es.has(`${ie.instanceId}::${xe.slug}`) &&
                k.push({
                  provider: ie,
                  model: xe,
                  isFavorite: !0,
                  showProviderBadge: or.length > 1,
                });
          return { rows: k, hasHiddenLegacy: !1, hiddenLegacyCount: 0 };
        }
        let w = on;
        if (!w) return { rows: k, hasHiddenLegacy: !1, hiddenLegacyCount: 0 };
        let N = Al.has(w.instanceId),
          F = w.models.filter((ie) => !ie.isLegacy),
          J = w.models.filter((ie) => ie.isLegacy),
          X = N || F.length === 0 ? w.models : F;
        for (let ie of X)
          k.push({
            provider: w,
            model: ie,
            isFavorite: es.has(`${w.instanceId}::${ie.slug}`),
            showProviderBadge: !1,
          });
        return {
          rows: k,
          hasHiddenLegacy: F.length > 0 && J.length > 0,
          hiddenLegacyCount: J.length,
        };
      }, [oo, Vn, or, on, Al, es]);
    function Pl(y) {
      !ge ||
        !y.length ||
        Ne.current ||
        ge
          .chain()
          .focus()
          .insertContent([
            { type: "text", text: " " },
            ...y.flatMap((k, w) => [
              ...(w > 0 ? [{ type: "hardBreak" }] : []),
              { type: "text", text: k },
            ]),
            { type: "text", text: " " },
          ])
          .run();
    }
    function fd(y) {
      try {
        return require("electron").webUtils?.getPathForFile(y) || y.path || "";
      } catch {
        return y.path || "";
      }
    }
    function Dl(y) {
      let k = y.dataTransfer;
      if (!k.types.includes("Files")) return;
      (y.preventDefault(), y.stopPropagation());
      let w = [],
        N = new Set(),
        F = !1;
      function J(ie, xe) {
        let Le = ie ? fd(ie) : "",
          Ve = xe;
        if (!Ve && Le)
          try {
            Ve = !!(0, gT.statSync)(Le, { throwIfNoEntry: !1 })?.isDirectory();
          } catch {}
        Ve ? ((0, yT.isAbsolute)(Le) ? N.add(Le) : (F = !0)) : ie && w.push(ie);
      }
      let X = Array.from(k.items).filter((ie) => ie.kind === "file");
      for (let ie of X) {
        let xe = ie.webkitGetAsEntry?.();
        J(ie.getAsFile(), xe?.isDirectory === !0);
      }
      if (!X.length) for (let ie of Array.from(k.files)) J(ie, !1);
      (F &&
        new Sr.Notice(
          "Percorso della cartella non disponibile. Copialo dal Finder e incollalo qui.",
        ),
        Pl([...N]),
        rn(w));
    }
    let am =
        Ye?.shortName ||
        (Ye?.name || h.model).replace(/^GPT-/, "").replace(/-/g, " ") ||
        "Select model",
      C = Qe?.showInteractionModeToggle === !0;
    return (0, L.jsxs)("div", {
      ref: te,
      onDragOver: (y) => {
        y.dataTransfer.types.includes("Files") && y.preventDefault();
      },
      onDropCapture: Dl,
      className: `t3-composer-lane ${I ? "is-hero-mode" : ""}`,
      children: [
        (0, L.jsx)("input", {
          ref: be,
          type: "file",
          multiple: !0,
          style: { display: "none" },
          onChange: (y) => {
            let k = Array.from(y.currentTarget.files ?? []);
            ((y.currentTarget.value = ""),
              rn(k).then(() => ge?.commands.focus()));
          },
        }),
        (0, L.jsx)("input", {
          type: "file",
          multiple: !0,
          hidden: !0,
          ref: (y) => {
            ((ve.current = y), y && (y.webkitdirectory = !0));
          },
          onChange: (y) => {
            let k = y.currentTarget.files?.[0];
            if (((y.currentTarget.value = ""), !k)) return;
            let w = Mw(fd(k), k.webkitRelativePath);
            w
              ? Pl([w])
              : new Sr.Notice(
                  "Percorso della cartella non disponibile. Copialo dal Finder e incollalo qui.",
                );
          },
        }),
        Z
          ? (0, L.jsxs)("div", {
              id: "t3-composer-suggestions",
              className: "t3-ac-popover",
              role: "listbox",
              "aria-label":
                Z.type === "citation"
                  ? "File e conversazioni"
                  : Z.sigil === "$"
                    ? "Skills"
                    : "Commands",
              children: [
                Kn.length === 0
                  ? (0, L.jsx)("div", {
                      className: "t3-ac-empty",
                      children:
                        Z.type === "citation"
                          ? "Nessun file o conversazione corrispondente."
                          : Z.sigil === "$"
                            ? "No skills found. Try / to browse provider commands."
                            : "No matching command.",
                    })
                  : null,
                Kn.map((y, k) =>
                  (0, L.jsxs)(
                    "button",
                    {
                      id: `t3-suggestion-${k}`,
                      "data-ac-index": k,
                      type: "button",
                      role: "option",
                      "aria-selected": k === Be,
                      className: `t3-ac-item ${k === Be ? "is-active" : ""}${y.kind === "citation" && y.citation.kind !== "tag" ? ` t3-ac-file t3-file-mention is-${y.citation.kind === "thread" ? "thread" : xa(y.sub).kind}` : ""}`,
                      onMouseDown: (w) => {
                        (w.preventDefault(), Nl(k));
                      },
                      children: [
                        y.kind === "skill"
                          ? null
                          : y.citation.kind === "tag"
                            ? (0, L.jsx)(ma, {
                                size: 13,
                                strokeWidth: 1.75,
                                className: "t3-ac-icon",
                              })
                            : y.citation.kind === "thread"
                              ? (0, L.jsx)(_s, {
                                  size: 13,
                                  strokeWidth: 1.75,
                                  className: "t3-ac-icon",
                                })
                              : (0, L.jsx)(Yf, {
                                  icon: xa(y.sub).icon,
                                  className: "t3-ac-icon",
                                }),
                        (0, L.jsx)("span", {
                          className: "t3-ac-label",
                          children: y.label,
                        }),
                        (0, L.jsx)("span", {
                          className: "t3-ac-sub",
                          children: y.sub,
                        }),
                        y.kind === "skill" && !y.skill.isCommand
                          ? (0, L.jsxs)("span", {
                              className: "t3-ac-scope",
                              children: [
                                y.skill.path?.includes("/.codex/plugins/") ||
                                y.skill.scope === "app"
                                  ? (0, L.jsx)(Hc, { size: 12 })
                                  : (0, L.jsx)(va, { size: 12 }),
                                y.skill.source === "obsidian-vault"
                                  ? "Vault"
                                  : y.skill.scope === "system"
                                    ? "System"
                                    : y.skill.path?.includes(
                                          "/.codex/plugins/",
                                        ) || y.skill.scope === "app"
                                      ? "App"
                                      : "Personal",
                                Z.type === "skill" && Z.sigil === "$"
                                  ? " Skill"
                                  : "",
                              ],
                            })
                          : null,
                      ],
                    },
                    `${y.kind}:${y.id}`,
                  ),
                ),
              ],
            })
          : null,
        Gi
          ? (0, L.jsxs)("div", {
              className: "t3-usage-popover",
              role: "dialog",
              "aria-label": "Usage limits",
              children: [
                (0, L.jsxs)("div", {
                  className: "t3-usage-title",
                  children: [
                    (0, L.jsx)("strong", {
                      children: Qe?.displayName || h.instanceId,
                    }),
                    (0, L.jsx)("button", {
                      type: "button",
                      className: "t3-icon-btn",
                      "aria-label": "Close usage limits",
                      onClick: () => Ml(!1),
                      children: (0, L.jsx)(Pt, { size: 14 }),
                    }),
                  ],
                }),
                Qe?.usageLimits?.windows.map((y) =>
                  (0, L.jsxs)(
                    "div",
                    {
                      className: "t3-usage-window",
                      children: [
                        (0, L.jsx)("span", { children: y.label }),
                        (0, L.jsxs)("span", {
                          children: [Math.round(y.usedPercent), "% used"],
                        }),
                        (0, L.jsx)("progress", {
                          max: 100,
                          value: y.usedPercent,
                          "aria-label": y.label,
                        }),
                        y.resetsAt
                          ? (0, L.jsxs)("small", {
                              children: [
                                "Resets ",
                                new Date(y.resetsAt).toLocaleString(),
                              ],
                            })
                          : null,
                      ],
                    },
                    y.id,
                  ),
                ),
                Qe?.usageLimits?.windows.length
                  ? null
                  : (0, L.jsx)("p", {
                      children:
                        Qe?.usageLimits?.unavailable?.message ||
                        "Usage limits are not available for this subscription.",
                    }),
              ],
            })
          : null,
        he
          ? (0, L.jsxs)("div", {
              className: "t3-popover-menu is-left",
              role: "menu",
              children: [
                (0, L.jsxs)("button", {
                  type: "button",
                  className: "t3-popover-item",
                  onClick: () => {
                    (Ct(), be.current?.click());
                  },
                  children: [
                    (0, L.jsx)(Bs, { size: 14, strokeWidth: 1.75 }),
                    (0, L.jsx)("span", { children: "Attach files\u2026" }),
                  ],
                }),
                (0, L.jsxs)("button", {
                  type: "button",
                  className: "t3-popover-item",
                  onClick: () => {
                    (Ct(), ve.current?.click());
                  },
                  children: [
                    (0, L.jsx)(Kc, { size: 14, strokeWidth: 1.75 }),
                    (0, L.jsx)("span", {
                      children: "Inserisci percorso cartella\u2026",
                    }),
                  ],
                }),
                x
                  ? (0, L.jsxs)("button", {
                      type: "button",
                      className: "t3-popover-item",
                      onClick: () => {
                        (R(), Ct(), ge?.commands.focus());
                      },
                      children: [
                        (0, L.jsx)(hr, { size: 14, strokeWidth: 1.75 }),
                        (0, L.jsx)("span", { children: t3Label("Cite active note", "Cita nota attiva") }),
                        (0, L.jsx)("span", {
                          className: "t3-popover-hint",
                          children: x,
                        }),
                      ],
                    })
                  : null,
                (0, L.jsxs)("button", {
                  type: "button",
                  className: "t3-popover-item",
                  onClick: () => {
                    (z(), Ct(), ge?.commands.focus());
                  },
                  children: [
                    (0, L.jsx)(mr, { size: 14, strokeWidth: 1.75 }),
                    (0, L.jsx)("span", { children: t3Label("Cite current selection", "Cita selezione corrente") }),
                  ],
                }),
              ],
            })
          : null,
        Fe
          ? (0, L.jsxs)("div", {
              className: "t3-model-popover",
              role: "dialog",
              children: [
                (0, L.jsxs)("div", {
                  className: "t3-model-rail",
                  role: "tablist",
                  children: [
                    (0, L.jsx)("button", {
                      type: "button",
                      role: "tab",
                      "aria-selected": Vn === "favorites",
                      "aria-label": "Favorites",
                      className: `t3-rail-btn ${Vn === "favorites" ? "is-active" : ""}`,
                      onClick: () => Fa("favorites"),
                      children: (0, L.jsx)(Hs, {
                        size: 15,
                        strokeWidth: 1.75,
                        fill: Vn === "favorites" ? "currentColor" : "none",
                      }),
                    }),
                    (0, L.jsx)("div", { className: "t3-rail-sep" }),
                    or.map((y) => {
                      let k = Vn === y.instanceId,
                        w =
                          y.availability === "unavailable" || y.enabled === !1,
                        N = `${y.displayName || y.instanceId}${y.badgeLabel ? ` \xB7 ${y.badgeLabel}` : ""}${w ? " (Unavailable)" : ""}`;
                      return (0, L.jsx)(
                        "button",
                        {
                          type: "button",
                          role: "tab",
                          "aria-selected": k,
                          "aria-label": N,
                          style: y.accentColor
                            ? { "--t3-rail-accent": y.accentColor }
                            : void 0,
                          className: `t3-rail-btn ${k ? "is-active" : ""} ${w ? "is-unavailable" : ""}`,
                          onClick: () => Fa(y.instanceId),
                          children: (0, L.jsx)(ed, {
                            driverOrId: y.driver || y.instanceId,
                            size: 16,
                          }),
                        },
                        y.instanceId,
                      );
                    }),
                  ],
                }),
                (0, L.jsxs)("div", {
                  className: "t3-model-popover-col is-models",
                  children: [
                    (0, L.jsxs)("div", {
                      className: "t3-model-search",
                      children: [
                        (0, L.jsx)(Dr, { size: 13, strokeWidth: 1.75 }),
                        (0, L.jsx)("input", {
                          type: "search",
                          autoFocus: !0,
                          placeholder: "Search models...",
                          value: oo,
                          onChange: (y) => ji(y.target.value),
                        }),
                      ],
                    }),
                    on && !oo && Vn !== "favorites"
                      ? (0, L.jsxs)("div", {
                          className: "t3-model-sub-header",
                          children: [
                            (0, L.jsx)("span", {
                              className: "t3-model-sub-name",
                              children: on.displayName || on.instanceId,
                            }),
                            on.badgeLabel
                              ? (0, L.jsx)("span", {
                                  className: "t3-model-sub-badge",
                                  children: on.badgeLabel,
                                })
                              : null,
                          ],
                        })
                      : null,
                    (0, L.jsxs)("div", {
                      className: "t3-model-list",
                      children: [
                        qa.rows.map(
                          ({
                            provider: y,
                            model: k,
                            isFavorite: w,
                            showProviderBadge: N,
                          }) => {
                            let F =
                                Qe?.instanceId === y.instanceId &&
                                Ye?.slug === k.slug,
                              J =
                                y.availability === "unavailable" ||
                                k.isUnavailable === !0;
                            return (0, L.jsxs)(
                              "div",
                              {
                                className: `t3-model-row ${F ? "is-selected" : ""} ${J ? "is-unavailable" : ""}`,
                                children: [
                                  (0, L.jsxs)("button", {
                                    type: "button",
                                    disabled: J,
                                    className: "t3-model-item",
                                    onClick: () => {
                                      (P({
                                        instanceId: y.instanceId,
                                        model: k.slug,
                                        options: [],
                                      }),
                                        k.capabilities?.optionDescriptors
                                          ?.length || Wt(!1),
                                        ji(""));
                                    },
                                    children: [
                                      (0, L.jsxs)("span", {
                                        className: "t3-model-item-main",
                                        children: [
                                          (0, L.jsx)("span", {
                                            className: "t3-model-item-name",
                                            children: k.shortName || k.name,
                                          }),
                                          N
                                            ? (0, L.jsx)("span", {
                                                className: "t3-model-item-prov",
                                                children:
                                                  y.displayName || y.instanceId,
                                              })
                                            : null,
                                          k.badge === "new"
                                            ? (0, L.jsx)("span", {
                                                className: "t3-model-badge-new",
                                                children: "New",
                                              })
                                            : null,
                                        ],
                                      }),
                                      F
                                        ? (0, L.jsx)(kt, {
                                            size: 13,
                                            strokeWidth: 2,
                                            className: "t3-model-check",
                                          })
                                        : null,
                                    ],
                                  }),
                                  (0, L.jsx)("button", {
                                    type: "button",
                                    className: `t3-model-fav-btn ${w ? "is-starred" : ""}`,
                                    "aria-label": w
                                      ? "Remove from favorites"
                                      : "Add to favorites",
                                    onClick: (X) => {
                                      (X.stopPropagation(),
                                        M(y.instanceId, k.slug));
                                    },
                                    children: (0, L.jsx)(Hs, {
                                      size: 12,
                                      strokeWidth: 1.75,
                                      fill: w ? "currentColor" : "none",
                                    }),
                                  }),
                                ],
                              },
                              `${y.instanceId}::${k.slug}`,
                            );
                          },
                        ),
                        qa.hasHiddenLegacy && on
                          ? (0, L.jsx)("button", {
                              type: "button",
                              className: "t3-model-show-more",
                              onClick: () => {
                                sd((y) => {
                                  let k = new Set(y);
                                  return (
                                    k.has(on.instanceId)
                                      ? k.delete(on.instanceId)
                                      : k.add(on.instanceId),
                                    k
                                  );
                                });
                              },
                              children: Al.has(on.instanceId)
                                ? "Show less"
                                : `Show more (${qa.hiddenLegacyCount})`,
                            })
                          : null,
                        qa.rows.length === 0
                          ? (0, L.jsx)("div", {
                              className: "t3-model-empty",
                              children:
                                Vn === "favorites" && !oo
                                  ? "No favorites yet"
                                  : on?.unavailableReason || "No models found.",
                            })
                          : null,
                      ],
                    }),
                  ],
                }),
                ts.length > 0
                  ? (0, L.jsx)("div", {
                      className: "t3-model-popover-col is-options",
                      children: ts
                        .filter((y) => y.id !== "serviceTier")
                        .map((y) => {
                          if (y.type === "boolean") {
                            let w = !!$o(y.id, y.currentValue);
                            return (0, L.jsx)(
                              "div",
                              {
                                className: "t3-effort-group",
                                children: (0, L.jsxs)("button", {
                                  type: "button",
                                  role: "switch",
                                  "aria-checked": w,
                                  className: `t3-model-item ${w ? "is-selected" : ""}`,
                                  onClick: () => uo(y.id, !w),
                                  children: [
                                    (0, L.jsx)("span", { children: y.label }),
                                    w
                                      ? (0, L.jsx)(kt, {
                                          size: 13,
                                          strokeWidth: 2,
                                        })
                                      : null,
                                  ],
                                }),
                              },
                              y.id,
                            );
                          }
                          let k = String(
                            $o(y.id, y.currentValue) ||
                              y.options?.find((w) => w.isDefault)?.id ||
                              y.options?.[0]?.id ||
                              "",
                          );
                          return (0, L.jsxs)(
                            "div",
                            {
                              className: "t3-effort-group",
                              children: [
                                (0, L.jsx)("div", {
                                  className: "t3-effort-label",
                                  children: y.label,
                                }),
                                y.options?.map((w) =>
                                  (0, L.jsxs)(
                                    "button",
                                    {
                                      type: "button",
                                      className: `t3-model-item ${k === w.id ? "is-selected" : ""}`,
                                      onClick: () => uo(y.id, w.id),
                                      children: [
                                        (0, L.jsx)("span", {
                                          children: w.label,
                                        }),
                                        k === w.id
                                          ? (0, L.jsx)(kt, {
                                              size: 13,
                                              strokeWidth: 2,
                                            })
                                          : null,
                                      ],
                                    },
                                    w.id,
                                  ),
                                ),
                              ],
                            },
                            y.id,
                          );
                        }),
                    })
                  : null,
                (0, L.jsxs)("div", {
                  className: "t3-model-picker-footer",
                  children: [
                    C
                      ? (0, L.jsxs)("button", {
                          type: "button",
                          className: `t3-composer-control-pill ${b === "plan" ? "is-accent" : ""}`,
                          "aria-label": "Toggle Plan mode",
                          onClick: () => ne(b === "plan" ? "default" : "plan"),
                          children: [
                            (0, L.jsx)(ga, { size: 13, strokeWidth: 1.75 }),
                            (0, L.jsx)("span", {
                              className: "t3-control-label",
                              children: b === "plan" ? "Plan" : "Chat",
                            }),
                          ],
                        })
                      : null,
                    (0, L.jsx)("div", {
                      className: "t3-service-tier",
                      role: "group",
                      "aria-label": "Service Tier",
                      children: ts
                        .find((y) => y.id === "serviceTier")
                        ?.options?.map((y) =>
                          (0, L.jsx)(
                            "button",
                            {
                              type: "button",
                              "aria-pressed":
                                $o("serviceTier", "default") === y.id,
                              className: `t3-composer-control-pill ${$o("serviceTier", "default") === y.id ? "is-open" : ""}`,
                              onClick: () => uo("serviceTier", y.id),
                              children: y.label,
                            },
                            y.id,
                          ),
                        ),
                    }),
                    (0, L.jsxs)("button", {
                      type: "button",
                      className: "t3-composer-control-pill",
                      "aria-label": `Permissions: ${nd[m]}`,
                      onClick: () => Ki(!ao),
                      children: [
                        (0, L.jsx)(zs, { size: 13, strokeWidth: 1.75 }),
                        (0, L.jsx)("span", { children: nd[m] }),
                        (0, L.jsx)(wn, { size: 11 }),
                      ],
                    }),
                  ],
                }),
              ],
            })
          : null,
        ao
          ? (0, L.jsx)("div", {
              className: "t3-popover-menu is-runtime",
              role: "menu",
              children: [
                "approval-required",
                "auto-accept-edits",
                "full-access",
              ].map((y) =>
                (0, L.jsxs)(
                  "button",
                  {
                    type: "button",
                    className: `t3-popover-item ${m === y ? "is-selected" : ""}`,
                    onClick: () => {
                      (Q(y), Ki(!1));
                    },
                    children: [
                      (0, L.jsx)(zs, { size: 13, strokeWidth: 1.75 }),
                      (0, L.jsx)("span", { children: nd[y] }),
                      m === y
                        ? (0, L.jsx)(kt, {
                            size: 13,
                            strokeWidth: 2,
                            className: "ms-auto",
                          })
                        : null,
                    ],
                  },
                  y,
                ),
              ),
            })
          : null,
        (0, L.jsxs)("div", {
          "data-chat-composer-surface": "true",
          className: "t3-composer-surface",
          children: [
            (0, L.jsxs)("div", {
              className: "t3-composer-body",
              children: [
                ut.length > 0
                  ? (0, L.jsxs)("div", {
                      className: "t3-attachments-strip-wrap",
                      children: [
                        (0, L.jsx)("div", {
                          className: "t3-attachments-strip",
                          role: "list",
                          "aria-label": "Allegati pronti per l'invio",
                          children: ut.map((y) => {
                            let k = y.type === "image" && !!y.previewUrl,
                              w = ud.get(y.id),
                              N = Os(y.name),
                              F = Hn(y.sizeBytes),
                              J = (X) => {
                                ((ae.current = X),
                                  k && w !== void 0
                                    ? Nt(w)
                                    : $({
                                        id: y.id,
                                        name: y.name,
                                        mimeType: y.mimeType,
                                        sizeBytes: y.sizeBytes,
                                        type: y.type,
                                        localUrl: y.previewUrl,
                                        localFile: y.file,
                                        serverAttachmentId:
                                          y.serverAttachmentId,
                                      }));
                              };
                            return (0, L.jsxs)(
                              "div",
                              {
                                role: "listitem",
                                title: y.error || `${y.name} (${F})`,
                                className: `t3-attachment-card ${k ? "is-image-card" : "is-file-card"} ${y.status === "error" ? "is-error" : ""} ${y.status === "uploading" ? "is-uploading" : ""}`,
                                children: [
                                  k && y.previewUrl
                                    ? (0, L.jsx)("button", {
                                        type: "button",
                                        className: "t3-attachment-preview-btn",
                                        "aria-label": `Anteprima immagine: ${y.name} (${F})`,
                                        onClick: (X) => J(X.currentTarget),
                                        children: (0, L.jsx)("img", {
                                          src: y.previewUrl,
                                          alt: y.name,
                                          className: "t3-attachment-img",
                                        }),
                                      })
                                    : (0, L.jsxs)("button", {
                                        type: "button",
                                        className: "t3-attachment-file-btn",
                                        "aria-label": `Visualizza allegato: ${y.name} (${N}, ${F})`,
                                        onClick: (X) => J(X.currentTarget),
                                        children: [
                                          (0, L.jsx)("span", {
                                            className:
                                              "t3-attachment-file-icon",
                                            children: (0, L.jsx)(Zu, {
                                              name: y.name,
                                              mimeType: y.mimeType,
                                              type: y.type,
                                              size: 15,
                                            }),
                                          }),
                                          (0, L.jsxs)("span", {
                                            className:
                                              "t3-attachment-file-meta",
                                            children: [
                                              (0, L.jsx)("span", {
                                                className:
                                                  "t3-attachment-file-name",
                                                children: y.name,
                                              }),
                                              (0, L.jsxs)("span", {
                                                className:
                                                  "t3-attachment-file-sub",
                                                children: [N, " \xB7 ", F],
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                  y.status === "uploading"
                                    ? (0, L.jsx)("span", {
                                        className:
                                          "t3-attachment-status-overlay",
                                        role: "status",
                                        "aria-label": `Caricamento ${y.name}`,
                                        children: (0, L.jsx)($n, {
                                          size: 14,
                                          className: "t3-spin",
                                        }),
                                      })
                                    : null,
                                  y.status === "error"
                                    ? (0, L.jsxs)("div", {
                                        className:
                                          "t3-attachment-error-controls",
                                        children: [
                                          (0, L.jsx)("span", {
                                            className:
                                              "t3-attachment-error-badge",
                                            title: y.error || "Errore upload",
                                            children: (0, L.jsx)(Qt, {
                                              size: 12,
                                            }),
                                          }),
                                          y.file
                                            ? (0, L.jsx)("button", {
                                                type: "button",
                                                className:
                                                  "t3-attachment-retry",
                                                "aria-label": `Riprova upload ${y.name}`,
                                                onClick: (X) => {
                                                  (X.stopPropagation(),
                                                    dt(y.id));
                                                },
                                                children: (0, L.jsx)(In, {
                                                  size: 10,
                                                  strokeWidth: 2.25,
                                                }),
                                              })
                                            : null,
                                        ],
                                      })
                                    : null,
                                  (0, L.jsx)("button", {
                                    type: "button",
                                    className: "t3-attachment-remove",
                                    "aria-label": `Rimuovi ${y.name}`,
                                    onClick: (X) => {
                                      (X.stopPropagation(), ft(y.id));
                                    },
                                    children: (0, L.jsx)(Pt, {
                                      size: 10,
                                      strokeWidth: 2.25,
                                    }),
                                  }),
                                ],
                              },
                              y.id,
                            );
                          }),
                        }),
                        $a.length > 0
                          ? (0, L.jsxs)("div", {
                              className: "t3-attachment-error-hint",
                              role: "alert",
                              children: [
                                (0, L.jsx)(Qt, { size: 12 }),
                                (0, L.jsx)("span", {
                                  children:
                                    $a.length === 1
                                      ? `${$a[0].name}: ${$a[0].error || "Upload fallito"}`
                                      : `${$a.length} allegati non caricati. Riprova o rimuovili.`,
                                }),
                              ],
                            })
                          : null,
                      ],
                    })
                  : null,
                (0, L.jsxs)("div", {
                  className: "t3-tiptap-wrap",
                  children: [
                    yn
                      ? (0, L.jsx)("div", {
                          className: "t3-tiptap-placeholder",
                          "aria-hidden": "true",
                          children:
                            "Ask anything. @ files, $ skills, / commands",
                        })
                      : null,
                    (0, L.jsx)(bv, {
                      editor: ge,
                      className: "t3-tiptap-editor",
                    }),
                  ],
                }),
              ],
            }),
            (0, L.jsxs)("div", {
              "data-chat-composer-footer": "true",
              className: "t3-composer-footer",
              children: [
                (0, L.jsxs)("div", {
                  className: "t3-composer-footer-left",
                  children: [
                    (0, L.jsx)("button", {
                      type: "button",
                      className: `t3-composer-icon-pill ${he ? "is-open" : ""}`,
                      "aria-label": t3Label("Attach files or folders", "Allega file o cartelle"),
                      "aria-haspopup": "menu",
                      "aria-expanded": he,
                      onClick: () => {
                        let y = !he;
                        (Ct(), ce(y));
                      },
                      onContextMenu: (y) => {
                        y.preventDefault();
                        let k = !he;
                        (Ct(), ce(k));
                      },
                      children: (0, L.jsx)(Bs, { size: 15, strokeWidth: 1.75 }),
                    }),
                    !I &&
                      (0, L.jsx)("button", {
                        type: "button",
                        className: "t3-composer-icon-pill",
                        disabled: !x,
                        "aria-label": S ? t3Label("Cite selection", "Cita selezione") : t3Label("Cite active file", "Cita file attivo"),
                        onMouseDown: (y) => y.preventDefault(),
                        onClick: (y) =>
                          A(y.currentTarget.getBoundingClientRect()),
                        children: (0, L.jsx)(mr, {
                          size: 15,
                          strokeWidth: 1.75,
                        }),
                      }),
                  ],
                }),
                (0, L.jsxs)("div", {
                  className: "t3-composer-footer-right",
                  children: [
                    jn === "idle"
                      ? (0, L.jsxs)("div", {
                          className: "t3-composer-controls-group",
                          children: [
                            (0, L.jsxs)("button", {
                              type: "button",
                              className: `t3-composer-control-pill ${Fe ? "is-open" : ""}`,
                              "aria-label": `${Qe?.displayName || h.instanceId} \xB7 ${Ye?.name || h.model}`,
                              onClick: () => {
                                let y = !Fe;
                                (Ct(),
                                  y && h.instanceId && Fa(h.instanceId),
                                  Wt(y));
                              },
                              children: [
                                (0, L.jsx)(ed, {
                                  driverOrId: Qe?.driver || h.instanceId,
                                  size: 16,
                                }),
                                (0, L.jsx)("span", {
                                  className: "t3-control-label",
                                  children: am,
                                }),
                                Ol
                                  ? (0, L.jsx)("span", {
                                      className: "t3-control-sub",
                                      children: Ol,
                                    })
                                  : null,
                              ],
                            }),
                            m !== "full-access"
                              ? (0, L.jsxs)("button", {
                                  type: "button",
                                  className: `t3-composer-control-pill ${ao ? "is-open" : ""}`,
                                  "aria-label": `Permissions: ${nd[m]}`,
                                  onClick: () => {
                                    let y = !ao;
                                    (Ct(), Ki(y));
                                  },
                                  children: [
                                    (0, L.jsx)(hi, {
                                      size: 16,
                                      strokeWidth: 1.75,
                                    }),
                                    (0, L.jsx)("span", {
                                      className: "t3-control-label",
                                      children: nd[m],
                                    }),
                                  ],
                                })
                              : null,
                          ],
                        })
                      : null,
                    jn === "idle"
                      ? (0, L.jsx)("button", {
                          type: "button",
                          className: "t3-composer-icon-pill is-voice",
                          disabled: !v,
                          "aria-label": "Start voice input",
                          onClick: () => void om(),
                          children: (0, L.jsx)(Zc, {
                            size: 15,
                            strokeWidth: 1.75,
                          }),
                        })
                      : (0, L.jsxs)("div", {
                          className: "t3-voice-pill",
                          role: "status",
                          "aria-live": "polite",
                          children: [
                            (0, L.jsx)("button", {
                              type: "button",
                              className: "t3-composer-icon-pill",
                              "aria-label": "Cancel voice input",
                              onClick: Yi,
                              children: (0, L.jsx)(Pt, {
                                size: 14,
                                strokeWidth: 1.75,
                              }),
                            }),
                            jn === "recording"
                              ? (0, L.jsxs)("div", {
                                  className: "t3-voice-wave-wrap",
                                  children: [
                                    (0, L.jsx)("div", {
                                      className: "t3-voice-wave",
                                      "aria-hidden": "true",
                                      children: nm.map((y, k) =>
                                        (0, L.jsx)(
                                          "span",
                                          {
                                            className: "t3-voice-bar",
                                            style: {
                                              transform: `scaleY(${y})`,
                                            },
                                          },
                                          k,
                                        ),
                                      ),
                                    }),
                                    (0, L.jsx)("span", {
                                      className: "t3-voice-dot",
                                      "aria-hidden": "true",
                                    }),
                                    (0, L.jsx)("span", {
                                      className: "t3-voice-timer",
                                      children: RU(tm),
                                    }),
                                  ],
                                })
                              : (0, L.jsx)("span", {
                                  className: "t3-voice-status-text",
                                  children:
                                    jn === "preparing"
                                      ? "Preparing\u2026"
                                      : "Transcribing\u2026",
                                }),
                            (0, L.jsx)("button", {
                              type: "button",
                              className: "t3-composer-icon-pill is-confirm",
                              disabled: jn !== "recording",
                              "aria-label": "Finish voice input",
                              onClick: () => void Zi(),
                              children: (0, L.jsx)(kt, {
                                size: 14,
                                strokeWidth: 2,
                              }),
                            }),
                          ],
                        }),
                    g && !ld
                      ? (0, L.jsx)("button", {
                          type: "button",
                          className: "t3-send-circle-btn is-stop",
                          "aria-label": "Stop generation",
                          onClick: G,
                          children: (0, L.jsx)(Us, {
                            size: 12,
                            className: "t3-stop-square",
                            fill: "currentColor",
                          }),
                        })
                      : (0, L.jsxs)(L.Fragment, {
                          children: [
                            g
                              ? (0, L.jsx)("button", {
                                  type: "button",
                                  className:
                                    "t3-composer-icon-pill is-stop-inline",
                                  "aria-label": "Stop current run",
                                  onClick: G,
                                  children: (0, L.jsx)(Us, {
                                    size: 12,
                                    fill: "currentColor",
                                  }),
                                })
                              : null,
                            (0, L.jsx)("button", {
                              type: "button",
                              className: "t3-send-circle-btn",
                              disabled: !v || !ld || Rl || Se,
                              "aria-label": "Send message",
                              onClick: co,
                              children: (0, L.jsx)(mT, { size: 16 }),
                            }),
                          ],
                        }),
                  ],
                }),
              ],
            }),
          ],
        }),
        mt !== null && cd.length > 0
          ? (0, L.jsx)(r0, {
              images: cd,
              initialIndex: mt,
              rpc: s,
              returnFocusEl: ae.current,
              onClose: () => Nt(null),
            })
          : null,
        Re
          ? (0, L.jsx)(o0, {
              item: Re,
              rpc: s,
              returnFocusEl: ae.current,
              onClose: () => $(null),
            })
          : null,
      ],
    });
  });
var vl = se(vt()),
  xT = se(ai()),
  $i = se(ze());
function kT({ pending: t, onSave: e, onCancel: n }) {
  let [r, o] = (0, vl.useState)(t.citation.comment || ""),
    a = (0, vl.useRef)(null);
  return (
    (0, vl.useEffect)(() => {
      a.current?.querySelector("textarea")?.focus();
      let i = (l) => {
          a.current?.contains(l.target) || n();
        },
        s = (l) => {
          (l.key === "Escape" &&
            (l.preventDefault(), l.stopImmediatePropagation(), n()),
            (l.metaKey || l.ctrlKey) &&
              l.key === "Enter" &&
              (l.preventDefault(),
              l.stopImmediatePropagation(),
              a.current?.querySelector("[data-save-citation]")?.click()));
        };
      return (
        document.addEventListener("pointerdown", i, !0),
        window.addEventListener("keydown", s, !0),
        () => {
          (document.removeEventListener("pointerdown", i, !0),
            window.removeEventListener("keydown", s, !0));
        }
      );
    }, [n]),
    (0, xT.createPortal)(
      (0, $i.jsxs)("div", {
        ref: a,
        className: "t3-citation-comment",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Cite \u2014 optional comment",
        style: {
          left: Math.max(12, Math.min(t.left, window.innerWidth - 344)),
          top: Math.max(12, Math.min(t.top, window.innerHeight - 185)),
        },
        onKeyDown: (i) => {
          if (i.key !== "Tab") return;
          let s = Array.from(
              a.current?.querySelectorAll("textarea, button") || [],
            ),
            l = s.indexOf(document.activeElement);
          (i.preventDefault(),
            s[(l + (i.shiftKey ? -1 : 1) + s.length) % s.length]?.focus());
        },
        children: [
          (0, $i.jsx)("textarea", {
            "aria-label": "Add an optional comment",
            placeholder: "Add an optional comment...",
            value: r,
            maxLength: 8e3,
            onChange: (i) => o(i.target.value),
          }),
          (0, $i.jsxs)("div", {
            className: "t3-citation-comment-actions",
            children: [
              (0, $i.jsx)("button", {
                type: "button",
                onClick: n,
                children: "Cancel",
              }),
              (0, $i.jsx)("button", {
                type: "button",
                "data-save-citation": !0,
                className: "mod-cta",
                onClick: () => e(r.trim()),
                children: "Save",
              }),
            ],
          }),
        ],
      }),
      document.body,
    )
  );
}
var tt = se(ze()),
  ST = ({
    open: t,
    loading: e,
    error: n,
    rawDiff: r,
    files: o,
    vaultBridge: a,
    onClose: i,
  }) =>
    t
      ? (0, tt.jsxs)("div", {
          className: "t3-diff-drawer",
          children: [
            (0, tt.jsxs)("div", {
              className: "t3-diff-drawer-header",
              children: [
                (0, tt.jsxs)("div", {
                  className: "t3-diff-drawer-title",
                  children: [
                    (0, tt.jsx)(pi, { size: 14 }),
                    (0, tt.jsx)("span", { children: "Modifiche del thread" }),
                  ],
                }),
                (0, tt.jsx)("button", {
                  type: "button",
                  className: "t3-icon-btn",
                  onClick: i,
                  "aria-label": "Chiudi diff",
                  children: (0, tt.jsx)(Pt, { size: 14 }),
                }),
              ],
            }),
            (0, tt.jsxs)("div", {
              className: "t3-diff-drawer-body",
              children: [
                e
                  ? (0, tt.jsx)("div", {
                      className: "t3-empty-hint",
                      children: "Caricamento diff\u2026",
                    })
                  : null,
                n
                  ? (0, tt.jsx)("div", {
                      className: "t3-error-banner",
                      children: n,
                    })
                  : null,
                !e && !n && o.length === 0 && !r
                  ? (0, tt.jsx)("div", {
                      className: "t3-empty-hint",
                      children: "Nessuna modifica rilevata in questo thread.",
                    })
                  : null,
                o.map((s) =>
                  (0, tt.jsxs)(
                    "div",
                    {
                      className: "t3-activity-card is-file-change",
                      children: [
                        (0, tt.jsxs)("div", {
                          className: "t3-activity-header",
                          children: [
                            (0, tt.jsx)("span", {
                              className: "t3-activity-filename",
                              children: s.path,
                            }),
                            typeof s.additions == "number"
                              ? (0, tt.jsxs)("span", {
                                  className: "t3-diff-add",
                                  children: ["+", s.additions],
                                })
                              : null,
                            typeof s.deletions == "number"
                              ? (0, tt.jsxs)("span", {
                                  className: "t3-diff-del",
                                  children: ["-", s.deletions],
                                })
                              : null,
                            (0, tt.jsx)("span", {
                              className: "t3-activity-spacer",
                            }),
                            (0, tt.jsxs)("button", {
                              type: "button",
                              className: "t3-open-obsidian-btn",
                              onClick: () => void a.openInObsidian(s.path),
                              children: [
                                (0, tt.jsx)(Xr, { size: 11 }),
                                (0, tt.jsx)("span", { children: t3Label("Open", "Apri") }),
                              ],
                            }),
                          ],
                        }),
                        s.diff
                          ? (0, tt.jsx)("div", {
                              className: "t3-diff-viewer",
                              children: s.diff.split(/\r?\n/).map((l, u) => {
                                let c =
                                  l.startsWith("+") && !l.startsWith("+++")
                                    ? "is-add"
                                    : l.startsWith("-") && !l.startsWith("---")
                                      ? "is-del"
                                      : l.startsWith("@@")
                                        ? "is-hunk"
                                        : "";
                                return (0, tt.jsx)(
                                  "div",
                                  {
                                    className: `t3-diff-line ${c}`,
                                    children: l || " ",
                                  },
                                  u,
                                );
                              }),
                            })
                          : null,
                      ],
                    },
                    s.path,
                  ),
                ),
                o.length === 0 && r
                  ? (0, tt.jsx)("div", {
                      className: "t3-diff-viewer",
                      children: r.split(/\r?\n/).map((s, l) => {
                        let u =
                          s.startsWith("+") && !s.startsWith("+++")
                            ? "is-add"
                            : s.startsWith("-") && !s.startsWith("---")
                              ? "is-del"
                              : s.startsWith("@@")
                                ? "is-hunk"
                                : "";
                        return (0, tt.jsx)(
                          "div",
                          {
                            className: `t3-diff-line ${u}`,
                            children: s || " ",
                          },
                          l,
                        );
                      }),
                    })
                  : null,
              ],
            }),
          ],
        })
      : null;
var Tt = se(vt());
var B = se(ze());
function OU(t) {
  if (!t) return "";
  let e = Date.now() - Date.parse(t);
  if (Number.isNaN(e) || e < 0) return "";
  let n = Math.floor(e / 6e4);
  if (n < 1) return "now";
  if (n < 60) return `${n}m`;
  let r = Math.floor(n / 60);
  if (r < 24) return `${r}h`;
  let o = Math.floor(r / 24);
  return o < 7 ? `${o}d` : `${Math.floor(o / 7)}w`;
}
function PU(t) {
  if (!t) return "";
  let e = Date.parse(t);
  if (Number.isNaN(e)) return "";
  let n = new Date(e),
    r = new Date(),
    o = n.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return n.toDateString() === r.toDateString()
    ? o
    : n.toLocaleDateString([], { month: "short", day: "numeric" });
}
function DU(t = new Date()) {
  let e = [],
    n = new Date(t.getTime() + 36e5);
  e.push({
    id: "1h",
    label: "1 hour",
    whenLabel: n.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    snoozedUntil: n.toISOString(),
  });
  let r = new Date(t.getTime() + 3 * 60 * 60 * 1e3);
  e.push({
    id: "3h",
    label: "3 hours",
    whenLabel: r.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    snoozedUntil: r.toISOString(),
  });
  let o = new Date(t);
  (o.setHours(21, 0, 0, 0),
    o.getTime() > t.getTime() + 15 * 60 * 1e3 &&
      e.push({
        id: "tonight",
        label: "Tonight",
        whenLabel: o.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        snoozedUntil: o.toISOString(),
      }));
  let a = new Date(t);
  (a.setDate(a.getDate() + 1),
    a.setHours(9, 0, 0, 0),
    e.push({
      id: "tomorrow",
      label: "Tomorrow",
      whenLabel: "9:00 AM",
      snoozedUntil: a.toISOString(),
    }));
  let i = new Date(t),
    s = (8 - i.getDay()) % 7 || 7;
  return (
    i.setDate(i.getDate() + s),
    i.setHours(9, 0, 0, 0),
    e.push({
      id: "next-week",
      label: "Next week",
      whenLabel: i.toLocaleDateString([], {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      snoozedUntil: i.toISOString(),
    }),
    e
  );
}
function _U(t) {
  return (
    !!t.activeRunId ||
    t.activityRunStatus === "running" ||
    t.activityRunStatus === "starting" ||
    t.activityRunStatus === "preparing"
  );
}
function BU(t) {
  return t.activityRunStatus === "preparing"
    ? { label: "Setting up", tone: "is-info" }
    : t.activityRunStatus === "starting" ||
        t.activityRunStatus === "running" ||
        t.activeRunId
      ? { label: "Working", tone: "is-info" }
      : t.activityRunStatus === "waiting"
        ? { label: "Waiting", tone: "is-warning" }
        : t.lastError
          ? {
              label: t.lastErrorClass === "usage_limit" ? "Limited" : "Failed",
              tone:
                t.lastErrorClass === "usage_limit" ? "is-warning" : "is-error",
            }
          : null;
}
var wT = ({
  projects: t,
  threads: e,
  selectedProjectId: n,
  selectedThreadId: r,
  vaultBasePath: o,
  vaultName: a,
  connectionState: i,
  connectionError: s,
  serverOrigin: l,
  isDrawer: u = !1,
  canGoBack: c = !1,
  canGoForward: d = !1,
  undoNotice: f = null,
  onGoBack: p,
  onGoForward: h,
  onCloseDrawer: m,
  onSelectThread: b,
  onNewThread: g,
  onRegisterVaultProject: v,
  onSettleThread: x,
  onUnsettleThread: S,
  onSnoozeThread: I,
  onUnsnoozeThread: M,
  onOpenSettings: A,
  onOpenDiff: R,
  onReconnect: z,
}) => {
  let [P, Q] = (0, Tt.useState)(""),
    [ne, Ee] = (0, Tt.useState)(null),
    [G, fe] = (0, Tt.useState)(!1),
    [O, te] = (0, Tt.useState)(!1),
    [K, oe] = (0, Tt.useState)(!1),
    [be, ve] = (0, Tt.useState)(15),
    [Z, _e] = (0, Tt.useState)(null),
    [Be, Xe] = (0, Tt.useState)(null),
    [nn, Rn] = (0, Tt.useState)("2"),
    $e = (0, Tt.useRef)(null),
    On = (0, Tt.useRef)(null);
  (0, Tt.useEffect)(() => {
    if (!G && !Z) return;
    let V = (ee) => {
      (G && !$e.current?.contains(ee.target) && fe(!1),
        Z && !On.current?.contains(ee.target) && (_e(null), Xe(null)));
    };
    return (
      window.addEventListener("mousedown", V),
      () => window.removeEventListener("mousedown", V)
    );
  }, [G, Z]);
  let rt = Rr(o),
    yn = (0, Tt.useMemo)(() => {
      let V = new Map();
      for (let ee of t) V.set(ee.id, ee);
      return V;
    }, [t]),
    zr = (0, Tt.useMemo)(
      () => t.find((V) => !V.archivedAt && Rr(V.workspaceRoot) === rt) || null,
      [t, rt],
    ),
    bn = (0, Tt.useMemo)(() => t.filter((V) => !V.archivedAt), [t]),
    {
      activeThreads: He,
      snoozedThreads: Ne,
      settledThreads: Se,
    } = (0, Tt.useMemo)(() => {
      let V = P.trim().toLowerCase(),
        ee = Date.now(),
        Je = [],
        mt = [],
        Nt = [];
      for (let Re of e) {
        if (Re.archivedAt || (ne && Re.projectId !== ne)) continue;
        if (V) {
          let ae = yn.get(Re.projectId),
            he = (Re.title || "").toLowerCase().includes(V),
            ce = (ae?.title || "").toLowerCase().includes(V),
            Fe = (Re.branch || "").toLowerCase().includes(V);
          if (!he && !ce && !Fe) continue;
        }
        if (Re.settledOverride === "settled") {
          Nt.push(Re);
          continue;
        }
        let $ = Re.snoozedUntil ? Date.parse(Re.snoozedUntil) : Number.NaN;
        if (!Number.isNaN($) && $ > ee) {
          mt.push(Re);
          continue;
        }
        Je.push(Re);
      }
      return (
        Je.sort((Re, $) =>
          !!Re.pinnedAt != !!$.pinnedAt
            ? Re.pinnedAt
              ? -1
              : 1
            : ($.updatedAt || "").localeCompare(Re.updatedAt || ""),
        ),
        mt.sort((Re, $) =>
          (Re.snoozedUntil || "").localeCompare($.snoozedUntil || ""),
        ),
        Nt.sort((Re, $) =>
          ($.settledAt || $.updatedAt || "").localeCompare(
            Re.settledAt || Re.updatedAt || "",
          ),
        ),
        { activeThreads: Je, snoozedThreads: mt, settledThreads: Nt }
      );
    }, [e, P, ne, yn]),
    Mt = ne || n || zr?.id || bn[0]?.id || "",
    _ = (0, Tt.useMemo)(() => (Z ? DU(new Date()) : []), [Z]),
    ut = (V, ee, Je) => {
      let mt = yn.get(V.projectId),
        Nt = mt?.title || "Project",
        Re = V.id === r,
        $ = BU(V),
        ae = Z === V.id,
        he =
          ee === "active" && Je < 9
            ? `${process.platform === "darwin" ? "\u2318" : "Ctrl+"}${Je + 1}`
            : null;
      return (0, B.jsx)(
        "li",
        {
          className: "t3-thread-item",
          children: (0, B.jsxs)("div", {
            role: "button",
            tabIndex: 0,
            "data-testid": "sidebar-row-card",
            "aria-current": Re ? "page" : void 0,
            className: `t3-thread-card ${Re ? "is-active" : ""} ${ae ? "has-open-menu" : ""}`,
            onClick: () => {
              (b(V), m?.());
            },
            onKeyDown: (ce) => {
              (ce.key === "Enter" || ce.key === " ") &&
                (ce.preventDefault(), b(V), m?.());
            },
            children: [
              (0, B.jsxs)("div", {
                className: "t3-thread-card-top",
                children: [
                  (0, B.jsx)(td, {
                    projectName: Nt,
                    projectIcon: mt?.projectIcon,
                    size: 16,
                  }),
                  (0, B.jsx)("span", {
                    className: "t3-thread-project-name",
                    children: Nt,
                  }),
                  $
                    ? (0, B.jsx)("span", {
                        className: `t3-thread-inline-status ${$.tone}`,
                        children: $.label,
                      })
                    : null,
                  (0, B.jsxs)("div", {
                    className: "t3-thread-right-slot",
                    ref: ae ? On : void 0,
                    children: [
                      (0, B.jsx)("span", {
                        className: "t3-thread-resting-meta",
                        children:
                          ee === "snoozed"
                            ? (0, B.jsxs)("span", {
                                className: "t3-thread-wake-label",
                                children: [
                                  (0, B.jsx)(Bc, {
                                    size: 11,
                                    strokeWidth: 1.75,
                                  }),
                                  (0, B.jsx)("span", {
                                    children: PU(V.snoozedUntil),
                                  }),
                                ],
                              })
                            : he
                              ? (0, B.jsx)("kbd", {
                                  className: "t3-shortcut-kbd",
                                  children: he,
                                })
                              : (0, B.jsx)("span", {
                                  className: "t3-thread-time-label",
                                  children: OU(
                                    (ee === "settled" && V.settledAt) ||
                                      V.updatedAt,
                                  ),
                                }),
                      }),
                      (0, B.jsx)("span", {
                        className: "t3-thread-hover-actions",
                        children:
                          ee === "active"
                            ? (0, B.jsxs)(B.Fragment, {
                                children: [
                                  (0, B.jsx)("button", {
                                    type: "button",
                                    className: "t3-row-action-btn",
                                    "aria-label": "Snooze thread",
                                    onClick: (ce) => {
                                      (ce.stopPropagation(),
                                        Xe(null),
                                        _e((Fe) =>
                                          Fe === V.id ? null : V.id,
                                        ));
                                    },
                                    children: (0, B.jsx)(qc, {
                                      size: 12,
                                      strokeWidth: 1.75,
                                    }),
                                  }),
                                  (0, B.jsx)("button", {
                                    type: "button",
                                    className: "t3-row-action-btn is-settle",
                                    "aria-label": "Settle thread",
                                    onClick: (ce) => {
                                      (ce.stopPropagation(), _e(null), x(V));
                                    },
                                    children: (0, B.jsx)(kt, {
                                      size: 12,
                                      strokeWidth: 2,
                                    }),
                                  }),
                                ],
                              })
                            : ee === "snoozed"
                              ? (0, B.jsx)("button", {
                                  type: "button",
                                  className: "t3-row-action-btn",
                                  "aria-label": "Wake thread now",
                                  onClick: (ce) => {
                                    (ce.stopPropagation(), M(V));
                                  },
                                  children: (0, B.jsx)(_c, {
                                    size: 12,
                                    strokeWidth: 1.75,
                                  }),
                                })
                              : (0, B.jsx)("button", {
                                  type: "button",
                                  className: "t3-row-action-btn",
                                  "aria-label": "Un-settle thread",
                                  onClick: (ce) => {
                                    (ce.stopPropagation(), S(V));
                                  },
                                  children: (0, B.jsx)(iu, {
                                    size: 12,
                                    strokeWidth: 1.75,
                                  }),
                                }),
                      }),
                      ae
                        ? (0, B.jsx)("div", {
                            className: "t3-snooze-popover",
                            role: "menu",
                            onClick: (ce) => ce.stopPropagation(),
                            children:
                              Be === V.id
                                ? (0, B.jsxs)("form", {
                                    className: "t3-snooze-custom-form",
                                    onSubmit: (ce) => {
                                      ce.preventDefault();
                                      let Fe = Number.parseFloat(nn);
                                      if (!Number.isFinite(Fe) || Fe <= 0)
                                        return;
                                      let Wt = new Date(
                                        Date.now() + Fe * 3600 * 1e3,
                                      ).toISOString();
                                      (_e(null), Xe(null), I(V, Wt));
                                    },
                                    children: [
                                      (0, B.jsx)("label", {
                                        children: "Snooze for (hours):",
                                      }),
                                      (0, B.jsxs)("div", {
                                        className: "t3-snooze-custom-row",
                                        children: [
                                          (0, B.jsx)("input", {
                                            type: "number",
                                            min: "0.25",
                                            step: "0.5",
                                            autoFocus: !0,
                                            value: nn,
                                            onChange: (ce) =>
                                              Rn(ce.target.value),
                                          }),
                                          (0, B.jsx)("button", {
                                            type: "submit",
                                            className: "t3-btn is-primary",
                                            children: "OK",
                                          }),
                                        ],
                                      }),
                                    ],
                                  })
                                : (0, B.jsxs)(B.Fragment, {
                                    children: [
                                      _.map((ce) =>
                                        (0, B.jsxs)(
                                          "button",
                                          {
                                            type: "button",
                                            className: "t3-popover-item",
                                            onClick: () => {
                                              (_e(null), I(V, ce.snoozedUntil));
                                            },
                                            children: [
                                              (0, B.jsx)("span", {
                                                children: ce.label,
                                              }),
                                              (0, B.jsx)("span", {
                                                className: "t3-popover-hint",
                                                children: ce.whenLabel,
                                              }),
                                            ],
                                          },
                                          ce.id,
                                        ),
                                      ),
                                      (0, B.jsx)("div", {
                                        className: "t3-popover-sep",
                                      }),
                                      (0, B.jsx)("button", {
                                        type: "button",
                                        className: "t3-popover-item",
                                        onClick: () => Xe(V.id),
                                        children: (0, B.jsx)("span", {
                                          children: "Custom\u2026",
                                        }),
                                      }),
                                    ],
                                  }),
                          })
                        : null,
                    ],
                  }),
                ],
              }),
              (0, B.jsxs)("div", {
                className: "t3-thread-card-bottom",
                children: [
                  (0, B.jsxs)("span", {
                    className: `t3-thread-card-title ${_U(V) ? "is-working" : ""}`,
                    children: [
                      V.pinnedAt
                        ? (0, B.jsx)(mi, {
                            size: 11,
                            strokeWidth: 1.75,
                            className: "t3-pin-icon",
                          })
                        : null,
                      V.title || "New thread",
                    ],
                  }),
                  (0, B.jsx)("span", {
                    className: "t3-thread-card-provider",
                    children: (0, B.jsx)(ed, {
                      driverOrId: V.modelSelection?.instanceId,
                      size: 13,
                    }),
                  }),
                ],
              }),
            ],
          }),
        },
        V.id,
      );
    };
  return (0, B.jsxs)("aside", {
    className: `t3-sidebar ${u ? "is-drawer" : ""}`,
    children: [
      (0, B.jsxs)("div", {
        className: "t3-sidebar-header",
        children: [
          (0, B.jsxs)("div", {
            className: "t3-sidebar-chrome-top",
            children: [
              (0, B.jsxs)("div", {
                className: "t3-sidebar-chrome-left",
                children: [
                  m
                    ? (0, B.jsx)("button", {
                        type: "button",
                        className: "t3-icon-btn",
                        "aria-label": "Hide sidebar",
                        onClick: m,
                        children: (0, B.jsx)(ya, {
                          size: 15,
                          strokeWidth: 1.75,
                        }),
                      })
                    : null,
                  (0, B.jsxs)("div", {
                    className: "t3-sidebar-brand",
                    children: [
                      (0, B.jsx)(hT, {
                        size: 13,
                        className: "t3-sidebar-wordmark",
                      }),
                      (0, B.jsx)("span", {
                        className: "t3-sidebar-brand-tag",
                        children: "Code",
                      }),
                    ],
                  }),
                ],
              }),
              (0, B.jsxs)("div", {
                className: "t3-sidebar-nav-arrows",
                children: [
                  (0, B.jsx)("button", {
                    type: "button",
                    className: "t3-icon-btn",
                    disabled: !c,
                    "aria-label": "Previous thread",
                    onClick: p,
                    children: (0, B.jsx)(ui, { size: 14, strokeWidth: 1.75 }),
                  }),
                  (0, B.jsx)("button", {
                    type: "button",
                    className: "t3-icon-btn",
                    disabled: !d,
                    "aria-label": "Next thread",
                    onClick: h,
                    children: (0, B.jsx)(Uc, { size: 14, strokeWidth: 1.75 }),
                  }),
                ],
              }),
            ],
          }),
          (0, B.jsxs)("div", {
            className: "t3-sidebar-search-row",
            children: [
              (0, B.jsxs)("div", {
                className: "t3-search-box",
                children: [
                  (0, B.jsx)(Dr, {
                    size: 14,
                    strokeWidth: 1.75,
                    className: "t3-search-icon",
                  }),
                  (0, B.jsx)("input", {
                    type: "search",
                    placeholder: "Search",
                    "aria-label": "Search threads",
                    value: P,
                    onChange: (V) => Q(V.target.value),
                  }),
                  P
                    ? (0, B.jsx)("button", {
                        type: "button",
                        className: "t3-search-clear",
                        "aria-label": "Clear search",
                        onClick: () => Q(""),
                        children: (0, B.jsx)(Pt, {
                          size: 12,
                          strokeWidth: 1.75,
                        }),
                      })
                    : null,
                ],
              }),
              (0, B.jsxs)("div", {
                className: "t3-sidebar-toolbar-btns",
                ref: $e,
                children: [
                  (0, B.jsx)("button", {
                    type: "button",
                    className: `t3-icon-btn ${ne ? "is-active" : ""}`,
                    "aria-label": ne
                      ? `Filtro: ${yn.get(ne)?.title || "Project"}`
                      : "Filter threads by project",
                    onClick: () => fe((V) => !V),
                    children: (0, B.jsx)(Qc, { size: 15, strokeWidth: 1.75 }),
                  }),
                  !zr && o && i === "connected"
                    ? (0, B.jsx)("button", {
                        type: "button",
                        className: "t3-icon-btn",
                        "aria-label": `Collega Vault "${a}"`,
                        onClick: v,
                        children: (0, B.jsx)(jc, {
                          size: 15,
                          strokeWidth: 1.75,
                        }),
                      })
                    : null,
                  Mt
                    ? (0, B.jsx)("button", {
                        type: "button",
                        className: "t3-icon-btn",
                        "aria-label": "New thread",
                        onClick: () => {
                          (g(Mt), m?.());
                        },
                        children: (0, B.jsx)(Yt, {
                          size: 15,
                          strokeWidth: 1.75,
                        }),
                      })
                    : null,
                  G
                    ? (0, B.jsxs)("div", {
                        className: "t3-filter-popover",
                        role: "menu",
                        children: [
                          (0, B.jsxs)("button", {
                            type: "button",
                            className: `t3-popover-item ${ne ? "" : "is-selected"}`,
                            onClick: () => {
                              (Ee(null), fe(!1));
                            },
                            children: [
                              (0, B.jsx)("span", { children: "All projects" }),
                              ne
                                ? null
                                : (0, B.jsx)(kt, {
                                    size: 13,
                                    className: "ms-auto",
                                  }),
                            ],
                          }),
                          (0, B.jsx)("div", { className: "t3-popover-sep" }),
                          bn.map((V) =>
                            (0, B.jsxs)(
                              "button",
                              {
                                type: "button",
                                className: `t3-popover-item ${ne === V.id ? "is-selected" : ""}`,
                                onClick: () => {
                                  (Ee(V.id), fe(!1));
                                },
                                children: [
                                  (0, B.jsx)(td, {
                                    projectName: V.title,
                                    projectIcon: V.projectIcon,
                                    size: 14,
                                  }),
                                  (0, B.jsx)("span", {
                                    className: "t3-truncate",
                                    children: V.title,
                                  }),
                                  ne === V.id
                                    ? (0, B.jsx)(kt, {
                                        size: 13,
                                        className: "ms-auto",
                                      })
                                    : null,
                                ],
                              },
                              V.id,
                            ),
                          ),
                        ],
                      })
                    : null,
                ],
              }),
            ],
          }),
        ],
      }),
      (0, B.jsx)("div", {
        className: "t3-sidebar-scroll",
        children:
          He.length === 0 && Ne.length === 0 && Se.length === 0
            ? (0, B.jsx)("div", {
                className: "t3-empty-hint",
                children:
                  i === "connected"
                    ? "No threads found"
                    : "Connecting to T3 Code\u2026",
              })
            : (0, B.jsxs)("ul", {
                className: "t3-inbox-list",
                children: [
                  He.map((V, ee) => ut(V, "active", ee)),
                  Ne.length > 0
                    ? (0, B.jsxs)("li", {
                        className: "t3-shelf-group is-bottom-push",
                        children: [
                          (0, B.jsxs)("button", {
                            type: "button",
                            className: "t3-shelf-header",
                            "aria-expanded": O,
                            onClick: () => te((V) => !V),
                            children: [
                              (0, B.jsx)("span", { children: "Snoozed" }),
                              (0, B.jsxs)("span", {
                                className: "t3-shelf-right",
                                children: [
                                  (0, B.jsx)("span", {
                                    className: "t3-shelf-count",
                                    children: Ne.length,
                                  }),
                                  (0, B.jsx)(Cn, {
                                    size: 13,
                                    strokeWidth: 1.75,
                                    className: `t3-shelf-chevron ${O ? "is-open" : ""}`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          O
                            ? (0, B.jsx)("ul", {
                                className: "t3-shelf-list",
                                children: Ne.map((V, ee) =>
                                  ut(V, "snoozed", ee),
                                ),
                              })
                            : null,
                        ],
                      })
                    : null,
                  Se.length > 0
                    ? (0, B.jsxs)("li", {
                        className: `t3-shelf-group ${Ne.length === 0 ? "is-bottom-push" : ""}`,
                        children: [
                          (0, B.jsxs)("button", {
                            type: "button",
                            className: "t3-shelf-header",
                            "aria-expanded": K,
                            onClick: () => oe((V) => !V),
                            children: [
                              (0, B.jsx)("span", { children: "Settled" }),
                              (0, B.jsxs)("span", {
                                className: "t3-shelf-right",
                                children: [
                                  (0, B.jsx)("span", {
                                    className: "t3-shelf-count",
                                    children: Se.length,
                                  }),
                                  (0, B.jsx)(Cn, {
                                    size: 13,
                                    strokeWidth: 1.75,
                                    className: `t3-shelf-chevron ${K ? "is-open" : ""}`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          K
                            ? (0, B.jsxs)("ul", {
                                className: "t3-shelf-list",
                                children: [
                                  Se.slice(0, be).map((V, ee) =>
                                    ut(V, "settled", ee),
                                  ),
                                  Se.length > be
                                    ? (0, B.jsx)("li", {
                                        children: (0, B.jsxs)("button", {
                                          type: "button",
                                          className: "t3-shelf-more-btn",
                                          onClick: () => ve((V) => V + 15),
                                          children: [
                                            "Show ",
                                            Math.min(15, Se.length - be),
                                            " more",
                                          ],
                                        }),
                                      })
                                    : null,
                                ],
                              })
                            : null,
                        ],
                      })
                    : null,
                ],
              }),
      }),
      f
        ? (0, B.jsxs)("div", {
            className: "t3-sidebar-undo",
            children: [
              (0, B.jsx)("span", { children: f.label }),
              (0, B.jsx)("button", {
                type: "button",
                onClick: f.onUndo,
                children: "Undo",
              }),
            ],
          })
        : null,
      (0, B.jsxs)("div", {
        className: "t3-sidebar-footer",
        children: [
          (0, B.jsxs)("div", {
            className: "t3-footer-icon-group",
            children: [
              (0, B.jsx)("button", {
                type: "button",
                className: "t3-icon-btn",
                "aria-label": "Impostazioni plugin T3 Code",
                onClick: A,
                children: (0, B.jsx)(nu, { size: 15, strokeWidth: 1.75 }),
              }),
              (0, B.jsx)("button", {
                type: "button",
                className: "t3-icon-btn",
                "aria-label": "Modifiche del thread (Diff)",
                disabled: !r,
                onClick: () => {
                  (R(), m?.());
                },
                children: (0, B.jsx)(Gc, { size: 15, strokeWidth: 1.75 }),
              }),
            ],
          }),
          (0, B.jsxs)("button", {
            type: "button",
            className: "t3-icon-btn t3-footer-refresh",
            "aria-label":
              i === "connected"
                ? `Connesso (${l?.replace(/^https?:\/\//, "") || "127.0.0.1:3773"}) \u2014 Clicca per riconnettere`
                : s || "Riconnetti engine T3 Code",
            onClick: z,
            children: [
              (0, B.jsx)("span", { className: `t3-conn-dot-mini is-${i}` }),
              (0, B.jsx)(In, { size: 14, strokeWidth: 1.75 }),
            ],
          }),
        ],
      }),
    ],
  });
};
var no = se(vt());
var wt = se(ze());
function CT({ projects: t, currentId: e, onSelect: n, onClose: r }) {
  let [o, a] = (0, no.useState)(""),
    [i, s] = (0, no.useState)(0),
    l = (0, no.useRef)(null),
    u = (0, no.useMemo)(
      () =>
        t
          .filter((c) => !c.archivedAt)
          .sort((c, d) => +(d.id === e) - +(c.id === e))
          .filter((c) =>
            `${c.title} ${c.workspaceRoot}`
              .toLocaleLowerCase()
              .includes(o.toLocaleLowerCase()),
          ),
      [t, e, o],
    );
  return (
    (0, no.useEffect)(() => {
      let c = document.activeElement;
      return (l.current?.querySelector("input")?.focus(), () => c?.focus());
    }, []),
    (0, no.useEffect)(() => {
      l.current
        ?.querySelector('[aria-selected="true"]')
        ?.scrollIntoView({ block: "nearest" });
    }, [i]),
    (0, wt.jsx)("div", {
      className: "t3-project-picker-backdrop",
      onMouseDown: r,
      children: (0, wt.jsxs)("div", {
        className: "t3-project-picker",
        ref: l,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "New thread \u2014 choose project",
        onMouseDown: (c) => c.stopPropagation(),
        onKeyDown: (c) => {
          if (!c.nativeEvent.isComposing) {
            if ((c.metaKey || c.ctrlKey) && /^[1-9]$/.test(c.key)) {
              (c.preventDefault(), c.stopPropagation());
              let d = u[Number(c.key) - 1];
              d && n(d.id);
              return;
            }
            if (c.key === "Tab") {
              let d = Array.from(
                  l.current?.querySelectorAll("input, button") || [],
                ),
                f = d.indexOf(document.activeElement);
              d.length &&
                (c.preventDefault(),
                d[(f + (c.shiftKey ? -1 : 1) + d.length) % d.length].focus());
            }
            (c.key === "Escape" &&
              (c.preventDefault(), c.stopPropagation(), r()),
              (c.key === "ArrowDown" || c.key === "ArrowUp") &&
                (c.preventDefault(),
                s((d) =>
                  u.length
                    ? (d + (c.key === "ArrowDown" ? 1 : -1) + u.length) %
                      u.length
                    : 0,
                )),
              c.key === "Enter" && u[i] && (c.preventDefault(), n(u[i].id)));
          }
        },
        children: [
          (0, wt.jsxs)("div", {
            className: "t3-project-picker-search",
            children: [
              (0, wt.jsx)(ui, { size: 16 }),
              (0, wt.jsx)("input", {
                role: "combobox",
                "aria-label": "Search projects",
                "aria-controls": "t3-project-options",
                "aria-expanded": "true",
                "aria-activedescendant": u[i] ? `project-${u[i].id}` : void 0,
                placeholder: "Search...",
                value: o,
                onChange: (c) => {
                  (a(c.target.value), s(0));
                },
              }),
            ],
          }),
          (0, wt.jsx)("div", {
            className: "t3-project-picker-label",
            children: "Projects",
          }),
          (0, wt.jsxs)("div", {
            id: "t3-project-options",
            role: "listbox",
            className: "t3-project-picker-options",
            children: [
              u.map((c, d) =>
                (0, wt.jsxs)(
                  "button",
                  {
                    id: `project-${c.id}`,
                    role: "option",
                    "aria-selected": d === i,
                    className: `t3-project-picker-row ${d === i ? "is-selected" : ""}`,
                    onMouseEnter: () => s(d),
                    onClick: () => n(c.id),
                    children: [
                      (0, wt.jsx)(td, {
                        projectName: c.title,
                        projectIcon: c.projectIcon,
                        size: 18,
                      }),
                      (0, wt.jsxs)("span", {
                        children: [
                          (0, wt.jsx)("strong", { children: c.title }),
                          (0, wt.jsxs)("small", {
                            children: [
                              c.id === e ? "Current \xB7 " : "",
                              "Local \xB7 ",
                              c.workspaceRoot,
                            ],
                          }),
                        ],
                      }),
                      d < 9
                        ? (0, wt.jsxs)("kbd", {
                            children: [
                              process.platform === "darwin"
                                ? "\u2318"
                                : "Ctrl+",
                              d + 1,
                            ],
                          })
                        : null,
                    ],
                  },
                  c.id,
                ),
              ),
              u.length
                ? null
                : (0, wt.jsxs)("div", {
                    className: "t3-model-empty",
                    children: [
                      (0, wt.jsx)(Dr, { size: 16 }),
                      " No matching projects.",
                    ],
                  }),
            ],
          }),
          (0, wt.jsxs)("div", {
            className: "t3-project-picker-footer",
            children: [
              (0, wt.jsx)("kbd", { children: "\u2191" }),
              (0, wt.jsx)("kbd", { children: "\u2193" }),
              " Navigate ",
              (0, wt.jsx)("kbd", { children: "Enter" }),
              " Select ",
              (0, wt.jsx)("kbd", { children: "Esc" }),
              " Close",
            ],
          }),
        ],
      }),
    })
  );
}
var Il = se(vt());
var DM = require("node:path");
var OM = se(RM(), 1);
var b0 = OM.default;
var Qh = se(vt()),
  Vi = require("obsidian");
var _M = se(ze()),
  V5 =
    /^(?:[a-zA-Z0-9._-]+(?:[/\\][a-zA-Z0-9._\s-]+)+|[a-zA-Z0-9._\s-]+\.(?:md|ts|tsx|js|jsx|py|json|css|html|tex|pdf))$/i,
  PM = `Apri in Obsidian (${process.platform === "darwin" ? "Cmd" : "Ctrl"}+click: nuova scheda)`;
function j5(t, e, n) {
  let r = new Map();
  for (let u of e) {
    if (u.kind !== "mention" || !u.path) continue;
    let c = n.toVaultRelativePath(u.path);
    (c && r.set(c, u.path), r.set(u.path, u.path));
  }
  if (!r.size) return;
  let o = [...r.keys()].sort((u, c) => c.length - u.length),
    a = (u) => u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    i = new RegExp(`(?<![\\w@])@(${o.map(a).join("|")})(?![\\w/])`, "g"),
    s = t.ownerDocument.createTreeWalker(t, NodeFilter.SHOW_TEXT),
    l = [];
  for (; s.nextNode();) {
    let u = s.currentNode;
    u.parentElement?.closest("a, button, code, pre") || l.push(u);
  }
  for (let u of l) {
    let c = [...u.data.matchAll(i)];
    if (!c.length) continue;
    let d = t.ownerDocument.createDocumentFragment(),
      f = 0;
    for (let p of c) {
      let h = p.index ?? 0,
        m = r.get(p[1]),
        b = xa(m);
      d.append(u.data.slice(f, h));
      let g = t.ownerDocument.createElement("button");
      ((g.type = "button"),
        (g.className = `t3-inline-file-mention t3-file-mention is-${b.kind}`));
      let v = t.ownerDocument.createElement("span");
      ((v.className = "t3-file-symbol"),
        v.setAttribute("aria-hidden", "true"),
        (0, Vi.setIcon)(v, b.icon));
      let x = t.ownerDocument.createElement("span");
      ((x.textContent = `@${b.name}`), g.append(v, x), (g.title = m));
      let S = t.ownerDocument.createElement("small");
      ((S.textContent = m),
        x.append(S),
        g.addEventListener("click", (I) => {
          n.openInObsidian(m, { newLeaf: I.metaKey || I.ctrlKey });
        }),
        d.append(g),
        (f = h + p[0].length));
    }
    (d.append(u.data.slice(f)), u.replaceWith(d));
  }
}
function K5(t, e, n, r, o, a, i, s, l, u) {
  (a &&
    i &&
    t.querySelectorAll("a").forEach((c) => {
      let d = c.dataset.href || c.getAttribute("href") || "";
      if (
        !/\.html?(?:[?#].*)?$/i.test(d) ||
        (!Kr(d) && /^(?!file:)[a-z][a-z\d+.-]*:/i.test(d))
      )
        return;
      let f = t.ownerDocument.createElement("details");
      f.className = "t3-html-disclosure";
      let p = t.ownerDocument.createElement("summary");
      ((p.textContent = `Anteprima HTML \xB7 ${c.textContent || d}`),
        f.append(p),
        (c.closest("p") || c).after(f));
      let m = !1,
        b = t.ownerDocument.createElement("p");
      f.addEventListener("toggle", async () => {
        if (!(!f.open || m || f.querySelector("iframe"))) {
          ((m = !0), (b.textContent = t3Label("Loading...", "Caricamento\u2026")), f.append(b));
          try {
            let g = Pc(d.split(/[?#]/, 1)[0]),
              v = await a.fetchChatMedia(i, g, s, 2097152);
            if (s.aborted) return;
            b.replaceWith(
              Fh(
                t.ownerDocument,
                new TextDecoder().decode(v),
                p.textContent || "Anteprima HTML",
              ),
            );
          } catch {
            s.aborted ||
              (b.textContent =
                "Anteprima non disponibile. Il file deve essere accessibile al progetto T3.");
          } finally {
            m = !1;
          }
        }
      });
    }),
    t.querySelectorAll("a").forEach((c) => {
      let d = c.getAttribute("href") || "",
        f = d.match(/^t3-thread:\/\/(?:v2\/([^/]+)\/|v1\/)(.+)$/);
      if (f && u) {
        (c.classList.add("t3-thread-reference"),
          c.setAttribute(
            "aria-label",
            `Apri conversazione: ${c.textContent || f[2]}`,
          ));
        let m = c.ownerDocument.createElement("span");
        ((m.className = "t3-file-symbol"),
          m.setAttribute("aria-hidden", "true"),
          (0, Vi.setIcon)(m, "message-square"),
          c.prepend(m),
          c.addEventListener("click", (b) => {
            (b.preventDefault(), b.stopPropagation(), u(f[2], f[1]));
          }));
        return;
      }
      let p = iT(d);
      if (p) {
        let m = document.createElement("span");
        m.className = "t3-assistant-quote-wrap";
        let b = document.createElement("button");
        ((b.type = "button"),
          (b.className = "t3-assistant-quote"),
          b.setAttribute("aria-expanded", "false"));
        let g = (p.comment || p.text).replace(/\s+/g, " ");
        (b.setAttribute("aria-label", `Assistant quote: ${g}`),
          (b.textContent = g.length > 80 ? `${g.slice(0, 80)}\u2026` : g));
        let v = document.createElement("span");
        ((v.className = "t3-assistant-quote-details"), (v.hidden = !0));
        let x = document.createElement("q");
        if (((x.textContent = p.text), v.appendChild(x), p.comment)) {
          let S = document.createElement("span");
          ((S.textContent = ` \u2014 ${p.comment}`), v.appendChild(S));
        }
        (b.addEventListener("click", (S) => {
          (S.preventDefault(), S.stopPropagation());
          let I = v.hidden;
          ((v.hidden = !I),
            b.setAttribute("aria-expanded", I ? "true" : "false"));
        }),
          m.append(b, v),
          c.replaceWith(m));
        return;
      }
      if (c.classList.contains("internal-link")) {
        let m = c.getAttribute("data-href") || d;
        (c.addEventListener("click", (b) => {
          (b.preventDefault(),
            b.stopPropagation(),
            n.openInObsidian(m, { newLeaf: b.metaKey || b.ctrlKey }));
        }),
          c.addEventListener("mouseover", (b) => {
            n.triggerHoverPreview(b, c, m, r);
          }));
        return;
      }
      if (c.classList.contains("tag")) {
        let m = c.getAttribute("href") || c.textContent || "";
        c.addEventListener("click", (b) => {
          (b.preventDefault(),
            b.stopPropagation(),
            n.openInObsidian(m, { newLeaf: b.metaKey || b.ctrlKey }));
        });
        return;
      }
      if (
        !(/^https?:\/\//i.test(d) || /^mailto:/i.test(d)) &&
        !d.startsWith("#") &&
        d.length > 0
      ) {
        let m = d;
        try {
          m = decodeURIComponent(d);
        } catch {}
        (c.classList.add("t3-md-filelink"),
          c.setAttribute("aria-label", PM),
          c.addEventListener("click", (b) => {
            (b.preventDefault(),
              b.stopPropagation(),
              n.openInObsidian(d, { newLeaf: b.metaKey || b.ctrlKey }));
          }),
          c.addEventListener("mouseover", (b) => {
            n.triggerHoverPreview(b, c, m, r);
          }));
      }
    }),
    t.querySelectorAll("code").forEach((c) => {
      if (c.closest("pre")) return;
      let d = (c.textContent || "").trim();
      if (!d || d.length > 1024) return;
      let f = n.parseTarget(d);
      if (f.kind !== "path") return;
      let p = f.pathOrLink,
        h = (0, DM.isAbsolute)(p) || Kr(p);
      if (!h && !V5.test(p)) return;
      let m = n.toVaultRelativePath(p),
        b =
          m !== null &&
          (e.vault.getAbstractFileByPath(m) !== null ||
            e.metadataCache.getFirstLinkpathDest(p.replace(/\.md$/i, ""), o) !==
              null);
      (!b && !h) ||
        (c.classList.add("t3-code-file-link"),
        c.setAttribute("role", "button"),
        (c.tabIndex = 0),
        c.setAttribute("aria-label", PM),
        c.addEventListener("click", (g) => {
          (g.preventDefault(),
            g.stopPropagation(),
            n.openInObsidian(d, { newLeaf: g.metaKey || g.ctrlKey }));
        }),
        b &&
          c.addEventListener("mouseover", (g) => {
            n.triggerHoverPreview(g, c, m || p, r);
          }));
    }),
    t.querySelectorAll("pre > code").forEach((c) => {
      let d = c.parentElement;
      d.classList.add("t3-editor-code");
      let f = Array.from(c.classList)
        .concat(Array.from(d.classList))
        .find((p) => p.startsWith("language-"))
        ?.slice(9);
      if (f && /^(html|htm)$/i.test(f) && c.textContent?.trim()) {
        let p = t.ownerDocument.createElement("details");
        p.className = "t3-html-disclosure";
        let h = t.ownerDocument.createElement("summary");
        ((h.textContent = "Anteprima HTML"), p.append(h));
        let m = c.textContent;
        (p.addEventListener("toggle", () => {
          p.open &&
            !p.querySelector("iframe") &&
            p.append(Fh(t.ownerDocument, m, "Anteprima HTML del messaggio"));
        }),
          d.before(p));
      }
      !f ||
        !b0.getLanguage(f) ||
        c.childElementCount ||
        (c.innerHTML = b0.highlight(c.textContent ?? "", {
          language: f,
          ignoreIllegals: !0,
        }).value);
    }),
    t.querySelectorAll("table").forEach((c) => {
      if (c.parentElement?.classList.contains("t3-md-table-wrap")) return;
      let d = document.createElement("div");
      ((d.className = "t3-md-table-wrap"), c.replaceWith(d), d.appendChild(c));
    }),
    t.querySelectorAll("img").forEach((c) => {
      let d = c.getAttribute("src") || "";
      if (!d || /^(?:https?:|data:|blob:|app:)/i.test(d) || !a || !i) return;
      let f = d;
      try {
        f = Pc(d);
      } catch {}
      ((c.style.maxWidth = "100%"),
        (c.style.height = "auto"),
        a
          .fetchChatMedia(i, f, s)
          .then((p) => {
            if (s.aborted) return;
            let h = URL.createObjectURL(new Blob([new Uint8Array(p)]));
            (l.push(h), (c.src = h));
          })
          .catch(() => {}));
    }));
}
var Cl = ({
  app: t,
  rpc: e,
  threadId: n,
  vaultBridge: r,
  markdown: o,
  fileMentions: a,
  onOpenThreadReference: i,
  streaming: s = !1,
  className: l = "",
}) => {
  let u = (0, Qh.useRef)(null);
  return (
    (0, Qh.useEffect)(() => {
      let c = u.current;
      if (!c) return;
      let d = !1,
        f = new AbortController(),
        p = [],
        h = null,
        m = async () => {
          let v = document.createElement("div"),
            x = new Vi.Component();
          x.load();
          let S = r.getLastMarkdownFile()?.path || "";
          if (/^\s*(?:<!doctype\s+html\b|<html[\s>])/i.test(o)) {
            (x.unload(),
              d ||
                c.replaceChildren(
                  Fh(c.ownerDocument, o, "Anteprima HTML del messaggio"),
                ));
            return;
          }
          try {
            await Vi.MarkdownRenderer.render(t, o || "", v, S, x);
          } catch {
            (x.unload(), d || (c.textContent = o));
            return;
          }
          if (d) {
            x.unload();
            return;
          }
          try {
            (K5(v, t, r, x, S, e, n, f.signal, p, i), a && j5(v, a, r));
          } catch (I) {
            console.warn("T3 Code: decorazione Markdown incompleta", I);
          }
          ((h = x), c.replaceChildren(...Array.from(v.childNodes)));
        },
        b = s ? 45 : 0,
        g = window.setTimeout(() => {
          m();
        }, b);
      return () => {
        ((d = !0),
          window.clearTimeout(g),
          f.abort(),
          h && (h.unload(), (h = null)));
        for (let v of p) URL.revokeObjectURL(v);
      };
    }, [t, r, e, n, o, s, a, i]),
    (0, _M.jsx)("div", {
      ref: u,
      className: `t3-markdown t3-chat-markdown markdown-rendered ${s ? "is-streaming" : ""} ${l}`,
    })
  );
};
var qt = se(ze());
function AgentDuration({row}) {
  const start = Date.parse(row.task?.startedAt || row.activityRunStartedAt);
  const end = Date.parse(row.task?.completedAt);
  const live = agentState(row) === "running" && Number.isFinite(start) && !Number.isFinite(end);
  const [now, setNow] = Il.useState(Date.now);
  Il.useEffect(() => {
    if (!live) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [live]);
  if (!Number.isFinite(start) || (!live && !Number.isFinite(end))) return null;
  const seconds = Math.max(0, Math.floor(((live ? now : end) - start) / 1000));
  return qt.jsx("span", {className:"t3-agent-duration", children: Math.floor(seconds/60) + ":" + String(seconds%60).padStart(2,"0")});
}
function BM({ threads: t, rpc: e, app: n, vaultBridge: r }) {
  let [o, a] = (0, Il.useState)(null),
    [i, s] = (0, Il.useState)(null),
    [l, u] = (0, Il.useState)(null),
    [c, d] = (0, Il.useState)(!1),
    [f, p] = (0, Il.useState)(0),
    h = (0, Il.useId)(),
    m = (0, Il.useRef)(null),
    b = (0, Il.useRef)(null),
    g = (0, Il.useRef)(null),
    v = (0, Il.useRef)(new Map()),
    x = (0, Il.useRef)(!0),
    S = (0, Il.useRef)(null),
    I = (0, Il.useMemo)(() => {
      let O = (R) => (({running:0,waiting:1,pending:1,error:2}[agentState(R)] ?? 3));
      return [...t].sort((R, D) => O(R) - O(D));
    }, [t]),
    k = (0, Il.useMemo)(() => {
      let O = 0,
        R = 0;
      for (let D of t)
        agentState(D) === "running" ? (O += 1) : agentState(D) === "error" && (R += 1);
      return { running: O, errors: R, total: t.length };
    }, [t]),
    w = o ? t.find((O) => O.id === o) || null : null,
    C = i?.thread || null,
    detailState = agentState(w?.task ? w : C || w),
    y = detailState === "running",
    N = C?.lastError || w?.lastError || null,
    P = w?.modelSelection?.model || w?.providerInstanceId || "",
    A = agentState,
    T = (state) => ({
      running:t3Label("Running", "In esecuzione"), error:t3Label("Failed", "Errore"), idle:t3Label("Idle", "Inattivo"), pending:t3Label("Queued", "In coda"),
      waiting:t3Label("Waiting", "In attesa"), completed:t3Label("Completed", "Completato"), cancelled:t3Label("Cancelled", "Annullato"), interrupted:t3Label("Interrupted", "Interrotto")
    }[state]),
    M = (O) =>
      O === "running"
        ? (0, qt.jsx)($n, {
            size: 13,
            strokeWidth: 1.9,
            className: "t3-subagents-spin",
            "aria-hidden": "true",
          })
        : O === "error"
          ? (0, qt.jsx)(Qt, {
              size: 13,
              strokeWidth: 1.9,
              "aria-hidden": "true",
            })
          : O !== "completed" ? (0, qt.jsx)("span", { className:"t3-agent-dot", "aria-hidden":true }) : (0, qt.jsx)(wo, {
              size: 13,
              strokeWidth: 1.85,
              "aria-hidden": "true",
            }),
    F = () => {
      let O = o;
      (a(null),
        window.requestAnimationFrame(() => {
          let R = O ? v.current.get(O) : null;
          (R || m.current)?.focus();
        }));
    },
    j = () => {
      (a(null),
        d(!1),
        window.requestAnimationFrame(() => {
          m.current?.focus();
        }));
    };
  if (
    ((0, Il.useEffect)(() => {
      o && !t.some((O) => O.id === o) && a(null);
    }, [t, o]),
    (0, Il.useEffect)(() => {
      if ((s(null), u(null), (x.current = !0), o && c && w && !w.transcriptOnly))
        return e.subscribeThread(
          o,
          (O) => {
            s((R) => jf(R, O));
          },
          (O) => u(String(O)),
        );
    }, [e, o, f, c, w?.transcriptOnly]),
    (0, Il.useEffect)(() => {
      if (!o || !c) return;
      let O = g.current;
      O && x.current && (O.scrollTop = O.scrollHeight);
    }, [o, c, i?.messages?.length, i?.updatedAt]),
    (0, Il.useEffect)(() => {
      o && c && window.requestAnimationFrame(() => S.current?.focus());
    }, [o, c]),
    !t.length)
  )
    return null;
  let L = i?.messages?.length ? i.messages : w?.task ? agentMessages(w.task) : [],
    z = (O) => {
      if (O.key === "Escape") {
        (O.preventDefault(), O.stopPropagation(), o ? F() : j());
        return;
      }
      if (
        !o &&
        c &&
        (O.key === "ArrowDown" ||
          O.key === "ArrowUp" ||
          O.key === "Home" ||
          O.key === "End")
      ) {
        let R = Array.from(
          b.current?.querySelectorAll(".t3-subagent-row") || [],
        );
        if (!R.length) return;
        let D = R.indexOf(document.activeElement);
        if (D < 0 && O.key !== "ArrowDown" && O.key !== "Home") return;
        (O.preventDefault(),
          O.key === "Home"
            ? R[0].focus()
            : O.key === "End"
              ? R[R.length - 1].focus()
              : O.key === "ArrowDown"
                ? R[(D + 1) % R.length].focus()
                : R[(D - 1 + R.length) % R.length].focus());
      }
    };
  return (0, qt.jsxs)("section", {
    className: `t3-subagents-panel ${c ? "is-open" : ""} ${o ? "is-detail" : ""}`,
    "aria-label": t3Label("Subagents", "Subagenti"),
    onKeyDown: z,
    children: [
      (0, qt.jsxs)("button", {
        ref: m,
        type: "button",
        className: "t3-subagents-toggle",
        "aria-expanded": c,
        "aria-controls": h,
        onClick: () => d((O) => !O),
        children: [
          (0, qt.jsx)("span", {
            className: "t3-subagents-toggle-icon",
            "aria-hidden": "true",
            children: (0, qt.jsx)(Xc, { size: 13, strokeWidth: 1.8 }),
          }),
          (0, qt.jsx)("span", {
            className: "t3-subagents-toggle-title",
            children: t3Label("Subagents", "Subagenti"),
          }),
          (0, qt.jsx)("span", {
            className: "t3-subagents-count",
            "aria-label": `${k.total} ${t3Label("subagents","subagenti")}`,
            children: k.total,
          }),
          (0, qt.jsxs)("span", {
            className: "t3-subagents-status-summary",
            children: [
              k.running > 0 &&
                (0, qt.jsxs)("span", {
                  className: "t3-subagents-chip is-running",
                  "aria-label": `${k.running} ${T("running")}`,
                  children: [
                    (0, qt.jsx)($n, {
                      size: 11,
                      strokeWidth: 2,
                      className: "t3-subagents-spin",
                      "aria-hidden": "true",
                    }),
                    (0, qt.jsxs)("span", {
                      className: "t3-subagents-chip-num",
                      children: [k.running],
                    }),
                    (0, qt.jsx)("span", {
                      className: "t3-subagents-chip-label",
                      children: k.running === 1 ? t3Label("running", "attivo") : t3Label("running", "attivi"),
                    }),
                  ],
                }),
              k.errors > 0 &&
                (0, qt.jsxs)("span", {
                  className: "t3-subagents-chip is-error",
                  "aria-label": `${k.errors} ${T("error")}`,
                  children: [
                    (0, qt.jsx)(Qt, {
                      size: 11,
                      strokeWidth: 2,
                      "aria-hidden": "true",
                    }),
                    (0, qt.jsxs)("span", {
                      className: "t3-subagents-chip-num",
                      children: [k.errors],
                    }),
                    (0, qt.jsx)("span", {
                      className: "t3-subagents-chip-label",
                      children: k.errors === 1 ? t3Label("error", "errore") : t3Label("errors", "errori"),
                    }),
                  ],
                }),
            ],
          }),
          (0, qt.jsx)("span", {
            className: "t3-subagents-chevron",
            "aria-hidden": "true",
            children: c
              ? (0, qt.jsx)(wn, { size: 13, strokeWidth: 1.8 })
              : (0, qt.jsx)(Cn, { size: 13, strokeWidth: 1.8 }),
          }),
        ],
      }),
      c &&
        (0, qt.jsx)("div", {
          id: h,
          className: "t3-subagents-body",
          children: o
            ? (0, qt.jsxs)("div", {
                className: "t3-subagent-detail",
                role: "region",
                "aria-label": `${t3Label("Conversation","Conversazione subagente")}: ${w?.title || t3Label("Subagent", "Subagente")}`,
                children: [
                  (0, qt.jsxs)("div", {
                    className: "t3-subagent-detail-header",
                    children: [
                      (0, qt.jsx)("button", {
                        ref: S,
                        type: "button",
                        className: "t3-subagent-icon-btn",
                        "aria-label": t3Label("Back to subagents", "Torna all'elenco subagenti"),
                        title: t3Label("Back to list (Esc)", "Torna all'elenco (Esc)"),
                        onClick: F,
                        children: (0, qt.jsx)(ui, {
                          size: 13,
                          strokeWidth: 1.9,
                        }),
                      }),
                      (0, qt.jsx)("span", {
                        className: `t3-subagent-status-icon is-${detailState}`,
                        children: M(detailState),
                      }),
                      (0, qt.jsxs)("div", {
                        className: "t3-subagent-detail-heading",
                        children: [
                          (0, qt.jsx)("strong", {
                            className: "t3-subagent-detail-title",
                            children: w?.title || t3Label("Subagent", "Subagente"),
                          }),
                          (0, qt.jsxs)("span", {
                            className: "t3-subagent-detail-meta",
                            children: [
                              T(detailState),
                              P ? ` \xB7 ${P}` : "",
                            ],
                          }),
                        ],
                      }),
                      (0, qt.jsx)("button", {
                        type: "button",
                        className: "t3-subagent-icon-btn",
                        "aria-label": t3Label("Close conversation", "Chiudi conversazione"),
                        title: t3Label("Close subagent panel", "Chiudi pannello subagenti"),
                        onClick: j,
                        children: (0, qt.jsx)(Pt, {
                          size: 13,
                          strokeWidth: 1.9,
                        }),
                      }),
                    ],
                  }),
                  (0, qt.jsx)("div", {
                    ref: g,
                    className: "t3-subagent-conversation",
                    role: "log",
                    "aria-live": "polite",
                    "aria-relevant": "additions text",
                    onScroll: (O) => {
                      let R = O.currentTarget;
                      x.current =
                        R.scrollHeight - R.scrollTop - R.clientHeight < 48;
                    },
                    children: l
                      ? (0, qt.jsxs)("div", {
                          className: "t3-subagent-state is-error",
                          role: "alert",
                          children: [
                            (0, qt.jsx)(Qt, {
                              size: 14,
                              strokeWidth: 1.85,
                              "aria-hidden": "true",
                            }),
                            (0, qt.jsxs)("div", {
                              className: "t3-subagent-state-copy",
                              children: [
                                (0, qt.jsx)("strong", {
                                  children: t3Label("Could not load conversation", "Errore nel caricamento"),
                                }),
                                (0, qt.jsx)("span", { children: l }),
                              ],
                            }),
                            (0, qt.jsxs)("button", {
                              type: "button",
                              className: "t3-subagent-retry-btn",
                              onClick: () => p((O) => O + 1),
                              children: [
                                (0, qt.jsx)(In, {
                                  size: 12,
                                  strokeWidth: 1.9,
                                  "aria-hidden": "true",
                                }),
                                t3Label("Retry", "Riprova"),
                              ],
                            }),
                          ],
                        })
                      : i || w?.transcriptOnly
                        ? (0, qt.jsxs)(qt.Fragment, {
                            children: [
                              L.map((O, R) => {
                                let D = O.role === "user",
                                  W =
                                    O.role === "system"
                                      ? t3Label("System", "Sistema")
                                      : D
                                        ? t3Label("Task", "Istruzione")
                                        : t3Label("Subagent", "Subagente"),
                                  G =
                                    !D &&
                                    y &&
                                    R === L.length - 1,
                                  B = $M(O.createdAt || O.updatedAt);
                                return (0, qt.jsxs)(
                                  "article",
                                  {
                                    className: `t3-subagent-msg is-${D ? "user" : O.role === "system" ? "system" : "assistant"}`,
                                    children: [
                                      (0, qt.jsxs)("header", {
                                        className: "t3-subagent-msg-header",
                                        children: [
                                          (0, qt.jsxs)("span", {
                                            className: "t3-subagent-msg-role",
                                            children: [
                                              D
                                                ? (0, qt.jsx)(va, {
                                                    size: 11,
                                                    strokeWidth: 1.9,
                                                    "aria-hidden": "true",
                                                  })
                                                : (0, qt.jsx)(er, {
                                                    size: 11,
                                                    strokeWidth: 1.9,
                                                    "aria-hidden": "true",
                                                  }),
                                              W,
                                            ],
                                          }),
                                          B &&
                                            (0, qt.jsx)("time", {
                                              className: "t3-subagent-msg-time",
                                              children: B,
                                            }),
                                        ],
                                      }),
                                      (0, qt.jsx)("div", {
                                        className: "t3-subagent-msg-body",
                                        children: (0, qt.jsx)(Cl, {
                                          app: n,
                                          rpc: e,
                                          threadId: o,
                                          vaultBridge: r,
                                          markdown: O.text || "",
                                          streaming: G,
                                        }),
                                      }),
                                    ],
                                  },
                                  O.id,
                                );
                              }),
                              !L.length &&
                                (0, qt.jsxs)("div", {
                                  className: "t3-subagent-state is-empty",
                                  role: "status",
                                  children: [
                                    y
                                      ? (0, qt.jsx)($n, {
                                          size: 14,
                                          strokeWidth: 1.85,
                                          className: "t3-subagents-spin",
                                          "aria-hidden": "true",
                                        })
                                      : (0, qt.jsx)(_s, {
                                          size: 14,
                                          strokeWidth: 1.8,
                                          "aria-hidden": "true",
                                        }),
                                    (0, qt.jsx)("span", {
                                      children: y
                                        ? t3Label("Waiting for the first message...", "In attesa del primo messaggio\u2026")
                                        : t3Label("No messages yet.", "Nessun messaggio disponibile."),
                                    }),
                                  ],
                                }),
                              N &&
                                (0, qt.jsxs)("div", {
                                  className: "t3-subagent-inline-error",
                                  role: "alert",
                                  children: [
                                    (0, qt.jsx)(Qt, {
                                      size: 12,
                                      strokeWidth: 1.9,
                                      "aria-hidden": "true",
                                    }),
                                    (0, qt.jsx)("span", {
                                      children: String(N),
                                    }),
                                  ],
                                }),
                            ],
                          })
                        : (0, qt.jsxs)("div", {
                            className: "t3-subagent-state is-loading",
                            role: "status",
                            children: [
                              (0, qt.jsx)($n, {
                                size: 14,
                                strokeWidth: 1.9,
                                className: "t3-subagents-spin",
                                "aria-hidden": "true",
                              }),
                              (0, qt.jsx)("span", {
                                children: t3Label("Loading...", "Caricamento\u2026"),
                              }),
                            ],
                          }),
                  }),
                ],
              })
            : (0, qt.jsx)("div", {
                ref: b,
                className: "t3-subagents-list",
                role: "list",
                children: I.map((O) => {
                  let R = A(O),
                    D = O.title || t3Label("Subagent", "Subagente"),
                    W = O.modelSelection?.model || O.providerInstanceId || "",
                    G = `${D} — ${T(R)}${W ? `, ${W}` : ""}`;
                  return (0, qt.jsx)(
                    "div",
                    {
                      role: "listitem",
                      className: "t3-subagent-row-wrap",
                      children: (0, qt.jsxs)("button", {
                        ref: (B) => {
                          B
                            ? v.current.set(O.id, B)
                            : v.current.delete(O.id);
                        },
                        type: "button",
                        className: `t3-subagent-row is-${R}`,
                        "aria-label": G,
                        onClick: () => a(O.id),
                        children: [
                          (0, qt.jsx)("span", {
                            className: `t3-subagent-status-icon is-${R}`,
                            children: M(R),
                          }),
                          (0, qt.jsxs)("span", {
                            className: "t3-subagent-row-main",
                            children: [
                              (0, qt.jsx)("span", {
                                className: "t3-subagent-row-title",
                                title: D,
                                children: D,
                              }),
                              (0, qt.jsxs)("span", {
                                className: "t3-subagent-row-meta",
                                children: [
                                  (0, qt.jsx)("span", {
                                    className: `t3-subagent-row-state is-${R}`,
                                    children: T(R),
                                  }),
                                  W &&
                                    (0, qt.jsxs)(qt.Fragment, {
                                      children: [
                                        (0, qt.jsx)("span", {
                                          className: "t3-subagent-sep",
                                          "aria-hidden": "true",
                                          children: "\xB7",
                                        }),
                                        (0, qt.jsx)("span", {
                                          className: "t3-subagent-row-model",
                                          children: W,
                                        }),
                                      ],
                                    }),
                                ],
                              }),
                            ],
                          }),
                          qt.jsx(AgentDuration, {row: O}),
                          (0, qt.jsx)("span", {
                            className: "t3-subagent-row-chevron",
                            "aria-hidden": "true",
                            children: (0, qt.jsx)(Cn, {
                              size: 13,
                              strokeWidth: 1.8,
                            }),
                          }),
                        ],
                      }),
                    },
                    O.id,
                  );
                }),
              }),
        }),
    ],
  });
}
var El = se(vt());
var Ll = se(ze());
function FM(t) {
  if (t.type !== "dynamic_tool") return;
  let n = t.output?.htmlRender;
  if (typeof n?.attachmentId == "string" && n.attachmentId) return n;
}
function zM({ asset: t, rpc: e }) {
  let [n, r] = (0, El.useState)(),
    [o, a] = (0, El.useState)(!1),
    [i, s] = (0, El.useState)(0),
    l =
      typeof t.title == "string" && t.title.trim() ? t.title : "Anteprima HTML",
    { attachmentId: u } = t;
  if (
    ((0, El.useEffect)(() => {
      let f = new AbortController();
      return (
        r(void 0),
        a(!1),
        e
          .fetchAttachmentContent({
            attachmentId: u,
            fileName: "anteprima.html",
            mimeType: "text/html",
            disposition: "inline",
            maxBytes: 2097152,
            signal: f.signal,
          })
          .then((p) => {
            f.signal.aborted || r(Yu(new TextDecoder().decode(p.bytes)));
          })
          .catch(() => {
            f.signal.aborted || a(!0);
          }),
        () => f.abort()
      );
    }, [u, i, e]),
    o)
  )
    return (0, Ll.jsxs)("div", {
      className: "t3-tool-html-status",
      role: "alert",
      children: [
        "Anteprima non disponibile. ",
        (0, Ll.jsx)("button", {
          type: "button",
          onClick: () => s((f) => f + 1),
          children: t3Label("Retry", "Riprova"),
        }),
      ],
    });
  if (!n)
    return (0, Ll.jsx)("div", {
      className: "t3-tool-html-status",
      role: "status",
      children: "Caricamento anteprima\u2026",
    });
  let c = Array.isArray(t.heights)
      ? t.heights.find(
          (f) =>
            Array.isArray(f) &&
            f.length === 2 &&
            f.every((p) => Number.isFinite(p) && p > 0),
        )
      : void 0,
    d =
      typeof t.height == "number" && Number.isFinite(t.height)
        ? Math.max(120, Math.min(1e3, t.height))
        : 400;
  return (0, Ll.jsx)("iframe", {
    className: "t3-html-preview t3-tool-html-preview",
    title: l,
    sandbox: "",
    referrerPolicy: "no-referrer",
    srcDoc: n,
    style: c ? { aspectRatio: `${c[0]} / ${c[1]}` } : { height: d },
  });
}
var At = se(vt());
var Tl = se(vt()),
  UM = se(ai());
var Ba = se(ze());
function HM({ environmentId: t, threadId: e, onCite: n }) {
  let r = (0, Tl.useRef)(null),
    [o, a] = (0, Tl.useState)(null);
  return (
    (0, Tl.useEffect)(() => {
      let i = () => {
          let l = window.getSelection(),
            u = r.current?.parentElement;
          if (!t || !l?.rangeCount || l.isCollapsed || !u) {
            a(null);
            return;
          }
          let c = l.getRangeAt(0),
            f = (
              c.startContainer.nodeType === Node.ELEMENT_NODE
                ? c.startContainer
                : c.startContainer.parentElement
            )?.closest("[data-assistant-message-id]"),
            p = c.toString();
          if (
            !f ||
            !u.contains(f) ||
            !f.contains(c.endContainer) ||
            !p.trim() ||
            p.length > 8e3
          ) {
            a(null);
            return;
          }
          let h = document.createRange();
          (h.selectNodeContents(f), h.setEnd(c.startContainer, c.startOffset));
          let m = h.toString().length,
            b = f.textContent || "",
            g = m + p.length,
            v = c.getClientRects(),
            x = v[v.length - 1] || c.getBoundingClientRect();
          a({
            citation: {
              version: 1,
              environmentId: t,
              threadId: e,
              messageId: f.dataset.assistantMessageId,
              text: p,
              start: m,
              end: g,
              prefix: b.slice(Math.max(0, m - 32), m),
              suffix: b.slice(g, g + 32),
            },
            rect: x,
          });
        },
        s = (l) => {
          l.key === "Escape" && a(null);
        };
      return (
        document.addEventListener("selectionchange", i),
        document.addEventListener("mouseup", i),
        document.addEventListener("keyup", i),
        document.addEventListener("keydown", s),
        window.addEventListener("scroll", i, !0),
        () => {
          (document.removeEventListener("selectionchange", i),
            document.removeEventListener("mouseup", i),
            document.removeEventListener("keyup", i),
            document.removeEventListener("keydown", s),
            window.removeEventListener("scroll", i, !0));
        }
      );
    }, [t, e]),
    (0, Ba.jsxs)(Ba.Fragment, {
      children: [
        (0, Ba.jsx)("span", { ref: r, hidden: !0 }),
        o &&
          (0, UM.createPortal)(
            (0, Ba.jsxs)("button", {
              type: "button",
              className: "t3-selection-cite",
              "aria-label": "Cite selected assistant text",
              style: {
                left: Math.max(
                  8,
                  Math.min(o.rect.right - 70, window.innerWidth - 88),
                ),
                top: Math.min(o.rect.bottom + 5, window.innerHeight - 38),
              },
              onMouseDown: (i) => i.preventDefault(),
              onClick: (i) => {
                (n(o.citation, i.currentTarget.getBoundingClientRect()),
                  a(null));
              },
              children: [
                (0, Ba.jsx)(mr, { size: 14, strokeWidth: 1.75 }),
                " Cite",
              ],
            }),
            document.body,
          ),
      ],
    })
  );
}
var E = se(ze()),
  G5 = new Set([
    "reasoning",
    "command_execution",
    "file_change",
    "file_search",
    "web_search",
    "todo_list",
  ]);
function X5(t) {
  return G5.has(t.type);
}
function $M(t) {
  if (!t) return "";
  let e = new Date(t);
  return Number.isNaN(e.getTime())
    ? ""
    : e.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
function J5(t) {
  if (!Number.isFinite(t) || t < 1e3) return "1s";
  let e = Math.round(t / 1e3);
  if (e < 60) return `${e}s`;
  let n = Math.floor(e / 60),
    r = e % 60;
  return r > 0 ? `${n}m ${r}s` : `${n}m`;
}
function Q5(t, e) {
  let n = t[0]?.updatedAt ? Date.parse(t[0].updatedAt) : NaN,
    r = t[t.length - 1]?.updatedAt
      ? Date.parse(t[t.length - 1].updatedAt)
      : NaN,
    o = t.some(
      (i) =>
        i.type === "command_execution" &&
        (i.outputIndicatesFailure ||
          (typeof i.exitCode == "number" && i.exitCode !== 0)),
    );
  if (e) {
    let i = t[t.length - 1];
    return i?.type === "command_execution"
      ? `Running ${i.input}`
      : i?.type === "file_change"
        ? `Editing ${i.fileName}`
        : i?.type === "file_search"
          ? `Searching ${i.pattern || "files"}`
          : i?.type === "web_search"
            ? "Searching web"
            : "Working\u2026";
  }
  if (!Number.isNaN(n) && !Number.isNaN(r) && r - n >= 1e3)
    return `${o ? "Worked with errors for" : "Worked for"} ${J5(r - n)}`;
  let a = t.length;
  return a === 1 ? "Worked \xB7 1 step" : `Worked \xB7 ${a} steps`;
}
function qM({ text: t }) {
  let [e, n] = (0, At.useState)(!1);
  return (0, E.jsx)("button", {
    type: "button",
    className: "t3-msg-action-btn",
    "aria-label": "Copy message",
    onClick: () => {
      (navigator.clipboard.writeText(t),
        n(!0),
        window.setTimeout(() => n(!1), 1400));
    },
    children: e
      ? (0, E.jsx)(kt, { size: 12, strokeWidth: 1.75 })
      : (0, E.jsx)(di, { size: 12, strokeWidth: 1.75 }),
  });
}
function Y5({ record: t, vaultBridge: e }) {
  let n = t.path || t.filePath || t.payload?.vaultPath || t.payload?.tag || "",
    r = t.startIndex ?? t.payload?.lineStart,
    o = t.endIndex ?? t.payload?.lineEnd,
    a = t.payload?.subpath,
    i =
      t.kind === "skill"
        ? (0, E.jsx)(er, { size: 11, strokeWidth: 1.75 })
        : t.kind === "review-comment"
          ? (0, E.jsx)(mr, { size: 11, strokeWidth: 1.75 })
          : t.kind === "obsidian-tag"
            ? (0, E.jsx)(ma, { size: 11, strokeWidth: 1.75 })
            : (0, E.jsx)(hr, { size: 11, strokeWidth: 1.75 }),
    s = !!n,
    l = t.kind === "mention" && n ? xa(n) : null;
  return (0, E.jsx)("button", {
    type: "button",
    className: `t3-context-pill ${s ? "is-clickable" : ""}${l ? ` t3-file-mention is-${l.kind}` : ""}`,
    "aria-label": n ? `Apri in Obsidian: ${n}` : void 0,
    onClick: () => {
      if (!n) return;
      let u = a && !n.includes("#") ? `${n}${a}` : n;
      e.openInObsidian(u, { lineStart: r, lineEnd: o });
    },
    children: l
      ? (0, E.jsxs)(E.Fragment, {
          children: [
            (0, E.jsx)(Yf, { icon: l.icon }),
            (0, E.jsxs)("span", {
              children: [
                (0, E.jsx)("strong", { children: l.name }),
                (0, E.jsx)("small", { children: n }),
              ],
            }),
          ],
        })
      : (0, E.jsxs)(E.Fragment, {
          children: [i, (0, E.jsx)("span", { children: t.label })],
        }),
  });
}
function Z5({ item: t, running: e }) {
  let [n, r] = (0, At.useState)(!1),
    o = t.text?.trim() || "",
    a = e && t.streaming,
    i = o.replace(/\s+/g, " ").slice(-180);
  return (0, E.jsxs)("div", {
    className: "t3-thinking",
    children: [
      (0, E.jsxs)("button", {
        type: "button",
        className: "t3-thinking-toggle",
        "aria-expanded": n,
        disabled: !o,
        onClick: () => r((s) => !s),
        children: [
          (0, E.jsx)(Ds, { size: 14, "aria-hidden": "true" }),
          (0, E.jsx)("span", { children: a ? "Thinking\u2026" : "Thinking" }),
          o &&
            (n ? (0, E.jsx)(wn, { size: 13 }) : (0, E.jsx)(Cn, { size: 13 })),
        ],
      }),
      n && o
        ? (0, E.jsx)("div", { className: "t3-thinking-text", children: o })
        : a && i
          ? (0, E.jsx)("div", { className: "t3-thinking-preview", children: i })
          : null,
    ],
  });
}
function eH({ item: t, vaultBridge: e }) {
  let [n, r] = (0, At.useState)(
    t.type === "command_execution" && !!t.outputIndicatesFailure,
  );
  if (t.type === "command_execution") {
    let a =
        t.outputIndicatesFailure ||
        (t.exitCode !== void 0 && t.exitCode !== null && t.exitCode !== 0),
      i = !!t.output?.trim();
    return (0, E.jsxs)("div", {
      className: "t3-work-row-wrap",
      children: [
        (0, E.jsxs)("button", {
          type: "button",
          className: `t3-work-row ${i ? "is-clickable" : ""} ${a ? "is-error" : ""}`,
          "aria-expanded": i ? n : void 0,
          onClick: () => {
            i && r(!n);
          },
          children: [
            (0, E.jsx)("span", {
              className: "t3-work-icon",
              children: (0, E.jsx)(ou, { size: 14, strokeWidth: 1.75 }),
            }),
            (0, E.jsxs)("span", {
              className: "t3-work-label",
              children: [
                (0, E.jsx)("span", {
                  className: "t3-work-verb",
                  children: "Ran",
                }),
                " ",
                (0, E.jsx)("code", {
                  className: "t3-work-code",
                  children: t.input,
                }),
              ],
            }),
            t.exitCode !== void 0 && t.exitCode !== null && t.exitCode !== 0
              ? (0, E.jsxs)("span", {
                  className: "t3-work-badge is-error",
                  children: ["exit ", t.exitCode],
                })
              : null,
            i
              ? (0, E.jsx)("span", {
                  className: "t3-work-chevron",
                  children: n
                    ? (0, E.jsx)(wn, { size: 13, strokeWidth: 1.75 })
                    : (0, E.jsx)(Cn, { size: 13, strokeWidth: 1.75 }),
                })
              : null,
          ],
        }),
        n && t.output
          ? (0, E.jsx)("pre", { className: "t3-work-pre", children: t.output })
          : null,
      ],
    });
  }
  if (t.type === "file_change") {
    let a = (0, At.useMemo)(() => {
      let i = t.diffStr || "";
      if (i) return i.split(/\r?\n/);
      let s = [];
      if (t.oldStr) for (let l of t.oldStr.split(/\r?\n/)) s.push(`- ${l}`);
      if (t.newStr) for (let l of t.newStr.split(/\r?\n/)) s.push(`+ ${l}`);
      return s;
    }, [t.diffStr, t.oldStr, t.newStr]);
    return (0, E.jsxs)("div", {
      className: "t3-work-row-wrap",
      children: [
        (0, E.jsxs)("div", {
          className: "t3-work-row",
          children: [
            (0, E.jsxs)("button", {
              type: "button",
              className: "t3-work-row-main",
              "aria-expanded": a.length > 0 ? n : void 0,
              onClick: () => {
                a.length > 0 && r(!n);
              },
              children: [
                (0, E.jsx)("span", {
                  className: "t3-work-icon",
                  children: (0, E.jsx)(fi, { size: 14, strokeWidth: 1.75 }),
                }),
                (0, E.jsxs)("span", {
                  className: "t3-work-label",
                  children: [
                    (0, E.jsx)("span", {
                      className: "t3-work-verb",
                      children: "Edited",
                    }),
                    " ",
                    (0, E.jsx)("span", {
                      className: "t3-work-filename",
                      children: t.fileName,
                    }),
                  ],
                }),
                typeof t.additions == "number"
                  ? (0, E.jsxs)("span", {
                      className: "t3-diff-add",
                      children: ["+", t.additions],
                    })
                  : null,
                typeof t.deletions == "number"
                  ? (0, E.jsxs)("span", {
                      className: "t3-diff-del",
                      children: ["-", t.deletions],
                    })
                  : null,
              ],
            }),
            (0, E.jsxs)("button", {
              type: "button",
              className: "t3-work-open-btn",
              "aria-label": "Apri in Obsidian",
              onClick: () => void e.openInObsidian(t.fileName),
              children: [
                (0, E.jsx)(Xr, { size: 11, strokeWidth: 1.75 }),
                (0, E.jsx)("span", { children: t3Label("Open", "Apri") }),
              ],
            }),
          ],
        }),
        n && a.length > 0
          ? (0, E.jsx)("div", {
              className: "t3-work-diff",
              children: a.map((i, s) => {
                let l =
                  i.startsWith("+") && !i.startsWith("+++")
                    ? "is-add"
                    : i.startsWith("-") && !i.startsWith("---")
                      ? "is-del"
                      : i.startsWith("@@")
                        ? "is-hunk"
                        : "";
                return (0, E.jsx)(
                  "div",
                  { className: `t3-diff-line ${l}`, children: i || " " },
                  s,
                );
              }),
            })
          : null,
      ],
    });
  }
  if (t.type === "file_search") {
    let a = t.results || [];
    return (0, E.jsxs)("div", {
      className: "t3-work-row-wrap",
      children: [
        (0, E.jsxs)("button", {
          type: "button",
          className: `t3-work-row ${a.length > 0 ? "is-clickable" : ""}`,
          "aria-expanded": a.length > 0 ? n : void 0,
          onClick: () => {
            a.length > 0 && r(!n);
          },
          children: [
            (0, E.jsx)("span", {
              className: "t3-work-icon",
              children: (0, E.jsx)(Dr, { size: 14, strokeWidth: 1.75 }),
            }),
            (0, E.jsxs)("span", {
              className: "t3-work-label",
              children: [
                "Searched ",
                t.pattern ? `\u201C${t.pattern}\u201D` : "files",
                " (",
                a.length,
                ")",
              ],
            }),
            a.length > 0
              ? (0, E.jsx)("span", {
                  className: "t3-work-chevron",
                  children: n
                    ? (0, E.jsx)(wn, { size: 13, strokeWidth: 1.75 })
                    : (0, E.jsx)(Cn, { size: 13, strokeWidth: 1.75 }),
                })
              : null,
          ],
        }),
        n && a.length > 0
          ? (0, E.jsx)("div", {
              className: "t3-work-results",
              children: a
                .slice(0, 25)
                .map((i, s) =>
                  (0, E.jsxs)(
                    "button",
                    {
                      type: "button",
                      className: "t3-search-result-item",
                      onClick: () =>
                        void e.openInObsidian(i.fileName, {
                          lineStart: i.line,
                        }),
                      children: [
                        (0, E.jsx)(hr, { size: 11, strokeWidth: 1.75 }),
                        (0, E.jsxs)("span", {
                          className: "t3-search-result-path",
                          children: [i.fileName, i.line ? `:${i.line}` : ""],
                        }),
                        i.preview
                          ? (0, E.jsx)("span", {
                              className: "t3-search-result-preview",
                              children: i.preview,
                            })
                          : null,
                      ],
                    },
                    s,
                  ),
                ),
            })
          : null,
      ],
    });
  }
  if (t.type === "web_search") {
    let a = t.results || [];
    return (0, E.jsxs)("div", {
      className: "t3-work-row-wrap",
      children: [
        (0, E.jsxs)("button", {
          type: "button",
          className: `t3-work-row ${a.length > 0 ? "is-clickable" : ""}`,
          "aria-expanded": a.length > 0 ? n : void 0,
          onClick: () => {
            a.length > 0 && r(!n);
          },
          children: [
            (0, E.jsx)("span", {
              className: "t3-work-icon",
              children: (0, E.jsx)(Jc, { size: 14, strokeWidth: 1.75 }),
            }),
            (0, E.jsxs)("span", {
              className: "t3-work-label",
              children: [
                "Web search ",
                t.patterns?.join(", ") || "",
                " (",
                a.length,
                ")",
              ],
            }),
            a.length > 0
              ? (0, E.jsx)("span", {
                  className: "t3-work-chevron",
                  children: n
                    ? (0, E.jsx)(wn, { size: 13, strokeWidth: 1.75 })
                    : (0, E.jsx)(Cn, { size: 13, strokeWidth: 1.75 }),
                })
              : null,
          ],
        }),
        n && a.length > 0
          ? (0, E.jsx)("div", {
              className: "t3-work-results",
              children: a.map((i, s) =>
                (0, E.jsxs)(
                  "a",
                  {
                    className: "t3-search-result-item",
                    href: i.url || "#",
                    target: "_blank",
                    rel: "noreferrer",
                    children: [
                      (0, E.jsx)(Xr, { size: 11, strokeWidth: 1.75 }),
                      (0, E.jsx)("span", { children: i.title || i.url }),
                    ],
                  },
                  s,
                ),
              ),
            })
          : null,
      ],
    });
  }
  let o = t;
  return (0, E.jsxs)("div", {
    className: "t3-work-row-wrap",
    children: [
      (0, E.jsxs)("button", {
        type: "button",
        className: "t3-work-row is-clickable",
        "aria-expanded": n,
        onClick: () => r(!n),
        children: [
          (0, E.jsx)("span", {
            className: "t3-work-icon",
            children: (0, E.jsx)(ga, { size: 14, strokeWidth: 1.75 }),
          }),
          (0, E.jsxs)("span", {
            className: "t3-work-label",
            children: ["Plan \xB7 ", o.steps.length, " steps"],
          }),
          (0, E.jsx)("span", {
            className: "t3-work-chevron",
            children: n
              ? (0, E.jsx)(wn, { size: 13, strokeWidth: 1.75 })
              : (0, E.jsx)(Cn, { size: 13, strokeWidth: 1.75 }),
          }),
        ],
      }),
      n
        ? (0, E.jsx)("div", {
            className: "t3-todo-steps",
            children: o.steps.map((a) =>
              (0, E.jsxs)(
                "div",
                {
                  className: `t3-todo-step is-${a.status}`,
                  children: [
                    (0, E.jsx)("span", { className: "t3-todo-dot" }),
                    (0, E.jsx)("span", { children: a.text }),
                  ],
                },
                a.id,
              ),
            ),
          })
        : null,
    ],
  });
}
function tH({ items: t, isLiveGroup: e, vaultBridge: n }) {
  let [r, o] = (0, At.useState)(!1),
    a = (0, At.useMemo)(() => Q5(t, e), [t, e]);
  return (0, E.jsxs)("div", {
    className: `t3-work-group ${e ? "is-live" : ""}`,
    children: [
      (0, E.jsxs)("button", {
        type: "button",
        className: "t3-work-toggle",
        "aria-expanded": r,
        onClick: () => o((i) => !i),
        children: [
          (0, E.jsx)("span", {
            className: "t3-work-icon",
            children: e
              ? (0, E.jsx)(Ds, {
                  size: 14,
                  strokeWidth: 1.75,
                  className: "t3-shimmer-icon",
                })
              : (0, E.jsx)(lu, { size: 14, strokeWidth: 1.75 }),
          }),
          (0, E.jsx)("span", {
            className: `t3-work-toggle-label ${e ? "is-shimmer" : ""}`,
            children: a,
          }),
          (0, E.jsx)("span", {
            className: "t3-work-chevron",
            children: r
              ? (0, E.jsx)(wn, { size: 13, strokeWidth: 1.75 })
              : (0, E.jsx)(Cn, { size: 13, strokeWidth: 1.75 }),
          }),
        ],
      }),
      r
        ? (0, E.jsx)("div", {
            className: "t3-work-group-list",
            children: t.map((i) =>
              (0, E.jsx)(eH, { item: i, vaultBridge: n }, i.id),
            ),
          })
        : null,
    ],
  });
}
function nH({ item: t, requestState: e, onRespond: n }) {
  let r = e && e.status !== "pending",
    o = t.options?.length
      ? t.options
      : [
          { decision: "accept", label: "Allow" },
          { decision: "acceptForSession", label: "Allow for session" },
          { decision: "decline", label: "Decline" },
        ];
  return (0, E.jsxs)("div", {
    className: `t3-approval-card ${r ? "is-resolved" : ""}`,
    children: [
      (0, E.jsxs)("div", {
        className: "t3-approval-header",
        children: [
          (0, E.jsx)(ru, { size: 14, strokeWidth: 1.75 }),
          (0, E.jsxs)("span", {
            children: ["Approval required (", t.requestKind, ")"],
          }),
        ],
      }),
      t.prompt
        ? (0, E.jsx)("div", {
            className: "t3-approval-body",
            children: t.prompt,
          })
        : null,
      t.reason
        ? (0, E.jsx)("div", {
            className: "t3-approval-reason",
            children: t.reason,
          })
        : null,
      r
        ? (0, E.jsxs)("div", {
            className: "t3-approval-resolved",
            children: [
              (0, E.jsx)(wo, { size: 13, strokeWidth: 1.75 }),
              (0, E.jsxs)("span", {
                children: ["Responded: ", e?.decision || e?.status],
              }),
            ],
          })
        : (0, E.jsx)("div", {
            className: "t3-approval-actions",
            children: o.map((a) =>
              (0, E.jsxs)(
                "button",
                {
                  type: "button",
                  className: `t3-btn ${a.decision === "decline" || a.decision === "cancel" ? "is-ghost" : "is-primary"}`,
                  onClick: () => n(t.requestId, a.decision),
                  children: [
                    a.decision === "decline"
                      ? (0, E.jsx)(Pt, { size: 12, strokeWidth: 1.75 })
                      : (0, E.jsx)(kt, { size: 12, strokeWidth: 1.75 }),
                    (0, E.jsx)("span", { children: a.label }),
                  ],
                },
                a.decision,
              ),
            ),
          }),
    ],
  });
}
function rH({ item: t, requestState: e, onSubmit: n }) {
  let [r, o] = (0, At.useState)({}),
    [a, i] = (0, At.useState)({}),
    s = !!(e && e.status !== "pending"),
    l = (c, d, f) => {
      (i((p) => ({ ...p, [c]: "" })),
        o((p) => {
          if (!f) return { ...p, [c]: d };
          let h = Array.isArray(p[c]) ? p[c] : [],
            m = h.includes(d);
          return { ...p, [c]: m ? h.filter((b) => b !== d) : [...h, d] };
        }));
    },
    u = () => {
      let c = {};
      for (let d of t.questions) {
        let f = a[d.id]?.trim();
        f ? (c[d.id] = f) : r[d.id] !== void 0 && (c[d.id] = r[d.id]);
      }
      n(t.requestId, c);
    };
  return (0, E.jsxs)("div", {
    className: `t3-approval-card ${s ? "is-resolved" : ""}`,
    children: [
      (0, E.jsxs)("div", {
        className: "t3-approval-header",
        children: [
          (0, E.jsx)(er, { size: 14, strokeWidth: 1.75 }),
          (0, E.jsx)("span", { children: "Question" }),
        ],
      }),
      t.questions.map((c) => {
        let d = a[c.id] || "",
          f = d.trim().length > 0,
          p = r[c.id];
        return (0, E.jsxs)(
          "div",
          {
            className: "t3-question-block",
            children: [
              (0, E.jsx)("div", {
                className: "t3-question-title",
                children: c.question,
              }),
              (0, E.jsx)("div", {
                className: "t3-question-options",
                children: c.options.map((h, m) => {
                  let b = h.value ?? h.label,
                    g = !f && (Array.isArray(p) ? p.includes(b) : p === b),
                    v =
                      !!h.description &&
                      h.description.trim() !== "" &&
                      h.description.trim() !== h.label.trim();
                  return (0, E.jsxs)(
                    "button",
                    {
                      type: "button",
                      "aria-pressed": g,
                      disabled: s,
                      className: `t3-question-option-row ${g ? "is-selected" : ""}`,
                      onClick: () => l(c.id, b, c.multiSelect),
                      children: [
                        (0, E.jsx)("span", {
                          className: `t3-option-indicator ${c.multiSelect ? "is-checkbox" : "is-radio"} ${g ? "is-checked" : ""}`,
                          "aria-hidden": "true",
                          children: g
                            ? (0, E.jsx)(kt, { size: 10, strokeWidth: 2.5 })
                            : null,
                        }),
                        (0, E.jsxs)("span", {
                          className: "t3-option-text",
                          children: [
                            (0, E.jsx)("span", {
                              className: "t3-option-label",
                              children: h.label,
                            }),
                            v
                              ? (0, E.jsx)("small", {
                                  className: "t3-option-desc",
                                  children: h.description,
                                })
                              : null,
                          ],
                        }),
                        m < 9
                          ? (0, E.jsx)("kbd", {
                              className: "t3-option-num",
                              children: m + 1,
                            })
                          : null,
                      ],
                    },
                    b,
                  );
                }),
              }),
              c.allowCustomAnswer !== !1 && !s
                ? (0, E.jsx)("input", {
                    type: "text",
                    className: "t3-question-input",
                    placeholder: "Or type your own answer...",
                    value: d,
                    onChange: (h) =>
                      i((m) => ({ ...m, [c.id]: h.target.value })),
                  })
                : null,
            ],
          },
          c.id,
        );
      }),
      s
        ? (0, E.jsxs)("div", {
            className: "t3-approval-resolved",
            children: [
              (0, E.jsx)(wo, { size: 13, strokeWidth: 1.75 }),
              (0, E.jsx)("span", { children: "Submitted" }),
            ],
          })
        : (0, E.jsx)("div", {
            className: "t3-approval-actions",
            children: (0, E.jsxs)("button", {
              type: "button",
              className: "t3-btn is-primary",
              onClick: u,
              children: [
                (0, E.jsx)(kt, { size: 12, strokeWidth: 1.75 }),
                (0, E.jsx)("span", { children: "Submit answers" }),
              ],
            }),
          }),
    ],
  });
}
var WM = ({
  app: t,
  rpc: e,
  vaultBridge: n,
  onOpenThreadReference: r,
  projection: o,
  activeProject: a,
  projects: i,
  isRunning: s,
  hasActiveNote: l,
  activeNoteName: u,
  onSelectProject: c,
  hasSelection: d,
  environmentId: f,
  onCiteContext: p,
  onCiteAssistant: h,
  onRespondApproval: m,
  onRespondUserInput: b,
}) => {
  let g = (0, At.useRef)(null),
    v = (0, At.useRef)(null),
    [x, S] = (0, At.useState)(!1),
    I = () => {
      let P = v.current;
      if (!P) return;
      let Q = P.scrollHeight - P.scrollTop - P.clientHeight;
      S(Q > 180);
    },
    M = (0, At.useMemo)(() => {
      let P = new Map();
      for (let Q of o?.runtimeRequests || []) P.set(Q.id, Q);
      return P;
    }, [o?.runtimeRequests]),
    A = (0, At.useMemo)(() => {
      let P = new Map();
      for (let Q of o?.messages || []) P.set(Q.id, Q);
      return P;
    }, [o?.messages]),
    R = (0, At.useMemo)(
      () =>
        o
          ? o.visibleTurnItems && o.visibleTurnItems.length > 0
            ? o.visibleTurnItems.map((P) => P.item)
            : o.turnItems && o.turnItems.length > 0
              ? o.turnItems
              : o.messages.map((P, Q) => ({
                  id: P.id,
                  threadId: P.threadId,
                  runId: P.runId,
                  ordinal: Q,
                  updatedAt: P.updatedAt,
                  type:
                    P.role === "user" ? "user_message" : "assistant_message",
                  messageId: P.id,
                  text: P.text,
                  context: P.context,
                  attachments: P.attachments,
                  streaming: P.streaming,
                }))
          : [],
      [o],
    ),
    z = (0, At.useMemo)(() => {
      let P = [],
        Q = [],
        ne = () => {
          Q.length > 0 &&
            (P.push({ kind: "work-group", id: `wg:${Q[0].id}`, items: Q }),
            (Q = []));
        };
      for (let Ee of R)
        X5(Ee) && Ee.type !== "reasoning"
          ? Q.push(Ee)
          : (ne(), P.push({ kind: "item", id: Ee.id, item: Ee }));
      return (ne(), P);
    }, [R]);
  if (
    ((0, At.useEffect)(() => {
      S(!1);
    }, [o?.thread?.id]),
    (0, At.useEffect)(() => {
      g.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [R.length, o?.updatedAt]),
    !o || R.length === 0)
  ) {
    let P = i.filter((Q) => !Q.archivedAt);
    return (0, E.jsx)("div", {
      className: "t3-empty-stage",
      children: (0, E.jsxs)("div", {
        className: "t3-empty-hero",
        children: [
          (0, E.jsx)("h1", {
            className: "t3-empty-heading",
            children: "What should we build?",
          }),
          (0, E.jsx)("div", {
            className: "t3-empty-subtitle",
            children:
              P.length > 0
                ? (0, E.jsxs)("label", {
                    className: "t3-empty-project-picker",
                    children: [
                      (0, E.jsx)("span", { children: "in" }),
                      (0, E.jsx)("select", {
                        "aria-label": "Project",
                        value: a?.id || "",
                        onChange: (Q) => {
                          Q.target.value && c(Q.target.value);
                        },
                        children: P.map((Q) =>
                          (0, E.jsx)(
                            "option",
                            { value: Q.id, children: Q.title },
                            Q.id,
                          ),
                        ),
                      }),
                      (0, E.jsx)(wn, { size: 13, strokeWidth: 1.75 }),
                    ],
                  })
                : (0, E.jsx)("span", {
                    children: "Collega o seleziona un progetto dalla sidebar",
                  }),
          }),
          l
            ? (0, E.jsx)("div", {
                className: "t3-empty-quick-chips",
                children: (0, E.jsxs)("button", {
                  type: "button",
                  className: "t3-empty-chip",
                  onMouseDown: (Q) => Q.preventDefault(),
                  onClick: (Q) => p(Q.currentTarget.getBoundingClientRect()),
                  children: [
                    d
                      ? (0, E.jsx)(mr, { size: 12, strokeWidth: 1.75 })
                      : (0, E.jsx)(hr, { size: 12, strokeWidth: 1.75 }),
                    (0, E.jsx)("span", {
                      children: d ? t3Label("Cite selection", "Cita selezione") : `${t3Label("Cite","Cita")} [[${u}]]`,
                    }),
                  ],
                }),
              })
            : null,
        ],
      }),
    });
  }
  return (0, E.jsxs)(E.Fragment, {
    children: [
      (0, E.jsxs)("div", {
        className: "t3-timeline",
        ref: v,
        onScroll: I,
        children: [
          (0, E.jsx)(HM, {
            environmentId: f,
            threadId: o.thread.id,
            onCite: h,
          }),
          (0, E.jsxs)("div", {
            className: "t3-timeline-lane",
            children: [
              z.map((P, Q) => {
                if (P.kind === "work-group") {
                  let G = Q === z.length - 1;
                  return (0, E.jsx)(
                    tH,
                    { items: P.items, isLiveGroup: s && G, vaultBridge: n },
                    P.id,
                  );
                }
                let ne = P.item,
                  Ee = FM(ne);
                if (Ee && e)
                  return (0, E.jsx)(zM, { asset: Ee, rpc: e }, Ee.attachmentId);
                if (ne.type === "reasoning")
                  return (0, E.jsx)(Z5, { item: ne, running: s }, ne.id);
                if (ne.type === "user_message") {
                  let G = ne,
                    fe = G.messageId ? A.get(G.messageId) : void 0,
                    O = uw(
                      G.attachments && G.attachments.length > 0
                        ? G.attachments
                        : fe?.attachments,
                    ),
                    te = new Set(O.map((ve) => ve.id)),
                    K = (
                      G.context?.records ??
                      fe?.context?.records ??
                      []
                    ).filter((ve) => {
                      if (ve.kind !== "image" && ve.kind !== "file") return !0;
                      let Z =
                        typeof ve.payload?.attachmentId == "string"
                          ? ve.payload.attachmentId
                          : typeof ve.payload?.id == "string"
                            ? ve.payload.id
                            : "";
                      return !Z || !te.has(Z);
                    }),
                    oe = G.textOmitted && fe?.text ? fe.text : G.text || "",
                    be = oe.trim().length > 0;
                  return (0, E.jsxs)(
                    "div",
                    {
                      className: "t3-msg-user-wrap",
                      children: [
                        K.length > 0
                          ? (0, E.jsx)("div", {
                              className: "t3-msg-context-bar",
                              children: K.map((ve) =>
                                (0, E.jsx)(
                                  Y5,
                                  { record: ve, vaultBridge: n },
                                  ve.contextId,
                                ),
                              ),
                            })
                          : null,
                        O.length > 0
                          ? (0, E.jsx)(uT, { attachments: O, rpc: e })
                          : null,
                        be
                          ? (0, E.jsx)("div", {
                              className: "t3-user-bubble",
                              children: (0, E.jsx)(Cl, {
                                onOpenThreadReference: r,
                                rpc: e,
                                threadId: o.thread.id,
                                app: t,
                                vaultBridge: n,
                                markdown: oe,
                                fileMentions:
                                  G.context?.records ?? fe?.context?.records,
                              }),
                            })
                          : null,
                        (0, E.jsxs)("div", {
                          className: "t3-msg-meta is-user",
                          children: [
                            (0, E.jsx)("span", {
                              className: "t3-msg-time",
                              children: $M(G.updatedAt),
                            }),
                            be ? (0, E.jsx)(qM, { text: oe }) : null,
                          ],
                        }),
                      ],
                    },
                    ne.id,
                  );
                }
                if (ne.type === "assistant_message") {
                  let G = ne,
                    fe = G.messageId ? A.get(G.messageId) : void 0,
                    O = G.textOmitted && fe?.text ? fe.text : G.text || "";
                  return (0, E.jsxs)(
                    "div",
                    {
                      className: "t3-msg-assistant-wrap",
                      children: [
                        (0, E.jsx)("div", {
                          className: "t3-msg-assistant",
                          "data-assistant-message-id": G.messageId || ne.id,
                          children: (0, E.jsx)(Cl, {
                            onOpenThreadReference: r,
                            rpc: e,
                            threadId: o.thread.id,
                            app: t,
                            vaultBridge: n,
                            markdown: O,
                            streaming: G.streaming,
                          }),
                        }),
                        G.streaming
                          ? null
                          : (0, E.jsxs)("div", {
                              className: "t3-msg-meta is-assistant",
                              children: [
                                (0, E.jsx)(qM, { text: O }),
                                (0, E.jsx)("span", {
                                  className: "t3-msg-time",
                                  children: $M(G.updatedAt),
                                }),
                              ],
                            }),
                      ],
                    },
                    ne.id,
                  );
                }
                if (ne.type === "proposed_plan") {
                  let G = ne;
                  return (0, E.jsxs)(
                    "div",
                    {
                      className: "t3-plan-card",
                      children: [
                        (0, E.jsxs)("div", {
                          className: "t3-plan-header",
                          children: [
                            (0, E.jsx)(ga, { size: 13, strokeWidth: 1.75 }),
                            (0, E.jsx)("span", { children: "Proposed plan" }),
                          ],
                        }),
                        (0, E.jsx)(Cl, {
                          onOpenThreadReference: r,
                          rpc: e,
                          threadId: o.thread.id,
                          app: t,
                          vaultBridge: n,
                          markdown: G.markdown || "",
                          streaming: G.streaming,
                        }),
                      ],
                    },
                    ne.id,
                  );
                }
                if (ne.type === "approval_request") {
                  let G = ne;
                  return (0, E.jsx)(
                    nH,
                    { item: G, requestState: M.get(G.requestId), onRespond: m },
                    ne.id,
                  );
                }
                if (ne.type === "user_input_request") {
                  let G = ne;
                  return (0, E.jsx)(
                    rH,
                    { item: G, requestState: M.get(G.requestId), onSubmit: b },
                    ne.id,
                  );
                }
                return ne.type === "system_notice"
                  ? (0, E.jsx)(
                      "div",
                      { className: "t3-system-notice", children: ne.message },
                      ne.id,
                    )
                  : ne.type === "error"
                    ? (0, E.jsxs)(
                        "div",
                        {
                          className: "t3-error-banner",
                          children: [
                            (0, E.jsx)(Qt, { size: 14, strokeWidth: 1.75 }),
                            (0, E.jsx)("span", {
                              children:
                                ne.failure?.message || "Turn execution failed.",
                            }),
                          ],
                        },
                        ne.id,
                      )
                    : null;
              }),
              s
                ? (0, E.jsx)("div", {
                    className: "t3-working-footer",
                    children: (0, E.jsx)("span", {
                      className: "t3-working-shimmer",
                      children: "Working\u2026",
                    }),
                  })
                : null,
              (0, E.jsx)("div", { ref: g }),
            ],
          }),
        ],
      }),
      (0, E.jsx)("button", {
        type: "button",
        className: `t3-scroll-bottom-btn ${x ? "is-visible" : ""}`,
        "aria-label": "Torna in fondo",
        title: "Torna in fondo",
        tabIndex: x ? 0 : -1,
        onClick: () =>
          g.current?.scrollIntoView({ behavior: "smooth", block: "end" }),
        children: (0, E.jsx)(zc, { size: 15, strokeWidth: 2 }),
      }),
    ],
  });
};
var H = se(ze());
function Yh(t) {
  return (
    (t.lineage?.relationshipToParent || t.relationshipToParent) ===
      "subagent" || t.lineage?.sideChat === !0
  );
}
function oH(t) {
  return t.settledOverride === "settled";
}
function aH(t, e = Date.now()) {
  if (!t.snoozedUntil) return !1;
  let n = Date.parse(t.snoozedUntil);
  return !Number.isNaN(n) && n > e;
}
function iH(t, e = Date.now()) {
  return !t.archivedAt && !oH(t) && !aH(t, e);
}
function v0(t) {
  return t
    .filter((e) => iH(e))
    .slice()
    .sort((e, n) =>
      !!e.pinnedAt != !!n.pinnedAt
        ? e.pinnedAt
          ? -1
          : 1
        : (n.updatedAt || "").localeCompare(e.updatedAt || ""),
    );
}
function VM(t) {
  if (
    t?.settings?.defaultModelSelection?.instanceId &&
    t.settings.defaultModelSelection.model
  )
    return t.settings.defaultModelSelection;
  let e = (t?.providers || []).filter(
      (r) =>
        r.enabled !== !1 &&
        r.availability !== "unavailable" &&
        r.models.length > 0,
    ),
    n =
      e.find((r) => r.instanceId === "antigravity") ||
      e.find((r) => r.instanceId === "codex") ||
      e[0];
  if (n) {
    let r = n.models.find((o) => o.isDefault) || n.models[0];
    return { instanceId: n.instanceId, model: r.slug, options: [] };
  }
  return { instanceId: "codex", model: "gpt-6-astra", options: [] };
}
var jM = ({
  app: t,
  rpc: e,
  vaultBridge: n,
  settings: r,
  onUpdateSettings: o,
  registerExternalHandler: a,
  onOpenInDesktop: i,
  onOpenSettings: s,
}) => {
  let [l, u] = (0, j.useState)(!1),
    [c, d] = (0, j.useState)(null),
    [f, p] = (0, j.useState)(!1),
    [h, m] = (0, j.useState)(null),
    [b, g] = (0, j.useState)(""),
    [v, x] = (0, j.useState)(!1),
    S = (0, j.useRef)(null),
    [I, M] = (0, j.useState)(""),
    A = (0, j.useRef)(null),
    R = (0, j.useRef)(null),
    z = (0, j.useRef)(null),
    [P, Q] = (0, j.useState)(!0),
    [ne, Ee] = (0, j.useState)(14),
    [G, fe] = (0, j.useState)(!1),
    [O, te] = (0, j.useState)(r.sidebarOpen),
    [K, oe] = (0, j.useState)(!1),
    [be, ve] = (0, j.useState)(!1),
    [Z, _e] = (0, j.useState)(e.getConnectionState().state),
    [Be, Xe] = (0, j.useState)(e.getConnectionState().error),
    [nn, Rn] = (0, j.useState)(
      e.getConnectionState().endpoint?.httpBaseUrl || null,
    ),
    [$e, On] = (0, j.useState)(null),
    [rt, yn] = (0, j.useState)([]),
    [zr, bn] = (0, j.useState)([]),
    [He, Ne] = (0, j.useState)([]),
    [Se, Mt] = (0, j.useState)(r.selectedProjectId || ""),
    [_, ut] = (0, j.useState)(r.selectedThreadId || ""),
    V = (0, j.useRef)(null),
    [ee, Je] = (0, j.useState)(null),
    [mt, Nt] = (0, j.useState)(null),
    Re = _ || `new:${Se}`;
  (0, j.useEffect)(() => {
    Nt(null);
  }, [Re]);
  let $ = (0, j.useCallback)(() => Nt(null), []),
    [ae, he] = (0, j.useState)(null),
    [ce, Fe] = (0, j.useState)(null),
    [Wt, oo] = (0, j.useState)(r.defaultRuntimeMode),
    [ji, Vn] = (0, j.useState)(r.defaultInteractionMode),
    [Fa, Al] = (0, j.useState)(n.getLastActiveFile()?.basename || null),
    [sd, ao] = (0, j.useState)(!1),
    [Ki, Gi] = (0, j.useState)(!1),
    [Ml, jn] = (0, j.useState)(null),
    [io, tm] = (0, j.useState)(""),
    [Xi, nm] = (0, j.useState)([]),
    Pn = (0, j.useRef)([]),
    ot = (0, j.useRef)(-1),
    [so, za] = (0, j.useState)({ canGoBack: !1, canGoForward: !1 }),
    [Uo, Ua] = (0, j.useState)(null),
    lo = (0, j.useRef)(null),
    Rt = n.getVaultBasePath(),
    Ct = n.getVaultName(),
    Ji = (0, j.useMemo)(() => n.discoverVaultSkills(), [n]),
    or = (0, j.useRef)(!1),
    Qe = (0, j.useCallback)(() => {
      za({
        canGoBack: ot.current > 0,
        canGoForward: ot.current >= 0 && ot.current < Pn.current.length - 1,
      });
    }, []),
    Ye = (0, j.useCallback)(
      (C, y, k) => {
        if (
          ((V.current = C || null),
          Je(null),
          Mt(y),
          ut(C),
          o({ selectedProjectId: y, selectedThreadId: C }),
          k?.pushHistory !== !1 && C && Pn.current[ot.current] !== C)
        ) {
          let N = Pn.current.slice(0, ot.current + 1);
          (N.push(C),
            N.length > 50 && N.shift(),
            (Pn.current = N),
            (ot.current = N.length - 1),
            Qe());
        }
      },
      [o, Qe],
    ),
    Ha = (0, j.useCallback)((C, y) => {
      (lo.current !== null && window.clearTimeout(lo.current),
        Ua({ label: C, onUndo: y }),
        (lo.current = window.setTimeout(() => {
          (Ua(null), (lo.current = null));
        }, 5e3)));
    }, []);
  ((0, j.useEffect)(
    () => () => {
      lo.current !== null && window.clearTimeout(lo.current);
    },
    [],
  ),
    (0, j.useEffect)(() => {
      let C = A.current;
      if (!C) return;
      let y = () => {
        let F = C.getBoundingClientRect();
        F.width > 0 && Q(F.width < 680);
        let J = document.querySelector(".status-bar");
        if (J instanceof HTMLElement) {
          let X = J.getBoundingClientRect(),
            xe =
              X.width > 0 &&
              X.height > 0 &&
              X.left < F.right - 2 &&
              X.right > F.left + 2
                ? Math.max(0, F.bottom - X.top)
                : 0;
          xe > 0 && xe < 140 ? Ee(Math.ceil(xe) + 10) : Ee(14);
        } else Ee(14);
      };
      y();
      let k = new ResizeObserver(y);
      k.observe(C);
      let w = document.querySelector(".status-bar");
      w instanceof HTMLElement && k.observe(w);
      let N = t.workspace.on("layout-change", y);
      return (
        window.addEventListener("resize", y),
        () => {
          (k.disconnect(),
            t.workspace.offref(N),
            window.removeEventListener("resize", y));
        }
      );
    }, [t]),
    (0, j.useEffect)(() => {
      if (!K) return;
      let C = (y) => {
        R.current?.contains(y.target) || oe(!1);
      };
      return (
        window.addEventListener("mousedown", C),
        () => window.removeEventListener("mousedown", C)
      );
    }, [K]),
    (0, j.useEffect)(() => {
      let C = null,
        y = () => {
          let Le = n.captureLiveSelectionCitation();
          he((Ve) =>
            (!Ve && !Le) || (Ve && Le && Ve.signature === Le.signature)
              ? Ve
              : Le,
          );
        },
        k = () => {
          (C !== null && window.clearTimeout(C),
            (C = window.setTimeout(() => {
              ((C = null), y());
            }, 60)));
        },
        w = () => {
          let Le = t.workspace.getActiveFile();
          (n.trackActiveFile(Le),
            Al(n.getLastActiveFile()?.basename || null),
            k());
        },
        N = t.workspace.on("active-leaf-change", w),
        F = t.workspace.on("editor-change", k),
        J = () => {
          let Le = A.current,
            Ve = document.activeElement;
          (Le && Ve && Le.contains(Ve)) || k();
        },
        X = (Le) => {
          let Ve = A.current;
          (Ve &&
            Le.target instanceof globalThis.Node &&
            Ve.contains(Le.target)) ||
            k();
        },
        ie = () => {
          (C !== null && (window.clearTimeout(C), (C = null)), y());
        };
      (document.addEventListener("selectionchange", J),
        document.addEventListener("mouseup", X, !0),
        document.addEventListener("keyup", X, !0));
      let xe = A.current;
      return (
        xe?.addEventListener("focusin", ie),
        y(),
        () => {
          (C !== null && window.clearTimeout(C),
            t.workspace.offref(N),
            t.workspace.offref(F),
            document.removeEventListener("selectionchange", J),
            document.removeEventListener("mouseup", X, !0),
            document.removeEventListener("keyup", X, !0),
            xe?.removeEventListener("focusin", ie));
        }
      );
    }, [t, n]),
    (0, j.useEffect)(() => {
      let C = e.onStateChange((w, N) => {
        (_e(w),
          Xe(N),
          Rn(e.getConnectionState().endpoint?.httpBaseUrl || null));
      });
      e.connect().catch(() => {});
      let y = e.subscribeServerConfig((w) => {
          w.type === "snapshot"
            ? On(w.config)
            : w.type === "providersUpdated"
              ? On((N) => N && { ...N, providers: w.payload.providers })
              : w.type === "settingsUpdated" &&
                On((N) => N && { ...N, settings: w.payload.settings });
        }),
        k = e.subscribeShell((w) => {
          w.kind === "snapshot"
            ? w.resolvedRepositoryIdentityRoots
              ? yn((N) => {
                  let F = new Map(N.map((J) => [J.id, J]));
                  for (let J of w.snapshot.projects || []) F.set(J.id, J);
                  return Array.from(F.values());
                })
              : (yn(w.snapshot.projects || []),
                bn((w.snapshot.threads || []).filter(Yh)),
                Ne((w.snapshot.threads || []).filter((N) => !Yh(N))))
            : w.kind === "project.updated"
              ? yn((N) => {
                  let F = N.findIndex((J) => J.id === w.project.id);
                  if (F >= 0) {
                    let J = [...N];
                    return ((J[F] = w.project), J);
                  }
                  return [w.project, ...N];
                })
              : w.kind === "project.removed"
                ? yn((N) => N.filter((F) => F.id !== w.projectId))
                : w.kind === "thread.updated"
                  ? (bn((N) =>
                      Yh(w.thread)
                        ? [...N.filter((F) => F.id !== w.thread.id), w.thread]
                        : N.filter((F) => F.id !== w.thread.id),
                    ),
                    Ne((N) => {
                      if (Yh(w.thread))
                        return N.filter((J) => J.id !== w.thread.id);
                      let F = N.findIndex((J) => J.id === w.thread.id);
                      if (F >= 0) {
                        let J = [...N];
                        return ((J[F] = w.thread), J);
                      }
                      return [w.thread, ...N];
                    }))
                  : w.kind === "thread.removed" &&
                    (bn((N) => N.filter((F) => F.id !== w.threadId)),
                    Ne((N) => N.filter((F) => F.id !== w.threadId)));
        });
      return () => {
        (C(), y(), k());
      };
    }, [e]),
    (0, j.useEffect)(() => {
      Z === "connected" &&
        !$e &&
        e
          .getConfig()
          .then((C) => On(C))
          .catch(() => {});
    }, [Z, $e, e]));
  let rn = (0, j.useMemo)(() => {
    if (!Rt) return null;
    let C = Rr(Rt);
    return rt.find((y) => !y.archivedAt && Rr(y.workspaceRoot) === C) || null;
  }, [rt, Rt]);
  ((0, j.useEffect)(() => {
    if (
      Z !== "connected" ||
      !r.autoRegisterVaultProject ||
      !Rt ||
      rn ||
      or.current ||
      rt.length === 0
    )
      return;
    or.current = !0;
    let C = VM($e);
    e.createProject({
      title: Ct || "Obsidian Vault",
      workspaceRoot: Rt,
      defaultModelSelection: C,
    })
      .then((y) => {
        (Mt(y), o({ selectedProjectId: y }));
      })
      .catch(() => {
        or.current = !1;
      });
  }, [Z, r.autoRegisterVaultProject, Rt, Ct, rn, rt.length, $e, e, o]),
    (0, j.useEffect)(() => {
      if (_ && He.some((w) => w.id === _ && !w.archivedAt)) {
        ((V.current = null),
          Pn.current.length === 0 &&
            ((Pn.current = [_]), (ot.current = 0), Qe()));
        return;
      }
      if (V.current === _) return;
      let C = rn?.id || Se || rt[0]?.id || "",
        y = v0(He),
        k = (C ? y.find((w) => w.projectId === C) : void 0) || y[0];
      k ? Ye(k.id, k.projectId) : !Se && C && Mt(C);
    }, [He, rt, rn, Se, _, Ye, Qe]),
    (0, j.useEffect)(() => {
      if (!_ || Z !== "connected") {
        Je(null);
        return;
      }
      Je(null);
      let C = e.subscribeThread(
        _,
        (y) => {
          Je((k) => jf(k, y));
        },
        (y) => new Ge.Notice(`Errore caricamento thread: ${y.message}`),
      );
      return () => C();
    }, [_, Z, e]));
  let dt = (0, j.useMemo)(() => He.find((C) => C.id === _) || null, [He, _]),
    ft = (0, j.useMemo)(
      () =>
        rt.find((C) => C.id === (dt?.projectId || Se)) || rn || rt[0] || null,
      [rt, dt, Se, rn],
    ),
    Dn = (0, j.useMemo)(
      () =>
        ee?.thread?.modelSelection
          ? ee.thread.modelSelection
          : dt?.modelSelection
            ? dt.modelSelection
            : ce || VM($e),
      [ee, dt, ce, $e],
    ),
    ar = ee?.thread?.runtimeMode || dt?.runtimeMode || Wt;
  (0, j.useEffect)(() => {
    if (Z !== "connected" || !ft?.workspaceRoot) return;
    let C = !1;
    return (
      e
        .call("server.refreshProviders", {
          instanceId: Dn.instanceId,
          cwd: ft.workspaceRoot,
          usageLimitsCommand: !0,
        })
        .then((y) => {
          !C && y.providers && On((k) => k && { ...k, providers: y.providers });
        })
        .catch(() => {}),
      () => {
        C = !0;
      }
    );
  }, [Z, ft?.workspaceRoot, Dn.instanceId, e]);
  let ge = ee?.thread?.interactionMode || dt?.interactionMode || ji,
    Ho = !!(
      ee?.thread?.activeRunId ||
      dt?.activeRunId ||
      dt?.activityRunStatus === "running" ||
      dt?.activityRunStatus === "starting" ||
      dt?.activityRunStatus === "preparing"
    ),
    Qi = (0, j.useMemo)(
      () =>
        ee
          ? (ee.visibleTurnItems && ee.visibleTurnItems.length > 0) ||
            (ee.turnItems && ee.turnItems.length > 0)
            ? !1
            : ee.messages.length === 0
          : !0,
      [ee],
    ),
    Kn = (0, j.useCallback)(
      (C) => {
        if (C !== _) return;
        let y = v0(He).filter((k) => k.id !== C);
        y.length > 0
          ? Ye(y[0].id, y[0].projectId)
          : (ut(""), o({ selectedThreadId: "" }));
      },
      [_, He, Ye, o],
    ),
    Nl = (0, j.useCallback)(
      (C) => {
        let y = new Date().toISOString();
        (Ne((k) =>
          k.map((w) =>
            w.id === C.id
              ? { ...w, settledOverride: "settled", settledAt: y }
              : w,
          ),
        ),
          Kn(C.id),
          e.settleThread(C.id, C.latestRunId).catch((k) => {
            new Ge.Notice(
              `Impossibile completare settle: ${k instanceof Error ? k.message : String(k)}`,
            );
          }),
          Ha("Thread settled", () => {
            (Ua(null),
              Ne((k) =>
                k.map((w) =>
                  w.id === C.id
                    ? {
                        ...w,
                        settledOverride: "active",
                        unsettledAt: new Date().toISOString(),
                      }
                    : w,
                ),
              ),
              e.unsettleThread(C.id).catch(() => {}),
              Ye(C.id, C.projectId));
          }));
      },
      [e, Kn, Ha, Ye],
    ),
    Rl = (0, j.useCallback)(
      (C) => {
        let y = new Date().toISOString();
        (Ne((k) =>
          k.map((w) =>
            w.id === C.id
              ? { ...w, settledOverride: "active", unsettledAt: y }
              : w,
          ),
        ),
          e.unsettleThread(C.id).catch((k) => {
            new Ge.Notice(
              `Errore un-settle: ${k instanceof Error ? k.message : String(k)}`,
            );
          }));
      },
      [e],
    ),
    $a = (0, j.useCallback)(
      (C, y) => {
        let k = new Date().toISOString();
        (Ne((w) =>
          w.map((N) =>
            N.id === C.id ? { ...N, snoozedUntil: y, snoozedAt: k } : N,
          ),
        ),
          Kn(C.id),
          e.snoozeThread(C.id, y).catch((w) => {
            new Ge.Notice(
              `Errore snooze: ${w instanceof Error ? w.message : String(w)}`,
            );
          }),
          Ha("Thread snoozed", () => {
            (Ua(null),
              Ne((w) =>
                w.map((N) =>
                  N.id === C.id
                    ? { ...N, snoozedUntil: null, snoozedAt: null }
                    : N,
                ),
              ),
              e.unsnoozeThread(C.id).catch(() => {}),
              Ye(C.id, C.projectId));
          }));
      },
      [e, Kn, Ha, Ye],
    ),
    rm = (0, j.useCallback)(
      (C) => {
        (Ne((y) =>
          y.map((k) =>
            k.id === C.id ? { ...k, snoozedUntil: null, snoozedAt: null } : k,
          ),
        ),
          e.unsnoozeThread(C.id).catch((y) => {
            new Ge.Notice(
              `Errore wake: ${y instanceof Error ? y.message : String(y)}`,
            );
          }));
      },
      [e],
    ),
    ld = (0, j.useCallback)(() => {
      for (let C = ot.current - 1; C >= 0; C -= 1) {
        let y = Pn.current[C],
          k = He.find((w) => w.id === y && !w.archivedAt);
        if (k) {
          ((ot.current = C), Qe(), Ye(k.id, k.projectId, { pushHistory: !1 }));
          return;
        }
      }
    }, [He, Qe, Ye]),
    cd = (0, j.useCallback)(() => {
      for (let C = ot.current + 1; C < Pn.current.length; C += 1) {
        let y = Pn.current[C],
          k = He.find((w) => w.id === y && !w.archivedAt);
        if (k) {
          ((ot.current = C), Qe(), Ye(k.id, k.projectId, { pushHistory: !1 }));
          return;
        }
      }
    }, [He, Qe, Ye]);
  (0, j.useEffect)(() => {
    let C = A.current;
    if (!C) return;
    let y = (k) => {
      if (
        !(
          !(k.target instanceof globalThis.Node) ||
          !C.contains(k.target) ||
          be
        ) &&
        !(!(k.metaKey || k.ctrlKey) || k.altKey)
      ) {
        if (!k.shiftKey && k.key.toLowerCase() === "f") {
          (k.preventDefault(),
            k.stopImmediatePropagation(),
            u(!0),
            C.querySelector(".t3-chat-search input")?.focus());
          return;
        }
        if (!k.shiftKey && k.key.toLowerCase() === "n") {
          (k.preventDefault(), k.stopPropagation(), ve(!0), fe(!1));
          return;
        }
        if (!k.shiftKey && k.key >= "1" && k.key <= "9") {
          let w = Number.parseInt(k.key, 10) - 1,
            F = v0(He)[w];
          F &&
            (k.preventDefault(),
            k.stopPropagation(),
            Ye(F.id, F.projectId),
            fe(!1));
          return;
        }
        if (!k.shiftKey && k.key.toLowerCase() === "z" && Uo) {
          let w = k.target;
          (w &&
            (w.tagName === "INPUT" ||
              w.tagName === "TEXTAREA" ||
              w.isContentEditable)) ||
            (k.preventDefault(), Uo.onUndo());
        }
      }
    };
    return (
      window.addEventListener("keydown", y, !0),
      () => window.removeEventListener("keydown", y, !0)
    );
  }, [He, Uo, Ye, be]);
  let ud = (0, j.useCallback)(
      async (C) => {
        if (_ && He.some((w) => w.id === _ && !w.archivedAt)) return _;
        let y = C || ft?.id || rn?.id;
        if (
          (!y &&
            Rt &&
            r.autoRegisterVaultProject &&
            (y = await e.createProject({
              title: Ct || "Obsidian Vault",
              workspaceRoot: Rt,
              defaultModelSelection: Dn,
            })),
          !y)
        )
          throw new Error(
            "Collega il vault a un progetto T3 o abilita il collegamento automatico nelle impostazioni.",
          );
        let k = await e.createThread({
          projectId: y,
          title: "New thread",
          modelSelection: Dn,
          runtimeMode: ar,
          interactionMode: ge,
        });
        return (Ye(k, y), k);
      },
      [_, He, ft, rn, Rt, Ct, e, Dn, ar, ge, Ye, r.autoRegisterVaultProject],
    ),
    co = (0, j.useCallback)(
      async (C) => {
        if (!C) {
          ve(!0);
          return;
        }
        ve(!1);
        try {
          let y = C || ft?.id || rn?.id || rt[0]?.id;
          if (
            (!y &&
              Rt &&
              r.autoRegisterVaultProject &&
              (y = await e.createProject({
                title: Ct || "Obsidian Vault",
                workspaceRoot: Rt,
                defaultModelSelection: Dn,
              })),
            !y)
          )
            throw new Error(
              "Collega il vault a un progetto T3 o abilita il collegamento automatico nelle impostazioni.",
            );
          let k = await e.createThread({
            projectId: y,
            title: "New thread",
            modelSelection:
              rt.find((w) => w.id === y)?.defaultModelSelection || Dn,
            runtimeMode: r.defaultRuntimeMode,
            interactionMode: r.defaultInteractionMode,
          });
          (Ye(k, y), z.current?.focus());
        } catch (y) {
          new Ge.Notice(y instanceof Error ? y.message : String(y));
        }
      },
      [
        ft?.id,
        rn?.id,
        rt,
        Rt,
        Ct,
        e,
        Dn,
        r.autoRegisterVaultProject,
        r.defaultRuntimeMode,
        r.defaultInteractionMode,
        Ye,
      ],
    ),
    ir = (0, j.useCallback)(
      async (C) => {
        let y = C.text.trim(),
          { citations: k, skills: w, attachments: N } = C;
        if (!y && k.length === 0 && w.length === 0 && N.length === 0) return !1;
        try {
          let F = await ud(),
            J = k.filter(
              (Le) =>
                (Le.kind === "selection" && Le.excerpt) ||
                (Le.kind !== "assistant" &&
                  (Le.comment || Le.kind === "heading" || Le.kind === "block")),
            ),
            ie = (n.formatCitationsPromptPrefix(J) + y).trim(),
            xe = n.buildComposerContext(k, w);
          return (
            await e.dispatchMessage({
              threadId: F,
              text: ie,
              context: xe,
              attachments: N,
              modelSelection: Dn,
              titleSeed:
                y.slice(0, 60) || k[0]?.label || N[0]?.name || "Obsidian note",
              isThreadActive: Ho,
            }),
            !0
          );
        } catch (F) {
          return (
            new Ge.Notice(
              `Errore invio: ${F instanceof Error ? F.message : String(F)}`,
            ),
            !1
          );
        }
      },
      [ud, n, e, Dn, Ho],
    ),
    Yi = (0, j.useCallback)(
      (C, y) => {
        Nt({ citation: C, left: y.left, top: y.bottom + 8, draftKey: Re });
      },
      [Re],
    ),
    Zi = (0, j.useCallback)(
      (C) => {
        let y = n.captureSelectionCitation() || n.captureActiveNoteCitation();
        if (!y) {
          new Ge.Notice("Nessun file attivo trovato.");
          return;
        }
        z.current?.insertCitation(y);
      },
      [n],
    ),
    om = (0, j.useCallback)(
      (C, y) => {
        Yi(
          {
            id: crypto.randomUUID(),
            kind: "assistant",
            label: "Assistant quote",
            vaultPath: "",
            absolutePath: "",
            assistantQuote: C,
          },
          y,
        );
      },
      [Yi],
    ),
    es = (0, j.useCallback)(() => {
      let C = n.captureActiveNoteCitation();
      C && z.current?.insertCitation(C);
    }, [n]),
    ts = (0, j.useCallback)(() => {
      let C = n.captureSelectionCitation();
      C
        ? z.current?.insertCitation(C)
        : new Ge.Notice("Seleziona prima del testo in una nota Obsidian.");
    }, [n]);
  (0, j.useEffect)(
    () =>
      a((C) => {
        if (C.type === "cite" && C.citation)
          z.current?.insertCitation(C.citation);
        else if (C.type === "prompt") {
          let y = C.citation ? [C.citation] : [];
          ir({
            text: C.prompt || "",
            citations: y,
            skills: [],
            attachments: [],
          });
        } else if (C.type === "new-thread") {
          let y = rn?.id || ft?.id;
          co(y);
        }
      }),
    [a, ir, rn, ft, co],
  );
  let $o = async () => {
      if (_) {
        (ao(!0), Gi(!0), jn(null));
        try {
          let C = await e.getFullThreadDiff(_);
          (nm(C.files || []), tm(C.diff || ""));
        } catch (C) {
          jn(C instanceof Error ? C.message : String(C));
        } finally {
          Gi(!1);
        }
      }
    },
    uo = P ? G : O,
    qo = () => {
      if (P) fe((C) => !C);
      else {
        let C = !O;
        (te(C), o({ sidebarOpen: C }));
      }
    },
    dd = () => {
      P ? fe(!1) : (te(!1), o({ sidebarOpen: !1 }));
    },
    Ol = ee?.thread?.title || dt?.title || "New thread",
    on = !!(
      _ &&
      ee?.thread.id === _ &&
      Ol === "New thread" &&
      Qi &&
      !Ho &&
      !ee.runs?.length &&
      !dt?.latestRunId
    ),
    qa = (0, j.useRef)(He);
  qa.current = He;
  let Pl = (0, j.useCallback)(
    (C, y) => {
      let k = $e?.environment?.environmentId,
        w = (() => {
          try {
            return decodeURIComponent(C);
          } catch {
            return C;
          }
        })(),
        N = qa.current,
        F = N.find((J) => J.id === C) ?? N.find((J) => J.id === w);
      (!y || y === k) && F
        ? Ye(F.id, F.projectId)
        : new Ge.Notice("Conversazione non disponibile in questo ambiente T3.");
    },
    [$e?.environment?.environmentId, Ye],
  );
  async function fd() {
    if (!on || I || z.current?.isSending()) return;
    let C = _;
    M(C);
    try {
      (await e.deleteThread(C),
        z.current?.discardDraft(C),
        ut((y) => (y === C ? "" : y)));
    } catch (y) {
      new Ge.Notice(`Bozza non scartata: ${String(y)}`);
    } finally {
      M("");
    }
  }
  let Dl = (0, j.useMemo)(() => {
      if ($e?.settings?.favorites) return $e.settings.favorites;
      let C = r.favoriteModels || [],
        y = $e?.settings?.favorites || [],
        k = new Set(),
        w = [];
      for (let N of [...C, ...y]) {
        let F = `${N.provider}::${N.model}`;
        k.has(F) || (k.add(F), w.push(N));
      }
      return w;
    }, [r.favoriteModels, $e?.settings?.favorites]),
    am = (0, j.useCallback)(
      (C, y) => {
        let k = Dl,
          w = k.some((F) => F.provider === C && F.model === y),
          N = w
            ? k.filter((F) => !(F.provider === C && F.model === y))
            : [...k, { provider: C, model: y }];
        e.call("server.updateSettings", {
          patch: {
            setModelFavorites: [{ provider: C, model: y, favorite: !w }],
          },
        })
          .then((F) => {
            (On((J) => J && { ...J, settings: F }), o({ favoriteModels: N }));
          })
          .catch((F) => new Ge.Notice(`Errore preferiti: ${F.message}`));
      },
      [Dl, e, o],
    );
  return (0, H.jsxs)("div", {
    ref: A,
    tabIndex: -1,
    style: { "--t3-bottom-clearance": `${ne}px` },
    className: `t3-shell ${P ? "is-narrow" : "is-wide"} ${uo ? "has-sidebar" : "no-sidebar"}`,
    children: [
      P && G
        ? (0, H.jsx)("div", {
            className: "t3-sheet-backdrop",
            "aria-hidden": "true",
            onClick: () => fe(!1),
          })
        : null,
      uo
        ? (0, H.jsx)(wT, {
            projects: rt,
            threads: He,
            selectedProjectId: ft?.id || Se,
            selectedThreadId: _,
            vaultBasePath: Rt,
            vaultName: Ct,
            connectionState: Z,
            connectionError: Be,
            serverOrigin: nn,
            isDrawer: P,
            canGoBack: so.canGoBack,
            canGoForward: so.canGoForward,
            undoNotice: Uo,
            onGoBack: ld,
            onGoForward: cd,
            onCloseDrawer: dd,
            onSelectThread: (C) => Ye(C.id, C.projectId),
            onNewThread: () => void co(),
            onRegisterVaultProject: () => {
              Rt &&
                e
                  .createProject({
                    title: Ct || "Obsidian Vault",
                    workspaceRoot: Rt,
                    defaultModelSelection: Dn,
                  })
                  .then((C) => {
                    (Mt(C), new Ge.Notice(`Vault "${Ct}" collegato a T3 Code`));
                  })
                  .catch((C) => new Ge.Notice(String(C)));
            },
            onSettleThread: Nl,
            onUnsettleThread: Rl,
            onSnoozeThread: $a,
            onUnsnoozeThread: rm,
            onOpenSettings: s,
            onOpenDiff: () => void $o(),
            onReconnect: () => {
              e.connect().catch((C) => new Ge.Notice(String(C)));
            },
          })
        : null,
      (0, H.jsxs)("main", {
        className: "t3-main",
        children: [
          (0, H.jsxs)("header", {
            "data-chat-header": "true",
            className: "t3-topbar",
            children: [
              (0, H.jsxs)("div", {
                className: "t3-topbar-left",
                children: [
                  !uo || P
                    ? (0, H.jsx)("button", {
                        type: "button",
                        className: "t3-icon-btn t3-sidebar-trigger",
                        "aria-label": uo
                          ? "Nascondi sidebar"
                          : t3Label("Show sidebar", "Mostra sidebar"),
                        "aria-pressed": uo,
                        onClick: qo,
                        children: (0, H.jsx)(ba, {
                          size: 16,
                          strokeWidth: 1.75,
                        }),
                      })
                    : null,
                  (0, H.jsx)("nav", {
                    className: "t3-breadcrumb",
                    children: (0, H.jsxs)("ol", {
                      children: [
                        ft
                          ? (0, H.jsxs)(H.Fragment, {
                              children: [
                                (0, H.jsx)("li", {
                                  className: "t3-breadcrumb-project",
                                  children: (0, H.jsx)("span", {
                                    children: ft.title,
                                  }),
                                }),
                                (0, H.jsx)("li", {
                                  "aria-hidden": "true",
                                  className: "t3-breadcrumb-sep",
                                  children: "/",
                                }),
                              ],
                            })
                          : null,
                        (0, H.jsxs)("li", {
                          className: "t3-breadcrumb-current",
                          ref: R,
                          children: [
                            (0, H.jsxs)("button", {
                              type: "button",
                              className: "t3-thread-title-btn",
                              "aria-haspopup": "menu",
                              "aria-expanded": K,
                              onClick: () => oe((C) => !C),
                              children: [
                                (0, H.jsx)("span", {
                                  className: "t3-thread-title-text",
                                  children: Ol,
                                }),
                                (0, H.jsx)(wn, {
                                  size: 14,
                                  strokeWidth: 1.75,
                                  className: "t3-title-chevron",
                                }),
                              ],
                            }),
                            K
                              ? (0, H.jsxs)("div", {
                                  className: "t3-header-dropdown",
                                  role: "menu",
                                  children: [
                                    ft
                                      ? (0, H.jsxs)("button", {
                                          type: "button",
                                          className: "t3-popover-item",
                                          onClick: () => {
                                            (oe(!1), co(ft.id));
                                          },
                                          children: [
                                            (0, H.jsx)(Yt, {
                                              size: 13,
                                              strokeWidth: 1.75,
                                            }),
                                            (0, H.jsxs)("span", {
                                              children: [
                                                "New thread in ",
                                                ft.title,
                                              ],
                                            }),
                                          ],
                                        })
                                      : null,
                                    dt
                                      ? (0, H.jsxs)("button", {
                                          type: "button",
                                          className: "t3-popover-item",
                                          onClick: () => {
                                            (oe(!1), Nl(dt));
                                          },
                                          children: [
                                            (0, H.jsx)(kt, {
                                              size: 13,
                                              strokeWidth: 1.75,
                                            }),
                                            (0, H.jsx)("span", {
                                              children: "Settle thread",
                                            }),
                                          ],
                                        })
                                      : null,
                                    (0, H.jsxs)("button", {
                                      type: "button",
                                      className: "t3-popover-item",
                                      onClick: () => {
                                        (oe(!1), i(ft?.workspaceRoot, _));
                                      },
                                      children: [
                                        (0, H.jsx)(Xr, {
                                          size: 13,
                                          strokeWidth: 1.75,
                                        }),
                                        (0, H.jsx)("span", {
                                          children: "Open in T3 Code Desktop",
                                        }),
                                      ],
                                    }),
                                    _
                                      ? (0, H.jsxs)(H.Fragment, {
                                          children: [
                                            dt
                                              ? (0, H.jsxs)(H.Fragment, {
                                                  children: [
                                                    (0, H.jsxs)("button", {
                                                      type: "button",
                                                      className:
                                                        "t3-popover-item",
                                                      onClick: () => {
                                                        (oe(!1),
                                                          (dt.pinnedAt
                                                            ? e.unpinThread(_)
                                                            : e.pinThread(_)
                                                          ).catch(
                                                            (y) =>
                                                              new Ge.Notice(
                                                                String(y),
                                                              ),
                                                          ));
                                                      },
                                                      children: [
                                                        dt.pinnedAt
                                                          ? (0, H.jsx)(tu, {
                                                              size: 13,
                                                              strokeWidth: 1.75,
                                                            })
                                                          : (0, H.jsx)(mi, {
                                                              size: 13,
                                                              strokeWidth: 1.75,
                                                            }),
                                                        (0, H.jsx)("span", {
                                                          children: dt.pinnedAt
                                                            ? "Rimuovi dai fissati"
                                                            : "Fissa conversazione",
                                                        }),
                                                      ],
                                                    }),
                                                    (0, H.jsxs)("button", {
                                                      type: "button",
                                                      className:
                                                        "t3-popover-item",
                                                      onClick: () => {
                                                        (oe(!1),
                                                          m(dt),
                                                          g(dt.title || ""));
                                                      },
                                                      children: [
                                                        (0, H.jsx)(hi, {
                                                          size: 13,
                                                          strokeWidth: 1.75,
                                                        }),
                                                        (0, H.jsx)("span", {
                                                          children:
                                                            "Rinomina conversazione\u2026",
                                                        }),
                                                      ],
                                                    }),
                                                    (0, H.jsxs)("button", {
                                                      type: "button",
                                                      className:
                                                        "t3-popover-item",
                                                      onClick: () => {
                                                        (oe(!1),
                                                          e
                                                            .regenerateThreadTitle(
                                                              _,
                                                            )
                                                            .catch(
                                                              (C) =>
                                                                new Ge.Notice(
                                                                  String(C),
                                                                ),
                                                            ));
                                                      },
                                                      children: [
                                                        (0, H.jsx)(er, {
                                                          size: 13,
                                                          strokeWidth: 1.75,
                                                        }),
                                                        (0, H.jsx)("span", {
                                                          children:
                                                            "Rigenera titolo",
                                                        }),
                                                      ],
                                                    }),
                                                    (0, H.jsxs)("button", {
                                                      type: "button",
                                                      className:
                                                        "t3-popover-item",
                                                      onClick: async () => {
                                                        oe(!1);
                                                        try {
                                                          let C =
                                                            await e.forkThread(
                                                              _,
                                                            );
                                                          (ut(C),
                                                            o({
                                                              selectedThreadId:
                                                                C,
                                                            }));
                                                        } catch (C) {
                                                          new Ge.Notice(
                                                            `Fork fallito: ${String(C)}`,
                                                          );
                                                        }
                                                      },
                                                      children: [
                                                        (0, H.jsx)(Xc, {
                                                          size: 13,
                                                          strokeWidth: 1.75,
                                                        }),
                                                        (0, H.jsx)("span", {
                                                          children:
                                                            "Fork conversazione",
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                })
                                              : null,
                                            (0, H.jsx)("div", {
                                              className: "t3-popover-sep",
                                            }),
                                            (0, H.jsxs)("button", {
                                              type: "button",
                                              className: "t3-popover-item",
                                              onClick: () => {
                                                (oe(!1),
                                                  e.archiveThread(_),
                                                  Kn(_));
                                              },
                                              children: [
                                                (0, H.jsx)(Fc, {
                                                  size: 13,
                                                  strokeWidth: 1.75,
                                                }),
                                                (0, H.jsx)("span", {
                                                  children: "Archive thread",
                                                }),
                                              ],
                                            }),
                                            (0, H.jsxs)("button", {
                                              type: "button",
                                              className:
                                                "t3-popover-item is-danger",
                                              onClick: () => {
                                                (oe(!1),
                                                  d(
                                                    He.find(
                                                      (C) => C.id === _,
                                                    ) ?? null,
                                                  ));
                                              },
                                              children: [
                                                (0, H.jsx)(au, {
                                                  size: 13,
                                                  strokeWidth: 1.75,
                                                }),
                                                (0, H.jsx)("span", {
                                                  children:
                                                    "Elimina conversazione\u2026",
                                                }),
                                              ],
                                            }),
                                          ],
                                        })
                                      : null,
                                  ],
                                })
                              : null,
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
              (0, H.jsxs)("div", {
                className: "t3-topbar-right",
                children: [
                  on &&
                    (0, H.jsx)("button", {
                      type: "button",
                      className: "t3-icon-btn",
                      title: t3Label("Discard draft", "Scarta bozza"),
                      "aria-label": t3Label("Discard draft", "Scarta bozza"),
                      disabled: !!I,
                      onClick: () => void fd(),
                      children: (0, H.jsx)(Pt, { size: 14 }),
                    }),
                  Z !== "connected"
                    ? (0, H.jsxs)("button", {
                        type: "button",
                        className: "t3-pill-btn is-warn",
                        onClick: () =>
                          void e
                            .connect()
                            .catch((C) => new Ge.Notice(String(C))),
                        children: [
                          (0, H.jsx)(In, { size: 12, strokeWidth: 1.75 }),
                          (0, H.jsx)("span", {
                            children:
                              Z === "connecting"
                                ? "Connecting\u2026"
                                : "Reconnect",
                          }),
                        ],
                      })
                    : null,
                  _
                    ? (0, H.jsx)("button", {
                        type: "button",
                        className: `t3-icon-btn ${sd ? "is-active" : ""}`,
                        "aria-label": "Thread changes / diff",
                        onClick: () => void $o(),
                        children: (0, H.jsx)(pi, {
                          size: 16,
                          strokeWidth: 1.75,
                        }),
                      })
                    : null,
                  ft || Rt
                    ? (0, H.jsx)("button", {
                        type: "button",
                        className: "t3-icon-btn",
                        "aria-label": "New thread",
                        onClick: () => void co(),
                        children: (0, H.jsx)(Yt, {
                          size: 16,
                          strokeWidth: 1.75,
                        }),
                      })
                    : null,
                ],
              }),
            ],
          }),
          Z === "error" && Be
            ? (0, H.jsxs)("div", {
                className: "t3-conn-banner",
                children: [
                  (0, H.jsx)("span", { children: Be }),
                  e.isEngineOffline()
                    ? (0, H.jsx)("button", {
                        type: "button",
                        onClick: () => {
                          (new Ge.Notice(
                            t3Label("Starting T3 Code\u2026", "Avvio di T3 Code\u2026"),
                          ),
                            e
                              .startBackgroundService()
                              .catch((C) => new Ge.Notice(String(C))));
                        },
                        children:
                          e.getOfflineServiceState() === "installed"
                            ? t3Label("Start service", "Avvia servizio")
                            : t3Desktop()
                              ? t3Label("Open T3 Code", "Apri T3 Code")
                              : t3Label("Install service", "Installa servizio"),
                      })
                    : null,
                  (0, H.jsx)("button", {
                    type: "button",
                    onClick: () =>
                      void e.connect().catch((C) => new Ge.Notice(String(C))),
                    children: t3Label("Retry", "Riprova"),
                  }),
                ],
              })
            : null,
          (0, H.jsxs)("div", {
            className: `t3-stage ${Qi ? "is-empty-stage" : "is-chat-stage"}`,
            children: [
              h &&
                (0, H.jsxs)("form", {
                  className: "t3-chat-search",
                  role: "group",
                  "aria-label": "Rinomina conversazione",
                  onSubmit: async (C) => {
                    C.preventDefault();
                    let y = b.trim();
                    if (y) {
                      x(!0);
                      try {
                        (await e.renameThread(h.id, y), m(null));
                      } catch (k) {
                        new Ge.Notice(`Impossibile rinominare: ${String(k)}`);
                      } finally {
                        x(!1);
                      }
                    }
                  },
                  children: [
                    (0, H.jsx)("input", {
                      type: "text",
                      className: "t3-chat-search-input",
                      value: b,
                      onChange: (C) => g(C.target.value),
                      placeholder: "Nuovo titolo\u2026",
                      autoFocus: !0,
                      disabled: v,
                    }),
                    (0, H.jsx)("button", {
                      type: "button",
                      disabled: v,
                      onClick: () => m(null),
                      children: "Annulla",
                    }),
                    (0, H.jsx)("button", {
                      type: "submit",
                      disabled: v || !b.trim(),
                      children: v ? "Salvataggio\u2026" : "Salva",
                    }),
                  ],
                }),
              c &&
                (0, H.jsxs)("div", {
                  className: "t3-chat-search",
                  role: "group",
                  "aria-label": "Conferma eliminazione",
                  children: [
                    (0, H.jsxs)("span", {
                      children: [
                        "Eliminare \xAB",
                        c.title,
                        "\xBB anche da T3 Code?",
                      ],
                    }),
                    (0, H.jsx)("button", {
                      type: "button",
                      disabled: f,
                      onClick: () => d(null),
                      children: "Annulla",
                    }),
                    (0, H.jsx)("button", {
                      type: "button",
                      disabled: f,
                      onClick: async () => {
                        p(!0);
                        try {
                          (await e.deleteThread(c.id),
                            ut((C) => (C === c.id ? "" : C)),
                            d(null));
                        } catch (C) {
                          new Ge.Notice(
                            `Impossibile eliminare la conversazione: ${String(C)}`,
                          );
                        } finally {
                          p(!1);
                        }
                      },
                      children: f ? "Eliminazione\u2026" : "Elimina",
                    }),
                  ],
                }),
              l &&
                (0, H.jsx)(
                  Ew,
                  {
                    bodyRef: S,
                    revision: ee,
                    onClose: () => {
                      (u(!1), z.current?.focus());
                    },
                  },
                  _,
                ),
              (0, H.jsxs)("div", {
                className: "t3-main-body",
                ref: S,
                children: [
                  (0, H.jsx)(
                    BM,
                    {
                      app: t,
                      rpc: e,
                      vaultBridge: n,
                      threads: agentRows(_, zr, ee),
                    },
                    _,
                  ),
                  (0, H.jsx)(WM, {
                    app: t,
                    rpc: e,
                    vaultBridge: n,
                    projection: ee,
                    activeProject: ft,
                    projects: rt,
                    isRunning: Ho,
                    hasActiveNote: !!Fa,
                    activeNoteName: Fa,
                    onSelectProject: (C) => {
                      (Mt(C),
                        ut(""),
                        o({ selectedProjectId: C, selectedThreadId: "" }));
                    },
                    onQuickPrompt: (C) => {
                      let y = n.captureActiveNoteCitation();
                      ir({
                        text: C,
                        citations: y ? [y] : [],
                        skills: [],
                        attachments: [],
                      });
                    },
                    hasSelection: !!ae,
                    environmentId: $e?.environment?.environmentId,
                    onOpenThreadReference: Pl,
                    onCiteContext: Zi,
                    onCiteAssistant: om,
                    onRespondApproval: (C, y) => {
                      _ &&
                        e.respondRuntimeRequest({
                          threadId: _,
                          requestId: C,
                          decision: y,
                        });
                    },
                    onRespondUserInput: (C, y) => {
                      _ &&
                        e.respondRuntimeRequest({
                          threadId: _,
                          requestId: C,
                          answers: y,
                        });
                    },
                  }),
                ],
              }),
              (() => {
                let C = (ee?.runs ?? []).filter((k) => k.status === "queued"),
                  y = ee?.thread?.activeRunId ?? dt?.activeRunId;
                return !_ || C.length === 0
                  ? null
                  : (0, H.jsxs)("div", {
                      className: "t3-queued-bar",
                      role: "region",
                      "aria-label": "Messaggi in coda",
                      children: [
                        (0, H.jsx)("span", {
                          className: "t3-queued-label",
                          children:
                            C.length === 1
                              ? "1 messaggio in coda"
                              : `${C.length} messaggi in coda`,
                        }),
                        (0, H.jsxs)("div", {
                          className: "t3-queued-actions",
                          children: [
                            y
                              ? (0, H.jsxs)("button", {
                                  type: "button",
                                  className: "t3-queued-btn",
                                  title:
                                    "Invia subito come steer al run attivo",
                                  onClick: () =>
                                    void e
                                      .promoteQueuedToSteer(_, C[0].id, y)
                                      .catch((k) => new Ge.Notice(String(k))),
                                  children: [
                                    (0, H.jsx)(Fs, {
                                      size: 11,
                                      strokeWidth: 1.75,
                                    }),
                                    (0, H.jsx)("span", { children: "Steer" }),
                                  ],
                                })
                              : (0, H.jsxs)("button", {
                                  type: "button",
                                  className: "t3-queued-btn",
                                  title: "Avvia ora",
                                  onClick: () =>
                                    void e
                                      .startQueuedRun(_, C[0].id)
                                      .catch((k) => new Ge.Notice(String(k))),
                                  children: [
                                    (0, H.jsx)(Fs, {
                                      size: 11,
                                      strokeWidth: 1.75,
                                    }),
                                    (0, H.jsx)("span", { children: "Avvia" }),
                                  ],
                                }),
                            (0, H.jsxs)("button", {
                              type: "button",
                              className: "t3-queued-btn is-danger",
                              title: "Annulla ultimo messaggio in coda",
                              onClick: () =>
                                void e
                                  .cancelQueuedRun(_, C[C.length - 1].id)
                                  .catch((k) => new Ge.Notice(String(k))),
                              children: [
                                (0, H.jsx)(Pt, { size: 11, strokeWidth: 1.75 }),
                                (0, H.jsx)("span", { children: "Annulla" }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    });
              })(),
              (0, H.jsx)(vT, {
                draftKey: _ || `new:${Se}`,
                ref: z,
                threads: He,
                projects: rt,
                currentThreadId: _,
                environmentId: $e?.environment?.environmentId,
                onOpenThreadReference: Pl,
                rpc: e,
                vaultBridge: n,
                providers: $e?.providers || [],
                vaultSkills: Ji,
                serverSettings: $e?.settings,
                favoriteModels: Dl,
                projectCwd: ft?.workspaceRoot || Rt,
                modelSelection: Dn,
                runtimeMode: ar,
                interactionMode: ge,
                isRunning: Ho,
                connected: Z === "connected" && (!I || I !== _),
                activeNoteName: Fa,
                liveSelection: ae,
                emptyHeroMode: Qi,
                onToggleFavoriteModel: am,
                onCiteContext: Zi,
                onCiteActiveNote: es,
                onCiteSelection: ts,
                onModelChange: (C) => {
                  (Fe(C), _ && e.updateThreadModel(_, C));
                },
                onRuntimeModeChange: (C) => {
                  (oo(C), _ && e.updateThreadRuntimeMode(_, C));
                },
                onInteractionModeChange: (C) => {
                  (Vn(C), _ && e.updateThreadInteractionMode(_, C));
                },
                onSend: ir,
                onStop: () => {
                  _ && e.forceStopThread(_);
                },
              }),
              mt &&
                (0, H.jsx)(
                  kT,
                  {
                    pending: mt,
                    onCancel: $,
                    onSave: (C) => {
                      if (mt.draftKey !== Re) return;
                      let y = {
                        ...mt.citation,
                        id: crypto.randomUUID(),
                        comment: C || void 0,
                      };
                      (y.assistantQuote &&
                        (y.assistantQuote = {
                          ...y.assistantQuote,
                          ...(C ? { comment: C } : {}),
                        }),
                        z.current?.insertCitation(y),
                        Nt(null));
                    },
                  },
                  mt.citation.id,
                ),
              (0, H.jsx)(ST, {
                open: sd,
                loading: Ki,
                error: Ml,
                rawDiff: io,
                files: Xi,
                vaultBridge: n,
                onClose: () => ao(!1),
              }),
            ],
          }),
        ],
      }),
      be
        ? (0, H.jsx)(CT, {
            projects: rt,
            currentId: ft?.id,
            onSelect: (C) => void co(C),
            onClose: () => ve(!1),
          })
        : null,
    ],
  });
};
var id = "t3-code-obsidian-view",
  Zh = "t3-code-logo",
  sH =
    '<g transform="translate(50 50) scale(0.92) translate(-62.728 -65.48)"><path fill="currentColor" d="M33.4509 93V47.56H15.5309V37H64.3309V47.56H46.4109V93H33.4509ZM86.7253 93.96C82.832 93.96 78.9653 93.4533 75.1253 92.44C71.2853 91.3733 68.032 89.88 65.3653 87.96L70.4053 78.04C72.5386 79.5867 75.0186 80.8133 77.8453 81.72C80.672 82.6267 83.5253 83.08 86.4053 83.08C89.6586 83.08 92.2186 82.44 94.0853 81.16C95.952 79.88 96.8853 78.12 96.8853 75.88C96.8853 73.7467 96.0586 72.0667 94.4053 70.84C92.752 69.6133 90.0853 69 86.4053 69H80.4853V60.44L96.0853 42.76L97.5253 47.4H68.1653V37H107.365V45.4L91.8453 63.08L85.2853 59.32H89.0453C95.9253 59.32 101.125 60.8667 104.645 63.96C108.165 67.0533 109.925 71.0267 109.925 75.88C109.925 79.0267 109.099 81.9867 107.445 84.76C105.792 87.48 103.259 89.6933 99.8453 91.4C96.432 93.1067 92.0586 93.96 86.7253 93.96Z"/></g>',
  x0 = class extends nt.ItemView {
    constructor(n, r) {
      super(n);
      this.plugin = r;
    }
    root = null;
    getViewType() {
      return id;
    }
    getDisplayText() {
      return "T3 Code";
    }
    getIcon() {
      return Zh;
    }
    async onOpen() {
      (this.contentEl.empty(),
        this.contentEl.addClass("t3-code-obsidian-root"));
      let n = this.contentEl.createDiv({ cls: "t3-code-mount" });
      ((this.root = (0, XM.createRoot)(n)),
        this.root.render(
          GM.default.createElement(jM, {
            app: this.app,
            rpc: this.plugin.rpc,
            vaultBridge: this.plugin.vaultBridge,
            settings: this.plugin.settings,
            onUpdateSettings: (r) => this.plugin.updateSettings(r),
            registerExternalHandler: (r) =>
              this.plugin.registerExternalHandler(r),
            onOpenInDesktop: (r) => this.plugin.openInDesktop(r),
            onOpenSettings: () => this.plugin.openSettingsTab(),
          }),
        ));
    }
    async onClose() {
      (this.root && (this.root.unmount(), (this.root = null)),
        this.contentEl.empty());
    }
  },
  k0 = class extends nt.PluginSettingTab {
    constructor(n, r) {
      super(n, r);
      this.plugin = r;
    }
    display() {
      let { containerEl: n } = this;
      (n.empty(), n.createEl("h2", { text: "Vault Threads for T3 Code" }));
      t3Setup(n, this.plugin, () => this.display());
      let r = fa(this.plugin.settings),
        o = ii(this.plugin.settings, r),
        a = Ny(r),
        i = this.plugin.rpc.getConnectionState(),
        s = n.createDiv({ cls: "setting-item-description" });
      (s.setText(
        `${t3Label("Engine","Stato engine")}: ${i.state}${i.endpoint ? ` (${i.endpoint.httpBaseUrl})` : ""}${o ? ` \xB7 CLI: ${t3DisplayPath(o)}` : t3Label(" - CLI not found"," - CLI non trovata")}${a ? ` \xB7 Server v${a.serverVersion || "?"}` : ""}`,
      ),
        (s.style.marginBottom = "16px"),
        new nt.Setting(n)
          .setName(t3Label("Wait for the shared engine", "Attendi avvio engine condiviso"))
          .setDesc(
            t3Label("Wait for T3 Code Desktop or its background service to start the engine.", "Attende fino a 15 secondi il server avviato da T3 Code Desktop o dal servizio. Non avvia server concorrenti."),
          )
          .addToggle((l) =>
            l
              .setValue(this.plugin.settings.autoStartServer)
              .onChange(async (u) => {
                await this.plugin.updateSettings({ autoStartServer: u });
              }),
          ),
        new nt.Setting(n)
          .setName(t3Label("Link this vault automatically", "Collega automaticamente questo Vault"))
          .setDesc(
            t3Label("Register this vault as a T3 project if it is missing.", "Registra automaticamente la cartella del Vault corrente come progetto in T3 Code se assente."),
          )
          .addToggle((l) =>
            l
              .setValue(this.plugin.settings.autoRegisterVaultProject)
              .onChange(async (u) => {
                await this.plugin.updateSettings({
                  autoRegisterVaultProject: u,
                });
              }),
          ),
        new nt.Setting(n)
          .setName(t3Label("Default permissions", "Modalit\xE0 permessi predefinita"))
          .setDesc(t3Label("Permissions for new threads started in Obsidian.", "Permessi iniziali per i nuovi thread creati da Obsidian."))
          .addDropdown((l) =>
            l
              .addOption("approval-required", t3Label("Ask before edits", "Chiedi conferma"))
              .addOption("auto-accept-edits", t3Label("Auto-accept edits", "Auto-accetta modifiche"))
              .addOption("full-access", "Full access")
              .setValue(this.plugin.settings.defaultRuntimeMode)
              .onChange(async (u) => {
                await this.plugin.updateSettings({ defaultRuntimeMode: u });
              }),
          ),
        new nt.Setting(n)
          .setName(t3Label("Default interaction mode", "Modalit\xE0 interazione predefinita"))
          .addDropdown((l) =>
            l
              .addOption("default", "Chat")
              .addOption("plan", "Plan")
              .setValue(this.plugin.settings.defaultInteractionMode)
              .onChange(async (u) => {
                await this.plugin.updateSettings({ defaultInteractionMode: u });
              }),
          ),
        new nt.Setting(n)
          .setName(t3Label("Server URL (optional)", "URL server manuale (opzionale)"))
          .setDesc(
            t3Label("Leave blank to discover the local server automatically.", "Lascia vuoto per auto-rilevamento locale (~/.t3/userdata/server-runtime.json). Utile per server remoti."),
          )
          .addText((l) =>
            l
              .setPlaceholder("http://127.0.0.1:3773")
              .setValue(this.plugin.settings.serverUrlOverride)
              .onChange(async (u) => {
                await this.plugin.updateSettings({ serverUrlOverride: u });
              }),
          ),
        new nt.Setting(n)
          .setName(t3Label("Bearer token", "Bearer token (auto-gestito in locale)"))
          .setDesc(
            t3Label("Local tokens are issued automatically. Enter a token for remote access. Uses Obsidian SecretStorage when available.", "In locale viene emesso automaticamente con `t3 auth session issue`. Inseriscilo solo per server remoti o reset. Viene salvato nell’archivio segreti di Obsidian, se disponibile."),
          )
          .addText((l) => {
            l.inputEl.type = "password";
            l.inputEl.autocomplete = "off";
            l.setPlaceholder(
              this.plugin.settings.bearerToken ? t3Label("Token stored", "Token presente") : "Auto",
            );
            l.inputEl.addEventListener("change", async () => {
              const token = l.getValue().trim();
              if (token) {
                await this.plugin.updateSettings({ bearerToken: token });
                this.display();
              }
            });
          })
          .addButton((b) =>
            b.setButtonText(t3Label("Remove", "Rimuovi")).onClick(async () => {
              await this.plugin.updateSettings({ bearerToken: "" });
              this.display();
            }),
          ),
        new nt.Setting(n)
          .setName(t3Label("T3 home folder (optional)", "Directory T3 Home (opzionale)"))
          .setDesc("Vuoto = ~/.t3 o $T3CODE_HOME.")
          .addText((l) =>
            l
              .setPlaceholder("~/.t3")
              .setValue(this.plugin.settings.t3HomeDir)
              .onChange(async (u) => {
                await this.plugin.updateSettings({ t3HomeDir: u });
              }),
          ),
        new nt.Setting(n)
          .setName(t3Label("T3 CLI path (optional)", "Percorso CLI `t3` (opzionale)"))
          .setDesc(
            t3Label("Leave blank to search installation folders and PATH.", "Lascia vuoto per cercare la CLI di T3 Code nelle cartelle di installazione e nel PATH."),
          )
          .addText((l) =>
            l
              .setPlaceholder(
                process.platform === "win32"
                  ? "%USERPROFILE%\\.t3\\bin\\t3.cmd"
                  : "~/.t3/bin/t3",
              )
              .setValue(this.plugin.settings.t3CliPath)
              .onChange(async (u) => {
                await this.plugin.updateSettings({ t3CliPath: u });
              }),
          ),
        new nt.Setting(n).setName(t3Label("Reconnect to T3 Code", "Riconnetti all'engine T3")).addButton((l) =>
          l.setButtonText(t3Label("Reconnect", "Riconnetti")).onClick(async () => {
            try {
              (await this.plugin.rpc.connect(),
                new nt.Notice(t3Label("Connected to T3 Code", "Connesso all'engine T3 Code")),
                this.display());
            } catch (u) {
              new nt.Notice(
                `Connessione fallita: ${u instanceof Error ? u.message : String(u)}`,
              );
            }
          }),
        ));
    }
  },
  em = class extends nt.Plugin {
    settings = { ...Ey };
    serverManager = new qf();
    vaultBridge;
    rpc;
    externalHandlers = new Set();
    queuedActions = [];
    async onload() {
      (await t3Load(this),
        (this.vaultBridge = new Kf(this.app)),
        (this.rpc = new Vf(
          this.serverManager,
          () => this.settings,
          async (e) => {
            await this.updateSettings({ bearerToken: e });
          },
        )),
        this.rpc.watchRuntime(fa(this.settings)),
        (0, nt.addIcon)(Zh, sH),
        this.registerView(id, (e) => new x0(e, this)),
        this.addRibbonIcon(Zh, t3Label("Open T3 Code", "Apri T3 Code"), () => void this.activateView()),
        this.addSettingTab(new k0(this.app, this)),
        this.registerEvent(
          this.app.workspace.on("active-leaf-change", () => {
            this.vaultBridge.trackActiveFile(
              this.app.workspace.getActiveFile(),
            );
          }),
        ),
        this.addCommand({
          id: "open-t3-code",
          name: t3Label("Open T3 Code", "Apri T3 Code"),
          callback: () => void this.activateView(),
        }),
        this.addCommand({
          id: "new-t3-thread",
          name: t3Label("New T3 Code thread in vault", "Nuovo thread T3 Code nel Vault"),
          callback: () =>
            void this.dispatchExternalAction({ type: "new-thread" }),
        }),
        this.addCommand({
          id: "cite-active-note",
          name: t3Label("Cite active note in T3 Code", "Cita nota attiva in T3 Code"),
          callback: () => {
            let e = this.vaultBridge.captureActiveNoteCitation();
            if (!e) {
              new nt.Notice("Nessuna nota attiva trovata.");
              return;
            }
            this.dispatchExternalAction({ type: "cite", citation: e });
          },
        }),
        this.addCommand({
          id: "cite-selection",
          name: t3Label("Cite selected text in T3 Code", "Cita testo selezionato in T3 Code"),
          editorCallback: () => {
            let e = this.vaultBridge.captureSelectionCitation();
            if (!e) {
              new nt.Notice("Seleziona prima del testo.");
              return;
            }
            this.dispatchExternalAction({ type: "cite", citation: e });
          },
        }),
        this.addCommand({
          id: "analyze-selection",
          name: "Analizza selezione con T3 Code",
          editorCallback: () => {
            let e = this.vaultBridge.captureSelectionCitation();
            if (!e) {
              new nt.Notice("Seleziona prima del testo da analizzare.");
              return;
            }
            this.dispatchExternalAction({
              type: "prompt",
              citation: e,
              prompt:
                "Analizza in dettaglio questo estratto selezionato: chiarisci i concetti chiave, segnala eventuali imprecisioni e proponi collegamenti con il resto del vault.",
            });
          },
        }),
        this.registerEvent(
          this.app.workspace.on("editor-menu", (e, n, r) => {
            let o = !!n.getSelection()?.trim();
            (e.addSeparator(),
              o
                ? (e.addItem((a) =>
                    a
                      .setTitle("T3 Code: Cita selezione in chat")
                      .setIcon("quote-glyph")
                      .onClick(() => {
                        let i = this.vaultBridge.captureSelectionCitation();
                        i &&
                          this.dispatchExternalAction({
                            type: "cite",
                            citation: i,
                          });
                      }),
                  ),
                  e.addItem((a) =>
                    a
                      .setTitle("T3 Code: Analizza / Spiega selezione")
                      .setIcon("sparkles")
                      .onClick(() => {
                        let i = this.vaultBridge.captureSelectionCitation();
                        i &&
                          this.dispatchExternalAction({
                            type: "prompt",
                            citation: i,
                            prompt:
                              "Analizza e spiega in modo chiaro questo passaggio selezionato.",
                          });
                      }),
                  ),
                  e.addItem((a) =>
                    a
                      .setTitle("T3 Code: Migliora / Riscrivi selezione")
                      .setIcon("pencil")
                      .onClick(() => {
                        let i = this.vaultBridge.captureSelectionCitation();
                        i &&
                          this.dispatchExternalAction({
                            type: "prompt",
                            citation: i,
                            prompt:
                              "Rivedi e migliora la chiarezza, il rigore e la formattazione Markdown di questo passaggio, spiegando brevemente le modifiche.",
                          });
                      }),
                  ))
                : r.file &&
                  e.addItem((a) =>
                    a
                      .setTitle("T3 Code: Cita questa nota in chat")
                      .setIcon("file-text")
                      .onClick(() => {
                        let i = this.vaultBridge.captureActiveNoteCitation();
                        i &&
                          this.dispatchExternalAction({
                            type: "cite",
                            citation: i,
                          });
                      }),
                  ));
          }),
        ));
    }
    async updateSettings(e) {
      await t3Save(this, e);
    }
    registerExternalHandler(e) {
      if ((this.externalHandlers.add(e), this.queuedActions.length > 0)) {
        let n = this.queuedActions.splice(0);
        for (let r of n) e(r);
      }
      return () => {
        this.externalHandlers.delete(e);
      };
    }
    async dispatchExternalAction(e) {
      if ((await this.activateView(), this.externalHandlers.size === 0)) {
        this.queuedActions.push(e);
        return;
      }
      for (let n of this.externalHandlers) n(e);
    }
    async activateView() {
      let e = this.app.workspace.getLeavesOfType(id)[0];
      (e ||
        ((e =
          this.app.workspace.getRightLeaf(!1) ||
          this.app.workspace.getLeaf("tab")),
        await e.setViewState({ type: id, active: !0 })),
        await this.app.workspace.revealLeaf(e));
    }
    openSettingsTab() {
      let e = this.app.setting;
      (e?.open?.(), e?.openTabById?.(this.manifest.id));
    }
    openInDesktop(e) {
      let n = fa(this.settings),
        r = ii(this.settings, n),
        o = e || this.vaultBridge.getVaultBasePath();
      if (r) {
        Nc(r, o ? ["app", o] : ["app"], n, 1e4).catch((a) => {
          new nt.Notice(
            `Impossibile aprire T3 Code Desktop: ${(a.stderr || a.message || String(a)).trim()}`,
          );
        });
        return;
      }
      const desktop = t3Desktop();
      if (desktop) return t3Launch(desktop);
      process.platform === "darwin"
        ? (0, KM.execFile)("open", ["-a", "T3 Code (Beta)"], () => {})
        : new nt.Notice(
            process.platform === "win32"
              ? "CLI `t3` non trovata. Apri T3 Code dal menu Start e verifica Impostazioni \u2192 Informazioni \u2192 comando t3."
              : "CLI `t3` non trovata per aprire l'app desktop.",
          );
    }
    onunload() {
      this.rpc.dispose();
    }
  };
