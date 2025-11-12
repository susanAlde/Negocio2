import { NavLink } from "react-router-dom";

function NavBar() {
    return (
        <nav>
            <NavLink to="/"className={({isActive}) => (isActive ? 'active' : '')}>Inicio</NavLink>
             <NavLink to="/product"className={({isActive}) => (isActive ? 'active' : '')}>Producto</NavLink>
             <NavLink to="/products"className={({isActive}) => (isActive ? 'active' : '')}>Productos</NavLink>
        </nav>
    )
}

export default NavBar