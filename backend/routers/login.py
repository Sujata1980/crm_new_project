#This is the most important file because here we will:
#verify email/password
#use and call JWT token here
#send token to React

#React sends email/password
    #  ↓
#login.py checks user
    #  ↓
#Create JWT token
    #  ↓
#Return token + user data

# from fastapi import APIRouter
# from database import get_db_connection

# print ("login.py loaded")

# router = APIRouter()


# @router.post("/login")
# def login(user: dict):

#     db = get_db_connection()
#     cursor = db.cursor(dictionary=True)

#     # Get user details along with role name
#     cursor.execute(
#         """
#         SELECT
#             u.*,
#             r.role_name
#         FROM users u
#         LEFT JOIN roles r
#             ON u.role_id = r.id
#         WHERE u.email = %s
#         """,
#         (user["email"],)
#     )

#     existing_user = cursor.fetchone()

#     # STEP 1 → Check Email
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
#         "user": {
#             "id": existing_user["id"],
#             "full_name": existing_user["full_name"],
#             "email": existing_user["email"],
#             "phone": existing_user["phone"],
#             "company_id": existing_user["company_id"],
#             "role_id": existing_user["role_id"],
#             "role_name": existing_user["role_name"],
#             "status": existing_user["status"]
#         }
#     }


from fastapi import APIRouter,Depends
from database import get_db_connection
from auth import create_access_token
from auth import verify_token


print("login.py loaded")

router = APIRouter()


@router.post("/login")
def login(user: dict):


    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    # Get user details along with role name
    cursor.execute(
        """
        SELECT
            u.*,
            r.role_name
        FROM users u
        LEFT JOIN roles r
            ON u.role_id = r.id
        WHERE u.email = %s
        """,
        (user["email"],)
    )

    existing_user = cursor.fetchone()



    # STEP 1 → Check Email
    if not existing_user:

        cursor.close()
        db.close()

        return {
            "message": "Email Not Found"
        }

    # STEP 2 → Check Password
    if existing_user["password_hash"] != user["password"]:

        cursor.close()
        db.close()

        return {
            "message": "Incorrect Password"
        }

    # STEP 3 → Check Status
    if existing_user["status"] != "active":

        cursor.close()
        db.close()

        return {
            "message": f"User is {existing_user['status']}"
        }

    # STEP 4 → Create JWT Token
    token = create_access_token({
        "user_id": existing_user["id"],
        "email": existing_user["email"],
        "role": existing_user["role_name"]
    })

    cursor.close()
    db.close()

    # STEP 5 → Return token + user data
    return {
        "message": "Login Successful",
        "access_token": token,
        "token_type": "Bearer",
        "user": {
            "id": existing_user["id"],
            "full_name": existing_user["full_name"],
            "email": existing_user["email"],
            "phone": existing_user["phone"],
            "company_id": existing_user["company_id"],
            "role_id": existing_user["role_id"],
            "role_name": existing_user["role_name"],
            "status": existing_user["status"]
        }
    }