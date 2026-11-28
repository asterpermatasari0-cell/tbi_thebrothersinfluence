/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserCheck, Phone, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export const MemberActivationView: React.FC = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [checkingSession, setCheckingSession] = useState(true);
  const [hasInviteSession, setHasInviteSession] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>('');

  useEffect(() => {
    const client = supabase;
    if (!client) {
      setCheckingSession(false);
      return;
    }

    let mounted = true;

    const applySessionUser = (session: any) => {
      if (!mounted) return;
      if (session?.user) {
        setHasInviteSession(true);
        setUserEmail(session.user.email || '');
        if (session.user.user_metadata?.full_name) {
          setFullName((prev) => prev || session.user.user_metadata.full_name);
        }
        if (session.user.user_metadata?.phone_number) {
          setPhoneNumber((prev) => prev || session.user.user_metadata.phone_number);
        }
      }
      setCheckingSession(false);
    };

    const initInviteSession = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');
        if (code) {
          const { data } = await client.auth.exchangeCodeForSession(code);
          if (data?.session) {
            applySessionUser(data.session);
            return;
          }
        }

        const {
          data: { session },
        } = await client.auth.getSession();
        applySessionUser(session);
      } catch (err) {
        console.error('Invite session check error:', err);
        if (mounted) setCheckingSession(false);
      }
    };

    initInviteSession();

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        applySessionUser(session);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setErrorMsg('Layanan autentikasi Supabase belum dikonfigurasi.');
      return;
    }

    if (!fullName.trim()) {
      setErrorMsg('Nama lengkap wajib diisi.');
      return;
    }
    if (!phoneNumber.trim()) {
      setErrorMsg('Nomor HP / WhatsApp wajib diisi.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Kata sandi baru minimal harus 6 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Konfirmasi kata sandi tidak cocok.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const { data: authData, error: authError } = await supabase.auth.updateUser({
        password,
        data: {
          full_name: fullName.trim(),
          phone_number: phoneNumber.trim(),
        },
      });

      if (authError) {
        setErrorMsg(authError.message || 'Gagal memperbarui profil akun.');
        setLoading(false);
        return;
      }

      const user = authData.user;
      if (user) {
        const { data: storeRow } = await supabase
          .from('sanctum_store')
          .select('*')
          .eq('key', 'member_directory')
          .maybeSingle();

        let directory: any[] = storeRow?.data || [];
        if (!Array.isArray(directory)) directory = [];

        const newMemberRecord = {
          id: user.id,
          full_name: fullName.trim(),
          phone_number: phoneNumber.trim(),
          email: user.email || userEmail,
          activated_at: new Date().toISOString(),
        };

        const existingIdx = directory.findIndex(
          (m: any) => m.id === user.id || (user.email && m.email === user.email)
        );
        if (existingIdx >= 0) {
          directory[existingIdx] = newMemberRecord;
        } else {
          directory.push(newMemberRecord);
        }

        await supabase.from('sanctum_store').upsert(
          {
            key: 'member_directory',
            data: directory,
            updated_at: new Date().toISOString(),
          },
          { onConflict: 'key' }
        );
      }

      setSuccessMsg('Akun berhasil diaktifkan! Mengarahkan ke Sanctum Utama...');
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 1200);
    } catch (err: any) {
      console.error('Activation error:', err);
      setErrorMsg(err.message || 'Terjadi kesalahan sistem saat aktivasi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen esoteric-white-bg flex flex-col items-center justify-center p-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200/95 shadow-[0_24px_60px_rgba(11,15,76,0.18)] p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-[#0B0F4C] to-[#141888] text-amber-300 flex items-center justify-center shadow-lg">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <span className="text-[11px] font-serif uppercase tracking-[0.2em] text-[#141888] font-bold block">
            Undangan Eksklusif Gmail
          </span>
          <h1 className="font-serif font-bold text-2xl text-slate-950">
            Aktivasi Keanggotaan Sanctum
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Lengkapi profil dan buat kata sandi baru untuk mengaktifkan akses penuh Anda ke The Brothers Influence.
          </p>
          {userEmail && (
            <p className="text-xs font-semibold text-[#5B21B6] bg-indigo-50 py-1.5 px-3 rounded-xl border border-indigo-100 inline-block">
              Email: {userEmail}
            </p>
          )}
        </div>

        {checkingSession && (
          <div className="py-4 text-center space-y-2">
            <div className="w-8 h-8 border-3 border-[#141888] border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-xs font-serif text-slate-500">
              Memverifikasi tautan undangan Gmail Anda...
            </p>
          </div>
        )}

        {!checkingSession && !hasInviteSession && (
          <div className="text-xs text-amber-900 font-medium bg-amber-50 p-3.5 rounded-xl border border-amber-200 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
            <span>
              Sesi undangan belum terdeteksi atau tautan telah kedaluwarsa. Pastikan Anda membuka halaman ini langsung dari tautan aktivasi di Gmail Anda.
            </span>
          </div>
        )}

        {errorMsg && (
          <p className="text-xs text-rose-600 font-medium bg-rose-50 p-3 rounded-xl border border-rose-200">
            {errorMsg}
          </p>
        )}

        {successMsg && (
          <div className="text-xs text-emerald-700 font-medium bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleActivate} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5">
              Nama Lengkap
            </label>
            <div className="relative">
              <UserCheck className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nama Lengkap Sesuai Identitas..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5">
              Nomor HP / WhatsApp (Wajib)
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="0812xxxxxxxx..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5">
              Buat Kata Sandi Baru (Min. 6 Karakter)
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Kata sandi rahasia baru..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none"
                required
                minLength={6}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#141888] mb-1.5">
              Konfirmasi Kata Sandi Baru
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi kata sandi baru..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-[#141888] focus:ring-2 focus:ring-[#141888]/20 text-sm outline-none"
                required
                minLength={6}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || checkingSession}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0B0F4C] via-[#141888] to-[#5B21B6] text-white font-semibold text-sm shadow-lg hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Mengaktifkan Akun...' : 'Simpan & Aktifkan Keanggotaan'}
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 text-center">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-xs font-semibold text-[#141888] hover:underline cursor-pointer"
          >
            ← Kembali ke Beranda Sanctum
          </button>
        </div>
      </div>
    </div>
  );
};
