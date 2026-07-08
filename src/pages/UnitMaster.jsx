import { useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import PageHeader from '../components/PageHeader'
import Table from '../components/Table'
import Form from '../components/Form'

const UnitMaster = () => {



    const[data,setData] = useState([]);
  return (
    <MainLayout title="Unit of Measurement Master">
        <PageHeader
         title="Unit of Measurement Master"
         subtitle="Maintain UOM values used in quotation and order line items."
        />

        {/* <div className="flex gap-4 px-5 py-4">

        <Table
        th1="Unit"
        th2="Code"
        th3="Status"
        th4="Action"
        data={data}
        />

        <Form/>

        </div> */}

    </MainLayout>
  )
}

export default UnitMaster