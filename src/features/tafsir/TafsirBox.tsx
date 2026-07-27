import { useState } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import { useQuestionAnsweringAi } from '@/services';
import { useTheme } from '@/theme';
import type { ITafsirBoxProps } from './interfaces';

export default function TafsirBox({
  verse,
  showTafsir,
  onToggleTafsir,
  isLoggedIn,
  onLoginRequired,
}: ITafsirBoxProps) {
  const { tokens, typography } = useTheme();
  const {
    generateAiAnswer,
    explanation,
    isPending,
    isSuccess,
    isError,
    error,
    resetAiAnswer,
  } = useQuestionAnsweringAi();
  const [isAsking, setIsAsking] = useState(false);
  const [question, setQuestion] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');

  const tafsirHtml = verse.tafsir?.text ?? '';

  const clearAiSession = () => {
    resetAiAnswer();
    setQuestion('');
    setLastQuestion('');
  };

  const handleAction = (questionText: string) => {
    const sanitizedQuestion = questionText.trim();
    if (!sanitizedQuestion) {
      return;
    }

    resetAiAnswer();
    generateAiAnswer({
      chapter_name: verse.chapter_name,
      verseKey: verse.verse_key,
      text: verse.text_uthmani,
      tafsirHtml,
      question: sanitizedQuestion,
    });

    setLastQuestion(sanitizedQuestion);
    setQuestion('');
  };

  const errorMessage = (() => {
    const message = error?.message?.toLowerCase() ?? '';
    if (message.includes('429') || message.includes('too many requests')) {
      return "You've reached the AI usage limit. Try again later.";
    }
    if (message.includes('503') || message.includes('service unavailable')) {
      return 'AI service is busy right now. Please try again in a few seconds.';
    }
    return 'Could not generate tafsir right now. Please try again.';
  })();

  return (
    <div className="flex shrink-0 flex-col gap-2">
      {/* Show Tafsir + Ask AI — same row */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onToggleTafsir}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 transition-all hover:opacity-85 active:scale-[0.98]"
          style={{
            ...typography.actionLabel,
            border: `1.5px solid ${tokens.ghostBorder}`,
            color: tokens.ghostFg,
            background: showTafsir ? tokens.ghostActive : 'transparent',
          }}
        >
          <BookOpen size={15} strokeWidth={2} aria-hidden />
          {showTafsir ? 'Hide Tafsir' : 'Show Tafsir'}
        </button>

        <button
          type="button"
          onClick={() => {
            if (!isLoggedIn) {
              onLoginRequired?.();
              return;
            }
            setIsAsking(previous => {
              if (previous) {
                clearAiSession();
              }
              return !previous;
            });
          }}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3 transition-all hover:opacity-91 active:scale-[0.98]"
          style={{
            ...typography.actionLabel,
            background: tokens.gradBtn,
            color: tokens.gradBtnFg,
            boxShadow: tokens.gradShadow,
          }}
        >
          <Sparkles size={15} strokeWidth={2} aria-hidden />
          Ask AI
        </button>
      </div>

      {isAsking && (
        <form
          className="flex items-center gap-2"
          onSubmit={event => {
            event.preventDefault();
            handleAction(question);
          }}
        >
          <input
            type="text"
            value={question}
            onChange={event => setQuestion(event.target.value)}
            placeholder="Ask AI a question"
            className="w-full rounded-lg px-3 py-2 text-sm outline-none"
            style={{
              border: `1px solid ${tokens.border}`,
              color: tokens.arabicFg,
              background: tokens.card,
            }}
          />
          <button
            type="submit"
            disabled={!question.trim() || isPending}
            className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60"
            style={{ background: tokens.primary, color: tokens.primaryFg }}
          >
            Ask
          </button>
        </form>
      )}

      {isPending && (
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm"
          style={{
            border: `1px solid ${tokens.border}`,
            background: tokens.card,
            color: tokens.transFg,
          }}
        >
          <div
            className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-t-transparent"
            style={{ borderColor: tokens.accent, borderTopColor: 'transparent' }}
            aria-hidden
          />
          <span className="italic">Reflecting on the verse...</span>
        </div>
      )}

      {isError && !isPending && (
        <div
          className="flex flex-col gap-3 rounded-xl p-4 shadow-sm"
          style={{ border: `1px solid ${tokens.error}55`, background: tokens.errorBg }}
        >
          <div>
            <h4 className="mb-1 text-sm font-semibold" style={{ color: tokens.error }}>
              AI tafsir unavailable
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: tokens.error, opacity: 0.9 }}>
              {errorMessage}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleAction(lastQuestion)}
            disabled={!lastQuestion}
            className="w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60"
            style={{
              border: `1px solid ${tokens.error}55`,
              color: tokens.error,
              background: tokens.card,
            }}
          >
            Try again
          </button>
        </div>
      )}

      {isSuccess && !isPending && explanation && (
        <div className="flex flex-col gap-2">
          <div
            className="animate-in fade-in slide-in-from-bottom-1 rounded-xl p-4 shadow-sm duration-300"
            style={{ border: `1px solid ${tokens.border}`, background: tokens.card }}
          >
            <h4
              className="mb-2 uppercase"
              style={{ ...typography.tafsirLabel, color: tokens.tafsirLabel }}
            >
              AI tafsir
            </h4>
            <p className="text-sm leading-relaxed" style={{ color: tokens.arabicFg }}>
              {explanation.explanation}
            </p>
          </div>
          <p className="text-center text-xs" style={{ color: tokens.metaFg }}>
            This AI can't be trusted, use it with caution.
          </p>
        </div>
      )}
    </div>
  );
}
