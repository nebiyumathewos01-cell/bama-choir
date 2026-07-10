import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGallery, useDeleteGalleryItem } from '../../hooks/useGallery';
import { useQueryClient } from '@tanstack/react-query';
import { galleryKeys } from '../../hooks/useGallery';
import api from '../../api/axios';
import type { GalleryItem } from '../../types';

interface FormState {
  title: string;
  description: string;
}

export default function ManageGallery() {
  const { data: items, isLoading } = useGallery();
  const deleteMutation = useDeleteGalleryItem();
  const qc = useQueryClient();

  const [modal,    setModal]    = useState<'add' | 'edit' | null>(null);
  const [editing,  setEditing]  = useState<GalleryItem | null>(null);
  const [form,     setForm]     = useState<FormState>({ title: '', description: '' });
  const [file,     setFile]     = useState<File | null>(null);
  const [preview,  setPreview]  = useState<string>('');
  const [saving,   setSaving]   = useState(false);
  const [error,    setError]    = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const openAdd = () => {
    setEditing(null);
    setForm({ title: '', description: '' });
    setFile(null); setPreview(''); setError('');
    setModal('add');
  };

  const openEdit = (item: GalleryItem) => {
    setEditing(item);
    setForm({ title: item.title || '', description: item.description || '' });
    setFile(null); setPreview(item.imageUrl); setError('');
    setModal('edit');
  };

  const handleFile = (f: File) => {
    if (!f.type.startsWith('image/')) { setError('Only image files are allowed.'); return; }
    if (f.size > 10 * 1024 * 1024)   { setError('File must be under 10MB.'); return; }
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setError('');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  const handleSave = async () => {
    setError('');

    // Validation
    if (modal === 'add' && !file) {
      setError('Please select an image file.'); return;
    }

    setSaving(true);
    try {
      const fd = new FormData();
      if (file) fd.append('image', file);
      fd.append('title',       form.title);
      fd.append('description', form.description);

      if (editing) {
        await api.put(`/gallery/${editing._id}`, fd);
      } else {
        await api.post('/gallery', fd);
      }

      qc.invalidateQueries({ queryKey: galleryKeys.all });
      setModal(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Upload failed.');
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    await deleteMutation.mutateAsync(deleteId);
    setDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 pt-20 pb-16 transition-colors">
      <div className="max-w-4xl mx-auto px-4">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8 flex-wrap gap-4 pt-6">
          <div>
            <Link to="/admin" className="text-gray-500 hover:text-gold-500 text-sm transition-colors">
              ← Dashboard
            </Link>
            <h1 className="font-amharic font-bold text-2xl text-gray-800 dark:text-gray-100 mt-1">
              ጋለሪ አስተዳድር
            </h1>
            <p className="text-gray-500 text-sm">Manage Gallery · {items?.length ?? 0} photos</p>
          </div>
          <button onClick={openAdd}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-sm
                       bg-gradient-to-r from-gold-600 to-gold-400 text-dark-900
                       hover:shadow-[0_6px_24px_rgba(212,175,55,0.4)]
                       hover:-translate-y-0.5 transition-all duration-300 font-amharic">
            📷 ፎቶ ጨምር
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
          <div className="text-center py-24 border-2 border-dashed border-gray-200
                          dark:border-dark-700 rounded-3xl cursor-pointer hover:border-gold-500/40
                          transition-colors" onClick={openAdd}>
            <p className="text-5xl mb-3">📷</p>
            <p className="font-amharic text-gray-400 mb-2">ምንም ፎቶ የለም</p>
            <p className="text-gold-500 text-sm">+ ፎቶ ጨምር</p>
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
                  className="w-full h-full object-cover group-hover:scale-105
                             transition-transform duration-500" loading="lazy"/>
                {item.title && (
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent
                                  p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="font-amharic text-white text-xs truncate">{item.title}</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-dark-900/60 opacity-0 group-hover:opacity-100
                                transition-opacity duration-200 flex items-center justify-center gap-2">
                  <button onClick={() => openEdit(item)}
                    className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25
                               text-white transition-colors text-base backdrop-blur-sm">
                    ✏
                  </button>
                  <button onClick={() => setDeleteId(item._id)}
                    className="p-2.5 rounded-xl bg-red-500/25 hover:bg-red-500/50
                               text-red-300 transition-colors text-base backdrop-blur-sm">
                    🗑
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* ── Add / Edit Modal ── */}
      <AnimatePresence>
        {modal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center
                       bg-black/60 backdrop-blur-sm px-4 py-8 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-dark-800 border border-gray-200
                         dark:border-dark-700 rounded-3xl p-8 w-full max-w-md">

              {/* Modal header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-amharic font-bold text-xl text-gray-800 dark:text-gray-100">
                  {modal === 'edit' ? '✏ ፎቶ አስተካክል' : '📷 አዲስ ፎቶ ጨምር'}
                </h2>
                <button onClick={() => setModal(null)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200
                             text-2xl leading-none transition-colors">✕</button>
              </div>

              <div className="space-y-5">

                {/* ── File Drop Zone ── */}
                <div>
                  <label className="block text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">
                    {modal === 'edit' ? 'Replace Photo (optional)' : 'Photo *'}
                  </label>

                  {preview ? (
                    /* Preview */
                    <div className="relative rounded-2xl overflow-hidden border
                                    border-gray-200 dark:border-dark-600 bg-gray-100 dark:bg-dark-700">
                      <img src={preview} alt="Preview"
                        className="w-full h-48 object-cover"/>
                      {file && (
                        <button
                          onClick={() => { setFile(null); setPreview(editing?.imageUrl || ''); }}
                          className="absolute top-2 right-2 w-8 h-8 rounded-full
                                     bg-dark-900/70 text-white hover:bg-red-500/80
                                     flex items-center justify-center text-sm transition-colors">
                          ✕
                        </button>
                      )}
                      <div className="px-3 py-2 flex items-center justify-between">
                        <p className="text-xs text-gray-500 truncate">
                          {file ? file.name : 'Current photo'}
                        </p>
                        <button onClick={() => inputRef.current?.click()}
                          className="text-xs text-gold-500 hover:text-gold-400 transition-colors flex-shrink-0">
                          Change
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Drop zone */
                    <div
                      onClick={() => inputRef.current?.click()}
                      onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={handleDrop}
                      className={`border-2 border-dashed rounded-2xl p-8 text-center
                                  cursor-pointer transition-all duration-200 select-none
                                  ${dragOver
                                    ? 'border-gold-500 bg-gold-500/5'
                                    : 'border-gray-300 dark:border-dark-600 hover:border-gold-500/50 hover:bg-gray-50 dark:hover:bg-dark-700'}`}>
                      <div className="text-4xl mb-3">📷</div>
                      <p className="font-amharic text-gray-500 text-sm mb-1">
                        ፎቶ ይጎትቱ ወይም ጠቅ ያድርጉ
                      </p>
                      <p className="text-gray-400 text-xs">JPG, PNG, WebP — max 10MB</p>
                      <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl
                                      bg-gold-500/10 border border-gold-500/20 text-gold-600
                                      dark:text-gold-400 text-sm hover:bg-gold-500/20 transition-colors">
                        📁 ፋይል ምረጥ
                      </div>
                    </div>
                  )}

                  <input ref={inputRef} type="file" accept="image/*" className="hidden"
                    onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f); }}/>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5 font-medium uppercase tracking-wide">
                    Title <span className="text-gray-400 normal-case">(optional)</span>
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
                    Description <span className="text-gray-400 normal-case">(optional)</span>
                  </label>
                  <textarea value={form.description}
                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    rows={2} placeholder="መግለጫ..."
                    className="w-full px-4 py-3 rounded-2xl bg-gray-50 dark:bg-dark-700
                               border border-gray-200 dark:border-dark-600 text-gray-800
                               dark:text-gray-100 placeholder-gray-400 focus:outline-none
                               focus:border-gold-500/50 transition-all font-amharic text-sm resize-none"/>
                </div>

                {/* Upload progress */}
                {saving && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-2xl
                                  bg-gold-500/8 border border-gold-500/20">
                    <div className="w-5 h-5 border-2 border-gold-500/60 border-t-transparent
                                    rounded-full animate-spin flex-shrink-0"/>
                    <p className="font-amharic text-sm text-gray-500">
                      ፎቶ እየተጫነ ነው...
                    </p>
                  </div>
                )}

                {error && (
                  <div className="px-4 py-3 rounded-2xl bg-red-500/10 border
                                  border-red-500/30 text-red-400 text-sm">
                    {error}
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-1">
                  <button onClick={handleSave} disabled={saving}
                    className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-gold-600
                               to-gold-400 text-dark-900 font-bold transition-all duration-300
                               hover:shadow-[0_6px_24px_rgba(212,175,55,0.4)]
                               disabled:opacity-60 disabled:cursor-not-allowed
                               flex items-center justify-center gap-2">
                    {saving
                      ? <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin"/>
                      : (modal === 'edit' ? '💾 Update' : '⬆ Upload')}
                  </button>
                  <button onClick={() => setModal(null)} disabled={saving}
                    className="px-6 py-3 rounded-2xl border border-gray-200 dark:border-dark-600
                               text-gray-600 dark:text-gray-300 hover:bg-gray-50
                               dark:hover:bg-dark-700 transition-colors font-medium
                               disabled:opacity-50">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Delete confirm ── */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center
                       bg-black/60 backdrop-blur-sm px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-dark-800 border border-gray-200
                         dark:border-dark-700 rounded-3xl p-8 max-w-sm w-full text-center">
              <p className="text-4xl mb-3">⚠️</p>
              <h3 className="font-amharic font-bold text-lg text-gray-800 dark:text-gray-100 mb-1">
                ፎቶ ሰርዝ?
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                This will permanently delete the photo. Cannot be undone.
              </p>
              <div className="flex gap-3">
                <button onClick={handleDelete} disabled={deleteMutation.isPending}
                  className="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-600
                             text-white font-semibold transition-colors disabled:opacity-60">
                  {deleteMutation.isPending ? '...' : 'Delete'}
                </button>
                <button onClick={() => setDeleteId(null)}
                  className="flex-1 py-3 rounded-2xl border border-gray-200
                             dark:border-dark-600 text-gray-600 dark:text-gray-300
                             hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors">
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
