export type SoulPotentialHistoryResponseBody = {
  count: number;
  soul_potential_history: SoulPotentialHistoryBody[];
  next_cursor: string | null;
};

export type SoulPotentialHistoryBody = {
  id: string;
  character_name: string;
  date_create: string;
  item_upgrade_result: string;
  miracle_time_flag: string;
  soul_potential_amplified_grade: number;
  target_item: string;
  soul_potential_grade: string;
  upgrade_guarantee: boolean;
  upgrade_guarantee_count: number;
  before_soul_potential_option: SoulPotentialResultOptionBody[];
  after_soul_potential_option: SoulPotentialResultOptionBody[];
};

export type SoulPotentialResultOptionBody = {
  value: string;
  grade: string;
};
