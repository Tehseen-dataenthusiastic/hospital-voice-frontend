// src/services/apiAppointments.js
import { supabase } from '../supabaseClient';

// Get all departments
export async function fetchDepartments() {
  return supabase.from('departments').select('*').order('name');
}

// Get doctors for one department
export async function fetchDoctorsByDepartment(departmentId) {
  return supabase
    .from('doctors')
    .select('*')
    .eq('department_id', departmentId)
    .order('name');
}
