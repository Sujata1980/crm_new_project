# This FastAPI code creates 2 APIs for the permissions table:
# GET /permissions → Fetch all permissions
# POST /permissions → Insert a new permission

# What it does:
# APIRouter → Creates API routes.
# get_db_connection() → Connects FastAPI to MySQL.

from fastapi import APIRouter, Depends
from database import get_db_connection
from auth import verify_token

print("permissions.py loaded")

router = APIRouter()



@router.get("/permissions") # backend is ready to give data to frontend
def get_permissions(user=Depends(verify_token)):
    
    db = get_db_connection()

    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM permissions")

    permissions = cursor.fetchall()

    cursor.close()

    db.close()

    return permissions

@router.post("/permissions")
def create_permission(permission: dict,user=Depends(verify_token)):

    db = get_db_connection()

    cursor = db.cursor()

    cursor.execute(
        """
        INSERT INTO permissions
        (role, module_permission, notes)

        VALUES (%s, %s, %s)
        """,

        (
            permission["role"],
            permission["module_permission"],
            permission["notes"]
        )
    )

    db.commit()

    cursor.close()

    db.close()

    return {
        "message": "Permissions Added Successfully"
    }
