-- This script will be used to seed default categories for new users
-- Run this after user signs up to create default categories

-- Function to create default categories for a user
CREATE OR REPLACE FUNCTION public.create_default_categories(p_user_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Insert default expense categories
  INSERT INTO public.categories (user_id, name, type, color, icon) VALUES
    (p_user_id, 'Food & Dining', 'expense', '#EF4444', '🍔'),
    (p_user_id, 'Transportation', 'expense', '#F59E0B', '🚗'),
    (p_user_id, 'Shopping', 'expense', '#8B5CF6', '🛍️'),
    (p_user_id, 'Entertainment', 'expense', '#EC4899', '🎬'),
    (p_user_id, 'Bills & Utilities', 'expense', '#3B82F6', '💡'),
    (p_user_id, 'Healthcare', 'expense', '#10B981', '⚕️'),
    (p_user_id, 'Education', 'expense', '#6366F1', '📚'),
    (p_user_id, 'Travel', 'expense', '#14B8A6', '✈️'),
    (p_user_id, 'Other', 'expense', '#6B7280', '📦');

  -- Insert default income categories
  INSERT INTO public.categories (user_id, name, type, color, icon) VALUES
    (p_user_id, 'Salary', 'income', '#10B981', '💰'),
    (p_user_id, 'Freelance', 'income', '#3B82F6', '💼'),
    (p_user_id, 'Investments', 'income', '#8B5CF6', '📈'),
    (p_user_id, 'Other Income', 'income', '#6B7280', '💵');
END;
$$;
