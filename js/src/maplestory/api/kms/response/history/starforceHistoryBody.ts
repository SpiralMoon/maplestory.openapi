export type StarforceEventBody = {
  success_rate: string | null;
  destroy_decrease_rate: string | null;
  cost_discount_rate: string | null;
  plus_value: string | null;
  starforce_event_range: string | null;
  recovery_cost_discount_rate: string | null;
};

export type StarforceHistoryBody = {
  id: string;
  item_upgrade_result: string;
  before_starforce_count: number;
  after_starforce_count: number;
  starcatch_result: string | null;
  superior_item_flag: string;
  destroy_defence: string;
  chance_time: string;
  event_field_flag: string;
  upgrade_item: string;
  protect_shield: string;
  bonus_stat_upgrade: string;
  character_name: string;
  world_name: string;
  target_item: string;
  date_create: string;
  starforce_event_list: StarforceEventBody[] | null;
};

export type StarforceHistoryResponseBody = {
  count: number;
  starforce_history: StarforceHistoryBody[];
  next_cursor: string | null;
};
