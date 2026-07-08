import React, { useState, useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import PageHeader from '../components/PageHeader'
import Table from '../components/Table'
import Form from '../components/Form'
import { authHeader } from '../utils/authHeader'

const UserMaster = () => {

    const [data,setData] = useState([]);
    const[companies,setCompanies] = useState([]);
    const[roles,setRoles] = useState([]);
    const [formData,setFormData] = useState({
        company_id:"",
        full_name : "",
        email:"",
        phone:"",
        role_id:"",
        password_hash:"",
        confirm_password:"",
        status:"active"
    })

    


  // frontened is requesting and receiving table data from backend and table data is visible in UI 
    const getRoles = async () => {
  
    const response = await fetch(
      "http://127.0.0.1:8000/users",
          {
            headers: authHeader()
          }
      
    )
  
    const result = await response.json()
  
    setData(result)
  }
  
  useEffect(() => {
    getRoles()
  }, [])
    
  const fetchCompanies = async () => {
    const response = await fetch (
        "http://127.0.0.1:8000/company_orderby_name",
            {
              headers: authHeader()
            }
        
    )
    const result = await response.json()

    const companyOptions = result.map((company) => ({

      label : company.company_name,
      value: company.id
    }))

    setCompanies(companyOptions);

  }

  const fetchRoles = async () => {
    const response = await fetch (
        "http://127.0.0.1:8000/roles_orderby_name",
            {
              headers: authHeader()
            }
        
    )
    const result = await response.json()

    const roleOptions = result.map((role)=>({
      label: role.role_name,
      value : role.id
    }))

    setRoles(roleOptions);
  }

  useEffect (()=>{
    fetchCompanies();
    fetchRoles();
  },[]);

  // user is the row data of the user whose Edit button clicked.
  const handleEdit = (user) => {
     setFormData(user);
  }

  const handleDelete = (user) => {
    setFormData(user);
  }

  return (
    <MainLayout title="User Master">
        <PageHeader
         title="User Master"
         subtitle="Create CRM users and map users to company roles"
         data={data}
        />

         <div className="flex gap-4 px-5 py-4">

            <Table
              columns = {[
                  {header : "Name" , field:"full_name"},
                  {header : "Email" , field:"email"},
                  {header : "Role" , field:"role_name"},
              ]}
              data={data}
              showActions={true}
              handleEdit={handleEdit} 
              handleDelete={handleDelete}             
              />

            <Form
            formData={formData}
            setFormData={setFormData}
            apiEndPoint = "users"
            getData={getRoles}
            fields={[

                      {
                      label:"Company",
                      name:"company_id",
                      type:"select",
                      options:companies
                      },

                      {
                        label: "Full Name *",
                        name:"full_name",
                      },
                      {
                       label: "Email",
                       name:"email",
                       },
                      {
                      label:"Phone",
                      name:"phone",
                      },
                      {
                      label:"Role",
                      name:"role_id",
                      type:"select",
                      options:roles
                      },
                      {
                      label:"Password",
                      name:"password_hash",
                      type:"password",
                      },
                      {
                      label:"Confirm Password",
                      name:"confirm_password",
                      type:"password",
                      },
                      {
                      label:"Status",
                      name:"status",
                      type:"select",
                      options:[
                        {label:"Active", value:"active"},
                        {label:"Inactive", value:"inactive"},
                        {label:"Locked", value:"locked"},
   
                      ]
                      },



                    ]}

            />
            </div>



    </MainLayout>
  )
}

export default UserMaster