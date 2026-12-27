-- Supabase Row Level Security policies for OnlineMath.
-- Apply after `prisma db push` on a Supabase database:  pnpm --filter @mathuz/web db:rls
-- The Next.js server talks to Postgres through Prisma with the service role (bypasses RLS) and
-- enforces the same rules in application code (src/lib/auth/access.ts). These policies protect
-- the data when it is accessed directly with the anon/authenticated keys (e.g. Supabase client, realtime).

create or replace function public.app_user_id() returns text
language sql stable security definer set search_path = public as $$
  select id from public.users where auth_id = auth.uid()::text
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles p where p.user_id = public.app_user_id() and p.role = 'admin')
$$;

-- user ids of students in groups the current user teaches + own children
create or replace function public.visible_student_ids() returns setof text
language sql stable security definer set search_path = public as $$
  select gm.user_id from public.group_members gm
    join public.groups g on g.id = gm.group_id
   where g.owner_id = public.app_user_id()
      or exists (select 1 from public.group_members t where t.group_id = g.id and t.user_id = public.app_user_id() and t.role = 'teacher')
  union
  select child_id from public.parent_children where parent_id = public.app_user_id()
$$;

do $$
declare t text;
begin
  foreach t in array array[
    'users','profiles','parent_children','organizations','organization_members','groups','group_members',
    'tracks','units','topics','skills','lessons','questions','attempts','skill_mastery','diagnostic_sessions',
    'study_plans','assignments','assignment_submissions','mock_tests','mock_test_results','whiteboards',
    'ai_conversations','ai_messages','ai_usage','subscriptions','payments','live_rooms','audio_clips',
    'sat_goals','lexicon_cards']
  loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

-- Curriculum & content: readable by any authenticated user (only approved/auto-verified questions)
create policy curriculum_read_tracks on public.tracks for select to authenticated using (true);
create policy curriculum_read_units on public.units for select to authenticated using (true);
create policy curriculum_read_topics on public.topics for select to authenticated using (true);
create policy curriculum_read_skills on public.skills for select to authenticated using (true);
create policy curriculum_read_lessons on public.lessons for select to authenticated using (true);
create policy curriculum_read_mock on public.mock_tests for select to authenticated using (true);
create policy questions_read on public.questions for select to authenticated
  using (review_status in ('auto_verified','approved') or public.is_admin());

-- Own rows
create policy users_self on public.users for select to authenticated
  using (id = public.app_user_id() or id in (select public.visible_student_ids()) or public.is_admin());
create policy profiles_self on public.profiles for select to authenticated
  using (user_id = public.app_user_id() or user_id in (select public.visible_student_ids()) or public.is_admin());
create policy profiles_update_self on public.profiles for update to authenticated
  using (user_id = public.app_user_id());

-- Learning data: owner, their teachers/parents, admin
create policy attempts_rw on public.attempts for all to authenticated
  using (user_id = public.app_user_id() or user_id in (select public.visible_student_ids()) or public.is_admin())
  with check (user_id = public.app_user_id());
create policy mastery_r on public.skill_mastery for select to authenticated
  using (user_id = public.app_user_id() or user_id in (select public.visible_student_ids()) or public.is_admin());
create policy plans_r on public.study_plans for select to authenticated
  using (user_id = public.app_user_id() or user_id in (select public.visible_student_ids()));
create policy diag_r on public.diagnostic_sessions for select to authenticated using (user_id = public.app_user_id());
create policy mock_results_r on public.mock_test_results for select to authenticated
  using (user_id = public.app_user_id() or user_id in (select public.visible_student_ids()) or public.is_admin());
create policy boards_rw on public.whiteboards for all to authenticated
  using (user_id = public.app_user_id()) with check (user_id = public.app_user_id());
create policy conv_rw on public.ai_conversations for all to authenticated
  using (user_id = public.app_user_id()) with check (user_id = public.app_user_id());
create policy msgs_r on public.ai_messages for select to authenticated
  using (conversation_id in (select id from public.ai_conversations where user_id = public.app_user_id()));
create policy usage_r on public.ai_usage for select to authenticated using (user_id = public.app_user_id() or public.is_admin());
create policy subs_r on public.subscriptions for select to authenticated using (user_id = public.app_user_id());
create policy parent_links_r on public.parent_children for select to authenticated
  using (parent_id = public.app_user_id() or child_id = public.app_user_id());

-- Groups: teachers see only their own groups; students see groups they belong to
create policy groups_r on public.groups for select to authenticated
  using (owner_id = public.app_user_id()
      or id in (select group_id from public.group_members where user_id = public.app_user_id())
      or public.is_admin());
create policy groups_w on public.groups for all to authenticated
  using (owner_id = public.app_user_id()) with check (owner_id = public.app_user_id());
create policy group_members_r on public.group_members for select to authenticated
  using (user_id = public.app_user_id()
      or group_id in (select id from public.groups where owner_id = public.app_user_id()));
create policy assignments_r on public.assignments for select to authenticated
  using (group_id in (select id from public.groups where owner_id = public.app_user_id())
      or group_id in (select group_id from public.group_members where user_id = public.app_user_id()));
create policy submissions_r on public.assignment_submissions for select to authenticated
  using (user_id = public.app_user_id()
      or assignment_id in (select a.id from public.assignments a join public.groups g on g.id = a.group_id
                            where g.owner_id = public.app_user_id()));
create policy live_rooms_r on public.live_rooms for select to authenticated
  using (host_id = public.app_user_id()
      or group_id in (select group_id from public.group_members where user_id = public.app_user_id()));
create policy orgs_r on public.organizations for select to authenticated
  using (id in (select org_id from public.organization_members where user_id = public.app_user_id()));
create policy org_members_r on public.organization_members for select to authenticated
  using (user_id = public.app_user_id());
-- audio_clips: server only (no policy => no access with anon/authenticated keys)
-- payments: server only as well
