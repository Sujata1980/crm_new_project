from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import company
from routers import users
from routers import roles
from routers import permissions
from routers import products
from routers import login
from maths import x,add

print("main.py loaded")
print (x)
print(add(5,6))

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(company.router)
app.include_router(users.router)
app.include_router(roles.router)
app.include_router(permissions.router)
app.include_router(products.router)
app.include_router(login.router)


# FastAPI = Main school building.
# CORSMiddleware = Security guard who allows visitors from other places to enter.

# app = FastAPI()

# This creates the main FastAPI application.
# Like saying:
# 🏫 "Now build my school."
# The variable app is your entire backend application. 