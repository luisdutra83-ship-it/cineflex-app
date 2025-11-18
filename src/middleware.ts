import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  // Rotas públicas
  const publicRoutes = ['/', '/login'];
  const isPublicRoute = publicRoutes.includes(req.nextUrl.pathname);

  // Se não está logado e tenta acessar rota protegida
  if (!session && !isPublicRoute) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  // Se está logado, verificar permissões
  if (session) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', session.user.id)
      .single();

    // Proteger rota admin
    if (req.nextUrl.pathname === '/admin' && !profile?.is_admin) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    // Verificar assinatura para dashboard
    if (req.nextUrl.pathname === '/dashboard') {
      const { data: subscription } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', session.user.id)
        .single();

      // Verificar se trial expirou
      if (subscription?.status === 'trial' && subscription.trial_end_date) {
        const trialEnd = new Date(subscription.trial_end_date);
        if (trialEnd < new Date()) {
          // Atualizar status para expirado
          await supabase
            .from('subscriptions')
            .update({ status: 'expired', updated_at: new Date().toISOString() })
            .eq('id', subscription.id);
        }
      }

      // Verificar se assinatura ativa expirou
      if (subscription?.status === 'active' && subscription.subscription_end_date) {
        const subEnd = new Date(subscription.subscription_end_date);
        if (subEnd < new Date()) {
          // Se pagamento falhou, cancelar
          if (subscription.payment_status === 'failed') {
            await supabase
              .from('subscriptions')
              .update({
                status: 'cancelled',
                auto_renew: false,
                updated_at: new Date().toISOString(),
              })
              .eq('id', subscription.id);
          } else if (!subscription.auto_renew) {
            // Se não tem auto-renovação, expirar
            await supabase
              .from('subscriptions')
              .update({ status: 'expired', updated_at: new Date().toISOString() })
              .eq('id', subscription.id);
          }
        }
      }
    }

    // Redirecionar para dashboard se tentar acessar login estando logado
    if (req.nextUrl.pathname === '/login') {
      if (profile?.is_admin) {
        return NextResponse.redirect(new URL('/admin', req.url));
      }
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }
  }

  return res;
}

export const config = {
  matcher: ['/dashboard', '/admin', '/login'],
};
