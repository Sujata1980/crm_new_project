

export default function Navbar({ title }) {

  const user = JSON.parse(localStorage.getItem('user'));

  return (

    <div className="h-10 bg-white border-b flex items-center justify-between px-6 py-1.5 border border-gray-400">

      {/* Left Side */}

      <div className="flex items-center gap-6">

        <p className="font-bold text-gray-800">
          {title}
        </p>

        <input
          type="text"
          placeholder="Search masters..."
          className="
            w-72
            border
            rounded-sm 
            border-gray-400           
            px-2
            py-0.5
            outline-none
            text-xs
          "
        />

      </div>


      {/* Right Side */}

      <div className="flex items-center gap-6">

        <div>
          <span className="font-semibold"> Welcome, </span>{" "} <span className="text-blue-600 font-semibold">{user?.full_name}</span>
        </div>
        <div className="text-sm">
          🔔
        </div>

        <button className="
        text-[10px]
        border
        rounded-full
        px-2
        py-1
        font-bold
        "
        >
          Admin User▼
        </button>

      </div>

    </div>
  );
}