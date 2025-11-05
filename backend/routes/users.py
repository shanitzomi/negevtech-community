from fastapi import APIRouter
from pydantic import BaseModel, EmailStr
from datetime import datetime

router = APIRouter(prefix="/api", tags=["Users"])

class Registration(BaseModel):
    fullName: str
    phone: str
    email: EmailStr
    specializations: list[str]
    experienceYears: int
    degrees: str | None = None
    technologies: list[str] = []
    notes: str | None = None
    consentStats: bool
    consentContact: bool

@router.post("/register")
def register_user(data: Registration):
    data_dict = data.model_dump()
    data_dict["createdAt"] = datetime.utcnow().isoformat()
    # TODO: insert into MongoDB Atlas here
    print("New registration:", data_dict)
    return {"status": "success", "message": "User registered successfully", "data": data_dict}
