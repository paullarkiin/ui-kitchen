"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronRight, Mic, Paperclip, Smile } from "lucide-react";

type Comment = { id: number; text: string };

export default function CommentBox() {
  const listId = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [comments, setComments] = useState<Comment[]>([
    { id: 1, text: "Looks good, it just needs a second read." },
  ]);
  const [draft, setDraft] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const canSubmit = draft.trim() !== "";

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [comments.length]);

  const handleSubmit = () => {
    if (!canSubmit) return;
    setComments([...comments, { id: comments.length + 1, text: draft.trim() }]);
    setDraft("");
    setIsExpanded(true);
    textareaRef.current?.focus();
  };

  const handleCancel = () => {
    setDraft("");
    setIsActive(false);
    textareaRef.current?.blur();
  };

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-4 text-sm text-[#202020]">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        aria-controls={listId}
        className="relative flex items-center gap-1 rounded font-semibold before:absolute before:-inset-3"
      >
        <ChevronRight
          size={16}
          aria-hidden="true"
          className={`transition-[rotate] duration-200 ease-panel motion-reduce:transition-none ${
            isExpanded ? "rotate-90" : ""
          }`}
        />
        {comments.length} {comments.length === 1 ? "comment" : "comments"}
      </button>

      <div
        id={listId}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-panel motion-reduce:transition-none ${
          isExpanded ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul
          ref={listRef}
          aria-live="polite"
          className="max-h-24 overflow-y-auto overscroll-contain"
        >
          {comments.map(({ id, text }) => (
            <li key={id} className="pt-2 pl-5 wrap-anywhere">
              {text}
            </li>
          ))}
        </ul>
      </div>

      <div
        className="mt-4 rounded-xl border border-black/10 transition-colors duration-150 focus-within:border-black/30 motion-reduce:transition-none"
        onBlur={(event) => {
          const isLeaving = !event.currentTarget.contains(event.relatedTarget);
          if (isLeaving && !canSubmit) handleCancel();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isActive) {
            // Stops Escape from also closing a <dialog> this sits inside.
            event.preventDefault();
            handleCancel();
          }
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            handleSubmit();
          }
        }}
      >
        <textarea
          ref={textareaRef}
          aria-label="Comment"
          placeholder="Comment"
          rows={1}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onFocus={() => setIsActive(true)}
          className={`block w-full resize-none bg-transparent px-3 py-2.5 text-base outline-none! placeholder:text-[#737373] transition-[height] duration-200 ease-panel motion-reduce:transition-none sm:text-sm ${
            isActive ? "h-16" : "h-11 sm:h-10"
          }`}
        />
        <div
          className={`grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-panel motion-reduce:transition-none ${
            isActive ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex items-center justify-between p-2">
              <div aria-hidden="true" className="flex gap-2 pl-1 text-[#808080] sm:gap-3">
                <Paperclip size={18} strokeWidth={1.75} />
                <Mic size={18} strokeWidth={1.75} />
                <Smile size={18} strokeWidth={1.75} />
              </div>
              <div className="flex gap-2 font-semibold">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="relative rounded-md bg-[#F0F0F0] px-2.5 py-1.5 before:absolute before:-inset-y-1.5 before:inset-x-0 sm:px-3"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canSubmit}
                  className="relative rounded-md bg-[#CF3520] px-2.5 py-1.5 text-white before:absolute before:-inset-y-1.5 before:inset-x-0 sm:px-3 transition-opacity duration-150 disabled:opacity-40 motion-reduce:transition-none"
                >
                  Comment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
