import * as base from '../../../common/dto/character/characterItemEquipment';
import {
  CharacterItemEquipmentAddOptionBody,
  CharacterItemEquipmentBaseOptionBody,
  CharacterItemEquipmentBody,
  CharacterItemEquipmentDragonInfoBody,
  CharacterItemEquipmentEtcOptionBody,
  CharacterItemEquipmentExceptionalOptionBody,
  CharacterItemEquipmentInfoBody,
  CharacterItemEquipmentMechanicInfoBody,
  CharacterItemEquipmentMedalShapeBody,
  CharacterItemEquipmentStarforceOptionBody,
  CharacterItemEquipmentTitleBody,
  CharacterItemEquipmentTitlePresetBody,
  CharacterItemEquipmentTotalOptionBody,
} from '../../response/character/characterItemEquipmentBody';

/**
 * 캐릭터 장비 아이템 정보
 */
export class CharacterItemEquipmentDto extends base.CharacterItemEquipmentDto {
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
   * 적용 중인 장비 프리셋 번호
   */
  public override presetNo: number | null;

  /**
   * 장비 정보
   */
  public override itemEquipment: CharacterItemEquipmentInfoDto[];

  /**
   * 1번 프리셋 장비 정보
   */
  public override itemEquipmentPreset1: CharacterItemEquipmentInfoDto[];

  /**
   * 2번 프리셋 장비 정보
   */
  public override itemEquipmentPreset2: CharacterItemEquipmentInfoDto[];

  /**
   * 3번 프리셋 장비 정보
   */
  public override itemEquipmentPreset3: CharacterItemEquipmentInfoDto[];

  /**
   * 칭호 정보
   */
  public override title: CharacterItemEquipmentTitleDto | null;

  /**
   * 프리셋 1번 칭호 정보
   */
  public titlePreset1: CharacterItemEquipmentTitlePresetDto | null;

  /**
   * 프리셋 2번 칭호 정보
   */
  public titlePreset2: CharacterItemEquipmentTitlePresetDto | null;

  /**
   * 프리셋 3번 칭호 정보
   */
  public titlePreset3: CharacterItemEquipmentTitlePresetDto | null;

  /**
   * 외형 설정에 등록한 훈장 외형 정보
   */
  public override medalShape: CharacterItemEquipmentMedalShapeDto | null;

  /**
   * 에반 드래곤 장비 정보 (에반인 경우 응답)
   */
  public override dragonEquipment: CharacterItemEquipmentDragonInfoDto[];

  /**
   * 메카닉 장비 정보 (메카닉인 경우 응답)
   */
  public override mechanicEquipment: CharacterItemEquipmentMechanicInfoDto[];

  constructor(obj: CharacterItemEquipmentBody) {
    super();

    const {
      date,
      character_gender,
      character_class,
      preset_no,
      item_equipment,
      item_equipment_preset_1,
      item_equipment_preset_2,
      item_equipment_preset_3,
      title,
      title_preset1,
      title_preset2,
      title_preset3,
      medal_shape,
      dragon_equipment,
      mechanic_equipment,
    } = obj;

    this.date = date ? new Date(date) : null;
    this.characterGender = character_gender!;
    this.characterClass = character_class!;
    this.presetNo = preset_no;
    this.itemEquipment = item_equipment.map(
      (equipment) => new CharacterItemEquipmentInfoDto(equipment),
    );
    this.itemEquipmentPreset1 =
      item_equipment_preset_1?.map(
        (equipment) => new CharacterItemEquipmentInfoDto(equipment),
      ) ?? [];
    this.itemEquipmentPreset2 =
      item_equipment_preset_2?.map(
        (equipment) => new CharacterItemEquipmentInfoDto(equipment),
      ) ?? [];
    this.itemEquipmentPreset3 =
      item_equipment_preset_3?.map(
        (equipment) => new CharacterItemEquipmentInfoDto(equipment),
      ) ?? [];
    this.title = title ? new CharacterItemEquipmentTitleDto(title) : null;
    this.titlePreset1 = title_preset1
      ? new CharacterItemEquipmentTitlePresetDto(title_preset1)
      : null;
    this.titlePreset2 = title_preset2
      ? new CharacterItemEquipmentTitlePresetDto(title_preset2)
      : null;
    this.titlePreset3 = title_preset3
      ? new CharacterItemEquipmentTitlePresetDto(title_preset3)
      : null;
    this.medalShape = medal_shape
      ? new CharacterItemEquipmentMedalShapeDto(medal_shape)
      : null;
    this.dragonEquipment = dragon_equipment.map(
      (equipment) => new CharacterItemEquipmentDragonInfoDto(equipment),
    );
    this.mechanicEquipment = mechanic_equipment.map(
      (equipment) => new CharacterItemEquipmentMechanicInfoDto(equipment),
    );
  }
}

/**
 * 캐릭터 칭호 아이템 정보
 */
export class CharacterItemEquipmentTitleDto extends base.CharacterItemEquipmentTitleDto {
  /**
   * 적용 중인 프리셋 번호
   */
  public presetNo: number | null;

  /**
   * 칭호 장비 명
   */
  public override titleName: string | null;

  /**
   * 칭호 아이콘
   */
  public override titleIcon: string | null;

  /**
   * 칭호 설명
   */
  public override titleDescription: string | null;

  /**
   * 칭호 유효 기간
   */
  public override dateExpire: Date | null = null;

  /**
   * 칭호 유효 기간 만료 여부
   */
  public override isExpired: boolean | null = null;

  /**
   * 칭호 옵션 유효 기간
   */
  public override dateOptionExpire: Date | null = null;

  /**
   * 칭호 옵션 유효 기간 만료 여부
   */
  public override isOptionExpired: boolean | null = null;

  /**
   * 외형 설정에 등록한 칭호 장비 명
   */
  public override titleShapeName: string | null;

  /**
   * 외형 설정에 등록한 칭호 아이콘
   */
  public override titleShapeIcon: string | null;

  /**
   * 외형 설정에 등록한 칭호 설명
   */
  public override titleShapeDescription: string | null;

  constructor(obj: CharacterItemEquipmentTitleBody) {
    super();

    const {
      preset_no,
      title_name,
      title_icon,
      title_description,
      date_expire,
      date_option_expire,
      title_shape_name,
      title_shape_icon,
      title_shape_description,
    } = obj;

    this.presetNo = preset_no;
    this.titleName = title_name;
    this.titleIcon = title_icon;
    this.titleDescription = title_description;
    this.titleShapeName = title_shape_name;
    this.titleShapeIcon = title_shape_icon;
    this.titleShapeDescription = title_shape_description;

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
}

/**
 * 캐릭터 장비 칭호 프리셋 정보
 */
export class CharacterItemEquipmentTitlePresetDto {
  /**
   * 칭호 장비 명
   */
  public titleName: string | null;

  /**
   * 칭호 아이콘
   */
  public titleIcon: string | null;

  /**
   * 칭호 설명
   */
  public titleDescription: string | null;

  /**
   * 칭호 유효 기간 (KST)
   */
  public dateExpire: Date | null;

  /**
   * 칭호 옵션 유효 기간 (expired:만료, null:무제한) (KST)
   */
  public dateOptionExpire: Date | null = null;

  /**
   * 칭호 옵션 유효 기간 만료 여부
   */
  public isOptionExpired: boolean | null = null;

  /**
   * 외형 설정에 등록한 칭호 장비 명
   */
  public titleShapeName: string | null;

  /**
   * 외형 설정에 등록한 칭호 아이콘
   */
  public titleShapeIcon: string | null;

  /**
   * 외형 설정에 등록한 칭호 설명
   */
  public titleShapeDescription: string | null;

  /**
   * 비활성화 여부
   */
  public disableFlag: string | null;

  constructor(obj: CharacterItemEquipmentTitlePresetBody) {
    const {
      title_name,
      title_icon,
      title_description,
      date_expire,
      date_option_expire,
      title_shape_name,
      title_shape_icon,
      title_shape_description,
      disable_flag,
    } = obj;

    this.titleName = title_name;
    this.titleIcon = title_icon;
    this.titleDescription = title_description;
    this.dateExpire = date_expire ? new Date(date_expire) : null;
    this.titleShapeName = title_shape_name;
    this.titleShapeIcon = title_shape_icon;
    this.titleShapeDescription = title_shape_description;
    this.disableFlag = disable_flag;

    if (date_option_expire === 'expired') {
      this.isOptionExpired = true;
    } else if (typeof date_option_expire === 'string') {
      this.dateOptionExpire = date_option_expire
        ? new Date(date_option_expire)
        : null;
    }
  }
}

/**
 * 캐릭터 외형 설정에 등록한 훈장 외형 정보
 */
export class CharacterItemEquipmentMedalShapeDto extends base.CharacterItemEquipmentMedalShapeDto {
  /**
   * 외형 설정에 등록한 훈장 장비 명
   */
  public override medalShapeName: string;

  /**
   * 외형 설정에 등록한 훈장 아이콘
   */
  public override medalShapeIcon: string;

  /**
   * 외형 설정에 등록한 훈장 설명
   */
  public override medalShapeDescription: string | null;

  /**
   * 외형 설정에 등록한 훈장의 모루 적용 장비 명
   */
  public override medalShapeChangedName: string;

  /**
   * 외형 설정에 등록한 훈장의 모루 적용 아이콘
   */
  public override medalShapeChangedIcon: string;

  /**
   * 외형 설정에 등록한 훈장의 모루 적용 훈장 설명
   */
  public override medalShapeChangedDescription: string | null;

  constructor(obj: CharacterItemEquipmentMedalShapeBody) {
    super();

    const {
      medal_shape_name,
      medal_shape_icon,
      medal_shape_description,
      medal_shape_changed_name,
      medal_shape_changed_icon,
      medal_shape_changed_description,
    } = obj;

    this.medalShapeName = medal_shape_name;
    this.medalShapeIcon = medal_shape_icon;
    this.medalShapeDescription = medal_shape_description;
    this.medalShapeChangedName = medal_shape_changed_name;
    this.medalShapeChangedIcon = medal_shape_changed_icon;
    this.medalShapeChangedDescription = medal_shape_changed_description;
  }
}

/**
 * 캐릭터 장비 추가 옵션 정보
 */
export class CharacterItemEquipmentAddOptionDto extends base.CharacterItemEquipmentAddOptionDto {
  /**
   * STR
   */
  public override str: string;

  /**
   * DEX
   */
  public override dex: string;

  /**
   * INT
   */
  public override int: string;

  /**
   * LUK
   */
  public override luk: string;

  /**
   * 최대 HP
   */
  public override maxHp: string;

  /**
   * 최대 MP
   */
  public override maxMp: string;

  /**
   * 공격력
   */
  public override attackPower: string;

  /**
   * 마력
   */
  public override magicPower: string;

  /**
   * 방어력
   */
  public override armor: string;

  /**
   * 이동속도
   */
  public override speed: string;

  /**
   * 점프력
   */
  public override jump: string;

  /**
   * 보스 공격 시 데미지 증가(%)
   */
  public override bossDamage: string;

  /**
   * 데미지(%)
   */
  public override damage: string;

  /**
   * 올스탯(%)
   */
  public override allStat: string;

  /**
   * 착용 레벨 감소
   */
  public override equipmentLevelDecrease: number;

  constructor(obj: CharacterItemEquipmentAddOptionBody) {
    super();

    const {
      str,
      dex,
      int,
      luk,
      max_hp,
      max_mp,
      attack_power,
      magic_power,
      armor,
      speed,
      jump,
      boss_damage,
      damage,
      all_stat,
      equipment_level_decrease,
    } = obj;

    this.str = str;
    this.dex = dex;
    this.int = int;
    this.luk = luk;
    this.maxHp = max_hp;
    this.maxMp = max_mp;
    this.attackPower = attack_power;
    this.magicPower = magic_power;
    this.armor = armor;
    this.speed = speed;
    this.jump = jump;
    this.bossDamage = boss_damage;
    this.damage = damage;
    this.allStat = all_stat;
    this.equipmentLevelDecrease = equipment_level_decrease;
  }
}

/**
 * 캐릭터 장비 기본 옵션 정보
 */
export class CharacterItemEquipmentBaseOptionDto extends base.CharacterItemEquipmentBaseOptionDto {
  /**
   * STR
   */
  public override str: string;

  /**
   * DEX
   */
  public override dex: string;

  /**
   * INT
   */
  public override int: string;

  /**
   * LUK
   */
  public override luk: string;

  /**
   * 최대 HP
   */
  public override maxHp: string;

  /**
   * 최대 MP
   */
  public override maxMp: string;

  /**
   * 공격력
   */
  public override attackPower: string;

  /**
   * 마력
   */
  public override magicPower: string;

  /**
   * 방어력
   */
  public override armor: string;

  /**
   * 이동속도
   */
  public override speed: string;

  /**
   * 점프력
   */
  public override jump: string;

  /**
   * 보스 공격 시 데미지 증가(%)
   */
  public override bossDamage: string;

  /**
   * 몬스터 방어율 무시(%)
   */
  public override ignoreMonsterArmor: string;

  /**
   * 올스탯(%)
   */
  public override allStat: string;

  /**
   * 최대 HP(%)
   */
  public override maxHpRate: string;

  /**
   * 최대 MP(%)
   */
  public override maxMpRate: string;

  /**
   * 기본 착용 레벨
   */
  public override baseEquipmentLevel: number;

  constructor(obj: CharacterItemEquipmentBaseOptionBody) {
    super();

    const {
      str,
      dex,
      int,
      luk,
      max_hp,
      max_mp,
      attack_power,
      magic_power,
      armor,
      speed,
      jump,
      boss_damage,
      ignore_monster_armor,
      all_stat,
      max_hp_rate,
      max_mp_rate,
      base_equipment_level,
    } = obj;

    this.str = str;
    this.dex = dex;
    this.int = int;
    this.luk = luk;
    this.maxHp = max_hp;
    this.maxMp = max_mp;
    this.attackPower = attack_power;
    this.magicPower = magic_power;
    this.armor = armor;
    this.speed = speed;
    this.jump = jump;
    this.bossDamage = boss_damage;
    this.ignoreMonsterArmor = ignore_monster_armor;
    this.allStat = all_stat;
    this.maxHpRate = max_hp_rate;
    this.maxMpRate = max_mp_rate;
    this.baseEquipmentLevel = base_equipment_level;
  }
}

/**
 * 캐릭터 장비 기타 옵션 정보
 */
export class CharacterItemEquipmentEtcOptionDto extends base.CharacterItemEquipmentEtcOptionDto {
  /**
   * STR
   */
  public override str: string;

  /**
   * DEX
   */
  public override dex: string;

  /**
   * INT
   */
  public override int: string;

  /**
   * LUK
   */
  public override luk: string;

  /**
   * 최대 HP
   */
  public override maxHp: string;

  /**
   * 최대 MP
   */
  public override maxMp: string;

  /**
   * 공격력
   */
  public override attackPower: string;

  /**
   * 마력
   */
  public override magicPower: string;

  /**
   * 방어력
   */
  public override armor: string;

  /**
   * 이동속도
   */
  public override speed: string;

  /**
   * 점프력
   */
  public override jump: string;

  constructor(obj: CharacterItemEquipmentEtcOptionBody) {
    super();

    const {
      str,
      dex,
      int,
      luk,
      max_hp,
      max_mp,
      attack_power,
      magic_power,
      armor,
      speed,
      jump,
    } = obj;

    this.str = str;
    this.dex = dex;
    this.int = int;
    this.luk = luk;
    this.maxHp = max_hp;
    this.maxMp = max_mp;
    this.attackPower = attack_power;
    this.magicPower = magic_power;
    this.armor = armor;
    this.speed = speed;
    this.jump = jump;
  }
}

/**
 * 캐릭터 장비 특별 옵션 정보
 */
export class CharacterItemEquipmentExceptionalOptionDto extends base.CharacterItemEquipmentExceptionalOptionDto {
  /**
   * STR
   */
  public override str: string;

  /**
   * DEX
   */
  public override dex: string;

  /**
   * INT
   */
  public override int: string;

  /**
   * LUK
   */
  public override luk: string;

  /**
   * 최대 HP
   */
  public override maxHp: string;

  /**
   * 최대 MP
   */
  public override maxMp: string;

  /**
   * 공격력
   */
  public override attackPower: string;

  /**
   * 마력
   */
  public override magicPower: string;

  /**
   * 익셉셔널 강화 적용 횟수
   */
  public override exceptionalUpgrade: number;

  constructor(obj: CharacterItemEquipmentExceptionalOptionBody) {
    super();

    const {
      str,
      dex,
      int,
      luk,
      max_hp,
      max_mp,
      attack_power,
      magic_power,
      exceptional_upgrade,
    } = obj;

    this.str = str;
    this.dex = dex;
    this.int = int;
    this.luk = luk;
    this.maxHp = max_hp;
    this.maxMp = max_mp;
    this.attackPower = attack_power;
    this.magicPower = magic_power;
    this.exceptionalUpgrade = exceptional_upgrade ?? 0;
  }
}

/**
 * 캐릭터 장비 스타포스 옵션 정보
 */
export class CharacterItemEquipmentStarforceOptionDto extends base.CharacterItemEquipmentStarforceOptionDto {
  /**
   * STR
   */
  public override str: string;

  /**
   * DEX
   */
  public override dex: string;

  /**
   * INT
   */
  public override int: string;

  /**
   * LUK
   */
  public override luk: string;

  /**
   * 최대 HP
   */
  public override maxHp: string;

  /**
   * 최대 MP
   */
  public override maxMp: string;

  /**
   * 공격력
   */
  public override attackPower: string;

  /**
   * 마력
   */
  public override magicPower: string;

  /**
   * 방어력
   */
  public override armor: string;

  /**
   * 이동속도
   */
  public override speed: string;

  /**
   * 점프력
   */
  public override jump: string;

  constructor(obj: CharacterItemEquipmentStarforceOptionBody) {
    super();

    const {
      str,
      dex,
      int,
      luk,
      max_hp,
      max_mp,
      attack_power,
      magic_power,
      armor,
      speed,
      jump,
    } = obj;

    this.str = str;
    this.dex = dex;
    this.int = int;
    this.luk = luk;
    this.maxHp = max_hp;
    this.maxMp = max_mp;
    this.attackPower = attack_power;
    this.magicPower = magic_power;
    this.armor = armor;
    this.speed = speed;
    this.jump = jump;
  }
}

/**
 * 캐릭터 장비 최종 옵션 정보
 */
export class CharacterItemEquipmentTotalOptionDto extends base.CharacterItemEquipmentTotalOptionDto {
  /**
   * STR
   */
  public override str: string;

  /**
   * DEX
   */
  public override dex: string;

  /**
   * INT
   */
  public override int: string;

  /**
   * LUK
   */
  public override luk: string;

  /**
   * 최대 HP
   */
  public override maxHp: string;

  /**
   * 최대 MP
   */
  public override maxMp: string;

  /**
   * 공격력
   */
  public override attackPower: string;

  /**
   * 마력
   */
  public override magicPower: string;

  /**
   * 방어력
   */
  public override armor: string;

  /**
   * 이동속도
   */
  public override speed: string;

  /**
   * 점프력
   */
  public override jump: string;

  /**
   * 보스 공격 시 데미지 증가(%)
   */
  public override bossDamage: string;

  /**
   * 몬스터 방어율 무시(%)
   */
  public override ignoreMonsterArmor: string;

  /**
   * 올스탯(%)
   */
  public override allStat: string;

  /**
   * 데미지(%)
   */
  public override damage: string;

  /**
   * 착용 레벨 감소
   */
  public override equipmentLevelDecrease: number;

  /**
   * 최대 HP(%)
   */
  public override maxHpRate: string;

  /**
   * 최대 MP(%)
   */
  public override maxMpRate: string;

  constructor(obj: CharacterItemEquipmentTotalOptionBody) {
    super();

    const {
      str,
      dex,
      int,
      luk,
      max_hp,
      max_mp,
      attack_power,
      magic_power,
      armor,
      speed,
      jump,
      boss_damage,
      ignore_monster_armor,
      all_stat,
      damage,
      equipment_level_decrease,
      max_hp_rate,
      max_mp_rate,
    } = obj;

    this.str = str;
    this.dex = dex;
    this.int = int;
    this.luk = luk;
    this.maxHp = max_hp;
    this.maxMp = max_mp;
    this.attackPower = attack_power;
    this.magicPower = magic_power;
    this.armor = armor;
    this.speed = speed;
    this.jump = jump;
    this.bossDamage = boss_damage;
    this.ignoreMonsterArmor = ignore_monster_armor;
    this.allStat = all_stat;
    this.damage = damage;
    this.equipmentLevelDecrease = equipment_level_decrease;
    this.maxHpRate = max_hp_rate;
    this.maxMpRate = max_mp_rate;
  }
}

/**
 * 에반 드래곤 장비 정보
 */
export class CharacterItemEquipmentDragonInfoDto extends base.CharacterItemEquipmentDragonInfoDto {
  /**
   * 장비 부위 명
   */
  public override itemEquipmentPart: string;

  /**
   * 장비 슬롯 위치
   */
  public override itemEquipmentSlot: string;

  /**
   * 장비 명
   */
  public override itemName: string;

  /**
   * 장비 아이콘
   */
  public override itemIcon: string;

  /**
   * 장비 설명
   */
  public override itemDescription: string | null;

  /**
   * 장비 외형
   */
  public override itemShapeName: string;

  /**
   * 장비 외형 아이콘
   */
  public override itemShapeIcon: string;

  /**
   * 전용 성별
   */
  public override itemGender: string | null;

  /**
   * 장비 최종 옵션
   */
  public override itemTotalOption: CharacterItemEquipmentTotalOptionDto;

  /**
   * 장비 기본 옵션
   */
  public override itemBaseOption: CharacterItemEquipmentBaseOptionDto;

  /**
   * 착용 레벨 증가
   */
  public override equipmentLevelIncrease: number;

  /**
   * 장비 특별 옵션
   */
  public override itemExceptionalOption: CharacterItemEquipmentExceptionalOptionDto;

  /**
   * 장비 추가 옵션
   */
  public override itemAddOption: CharacterItemEquipmentAddOptionDto;

  /**
   * 성장 경험치
   */
  public override growthExp: number;

  /**
   * 성장 레벨
   */
  public override growthLevel: number;

  /**
   * 업그레이드 횟수
   */
  public override scrollUpgrade: string;

  /**
   * 가위 사용 가능 횟수 (교환 불가 장비, 가위 횟수가 없는 교환 가능 장비는 255)
   */
  public override cuttableCount: string;

  /**
   * 황금 망치 재련 적용 (1:적용, 이외 미 적용)
   */
  public override goldenHammerFlag: string;

  /**
   * 복구 가능 횟수
   */
  public override scrollResilienceCount: string;

  /**
   * 업그레이드 가능 횟수
   */
  public override scrollUpgradeableCount: string;

  /**
   * 소울 명
   */
  public override soulName: string | null;

  /**
   * 소울 옵션
   */
  public override soulOption: string | null;

  /**
   * 장비 기타 옵션
   */
  public override itemEtcOption: CharacterItemEquipmentEtcOptionDto;

  /**
   * 강화 단계
   */
  public override starforce: string;

  /**
   * 놀라운 장비 강화 주문서 사용 여부 (0:미사용, 1:사용)
   */
  public override starforceScrollFlag: string;

  /**
   * 장비 스타포스 옵션
   */
  public override itemStarforceOption: CharacterItemEquipmentStarforceOptionDto;

  /**
   * 특수 반지 레벨
   */
  public override specialRingLevel: number;

  /**
   * 장비 유효 기간
   */
  public override dateExpire: Date | null = null;

  /**
   * 장비 유효 기간 만료 여부
   */
  public override isExpired: boolean | null = null;

  /**
   * 프리스타일 쿠폰 적용 여부 (0:미적용, 1:적용)
   */
  public override freestyleFlag: string | null;

  constructor(obj: CharacterItemEquipmentDragonInfoBody) {
    super();

    const {
      item_equipment_part,
      item_equipment_slot,
      item_name,
      item_icon,
      item_description,
      item_shape_name,
      item_shape_icon,
      item_gender,
      item_total_option,
      item_base_option,
      equipment_level_increase,
      item_exceptional_option,
      item_add_option,
      growth_exp,
      growth_level,
      scroll_upgrade,
      cuttable_count,
      golden_hammer_flag,
      scroll_resilience_count,
      scroll_upgradeable_count,
      soul_name,
      soul_option,
      item_etc_option,
      starforce,
      starforce_scroll_flag,
      item_starforce_option,
      special_ring_level,
      date_expire,
      freestyle_flag,
    } = obj;

    this.itemEquipmentPart = item_equipment_part;
    this.itemEquipmentSlot = item_equipment_slot;
    this.itemName = item_name;
    this.itemIcon = item_icon;
    this.itemDescription = item_description;
    this.itemShapeName = item_shape_name;
    this.itemShapeIcon = item_shape_icon;
    this.itemGender = item_gender;
    this.itemTotalOption = new CharacterItemEquipmentTotalOptionDto(
      item_total_option,
    );
    this.itemBaseOption = new CharacterItemEquipmentBaseOptionDto(
      item_base_option,
    );
    this.equipmentLevelIncrease = equipment_level_increase;
    this.itemExceptionalOption = new CharacterItemEquipmentExceptionalOptionDto(
      item_exceptional_option,
    );
    this.itemAddOption = new CharacterItemEquipmentAddOptionDto(
      item_add_option,
    );
    this.growthExp = growth_exp;
    this.growthLevel = growth_level;
    this.scrollUpgrade = scroll_upgrade;
    this.cuttableCount = cuttable_count;
    this.goldenHammerFlag = golden_hammer_flag;
    this.scrollResilienceCount = scroll_resilience_count;
    this.scrollUpgradeableCount = scroll_upgradeable_count;
    this.soulName = soul_name;
    this.soulOption = soul_option;
    this.itemEtcOption = new CharacterItemEquipmentEtcOptionDto(
      item_etc_option,
    );
    this.starforce = starforce;
    this.starforceScrollFlag = starforce_scroll_flag;
    this.itemStarforceOption = new CharacterItemEquipmentStarforceOptionDto(
      item_starforce_option,
    );
    this.specialRingLevel = special_ring_level;
    this.freestyleFlag = freestyle_flag;

    if (date_expire === 'expired') {
      this.isExpired = true;
    } else if (typeof date_expire === 'string') {
      this.dateExpire = date_expire ? new Date(date_expire) : null;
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
 * 메카닉 장비 정보
 */
export class CharacterItemEquipmentMechanicInfoDto extends base.CharacterItemEquipmentMechanicInfoDto {
  /**
   * 장비 부위 명
   */
  public override itemEquipmentPart: string;

  /**
   * 장비 슬롯 위치
   */
  public override itemEquipmentSlot: string;

  /**
   * 장비 명
   */
  public override itemName: string;

  /**
   * 장비 아이콘
   */
  public override itemIcon: string;

  /**
   * 장비 설명
   */
  public override itemDescription: string | null;

  /**
   * 장비 외형
   */
  public override itemShapeName: string;

  /**
   * 장비 외형 아이콘
   */
  public override itemShapeIcon: string;

  /**
   * 전용 성별
   */
  public override itemGender: string | null;

  /**
   * 장비 최종 옵션
   */
  public override itemTotalOption: CharacterItemEquipmentTotalOptionDto;

  /**
   * 장비 기본 옵션
   */
  public override itemBaseOption: CharacterItemEquipmentBaseOptionDto;

  /**
   * 착용 레벨 증가
   */
  public override equipmentLevelIncrease: number;

  /**
   * 장비 특별 옵션
   */
  public override itemExceptionalOption: CharacterItemEquipmentExceptionalOptionDto;

  /**
   * 장비 추가 옵션
   */
  public override itemAddOption: CharacterItemEquipmentAddOptionDto;

  /**
   * 성장 경험치
   */
  public override growthExp: number;

  /**
   * 성장 레벨
   */
  public override growthLevel: number;

  /**
   * 업그레이드 횟수
   */
  public override scrollUpgrade: string;

  /**
   * 가위 사용 가능 횟수 (교환 불가 장비, 가위 횟수가 없는 교환 가능 장비는 255)
   */
  public override cuttableCount: string;

  /**
   * 황금 망치 재련 적용 (1:적용, 이외 미 적용)
   */
  public override goldenHammerFlag: string;

  /**
   * 복구 가능 횟수
   */
  public override scrollResilienceCount: string;

  /**
   * 업그레이드 가능 횟수
   */
  public override scrollUpgradeableCount: string;

  /**
   * 소울 명
   */
  public override soulName: string | null;

  /**
   * 소울 옵션
   */
  public override soulOption: string | null;

  /**
   * 장비 기타 옵션
   */
  public override itemEtcOption: CharacterItemEquipmentEtcOptionDto;

  /**
   * 강화 단계
   */
  public override starforce: string;

  /**
   * 놀라운 장비 강화 주문서 사용 여부 (0:미사용, 1:사용)
   */
  public override starforceScrollFlag: string;

  /**
   * 장비 스타포스 옵션
   */
  public override itemStarforceOption: CharacterItemEquipmentStarforceOptionDto;

  /**
   * 특수 반지 레벨
   */
  public override specialRingLevel: number;

  /**
   * 장비 유효 기간
   */
  public override dateExpire: Date | null = null;

  /**
   * 장비 유효 기간 만료 여부
   */
  public override isExpired: boolean | null = null;

  /**
   * 프리스타일 쿠폰 적용 여부 (0:미적용, 1:적용)
   */
  public override freestyleFlag: string | null;

  constructor(obj: CharacterItemEquipmentMechanicInfoBody) {
    super();

    const {
      item_equipment_part,
      item_equipment_slot,
      item_name,
      item_icon,
      item_description,
      item_shape_name,
      item_shape_icon,
      item_gender,
      item_total_option,
      item_base_option,
      equipment_level_increase,
      item_exceptional_option,
      item_add_option,
      growth_exp,
      growth_level,
      scroll_upgrade,
      cuttable_count,
      golden_hammer_flag,
      scroll_resilience_count,
      scroll_upgradeable_count,
      soul_name,
      soul_option,
      item_etc_option,
      starforce,
      starforce_scroll_flag,
      item_starforce_option,
      special_ring_level,
      date_expire,
      freestyle_flag,
    } = obj;

    this.itemEquipmentPart = item_equipment_part;
    this.itemEquipmentSlot = item_equipment_slot;
    this.itemName = item_name;
    this.itemIcon = item_icon;
    this.itemDescription = item_description;
    this.itemShapeName = item_shape_name;
    this.itemShapeIcon = item_shape_icon;
    this.itemGender = item_gender;
    this.itemTotalOption = new CharacterItemEquipmentTotalOptionDto(
      item_total_option,
    );
    this.itemBaseOption = new CharacterItemEquipmentBaseOptionDto(
      item_base_option,
    );
    this.equipmentLevelIncrease = equipment_level_increase;
    this.itemExceptionalOption = new CharacterItemEquipmentExceptionalOptionDto(
      item_exceptional_option,
    );
    this.itemAddOption = new CharacterItemEquipmentAddOptionDto(
      item_add_option,
    );
    this.growthExp = growth_exp;
    this.growthLevel = growth_level;
    this.scrollUpgrade = scroll_upgrade;
    this.cuttableCount = cuttable_count;
    this.goldenHammerFlag = golden_hammer_flag;
    this.scrollResilienceCount = scroll_resilience_count;
    this.scrollUpgradeableCount = scroll_upgradeable_count;
    this.soulName = soul_name;
    this.soulOption = soul_option;
    this.itemEtcOption = new CharacterItemEquipmentEtcOptionDto(
      item_etc_option,
    );
    this.starforce = starforce;
    this.starforceScrollFlag = starforce_scroll_flag;
    this.itemStarforceOption = new CharacterItemEquipmentStarforceOptionDto(
      item_starforce_option,
    );
    this.specialRingLevel = special_ring_level;
    this.freestyleFlag = freestyle_flag;

    if (date_expire === 'expired') {
      this.isExpired = true;
    } else if (typeof date_expire === 'string') {
      this.dateExpire = date_expire ? new Date(date_expire) : null;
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
 * 캐릭터 장비 아이템 상세 정보
 */
export class CharacterItemEquipmentInfoDto extends base.CharacterItemEquipmentInfoDto {
  /**
   * 장비 부위 명
   */
  public override itemEquipmentPart: string;

  /**
   * 장비 슬롯 위치
   */
  public override itemEquipmentSlot: string;

  /**
   * 장비 명
   */
  public override itemName: string;

  /**
   * 장비 아이콘
   */
  public override itemIcon: string;

  /**
   * 장비 설명
   */
  public override itemDescription: string | null;

  /**
   * 장비 외형
   */
  public override itemShapeName: string;

  /**
   * 장비 외형 아이콘
   */
  public override itemShapeIcon: string;

  /**
   * 전용 성별
   */
  public override itemGender: string | null;

  /**
   * 장비 최종 옵션
   */
  public override itemTotalOption: CharacterItemEquipmentTotalOptionDto;

  /**
   * 장비 기본 옵션
   */
  public override itemBaseOption: CharacterItemEquipmentBaseOptionDto;

  /**
   * 잠재능력 봉인 여부 (true 봉인, false 봉인 없음)
   */
  public override potentialOptionFlag: string | null;

  /**
   * 에디셔널 잠재능력 봉인 여부 (true 봉인, false 봉인 없음)
   */
  public override additionalPotentialOptionFlag: string | null;

  /**
   * 잠재능력 등급
   */
  public override potentialOptionGrade: string | null;

  /**
   * 에디셔널 잠재능력 등급
   */
  public override additionalPotentialOptionGrade: string | null;

  /**
   * 소울 잠재능력 등급
   */
  public soulPotentialGrade: string | null;

  /**
   * 소울 증폭 단계
   */
  public soulPotentialAmplifiedGrade: number | null;

  /**
   * 잠재능력 첫 번째 옵션
   */
  public override potentialOption1: string | null;

  /**
   * 잠재능력 두 번째 옵션
   */
  public override potentialOption2: string | null;

  /**
   * 잠재능력 세 번째 옵션
   */
  public override potentialOption3: string | null;

  /**
   * 에디셔널 잠재능력 첫 번째 옵션
   */
  public override additionalPotentialOption1: string | null;

  /**
   * 에디셔널 잠재능력 두 번째 옵션
   */
  public override additionalPotentialOption2: string | null;

  /**
   * 에디셔널 잠재능력 세 번째 옵션
   */
  public override additionalPotentialOption3: string | null;

  /**
   * 소울 잠재능력 첫 번째 옵션
   */
  public soulPotentialOption1: string | null;

  /**
   * 소울 잠재능력 두 번째 옵션
   */
  public soulPotentialOption2: string | null;

  /**
   * 소울 잠재능력 세 번째 옵션
   */
  public soulPotentialOption3: string | null;

  /**
   * 착용 레벨 증가
   */
  public override equipmentLevelIncrease: number;

  /**
   * 장비 특별 옵션
   */
  public override itemExceptionalOption: CharacterItemEquipmentExceptionalOptionDto;

  /**
   * 장비 추가 옵션
   */
  public override itemAddOption: CharacterItemEquipmentAddOptionDto;

  /**
   * 성장 경험치
   */
  public override growthExp: number;

  /**
   * 성장 레벨
   */
  public override growthLevel: number;

  /**
   * 업그레이드 횟수
   */
  public override scrollUpgrade: string;

  /**
   * 가위 사용 가능 횟수 (교환 불가 장비, 가위 횟수가 없는 교환 가능 장비는 255)
   */
  public override cuttableCount: string;

  /**
   * 황금 망치 재련 적용 (1:적용, 이외 미 적용)
   */
  public override goldenHammerFlag: string;

  /**
   * 복구 가능 횟수
   */
  public override scrollResilienceCount: string;

  /**
   * 업그레이드 가능 횟수
   */
  public override scrollUpgradeableCount: string;

  /**
   * 소울 명
   */
  public override soulName: string | null;

  /**
   * 소울 옵션
   */
  public override soulOption: string | null;

  /**
   * 소울 공격력 증가 옵션
   */
  public soulPad: string | null;

  /**
   * 소울 마력 증가 옵션
   */
  public soulMad: string | null;

  /**
   * 소울 활성 여부 (0:비활성, 1:활성)
   */
  public soulActive: string | null;

  /**
   * 장비 기타 옵션
   */
  public override itemEtcOption: CharacterItemEquipmentEtcOptionDto;

  /**
   * 강화 단계
   */
  public override starforce: string;

  /**
   * 놀라운 장비 강화 주문서 사용 여부 (0:미사용, 1:사용)
   */
  public override starforceScrollFlag: string;

  /**
   * 장비 스타포스 옵션
   */
  public override itemStarforceOption: CharacterItemEquipmentStarforceOptionDto;

  /**
   * 특수 반지 레벨
   */
  public override specialRingLevel: number;

  /**
   * 장비 유효 기간
   */
  public override dateExpire: Date | null = null;

  /**
   * 장비 유효 기간 만료 여부
   */
  public override isExpired: boolean | null = null;

  /**
   * 프리스타일 쿠폰 적용 여부 (0:미적용, 1:적용)
   */
  public override freestyleFlag: string | null;

  constructor(obj: CharacterItemEquipmentInfoBody) {
    super();

    const {
      item_equipment_part,
      item_equipment_slot,
      item_name,
      item_icon,
      item_description,
      item_shape_name,
      item_shape_icon,
      item_gender,
      item_total_option,
      item_base_option,
      potential_option_flag,
      additional_potential_option_flag,
      potential_option_grade,
      additional_potential_option_grade,
      soul_potential_grade,
      soul_potential_amplified_grade,
      potential_option_1,
      potential_option_2,
      potential_option_3,
      additional_potential_option_1,
      additional_potential_option_2,
      additional_potential_option_3,
      soul_potential_option_1,
      soul_potential_option_2,
      soul_potential_option_3,
      equipment_level_increase,
      item_exceptional_option,
      item_add_option,
      growth_exp,
      growth_level,
      scroll_upgrade,
      cuttable_count,
      golden_hammer_flag,
      scroll_resilience_count,
      scroll_upgradeable_count,
      soul_name,
      soul_option,
      soul_pad,
      soul_mad,
      soul_active,
      item_etc_option,
      starforce,
      starforce_scroll_flag,
      item_starforce_option,
      special_ring_level,
      date_expire,
      freestyle_flag,
    } = obj;

    this.itemEquipmentPart = item_equipment_part;
    this.itemEquipmentSlot = item_equipment_slot;
    this.itemName = item_name;
    this.itemIcon = item_icon;
    this.itemDescription = item_description;
    this.itemShapeName = item_shape_name;
    this.itemShapeIcon = item_shape_icon;
    this.itemGender = item_gender;
    this.itemTotalOption = new CharacterItemEquipmentTotalOptionDto(
      item_total_option,
    );
    this.itemBaseOption = new CharacterItemEquipmentBaseOptionDto(
      item_base_option,
    );
    this.potentialOptionFlag = potential_option_flag;
    this.additionalPotentialOptionFlag = additional_potential_option_flag;
    this.potentialOptionGrade = potential_option_grade;
    this.additionalPotentialOptionGrade = additional_potential_option_grade;
    this.soulPotentialGrade = soul_potential_grade;
    this.soulPotentialAmplifiedGrade = soul_potential_amplified_grade;
    this.potentialOption1 = potential_option_1;
    this.potentialOption2 = potential_option_2;
    this.potentialOption3 = potential_option_3;
    this.additionalPotentialOption1 = additional_potential_option_1;
    this.additionalPotentialOption2 = additional_potential_option_2;
    this.additionalPotentialOption3 = additional_potential_option_3;
    this.soulPotentialOption1 = soul_potential_option_1;
    this.soulPotentialOption2 = soul_potential_option_2;
    this.soulPotentialOption3 = soul_potential_option_3;
    this.equipmentLevelIncrease = equipment_level_increase;
    this.itemExceptionalOption = new CharacterItemEquipmentExceptionalOptionDto(
      item_exceptional_option,
    );
    this.itemAddOption = new CharacterItemEquipmentAddOptionDto(
      item_add_option,
    );
    this.growthExp = growth_exp;
    this.growthLevel = growth_level;
    this.scrollUpgrade = scroll_upgrade;
    this.cuttableCount = cuttable_count;
    this.goldenHammerFlag = golden_hammer_flag;
    this.scrollResilienceCount = scroll_resilience_count;
    this.scrollUpgradeableCount = scroll_upgradeable_count;
    this.soulName = soul_name;
    this.soulOption = soul_option;
    this.soulPad = soul_pad;
    this.soulMad = soul_mad;
    this.soulActive = soul_active;
    this.itemEtcOption = new CharacterItemEquipmentEtcOptionDto(
      item_etc_option,
    );
    this.starforce = starforce;
    this.starforceScrollFlag = starforce_scroll_flag;
    this.itemStarforceOption = new CharacterItemEquipmentStarforceOptionDto(
      item_starforce_option,
    );
    this.specialRingLevel = special_ring_level;
    this.freestyleFlag = freestyle_flag;

    if (date_expire === 'expired') {
      this.isExpired = true;
    } else if (typeof date_expire === 'string') {
      this.dateExpire = date_expire ? new Date(date_expire) : null;
    }
  }

  /**
   * 프리스타일 쿠폰 적용 여부
   */
  public get isFreestyleFlag() {
    return this.freestyleFlag === '1';
  }
}
