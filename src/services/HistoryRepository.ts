import { supabase } from './supabase';

export interface HistoryRecord {
  id: string;
  created_at: string;
  user_id: string;
  pa_o2: number;
  fi_o2: number;
  ratio: number;
  is_peep_high: boolean;
  severity: string;
  interpretation_color: string;
  patient_name?: string; 
  comment?: string;
}

export const HistoryRepository = {
  saveCalculation: async (
    paO2: number,
    fiO2: number,
    ratio: number,
    isPeepHigh: boolean,
    severity: string,
    color: string,
    patientName: string, 
    comment: string      
  ) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Пользователь не авторизован");

    const { error } = await supabase
      .from('history_calculations')
      .insert({
        user_id: user.id,
        pa_o2: paO2,
        fi_o2: fiO2,
        ratio: ratio,
        is_peep_high: isPeepHigh,
        severity: severity,
        interpretation_color: color,
        patient_name: patientName, 
        comment: comment           
      });

    if (error) throw error;
  },

  getHistory: async (): Promise<HistoryRecord[]> => {
    const { data, error } = await supabase
      .from('history_calculations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  deleteCalculation: async (id: string) => {
    const { error } = await supabase
      .from('history_calculations')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  updateCalculation: async (id: string, patientName: string, comment: string) => {
    const { error } = await supabase
      .from('history_calculations')
      .update({ 
        patient_name: patientName,
        comment: comment
      })
      .eq('id', id);

    if (error) throw error;
  }
};