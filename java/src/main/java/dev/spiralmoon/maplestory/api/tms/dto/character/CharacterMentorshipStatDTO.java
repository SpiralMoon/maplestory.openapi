package dev.spiralmoon.maplestory.api.tms.dto.character;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

/**
 * 師徒系統屬性資訊
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class CharacterMentorshipStatDTO {

    /**
     * 屬性名稱
     */
    @JsonProperty("stat_name")
    private String statName;

    /**
     * 屬性值
     */
    @JsonProperty("stat_value")
    private String statValue;
}
