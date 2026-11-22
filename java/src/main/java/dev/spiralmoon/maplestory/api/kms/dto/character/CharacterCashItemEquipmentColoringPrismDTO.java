package dev.spiralmoon.maplestory.api.kms.dto.character;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

/**
 * 캐릭터 캐시 장비 컬러링프리즘
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class CharacterCashItemEquipmentColoringPrismDTO implements dev.spiralmoon.maplestory.api.common.dto.character.CharacterCashItemEquipmentColoringPrismDTO {

    /**
     * 컬러링프리즘 색상 범위
     */
    @JsonProperty("color_range")
    private String colorRange;

    /**
     * 컬러링프리즘 색조
     */
    @JsonProperty("hue")
    private long hue;

    /**
     * 컬러링프리즘 채도
     */
    @JsonProperty("saturation")
    private long saturation;

    /**
     * 컬러링프리즘 명도
     */
    @JsonProperty("value")
    private long value;

    /**
     * 순수한 검은색도 명도 조절에 포함 여부 (0:미포함, 1:포함)
     */
    @JsonProperty("black_inclusive_flag")
    private String blackInclusiveFlag;
}
