/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const supabaseUrl =
    process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
  const supabaseServiceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    'placeholder-key';

  const isSupabaseAdminConfigured = Boolean(
    (process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL) &&
    (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY)
  );

  const supabaseAdmin = isSupabaseAdminConfigured
    ? createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      })
    : null;

  // API Route for inviting member via Supabase Admin Auth
  app.post('/api/invite-member', async (req, res) => {
    try {
      if (!isSupabaseAdminConfigured || !supabaseAdmin) {
        return res
          .status(400)
          .json({ success: false, error: 'Supabase Admin belum dikonfigurasi di environment server.' });
      }

      const { email } = req.body;
      if (!email) {
        return res
          .status(400)
          .json({ success: false, error: 'Email wajib diisi.' });
      }

      const origin = req.headers.origin || 'http://localhost:3000';
      const redirectTo = `${origin}/aktivasi-member`;

      const { data, error } =
        await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
          redirectTo,
        });

      if (error) {
        return res.status(400).json({ success: false, error: error.message });
      }

      return res.json({ success: true, data });
    } catch (err: any) {
      console.error('Invite member error:', err);
      return res
        .status(500)
        .json({ success: false, error: err.message || 'Server error' });
    }
  });

  // Vite middleware for development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
