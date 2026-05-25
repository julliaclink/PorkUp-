-- PorkUp Seed Script
-- Creates 30 days of realistic transactions for the test user
-- Replace 'YOUR_USER_ID' with the actual user UUID from auth.users

-- First, set the test user ID
do $$
declare
  test_user_id uuid;
  today date := current_date;
begin
  -- Get the first user (test user)
  select id into test_user_id from public.users limit 1;

  if test_user_id is null then
    raise notice 'No user found. Please create a user first via the app auth flow.';
    return;
  end if;

  raise notice 'Seeding data for user: %', test_user_id;

  -- Update user profile
  update public.users set
    name = 'Ana Lima',
    monthly_income = 5500.00,
    financial_challenge = 'Quero economizar R$ 10.000 em 12 meses'
  where id = test_user_id;

  -- Set gamification data
  insert into public.user_gamification (user_id, xp_total, level, current_streak, longest_streak, last_checkin_date)
  values (test_user_id, 1250, 'Aprendiz', 8, 14, current_date)
  on conflict (user_id) do update set
    xp_total = 1250,
    level = 'Aprendiz',
    current_streak = 8,
    longest_streak = 14,
    last_checkin_date = current_date;

  -- Clear old test transactions
  delete from public.transactions where user_id = test_user_id;

  -- Insert 30 days of transactions
  -- Day 1 (30 days ago)
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 5500.00, 'income', 'Salário maio', 'Receita', today - 30),
    (test_user_id, 45.90, 'expense', 'iFood - Pizza', 'Alimentação', today - 30),
    (test_user_id, 12.50, 'expense', 'Uber para o trabalho', 'Transporte', today - 30);

  -- Day 2
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 89.90, 'expense', 'Supermercado Pão de Açúcar', 'Alimentação', today - 29),
    (test_user_id, 9.90, 'expense', 'Spotify Premium', 'Lazer', today - 29);

  -- Day 3
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 35.00, 'expense', 'Farmácia Drogasil', 'Saúde', today - 28),
    (test_user_id, 18.90, 'expense', 'Rappi - Açaí', 'Alimentação', today - 28);

  -- Day 4
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 150.00, 'expense', 'Conta de luz', 'Moradia', today - 27),
    (test_user_id, 22.00, 'expense', '99 - Uber para academia', 'Transporte', today - 27),
    (test_user_id, 120.00, 'expense', 'Mensalidade academia', 'Saúde', today - 27);

  -- Day 5
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 67.80, 'expense', 'Supermercado Carrefour', 'Alimentação', today - 26),
    (test_user_id, 55.00, 'expense', 'Netflix anual parcela', 'Lazer', today - 26);

  -- Day 6
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 38.50, 'expense', 'iFood - Sushi', 'Alimentação', today - 25),
    (test_user_id, 200.00, 'income', 'Freela design logo', 'Receita', today - 25);

  -- Day 7
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 1200.00, 'expense', 'Aluguel', 'Moradia', today - 24),
    (test_user_id, 15.00, 'expense', 'Uber pra cinema', 'Transporte', today - 24),
    (test_user_id, 48.00, 'expense', 'Cinema com amigos', 'Lazer', today - 24);

  -- Day 8
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 92.50, 'expense', 'Supermercado Dia', 'Alimentação', today - 23),
    (test_user_id, 45.00, 'expense', 'Curso Udemy - React', 'Educação', today - 23);

  -- Day 9
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 29.90, 'expense', 'Farmácia - vitaminas', 'Saúde', today - 22),
    (test_user_id, 18.00, 'expense', 'Uber - médico', 'Transporte', today - 22);

  -- Day 10
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 55.00, 'expense', 'iFood - Hamburguer', 'Alimentação', today - 21),
    (test_user_id, 110.00, 'expense', 'Plano de telefone', 'Moradia', today - 21);

  -- Day 11
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 78.90, 'expense', 'Supermercado Extra', 'Alimentação', today - 20),
    (test_user_id, 350.00, 'income', 'Freela - site landing page', 'Receita', today - 20);

  -- Day 12
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 42.50, 'expense', 'Rappi - Pizza', 'Alimentação', today - 19),
    (test_user_id, 25.00, 'expense', 'Estacionamento shopping', 'Transporte', today - 19),
    (test_user_id, 189.90, 'expense', 'Roupa - Zara', 'Outros', today - 19);

  -- Day 13
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 85.00, 'expense', 'Consulta médica', 'Saúde', today - 18),
    (test_user_id, 12.00, 'expense', 'Uber - trabalho', 'Transporte', today - 18);

  -- Day 14
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 65.00, 'expense', 'Supermercado Pão de Açúcar', 'Alimentação', today - 17),
    (test_user_id, 89.90, 'expense', 'IPTU parcela', 'Moradia', today - 17);

  -- Day 15
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 32.00, 'expense', 'iFood - Lanches', 'Alimentação', today - 16),
    (test_user_id, 200.00, 'expense', 'Livros técnicos Amazon', 'Educação', today - 16);

  -- Day 16
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 500.00, 'income', 'Venda de itens usados', 'Receita', today - 15),
    (test_user_id, 45.00, 'expense', 'Jantar fora', 'Alimentação', today - 15),
    (test_user_id, 20.00, 'expense', '99 - aeroporto', 'Transporte', today - 15);

  -- Day 17
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 72.50, 'expense', 'Supermercado + feira', 'Alimentação', today - 14),
    (test_user_id, 59.90, 'expense', 'Farmácia - remédios', 'Saúde', today - 14);

  -- Day 18
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 140.00, 'expense', 'Conta de água e condomínio', 'Moradia', today - 13),
    (test_user_id, 18.50, 'expense', 'Uber - trabalho', 'Transporte', today - 13);

  -- Day 19
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 38.90, 'expense', 'Rappi - Açaí e lanches', 'Alimentação', today - 12),
    (test_user_id, 79.90, 'expense', 'Tênis corrida', 'Saúde', today - 12);

  -- Day 20
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 250.00, 'income', 'Reembolso empresa', 'Receita', today - 11),
    (test_user_id, 85.00, 'expense', 'Supermercado semanal', 'Alimentação', today - 11),
    (test_user_id, 25.90, 'expense', 'iFood - Açaí', 'Alimentação', today - 11);

  -- Day 21
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 15.00, 'expense', 'Uber - academia', 'Transporte', today - 10),
    (test_user_id, 45.00, 'expense', 'Happy Hour', 'Lazer', today - 10);

  -- Day 22
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 93.00, 'expense', 'Supermercado Carrefour', 'Alimentação', today - 9),
    (test_user_id, 29.90, 'expense', 'Disney+ mensal', 'Lazer', today - 9);

  -- Day 23
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 28.00, 'expense', 'iFood - Sushi', 'Alimentação', today - 8),
    (test_user_id, 12.50, 'expense', 'Uber', 'Transporte', today - 8);

  -- Day 24
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 400.00, 'income', 'Freela extra - consultoria', 'Receita', today - 7),
    (test_user_id, 68.00, 'expense', 'Supermercado + hortifruti', 'Alimentação', today - 7);

  -- Day 25
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 110.00, 'expense', 'Internet fibra mensal', 'Moradia', today - 6),
    (test_user_id, 35.00, 'expense', 'Farmácia', 'Saúde', today - 6);

  -- Day 26
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 55.00, 'expense', 'Jantar restaurante', 'Alimentação', today - 5),
    (test_user_id, 22.00, 'expense', 'Uber - saída noturna', 'Transporte', today - 5),
    (test_user_id, 80.00, 'expense', 'Show de stand-up', 'Lazer', today - 5);

  -- Day 27
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 75.00, 'expense', 'Supermercado semanal', 'Alimentação', today - 4),
    (test_user_id, 15.00, 'expense', 'Livro - Psicologia financeira', 'Educação', today - 4);

  -- Day 28
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 42.00, 'expense', 'Rappi - Burger', 'Alimentação', today - 3),
    (test_user_id, 19.90, 'expense', 'Uber Moto - trabalho', 'Transporte', today - 3);

  -- Day 29
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 95.00, 'expense', 'Supermercado + padaria', 'Alimentação', today - 2),
    (test_user_id, 350.00, 'income', 'Bônus trimestral', 'Receita', today - 2);

  -- Day 30 (yesterday)
  insert into public.transactions (user_id, amount, type, description, category, date) values
    (test_user_id, 28.50, 'expense', 'iFood - Açaí', 'Alimentação', today - 1),
    (test_user_id, 15.00, 'expense', 'Uber - trabalho', 'Transporte', today - 1);

  -- Seed Goals
  delete from public.goals where user_id = test_user_id;

  insert into public.goals (user_id, title, target_value, current_value, deadline, status) values
    (test_user_id, 'Reserva de emergência', 15000.00, 4200.00, (today + interval '6 months')::date, 'active'),
    (test_user_id, 'Viagem para Europa', 8000.00, 1500.00, (today + interval '12 months')::date, 'active'),
    (test_user_id, 'Notebook novo', 3500.00, 3500.00, (today - interval '5 days')::date, 'completed'),
    (test_user_id, 'Curso de inglês', 2400.00, 800.00, (today + interval '4 months')::date, 'active');

  -- Seed active challenge
  delete from public.user_challenges where user_id = test_user_id;

  insert into public.user_challenges (user_id, challenge_id, progress, status, joined_at)
  select test_user_id, id, 3, 'active', now() - interval '3 days'
  from public.challenges
  where title = '5 dias sem delivery'
  limit 1;

  -- Seed XP events
  delete from public.xp_events where user_id = test_user_id;

  insert into public.xp_events (user_id, event_type, xp_amount, created_at) values
    (test_user_id, 'onboarding_complete', 50, now() - interval '30 days'),
    (test_user_id, 'daily_checkin', 10, now() - interval '29 days'),
    (test_user_id, 'launch_transaction', 15, now() - interval '29 days'),
    (test_user_id, 'daily_checkin', 10, now() - interval '28 days'),
    (test_user_id, 'launch_transaction', 15, now() - interval '28 days'),
    (test_user_id, 'streak_7_days', 75, now() - interval '23 days'),
    (test_user_id, 'goal_completed', 100, now() - interval '5 days'),
    (test_user_id, 'daily_checkin', 10, now() - interval '1 day'),
    (test_user_id, 'launch_transaction', 15, now() - interval '1 day'),
    (test_user_id, 'daily_checkin', 10, now()),
    (test_user_id, 'launch_transaction', 15, now());

  raise notice 'Seed completed successfully for user: %', test_user_id;
end $$;
