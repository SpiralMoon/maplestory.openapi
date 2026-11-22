package dev.spiralmoon.maplestory.api.kms.dto.character;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

/**
 * 커스텀 오리진 정보
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class CharacterCashItemEquipmentCustomOriginDTO {

    /**
     * 커스텀 오리진 번호
     */
    @JsonProperty("custom_origin_no")
    private long customOriginNo;

    /**
     * x축 위치
     */
    @JsonProperty("x")
    private String x;

    /**
     * y축 위치
     */
    @JsonProperty("y")
    private String y;
}
