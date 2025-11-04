function Dropdown({ items }) {
    return (
      <ul className="dropdown-menu" role="menu">
        {items.map((item, index) => (
          <li key={index} role="none">
            <button
              className="dropdown-item"
              onClick={item.action}
              role="menuitem"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    );
  }
  
  export default Dropdown;