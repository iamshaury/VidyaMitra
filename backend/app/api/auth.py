from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from app.core import security
from app.models.user import UserCreate, UserLogin, Token, UserInDB

router = APIRouter()

# Mock database
users_db = {}

@router.post("/signup", response_model=Token)
async def signup(user: UserCreate):
    if user.email in users_db:
        raise HTTPException(
            status_code=400,
            detail="User with this email already exists"
        )
    hashed_password = security.get_password_hash(user.password)
    users_db[user.email] = UserInDB(
        **user.dict(exclude={"password"}), 
        hashed_password=hashed_password
    )
    access_token = security.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@router.post("/login", response_model=Token)
async def login(user: UserLogin):
    db_user = users_db.get(user.email)
    if not db_user or not security.verify_password(user.password, db_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = security.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}
