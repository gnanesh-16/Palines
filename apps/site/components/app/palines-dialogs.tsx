"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, Search, X } from "lucide-react";
import type { ChatModel, ChatThread } from "./app-data";

const useNativeModalDialog = (
  open: boolean,
  onClose: () => void
): React.RefObject<HTMLDialogElement | null> => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) {
      return;
    }
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    const handleClose = () => {
      onClose();
    };
    let removeFallback: (() => void) | undefined;

    if (dialog) {
      dialog.addEventListener("close", handleClose);

      // Light-dismiss fallback for browsers without native <dialog closedby="any">
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        const outside = (event: PointerEvent) => {
          const rect = dialog.getBoundingClientRect();
          return (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          );
        };
        let pressedOutside = false;
        const onPointerDown = (event: PointerEvent) => {
          pressedOutside = outside(event);
        };
        const onPointerUp = (event: PointerEvent) => {
          if (pressedOutside && outside(event)) {
            dialog.close();
          }
        };
        dialog.addEventListener("pointerdown", onPointerDown);
        dialog.addEventListener("pointerup", onPointerUp);
        removeFallback = () => {
          dialog.removeEventListener("pointerdown", onPointerDown);
          dialog.removeEventListener("pointerup", onPointerUp);
        };
      }
    }

    return () => {
      dialog?.removeEventListener("close", handleClose);
      removeFallback?.();
    };
  }, [onClose]);

  return ref;
};

export const SearchChatsDialog = ({
  open,
  chats,
  dark,
  onClose,
  onSelectChat,
}: {
  readonly open: boolean;
  readonly chats: readonly ChatThread[];
  readonly dark: boolean;
  readonly onClose: () => void;
  readonly onSelectChat: (id: string) => void;
}) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useNativeModalDialog(open, () => {
    setQuery("");
    onClose();
  });

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [open]);

  const ql = query.trim().toLowerCase();
  const hits = chats.filter((chat) => {
    if (!ql) {
      return true;
    }
    if (chat.title.toLowerCase().includes(ql)) {
      return true;
    }
    return chat.msgs.some((msg) => msg.t.toLowerCase().includes(ql));
  });

  return (
    <dialog
      ref={dialogRef}
      id="cjSearchDlg"
      className={`cj-dlg cj-cmdk ${dark ? "cj-dlg-dark" : "cj-dlg-light"}`}
      aria-label="Search chats"
      {...({ closedby: "any" } as Record<string, unknown>)}
    >
      <div className="cj-cmdk-top">
        <Search aria-hidden="true" />
        <input
          ref={inputRef}
          id="cjSearchQ"
          type="text"
          placeholder="Search chats..."
          aria-label="Search chats"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
          }}
        />
        <button
          type="button"
          className="cj-icobtn"
          aria-label="Close search"
          onClick={() => {
            setQuery("");
            onClose();
          }}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="cj-cmdk-res" id="cjSearchRes">
        {hits.length === 0 ? (
          <div className="cj-cmdk-empty">No results</div>
        ) : (
          hits.map((chat) => (
            <button
              key={chat.id}
              type="button"
              className="cj-cmdk-row"
              onClick={() => {
                setQuery("");
                onClose();
                onSelectChat(chat.id);
              }}
            >
              <MessageSquare aria-hidden="true" />
              <span>{chat.title}</span>
            </button>
          ))
        )}
      </div>
    </dialog>
  );
};

export const ModelsDialog = ({
  open,
  models,
  selectedIndex,
  dark,
  onClose,
  onSelectModel,
}: {
  readonly open: boolean;
  readonly models: readonly ChatModel[];
  readonly selectedIndex: number;
  readonly dark: boolean;
  readonly onClose: () => void;
  readonly onSelectModel: (index: number) => void;
}) => {
  const dialogRef = useNativeModalDialog(open, onClose);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        closeRef.current?.focus();
      });
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      id="cjModelsDlg"
      className={`cj-dlg cj-modelsdlg ${dark ? "cj-dlg-dark" : "cj-dlg-light"}`}
      aria-labelledby="cjModelsTitle"
      {...({ closedby: "any" } as Record<string, unknown>)}
    >
      <div className="cj-md-head">
        <h1 id="cjModelsTitle">Models</h1>
        <button
          ref={closeRef}
          type="button"
          className="cj-icobtn"
          id="cjModelsX"
          aria-label="Close"
          onClick={onClose}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      <div className="cj-md-sub">
        Pick the model Palines answers with. Applies to new messages.
      </div>
      <div className="cj-md-list" id="cjModelsList">
        {models.map((mo, index) => (
          <button
            key={mo.tag}
            type="button"
            aria-label={`${mo.label} — ${mo.desc}`}
            aria-pressed={selectedIndex === index}
            className={selectedIndex === index ? "cj-md-row on" : "cj-md-row"}
            onClick={() => {
              onSelectModel(index);
            }}
          >
            <span className="cj-md-radio" aria-hidden="true" />
            <span className="cj-md-txt">
              <b>{mo.label}</b>
              <span>{mo.desc}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="cj-md-foot">
        UI adapted from <b>ChatJS / Palines</b> (Apache-2.0) &copy; 2025
        Francisco Moretti &middot; portions &copy; 2024 Vercel, Inc.
      </div>
    </dialog>
  );
};
