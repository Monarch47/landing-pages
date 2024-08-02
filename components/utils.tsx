// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Modal.module.css';

interface ButtonProps {{
    data: Data;
    onSubmit?: (config: Config) => void;
}}

export default function Card({{ content, onSubmit }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{label}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Select'}}
            </button>
        </div>
    );
}}
