import React,{useState} from 'react'

const Table = ({ columns,data,showActions,handleEdit,handleDelete }) => {


  


  return (
            <div className="min-h-80 h-auto w-full border rounded-sm border-gray-400 px-3 py-3">

          <h3 className="text-[12px] font-bold text-gray-800">Existing Record </h3>

          
          <table className="w-full mt-4 border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-300 text-slate-500 text-[9px] text-left">
                {
                  columns.map((cols)=>(
                    <th key={cols.field}>{cols.header}</th>
                  ))
                }
                {/* if codition true show something ,if false show nothing */}
                {showActions && <th>Action</th>}  
              </tr>
            </thead>
            <tbody>

    {/* if data exists show it otherwise show "No Records found"". This is ternary operator.              */}
  {data.length > 0 ? (        

        data.map((item) => (
          <tr key={item.id} className="text-[10px] border-b border-gray-200 even:bg-gray-100">
            {columns.map((col) => (
              <td key={col.field}  className="py-3">
                {item[col.field]}
              </td>
            ))}

            {showActions && (
              <td>
                <button className="bg-blue-500
                 text-white 
                 px-2 py-0.5 
                 rounded
                 cursor-pointer
                 "
                onClick={()=>handleEdit(item)}
                >Edit</button>
                <button className="bg-red-500
                 text-white px-1 py-0.5 
                 rounded cursor-pointer ml-2"
                 onClick={()=>handleDelete(item)}
                 >Delete</button>
              </td>
            )}
          </tr>
        ))

  ) : (

    <tr>

      <td
        colSpan="4"
        className="text-center py-6 text-gray-400 text-[10px]"
      >
        No Records Found
      </td>

    </tr>

  )}

</tbody>
          </table>
        </div>

  )
}

export default Table