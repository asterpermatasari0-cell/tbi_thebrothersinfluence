/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Send, Users, CheckCircle2, AlertCircle, Phone, Shield } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';

export const FounderMemberInvitePanel: React.FC = () => {
  const [emailInput, setEmailInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [memberDirectory, setMemberDirectory] = useState<any[]>([]);
  const [fetchingDirectory, setFetchingDirectory] = useState(true);

  const fetchDirectory = async () => {
    if (!supabase) {
      setFetchingDirectory(false);
      return;
    }
    try {
      const { data, error } = await supabase
        .from('sanctum_store')
        .select('*')
        .eq('key', 'member_directory')
        .maybeSingle();

      if (!error && data?.data) {
        setMemberDirectory(Array.isArray(data.data) ? data.data : []);
      }
    } catch (err) {
      console.error('Error fetching member directory:', err);
    } finally {
      setFetchingDirectory(false);
    }
  };

  useEffect(() => {
    fetchDirectory();
  }, []);

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    setLoading(true);
    setFeedback(null);

    try {
      const response = await fetch('/api/invite-member', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput.trim() }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Gagal mengirim undangan email.');
      }

      setFeedback({
        type: 'success',
        text: `Link pendaftaran berhasil dikirim ke Gmail: ${emailInput.trim()}`,
      });
      setEmailInput('');
      await fetchDirectory();
    } catch (err: any) {
      console.error('Invite error:', err);
      setFeedback({
        type: 'error',
        text: err.message || 'Gagal mengirim link pendaftaran ke Gmail.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Invite Card */}
      <div className="luxury-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#141888] text-amber-300 flex items-center justify-center shadow-md">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-950">
              Kirim Undangan Eksklusif ke Gmail Member
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Sistem keanggotaan tertutup TBI mengirimkan tautan aktivasi profil eksklusif langsung ke alamat Gmail calon anggota beta.
            </p>
          </div>
        </div>

        {feedback && (
          <div
            className={`p-4 rounded-2xl mb-6 text-xs sm:text-sm font-medium flex items-center gap-3 border ${
              feedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <form onSubmit={handleSendInvite} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-2">
              Alamat Gmail Calon Anggota
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="anggota.beta@gmail.com"
                className="flex-1 px-4 py-3.5 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none bg-white"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0B0F4C] via-[#141888] to-[#5B21B6] text-white font-semibold text-sm shadow-lg hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                <Send className="w-4 h-4 text-amber-300" />
                <span>{loading ? 'Mengirim...' : 'Kirim Link Pendaftaran ke Gmail'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Member Directory Table */}
      <div className="luxury-card rounded-3xl p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#C59B27] flex items-center justify-center shadow-xs">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-slate-950">
                Daftar Member Terdaftar (Direktori Anggota)
              </h3>
              <p className="text-xs text-slate-500">
                Total anggota teraktivasi: {memberDirectory.length} anggota resmi TBI
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={fetchDirectory}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition cursor-pointer"
          >
            Muat Ulang Direktori
          </button>
        </div>

        {fetchingDirectory ? (
          <div className="py-12 text-center">
            <div className="w-8 h-8 border-3 border-[#141888] border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-xs text-slate-500 font-serif">Memuat data direktori member...</p>
          </div>
        ) : memberDirectory.length === 0 ? (
          <div className="py-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            <Shield className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-800">Belum ada anggota teraktivasi dalam direktori.</p>
            <p className="text-xs text-slate-500 mt-1">
              Gunakan formulir di atas untuk mengirimkan tautan undangan Gmail pertama.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 font-serif">
                  <th className="py-3 px-4 font-bold">Nama Lengkap</th>
                  <th className="py-3 px-4 font-bold">Nomor HP / WhatsApp</th>
                  <th className="py-3 px-4 font-bold">Gmail</th>
                  <th className="py-3 px-4 font-bold">Tanggal Aktif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {memberDirectory.map((m: any, idx: number) => (
                  <tr key={m.id || idx} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{m.full_name || '-'}</td>
                    <td className="py-3.5 px-4 text-slate-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{m.phone_number || '-'}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[#141888] font-medium">{m.email || '-'}</td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {m.activated_at ? new Date(m.activated_at).toLocaleDateString('id-ID', { dateStyle: 'medium' }) : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
