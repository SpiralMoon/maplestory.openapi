from datetime import datetime
from pydantic import BaseModel, field_validator


class SoulPotentialOption(BaseModel):
    """
    Attributes:
        value (str): 옵션 명
        grade (str): 옵션 등급
    """
    value: str
    grade: str


class SoulPotentialHistoryInfo(BaseModel):
    """
    소울 잠재능력 재설정 히스토리 @Generated

    Attributes:
        id (str): 소울 잠재능력 재설정 히스토리 식별자
        character_name (str): 캐릭터 명
        date_create (datetime): 사용 일시 (KST)
        item_upgrade_result (str): 사용 결과
        miracle_time_flag (str): 미라클 타임 적용 여부
        soul_potential_amplified_grade (int): 소울 증폭 단계
        target_item (str): 소울 잠재능력 재설정 장비 명
        soul_potential_grade (str): 소울 잠재능력 등급
        upgrade_guarantee (bool): 천장에 도달하여 확정 등급 상승한 여부
        upgrade_guarantee_count (int): 현재까지 쌓은 스택
        before_soul_potential_option (list[SoulPotentialOption]): 사용 전 소울 잠재능력 옵션
        after_soul_potential_option (list[SoulPotentialOption]): 사용 후 소울 잠재능력 옵션
    """
    id: str
    character_name: str
    date_create: datetime
    item_upgrade_result: str
    miracle_time_flag: str
    soul_potential_amplified_grade: int
    target_item: str
    soul_potential_grade: str
    upgrade_guarantee: bool
    upgrade_guarantee_count: int
    before_soul_potential_option: list[SoulPotentialOption]
    after_soul_potential_option: list[SoulPotentialOption]

    @field_validator(
        "before_soul_potential_option",
        "after_soul_potential_option",
        mode="before"
    )
    @classmethod
    def null_as_empty(cls, v):
        if v is None:
            return []
        return v


class SoulPotentialHistory(BaseModel):
    """
    Attributes:
        count (int): 결과 건 수
        next_cursor (str or None): 페이징 처리를 위한 cursor
        soul_potential_history (list[SoulPotentialHistoryInfo]): 소울 잠재능력 재설정 히스토리
    """
    count: int
    next_cursor: str | None
    soul_potential_history: list[SoulPotentialHistoryInfo]

    @field_validator("soul_potential_history", mode="before")
    @classmethod
    def null_as_empty(cls, v):
        if v is None:
            return []
        return v
