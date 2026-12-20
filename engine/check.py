from pydantic import BaseModel

class Event(BaseModel):
    id: int
    title: str

print(Event(id=1, title="test"))
