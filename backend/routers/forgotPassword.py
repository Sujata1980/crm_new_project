from fastapi import APIRouter
from database import get_db_connection

router = APIRouter()

@router.post("/forgot-password")
def reset_password(data: dict):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        """ 
        UPDATE users
        SET password_hash = %s
        WHERE email = %s
        """,
        (
            data["new_password"],
            data["email"]
        )

    )

    db.commit()

    return {
        "message":"Password Updated"
    }
