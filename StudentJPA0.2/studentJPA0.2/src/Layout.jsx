import { Link,Outlet } from "react-router-dom"

const Layout=()=>{
    return(
        <>
        <nav>
            <Link to="Insert">Insert Student</Link>
            <Link to="Display">Display Student</Link>
            <Link to="Pagination">Pagination Student</Link>
            <Link to="Sort">Sort Student</Link>
            <Link to="Filter">Filter Student</Link>
        </nav>

        <hr />

        <Outlet></Outlet>

        <hr />

        <footer>
            <p>www.myCompany.com &copy; All rights reserved</p>
        </footer>
        </>
    )
}

export default Layout;