from datetime import datetime
from pydantic import BaseModel, field_validator

from maplestory_openapi.api.common.dto.character.character_stat import CharacterStatInfo as BaseCharacterStatInfo
from maplestory_openapi.api.common.dto.character.character_stat import CharacterStat as BaseCharacterStat


class CharacterStatInfo(BaseModel, BaseCharacterStatInfo):
    """
    Current stat information

    Attributes:
        stat_name (str): Stat name
        stat_value (str or None): Stat value
    """
    stat_name: str
    stat_value: str | None


class CharacterStatMentorshipStat(BaseModel):
    """
    Mentorship system stat information

    Attributes:
        stat_name (str): Stat name
        stat_value (str): Stat value
    """
    stat_name: str
    stat_value: str


class CharacterStat(BaseModel, BaseCharacterStat):
    """
    Character comprehensive stats information

    Attributes:
        date (datetime or None): Reference date for query (SGT, daily data with hours and minutes set to 0)
        character_class (str): Character class
        final_stat (list[CharacterStatInfo]): Current stat information
        remain_ap (int): Remaining AP
        mentorship_stat (list[CharacterStatMentorshipStat]): Mentorship system stat information
    """
    date: datetime | None
    character_class: str
    final_stat: list[CharacterStatInfo]
    remain_ap: int
    mentorship_stat: list[CharacterStatMentorshipStat]

    @field_validator("final_stat", "mentorship_stat", mode="before")
    @classmethod
    def null_as_empty(cls, v):
        if v is None:
            return []
        return v
