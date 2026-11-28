package dev.spiralmoon.maplestory.api.msea.dto.character;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

/**
 * Skill information granted to the cash equipment
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class CharacterCashItemEquipmentSkillInfoDTO {

    /**
     * Skill name
     */
    @JsonProperty("skill_name")
    private String skillName;

    /**
     * Skill level
     */
    @JsonProperty("skill_level")
    private long skillLevel;
}
