// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './Button.module.css';

interface CardProps {{
    data: Data;
    onClick?: (options: string) => void;
}}

export default function Modal({{ title, onSubmit }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onClick?.(label);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{content}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Selected' : 'Open'}}
            </button>
        </div>
    );
}}
