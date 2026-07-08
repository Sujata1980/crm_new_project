import React,{useState} from 'react'

const PageHeader = ({title,subtitle,data}) => {

  // const [searchTerm,setSearchTerm] = useState("");

  // const filteredUsers = data.filter((user) => {
  // return user.name.toLowerCase().includes(searchTerm.toLowerCase());
  // });

  return (
    <div className=" px-5 py-2">
    <div className="flex justify-between">
        <div>
       <h3 className="font-bold text-gray-800">
          {title}
        </h3>
       <p className="text-[10px] text-gray-500">
        {subtitle}
        </p> 
      </div>
       <div> 
      <button className="bg-blue-500 text-white px-5 py-1.5 rounded text-[8px] font-semibold">+ Add New</button>
      </div>
    </div>

    <div className="flex  gap-3 mt-2">
        <input 
        type="text" 
        placeholder="Search..." 
        className="border border-gray-400 rounded-xs text-[10px] w-40 px-2 py-0.5 outline-none"
        // value={searchTerm}
        // onChange={(e)=>setSearchTerm(e.target.value)}
        />
        <input 
        type="text" 
        placeholder="Status: All" 
        className="border border-gray-400 rounded-xs text-[10px] w-24 px-2 py-0.5 outline-none"
        />
        <input type="text"
         placeholder="Sort:Latest" 
         className="border border-gray-400 rounded-xs text-[10px] w-24 px-2 py-0.5 outline-none"
         />
      </div>
    </div>   

  )
}

export default PageHeader