import React from 'react'

const InputField = ({label,type="text",placeholder="",height="h-6",width="w-56",value,onChange,name,options = []}) => {
 
  return (
    <div className="flex flex-col mt-2">
        <label className="text-[10px] font-semibold">
            {label}
        </label>

        {
  type === "select" ? (

    <select
      name={name}
      value={value}
      onChange={onChange}
      className="
        w-full
        h-6
        border
        border-gray-300
        rounded-sm
        px-2
        outline-none
        text-[10px]
      "
    >

      <option value="">
        Select Option
      </option>

      {options.map((option, index) => (

        <option
          key={index}
          value={option.value}
        >
          {option.label}
        </option>

      ))}

    </select>

  ) : (

    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      name={name}
      className={`
        ${width}
        ${height}
        border
        border-gray-300
        rounded-sm
        px-2
        outline-none
        focus:border-blue-500
        text-[10px]

      `}
    />

  )
}


    </div>
  )
}

export default InputField