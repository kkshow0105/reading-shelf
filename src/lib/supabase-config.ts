export const SHELF_SUPABASE_ORIGIN = 'https://lwoiklicctuwmqzqjxtb.supabase.co'
export const SHELF_SCHEMA = 'reading_shelf'

export function readSupabaseConfig(env: { VITE_SUPABASE_URL?: string; VITE_SUPABASE_PUBLISHABLE_KEY?: string }) {
  const url = env.VITE_SUPABASE_URL?.trim()
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
  if (url !== SHELF_SUPABASE_ORIGIN && url !== `${SHELF_SUPABASE_ORIGIN}/`) {
    throw new Error('私人书架必须连接已核实的 raz-reader Supabase 项目。')
  }
  if (!key || !/^sb_publishable_[A-Za-z0-9_-]+$/.test(key) || /YOUR_|PLACEHOLDER/i.test(key)) {
    throw new Error('请配置 raz-reader 的 Publishable Key。')
  }
  return { url: SHELF_SUPABASE_ORIGIN, key }
}
