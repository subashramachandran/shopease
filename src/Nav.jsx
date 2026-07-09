import React from 'react'

function Nav({search,setSearch}) {
  return (
       <nav className="navbar bg-secondary shadow-sm py-3">
      <div className="container">

        <div className="row w-100 align-items-center g-3">

          {/* Logo */}
          <div className="col-12 col-md-2 text-center text-md-start">
            <img
              src="src\assets\logo.webp"
              alt="Logo"
              width="60"
              height="60"
              className="rounded-circle"
            />
          </div>


          {/* Search Box */}
         <div className="col-12 col-md-7">
  <div className="input-group">
    <input
      type="search"
      className="form-control"
      placeholder="Search products..."
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
    />
    <button className="btn btn-light border bg-warning" type="button">
      <i className="bi bi-search "></i>
    </button>
  </div>
</div>


        </div>

      </div>
    </nav>
  )
}

export default Nav