import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useSong, useCreateSong, useUpdateSong } from '../../hooks/useSongs';

type Step = 'paste' | 'review';

export default function SongForm() {
  const { id }   = useParams<{ id?: string }>();
  const isEdit   = !!id;
  const navigate = useNavigate();

  const { data: existing } = useSong(id ?? '');
  const createMutation = useCreateSong();
  const updateMutation = useUpdateSong();

  const [step, setStep]     = useState<Step>(isEdit ? 'review' : 'paste');
  const [title, setTitle]   = useState('');
  const [lyrics, setLyrics] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [error, setError]   = useState('');

  // Populate form when editing
  useEffect(() => {
    if (existing && isEdit) {
      setTitle(existing.title);
      setLyrics(existing.lyrics);
      setIsPinned(existing.isPinned);
      setStep('review');
    }
  }, [existing]);

  const handleProceed = () => {
    if (!lyrics.trim()) { setError('Please paste the lyrics first.'); return; }
    // Auto-extract title from first non-empty line if not set
    if (!title.trim()) {
      const firstLine = lyrics.trim().split('\n').find(l => l.trim());
      if (firstLine) setTitle(firstLine.trim());
    }
    setError('');
    setStep('review');
  };

  const handleSave = async () => {
    setError('');
    if (!title.trim()) { setError('Title is required.'); return; }
    if (!lyrics.trim()) { setError('Lyrics are required.'); return; }

    try {
      if (isEdit && id) {
        await updateMutation.mutateAsync({ id, title, lyrics, isPinned });
      } else {
        await createMutation.mutateAsync({ title, lyrics, isPinned });
      }
      navigate('/admin/songs');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Save failed.');
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-16 transition-colors">
      <div className="max-w-2xl mx-auto px-4">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="mb-8 pt-6">
          <Link to="/admin/songs" className="text-gray-500 hover:text-gold-400 text-sm transition-colors">
            ← Back to Songs
          </Link>
          <h1 className="font-amharic font-bold text-2xl text-gray-800 dark:text-gray-100 mt-1">
            {isEdit ? 'መዝሙር አስተካክል' : 'አዲስ መዝሙር ጨምር'}
          </h1>
          <p className="text-gray-500 text-sm">{isEdit ? 'Edit Song' : 'Add New Song'}</p>
        </motion.div>

        {/* Step indicator */}
        {!isEdit && (
          <div className="flex items-center gap-3 mb-8">
            {(['paste', 'review'] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  transition-all ${step === s
                    ? 'bg-gold-500 text-dark-900'
                    : step === 'review' && s === 'paste'
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-gray-100 dark:bg-dark-700 text-gray-400'}`}>
                  {step === 'review' && s === 'paste' ? '✓' : i + 1}
                </div>
                <span className={`text-sm ${step === s ? 'text-gray-800 dark:text-gray-100 font-medium' : 'text-gray-400'}`}>
                  {s === 'paste' ? 'Paste Lyrics' : 'Review & Save'}
                </span>
                {i === 0 && <div className="flex-1 h-px bg-gray-200 dark:bg-dark-600 w-8"/>}
              </div>
            ))}
          </div>
        )}

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-3xl p-6 md:p-8">

          {/* ── STEP 1: Paste ── */}
          {step === 'paste' && (
            <div className="space-y-5">
              <div className="text-center pb-4 border-b border-gray-200 dark:border-dark-700">
                <p className="text-3xl mb-2">📋</p>
                <h2 className="font-amharic font-bold text-xl text-gray-800 dark:text-gray-100 mb-1">
                  የመዝሙሩን ቃላቶች ለጥፍ
                </h2>
                <p className="text-gray-500 text-sm">Please paste the complete song lyrics below.</p>
              </div>

              <textarea
                value={lyrics}
                onChange={e => setLyrics(e.target.value)}
                rows={18}
                placeholder={"የመዝሙሩን ቃላቶች ይለጥፉ...\nPaste the complete lyrics here...\n\nExample:\nቃሉ ሕይወት ነው\nቃሉ ሕይወት ነው\n..."}
                className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-dark-700
                           border border-gray-200 dark:border-dark-600 text-gray-800
                           dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600
                           focus:outline-none focus:border-gold-500/50 transition-all
                           font-amharic text-base leading-loose resize-none"
                autoFocus
              />

              {error && (
                <div className="px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <button onClick={handleProceed}
                disabled={!lyrics.trim()}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-gold-600 to-gold-400
                           text-dark-900 font-bold transition-all duration-300
                           hover:shadow-[0_6px_24px_rgba(212,175,55,0.4)] hover:-translate-y-0.5
                           disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0
                           font-amharic">
                ቀጣይ — Review →
              </button>
            </div>
          )}

          {/* ── STEP 2: Review ── */}
          {step === 'review' && (
            <div className="space-y-5">
              {/* Title */}
              <div>
                <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1.5 font-medium uppercase tracking-wide">
                  Song Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="የመዝሙሩ ስም..."
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-dark-700
                             border border-gray-200 dark:border-dark-600 text-gray-800
                             dark:text-gray-100 placeholder-gray-400 focus:outline-none
                             focus:border-gold-500/50 transition-all font-amharic text-lg font-bold"
                  autoFocus
                />
              </div>

              {/* Lyrics preview */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide">
                    Lyrics
                  </label>
                  {!isEdit && (
                    <button onClick={() => setStep('paste')}
                      className="text-xs text-gold-500 hover:text-gold-400 transition-colors">
                      ← Edit Lyrics
                    </button>
                  )}
                </div>
                <textarea
                  value={lyrics}
                  onChange={e => setLyrics(e.target.value)}
                  rows={14}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-dark-700
                             border border-gray-200 dark:border-dark-600 text-gray-800
                             dark:text-gray-100 focus:outline-none focus:border-gold-500/50
                             transition-all font-amharic text-base leading-loose resize-none"
                />
              </div>

              {/* Pin option */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <div onClick={() => setIsPinned(v => !v)}
                  className={`w-12 h-6 rounded-full transition-all duration-300 relative flex-shrink-0 cursor-pointer
                    ${isPinned ? 'bg-gold-500' : 'bg-gray-200 dark:bg-dark-600'}`}>
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300
                    ${isPinned ? 'left-7' : 'left-1'}`}/>
                </div>
                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-200 font-medium">Pin this song</p>
                  <p className="text-xs text-gray-500">Pinned songs appear at the top of the list</p>
                </div>
              </label>

              {error && (
                <div className="px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button onClick={handleSave} disabled={isSaving}
                  className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-gold-600 to-gold-400
                             text-dark-900 font-bold transition-all duration-300
                             hover:shadow-[0_6px_24px_rgba(212,175,55,0.4)] hover:-translate-y-0.5
                             disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  {isSaving ? (
                    <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin"/>
                  ) : (isEdit ? '💾 Update' : '✅ Publish Song')}
                </button>
                <Link to="/admin/songs"
                  className="px-6 py-3.5 rounded-2xl border border-gray-200 dark:border-dark-600
                             text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-700
                             transition-colors font-medium text-center">
                  Cancel
                </Link>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
