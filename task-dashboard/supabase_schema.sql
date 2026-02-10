-- Create tasks table
create table if not exists tasks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  status text not null default 'Todo',
  priority text not null default 'Medium',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Establish Row Level Security (RLS)
alter table tasks enable row level security;

-- Policy: Allow all operations for now (for demo purposes)
create policy "Allow all access" on tasks for all using (true);
