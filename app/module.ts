// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface ButtonProps {{
    label: Data;
    onSubmit?: (item: string) => void;
}}

export default function Card({{ label, onSubmit }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(content);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{data}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Click me'}}
            </button>
        </div>
    );
}}
