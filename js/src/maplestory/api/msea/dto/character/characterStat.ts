import * as base from '../../../common/dto/character/characterStat';
import {
  CharacterFinalStatBody,
  CharacterMentorshipStatBody,
  CharacterStatBody,
} from '../../response/character/characterStatBody';

/**
 * Character comprehensive stats information
 */
export class CharacterStatDto extends base.CharacterStatDto {
  /**
   * Reference date for query (SGT, daily data with hours and minutes set to 0)
   */
  public override date: Date | null;

  /**
   * Character job
   */
  public override characterClass: string;

  /**
   * Current stat information
   */
  public override finalStat: CharacterFinalStatDto[];

  /**
   * Remaining AP
   */
  public override remainAP: number;

  /**
   * Mentorship system stat information
   */
  public mentorshipStat: CharacterMentorshipStatDto[];

  constructor(obj: CharacterStatBody) {
    super();

    const { date, character_class, final_stat, remain_ap, mentorship_stat } =
      obj;

    this.date = date ? new Date(date) : null;
    this.characterClass = character_class!;
    this.finalStat = final_stat.map((stat) => new CharacterFinalStatDto(stat));
    this.remainAP = remain_ap!;
    this.mentorshipStat = (mentorship_stat ?? []).map(
      (stat) => new CharacterMentorshipStatDto(stat),
    );
  }
}

/**
 * Current stat information
 */
export class CharacterFinalStatDto extends base.CharacterFinalStatDto {
  /**
   * Stat name
   */
  public override statName: string;

  /**
   * Stat value
   */
  public override statValue: string | null;

  constructor(obj: CharacterFinalStatBody) {
    super();

    const { stat_name, stat_value } = obj;

    this.statName = stat_name;
    this.statValue = stat_value;
  }
}

/**
 * Mentorship system stat information
 */
export class CharacterMentorshipStatDto {
  /**
   * Stat name
   */
  public statName: string;

  /**
   * Stat value
   */
  public statValue: string;

  constructor(obj: CharacterMentorshipStatBody) {
    const { stat_name, stat_value } = obj;

    this.statName = stat_name;
    this.statValue = stat_value;
  }
}
