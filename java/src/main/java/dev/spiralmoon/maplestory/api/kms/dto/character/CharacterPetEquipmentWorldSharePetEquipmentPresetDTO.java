package dev.spiralmoon.maplestory.api.kms.dto.character;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonSetter;
import com.fasterxml.jackson.annotation.Nulls;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.util.List;

/**
 * 캐릭터 월드 펫 장착 아이템 프리셋 정보
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class CharacterPetEquipmentWorldSharePetEquipmentPresetDTO {

    /**
     * 프리셋 번호
     */
    @JsonProperty("preset_no")
    private int presetNo;

    /**
     * 장착 슬롯 번호
     */
    @JsonProperty("slot_no")
    private int slotNo;

    /**
     * 아이템 명
     */
    @JsonProperty("item_name")
    private String itemName;

    /**
     * 아이템 아이콘
     */
    @JsonProperty("item_icon")
    private String itemIcon;

    /**
     * 아이템 설명
     */
    @JsonProperty("item_description")
    private String itemDescription;

    /**
     * 아이템의 표기상 옵션
     */
    @JsonProperty("item_option")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<CharacterPetEquipmentItemOptionDTO> itemOption;

    /**
     * 주문서 횟수
     */
    @JsonProperty("scroll_upgrade")
    private int scrollUpgrade;

    /**
     * 주문서 잔여 횟수
     */
    @JsonProperty("scroll_upgradable")
    private int scrollUpgradable;

    /**
     * 아이템 외형 명
     */
    @JsonProperty("item_shape")
    private String itemShape;

    /**
     * 아이템 외형 아이콘
     */
    @JsonProperty("item_shape_icon")
    private String itemShapeIcon;

    /**
     * 아이템 만료시간 (KST, null:무제한, -1:미착용)
     */
    @JsonProperty("item_date_expire")
    private String itemDateExpire;
}
