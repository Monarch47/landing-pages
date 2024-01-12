// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ButtonProps {{
    content: Data;
    onSubmit?: (input: number) => void;
}}

export default function Modal({{ content, onSubmit }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Select'}}
            </button>
        </div>
    );
}}
