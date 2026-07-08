from fastapi import APIRouter,Depends
from database import get_db_connection
from auth import verify_token


print ("company.py loaded")
print("Hi I am Sujata")

router = APIRouter()


@router.get("/company_orderby_name") # backened is ready to give data frontened and company name will be present in alphabetically
# def get_company():
def get_company(user=Depends(verify_token)):   # JWT check added
    
    print (user)
    
    db = get_db_connection()
    
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM companies order by company_name")

    companies = cursor.fetchall()

    cursor.close()

    db.close()

    return companies


@router.post("/company")
# def create_company(company: dict): # variable holding data sent from frontened
def create_company(company: dict, user=Depends(verify_token)):    

    db = get_db_connection() #connection to database
    cursor = db.cursor() #helper that runs SQL queries

    # Insert a new row into companies table 
    cursor.execute(
        """
        INSERT INTO companies
        (
            company_name,
            industry_type,
            gst_number,
            phone,
            email,
            website,
            address,
            city,
            state,
            pincode,
            subscription_plan,
            status,
            country
        ) 
        # takes values from frontend
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
        """,

        (
            company["company_name"],
            company["industry_type"],
            company["gst_number"],
            company["phone"],
            company["email"],
            company["website"],
            company["address"],
            company["city"],
            company["state"],
            company["pincode"],
            company["subscription_plan"],
            company["status"],
            company["country"]
        )
    )
    # without this,data is not permanently saved.
    db.commit()

    cursor.close() # close database resource
    db.close()

    # backend sends response to frontend.
    return {
        "message": "Company Created Successfully"
    }

@router.put("/company/{company_id}")
# def update_company(company_id: int, company: dict):
def update_company(
    company_id: int,
    company: dict,
    user=Depends(verify_token)
):

    db = get_db_connection()
    cursor = db.cursor()

    cursor.execute(
        """
        UPDATE companies
        SET
            company_name = %s,
            industry_type = %s,
            gst_number = %s,
            phone = %s,
            email = %s,
            website = %s,
            address = %s,
            city = %s,
            state = %s,
            pincode = %s,
            subscription_plan = %s,
            status = %s,
            country = %s
        WHERE id = %s
        """,
        (
            company["company_name"],
            company["industry_type"],
            company["gst_number"],
            company["phone"],
            company["email"],
            company["website"],
            company["address"],
            company["city"],
            company["state"],
            company["pincode"],
            company["subscription_plan"],
            company["status"],
            company["country"],
            company_id   # WHERE condition
        )
    )

    db.commit()
    cursor.close()
    db.close()

    return {
        "message": "Company Updated Successfully"
    }