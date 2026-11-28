package dev.spiralmoon.maplestory.api.kms.dto.battlepractice;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonSetter;
import com.fasterxml.jackson.annotation.Nulls;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.util.List;
import java.util.ArrayList;

/**
 * 연무장 입장 시 캐릭터 캐시 장비 정보
 */
@AllArgsConstructor
@NoArgsConstructor
@Data
@ToString
public class BattlePracticeCharacterCashItemObjectDTO {

    /**
     * 장착 중인 캐시 장비
     */
    @JsonProperty("cash_item_equipment_base")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<BattlePracticeCharacterCashItemEquipmentDTO> cashItemEquipmentBase;

    /**
     * 제로인 경우 베타, 엔젤릭버스터인 경우 드레스 업 모드에서 장착 중인 캐시 장비
     */
    @JsonProperty("additional_cash_item_equipment_base")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<BattlePracticeCharacterCashItemEquipmentDTO> additionalCashItemEquipmentBase;

    /**
     * 월드 공유 마스터라벨 슬롯 활성화 여부 (0:비활성, 1:활성)
     */
    @JsonProperty("world_share_master_label_activate_flag")
    private String worldShareMasterLabelActivateFlag;

    /**
     * 월드 공유 마스터라벨 장착 장비
     */
    @JsonProperty("world_share_master_label_base")
    @JsonSetter(nulls = Nulls.AS_EMPTY)
    private List<BattlePracticeCharacterCashItemWorldShareMasterLabelDTO> worldShareMasterLabelBase = new ArrayList<>();
}
