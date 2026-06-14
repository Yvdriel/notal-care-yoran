from pydantic import BaseModel, ConfigDict, Field, field_validator

def _strip_nonempty(v: str) -> str:
    # A title of spaces is still empty. Strip first, then reject. This raises a
    # 422 through Pydantic instead of letting a blank title reach the DB.
    stripped = v.strip()
    if not stripped:
        raise ValueError("title must not be empty")
    return stripped

class TaskOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: str | None
    done: bool

class TaskCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: str | None = None

    _check_title = field_validator("title")(_strip_nonempty)

    @field_validator("description")
    @classmethod
    def _clean_description(cls, v: str | None) -> str | None:
        if v is None:
            return None
        v = v.strip()
        return v or None

class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, max_length=255)
    description: str | None = None
    done: bool | None = None

    @field_validator("title")
    @classmethod
    def _check_title(cls, v: str | None) -> str | None:
        return None if v is None else _strip_nonempty(v)