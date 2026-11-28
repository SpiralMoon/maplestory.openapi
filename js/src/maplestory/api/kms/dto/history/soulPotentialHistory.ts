import {
  SoulPotentialHistoryBody,
  SoulPotentialHistoryResponseBody,
  SoulPotentialResultOptionBody,
} from '../../response/history/soulPotentialHistoryBody';

/**
 * 소울 잠재능력 재설정 히스토리
 */
export class SoulPotentialHistoryDto {
  /**
   * 소울 잠재능력 재설정 히스토리 식별자
   */
  id: string;

  /**
   * 캐릭터 명
   */
  characterName: string;

  /**
   * 사용 일시 (KST)
   */
  dateCreate: Date;

  /**
   * 사용 결과
   */
  itemUpgradeResult: string;

  /**
   * 미라클 타임 적용 여부
   */
  miracleTimeFlag: string;

  /**
   * 소울 증폭 단계
   */
  soulPotentialAmplifiedGrade: number;

  /**
   * 소울 잠재능력 재설정 장비 명
   */
  targetItem: string;

  /**
   * 소울 잠재능력 등급
   */
  soulPotentialGrade: string;

  /**
   * 천장에 도달하여 확정 등급 상승한 여부
   */
  upgradeGuarantee: boolean;

  /**
   * 현재까지 쌓은 스택
   */
  upgradeGuaranteeCount: number;

  /**
   * 사용 전 소울 잠재능력 옵션
   */
  beforeSoulPotentialOption: SoulPotentialResultOptionDto[];

  /**
   * 사용 후 소울 잠재능력 옵션
   */
  afterSoulPotentialOption: SoulPotentialResultOptionDto[];

  constructor(obj: SoulPotentialHistoryBody) {
    const {
      id,
      character_name,
      date_create,
      item_upgrade_result,
      miracle_time_flag,
      soul_potential_amplified_grade,
      target_item,
      soul_potential_grade,
      upgrade_guarantee,
      upgrade_guarantee_count,
      before_soul_potential_option,
      after_soul_potential_option,
    } = obj;

    this.id = id;
    this.characterName = character_name;
    this.dateCreate = new Date(date_create);
    this.itemUpgradeResult = item_upgrade_result;
    this.miracleTimeFlag = miracle_time_flag;
    this.soulPotentialAmplifiedGrade = soul_potential_amplified_grade;
    this.targetItem = target_item;
    this.soulPotentialGrade = soul_potential_grade;
    this.upgradeGuarantee = upgrade_guarantee;
    this.upgradeGuaranteeCount = upgrade_guarantee_count;
    this.beforeSoulPotentialOption = before_soul_potential_option.map(
      (origin) => new SoulPotentialResultOptionDto(origin),
    );
    this.afterSoulPotentialOption = after_soul_potential_option.map(
      (origin) => new SoulPotentialResultOptionDto(origin),
    );
  }
}

export class SoulPotentialResultOptionDto {
  /**
   * 옵션 명
   */
  value: string;

  /**
   * 옵션 등급
   */
  grade: string;

  constructor(obj: SoulPotentialResultOptionBody) {
    const { value, grade } = obj;

    this.value = value;
    this.grade = grade;
  }
}

export class SoulPotentialHistoryResponseDto {
  /**
   * 결과 건 수
   */
  count: number;

  /**
   * 소울 잠재능력 재설정 히스토리
   */
  soulPotentialHistory: SoulPotentialHistoryDto[];

  /**
   * 페이징 처리를 위한 cursor
   */
  nextCursor: string | null;

  constructor(obj: SoulPotentialHistoryResponseBody) {
    const { count, soul_potential_history, next_cursor } = obj;

    this.count = count;
    this.soulPotentialHistory = soul_potential_history.map(
      (origin) => new SoulPotentialHistoryDto(origin),
    );
    this.nextCursor = next_cursor;
  }
}
