from fastapi import APIRouter, Depends
from database import get_db_connection
from auth import verify_token


print("roles.py loaded")


router = APIRouter()



@router.get("/roles_orderby_name") # backened is ready to give data to frontend
def get_roles(user=Depends(verify_token)):

    db = get_db_connection()

    cursor = db.cursor(dictionary= True)

    cursor.execute("""
    SELECT
        r.id,
        r.role_name,
        r.description,

        CASE
            WHEN r.is_system_role = 1 THEN 'Yes'
            ELSE 'No'
        END AS is_system_role,

        COUNT(u.id) AS total_users

    FROM roles r
    LEFT JOIN users u
    ON r.id = u.role_id

    GROUP BY r.id, r.role_name, r.description, r.is_system_role
    """)

    roles = cursor.fetchall()

    cursor.close()

    db.close()

    return roles

@router.post("/roles")
def create_role(role: dict,user=Depends(verify_token)):

    db = get_db_connection()

    cursor = db.cursor()

    cursor.execute(
        """
        INSERT INTO roles
        (role_name, description, is_system_role)

        VALUES (%s, %s, %s)
        
        """,

        (
            role["role_name"],
            role["description"],
            role["is_system_role"],
            
        )
    )

    db.commit()

    cursor.close()

    db.close()

    return {
        "message": "Role Added Successfully"
    }

# So FastAPI sees two GET APIs:
# | Method | Endpoint              | Purpose                  |
# | ------ | --------------------- | ------------------------ |
# | GET    | `/roles`              | Get roles + user count   |
# | GET    | `/roles_orderby_name` | Get roles sorted by name |


@router.put("/roles/{id}")
def update_user(id: int, role: dict,user=Depends(verify_token)):

    db = get_db_connection()

    cursor = db.cursor()

    cursor.execute(
        """
        UPDATE roles
        SET
            role_name = %s,
            description = %s,
            is_system_role = %s
        WHERE id = %s
        """,

        (
            role["role_name"],
            role["description"],
            role["is_system_role"],
            id
        )
    )

    db.commit()

    cursor.close()
    db.close()

    return {
        "message": "Role Updated Successfully"
    }


@router.delete("/roles/{id}")
def delete_role(id: int,user=Depends(verify_token)):

    db = get_db_connection()
    cursor = db.cursor()

    # Delete all users of this role first
    cursor.execute(
        "DELETE FROM users WHERE role_id = %s",
        (id,)
    )

    # Then delete role
    cursor.execute(
        "DELETE FROM roles WHERE id = %s",
        (id,)
    )

    db.commit()

    cursor.close()
    db.close()

    return {
        "message": "Role Deleted Successfully"
    }