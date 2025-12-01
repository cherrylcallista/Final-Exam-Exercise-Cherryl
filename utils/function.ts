function capitalize(str: string) {
    return str.slice(0, 1).toUpperCase() + str.slice(1, str.length)
}

function getTHEME_DATA(theme: string) {
    const THEME_DATA = {
        colors: {
            primary: theme === "light" ? "#ffffff" : "#353359",    
            secondary: theme === "light" ? "#f5f5f5" : "#2a2852", 
        },
        fontColors: {
            primary: theme === "light" ? "#1e1e1e" : "#ffffff",   
            secondary: theme === "light" ? "#3498ff" : "#4bcffa", 
            content: theme === "light" ? "#9da7ae" : "#b0b0b0"
        }
    }

    return THEME_DATA
}

function assignMajor(id: number) {
    if (id % 5 === 0) return { major: 'Computer Science', majorId: 105 };
    if (id % 4 === 0) return { major: 'Business Management', majorId: 104 };
    if (id % 3 === 0) return { major: 'Psychology', majorId: 103 };
    if (id % 2 === 0) return { major: 'Mechanical Engineering', majorId: 102 };
    return { major: 'Biology', majorId: 101 };
};

export { capitalize, getTHEME_DATA, assignMajor }