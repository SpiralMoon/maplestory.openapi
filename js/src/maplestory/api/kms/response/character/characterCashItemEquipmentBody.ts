export type CharacterCashItemEquipmentBody = {
  date: string | null;
  character_gender: string | null;
  character_class: string | null;
  character_look_mode: string | null;
  world_share_master_label_activate_flag: string | null;
  preset_no: number | null;
  cash_item_equipment_base: CharacterCashItemEquipmentPresetBody[];
  cash_item_equipment_preset_1: CharacterCashItemEquipmentPresetBody[];
  cash_item_equipment_preset_2: CharacterCashItemEquipmentPresetBody[];
  cash_item_equipment_preset_3: CharacterCashItemEquipmentPresetBody[];
  additional_cash_item_equipment_base: CharacterCashItemEquipmentPresetBody[];
  additional_cash_item_equipment_preset_1: CharacterCashItemEquipmentPresetBody[];
  additional_cash_item_equipment_preset_2: CharacterCashItemEquipmentPresetBody[];
  additional_cash_item_equipment_preset_3: CharacterCashItemEquipmentPresetBody[];
  world_share_master_label_base: CharacterCashItemEquipmentWorldShareMasterLabelBody[];
};

export type CharacterCashItemEquipmentPresetBody = {
  cash_item_equipment_part: string;
  cash_item_equipment_slot: string;
  cash_item_name: string;
  cash_item_icon: string;
  cash_item_description: string | null;
  cash_item_option: CharacterCashItemEquipmentOptionBody[];
  date_expire: string | null;
  date_option_expire: string | null;
  cash_item_label: string | null;
  coloring_prism_flag: string | null;
  cash_item_coloring_prism: CharacterCashItemEquipmentColoringPrismBody | null;
  effect_prism_flag: string | null;
  cash_item_effect_prism: CharacterCashItemEquipmentEffectPrismBody | null;
  item_gender: string | null;
  skills: string[];
  freestyle_flag: string | null;
  emotion_name: string | null;
  custom_origin: CharacterCashItemEquipmentCustomOriginBody[];
};

export type CharacterCashItemEquipmentWorldShareMasterLabelBody = {
  cash_item_equipment_part: string;
  cash_item_equipment_slot: string;
  cash_item_name: string;
  cash_item_icon: string;
  cash_item_description: string | null;
  cash_item_option: CharacterCashItemEquipmentOptionBody[];
  date_expire: string | null;
  date_option_expire: string | null;
  cash_item_label: string | null;
  coloring_prism_flag: string | null;
  cash_item_coloring_prism: CharacterCashItemEquipmentColoringPrismBody | null;
  effect_prism_flag: string | null;
  cash_item_effect_prism: CharacterCashItemEquipmentEffectPrismBody | null;
  item_gender: string | null;
  skills: string[];
  freestyle_flag: string | null;
};

export type CharacterCashItemEquipmentOptionBody = {
  option_type: string;
  option_value: string;
};

export type CharacterCashItemEquipmentColoringPrismBody = {
  color_range: string;
  hue: number;
  saturation: number;
  value: number;
  black_inclusive_flag: string | null;
};

export type CharacterCashItemEquipmentEffectPrismBody = {
  color_range: string;
  hue: number;
  saturation: number;
  value: number;
  black_inclusive_flag: string | null;
};

export type CharacterCashItemEquipmentCustomOriginBody = {
  custom_origin_no: number;
  x: string;
  y: string;
};
