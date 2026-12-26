import { NextRequest, NextResponse } from 'next/server';
import { createClient, createServiceClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  // Preview mode — never claim a request was saved.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: 'Refund requests are currently unavailable.' }, { status: 503 });
  }

  try {
    const { purchase_id, reason } = await req.json();
    if (!purchase_id) {
      return NextResponse.json({ error: 'purchase_id required' }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

    // Verify the purchase belongs to this user and is confirmed
    const { data: purchase } = await supabase
      .from('purchases')
      .select('id, status, user_id, email')
      .eq('id', purchase_id)
      .single();

    const verifiedEmailMatch = !!user.email_confirmed_at && !!user.email &&
      purchase?.email?.toLowerCase() === user.email.toLowerCase();
    if (!purchase || (purchase.user_id !== user.id && !verifiedEmailMatch)) {
      return NextResponse.json({ error: 'Purchase not found' }, { status: 404 });
    }
    if (purchase.status !== 'confirmed') {
      return NextResponse.json({ error: 'Only confirmed purchases can be refunded' }, { status: 400 });
    }

    // Clients cannot write refund rows directly; ownership was checked above.
    const svc = createServiceClient();
    const { error } = await svc.from('refund_requests').insert({
      user_id: user.id,
      purchase_id,
      reason: reason || null,
      status: 'requested',
    });
    if (error?.code === '23505') return NextResponse.json({ error: 'A refund request already exists for this purchase.' }, { status: 409 });
    if (error) throw error;

    // audit log (best-effort)
    await svc.from('audit_log').insert({
      actor_id: user.id,
      action: 'refund_requested',
      entity: 'purchase',
      entity_id: purchase_id,
    });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? 'Failed' }, { status: 400 });
  }
}
