from datetime import datetime
from pydantic import BaseModel, field_validator, model_validator

from maplestory_openapi.api.common.dto.character.character_pet_equipment import CharacterPetEquipmentAutoSkill as BaseCharacterPetEquipmentAutoSkill
from maplestory_openapi.api.common.dto.character.character_pet_equipment import CharacterPetEquipmentItemOption as BaseCharacterPetEquipmentItemOption
from maplestory_openapi.api.common.dto.character.character_pet_equipment import CharacterPetEquipmentItem as BaseCharacterPetEquipmentItem
from maplestory_openapi.api.common.dto.character.character_pet_equipment import CharacterPetEquipment as BaseCharacterPetEquipment


class CharacterPetEquipmentAutoSkill(BaseModel, BaseCharacterPetEquipmentAutoSkill):
    """
    캐릭터 펫 버프 자동스킬 정보

    Attributes:
        skill_1 (str or None): 첫 번째 슬롯에 등록된 자동 스킬
        skill_1_icon (str or None): 첫 번째 슬롯에 등록된 자동 스킬 아이콘
        skill_2 (str or None): 두 번째 슬롯에 등록된 자동 스킬
        skill_2_icon (str or None): 두 번째 슬롯에 등록된 자동 스킬 아이콘
    """
    skill_1: str | None
    skill_1_icon: str | None
    skill_2: str | None
    skill_2_icon: str | None


class CharacterPetEquipmentItemOption(BaseModel, BaseCharacterPetEquipmentItemOption):
    """
    캐릭터 펫 장비 아이템 옵션

    Attributes:
        option_type (str): 옵션 타입
        option_value (str): 옵션 값
    """
    option_type: str
    option_value: str


class CharacterPetEquipmentItem(BaseModel, BaseCharacterPetEquipmentItem):
    """
    캐릭터 펫 장착 정보

    Attributes:
        item_name (str or None): 아이템 명
        item_icon (str or None): 아이템 아이콘
        item_description (str or None): 아이템 설명
        item_option (list[CharacterPetEquipmentItemOption]): 아이템 표기상 옵션
        scroll_upgrade (int): 업그레이드 횟수
        scroll_upgradable (int): 업그레이드 가능 횟수
        item_shape (str or None): 아이템 외형
        item_shape_icon (str or None): 아이템 외형 아이콘
        item_date_expire (datetime or None): 아이템 만료시간 (KST, 분 단위는 일괄 0으로 표기, null:무제한, -1:미착용)
    """
    item_name: str | None
    item_icon: str | None
    item_description: str | None
    item_option: list[CharacterPetEquipmentItemOption]
    scroll_upgrade: int
    scroll_upgradable: int
    item_shape: str | None
    item_shape_icon: str | None
    item_date_expire: datetime | None

    @field_validator("item_option", mode="before")
    @classmethod
    def null_as_empty(cls, v):
        if v is None:
            return []
        return v

    @field_validator("item_date_expire", mode="before")
    @classmethod
    def unequipped_as_none(cls, v):
        if v == '-1':
            return None
        return v


class CharacterPetEquipmentPetiteLunaPetSkill(BaseModel):
    """
    캐릭터 펫 루나 쁘띠 펫 스킬 정보

    Attributes:
        skill_name (str or None): 스킬 명
        skill_description (str or None): 스킬 설명
        skill_effect (str or None): 스킬 효과 설명
        skill_icon (str or None): 스킬 아이콘
    """
    skill_name: str | None
    skill_description: str | None
    skill_effect: str | None
    skill_icon: str | None


class CharacterPetEquipmentWorldSharePetEquipmentPreset(BaseModel):
    """
    캐릭터 월드 펫 장착 아이템 프리셋 정보

    Attributes:
        preset_no (int): 프리셋 번호
        slot_no (int): 장착 슬롯 번호
        item_name (str or None): 아이템 명
        item_icon (str or None): 아이템 아이콘
        item_description (str or None): 아이템 설명
        item_option (list[CharacterPetEquipmentItemOption]): 아이템의 표기상 옵션
        scroll_upgrade (int): 주문서 횟수
        scroll_upgradable (int): 주문서 잔여 횟수
        item_shape (str or None): 아이템 외형 명
        item_shape_icon (str or None): 아이템 외형 아이콘
        item_date_expire (datetime or None): 아이템 만료시간 (KST, null:무제한, -1:미착용)
    """
    preset_no: int
    slot_no: int
    item_name: str | None
    item_icon: str | None
    item_description: str | None
    item_option: list[CharacterPetEquipmentItemOption]
    scroll_upgrade: int
    scroll_upgradable: int
    item_shape: str | None
    item_shape_icon: str | None
    item_date_expire: datetime | None

    @field_validator("item_option", mode="before")
    @classmethod
    def null_as_empty(cls, v):
        if v is None:
            return []
        return v

    @field_validator("item_date_expire", mode="before")
    @classmethod
    def unequipped_as_none(cls, v):
        if v == '-1':
            return None
        return v


class CharacterPetEquipment(BaseModel, BaseCharacterPetEquipment):
    """
    캐릭터 펫 장비 정보

    Attributes:
        date (datetime or None): 조회 기준일 (KST, 일 단위 데이터로 시, 분은 일괄 0으로 표기)
        pet_1_name (str or None): 펫1 명
        pet_1_nickname (str or None): 펫1 닉네임
        pet_1_icon (str or None): 펫1 아이콘
        pet_1_description (str or None): 펫1 설명
        pet_1_equipment (CharacterPetEquipmentItem or None): 펫1 장착 정보
        pet_1_auto_skill (CharacterPetEquipmentAutoSkill or None): 펫1 자동스킬
        pet_1_pet_type (str or None): 펫1 종류
        pet_1_skill (list[str]): 펫1 보유 스킬
        pet_1_date_expire (datetime or None): 펫1 마법의 시간 (KST)
        pet_1_expired (bool): 펫1 만료 여부
        pet_1_appearance (str or None): 펫1 외형
        pet_1_appearance_icon (str or None): 펫1 외형 아이콘
        pet_2_name (str or None): 펫2 명
        pet_2_nickname (str or None): 펫2 닉네임
        pet_2_icon (str or None): 펫2 아이콘
        pet_2_description (str or None): 펫2 설명
        pet_2_equipment (CharacterPetEquipmentItem or None): 펫2 장착 정보
        pet_2_auto_skill (CharacterPetEquipmentAutoSkill or None): 펫2 자동스킬
        pet_2_pet_type (str or None): 펫2 종류
        pet_2_skill (list[str]): 펫2 보유 스킬
        pet_2_date_expire (datetime or None): 펫2 마법의 시간 (KST)
        pet_2_expired (bool): 펫2 만료 여부
        pet_2_appearance (str or None): 펫2 외형
        pet_2_appearance_icon (str or None): 펫2 외형 아이콘
        pet_3_name (str or None): 펫3 명
        pet_3_nickname (str or None): 펫3 닉네임
        pet_3_icon (str or None): 펫3 아이콘
        pet_3_description (str or None): 펫3 설명
        pet_3_equipment (CharacterPetEquipmentItem or None): 펫3 장착 정보
        pet_3_auto_skill (CharacterPetEquipmentAutoSkill or None): 펫3 자동스킬
        pet_3_pet_type (str or None): 펫3 종류
        pet_3_skill (list[str]): 펫3 보유 스킬
        pet_3_date_expire (datetime or None): 펫3 마법의 시간 (KST)
        pet_3_expired (bool): 펫3 만료 여부
        pet_3_appearance (str or None): 펫3 외형
        pet_3_appearance_icon (str or None): 펫3 외형 아이콘
        pet_activate_flag (str or None): 활성화된 펫 유형 (0:캐릭터 펫, 1:월드 공유 펫)
        world_share_pet_1_name (str or None): 월드 공유 펫1 명
        world_share_pet_1_nickname (str or None): 월드 공유 펫1 닉네임
        world_share_pet_1_icon (str or None): 월드 공유 펫1 아이콘
        world_share_pet_1_description (str or None): 월드 공유 펫1 설명
        world_share_pet_1_pet_type (str or None): 월드 공유 펫1 원더 펫 종류
        world_share_pet_1_equipment_preset_no (int or None): 월드 공유 펫1 장착 프리셋 번호
        world_share_pet_1_equipment (CharacterPetEquipmentItem or None): 월드 공유 펫1 장착 정보
        world_share_pet_1_auto_skill (CharacterPetEquipmentAutoSkill or None): 월드 공유 펫1 버프 자동스킬 정보
        world_share_pet_1_skill (list[str]): 월드 공유 펫1 펫 보유 스킬
        world_share_pet_1_date_expire (datetime or None): 월드 공유 펫1 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
        world_share_pet_1_appearance (str or None): 월드 공유 펫1 외형 명
        world_share_pet_1_appearance_icon (str or None): 월드 공유 펫1 외형 아이콘
        world_share_pet_2_name (str or None): 월드 공유 펫2 명
        world_share_pet_2_nickname (str or None): 월드 공유 펫2 닉네임
        world_share_pet_2_icon (str or None): 월드 공유 펫2 아이콘
        world_share_pet_2_description (str or None): 월드 공유 펫2 설명
        world_share_pet_2_pet_type (str or None): 월드 공유 펫2 원더 펫 종류
        world_share_pet_2_equipment_preset_no (int or None): 월드 공유 펫2 장착 프리셋 번호
        world_share_pet_2_equipment (CharacterPetEquipmentItem or None): 월드 공유 펫2 장착 정보
        world_share_pet_2_auto_skill (CharacterPetEquipmentAutoSkill or None): 월드 공유 펫2 버프 자동스킬 정보
        world_share_pet_2_skill (list[str]): 월드 공유 펫2 펫 보유 스킬
        world_share_pet_2_date_expire (datetime or None): 월드 공유 펫2 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
        world_share_pet_2_appearance (str or None): 월드 공유 펫2 외형 명
        world_share_pet_2_appearance_icon (str or None): 월드 공유 펫2 외형 아이콘
        world_share_pet_3_name (str or None): 월드 공유 펫3 명
        world_share_pet_3_nickname (str or None): 월드 공유 펫3 닉네임
        world_share_pet_3_icon (str or None): 월드 공유 펫3 아이콘
        world_share_pet_3_description (str or None): 월드 공유 펫3 설명
        world_share_pet_3_pet_type (str or None): 월드 공유 펫3 원더 펫 종류
        world_share_pet_3_equipment_preset_no (int or None): 월드 공유 펫3 장착 프리셋 번호
        world_share_pet_3_equipment (CharacterPetEquipmentItem or None): 월드 공유 펫3 장착 정보
        world_share_pet_3_auto_skill (CharacterPetEquipmentAutoSkill or None): 월드 공유 펫3 버프 자동스킬 정보
        world_share_pet_3_skill (list[str]): 월드 공유 펫3 펫 보유 스킬
        world_share_pet_3_date_expire (datetime or None): 월드 공유 펫3 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
        world_share_pet_3_appearance (str or None): 월드 공유 펫3 외형 명
        world_share_pet_3_appearance_icon (str or None): 월드 공유 펫3 외형 아이콘
        world_share_pet_equipment_preset (list[CharacterPetEquipmentWorldSharePetEquipmentPreset]): 월드 펫 장착 아이템 프리셋 정보
        petite_luna_pet_skill (list[CharacterPetEquipmentPetiteLunaPetSkill]): 루나 쁘띠 펫 스킬 정보
    """
    date: datetime | None
    pet_1_name: str | None
    pet_1_nickname: str | None
    pet_1_icon: str | None
    pet_1_description: str | None
    pet_1_equipment: CharacterPetEquipmentItem | None
    pet_1_auto_skill: CharacterPetEquipmentAutoSkill | None
    pet_1_pet_type: str | None
    pet_1_skill: list[str]
    pet_1_date_expire: datetime | None
    pet_1_expired: bool | None
    pet_1_appearance: str | None
    pet_1_appearance_icon: str | None
    pet_2_name: str | None
    pet_2_nickname: str | None
    pet_2_icon: str | None
    pet_2_description: str | None
    pet_2_equipment: CharacterPetEquipmentItem | None
    pet_2_auto_skill: CharacterPetEquipmentAutoSkill | None
    pet_2_pet_type: str | None
    pet_2_skill: list[str]
    pet_2_date_expire: datetime | None
    pet_2_expired: bool | None
    pet_2_appearance: str | None
    pet_2_appearance_icon: str | None
    pet_3_name: str | None
    pet_3_nickname: str | None
    pet_3_icon: str | None
    pet_3_description: str | None
    pet_3_equipment: CharacterPetEquipmentItem | None
    pet_3_auto_skill: CharacterPetEquipmentAutoSkill | None
    pet_3_pet_type: str | None
    pet_3_skill: list[str]
    pet_3_date_expire: datetime | None
    pet_3_expired: bool | None
    pet_3_appearance: str | None
    pet_3_appearance_icon: str | None
    pet_activate_flag: str | None
    world_share_pet_1_name: str | None
    world_share_pet_1_nickname: str | None
    world_share_pet_1_icon: str | None
    world_share_pet_1_description: str | None
    world_share_pet_1_pet_type: str | None
    world_share_pet_1_equipment_preset_no: int | None
    world_share_pet_1_equipment: CharacterPetEquipmentItem | None
    world_share_pet_1_auto_skill: CharacterPetEquipmentAutoSkill | None
    world_share_pet_1_skill: list[str]
    world_share_pet_1_date_expire: datetime | None
    world_share_pet_1_appearance: str | None
    world_share_pet_1_appearance_icon: str | None
    world_share_pet_2_name: str | None
    world_share_pet_2_nickname: str | None
    world_share_pet_2_icon: str | None
    world_share_pet_2_description: str | None
    world_share_pet_2_pet_type: str | None
    world_share_pet_2_equipment_preset_no: int | None
    world_share_pet_2_equipment: CharacterPetEquipmentItem | None
    world_share_pet_2_auto_skill: CharacterPetEquipmentAutoSkill | None
    world_share_pet_2_skill: list[str]
    world_share_pet_2_date_expire: datetime | None
    world_share_pet_2_appearance: str | None
    world_share_pet_2_appearance_icon: str | None
    world_share_pet_3_name: str | None
    world_share_pet_3_nickname: str | None
    world_share_pet_3_icon: str | None
    world_share_pet_3_description: str | None
    world_share_pet_3_pet_type: str | None
    world_share_pet_3_equipment_preset_no: int | None
    world_share_pet_3_equipment: CharacterPetEquipmentItem | None
    world_share_pet_3_auto_skill: CharacterPetEquipmentAutoSkill | None
    world_share_pet_3_skill: list[str]
    world_share_pet_3_date_expire: datetime | None
    world_share_pet_3_appearance: str | None
    world_share_pet_3_appearance_icon: str | None
    world_share_pet_equipment_preset: list[CharacterPetEquipmentWorldSharePetEquipmentPreset]
    petite_luna_pet_skill: list[CharacterPetEquipmentPetiteLunaPetSkill]

    @model_validator(mode="before")
    @classmethod
    def set_default_pet_1_date_expire(cls, values):
        if values.get("pet_1_date_expire") == 'expired':
            values["pet_1_expired"] = True
            values["pet_1_date_expire"] = None
        return values

    @model_validator(mode="before")
    @classmethod
    def set_default_pet_2_date_expire(cls, values):
        if values.get("pet_2_date_expire") == 'expired':
            values["pet_2_expired"] = True
            values["pet_2_date_expire"] = None
        return values

    @model_validator(mode="before")
    @classmethod
    def set_default_pet_3_date_expire(cls, values):
        if values.get("pet_3_date_expire") == 'expired':
            values["pet_3_expired"] = True
            values["pet_3_date_expire"] = None
        return values

    @field_validator("pet_1_skill", "pet_2_skill", "pet_3_skill", "world_share_pet_1_skill", "world_share_pet_2_skill", "world_share_pet_3_skill", "world_share_pet_equipment_preset", "petite_luna_pet_skill", mode="before")
    @classmethod
    def null_as_empty(cls, v):
        if v is None:
            return []
        return v
