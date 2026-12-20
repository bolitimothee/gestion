-- Apply each statement separately in Supabase SQL Editor.
-- CONCURRENTLY avoids blocking writes while the indexes are being built.
-- These indexes support the user-scoped list queries and sort orders used by the app.
-- Apply after the additive migration has created orders, clients, and stock_moves.

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_user_order_date
  ON public.orders (user_id, order_date DESC);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_clients_user_created_at
  ON public.clients (user_id, created_at DESC);

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_stock_moves_user_created_at
  ON public.stock_moves (user_id, created_at DESC);
