import * as base from '../../../common/dto/character/characterCashItemEquipment';
import {
  CharacterCashItemEquipmentBody,
  CharacterCashItemEquipmentColoringPrismBody,
  CharacterCashItemEquipmentCustomOriginBody,
  CharacterCashItemEquipmentEffectPrismBody,
  CharacterCashItemEquipmentOptionBody,
  CharacterCashItemEquipmentPresetBody,
  CharacterCashItemEquipmentWorldShareMasterLabelBody,
} from '../../response/character/characterCashItemEquipmentBody';

/**
 * 캐릭터 캐시 장비 아이템 정보
 */
export class CharacterCashItemEquipmentDto extends base.CharacterCashItemEquipmentDto {
  /**
   * 조회 기준일 (KST, 일 단위 데이터로 시, 분은 일괄 0으로 표기)
   */
  public override date: Date | null;

  /**
   * 캐릭터 성별
   */
  public override characterGender: string;

  /**
   * 캐릭터 직업
   */
  public override characterClass: string;

  /**
   * 캐릭터 외형 모드(0:일반 모드, 1:제로인 경우 베타, 엔젤릭버스터인 경우 드레스 업 모드)
   */
  public override characterLookMode: string | null;

  /**
   * 월드 공유 마스터라벨 슬롯 활성화 여부 (0:비활성, 1:활성)
   */
  public worldShareMasterLabelActivateFlag: string | null;

  /**
   * 적용 중인 캐시 장비 프리셋 번호
   */
  public override presetNo: number | null;

  /**
   * 장착 중인 캐시 장비
   */
  public override cashItemEquipmentBase: CharacterCashItemEquipmentPresetDto[];

  /**
   * 1번 코디 프리셋
   */
  public override cashItemEquipmentPreset1: CharacterCashItemEquipmentPresetDto[];

  /**
   * 2번 코디 프리셋
   */
  public override cashItemEquipmentPreset2: CharacterCashItemEquipmentPresetDto[];

  /**
   * 3번 코디 프리셋
   */
  public override cashItemEquipmentPreset3: CharacterCashItemEquipmentPresetDto[];

  /**
   * 제로인 경우 베타, 엔젤릭버스터인 경우 드레스 업 모드에서 장착 중인 캐시 장비
   */
  public override additionalCashItemEquipmentBase: CharacterCashItemEquipmentPresetDto[];

  /**
   * 제로인 경우 베타, 엔젤릭버스터인 경우 드레스 업 모드의 1번 코디 프리셋
   */
  public override additionalCashItemEquipmentPreset1: CharacterCashItemEquipmentPresetDto[];

  /**
   * 제로인 경우 베타, 엔젤릭버스터인 경우 드레스 업 모드의 2번 코디 프리셋
   */
  public override additionalCashItemEquipmentPreset2: CharacterCashItemEquipmentPresetDto[];

  /**
   * 제로인 경우 베타, 엔젤릭버스터인 경우 드레스 업 모드의 3번 코디 프리셋
   */
  public override additionalCashItemEquipmentPreset3: CharacterCashItemEquipmentPresetDto[];

  /**
   * 월드 공유 마스터라벨 장착 장비
   */
  public worldShareMasterLabelBase: CharacterCashItemEquipmentWorldShareMasterLabelDto[];

  constructor(obj: CharacterCashItemEquipmentBody) {
    super();

    const {
      date,
      character_gender,
      character_class,
      character_look_mode,
      world_share_master_label_activate_flag,
      preset_no,
      cash_item_equipment_base,
      cash_item_equipment_preset_1,
      cash_item_equipment_preset_2,
      cash_item_equipment_preset_3,
      additional_cash_item_equipment_base,
      additional_cash_item_equipment_preset_1,
      additional_cash_item_equipment_preset_2,
      additional_cash_item_equipment_preset_3,
      world_share_master_label_base,
    } = obj;

    this.date = date ? new Date(date) : null;
    this.characterGender = character_gender!;
    this.characterClass = character_class!;
    this.characterLookMode = character_look_mode;
    this.worldShareMasterLabelActivateFlag =
      world_share_master_label_activate_flag;
    this.presetNo = preset_no;
    this.cashItemEquipmentBase = cash_item_equipment_base.map(
      (preset) => new CharacterCashItemEquipmentPresetDto(preset),
    );
    this.cashItemEquipmentPreset1 = cash_item_equipment_preset_1.map(
      (preset) => new CharacterCashItemEquipmentPresetDto(preset),
    );
    this.cashItemEquipmentPreset2 = cash_item_equipment_preset_2.map(
      (preset) => new CharacterCashItemEquipmentPresetDto(preset),
    );
    this.cashItemEquipmentPreset3 = cash_item_equipment_preset_3.map(
      (preset) => new CharacterCashItemEquipmentPresetDto(preset),
    );
    this.additionalCashItemEquipmentBase =
      additional_cash_item_equipment_base.map(
        (preset) => new CharacterCashItemEquipmentPresetDto(preset),
      );
    this.additionalCashItemEquipmentPreset1 =
      additional_cash_item_equipment_preset_1.map(
        (preset) => new CharacterCashItemEquipmentPresetDto(preset),
      );
    this.additionalCashItemEquipmentPreset2 =
      additional_cash_item_equipment_preset_2.map(
        (preset) => new CharacterCashItemEquipmentPresetDto(preset),
      );
    this.additionalCashItemEquipmentPreset3 =
      additional_cash_item_equipment_preset_3.map(
        (preset) => new CharacterCashItemEquipmentPresetDto(preset),
      );
    this.worldShareMasterLabelBase = (world_share_master_label_base ?? []).map(
      (item) => new CharacterCashItemEquipmentWorldShareMasterLabelDto(item),
    );
  }
}

/**
 * 캐릭터 캐시 장비 컬러링프리즘
 */
export class CharacterCashItemEquipmentColoringPrismDto extends base.CharacterCashItemEquipmentColoringPrismDto {
  /**
   * 컬러링프리즘 색상 범위
   */
  public override colorRange: string;

  /**
   * 컬러링프리즘 색조
   */
  public override hue: number;

  /**
   * 컬러링프리즘 채도
   */
  public override saturation: number;

  /**
   * 컬러링프리즘 명도
   */
  public override value: number;

  /**
   * 순수한 검은색도 명도 조절에 포함 여부 (0:미포함, 1:포함)
   */
  public blackInclusiveFlag: string | null;

  constructor(obj: CharacterCashItemEquipmentColoringPrismBody) {
    super();

    const { color_range, hue, saturation, value, black_inclusive_flag } = obj;

    this.colorRange = color_range;
    this.hue = hue;
    this.saturation = saturation;
    this.value = value;
    this.blackInclusiveFlag = black_inclusive_flag;
  }
}

/**
 * 캐릭터 캐시 장비(무기) 이펙트 프리즘
 */
export class CharacterCashItemEquipmentEffectPrismDto {
  /**
   * 이펙트 프리즘 색상 범위
   */
  public colorRange: string;

  /**
   * 이펙트 프리즘 색조
   */
  public hue: number;

  /**
   * 이펙트 프리즘 채도
   */
  public saturation: number;

  /**
   * 이펙트 프리즘 명도
   */
  public value: number;

  /**
   * 순수한 검은색도 명도 조절에 포함 여부 (0:미포함, 1:포함)
   */
  public blackInclusiveFlag: string | null;

  constructor(obj: CharacterCashItemEquipmentEffectPrismBody) {
    const { color_range, hue, saturation, value, black_inclusive_flag } = obj;

    this.colorRange = color_range;
    this.hue = hue;
    this.saturation = saturation;
    this.value = value;
    this.blackInclusiveFlag = black_inclusive_flag;
  }
}

/**
 * 캐릭터 캐시 장비 옵션
 */
export class CharacterCashItemEquipmentOptionDto extends base.CharacterCashItemEquipmentOptionDto {
  /**
   * 옵션 타입
   */
  public override optionType: string;

  /**
   * 옵션 값
   */
  public override optionValue: string;

  constructor(obj: CharacterCashItemEquipmentOptionBody) {
    super();

    const { option_type, option_value } = obj;

    this.optionType = option_type;
    this.optionValue = option_value;
  }
}

/**
 * 캐릭터 프리셋 장착 캐시 장비 정보
 */
export class CharacterCashItemEquipmentPresetDto extends base.CharacterCashItemEquipmentPresetDto {
  /**
   * 캐시 장비 부위 명
   */
  public override cashItemEquipmentPart: string;

  /**
   * 캐시 장비 슬롯 위치
   */
  public override cashItemEquipmentSlot: string;

  /**
   * 캐시 장비 명
   */
  public override cashItemName: string;

  /**
   * 캐시 장비 아이콘
   */
  public override cashItemIcon: string;

  /**
   * 캐시 장비 설명
   */
  public override cashItemDescription: string | null;

  /**
   * 캐시 장비 옵션
   */
  public override cashItemOption: CharacterCashItemEquipmentOptionDto[];

  /**
   * 캐시 장비 유효 기간 (KST)
   */
  public override dateExpire: Date | null = null;

  /**
   * 캐시 장비 유효 기간 만료 여부
   */
  public override isExpired: boolean | null = null;

  /**
   * 캐시 장비 옵션 유효 기간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
   */
  public override dateOptionExpire: Date | null = null;

  /**
   * 캐시 장비 옵션 유효 기간 만료 여부
   */
  public override isOptionExpired: boolean | null = null;

  /**
   * 캐시 장비 라벨 정보
   */
  public override cashItemLabel: string | null;

  /**
   * 컬러링 프리즘 적용 여부 (0:미적용, 1:적용)
   */
  public coloringPrismFlag: string | null;

  /**
   * 캐시 장비 컬러링프리즘 정보
   */
  public override cashItemColoringPrism: CharacterCashItemEquipmentColoringPrismDto | null;

  /**
   * 이펙트 프리즘 적용 여부 (0:미적용, 1:적용)
   */
  public effectPrismFlag: string | null;

  /**
   * 캐시 장비(무기) 이펙트 프리즘 정보
   */
  public cashItemEffectPrism: CharacterCashItemEquipmentEffectPrismDto | null;

  /**
   * 아이템 장착 가능 성별
   */
  public override itemGender: string | null;

  /**
   * 스킬명
   */
  public skills: string[];

  /**
   * 프리스타일 쿠폰 적용 여부 (0:미적용, 1:적용)
   */
  public override freestyleFlag: string | null;

  /**
   * 표정 합성 정보
   */
  public emotion_name: string | null;

  /**
   * 커스텀 오리진 정보
   */
  public customOrigin: CharacterCashItemEquipmentCustomOriginDto[];

  constructor(obj: CharacterCashItemEquipmentPresetBody) {
    super();

    const {
      cash_item_equipment_part,
      cash_item_equipment_slot,
      cash_item_name,
      cash_item_icon,
      cash_item_description,
      cash_item_option,
      date_expire,
      date_option_expire,
      cash_item_label,
      coloring_prism_flag,
      cash_item_coloring_prism,
      effect_prism_flag,
      cash_item_effect_prism,
      item_gender,
      skills,
      freestyle_flag,
      emotion_name,
      custom_origin,
    } = obj;

    this.cashItemEquipmentPart = cash_item_equipment_part;
    this.cashItemEquipmentSlot = cash_item_equipment_slot;
    this.cashItemName = cash_item_name;
    this.cashItemIcon = cash_item_icon;
    this.cashItemDescription = cash_item_description;
    this.cashItemOption = cash_item_option.map(
      (option) => new CharacterCashItemEquipmentOptionDto(option),
    );
    this.cashItemLabel = cash_item_label;
    this.coloringPrismFlag = coloring_prism_flag;
    this.cashItemColoringPrism = cash_item_coloring_prism
      ? new CharacterCashItemEquipmentColoringPrismDto(cash_item_coloring_prism)
      : null;
    this.effectPrismFlag = effect_prism_flag;
    this.cashItemEffectPrism = cash_item_effect_prism
      ? new CharacterCashItemEquipmentEffectPrismDto(cash_item_effect_prism)
      : null;
    this.itemGender = item_gender;
    this.skills = skills;
    this.freestyleFlag = freestyle_flag;
    this.emotion_name = emotion_name;
    this.customOrigin = (custom_origin ?? []).map(
      (origin) => new CharacterCashItemEquipmentCustomOriginDto(origin),
    );

    if (date_expire === 'expired') {
      this.isExpired = true;
    } else if (typeof date_expire === 'string') {
      this.dateExpire = date_expire ? new Date(date_expire) : null;
    }

    if (date_option_expire === 'expired') {
      this.isOptionExpired = true;
    } else if (typeof date_option_expire === 'string') {
      this.dateOptionExpire = date_option_expire
        ? new Date(date_option_expire)
        : null;
    }
  }

  /**
   * 프리스타일 쿠폰 적용 여부
   */
  public get isFreestyleFlag() {
    return this.freestyleFlag === '1';
  }
}

/**
 * 월드 공유 마스터라벨 장착 장비
 */
export class CharacterCashItemEquipmentWorldShareMasterLabelDto {
  /**
   * 캐시 장비 부위 명
   */
  public cashItemEquipmentPart: string;

  /**
   * 캐시 장비 슬롯 위치
   */
  public cashItemEquipmentSlot: string;

  /**
   * 캐시 장비 명
   */
  public cashItemName: string;

  /**
   * 캐시 장비 아이콘
   */
  public cashItemIcon: string;

  /**
   * 캐시 장비 설명
   */
  public cashItemDescription: string | null;

  /**
   * 캐시 장비의 옵션
   */
  public cashItemOption: CharacterCashItemEquipmentOptionDto[];

  /**
   * 캐시 장비 유효 기간 (KST)
   */
  public dateExpire: Date | null = null;

  /**
   * 캐시 장비 유효 기간 만료 여부
   */
  public isExpired: boolean | null = null;

  /**
   * 캐시 장비 옵션 유효 기간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
   */
  public dateOptionExpire: Date | null = null;

  /**
   * 캐시 장비 옵션 유효 기간 만료 여부
   */
  public isOptionExpired: boolean | null = null;

  /**
   * 캐시 장비 라벨 정보
   */
  public cashItemLabel: string | null;

  /**
   * 컬러링 프리즘 적용 여부 (0:미적용, 1:적용)
   */
  public coloringPrismFlag: string | null;

  /**
   * 캐시 장비 컬러링 프리즘 정보
   */
  public cashItemColoringPrism: CharacterCashItemEquipmentColoringPrismDto | null;

  /**
   * 이펙트 프리즘 적용 여부 (0:미적용, 1:적용)
   */
  public effectPrismFlag: string | null;

  /**
   * 캐시 장비(무기) 이펙트 프리즘 정보
   */
  public cashItemEffectPrism: CharacterCashItemEquipmentEffectPrismDto | null;

  /**
   * 아이템 장착 가능 성별
   */
  public itemGender: string | null;

  /**
   * 스킬명
   */
  public skills: string[];

  /**
   * 프리스타일 쿠폰 적용 여부 (0:미적용, 1:적용)
   */
  public freestyleFlag: string | null;

  constructor(obj: CharacterCashItemEquipmentWorldShareMasterLabelBody) {
    const {
      cash_item_equipment_part,
      cash_item_equipment_slot,
      cash_item_name,
      cash_item_icon,
      cash_item_description,
      cash_item_option,
      date_expire,
      date_option_expire,
      cash_item_label,
      coloring_prism_flag,
      cash_item_coloring_prism,
      effect_prism_flag,
      cash_item_effect_prism,
      item_gender,
      skills,
      freestyle_flag,
    } = obj;

    this.cashItemEquipmentPart = cash_item_equipment_part;
    this.cashItemEquipmentSlot = cash_item_equipment_slot;
    this.cashItemName = cash_item_name;
    this.cashItemIcon = cash_item_icon;
    this.cashItemDescription = cash_item_description;
    this.cashItemOption = (cash_item_option ?? []).map(
      (option) => new CharacterCashItemEquipmentOptionDto(option),
    );
    this.cashItemLabel = cash_item_label;
    this.coloringPrismFlag = coloring_prism_flag;
    this.cashItemColoringPrism = cash_item_coloring_prism
      ? new CharacterCashItemEquipmentColoringPrismDto(cash_item_coloring_prism)
      : null;
    this.effectPrismFlag = effect_prism_flag;
    this.cashItemEffectPrism = cash_item_effect_prism
      ? new CharacterCashItemEquipmentEffectPrismDto(cash_item_effect_prism)
      : null;
    this.itemGender = item_gender;
    this.skills = skills ?? [];
    this.freestyleFlag = freestyle_flag;

    if (date_expire === 'expired') {
      this.isExpired = true;
    } else if (typeof date_expire === 'string') {
      this.dateExpire = date_expire ? new Date(date_expire) : null;
    }

    if (date_option_expire === 'expired') {
      this.isOptionExpired = true;
    } else if (typeof date_option_expire === 'string') {
      this.dateOptionExpire = date_option_expire
        ? new Date(date_option_expire)
        : null;
    }
  }

  /**
   * 프리스타일 쿠폰 적용 여부
   */
  public get isFreestyleFlag() {
    return this.freestyleFlag === '1';
  }
}

/**
 * 커스텀 오리진 정보
 */
export class CharacterCashItemEquipmentCustomOriginDto {
  /**
   * 커스텀 오리진 번호
   */
  public customOriginNo: number;

  /**
   * x축 위치
   */
  public x: string;

  /**
   * y축 위치
   */
  public y: string;

  constructor(obj: CharacterCashItemEquipmentCustomOriginBody) {
    const { custom_origin_no, x, y } = obj;

    this.customOriginNo = custom_origin_no;
    this.x = x;
    this.y = y;
  }
}
