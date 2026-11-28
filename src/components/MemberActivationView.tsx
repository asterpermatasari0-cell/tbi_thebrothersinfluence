/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserCheck, KeyRound, Phone, User, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export const MemberActivationView: React.FC = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user?.user_metadata?.full_name) {
        setFullName(session.user.user_metadata.full_name);
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user?.user_metadata?.full_name) {
        setFullName(session.user.user_metadata.full_name);
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleActivateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !session) return;
    if (newPassword.length < 6) {
      setErrorMsg('Kata sandi baru minimal harus 6 karakter.');
      return;
    }
    if (!phoneNumber.trim()) {
      setErrorMsg('Nomor HP / WhatsApp wajib diisi.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      // 1. Update user password and metadata in Supabase Auth
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
        data: {
          full_name: fullName,
          phone_number: phoneNumber,
        },
      });

      if (updateError) {
        throw updateError;
      }

      // 2. Save to member_directory in sanctum_store table
      const email = session.user.email;
      const activatedAt = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

      // Fetch existing member_directory from sanctum_store
      const { data: storeRow } = await supabase
        .from('sanctum_store')
        .select('data')
        .eq('key', 'member_directory')
        .single();

      let directory = Array.isArray(storeRow?.data) ? storeRow.data : [];
      // Remove existing entry for this email if present, then add updated
      directory = directory.filter((m: any) => m.email !== email);
      directory.push({
        email,
        full_name: fullName,
        phone_number: phoneNumber,
        activated_at: activatedAt,
      });

      await supabase.from('sanctum_store').upsert(
        {
          key: 'member_directory',
          data: directory,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'key' }
      );

      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err: any) {
      console.error('Activation error:', err);
      setErrorMsg(err.message || 'Gagal mengaktifkan akun. Silakan coba kembali.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen esoteric-white-bg flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-[#141888] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-xs font-serif text-slate-600 tracking-wider">
            Menyiapkan Gerbang Aktivasi Anggota...
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen esoteric-white-bg flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200/95 shadow-xl p-8 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-[#C59B27] flex items-center justify-center shadow-inner">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="font-serif font-bold text-xl text-slate-950">
            Sesi Undangan Tidak Ditemukan
          </h1>
          <p className="text-xs text-slate-600">
            Silakan klik tautan aktivasi resmi yang telah dikirimkan ke alamat email Gmail Anda.
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full py-3 rounded-xl bg-[#141888] text-white font-semibold text-sm shadow hover:bg-[#0B0F4C] transition cursor-pointer"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen esoteric-white-bg flex flex-col items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200/95 shadow-[0_24px_60px_rgba(11,15,76,0.18)] p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#0B0F4C] to-[#141888] text-white flex items-center justify-center shadow-lg">
            <UserCheck className="w-7 h-7 text-amber-300" />
          </div>
          <h1 className="font-serif font-bold text-2xl text-slate-950">
            Aktivasi Keanggotaan Eksklusif
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Lengkapi profil Anda dan buat kata sandi baru untuk mengaktifkan akses penuh Sanctum TBI.
          </p>
          <p className="text-[11px] font-mono text-[#141888] bg-indigo-50 px-3 py-1 rounded-lg inline-block">
            {session.user.email}
          </p>
        </div>

        {success ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <p className="text-sm font-bold text-emerald-900">
              Aktivasi Berhasil! Mengalihkan ke Beranda Sanctum...
            </p>
          </div>
        ) : (
          <form onSubmit={handleActivateAccount} className="space-y-4">
            {errorMsg && (
              <p className="text-xs text-rose-600 font-medium bg-rose-50 p-3 rounded-xl border border-rose-200">
                {errorMsg}
              </p>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#C59B27]" />
                <span>Nama Lengkap</span>
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nama Lengkap Anda..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
                <span>Nomor HP / WhatsApp (Wajib)</span>
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="081234567890"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none font-medium"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-[#C59B27]" />
                <span>Buat Kata Sandi Baru (Min. 6 Karakter)</span>
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Kata sandi baru..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none font-medium"
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0B0F4C] via-[#141888] to-[#5B21B6] text-white font-semibold text-sm shadow-lg hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Menyimpan Aktivasi...' : 'Aktifkan Akun & Masuk Sanctum'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
