// {filename}
'use client';

import {{ useState }} from 'react';
import styles from './List.module.css';

interface CardProps {{
    label: Data;
    onChange?: (data: Config) => void;
}}

export default function Modal({{ label, onClick }}: CardProps) {{
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {{
        setIsActive(!isActive);
        onChange?.(data);
    }};

    return (
        <div className={{styles.container}}>
            <h2>{{title}}</h2>
            <button onClick={{handleClick}}>
                {{isActive ? 'Open' : 'Click me'}}
            </button>
        </div>
    );
}}
