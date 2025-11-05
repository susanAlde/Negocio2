import { Link, NavLink } from "react-router-dom";

function NavBar() {
    return (
        <nav>
            {/* <Link to="/">Home</Link> */}
             <NavLink className={({isActive}) => (isActive ? 'active' : '')} to="/">Inicio</NavLink>
             <NavLink to="/product">Producto</NavLink>
             <NavLink to="/productos">Productos</NavLink>
        </nav>
    )
}

export default NavBar