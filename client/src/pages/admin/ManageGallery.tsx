import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGallery, useCreateGalleryItem, useUpdateGalleryItem, useDeleteGalleryItem } from '../../hooks/useGallery';
import type { GalleryItem } from '../../types';

interface FormState {
  imageUrl: string;
  title: string;
  description: string;
}

const EMPTY: FormState = { imageUrl: '', title: '', description: '' };

export default function ManageGallery() {
  const { data: items, isLoading } = useGallery();
  const createMutation = useCreateGalleryItem();
  const updateMutation = useUpdateGalleryItem();
  const deleteMutation = useDeleteGalleryItem();

  const [modal, setModal]   = useState<'add' | 'edit' | null>(null);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [form, setForm]     = useState<FormState>(EMPTY);
  const [error, setError]   = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openAdd = () => { setEditing(null); setForm(EMPTY); setError(''); setModal('add'); };
  const openEdit = (item: GalleryItem) => {
    setEditing(item);
    setForm({ imageUrl: item.imageUrl, title: item.title || '', description: item.description || '' });
    setError('');
    setModal('edit');
  };

  const handleSave = async () => {
    setError('');
    if (!form.imageUrl.trim()) { setError('Image URL is required.'); return; }
    try {
      if (editing) {
        await updateMutation.mutateAsync({ id: editing._id, ...form });
      } else {
        await createMutation.mutateAsync(form);
      }
      setModal(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Save failed.');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteMutation.mutateAsync(deleteId);
    setDeleteId(null);
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-16 transition-colors">
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 flex-wrap gap-4 pt-6">
          <div>
            <Link to="/admin" className="text-gray-500 hover:text-gold-400 text-sm">← Dashboard</Link>
            <h1 className="font-amharic font-bold text-2xl text-gray-800 dark:text-gray-100 mt-1">ጋለሪ አስተዳድር</h1>
            <p className="text-gray-500 text-sm">Manage Gallery · {items?.length ?? 0} photos</p>
          </div>
          <button onClick={openAdd}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl
                       bg-gradient-to-r from-gold-600 to-gold-400 text-dark-900
                       font-bold hover:shadow-[0_6px_24px_rgba(212,175,55,0.4)]
                       hover:-translate-y-0.5 transition-all duration-300 text-sm font-amharic">
            ➕ ፎቶ ጨምር
          </button>
        </motion.div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-square rounded-2xl bg-gray-100 dark:bg-dark-700 animate-pulse"/>
            ))}
          </div>
        ) : !items || items.length === 0 ? (
          <div className="text-center py-24 border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-3xl">
            <p className="text-5xl mb-3">🖼</p>
            <p className="font-amharic text-gray-400 mb-4">ምንም ፎቶ የለም</p>
            <button onClick={openAdd}
              className="text-gold-500 hover:text-gold-400 text-sm transition-colors font-amharic">
              ➕ ፎቶ ጨምር
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {items.map((item, i) => (
              <motion.div key={item._id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04 }}
                className="relative aspect-square rounded-2xl overflow-hidden group
                           border border-gray-200 dark:border-dark-600">
                <img src={item.imageUrl} alt={item.title || 'Gallery'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"/>
                <div className="absolute inset-0 bg-dark-900/70 opacity-0 group-hover:opacity-100
                                transition-opacity duration-200 flex items-center justify-center gap-2">
                  <button onClick={() => openEdit(item)}
                    className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors text-base">
                    ✏
                  </button>
                  <button onClick={() => setDeleteId(item._id)}
                    className="p-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/40 text-red-300 transition-colors text-base">
                    🗑
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center
                        bg-black/60 backdrop-blur-sm px-4 py-8 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700
                       rounded-3xl p-8 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-amharic font-bold text-xl text-gray-800 dark:text-gray-100">
                {modal === 'edit' ? '🖼 ፎቶ አስተካክል' : '🖼 አዲስ ፎቶ ጨምር'}
              </h2>
              <button onClick={() => setModal(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl">✕</button>
            </div>

            <div className="space-y-4">
              {/* Image URL */}
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium uppercase tracking-wide">
                  Image URL <span className="text-red-400">*</span>
                </label>
                <input type="url" value={form.imageUrl}
                  onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))}
                  placeholder="https://example.com/photo.jpg"
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-dark-700
                             border border-gray-200 dark:border-dark-600 text-gray-800
                             dark:text-gray-100 placeholder-gray-400 focus:outline-none
                             focus:border-gold-500/50 transition-all text-sm"/>
              </div>

              {/* Preview */}
              {form.imageUrl && (
                <div className="aspect-video rounded-2xl overflow-hidden border border-gray-200 dark:border-dark-600 bg-gray-100 dark:bg-dark-700">
                  <img src={form.imageUrl} alt="Preview"
                    className="w-full h-full object-cover"
                    onError={e => (e.currentTarget.style.display = 'none')}/>
                </div>
              )}

              {/* Title */}
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium uppercase tracking-wide">
                  Title <span className="text-gray-400">(optional)</span>
                </label>
                <input type="text" value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="ፎቶ ስም..."
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-dark-700
                             border border-gray-200 dark:border-dark-600 text-gray-800
                             dark:text-gray-100 placeholder-gray-400 focus:outline-none
                             focus:border-gold-500/50 transition-all font-amharic text-sm"/>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs text-gray-500 mb-1.5 font-medium uppercase tracking-wide">
                  Description <span className="text-gray-400">(optional)</span>
                </label>
                <textarea value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={2} placeholder="መግለጫ..."
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-dark-700
                             border border-gray-200 dark:border-dark-600 text-gray-800
                             dark:text-gray-100 placeholder-gray-400 focus:outline-none
                             focus:border-gold-500/50 transition-all font-amharic text-sm resize-none"/>
              </div>

              {error && (
                <div className="px-4 py-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="flex gap-3 pt-1">
                <button onClick={handleSave} disabled={isSaving}
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-gold-600 to-gold-400
                             text-dark-900 font-bold transition-all hover:shadow-[0_6px_24px_rgba(212,175,55,0.4)]
                             disabled:opacity-60 flex items-center justify-center gap-2">
                  {isSaving ? <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin"/> : (modal === 'edit' ? '💾 Update' : '⬆ Save')}
                </button>
                <button onClick={() => setModal(null)}
                  className="px-6 py-3 rounded-2xl border border-gray-200 dark:border-dark-600
                             text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center
                        bg-black/60 backdrop-blur-sm px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-700
                       rounded-3xl p-8 max-w-sm w-full text-center">
            <p className="text-4xl mb-3">⚠️</p>
            <h3 className="font-amharic font-bold text-lg text-gray-800 dark:text-gray-100 mb-1">ፎቶ ሰርዝ?</h3>
            <p className="text-gray-500 text-sm mb-6">This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={handleDelete} disabled={deleteMutation.isPending}
                className="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-semibold disabled:opacity-60">
                {deleteMutation.isPending ? '...' : 'Delete'}
              </button>
              <button onClick={() => setDeleteId(null)}
                className="flex-1 py-3 rounded-2xl border border-gray-200 dark:border-dark-600
                           text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors">
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
