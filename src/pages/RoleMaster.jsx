import { useState,useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import PageHeader from '../components/PageHeader'
import Form from '../components/Form'
import Table from '../components/Table'
import { authHeader } from '../utils/authHeader'

const RoleMaster = () => {

  const [data,setData] = useState([]);
  const[formData,setFormData] = useState({
    role_name:"",
    description:"",
    is_system_role:0
  })

// frontened is requesting and receiving table data from backend and table data is visible in UI 
  const getRoles = async () => {

  const response = await fetch(
    "http://127.0.0.1:8000/roles",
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

const handleEdit = (user) =>{
  setFormData(user)
}

const handleDelete = (user) =>{
  setFormData(user)
}

  
  return (
    <MainLayout title="Role Master">
            <PageHeader
            title="Role Master"
            subtitle="Define business roles used for RBAC permissions"
            />
             <div className="flex gap-4 px-5 py-4">


              <Table
              columns={[
                {header:"Role", field:"role_name"},
                {header:"Users", field:"total_users"},
                {header:"Is Super Admin", field:"is_system_role"},                
              ]}
              showActions={true}
              data={data}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
               />

            <Form
            formData={formData}
            setFormData={setFormData}
            apiEndPoint = "roles"
            getData={getRoles}
            fields={[
                      {
                        label: "Role Name *",
                        name:"role_name",
                        // height: "h-6"
                      },
                      {
                       label: "Description",
                       name:"description",
                       height: "h-14"
                       },
                      {
                      label: "Is Super Admin",
                      name:"is_system_role",
                      // height: "h-6",
                      type:"select",
                      options:[
                        {label:"No", value:0},
                        {label:"Yes", value:1}
                      ]
                      }
                    ]}

            />
            </div>

    </MainLayout>
  )
}

export default RoleMaster