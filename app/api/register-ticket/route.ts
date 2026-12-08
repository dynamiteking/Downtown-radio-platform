import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';
import { supabase } from '@/lib/supabase';

export interface EventRegistrationRecord {
  id: string;
  event_slug: string;
  full_name: string;
  email: string;
  phone_number: string;
  ticket_quantity: number;
  ticket_code: string;
  checked_in: boolean;
  created_at: string;
}

// In-memory fallback store if filesystem is read-only (e.g., ephemeral serverless environments)
const memoryFallbackStore: EventRegistrationRecord[] = [];

function generateTicketCode(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(4);
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `DTR-LD26-${suffix}`;
}

async function saveToLocalFallback(record: EventRegistrationRecord): Promise<void> {
  const candidatePaths = [
    path.join(process.cwd(), 'data', 'event-registrations.json'),
    '/tmp/downtown-event-registrations.json',
  ];

  for (const filePath of candidatePaths) {
    try {
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      let existing: EventRegistrationRecord[] = [];
      try {
        const raw = await fs.readFile(filePath, 'utf-8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          existing = parsed;
        }
      } catch {
        // File does not exist yet or is empty; start fresh
      }
      existing.unshift(record);
      await fs.writeFile(filePath, JSON.stringify(existing, null, 2), 'utf-8');
      return;
    } catch {
      // Try next fallback location
    }
  }

  memoryFallbackStore.unshift(record);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    const full_name = typeof body.full_name === 'string' ? body.full_name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone_number = typeof body.phone_number === 'string' ? body.phone_number.trim() : '';
    const event_slug =
      typeof body.event_slug === 'string' && body.event_slug.trim()
        ? body.event_slug.trim()
        : 'last-dance-dec-26';

    const rawQty = Number(body.ticket_quantity ?? 1);
    const ticket_quantity = Number.isFinite(rawQty)
      ? Math.min(5, Math.max(1, Math.floor(rawQty)))
      : 1;

    if (full_name.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (phone_number.length < 7) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number.' },
        { status: 400 }
      );
    }

    const ticket_code = generateTicketCode();
    const nowIso = new Date().toISOString();

    let savedRecord: EventRegistrationRecord = {
      id: crypto.randomUUID(),
      event_slug,
      full_name,
      email,
      phone_number,
      ticket_quantity,
      ticket_code,
      checked_in: false,
      created_at: nowIso,
    };

    let storageMode: 'supabase' | 'local-fallback' = 'local-fallback';
    let supabaseError: { message: string; code?: string; details?: string; hint?: string } | null = null;

    if (supabase) {
      try {
        const { error } = await supabase
          .from('event_registrations')
          .insert([
            {
              event_slug,
              full_name,
              email,
              phone_number,
              ticket_quantity,
              ticket_code,
            },
          ]);

        if (!error) {
          storageMode = 'supabase';
        } else {
          supabaseError = {
            message: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint,
          };
          await saveToLocalFallback(savedRecord);
        }
      } catch (err: any) {
        supabaseError = {
          message: err?.message || 'Unexpected Supabase insert exception',
        };
        await saveToLocalFallback(savedRecord);
      }
    } else {
      supabaseError = {
        message: 'Supabase environment variables are not configured.',
      };
      await saveToLocalFallback(savedRecord);
    }

    return NextResponse.json(
      {
        success: true,
        storage: storageMode,
        ...(supabaseError ? { supabase_error: supabaseError } : {}),
        registration: {
          ...savedRecord,
          event_title: "The Last Dance '26",
          event_date: 'Dec 26, 2026',
          event_time: '9:00 PM - 4:00 AM',
          venue: 'Kalakuta Museum, Ikeja',
        },
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Register ticket API error:', err);
    return NextResponse.json(
      { error: 'Unable to process registration right now. Please try again.' },
      { status: 500 }
    );
  }
}
