import { useState } from 'react';
import Layout from '@/layouts/Layout';
import VerseBox from '@/features/verse/VerseBox';
import NavigationControls from '@/features/verse/NavigationControls';

function App() {
  const [verseKey, setVerseKey] = useState<string>('');

  return (
    <Layout>
      <div className="flex min-h-0 flex-1 flex-col gap-3">
        <VerseBox verseKey={verseKey} />
        <NavigationControls verseKey={verseKey} setVerseKey={setVerseKey} />
      </div>
    </Layout>
  );
}

export default App;
