export type CharacterStatBody = {
  date: string | null;
  character_class: string | null;
  final_stat: CharacterFinalStatBody[];
  remain_ap: number | null;
  mentorship_stat: CharacterMentorshipStatBody[];
};

export type CharacterFinalStatBody = {
  stat_name: string;
  stat_value: string | null;
};

export type CharacterMentorshipStatBody = {
  stat_name: string;
  stat_value: string;
};
