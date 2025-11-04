function ThemeToggle({ darkTheme, setDarkTheme }) {
    const toggleTheme = () => {
      setDarkTheme(!darkTheme);
    };
  
    return (
      <button 
        className="theme-toggle" 
        onClick={toggleTheme}
        aria-label={darkTheme ? "Switch to light theme" : "Switch to dark theme"}
      >
        {darkTheme ? (
          <>
            <span className="icon" aria-hidden="true">☀️</span>
            <span className="theme-label">Light</span>
          </>
        ) : (
          <>
            <span className="icon" aria-hidden="true">🌙</span>
            <span className="theme-label">Dark</span>
          </>
        )}
      </button>
    );
  }
  
  export default ThemeToggle;