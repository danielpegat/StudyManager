import { createClient } from '@supabase/supabase-js';

try {
  const supabase = createClient('https://your-project.supabase.co', 'your-anon-key');
  console.log('Supabase client created successfully');
} catch (e) {
  console.error('Supabase client creation failed', e);
}
