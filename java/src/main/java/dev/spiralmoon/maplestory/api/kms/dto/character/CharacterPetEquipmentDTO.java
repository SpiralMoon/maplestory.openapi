package dev.spiralmoon.maplestory.api.kms.dto.character;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonSetter;
import com.fasterxml.jackson.annotation.Nulls;
import dev.spiralmoon.maplestory.api.Utils;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.time.ZonedDateTime;
import java.util.List;

/**
 * 캐릭터 펫 장비 정보
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class CharacterPetEquipmentDTO implements dev.spiralmoon.maplestory.api.common.dto.character.CharacterPetEquipmentDTO<
        CharacterPetEquipmentItemDTO,
        CharacterPetEquipmentAutoSkillDTO> {
    /**
     * 조회 기준일 (KST, 일 단위 데이터로 시, 분은 일괄 0으로 표기)
     */
    @JsonProperty("date")
    private String date;

    /**
     * 활성화된 펫 유형 (0:캐릭터 펫, 1:월드 공유 펫)
     */
    @JsonProperty("pet_activate_flag")
    private String petActivateFlag;

    /**
     * 펫1 명
     */
    @JsonProperty("pet_1_name")
    private String pet1Name;

    /**
     * 펫1 닉네임
     */
    @JsonProperty("pet_1_nickname")
    private String pet1Nickname;

    /**
     * 펫1 아이콘
     */
    @JsonProperty("pet_1_icon")
    private String pet1Icon;

    /**
     * 펫1 설명
     */
    @JsonProperty("pet_1_description")
    private String pet1Description;

    /**
     * 펫1 장착 정보
     */
    @JsonProperty("pet_1_equipment")
    private CharacterPetEquipmentItemDTO pet1Equipment;

    /**
     * 펫1 펫 버프 자동스킬 정보
     */
    @JsonProperty("pet_1_auto_skill")
    private CharacterPetEquipmentAutoSkillDTO pet1AutoSkill;

    /**
     * 펫1 원더 펫 종류
     */
    @JsonProperty("pet_1_pet_type")
    private String pet1PetType;

    /**
     * 펫1 펫 보유 스킬
     */
    @JsonProperty("pet_1_skill")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<String> pet1Skill;

    /**
     * 펫1 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    @JsonProperty("pet_1_date_expire")
    private String pet1DateExpire;

    /**
     * 펫1 외형
     */
    @JsonProperty("pet_1_appearance")
    private String pet1Appearance;

    /**
     * 펫1 외형 아이콘
     */
    @JsonProperty("pet_1_appearance_icon")
    private String Pet1AppearanceIcon;

    /**
     * 펫2 명
     */
    @JsonProperty("pet_2_name")
    private String pet2Name;

    /**
     * 펫2 닉네임
     */
    @JsonProperty("pet_2_nickname")
    private String pet2Nickname;

    /**
     * 펫2 아이콘
     */
    @JsonProperty("pet_2_icon")
    private String pet2Icon;

    /**
     * 펫2 설명
     */
    @JsonProperty("pet_2_description")
    private String pet2Description;

    /**
     * 펫2 장착 정보
     */
    @JsonProperty("pet_2_equipment")
    private CharacterPetEquipmentItemDTO pet2Equipment;

    /**
     * 펫2 펫 버프 자동스킬 정보
     */
    @JsonProperty("pet_2_auto_skill")
    private CharacterPetEquipmentAutoSkillDTO pet2AutoSkill;

    /**
     * 펫2 원더 펫 종류
     */
    @JsonProperty("pet_2_pet_type")
    private String pet2PetType;

    /**
     * 펫2 펫 보유 스킬
     */
    @JsonProperty("pet_2_skill")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<String> pet2Skill;

    /**
     * 펫2 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    @JsonProperty("pet_2_date_expire")
    private String pet2DateExpire;

    /**
     * 펫2 외형
     */
    @JsonProperty("pet_2_appearance")
    private String pet2Appearance;

    /**
     * 펫2 외형 아이콘
     */
    @JsonProperty("pet_2_appearance_icon")
    private String Pet2AppearanceIcon;

    /**
     * 펫3 명
     */
    @JsonProperty("pet_3_name")
    private String pet3Name;

    /**
     * 펫3 닉네임
     */
    @JsonProperty("pet_3_nickname")
    private String pet3Nickname;

    /**
     * 펫3 아이콘
     */
    @JsonProperty("pet_3_icon")
    private String pet3Icon;

    /**
     * 펫3 설명
     */
    @JsonProperty("pet_3_description")
    private String pet3Description;

    /**
     * 펫3 장착 정보
     */
    @JsonProperty("pet_3_equipment")
    private CharacterPetEquipmentItemDTO pet3Equipment;

    /**
     * 펫3 펫 버프 자동스킬 정보
     */
    @JsonProperty("pet_3_auto_skill")
    private CharacterPetEquipmentAutoSkillDTO pet3AutoSkill;

    /**
     * 펫3 원더 펫 종류
     */
    @JsonProperty("pet_3_pet_type")
    private String pet3PetType;

    /**
     * 펫3 펫 보유 스킬
     */
    @JsonProperty("pet_3_skill")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<String> pet3Skill;

    /**
     * 펫3 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    @JsonProperty("pet_3_date_expire")
    private String pet3DateExpire;

    /**
     * 펫3 외형
     */
    @JsonProperty("pet_3_appearance")
    private String pet3Appearance;

    /**
     * 펫3 외형 아이콘
     */
    @JsonProperty("pet_3_appearance_icon")
    private String Pet3AppearanceIcon;

    /**
     * 월드 공유 펫1 명
     */
    @JsonProperty("world_share_pet_1_name")
    private String worldSharePet1Name;

    /**
     * 월드 공유 펫1 닉네임
     */
    @JsonProperty("world_share_pet_1_nickname")
    private String worldSharePet1Nickname;

    /**
     * 월드 공유 펫1 아이콘
     */
    @JsonProperty("world_share_pet_1_icon")
    private String worldSharePet1Icon;

    /**
     * 월드 공유 펫1 설명
     */
    @JsonProperty("world_share_pet_1_description")
    private String worldSharePet1Description;

    /**
     * 월드 공유 펫1 원더 펫 종류
     */
    @JsonProperty("world_share_pet_1_pet_type")
    private String worldSharePet1PetType;

    /**
     * 월드 공유 펫1 장착 프리셋 번호
     */
    @JsonProperty("world_share_pet_1_equipment_preset_no")
    private Integer worldSharePet1EquipmentPresetNo;

    /**
     * 월드 공유 펫1 장착 정보
     */
    @JsonProperty("world_share_pet_1_equipment")
    private CharacterPetEquipmentItemDTO worldSharePet1Equipment;

    /**
     * 월드 공유 펫1 버프 자동스킬 정보
     */
    @JsonProperty("world_share_pet_1_auto_skill")
    private CharacterPetEquipmentAutoSkillDTO worldSharePet1AutoSkill;

    /**
     * 월드 공유 펫1 펫 보유 스킬
     */
    @JsonProperty("world_share_pet_1_skill")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<String> worldSharePet1Skill;

    /**
     * 월드 공유 펫1 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    @JsonProperty("world_share_pet_1_date_expire")
    private String worldSharePet1DateExpire;

    /**
     * 월드 공유 펫1 외형 명
     */
    @JsonProperty("world_share_pet_1_appearance")
    private String worldSharePet1Appearance;

    /**
     * 월드 공유 펫1 외형 아이콘
     */
    @JsonProperty("world_share_pet_1_appearance_icon")
    private String worldSharePet1AppearanceIcon;

    /**
     * 월드 공유 펫2 명
     */
    @JsonProperty("world_share_pet_2_name")
    private String worldSharePet2Name;

    /**
     * 월드 공유 펫2 닉네임
     */
    @JsonProperty("world_share_pet_2_nickname")
    private String worldSharePet2Nickname;

    /**
     * 월드 공유 펫2 아이콘
     */
    @JsonProperty("world_share_pet_2_icon")
    private String worldSharePet2Icon;

    /**
     * 월드 공유 펫2 설명
     */
    @JsonProperty("world_share_pet_2_description")
    private String worldSharePet2Description;

    /**
     * 월드 공유 펫2 원더 펫 종류
     */
    @JsonProperty("world_share_pet_2_pet_type")
    private String worldSharePet2PetType;

    /**
     * 월드 공유 펫2 장착 프리셋 번호
     */
    @JsonProperty("world_share_pet_2_equipment_preset_no")
    private Integer worldSharePet2EquipmentPresetNo;

    /**
     * 월드 공유 펫2 장착 정보
     */
    @JsonProperty("world_share_pet_2_equipment")
    private CharacterPetEquipmentItemDTO worldSharePet2Equipment;

    /**
     * 월드 공유 펫2 버프 자동스킬 정보
     */
    @JsonProperty("world_share_pet_2_auto_skill")
    private CharacterPetEquipmentAutoSkillDTO worldSharePet2AutoSkill;

    /**
     * 월드 공유 펫2 펫 보유 스킬
     */
    @JsonProperty("world_share_pet_2_skill")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<String> worldSharePet2Skill;

    /**
     * 월드 공유 펫2 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    @JsonProperty("world_share_pet_2_date_expire")
    private String worldSharePet2DateExpire;

    /**
     * 월드 공유 펫2 외형 명
     */
    @JsonProperty("world_share_pet_2_appearance")
    private String worldSharePet2Appearance;

    /**
     * 월드 공유 펫2 외형 아이콘
     */
    @JsonProperty("world_share_pet_2_appearance_icon")
    private String worldSharePet2AppearanceIcon;

    /**
     * 월드 공유 펫3 명
     */
    @JsonProperty("world_share_pet_3_name")
    private String worldSharePet3Name;

    /**
     * 월드 공유 펫3 닉네임
     */
    @JsonProperty("world_share_pet_3_nickname")
    private String worldSharePet3Nickname;

    /**
     * 월드 공유 펫3 아이콘
     */
    @JsonProperty("world_share_pet_3_icon")
    private String worldSharePet3Icon;

    /**
     * 월드 공유 펫3 설명
     */
    @JsonProperty("world_share_pet_3_description")
    private String worldSharePet3Description;

    /**
     * 월드 공유 펫3 원더 펫 종류
     */
    @JsonProperty("world_share_pet_3_pet_type")
    private String worldSharePet3PetType;

    /**
     * 월드 공유 펫3 장착 프리셋 번호
     */
    @JsonProperty("world_share_pet_3_equipment_preset_no")
    private Integer worldSharePet3EquipmentPresetNo;

    /**
     * 월드 공유 펫3 장착 정보
     */
    @JsonProperty("world_share_pet_3_equipment")
    private CharacterPetEquipmentItemDTO worldSharePet3Equipment;

    /**
     * 월드 공유 펫3 버프 자동스킬 정보
     */
    @JsonProperty("world_share_pet_3_auto_skill")
    private CharacterPetEquipmentAutoSkillDTO worldSharePet3AutoSkill;

    /**
     * 월드 공유 펫3 펫 보유 스킬
     */
    @JsonProperty("world_share_pet_3_skill")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<String> worldSharePet3Skill;

    /**
     * 월드 공유 펫3 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    @JsonProperty("world_share_pet_3_date_expire")
    private String worldSharePet3DateExpire;

    /**
     * 월드 공유 펫3 외형 명
     */
    @JsonProperty("world_share_pet_3_appearance")
    private String worldSharePet3Appearance;

    /**
     * 월드 공유 펫3 외형 아이콘
     */
    @JsonProperty("world_share_pet_3_appearance_icon")
    private String worldSharePet3AppearanceIcon;

    /**
     * 월드 펫 장착 아이템 프리셋 정보
     */
    @JsonProperty("world_share_pet_equipment_preset")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<CharacterPetEquipmentWorldSharePetEquipmentPresetDTO> worldSharePetEquipmentPreset;

    /**
     * 루나 쁘띠 펫 스킬 정보
     */
    @JsonProperty("petite_luna_pet_skill")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<CharacterPetEquipmentPetiteLunaPetSkillDTO> petiteLunaPetSkill;

    public ZonedDateTime getDate() {
        return date != null
                ? Utils.toZonedDateTime(this.date)
                : null;
    }

    /**
     * 펫1 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    public ZonedDateTime getPet1DateExpire() {
        if (this.pet1DateExpire != null && !"expired".equals(this.pet1DateExpire)) {
            return Utils.toZonedDateTime(this.pet1DateExpire);
        } else {
            return null;
        }
    }

    /**
     * 펫1 마법의 시간 만료 여부
     */
    public Boolean isPet1Expired() {

        if (this.pet1DateExpire == null) {
            return null;
        }

        return "expired".equals(this.pet1DateExpire);
    }

    /**
     * 펫2 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    public ZonedDateTime getPet2DateExpire() {
        if (this.pet2DateExpire != null && !"expired".equals(this.pet2DateExpire)) {
            return Utils.toZonedDateTime(this.pet2DateExpire);
        } else {
            return null;
        }
    }

    /**
     * 펫2 마법의 시간 만료 여부
     */
    public Boolean isPet2Expired() {

        if (this.pet2DateExpire == null) {
            return null;
        }

        return "expired".equals(this.pet2DateExpire);
    }

    /**
     * 펫3 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    public ZonedDateTime getPet3DateExpire() {
        if (this.pet3DateExpire != null && !"expired".equals(this.pet3DateExpire)) {
            return Utils.toZonedDateTime(this.pet3DateExpire);
        } else {
            return null;
        }
    }

    /**
     * 펫3 마법의 시간 만료 여부
     */
    public Boolean isPet3Expired() {

        if (this.pet3DateExpire == null) {
            return null;
        }

        return "expired".equals(this.pet3DateExpire);
    }

    /**
     * 월드 공유 펫1 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    public ZonedDateTime getWorldSharePet1DateExpire() {
        return worldSharePet1DateExpire != null
                ? Utils.toZonedDateTime(this.worldSharePet1DateExpire)
                : null;
    }

    /**
     * 월드 공유 펫2 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    public ZonedDateTime getWorldSharePet2DateExpire() {
        return worldSharePet2DateExpire != null
                ? Utils.toZonedDateTime(this.worldSharePet2DateExpire)
                : null;
    }

    /**
     * 월드 공유 펫3 마법의 시간 (KST, 시간 단위 데이터로 분은 일괄 0으로 표기)
     */
    public ZonedDateTime getWorldSharePet3DateExpire() {
        return worldSharePet3DateExpire != null
                ? Utils.toZonedDateTime(this.worldSharePet3DateExpire)
                : null;
    }
}
