import { supabase } from './supabase';

/**
 * Verifica e atualiza o status das assinaturas expiradas
 * Esta função deve ser executada periodicamente (ex: diariamente via cron job)
 */
export async function checkExpiredSubscriptions() {
  try {
    const now = new Date().toISOString();

    // 1. Cancelar trials expirados
    const { error: trialError } = await supabase
      .from('subscriptions')
      .update({
        status: 'expired',
        updated_at: now,
      })
      .eq('status', 'trial')
      .lt('trial_end_date', now);

    if (trialError) {
      console.error('Erro ao cancelar trials expirados:', trialError);
    }

    // 2. Cancelar assinaturas ativas com pagamento falho
    const { error: failedError } = await supabase
      .from('subscriptions')
      .update({
        status: 'cancelled',
        auto_renew: false,
        updated_at: now,
      })
      .eq('status', 'active')
      .eq('payment_status', 'failed')
      .lt('subscription_end_date', now);

    if (failedError) {
      console.error('Erro ao cancelar assinaturas com pagamento falho:', failedError);
    }

    // 3. Expirar assinaturas ativas sem renovação automática
    const { error: expiredError } = await supabase
      .from('subscriptions')
      .update({
        status: 'expired',
        updated_at: now,
      })
      .eq('status', 'active')
      .eq('auto_renew', false)
      .lt('subscription_end_date', now);

    if (expiredError) {
      console.error('Erro ao expirar assinaturas:', expiredError);
    }

    console.log('Verificação de assinaturas concluída com sucesso');
  } catch (error) {
    console.error('Erro ao verificar assinaturas:', error);
  }
}

/**
 * Simula um pagamento mensal (para desenvolvimento)
 * Em produção, isso seria integrado com um gateway de pagamento real
 */
export async function processMonthlyPayment(subscriptionId: string, approved: boolean) {
  try {
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('id', subscriptionId)
      .single();

    if (!subscription) {
      throw new Error('Assinatura não encontrada');
    }

    const now = new Date();
    const nextMonth = new Date(now);
    nextMonth.setMonth(nextMonth.getMonth() + 1);

    if (approved) {
      // Pagamento aprovado - renovar assinatura
      await supabase
        .from('subscriptions')
        .update({
          status: 'active',
          payment_status: 'approved',
          subscription_start_date: now.toISOString(),
          subscription_end_date: nextMonth.toISOString(),
          updated_at: now.toISOString(),
        })
        .eq('id', subscriptionId);

      // Registrar pagamento
      await supabase.from('payment_history').insert({
        subscription_id: subscriptionId,
        amount: 29.90,
        currency: 'BRL',
        payment_date: now.toISOString(),
        status: 'approved',
        transaction_id: `TXN-${Date.now()}`,
      });
    } else {
      // Pagamento falhou - cancelar assinatura
      await supabase
        .from('subscriptions')
        .update({
          status: 'cancelled',
          payment_status: 'failed',
          auto_renew: false,
          updated_at: now.toISOString(),
        })
        .eq('id', subscriptionId);

      // Registrar pagamento falho
      await supabase.from('payment_history').insert({
        subscription_id: subscriptionId,
        amount: 29.90,
        currency: 'BRL',
        payment_date: now.toISOString(),
        status: 'failed',
        transaction_id: `TXN-${Date.now()}`,
      });
    }

    console.log(`Pagamento processado: ${approved ? 'Aprovado' : 'Falhou'}`);
  } catch (error) {
    console.error('Erro ao processar pagamento:', error);
  }
}
