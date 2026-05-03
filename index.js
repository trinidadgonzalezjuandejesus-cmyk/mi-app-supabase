import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hagmkuwrhmdpwhtglwqs.supabase.co'
const supabaseKey = 'sb_publishable_77nOphzuWqXSuW1AVD6nug_n1-1gsv_'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()