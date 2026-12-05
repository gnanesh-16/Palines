"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ArrowUp,
  ArrowUpRight,
  Atom,
  Check,
  ChevronUp,
  ChevronsUpDown,
  Copy,
  Moon,
  PanelLeft,
  Pencil,
  Plus,
  Search,
  Sun,
  Trash2,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import {
  createSeedState,
  dayLabel,
  MODELS,
  replyFor,
  STORAGE_KEY,
} from "./app-data";
import type { ChatMessage, ChatThread, WorkspaceState } from "./app-data";
import { OnboardingFlow } from "./onboarding-flow";
import { ModelsDialog, SearchChatsDialog } from "./palines-dialogs";
import "./app.css";

const subscribeStorage = (onStoreChange: () => void) => {
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
  };
};
const useIsHydrated = () =>
  useSyncExternalStore(
    subscribeStorage,
    () => true,
    () => false
  );

const autogrow = (el: HTMLTextAreaElement) => {
  el.style.height = "auto";
  el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
};

const isRecord = (val: unknown): val is Record<string, unknown> =>
  typeof val === "object" && val !== null;

const parseChatMessage = (val: unknown): ChatMessage | null => {
  if (!isRecord(val)) {
    return null;
  }
  const role = val.r === "u" || val.r === "a" ? val.r : null;
  if (role === null || typeof val.t !== "string") {
    return null;
  }
  return typeof val.m === "string"
    ? { r: role, t: val.t, m: val.m }
    : { r: role, t: val.t };
};

const parseChatThread = (val: unknown): ChatThread | null => {
  if (!isRecord(val)) {
    return null;
  }
  if (
    typeof val.id !== "string" ||
    typeof val.title !== "string" ||
    typeof val.day !== "number" ||
    !Array.isArray(val.msgs)
  ) {
    return null;
  }
  const msgs = val.msgs
    .map(parseChatMessage)
    .filter((item): item is ChatMessage => item !== null);
  return { id: val.id, title: val.title, day: val.day, msgs };
};

const readStoredWorkspace = (): WorkspaceState | null => {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null || raw === "") {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (isRecord(parsed) && Array.isArray(parsed.chats)) {
      const chats = parsed.chats
        .map(parseChatThread)
        .filter((item): item is ChatThread => item !== null);
      const model =
        typeof parsed.model === "number" &&
        parsed.model >= 0 &&
        parsed.model < MODELS.length
          ? parsed.model
          : 0;
      const cur = typeof parsed.cur === "string" ? parsed.cur : null;
      return { model, chats, cur };
    }
  } catch {
    // Ignore malformed localStorage data.
  }
  return null;
};

const formatLines = (text: string) => {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const isBullet = line.startsWith("- ");
    const content = isBullet ? line.slice(2) : line;
    const segments = content.split(/(?<bold>\*\*[^*]+\*\*)/gu);
    const rendered = segments.map((part, segIdx) => {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        return <strong key={segIdx}>{part.slice(2, -2)}</strong>;
      }
      return <Fragment key={segIdx}>{part}</Fragment>;
    });
    if (isBullet) {
      return (
        <span className="cj-li" key={lineIdx}>
          &bull; {rendered}
        </span>
      );
    }
    const hasBreakAfter =
      lineIdx < lines.length - 1 && !lines[lineIdx + 1]?.startsWith("- ");
    return (
      <Fragment key={lineIdx}>
        {rendered}
        {hasBreakAfter ? <br /> : null}
      </Fragment>
    );
  });
};

const groupChatsByDay = (chats: readonly ChatThread[]) => {
  const groups: { label: string; chats: ChatThread[] }[] = [];
  for (const chat of chats) {
    const label = dayLabel(chat.day);
    const existing = groups.find((g) => g.label === label);
    if (existing) {
      existing.chats.push(chat);
    } else {
      groups.push({ label, chats: [chat] });
    }
  }
  return groups;
};

interface SidebarChatRowProps {
  readonly chat: ChatThread;
  readonly active: boolean;
  readonly isRenaming: boolean;
  readonly renameValue: string;
  readonly renameInputRef: React.RefObject<HTMLInputElement | null>;
  readonly onSelect: () => void;
  readonly onStartRename: () => void;
  readonly onChangeRename: (val: string) => void;
  readonly onCommitRename: (apply: boolean) => void;
  readonly onDelete: () => void;
}

const SidebarChatRow = ({
  chat,
  active,
  isRenaming,
  renameValue,
  renameInputRef,
  onSelect,
  onStartRename,
  onChangeRename,
  onCommitRename,
  onDelete,
}: SidebarChatRowProps) => (
  <div className={active ? "cj-hrow on" : "cj-hrow"}>
    {isRenaming ? (
      <input
        ref={renameInputRef}
        className="cj-hrename"
        aria-label="Rename chat"
        value={renameValue}
        onChange={(event) => {
          onChangeRename(event.target.value);
        }}
        onKeyDown={(event) => {
          event.stopPropagation();
          if (event.key === "Enter") {
            onCommitRename(true);
          } else if (event.key === "Escape") {
            onCommitRename(false);
          }
        }}
        onBlur={() => {
          onCommitRename(true);
        }}
        onClick={(event) => {
          event.stopPropagation();
        }}
      />
    ) : (
      <>
        <button type="button" className="cj-htitle" onClick={onSelect}>
          {chat.title}
        </button>
        <span className="cj-hacts">
          <button
            type="button"
            className="cj-hact"
            aria-label="Rename"
            title="Rename"
            onClick={(event) => {
              event.stopPropagation();
              onStartRename();
            }}
          >
            <Pencil aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cj-hact"
            aria-label="Delete"
            title="Delete"
            onClick={(event) => {
              event.stopPropagation();
              onDelete();
            }}
          >
            <Trash2 aria-hidden="true" />
          </button>
        </span>
      </>
    )}
  </div>
);

interface WorkspaceAccountMenuProps {
  readonly open: boolean;
  readonly dark: boolean;
  readonly position: { readonly left: number; readonly bottom: number };
  readonly onSetTheme: (theme: string) => void;
  readonly onReplayOnboarding: () => void;
  readonly onClose: () => void;
  readonly onToast: (msg: string) => void;
}

const WorkspaceAccountMenu = ({
  open,
  dark,
  position,
  onSetTheme,
  onReplayOnboarding,
  onClose,
  onToast,
}: WorkspaceAccountMenuProps) => (
  <div
    className="cj-menu"
    id="cjAcctMenu"
    hidden={!open}
    style={{ left: `${position.left}px`, bottom: `${position.bottom}px` }}
  >
    <div className="cj-menu-label">gnanesh@palines.app</div>
    <button
      type="button"
      className={dark ? "cj-poprow" : "cj-poprow on"}
      onClick={() => {
        onSetTheme("light");
      }}
    >
      <span>Light</span>
      {!dark && <Check aria-hidden="true" />}
    </button>
    <button
      type="button"
      className={dark ? "cj-poprow on" : "cj-poprow"}
      onClick={() => {
        onSetTheme("dark");
      }}
    >
      <span>Dark</span>
      {dark && <Check aria-hidden="true" />}
    </button>
    <div className="cj-menu-sep" />
    <button type="button" className="cj-poprow" onClick={onReplayOnboarding}>
      <span>Replay onboarding</span>
    </button>
    <button
      type="button"
      className="cj-poprow"
      onClick={() => {
        onClose();
        onToast("Demo: settings are not wired up yet");
      }}
    >
      <span>Settings</span>
    </button>
    <button
      type="button"
      className="cj-poprow"
      onClick={() => {
        onClose();
        onToast("Demo: you stay signed in");
      }}
    >
      <span>Sign out</span>
    </button>
  </div>
);

export const PalinesWorkspace = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useIsHydrated();
  const [state, setState] = useState<WorkspaceState>(createSeedState);
  const [onboardingOpen, setOnboardingOpen] = useState(true);
  const [onboardingSession, setOnboardingSession] = useState(0);
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [modelPopOpen, setModelPopOpen] = useState(false);
  const [acctMenuOpen, setAcctMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [modelsOpen, setModelsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [popPos, setPopPos] = useState({ left: 20, bottom: 80 });
  const [acctPos, setAcctPos] = useState({ left: 8, bottom: 58 });

  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const modelBtnRef = useRef<HTMLButtonElement>(null);
  const acctBtnRef = useRef<HTMLButtonElement>(null);
  const renameInputRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const stored = readStoredWorkspace();
    if (stored) {
      queueMicrotask(() => {
        setState(stored);
      });
    }
    return () => {
      if (toastTimer.current !== null) {
        clearTimeout(toastTimer.current);
      }
      if (replyTimer.current !== null) {
        clearTimeout(replyTimer.current);
      }
    };
  }, []);

  const persist = useCallback((next: WorkspaceState) => {
    setState(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors.
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimer.current !== null) {
      clearTimeout(toastTimer.current);
    }
    toastTimer.current = setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }, []);

  const startNewChat = useCallback(() => {
    persist({ ...state, cur: null });
    setDrawerOpen(false);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }, [persist, state]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (
        (event.ctrlKey || event.metaKey) &&
        event.shiftKey &&
        event.key.toLowerCase() === "o"
      ) {
        event.preventDefault();
        startNewChat();
      }
      if (event.key === "Escape") {
        setModelPopOpen(false);
        setAcctMenuOpen(false);
      }
    };
    const onDocClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) {
        return;
      }
      if (!target.closest("#cjModelPop") && !target.closest("#cjModelBtn")) {
        setModelPopOpen(false);
      }
      if (!target.closest("#cjAcctMenu") && !target.closest("#cjAcct")) {
        setAcctMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onDocClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onDocClick);
    };
  }, [startNewChat]);

  const scrollMessagesToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, []);

  useEffect(() => {
    if (renamingId !== null) {
      renameInputRef.current?.focus();
      renameInputRef.current?.select();
    }
  }, [renamingId]);

  const dark = hydrated && resolvedTheme === "dark";
  const currentChat = state.chats.find((c) => c.id === state.cur) ?? null;
  const activeModel = MODELS[state.model] ?? MODELS[0];
  const groups = groupChatsByDay(state.chats);

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) {
      return;
    }
    setDraft("");
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
    }
    const isNew = state.cur === null;
    const chatId = state.cur ?? `c${Date.now()}`;
    const nextChats: ChatThread[] = isNew
      ? [
          {
            id: chatId,
            title: text.length > 42 ? `${text.slice(0, 42)}...` : text,
            day: 0,
            msgs: [{ r: "u", t: text }],
          },
          ...state.chats,
        ]
      : state.chats.map((c) =>
          c.id === chatId ? { ...c, msgs: [...c.msgs, { r: "u", t: text }] } : c
        );

    persist({ ...state, chats: nextChats, cur: chatId });
    setThinking(true);
    scrollMessagesToBottom();

    const modelTag = activeModel.tag;
    if (replyTimer.current !== null) {
      clearTimeout(replyTimer.current);
    }
    replyTimer.current = setTimeout(
      () => {
        setThinking(false);
        setState((latest) => {
          const updated: WorkspaceState = {
            ...latest,
            chats: latest.chats.map((c) =>
              c.id === chatId
                ? {
                    ...c,
                    msgs: [
                      ...c.msgs,
                      { r: "a", t: replyFor(text), m: modelTag },
                    ],
                  }
                : c
            ),
          };
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
          } catch {
            // Ignore storage quota errors.
          }
          return updated;
        });
        scrollMessagesToBottom();
      },
      700 + Math.random() * 500
    );
  };

  const deleteChat = (id: string) => {
    const nextChats = state.chats.filter((c) => c.id !== id);
    const nextCur = state.cur === id ? null : state.cur;
    persist({ ...state, chats: nextChats, cur: nextCur });
    showToast("Chat deleted");
  };

  const commitRename = (id: string, apply: boolean) => {
    if (apply && renameValue.trim()) {
      const nextChats = state.chats.map((c) =>
        c.id === id ? { ...c, title: renameValue.trim() } : c
      );
      persist({ ...state, chats: nextChats });
      showToast("Chat renamed");
    }
    setRenamingId(null);
  };

  const copyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard");
    } catch {
      showToast("Copy failed");
    }
  };

  const computePopupPosition = (
    btn: HTMLButtonElement | null
  ): { left: number; bottom: number } | null => {
    const root = rootRef.current;
    if (!btn || !root) {
      return null;
    }
    const r = btn.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    return {
      left: Math.max(8, r.left - rr.left),
      bottom: root.clientHeight - (r.top - rr.top) + 8,
    };
  };

  const openModelPopover = () => {
    if (modelPopOpen) {
      setModelPopOpen(false);
      return;
    }
    const pos = computePopupPosition(modelBtnRef.current);
    if (pos) {
      setPopPos(pos);
    }
    setAcctMenuOpen(false);
    setModelPopOpen(true);
  };

  const openAcctMenu = () => {
    if (acctMenuOpen) {
      setAcctMenuOpen(false);
      return;
    }
    const pos = computePopupPosition(acctBtnRef.current);
    if (pos) {
      setAcctPos(pos);
    }
    setModelPopOpen(false);
    setAcctMenuOpen(true);
  };

  const cjClass = ["cj", dark ? "dark" : "", collapsed ? "collapsed" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div id="rapp" ref={rootRef}>
      {/* Dashboard UI adapted from ChatJS (https://github.com/franciscomoretti/chat-js), Apache License 2.0. Copyright 2025 Francisco Moretti. Portions derived from Vercel AI Chatbot (Copyright 2024 Vercel, Inc.). Modified: rebranded Palines. */}
      <div className={cjClass} id="cj">
        <aside className="cj-rail" id="cjRail" aria-label="Collapsed sidebar">
          <Link
            className="cj-rbtn cj-rtile"
            id="backsite"
            href="/"
            aria-label="Back to site"
            title="Palines — back to site"
          >
            <span className="cj-rtile-r">P</span>
          </Link>
          <button
            type="button"
            className="cj-rbtn"
            id="cjRailNew"
            aria-label="New chat"
            title="New chat"
            onClick={startNewChat}
          >
            <Plus aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cj-rbtn"
            id="cjRailSearch"
            aria-label="Search chats"
            title="Search chats"
            onClick={() => {
              setSearchOpen(true);
            }}
          >
            <Search aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cj-rbtn"
            id="cjRailModels"
            aria-label="Models"
            title="Models"
            onClick={() => {
              setModelsOpen(true);
            }}
          >
            <Atom aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cj-rbtn cj-rail-bottom"
            id="cjRailExpand"
            aria-label="Expand sidebar"
            title="Expand sidebar"
            onClick={() => {
              setCollapsed(false);
            }}
          >
            <PanelLeft aria-hidden="true" />
          </button>
        </aside>

        <aside
          className={drawerOpen ? "cj-side open" : "cj-side"}
          id="cjSide"
          aria-label="Sidebar"
        >
          <div className="cj-side-top">
            <Link className="cj-brand" href="/" title="Back to site">
              <span className="cj-tile">
                <span className="cj-tile-r">P</span>
              </span>
              <span className="cj-word">Palines</span>
            </Link>
            <button
              type="button"
              className="cj-icobtn"
              id="cjCollapse"
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              onClick={() => {
                setCollapsed(true);
                setDrawerOpen(false);
              }}
            >
              <PanelLeft aria-hidden="true" />
            </button>
          </div>
          <nav className="cj-nav" aria-label="Workspace actions">
            <button
              type="button"
              className="cj-navrow"
              id="cjNew"
              onClick={startNewChat}
            >
              <Plus aria-hidden="true" />
              <span>New Chat</span>
              <kbd>Ctrl+Shift+O</kbd>
            </button>
            <button
              type="button"
              className="cj-navrow"
              id="cjSearchBtn"
              onClick={() => {
                setDrawerOpen(false);
                setSearchOpen(true);
              }}
            >
              <Search aria-hidden="true" />
              <span>Search chats</span>
              <kbd>Ctrl+K</kbd>
            </button>
            <button
              type="button"
              className="cj-navrow"
              id="cjModelsBtn"
              onClick={() => {
                setDrawerOpen(false);
                setModelsOpen(true);
              }}
            >
              <Atom aria-hidden="true" />
              <span>Models</span>
            </button>
          </nav>
          <div className="cj-sep" />
          <div className="cj-hist" id="cjHist">
            {groups.length === 0 ? (
              <div className="cj-hist-empty">No chats yet</div>
            ) : (
              groups.map((group) => (
                <div className="cj-hgroup" key={group.label}>
                  <div className="cj-hlabel">{group.label}</div>
                  {group.chats.map((chat) => (
                    <SidebarChatRow
                      key={chat.id}
                      chat={chat}
                      active={state.cur === chat.id}
                      isRenaming={renamingId === chat.id}
                      renameValue={renameValue}
                      renameInputRef={renameInputRef}
                      onSelect={() => {
                        persist({ ...state, cur: chat.id });
                        setDrawerOpen(false);
                        scrollMessagesToBottom();
                      }}
                      onStartRename={() => {
                        setRenamingId(chat.id);
                        setRenameValue(chat.title);
                      }}
                      onChangeRename={setRenameValue}
                      onCommitRename={(apply) => {
                        commitRename(chat.id, apply);
                      }}
                      onDelete={() => {
                        deleteChat(chat.id);
                      }}
                    />
                  ))}
                </div>
              ))
            )}
          </div>
          <div className="cj-sep" />
          <button
            ref={acctBtnRef}
            type="button"
            className="cj-acct"
            id="cjAcct"
            aria-label="Account menu"
            aria-expanded={acctMenuOpen}
            onClick={(event) => {
              event.stopPropagation();
              openAcctMenu();
            }}
          >
            <span className="cj-avatar">G</span>
            <span className="cj-acct-name">Gnanesh</span>
            <ChevronsUpDown className="cj-acct-chev" aria-hidden="true" />
          </button>
        </aside>

        <button
          type="button"
          className={drawerOpen ? "cj-scrim on" : "cj-scrim"}
          id="cjScrim"
          aria-label="Close sidebar"
          tabIndex={drawerOpen ? 0 : -1}
          onClick={() => {
            setDrawerOpen(false);
          }}
        />

        <main className="cj-main" id="cjMain">
          <header className="cj-head">
            <div className="cj-head-left">
              <button
                type="button"
                className="cj-icobtn cj-burger"
                id="cjBurger"
                aria-label="Open sidebar"
                onClick={() => {
                  setDrawerOpen(true);
                }}
              >
                <PanelLeft aria-hidden="true" />
              </button>
              <Link className="cj-head-link" href="/">
                Back to site
              </Link>
            </div>
            <div className="cj-head-right">
              <a
                className="cj-head-link"
                href={siteConfig.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open full app</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <button
                type="button"
                className="cj-icobtn"
                id="cjTheme"
                aria-label="Toggle theme"
                title="Toggle theme"
                onClick={() => {
                  setTheme(dark ? "light" : "dark");
                }}
              >
                {dark ? (
                  <Moon aria-hidden="true" />
                ) : (
                  <Sun aria-hidden="true" />
                )}
              </button>
            </div>
          </header>

          <div className="cj-scroll" id="cjScroll" ref={scrollRef}>
            {currentChat === null && (
              <div className="cj-welcome" id="cjWelcome">
                <h1>How can I help you today?</h1>
              </div>
            )}
            <div
              className={currentChat === null ? "cj-msgs" : "cj-msgs on"}
              id="cjMsgs"
            >
              {currentChat?.msgs.map((msg, idx) =>
                msg.r === "u" ? (
                  <div className="cj-mu" key={idx}>
                    <div className="cj-bub">{formatLines(msg.t)}</div>
                  </div>
                ) : (
                  <div className="cj-ma" key={idx}>
                    <div className="cj-atext">{formatLines(msg.t)}</div>
                    <div className="cj-macts">
                      <button
                        type="button"
                        className="cj-copy"
                        aria-label="Copy"
                        title="Copy"
                        onClick={() => {
                          void copyMessage(msg.t);
                        }}
                      >
                        <Copy aria-hidden="true" />
                      </button>
                      <span className="cj-mtag">
                        {msg.m ?? activeModel.tag}
                      </span>
                    </div>
                  </div>
                )
              )}
              {thinking && (
                <output className="cj-ma cj-thinking" aria-label="Thinking">
                  <div className="cj-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                </output>
              )}
            </div>
          </div>

          <div
            className={
              currentChat === null ? "cj-composer" : "cj-composer docked"
            }
            id="cjComposer"
          >
            <div className="cj-box" id="cjBox">
              <textarea
                ref={inputRef}
                id="cjInput"
                rows={1}
                placeholder="Send a message..."
                aria-label="Send a message"
                value={draft}
                onChange={(event) => {
                  setDraft(event.target.value);
                  autogrow(event.target);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    if (draft.trim()) {
                      sendMessage();
                    }
                  }
                }}
              />
              <div className="cj-box-bar">
                <button
                  ref={modelBtnRef}
                  type="button"
                  className="cj-modelbtn"
                  id="cjModelBtn"
                  aria-label="Choose model"
                  aria-expanded={modelPopOpen}
                  onClick={(event) => {
                    event.stopPropagation();
                    openModelPopover();
                  }}
                >
                  <Atom aria-hidden="true" />
                  <span id="cjModelName">{activeModel.label}</span>
                  <ChevronUp className="cj-mb-chev" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="cj-send"
                  id="cjSend"
                  aria-label="Send"
                  disabled={!draft.trim()}
                  onClick={sendMessage}
                >
                  <ArrowUp aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      <div
        className="cj-pop"
        id="cjModelPop"
        hidden={!modelPopOpen}
        style={{ left: `${popPos.left}px`, bottom: `${popPos.bottom}px` }}
      >
        {MODELS.map((mo, index) => (
          <button
            key={mo.tag}
            type="button"
            className={state.model === index ? "cj-poprow on" : "cj-poprow"}
            onClick={() => {
              persist({ ...state, model: index });
              setModelPopOpen(false);
              showToast(`Model: ${mo.label}`);
            }}
          >
            <span>{mo.label}</span>
            {state.model === index && <Check aria-hidden="true" />}
          </button>
        ))}
      </div>

      <WorkspaceAccountMenu
        open={acctMenuOpen}
        dark={dark}
        position={acctPos}
        onSetTheme={setTheme}
        onReplayOnboarding={() => {
          setAcctMenuOpen(false);
          setOnboardingSession((s) => s + 1);
          setOnboardingOpen(true);
        }}
        onClose={() => {
          setAcctMenuOpen(false);
        }}
        onToast={showToast}
      />

      <SearchChatsDialog
        open={searchOpen}
        chats={state.chats}
        dark={dark}
        onClose={() => {
          setSearchOpen(false);
        }}
        onSelectChat={(id) => {
          persist({ ...state, cur: id });
          setDrawerOpen(false);
        }}
      />

      <ModelsDialog
        open={modelsOpen}
        models={MODELS}
        selectedIndex={state.model}
        dark={dark}
        onClose={() => {
          setModelsOpen(false);
        }}
        onSelectModel={(index) => {
          persist({ ...state, model: index });
        }}
      />

      <OnboardingFlow
        key={onboardingSession}
        open={onboardingOpen}
        onClose={() => {
          setOnboardingOpen(false);
        }}
        onToast={showToast}
      />

      <output
        className={toastVisible ? "cj-toast show" : "cj-toast"}
        id="cjToast"
      >
        {toastMessage}
      </output>
    </div>
  );
};
