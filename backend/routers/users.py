from fastapi import APIRouter, Depends
from database import get_db_connection
from auth import verify_token


print("users.py loaded")


router = APIRouter()

@router.get("/users")
def get_users(user=Depends(verify_token)):

    print("GET USER CALLED")


    db = get_db_connection()

    cursor = db.cursor(dictionary=True)

    cursor.execute("""    
        SELECT 
            u.*, 
            r.role_name
            FROM users u
            LEFT JOIN roles r
            ON u.role_id = r.id            
            """)

    users = cursor.fetchall()

    cursor.close()
    db.close()

    return users


@router.post("/users")
def create_user(user_data: dict,user=Depends(verify_token)):

    db = get_db_connection()

    cursor = db.cursor()

    cursor.execute(
        """
        INSERT INTO users
        (company_id, full_name,  email,  phone,  role_id, password_hash, status)

        VALUES (%s, %s, %s, %s,%s, %s, %s)
        """,

        (
            user_data["company_id"],
            user_data["full_name"],
            user_data["email"],
            user_data["phone"],
            user_data["role_id"],
            user_data["password_hash"],
            user_data["status"]
        )
    )

    db.commit()

    cursor.close()

    db.close()

    return {
        "message": "User Added Successfully"
    }



@router.put("/users/{id}")
def update_user(id: int, user_data: dict,user=Depends(verify_token)):

    db = get_db_connection()

    cursor = db.cursor()

    cursor.execute(
        """
        UPDATE users
        SET
            company_id = %s,
            full_name = %s,
            email = %s,
            phone = %s,
            role_id = %s,
            password_hash = %s,
            status = %s
        WHERE id = %s
        """,
        (
            user_data["company_id"],
            user_data["full_name"],
            user_data["email"],
            user_data["phone"],
            user_data["role_id"],
            user_data["password_hash"],
            user_data["status"],
            id
        )
    )

    db.commit()

    cursor.close()
    db.close()

    return {
        "message": "User Updated Successfully"
    }


@router.delete("/users/{id}")
def delete_user(id: int,user=Depends(verify_token)):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        "DELETE FROM users WHERE id = %s",
        (id,)
    )


    db.commit()

    cursor.close()
    db.close()

    return {
        "message": "User Deleted Successfully"
    }


# @router.post("/login") # @router.post() → creates an API endpoint, and "/login" → the URL path
# def login(user: dict):# login() → the function that will run when that URL is called and we create this funnction and
#                       # user is variable name. The data we are receiving from frontened is saved in this variable.       

#     db = get_db_connection()#Python is connecting to the database and saving that connection in the variable db.

#     cursor = db.cursor(dictionary=True)

#     # STEP 1 → Check Email

#     cursor.execute(
#         "SELECT * FROM users WHERE email = %s",
#         (user["email"],)
#     )

#     existing_user = cursor.fetchone()

#     # Email Not Found
#     if not existing_user:

#         cursor.close()
#         db.close()

#         return {
#             "message": "Email Not Found"
#         }

#     # STEP 2 → Check Password

#     if existing_user["password_hash"] != user["password"]:

#         cursor.close()
#         db.close()

#         return {
#             "message": "Incorrect Password"
#         }

#     # STEP 3 → Check Status

#     if existing_user["status"] != "active":

#         cursor.close()
#         db.close()

#         return {
#             "message": f"User is {existing_user['status']}"
#         }

#     cursor.close()
#     db.close()

#     return {
#         "message": "Login Successful",
#         "user": existing_user
#     }