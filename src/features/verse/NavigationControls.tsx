import { useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { chapterVerseCount } from '@/constant';
import { useVerse } from '@/services/verse/verse.hooks';
import { useTheme } from '@/theme';
import { IconButton } from '@/ui';

interface INavigationControlsProps {
  verseKey: string;
  setVerseKey: (verseKey: string) => void;
}

export default function NavigationControls({ verseKey, setVerseKey }: INavigationControlsProps) {
  const { data: verse } = useVerse(verseKey);
  const { tokens } = useTheme();

  // Keep navigation state in sync after the initial random verse loads.
  useEffect(() => {
    if (!verseKey && verse?.verse_key) {
      setVerseKey(verse.verse_key);
    }
  }, [verse, verseKey, setVerseKey]);

  const isFirstVerse = verseKey === '1:1';
  const isLastVerse = verseKey === '114:6';

  const onChangeVerse = (action: 'next' | 'prev') => {
    const currentChapter = verse?.chapter_id;
    const currentVerseNum = verse?.verse_number;

    if (!currentChapter || !currentVerseNum) return;

    let nextChapter = currentChapter;
    let nextVerse = currentVerseNum;

    const maxInChapter = chapterVerseCount[nextChapter];

    if (action === 'next') {
      if (nextVerse < maxInChapter) {
        nextVerse++;
      } else if (nextChapter < 114) {
        nextChapter++;
        nextVerse = 1;
      }
    } else {
      if (nextVerse > 1) {
        nextVerse--;
      } else if (nextChapter > 1) {
        nextChapter--;
        nextVerse = chapterVerseCount[nextChapter];
      }
    }

    setVerseKey(`${nextChapter}:${nextVerse}`);
  };

  return (
    <div className="flex shrink-0 items-center justify-center gap-3">
      <IconButton
        icon={<ChevronLeft size={18} strokeWidth={2.5} />}
        onClick={() => onChangeVerse('prev')}
        disabled={isFirstVerse}
        ariaLabel="Previous verse"
        size={44}
        background={isFirstVerse ? tokens.navDis : tokens.primary}
        color={isFirstVerse ? tokens.navDisFg : tokens.primaryFg}
      />
      <IconButton
        icon={<ChevronRight size={18} strokeWidth={2.5} />}
        onClick={() => onChangeVerse('next')}
        disabled={isLastVerse}
        ariaLabel="Next verse"
        size={44}
        background={isLastVerse ? tokens.navDis : tokens.primary}
        color={isLastVerse ? tokens.navDisFg : tokens.primaryFg}
      />
    </div>
  );
}
