import { useState } from 'react';
import Layout from '@/layouts/Layout';
import { VerseBox, NavigationControls, SettingsPanel, LanguagePickerSheet } from '@/features';
import { useSession, usePreferences } from '@/services';

type AppScreen = 'reading' | 'settings';

function App() {
  const [verseKey, setVerseKey] = useState<string>('');
  const [screen, setScreen] = useState<AppScreen>('reading');
  const [showLanguagePicker, setShowLanguagePicker] = useState(false);
  const { isLoggedIn } = useSession();
  const { languages, preferredTranslationId, selectedLanguage, selectLanguage, isUpdating } =
    usePreferences(isLoggedIn);

  const isSettingsOpen = screen === 'settings';
  const toggleSettings = () => setScreen(prev => (prev === 'settings' ? 'reading' : 'settings'));

  return (
    <Layout
      onOpenSettings={isLoggedIn ? toggleSettings : undefined}
      isSettingsOpen={isSettingsOpen}
      hideFooter={isSettingsOpen}
    >
      {screen === 'settings' ? (
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <SettingsPanel
            selectedLanguage={selectedLanguage}
            onBack={() => setScreen('reading')}
            onOpenLanguagePicker={() => setShowLanguagePicker(true)}
          />
          {showLanguagePicker && (
            <LanguagePickerSheet
              languages={languages}
              selectedLanguage={selectedLanguage}
              isUpdating={isUpdating}
              onSelect={selectLanguage}
              onClose={() => setShowLanguagePicker(false)}
            />
          )}
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col gap-3">
          <VerseBox verseKey={verseKey} translationId={preferredTranslationId} />
          <NavigationControls verseKey={verseKey} setVerseKey={setVerseKey} />
        </div>
      )}
    </Layout>
  );
}

export default App;
