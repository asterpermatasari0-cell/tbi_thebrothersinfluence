/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Send, Users, CheckCircle2, Award, Phone, Calendar } from 'lucide-react';
import { MemberDirectoryEntry } from '../../utils/sanctumLogic';

interface FounderMemberInvitePanelProps {
  memberDirectory: MemberDirectoryEntry[];
  onRefreshDirectory?: () => void;
}

export const FounderMemberInvitePanel: React.FC<FounderMemberInvitePanelProps> = ({
  memberDirectory,
}) => {
  const [emailInput, setEmailInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(
    null
  );

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    setLoading(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/invite-member', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput.trim() }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Gagal mengirim undangan.');
      }

      setFeedback({
        ok: true,
        msg: `Undangan pendaftaran berhasil dikirim ke ${emailInput.trim()} via Gmail!`,
      });
      setEmailInput('');
    } catch (err: any) {
      console.error('Invite error:', err);
      setFeedback({
        ok: false,
        msg: err.message || 'Terjadi kesalahan saat mengirim undangan ke Gmail.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B0F4C] via-[#141888] to-[#5B21B6] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-serif uppercase tracking-widest">
            <Users className="w-3.5 h-3.5" />
            <span>Manajemen Undangan &amp; Direktori Member</span>
          </div>
          <h2 className="font-serif font-bold text-xl sm:text-2xl text-white">
            Kirim Tautan Undangan Eksklusif ke Gmail
          </h2>
          <p className="text-xs sm:text-sm text-indigo-100">
            Undang anggota baru secara aman melalui Supabase Auth Admin. Member yang diundang akan menerima email dengan tautan langsung menuju halaman aktivasi profil.
          </p>
        </div>
      </div>

      {/* Invite Form */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <h3 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-2">
          <Mail className="w-5 h-5 text-[#141888]" />
          <span>Kirim Undangan Anggota Baru</span>
        </h3>

        {feedback && (
          <div
            className={`p-4 rounded-2xl border text-xs sm:text-sm font-medium flex items-center gap-3 ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {feedback.ok ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <span className="w-5 h-5 rounded-full bg-rose-200 text-rose-800 flex items-center justify-center font-bold text-xs shrink-0">
                !
              </span>
            )}
            <span>{feedback.msg}</span>
          </div>
        )}

        <form onSubmit={handleSendInvite} className="space-y-4 max-w-xl">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5">
              Alamat Gmail Anggota
            </label>
            <div className="flex gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="calon.anggota@gmail.com"
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none font-medium"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0B0F4C] to-[#141888] text-white font-semibold text-sm shadow hover:opacity-95 transition-opacity cursor-pointer flex items-center gap-2 shrink-0 disabled:opacity-50"
              >
                <Send className="w-4 h-4 text-amber-300" />
                <span>{loading ? 'Mengirim...' : 'Kirim Undangan Gmail'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Member Directory Table */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif font-bold text-lg text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#C59B27]" />
            <span>Daftar Member Terdaftar ({memberDirectory.length})</span>
          </h3>
          <span className="text-xs font-medium text-slate-500">
            Tersimpan di Cloud sanctum_store
          </span>
        </div>

        {memberDirectory.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl text-slate-500 text-xs sm:text-sm">
            Belum ada anggota yang mengaktifkan pendaftaran. Kirim undangan pertama di atas.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-[#141888] font-serif uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4">Nama Lengkap</th>
                  <th className="py-3 px-4">Alamat Gmail</th>
                  <th className="py-3 px-4">Nomor HP / WhatsApp</th>
                  <th className="py-3 px-4">Tanggal Aktif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {memberDirectory.map((member, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {member.full_name || 'Tanpa Nama'}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-[#141888]">
                      {member.email}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1.5 text-slate-700">
                        <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
                        <span>{member.phone_number || '-'}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{member.activated_at || 'Baru Saja'}</span>
                      </span>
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
