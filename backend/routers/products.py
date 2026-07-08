from fastapi import APIRouter, Depends
from database import get_db_connection
from auth import verify_token


print("products.py loaded")


router = APIRouter()

@router.get("/products") # backend is ready to give data to frontend
def get_products(user=Depends(verify_token)):

    db = get_db_connection()

    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM products")

    products = cursor.fetchall()

    cursor.close()

    db.close()

    return products

@router.post("/products")
def create_products(products: dict,user=Depends(verify_token)):

    db = get_db_connection()

    cursor = db.cursor()

    cursor.execute(
        """
        INSERT INTO products
        (company_id,product_name,description,status)

        VALUES (%s, %s, %s,%s)
        """,

        (
            products["company_id"],
            products["product_name"],
            products["description"],
            products["status"]

        )
    )

    db.commit()

    cursor.close()

    db.close()

    return {
        "message": "Products Added Successfully"
    }

