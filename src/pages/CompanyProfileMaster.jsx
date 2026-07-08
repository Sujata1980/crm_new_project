import React, { useState , useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import MainLayout from '../layouts/MainLayout'
import InputField from '../components/InputField'
import { authHeader } from '../utils/authHeader'

const CompanyProfileMaster = () => {

    const[data,setData] = useState([]);
    const[formData,setFormData] = useState({
        id : null,
        company_name:"",
        industry_type:"",
        gst_number:"",
        phone:"",
        email:"",
        website:"",
        address:"",
        city:"",
        state:"",
        pincode:"",
        subscription_plan:"",
        status:"",
        country:""

    })


  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  })
}  


const getCompanies = async() => {
  try {
  const response =  await fetch ("http://127.0.0.1:8000/company_orderby_name",
    {
      headers: authHeader()
    }
  )
  const result = await response.json();
  setData(result);
  console.log(result);
  }catch(error){
    console.log("Error fetching companies:", error)
    alert("Failed to load company data")
  }
}

useEffect (()=>{
  getCompanies();
},[]);


const handleSave = async() => {
  try {
  let response;
  if (formData.id) {
    response = await fetch (
      `http://127.0.0.1:8000/company/${formData.id}`,
      {
        method : "PUT",
        headers : {
        "Content-Type": "application/json",  
        ...authHeader()
        },
      body: JSON.stringify(formData) 
      }
    );
  }else {
    response = await fetch(
     "http://127.0.0.1:8000/company",
     {
      method : "POST",
      headers : {
        "Content-Type": "application/json",
          ...authHeader()
      },
    body: JSON.stringify(formData)
    }
    )
  }

  await response.json();
  getCompanies();
  setFormData({
    id: null,
    company_name:"",
    industry_type:"",
    gst_number:"",
    phone:"",
    email:"",
    website:"",
    address:"",
    city:"",
    state:"",
    pincode:"",
    subscription_plan:"",
    status:"",
    country:""
});
  }catch(error){
    console.log(error);
    alert(error);
  }

}
  
const handleEditClick = (companyDetail) => {
   console.log(companyDetail);
   setFormData(companyDetail);

}

const handleDelete = (company) => {
  const isConfirm = window.confirm(`Are you sue you want to delete this ${company.company_name}`)
  if(!isConfirm) {
     return;
  }
  const filterData = data.filter((data => data.id !== company.id))
  setData(filterData);
}
  
return (
    <MainLayout title="Company Profile Master">
        <div className="mt-4 px-6">
            <PageHeader
                title="Company Profile Master"
                subtitle="Maintain company details used in quotation, order and tax documents."
            />

                <div className='border rounded-2xl border-gray-400 mt-2 px-4 bg-white'>
                    <div className="flex flex-wrap gap-4">
                          <InputField
                            label="Company Name *"
                            name="company_name"
                            value={formData.company_name}
                            onChange={handleChange}
                            width="w-56"
                            />

                            <InputField
                            label="Industry Type"
                            name="industry_type"
                            value={formData.industry_type}
                            onChange={handleChange}
                            width="w-56"
                            />

                            <InputField
                             label="GST Number"
                             name="gst_number"
                             value={formData.gst_number}
                            onChange={handleChange}
                            width="w-56"
                            />

                             <InputField
                             label="Phone"
                             name="phone"
                             value={formData.phone}
                            onChange={handleChange}
                            width="w-52"
                            />

                            <InputField
                             label="Email"
                             name="email"
                             value={formData.email}
                            onChange={handleChange}
                            width="w-52"
                            />

                            <InputField
                             label="Website"
                             name="website"
                             value={formData.website}
                            onChange={handleChange}
                            width="w-52"
                            />

                            <InputField
                             label="Address Line 1"
                             name="address"
                             value={formData.address}
                            onChange={handleChange}
                            width="w-64"
                            />

                            <InputField
                             label="City"
                             name="city"
                             value={formData.city}
                            onChange={handleChange}
                            width="w-36"
                            />

                            <InputField
                             label="State"
                             name="state"
                             value={formData.state}
                            onChange={handleChange}
                            width="w-36"
                            />                            

                            <InputField
                             label="Pincode"
                             name="pincode"
                             value={formData.pincode}
                            onChange={handleChange}
                            width="w-28"
                            />

                            <InputField
                             label="Subscription Plan"
                             name="subscription_plan"
                             value={formData.subscription_plan}
                            onChange={handleChange}
                            width="w-36"
                            />

                            <InputField
                             label="Status"
                             name="status"
                             value={formData.status}
                            onChange={handleChange}
                            width="w-36"
                            />

                            <InputField
                             label="Country"
                             name="country"
                             value={formData.country}
                            onChange={handleChange}
                            width="w-36"
                            />


                        
                    </div>

                             <div className="mt-8">
                            <label className="text-[10px] font-semibold block">
                            Company Logo Updated
                            </label>
                            <div className='border rounded border-gray-400 w-32 h-16 flex justify-center items-center mt-2'>
                            <p className="text-[8px] text-gray-400">Drop logo here</p>
                             </div>
                         </div>

                         <div className="flex justify-end gap-2 mb-2">
                             <button 
                                onClick={handleSave}
                                className="bg-green-600 text-white px-7 py-1 rounded text-[10px] font-semibold">
                                Save
                             </button> 
                              <button className="bg-gray-500 text-white px-7 py-1 rounded text-[10px] font-semibold">Cancel</button> 

                         </div>


                </div>

        </div>

        <div className="border rounded-2xl border-gray-400 m-5 p-2">
          <h2>Existing Record</h2>
          <table>
            <thead>
              <tr className='border-b-2 border-slate-200 text-slate-500 text-[9px] text-left'>
                <th className="px-4 py-2">Company Name</th>
                <th className="px-4 py-2">Industry Type</th>
                <th className="px-4 py-2">GST Number</th>
                <th className="px-4 py-2">Phone</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Website</th>
                <th className="px-4 py-2">Action</th>


              </tr>
            </thead>

            <tbody>
                {
                  data.map((company)=>
                    <tr key={company.id}className='border-b hover:bg-gray-100 text-[9px]'>
                    <td className="px-4 py-3">{company.company_name}</td>
                    <td className="px-4 py-3">{company.industry_type}</td>
                    <td className="px-4 py-3">{company.gst_number}</td>
                    <td className="px-4 py-3">{company.phone}</td>
                    <td className="px-4 py-3">{company.email}</td>
                    <td className="px-4 py-3">{company.website}</td>
                    <td>
                    <button className='bg-blue-500
                     text-white px-1 
                     py-0.5 rounded 
                     cursor-pointer'
                     onClick={()=>handleEditClick(company)}
                     >Edit</button>&nbsp;&nbsp;
                    <button className='bg-red-500
                     text-white 
                     px-1 py-0.5 
                     rounded cursor-pointer'
                     onClick={()=>handleDelete(company)}
                     >Delete</button>
                    </td>
                    </tr>
                  )
                }
            </tbody>
          </table>

        </div>
    </MainLayout>
  )
}

export default CompanyProfileMaster







