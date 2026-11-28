package dev.spiralmoon.maplestory.api.msea.dto.character;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

/**
 * Mentorship system stat information
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class CharacterMentorshipStatDTO {

    /**
     * Stat name
     */
    @JsonProperty("stat_name")
    private String statName;

    /**
     * Stat value
     */
    @JsonProperty("stat_value")
    private String statValue;
}
