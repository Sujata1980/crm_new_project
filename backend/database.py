# database connection

import mysql.connector

def get_db_connection():
    return mysql.connector.connect(       # built-in function provided by the mysql-connector-python library 
        host="localhost",
        user="root",
        password="sujata@1980",
        database="crm_new"
    )