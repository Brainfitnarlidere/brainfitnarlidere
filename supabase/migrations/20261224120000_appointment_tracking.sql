-- Randevu takibi: appointment_at doldurulunca OpenAI Ads'e appointment_scheduled gider.
-- oppref/obref yalnızca çerezleri reddetmeyen ziyaretçilerde dolar; ikisi de boşsa olay gönderilmez.
alter table public.leads
  add column appointment_at timestamptz,
  add column oppref text,
  add column obref text;

comment on column public.leads.appointment_at is 'Randevu tarihi. İlk kez doldurulunca OpenAI Ads''e randevu olayı gider.';
comment on column public.leads.oppref is 'OpenAI reklam tıklama kodu (otomatik dolar)';
comment on column public.leads.obref is 'OpenAI tarayıcı kodu (otomatik dolar)';

create function public.notify_openai_appointment() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  -- Yalnızca kayıt numarası gönderilir, kişi bilgisi gönderilmez
  perform net.http_post(
    url := 'https://nthegxecvlonzzlleltn.supabase.co/functions/v1/openai-lead',
    body := jsonb_build_object('event', 'appointment_scheduled', 'lead_id', new.id),
    timeout_milliseconds := 5000
  );
  return new;
exception when others then
  raise warning 'OpenAI randevu bildirimi gönderilemedi: %', sqlerrm;
  return new; -- bildirim hatası randevu kaydını engellemesin
end $$;

revoke execute on function public.notify_openai_appointment() from public, anon, authenticated;

create trigger openai_appointment_trigger
  after update of appointment_at on public.leads
  for each row
  when (old.appointment_at is null and new.appointment_at is not null
        and (new.oppref is not null or new.obref is not null))
  execute function public.notify_openai_appointment();
