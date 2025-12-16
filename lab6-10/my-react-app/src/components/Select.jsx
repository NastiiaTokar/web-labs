import React from 'react';

const Select = ({ value, onChange, options, id, className = '', ...props }) => {
    return (
        <select
            id={id}
            value={value}
            onChange={onChange}
            className={className}
            {...props}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default Select;
