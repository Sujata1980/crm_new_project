import { useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import PageHeader from '../components/PageHeader'
import Table from '../components/Table'
import Form from '../components/Form'

const ProductCategoryMaster = () => {

    const [data,setData] = useState([]);
    const[formData,setFormData] = useState({
      company_id:"",
      product_name:"",
      description:"",
      status:"active"  
    });

  return (
    <MainLayout title="Product Category Master">
        <PageHeader
          title="Product Category Master"
          subtitle="Maintain categories for products and services"
        />
        <div className="flex gap-4 px-5 py-4">
            <Form
            formData={formData}
            setFormData={setFormData}
            apiEndPoint = "products"

            fields={[
                {
                  label:"Category Name *",  
                  name:"company_id"
                },
                {
                  label:"Parent Category", 
                  name:"product_name" 
                },
                {
                  label:"Description", 
                  name:"description",
                  height:"h-14"
                },
                {
                  label:"Status", 
                  name:"status", 
                  type:"select",
                  options:[
                    {label:"active", value:"active"},
                    {label:"inactive",value:"inactive"}
                  ]
                },
            ]}
            />
        </div>


    </MainLayout>
  )
}

export default ProductCategoryMaster